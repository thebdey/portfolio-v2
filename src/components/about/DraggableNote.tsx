import { useRef, useState } from 'react'
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowToCard } from './Decorations'

const VIEWPORT_MARGIN = 10
const DRAG_STEP = 10
const DRAG_STEP_LARGE = 40

interface DragStart {
  pointerId: number
  startX: number
  startY: number
  originX: number
  originY: number
  rect: DOMRect
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** Clamp a drag delta so the note's current box stays inside the viewport. */
function clampDelta(rect: DOMRect, dx: number, dy: number) {
  const minX = VIEWPORT_MARGIN - rect.left
  const maxX = window.innerWidth - VIEWPORT_MARGIN - rect.right
  const minY = VIEWPORT_MARGIN - rect.top
  const maxY = window.innerHeight - VIEWPORT_MARGIN - rect.bottom

  return {
    x: clamp(dx, Math.min(minX, maxX), Math.max(minX, maxX)),
    y: clamp(dy, Math.min(minY, maxY), Math.max(minY, maxY)),
  }
}

/**
 * The hand-written "drag to swing" note. It starts near the card on desktop and
 * under it on mobile, then can be dragged anywhere without affecting layout.
 */
export function DraggableNote({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef<DragStart | null>(null)

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    const element = event.currentTarget
    element.setPointerCapture(event.pointerId)
    element.focus({ preventScroll: true })
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
      rect: element.getBoundingClientRect(),
    }
    setDragging(true)
    event.preventDefault()
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const delta = clampDelta(
      drag.rect,
      event.clientX - drag.startX,
      event.clientY - drag.startY,
    )
    setOffset({ x: drag.originX + delta.x, y: drag.originY + delta.y })
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return

    dragRef.current = null
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // The browser may have released capture already.
      }
    }
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? DRAG_STEP_LARGE : DRAG_STEP
    let dx = 0
    let dy = 0

    if (event.key === 'ArrowLeft') dx = -step
    else if (event.key === 'ArrowRight') dx = step
    else if (event.key === 'ArrowUp') dy = -step
    else if (event.key === 'ArrowDown') dy = step
    else return

    event.preventDefault()
    const delta = clampDelta(
      event.currentTarget.getBoundingClientRect(),
      dx,
      dy,
    )
    setOffset((current) => ({
      x: current.x + delta.x,
      y: current.y + delta.y,
    }))
  }

  const draggingScale = dragging && !reduceMotion ? 1.05 : 1

  return (
    <div
      data-thats-me
      role="button"
      tabIndex={0}
      aria-label="Drag to swing the note"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={handleKeyDown}
      className={`z-0 touch-none select-none outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5F6B] ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        mixBlendMode: 'multiply',
      }}
    >
      <div
        className="font-hand flex w-max flex-col items-center gap-2 whitespace-nowrap text-[28px] font-bold leading-none min-[960px]:flex-row"
        style={{
          color: 'rgba(42,29,26,0.45)',
          transform: `rotate(-3deg) scale(${draggingScale})`,
          transition: reduceMotion ? undefined : 'transform 150ms ease-out',
        }}
      >
        <ArrowToCard
          className="h-9 w-16 origin-center rotate-90 min-[960px]:rotate-0 xl:h-11 xl:w-[84px]"
          color="rgba(42,29,26,0.45)"
          reduceMotion={reduceMotion}
        />
        <span>drag to swing</span>
      </div>
    </div>
  )
}
