export function ArchitectureArt({ chapter }: { chapter: string }) {
  const violet = chapter === "1";
  return (
    <svg
      className="architecture"
      viewBox="0 0 400 240"
      aria-hidden="true"
      fill="none"
      stroke="#32196d"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#c6b8ed" stroke="none" />
        </pattern>
        <linearGradient id="cylinder">
          <stop stopColor="#fefeff" />
          <stop offset=".55" stopColor="#e6deff" />
          <stop offset="1" stopColor="#b3a0ff" />
        </linearGradient>
      </defs>
      <path fill="url(#dots)" stroke="none" d="M0 30h390v188H0z" />
      <g stroke="#7455cf" strokeWidth="1.4">
        <path
          d="m12 162 60-31 65 34 34-17m36 37 63 33 58-30 38 20M204 56l53-28 67 35 35-18M61 76l76-39 31 16"
          strokeDasharray="5 4"
        />
        <path d="m22 111 84 43 84-43m20 37 60 31 95-50M131 204l57-30 95-49" />
        {[
          [22, 111],
          [106, 154],
          [365, 129],
          [131, 204],
          [257, 28],
          [270, 218],
          [137, 37],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="#fff" />
        ))}
      </g>
      <path fill="#d9cefa" stroke="none" d="m119 163 89-46 89 46-89 46z" />
      {[153, 124, 95].map((y, i) => (
        <g key={y} transform={"translate(198 " + y + ")"}>
          <path
            fill={["#a995ff", "#fff", "#7851ff"][i]}
            d="M-88 0v14L0 60l88-46V0z"
          />
          <path
            fill={["#8263ed", "#dfd8ff", "#4920c6"][i]}
            d="M0 46v14l88-46V0z"
          />
          <path
            fill={["#d5caff", "#faf9ff", "#997cff"][i]}
            d="M-88 0 0-46 88 0 0 46z"
          />
          <path
            d="m-76 13 21 11"
            stroke={i === 2 ? "white" : "#5331bc"}
            strokeWidth="3"
          />
          <path
            d="m59 22 4-2m3-1.5 4-2m3-1.5 4-2"
            stroke="#30126e"
            strokeWidth="3"
          />
        </g>
      ))}
      {violet ? (
        <g transform="translate(198 47)">
          {[38, 19, 0].map((y) => (
            <g key={y} transform={"translate(0 " + y + ")"}>
              <path fill="url(#cylinder)" d="M-42 0v18c0 23 84 23 84 0V0" />
              <ellipse rx="42" ry="16" fill="#fff" />
              <path d="m-32 16 12 4" stroke="#7146ed" strokeWidth="3" />
            </g>
          ))}
          <ellipse rx="28" ry="9" stroke="#aa94ff" strokeDasharray="4 3" />
        </g>
      ) : (
        <g>
          {[32, 60, 88].map((h, i) => (
            <g
              key={i}
              transform={
                "translate(" + (156 + 34 * i) + " " + (94 - i * 6) + ")"
              }
            >
              <rect y={-h} width="22" height={h} fill="url(#cylinder)" />
              <path
                d={"M0 " + -h + "l9 -5h22v" + h + "l-9 5v-" + h + "z"}
                fill="#c2adff"
              />
            </g>
          ))}
        </g>
      )}
      {[
        [72, 90, 1],
        [317, 141, 0.85],
        [291, 67, 0.42],
      ].map(([x, y, k], i) => (
        <g
          key={x}
          transform={"translate(" + x + " " + y + ") scale(" + k + ")"}
        >
          <path d="M-25 0 0-13 25 0 0 13Z" fill={i ? "#fff" : "#ffbb9a"} />
          <path d="M-25 0v29L0 42V13Z" fill={i ? "#bda9ff" : "#ff926c"} />
          <path d="M25 0v29L0 42V13Z" fill={i ? "#7456ef" : "#ff6544"} />
        </g>
      ))}
      <g stroke="#724ae1" strokeWidth="2">
        <path d="M91 46v15m-7-7h14m210 46v16m-8-8h16M60 172v12m-6-6h12" />
      </g>
    </svg>
  );
}
