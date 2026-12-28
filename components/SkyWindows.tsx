/** Decorative hero art: two cabin windows looking out on one moving sky. */
export function SkyWindows() {
  return (
    <svg className="sky-windows" viewBox="0 0 272 236" aria-hidden="true">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2c59" />
          <stop offset="0.55" stopColor="#4f83ad" />
          <stop offset="1" stopColor="#c5dcea" />
        </linearGradient>
        <clipPath id="panes">
          <rect x="9" y="9" width="110" height="218" rx="55" />
          <rect x="153" y="9" width="110" height="218" rx="55" />
        </clipPath>
        {/* Each strip is one 300-unit tile, repeated so the drift never jumps. */}
        <g id="far-clouds">
          <path d="M14 150c4-15 24-20 35-9 9-14 34-12 39 5 15-3 24 15 12 23H20c-13-2-15-15-6-19Z" />
          <path d="M172 128c5-13 22-16 31-6 10-11 30-7 33 8 13 0 17 15 6 20h-66c-12-3-13-17-4-22Z" />
        </g>
        <g id="near-clouds">
          <path d="M0 206c18-24 46-22 60-6 16-26 58-24 70 2 18-20 50-16 60 4 20-22 58-22 70-4 14-8 30-6 40 4v40H0Z" />
        </g>
      </defs>
      <rect width="128" height="236" rx="64" fill="#fff" />
      <rect x="144" width="128" height="236" rx="64" fill="#fff" />
      <g clipPath="url(#panes)">
        <rect width="272" height="236" fill="url(#dusk)" />
        <path className="blob blob-slow" fill="#e58fb4" opacity="0.55" d="M137 30c34-6 66 14 71 45 5 33-16 68-52 72-35 4-73-14-79-47-6-34 25-64 60-70Z" />
        <path className="blob" fill="#b0125b" d="M138 48c25-7 49 9 54 32 5 26-14 48-39 52-26 4-53-9-57-33-4-25 17-44 42-51Z" />
        <g className="drift drift-slow" fill="#fff" opacity="0.6">
          <use href="#far-clouds" />
          <use href="#far-clouds" x="300" />
        </g>
        <g className="drift" fill="#e3eef6">
          <use href="#near-clouds" />
          <use href="#near-clouds" x="300" />
        </g>
      </g>
    </svg>
  );
}
