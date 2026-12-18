import { companionStage } from "./game.js";

const STAGE_SCALE = { drop: 0.82, blot: 0.9, scholar: 0.97, guardian: 1 };

/** Nib, the ink sprite. Grows through four forms as your level rises. */
export default function Nib({ level = 1, mood = "idle", size = 72, className = "" }) {
  const stage = companionStage(level);
  const scale = STAGE_SCALE[stage.id] || 1;
  const hasGlasses = stage.id === "scholar" || stage.id === "guardian";
  const hasCrown = stage.id === "guardian";

  return (
    <svg
      className={`nib nib-${stage.id} nib-mood-${mood} ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={`Nib the ink sprite, ${stage.name}`}
    >
      <g className="nib-sparkles" aria-hidden="true">
        <path className="nib-spark s1" d="M14 26 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2 z" />
        <path className="nib-spark s2" d="M104 78 l1.8 4 4 1.8 -4 1.8 -1.8 4 -1.8 -4 -4 -1.8 4 -1.8 z" />
        <path className="nib-spark s3" d="M98 18 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6 z" />
      </g>
      <g transform={`translate(${60 - 60 * scale} ${106 - 106 * scale}) scale(${scale})`}>
        <g className="nib-feather" aria-hidden="true">
          <path
            d="M86 42 C90 28 98 14 112 8 C110 24 102 38 90 48 Z"
            fill="#b58a32"
            stroke="#7d5c1d"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M88 45 C94 34 101 22 108 12" fill="none" stroke="#6a4a12" strokeWidth="2" strokeLinecap="round" />
          <path d="M95 31 L101 33 M98 25 L104 27" stroke="#7d5c1d" strokeWidth="1.3" strokeLinecap="round" />
        </g>
        <path
          className="nib-body"
          d="M60 22 C70 22 84 28 93 41 C103 55 102 78 90 91 C80 101 40 101 30 91 C18 78 17 55 27 41 C36 28 50 22 60 22 Z"
          fill="#211b14"
          stroke="#120f0b"
          strokeWidth="2"
        />
        <path d="M60 24 C57 16 59 9 66 4 C67 13 65 20 64 25 Z" fill="#211b14" stroke="#120f0b" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="39" cy="42" rx="12" ry="7" fill="#3a2f22" opacity="0.7" transform="rotate(-28 39 42)" />
        <g className="nib-eyes">
          <ellipse cx="46" cy="60" rx="8" ry="8.6" fill="#f7f1e3" />
          <ellipse cx="74" cy="60" rx="8" ry="8.6" fill="#f7f1e3" />
          <circle cx="48" cy="61.5" r="3.7" fill="#17140f" />
          <circle cx="76" cy="61.5" r="3.7" fill="#17140f" />
          <circle cx="49.3" cy="60" r="1.2" fill="#fffdf7" />
          <circle cx="77.3" cy="60" r="1.2" fill="#fffdf7" />
        </g>
        <ellipse cx="33" cy="73" rx="5.5" ry="3.6" fill="#d07a62" opacity="0.7" />
        <ellipse cx="87" cy="73" rx="5.5" ry="3.6" fill="#d07a62" opacity="0.7" />
        <path d="M53 75 Q60 82 67 75" fill="none" stroke="#f7f1e3" strokeWidth="2.6" strokeLinecap="round" />
        {hasGlasses && (
          <g className="nib-glasses" fill="none" stroke="#d8b25a" strokeWidth="2.4">
            <circle cx="46" cy="60" r="11.5" />
            <circle cx="74" cy="60" r="11.5" />
            <path d="M57.5 59 Q60 55.5 62.5 59" />
            <path d="M34.5 58 L25 54 M85.5 58 L95 54" strokeLinecap="round" />
          </g>
        )}
        {hasCrown && (
          <g className="nib-crown" aria-hidden="true">
            <path
              d="M41 29 L45 12 L53 22 L60 6 L67 22 L75 12 L79 29 Z"
              fill="#d3ab4a"
              stroke="#8a6a1f"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="25" r="2.6" fill="#8a2333" />
            <circle cx="47" cy="27" r="2" fill="#8a2333" />
            <circle cx="73" cy="27" r="2" fill="#8a2333" />
          </g>
        )}
      </g>
    </svg>
  );
}
