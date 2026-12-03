import {
  useEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BrandFlower } from './BrandFlower'

const STRIPES =
  'repeating-linear-gradient(135deg, #D9457F 0px, #D9457F 14px, #F2E5C6 14px, #F2E5C6 28px, #3E93A5 28px, #3E93A5 42px, #F2E5C6 42px, #F2E5C6 56px)'

/** Space reserved above the card for the lanyard. */
const CARD_TOP_OFFSET = 128
/** Hole centre, measured from the card's outer top edge (3px border + 12px slot top + 7px). */
const HOLE_CENTER = 22
/** Resting distance from the card's top edge to the clip. */
const HOLE_REST_Y = CARD_TOP_OFFSET + HOLE_CENTER
/** Hidden rope above the page anchor, so the drop never reveals a cut. */
const ABOVE_PAGE = 320
/** Extra lanyard length on the stacked layout, where there is no page anchor. */
const STACKED_OVERHANG = 40

/** Verlet rope settings adapted from the hanging-card reference. */
const SEGMENTS = 12
const GRAVITY = 0.55
const DAMPING = 0.982
const REDUCED_DAMPING = 0.86
const MAX_SPEED = 16
const SOLVER_PASSES = 14
const ROPE_WEIGHT = 1
const CARD_WEIGHT = 0.35
const REST_TILT = (-2 * Math.PI) / 180
/** Slow, low-amplitude breeze that keeps the hanging card gently alive. */
const IDLE_WIND = 0.008
/** Pointer travel, in px, that separates a drag from a tap. */
const DRAG_THRESHOLD = 6

/** Softer version of the existing drop-in entrance. */
const ENTRANCE_HIDDEN = { opacity: 0, y: -24, scale: 1.05 }
const ENTRANCE_VISIBLE = { opacity: 1, y: 0, scale: 1 }
const ENTRANCE_TRANSITION = {
  type: 'spring' as const,
  stiffness: 180,
  damping: 24,
  mass: 1,
  delay: 0.08,
}

const DETAILS = [
  { label: 'role', value: 'Backend developer' },
  { label: 'based in', value: 'Phnom Penh' },
  { label: 'studying', value: 'Software engineering, BELTEI' },
  { label: 'works at', value: 'MOSVY, Media Dept.' },
  { label: 'status', value: 'Finishing early 2027' },
]

