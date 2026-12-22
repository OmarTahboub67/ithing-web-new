const PATTERN_ID = "logo-pattern";

/** Render once on a page that uses LogoPattern: SVG ids must be unique. */
export function LogoPatternDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <mask
          id="logo-outline-mask"
          maskUnits="userSpaceOnUse"
          x="-50"
          y="-50"
          width="100"
          height="100"
        >
          <rect x="-50" y="-50" width="100" height="100" fill="#fff" />
          <circle cx="3" cy="-4" r="25" fill="#000" />
          <path
            d="M3-4L-40.6-71.1M3-4L56.5-63.4M3-4L69.3 40.7M3-4L-54.5 51.6"
            stroke="#000"
            strokeWidth="5"
          />
        </mask>
        <symbol id="logo-outline" viewBox="-50 -50 100 100" overflow="visible">
          <g fill="none" stroke="currentColor">
            <g mask="url(#logo-outline-mask)">
              <rect
                x="-33"
                y="-33"
                width="66"
                height="66"
                rx="15"
                transform="rotate(45)"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <circle
              cx="3"
              cy="-4"
              r="24"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0-13Q2-2 13 0Q2 2 0 13Q-2 2-13 0Q-2-2 0-13Z"
              transform="translate(3 -4) rotate(38)"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </symbol>
        <pattern
          id={PATTERN_ID}
          width="140"
          height="140"
          patternUnits="userSpaceOnUse"
        >
          <use
            href="#logo-outline"
            x="45"
            y="45"
            width="50"
            height="50"
            className="text-pat"
          />
        </pattern>
      </defs>
    </svg>
  );
}

/** The logo shape as a light outline, repeated to fill the parent. */
export function LogoPattern() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="100%" height="100%" fill={`url(#${PATTERN_ID})`} />
    </svg>
  );
}
