// Original vector artwork stays sharp on phones and loads without a network request.
export default function StudyArt() {
  return (
    <svg
      className="studyArt"
      viewBox="0 0 560 420"
      role="img"
      aria-labelledby="art-title"
    >
      <title id="art-title">
        An illustrated online physics lesson, notebook and pencil on a golden
        study desk
      </title>
      <defs>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#916516" opacity=".33" />
        </pattern>
        <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0V22" fill="none" stroke="#a9dcae" opacity=".18" />
        </pattern>
      </defs>
      <path fill="#f8c852" d="M0 0h560v420H0z" />
      <rect x="0" width="560" height="420" fill="url(#dots)" />
      <g fill="none" stroke="#f9df92" strokeWidth="2">
        <circle cx="300" cy="194" r="177" />
        <circle cx="300" cy="194" r="164" />
        <circle cx="300" cy="194" r="151" />
      </g>
      <g fontFamily="monospace" fontWeight="bold" fill="#665021">
        <text x="30" y="86" transform="rotate(-12 30 86)" fontSize="19">
          E = mc²
        </text>
        <text x="435" y="315" transform="rotate(10 435 315)" fontSize="17">
          λ = v/f
        </text>
      </g>
      <ellipse cx="280" cy="332" rx="200" ry="18" fill="#d5a337" />
      <g
        transform="rotate(-7 275 223)"
        stroke="#203c31"
        strokeWidth="3.5"
        strokeLinejoin="round"
      >
        <path d="M135 91q0-10 10-10h258q10 0 10 10v184H135z" fill="#92a690" />
        <rect x="130" y="77" width="276" height="195" rx="11" fill="#e7ead2" />
        <rect x="140" y="88" width="255" height="171" rx="6" fill="#1a503e" />
        <rect
          x="141"
          y="89"
          width="253"
          height="170"
          fill="url(#grid)"
          stroke="none"
        />
        <circle cx="269" cy="83" r="1.7" fill="#294333" stroke="none" />
        <g fill="none" strokeWidth="2.7" stroke="#dafa91">
          <ellipse cx="270" cy="179" rx="64" ry="23" />
          <ellipse
            cx="270"
            cy="179"
            rx="64"
            ry="23"
            transform="rotate(60 270 179)"
          />
          <ellipse
            cx="270"
            cy="179"
            rx="64"
            ry="23"
            transform="rotate(-60 270 179)"
          />
        </g>
        <circle cx="270" cy="179" r="10" fill="#ffcf56" />
        <g fill="#ffc85a" stroke="none">
          <circle cx="329" cy="187" r="6" />
          <circle cx="240" cy="126" r="6" />
          <circle cx="249" cy="225" r="6" />
        </g>
        <path d="m130 270-55 36 6 8h286l39-40v-4z" fill="#92a890" />
        <path d="m130 270-55 35h291l40-35z" fill="#dce4c8" />
        <path d="m141 276-21 12h224l17-12z" fill="#809581" strokeWidth="1.8" />
        <path d="m205 292-10 7h49l9-7z" fill="#c0cfb5" strokeWidth="1.5" />
        <path d="m134 281 220 0" strokeWidth="1" />
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={"m" + (147 + i * 14) + " 276 -13 12"}
            strokeWidth="1"
          />
        ))}
      </g>
      <g transform="rotate(13 440 105)" stroke="#233e32" strokeWidth="3">
        <rect x="407" y="64" width="80" height="62" rx="13" fill="#ed884d" />
        <rect x="403" y="60" width="80" height="62" rx="13" fill="#ff9c65" />
        <path d="m435 76 22 15-22 14z" fill="#fff5d6" />
      </g>
      <g transform="rotate(-12 103 288)" stroke="#233e32" strokeWidth="3">
        <path d="M35 287h91v20H35q-13-10 0-20z" fill="#eee9c8" />
        <path
          d="M34 282h93v6H37q-9 7 0 15h90v6H33q-18-14 1-27z"
          fill="#76ae84"
        />
        <path d="M42 266h80v15H42q-13-8 0-15z" fill="#fcf2d6" />
        <path
          d="M41 261h83v5H43q-9 5 0 12h82v5H40q-16-12 1-22z"
          fill="#fa9668"
        />
      </g>
      <g transform="rotate(33 445 228)" stroke="#294331" strokeWidth="2.5">
        <rect x="440" y="182" width="12" height="82" rx="3" fill="#f88653" />
        <path d="m440 263 6 14 6-14z" fill="#fbe8b9" />
        <path d="m444 273 2 4 2-4" fill="#244a38" />
      </g>
      <g fill="#fff3b5" stroke="#3b4831" strokeWidth="2">
        <path d="m88 137 4 12 12 4-12 4-4 12-4-12-12-4 12-4z" />
        <path d="m462 143 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
      </g>
    </svg>
  );
}