type Point = { x: number; y: number; px: number; py: number; w: number }
type Constraint = { a: number; b: number; len: number; stretchOnly?: boolean }
type Geometry = {
  width: number
  height: number
  anchorX: number
  anchorY: number
  aboveAnchor: number
  ropeLen: number
  segLen: number
}
type DragState = {
  u: number
  v: number
  x: number
  y: number
  startX: number
  startY: number
  moved: number
  pointerId: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Layout position, unaffected by the entrance wrapper's transform. */
function documentOffset(element: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = element
  while (node) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3.5 border-b-2 border-[#2A1D1A] py-[9px]">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
        {label}
      </span>
      <span className="text-right text-[15px] font-bold">{value}</span>
    </div>
  )
}

/**
 * Portfolio ID card hanging from a Verlet rope.
 *
 * The entrance lives on an outer motion wrapper; dragging lives on the inner
 * card, so the two transforms never overwrite each other. The visible strap
 * endpoint is derived from the card's live matrix, so it stays attached even
 * when the simulated rope end lags behind.
 */
export function PortfolioIdCard() {
  const reduceMotion = useReducedMotion()
  const figureRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const strapPathsRef = useRef<Array<SVGPathElement | null>>([])
  const clipRef = useRef<SVGGElement>(null)

  const pointsRef = useRef<Point[]>([])
  const constraintsRef = useRef<Constraint[]>([])
  const geometryRef = useRef<Geometry | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const pendingTouchRef = useRef<{
    pointerId: number
    startX: number
    startY: number
  } | null>(null)
  const suppressClickRef = useRef(false)
  const rafRef = useRef(0)
  const runningRef = useRef(false)
  const stillRef = useRef(0)
  const visibleRef = useRef(true)

  const corners = () => pointsRef.current.slice(SEGMENTS + 1, SEGMENTS + 5)

  const solve = () => {
    const points = pointsRef.current
    for (const constraint of constraintsRef.current) {
      const a = points[constraint.a]
      const b = points[constraint.b]
      const dx = b.x - a.x
      const dy = b.y - a.y
      const distance = Math.hypot(dx, dy) || 0.0001
      if (constraint.stretchOnly && distance <= constraint.len) continue
      const weight = a.w + b.w
      if (!weight) continue
      const difference = (distance - constraint.len) / distance
      a.x += dx * difference * (a.w / weight)
      a.y += dy * difference * (a.w / weight)
      b.x -= dx * difference * (b.w / weight)
      b.y -= dy * difference * (b.w / weight)
    }
  }

  const bilinear = (u: number, v: number) => {
    const [a, b, c, d] = corners()
    return {
      x:
        (1 - u) * (1 - v) * a.x +
        u * (1 - v) * b.x +
        u * v * c.x +
        (1 - u) * v * d.x,
      y:
        (1 - u) * (1 - v) * a.y +
        u * (1 - v) * b.y +
        u * v * c.y +
        (1 - u) * v * d.y,
      weights: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v],
    }
  }

  const step = (now: number) => {
    const geometry = geometryRef.current
    if (!geometry || !pointsRef.current.length) return
    const damping = reduceMotion ? REDUCED_DAMPING : DAMPING
    const drag = dragRef.current
    // A near-static sway reads as "hanging" rather than a looping animation.
    // It pauses while dragging so pointer movement stays in full control.
    const breeze = reduceMotion || drag
      ? 0
      : Math.sin(now / 900) * IDLE_WIND +
        Math.sin(now / 2300 + 1.2) * IDLE_WIND * 0.35

    for (const point of pointsRef.current) {
      if (!point.w) continue
      const vx = clamp((point.x - point.px) * damping, -MAX_SPEED, MAX_SPEED)
      const vy = clamp((point.y - point.py) * damping, -MAX_SPEED, MAX_SPEED)
      point.px = point.x
      point.py = point.y
      point.x += vx + breeze
      point.y += vy + GRAVITY
    }

    if (drag) {
      const grabbed = bilinear(drag.u, drag.v)
      const dx = drag.x - grabbed.x
      const dy = drag.y - grabbed.y
      corners().forEach((point, index) => {
        const strength = grabbed.weights[index] * 1.6
        point.x += dx * strength
        point.y += dy * strength
        point.px = lerp(point.px, point.x, 0.25)
        point.py = lerp(point.py, point.y, 0.25)
      })
    }

    for (let i = 0; i < SOLVER_PASSES; i++) solve()
  }

  const render = () => {
    const geometry = geometryRef.current
    const points = pointsRef.current
    if (!geometry || !cardRef.current || points.length < SEGMENTS + 5) return

    const [topLeft, topRight, , bottomLeft] = corners()
    const ax = (topRight.x - topLeft.x) / geometry.width
    const ay = (topRight.y - topLeft.y) / geometry.width
    const bx = (bottomLeft.x - topLeft.x) / geometry.height
    const by = (bottomLeft.y - topLeft.y) / geometry.height
    cardRef.current.style.transform = `matrix(${ax},${ay},${bx},${by},${topLeft.x},${topLeft.y})`

    const anchor = points[0]
    const next = points[1]
    let startX = anchor.x
    let startY = anchor.y
    if (geometry.aboveAnchor > 0) {
      const dx = next.x - anchor.x
      const dy = next.y - anchor.y
      const length = Math.hypot(dx, dy) || 1
      startX = anchor.x - (dx / length) * geometry.aboveAnchor
      startY = anchor.y - (dy / length) * geometry.aboveAnchor
    }

    // Draw the strap to the card's real hole, derived from the card's current
    // matrix. The physics clip can lag behind, so rendering uses the anchor
    // point on the card instead of the raw rope endpoint.
    const attach = bilinear(0.5, HOLE_CENTER / geometry.height)
    const strapPoint = (index: number) =>
      index === SEGMENTS ? attach : points[index]

    let path = `M ${startX} ${startY} L ${anchor.x} ${anchor.y}`
    for (let i = 1; i < SEGMENTS; i++) {
      const current = strapPoint(i)
      const next = strapPoint(i + 1)
      path += ` Q ${current.x} ${current.y} ${(current.x + next.x) / 2} ${(current.y + next.y) / 2}`
    }
    path += ` L ${attach.x} ${attach.y + 6}`
    strapPathsRef.current.forEach((element) => element?.setAttribute('d', path))
    clipRef.current?.setAttribute(
      'transform',
      `translate(${attach.x} ${attach.y})`,
    )
  }

  const loop = (now: number) => {
    if (!visibleRef.current && !dragRef.current) {
      runningRef.current = false
      return
    }
    step(now)
    render()

    if (!dragRef.current && reduceMotion) {
      const [a, b, , d] = corners()
      const motion =
        Math.abs(a.x - a.px + b.x - b.px) + Math.abs(a.y - a.py + d.y - d.py)
      stillRef.current = motion < 0.02 ? stillRef.current + 1 : 0
      if (stillRef.current > 90) {
        runningRef.current = false
        return
      }
    }

    rafRef.current = window.requestAnimationFrame(loop)
  }

  const wake = () => {
    if (reduceMotion || runningRef.current) return
    runningRef.current = true
    stillRef.current = 0
    rafRef.current = window.requestAnimationFrame(loop)
  }

  const build = () => {
    const figure = figureRef.current
    const card = cardRef.current
    if (!figure || !card) return

    const offset = documentOffset(figure)
    const width = card.offsetWidth
    const height = card.offsetHeight
    figure.style.height = `${CARD_TOP_OFFSET + height}px`

    // The card sits in the right column on desktop, so the rope can start at
    // the document top. When stacked, keep a short lanyard above the card.
    const reachesPageTop = offset.x > window.innerWidth / 2
    const anchorX = width / 2
    const anchorY = reachesPageTop ? -offset.y : -STACKED_OVERHANG
    const ropeLen = HOLE_REST_Y - anchorY
    const geometry: Geometry = {
      width,
      height,
      anchorX,
      anchorY,
      aboveAnchor: reachesPageTop ? ABOVE_PAGE : 0,
      ropeLen,
      segLen: ropeLen / SEGMENTS,
    }
    geometryRef.current = geometry

    // Start at the resting pose. The outer motion wrapper owns the entrance.
    const points: Point[] = []
    for (let i = 0; i <= SEGMENTS; i++) {
      const x = anchorX
      const y = anchorY + i * geometry.segLen
      points.push({ x, y, px: x, py: y, w: i === 0 ? 0 : ROPE_WEIGHT })
    }

    const clip = points[SEGMENTS]
    const cos = Math.cos(REST_TILT)
    const sin = Math.sin(REST_TILT)
    const localCorners = [
      [-width / 2, -HOLE_CENTER],
      [width / 2, -HOLE_CENTER],
      [width / 2, height - HOLE_CENTER],
      [-width / 2, height - HOLE_CENTER],
    ]
    localCorners.forEach(([x, y]) => {
      const cornerX = clip.x + x * cos - y * sin
      const cornerY = clip.y + x * sin + y * cos
      points.push({
        x: cornerX,
        y: cornerY,
        px: cornerX,
        py: cornerY,
        w: CARD_WEIGHT,
      })
    })

    const constraints: Constraint[] = []
    for (let i = 0; i < SEGMENTS; i++) {
      constraints.push({
        a: i,
        b: i + 1,
        len: geometry.segLen,
        stretchOnly: true,
      })
    }
    const distanceToCorner = (index: number) =>
      Math.hypot(points[index].x - clip.x, points[index].y - clip.y)
    const diagonal = Math.hypot(width, height)
    constraints.push(
      { a: SEGMENTS, b: SEGMENTS + 1, len: distanceToCorner(SEGMENTS + 1) },
      { a: SEGMENTS, b: SEGMENTS + 2, len: distanceToCorner(SEGMENTS + 2) },
      { a: SEGMENTS + 1, b: SEGMENTS + 2, len: width },
      { a: SEGMENTS + 2, b: SEGMENTS + 3, len: height },
      { a: SEGMENTS + 3, b: SEGMENTS + 4, len: width },
      { a: SEGMENTS + 4, b: SEGMENTS + 1, len: height },
      { a: SEGMENTS + 1, b: SEGMENTS + 3, len: diagonal },
      { a: SEGMENTS + 2, b: SEGMENTS + 4, len: diagonal },
    )
    pointsRef.current = points
    constraintsRef.current = constraints

    if (reduceMotion) {
      // Settle synchronously so the card is completely still on first paint.
      for (let i = 0; i < 1200; i++) step(0)
      render()
      return
    }
    render()
    wake()
  }

  useEffect(() => {
    const figure = figureRef.current
    if (!figure) return

    let lastWidth = figure.offsetWidth
    let lastPageTop = documentOffset(figure).x > window.innerWidth / 2
    const remeasure = () => {
      const width = figure.offsetWidth
      const pageTop = documentOffset(figure).x > window.innerWidth / 2
      if (Math.abs(width - lastWidth) > 1 || pageTop !== lastPageTop) {
        lastWidth = width
        lastPageTop = pageTop
        build()
      }
    }
    const onResize = () => remeasure()
    const onVisibility = () => {
      visibleRef.current = document.visibilityState === 'visible'
      if (visibleRef.current) wake()
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    document.fonts?.ready.then(build).catch(() => {})

    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(remeasure)
    observer?.observe(figure)

    const intersection =
      typeof IntersectionObserver === 'undefined'
        ? undefined
        : new IntersectionObserver(([entry]) => {
            visibleRef.current = entry.isIntersecting
            if (entry.isIntersecting) wake()
          })
    if (intersection) intersection.observe(figure)

    build()

    return () => {
      window.cancelAnimationFrame(rafRef.current)
      runningRef.current = false
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      observer?.disconnect()
      intersection?.disconnect()
    }
    // build/wake read only refs plus reduceMotion; rebuilding on every render
    // would reset the simulation, so this effect intentionally keys off motion.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion])

  const flick = (direction: number) => {
    corners().forEach((point) => {
      point.px = point.x - direction * 4
    })
    wake()
  }

  const localPoint = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = figureRef.current?.getBoundingClientRect()
    return {
      x: event.clientX - (rect?.left ?? 0),
      y: event.clientY - (rect?.top ?? 0),
    }
  }

  const startDragAt = (
    pointerId: number,
    clientX: number,
    clientY: number,
    startX: number,
    startY: number,
    target: HTMLDivElement,
  ) => {
    const rect = figureRef.current?.getBoundingClientRect()
    const point = {
      x: clientX - (rect?.left ?? 0),
      y: clientY - (rect?.top ?? 0),
    }
    const [topLeft, topRight, , bottomLeft] = corners()
    const ux = topRight.x - topLeft.x
    const uy = topRight.y - topLeft.y
    const vx = bottomLeft.x - topLeft.x
    const vy = bottomLeft.y - topLeft.y
    const rx = point.x - topLeft.x
    const ry = point.y - topLeft.y
    const geometry = geometryRef.current
    if (!geometry) return

    dragRef.current = {
      u: clamp((rx * ux + ry * uy) / (geometry.width * geometry.width), 0, 1),
      v: clamp((rx * vx + ry * vy) / (geometry.height * geometry.height), 0, 1),
      x: point.x,
      y: point.y,
      startX,
      startY,
      moved: Math.hypot(clientX - startX, clientY - startY),
      pointerId,
    }
    suppressClickRef.current = false
    try {
      target.setPointerCapture(pointerId)
    } catch {
      // Synthetic pointers can refuse capture; bubbling still tracks the drag.
    }
    wake()
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      reduceMotion ||
      (event.pointerType === 'mouse' && event.button !== 0) ||
      !pointsRef.current.length
    ) {
      return
    }
    if (event.pointerType === 'touch') {
      pendingTouchRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
      }
      return
    }
    event.preventDefault()
    startDragAt(
      event.pointerId,
      event.clientX,
      event.clientY,
      event.clientX,
      event.clientY,
      event.currentTarget,
    )
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pending = pendingTouchRef.current
    if (pending && pending.pointerId === event.pointerId) {
      const dx = event.clientX - pending.startX
      const dy = event.clientY - pending.startY
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
      pendingTouchRef.current = null
      if (Math.abs(dy) >= Math.abs(dx)) return
      startDragAt(
        event.pointerId,
        event.clientX,
        event.clientY,
        pending.startX,
        pending.startY,
        event.currentTarget,
      )
    }

    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const point = localPoint(event)
    drag.x = point.x
    drag.y = point.y
    drag.moved = Math.max(
      drag.moved,
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY),
    )
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pendingTouchRef.current?.pointerId === event.pointerId) {
      pendingTouchRef.current = null
    }
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const wasDrag = drag.moved >= DRAG_THRESHOLD
    dragRef.current = null
    suppressClickRef.current = wasDrag
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // Ignore a capture that was never granted.
      }
    }
    // Scale the throw down so a fast release can't fling the card off-screen.
    pointsRef.current.forEach((point) => {
      point.px = lerp(point.px, point.x, 0.6)
      point.py = lerp(point.py, point.y, 0.6)
    })
    if (!wasDrag) flick(event.clientX < drag.startX ? -1 : 1)
    wake()
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      flick(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      flick(1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      flick(1)
    }
  }

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    if (!dragRef.current) flick(1)
  }

  return (
    <motion.div
      initial={reduceMotion ? false : ENTRANCE_HIDDEN}
      whileInView={reduceMotion ? undefined : ENTRANCE_VISIBLE}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduceMotion ? undefined : ENTRANCE_TRANSITION}
      style={{ transformOrigin: '50% 12%' }}
    >
      <figure
        ref={figureRef}
        className="relative w-full max-w-[400px]"
        style={{ height: CARD_TOP_OFFSET + 740 }}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-30"
          style={{ width: 1, height: 1, overflow: 'visible' }}
        >
          <defs>
            <pattern
              id="portfolio-strap-weave"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
            >
              <rect width="3" height="9" fill="rgba(242,229,198,0.32)" />
            </pattern>
          </defs>
          <path
            ref={(element) => {
              strapPathsRef.current[0] = element
            }}
            data-strap-path
            fill="none"
            stroke="rgba(42,29,26,0.25)"
            strokeWidth={34}
            strokeLinejoin="round"
            transform="translate(2 2)"
          />
          <path
            ref={(element) => {
              strapPathsRef.current[1] = element
            }}
            data-strap-path
            fill="none"
            stroke="#2A1D1A"
            strokeWidth={34}
            strokeLinejoin="round"
          />
          <path
            ref={(element) => {
              strapPathsRef.current[2] = element
            }}
            data-strap-path
            fill="none"
            stroke="#3E93A5"
            strokeWidth={30}
            strokeLinejoin="round"
          />
          <path
            ref={(element) => {
              strapPathsRef.current[3] = element
            }}
            data-strap-path
            fill="none"
            stroke="url(#portfolio-strap-weave)"
            strokeWidth={30}
            strokeLinejoin="round"
          />
          <path
            ref={(element) => {
              strapPathsRef.current[4] = element
            }}
            data-strap-path
            fill="none"
            stroke="#D9457F"
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <g ref={clipRef} data-strap-clip>
            <rect
              x={-24}
              y={-9}
              width={48}
              height={22}
              rx={3}
              fill="#2A1D1A"
              transform="translate(2 2)"
            />
            <rect
              x={-24}
              y={-11}
              width={48}
              height={22}
              rx={3}
              fill="#EBD42C"
              stroke="#2A1D1A"
              strokeWidth={4}
            />
            <rect
              x={-17}
              y={-6}
              width={34}
              height={5}
              rx={2.5}
              fill="#F2E5C6"
              stroke="#2A1D1A"
              strokeWidth={2}
            />
            <rect
              x={-17}
              y={1}
              width={34}
              height={5}
              rx={2.5}
              fill="#F2E5C6"
              stroke="#2A1D1A"
              strokeWidth={2}
            />
          </g>
        </svg>

        <div
          ref={cardRef}
          data-card-drag
          role={reduceMotion ? undefined : 'button'}
          tabIndex={reduceMotion ? undefined : 0}
          aria-label={
            reduceMotion
              ? undefined
              : 'Portfolio ID card. Drag it, or use the arrow keys, to swing it.'
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          className={`absolute left-0 top-0 z-20 w-full select-none outline-none focus-visible:ring-[3px] focus-visible:ring-[#1F5F6B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EBD42C] ${
            reduceMotion ? '' : 'cursor-grab active:cursor-grabbing'
          }`}
          style={{
            transform: `translateY(${CARD_TOP_OFFSET}px)`,
            transformOrigin: '0 0',
            touchAction: 'pan-y',
          }}
        >
          <div className="relative border-[3px] border-[#2A1D1A] bg-[#F2E5C6] shadow-[8px_8px_0_#2A1D1A]">
            {/* <div
              aria-hidden="true"
              className="absolute left-1/2 top-3 z-[2] h-[14px] w-[68px] -translate-x-1/2 rounded-full border-2 border-[#2A1D1A] bg-[#EBD42C] shadow-[inset_2px_2px_0_rgba(0,0,0,0.25)]"
            /> */}

            <div className="flex items-center justify-between gap-4 border-b-[3px] border-[#2A1D1A] bg-[#D9457F] px-4 pb-3.5 pt-11 text-[#F2E5C6] sm:px-[22px]">
              <span className="text-[12px] font-bold tracking-[0.22em]">
                PORTFOLIO ID
              </span>
              <span className="font-note text-[22px] leading-none">No. 2026</span>
            </div>

            <div className="p-4 sm:p-[22px]">
              <div className="relative h-[200px] overflow-hidden border-2 border-[#2A1D1A] sm:h-[240px]">
                <img
                  src="/assets/profile/portfolio_card.webp"
                  alt="Phal Chhoeunthebdey"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <p className="font-khmer-display mt-2.5 -rotate-3 text-center text-[52px] leading-[1.5] text-[#CB3A74]">
                ធិបតី
              </p>

              <div className="mt-1">
                {DETAILS.map((detail) => (
                  <DetailRow key={detail.label} {...detail} />
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <BrandFlower size={28} />
                <span className="font-note text-[20px] leading-[1.1]">
                  Available for work now, open to any role
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="h-4 border-t-[3px] border-[#2A1D1A]"
              style={{ background: STRIPES }}
            />
          </div>
        </div>

        {!reduceMotion && (
          <p
            aria-hidden="true"
            className="font-note absolute inset-x-0 top-full mt-4 text-center text-[17px] leading-none text-[#2A1D1A]/60"
          >
            ← drag the card to swing it →
          </p>
        )}

        <figcaption className="sr-only">
          Portfolio ID card for thebdey, backend developer in Phnom Penh.
        </figcaption>
      </figure>
    </motion.div>
  )
}
