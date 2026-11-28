/** Full-width torn-paper edge revealing the footer background beneath the page. */
export function TornPaperDivider() {
  return (
    <div aria-hidden="true" className="relative z-[11] -mb-px h-8 w-full overflow-hidden sm:h-10 lg:h-12">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="torn-paper-shadow" x="-2%" y="-20%" width="104%" height="160%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="1.8" floodColor="#2A1D1A" floodOpacity="0.12" />
          </filter>
        </defs>
        <path
          filter="url(#torn-paper-shadow)"
          fill="#EBD42C"
          d="M0,0 L1440,0 L1440,28
             L1412,34 L1384,26 L1352,36 L1322,24 L1290,38 L1258,27 L1226,35 L1194,23 L1162,37 L1130,25 L1098,36 L1066,24 L1034,38 L1002,26 L970,35 L938,23 L906,37 L874,25 L842,36 L810,24 L778,38 L746,27 L714,35 L682,23 L650,37 L618,25 L586,36 L554,24 L522,38 L490,26 L458,35 L426,23 L394,37 L362,25 L330,36 L298,24 L266,38 L234,27 L202,35 L170,23 L138,37 L106,25 L74,36 L42,24 L16,34 L0,26 Z"
        />
        <path
          fill="none"
          stroke="rgba(42,29,26,0.08)"
          strokeWidth="1.2"
          d="M1440,28
             L1412,34 L1384,26 L1352,36 L1322,24 L1290,38 L1258,27 L1226,35 L1194,23 L1162,37 L1130,25 L1098,36 L1066,24 L1034,38 L1002,26 L970,35 L938,23 L906,37 L874,25 L842,36 L810,24 L778,38 L746,27 L714,35 L682,23 L650,37 L618,25 L586,36 L554,24 L522,38 L490,26 L458,35 L426,23 L394,37 L362,25 L330,36 L298,24 L266,38 L234,27 L202,35 L170,23 L138,37 L106,25 L74,36 L42,24 L16,34 L0,26"
        />
      </svg>
    </div>
  )
}
