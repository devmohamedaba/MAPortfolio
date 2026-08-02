interface LogoProps {
  variant?: "full" | "compact";
  className?: string;
}

/**
 * Signature-style logo: "Mohamed Abayazid" in a flowing script (Yellowtail),
 * underlined by a single connecting stroke that begins as a magnifying
 * glass (SEO) on the left and ends as code brackets </> (front-end
 * development) on the right — one continuous line linking both areas
 * of expertise instead of two unrelated icons.
 *
 * variant="full": the complete signature (desktop navbar, footer, etc.)
 * variant="compact": "MA" signature only, same visual language, for
 * narrow mobile widths where the full name signature won't fit.
 */
export default function Logo({ variant = "full", className = "" }: LogoProps) {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 150 90"
        fill="none"
        className={className}
        role="img"
        aria-label="Mohamed Abayazid signature logo"
      >
        <text
          x="75"
          y="48"
          textAnchor="middle"
          fontFamily="'Yellowtail', cursive"
          fontSize="34"
          fill="currentColor"
        >
          M A
        </text>
        <path
          d="M22 58 Q75 68 128 58"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
        />
        <circle
          cx="16"
          cy="53"
          r="7"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
        />
        <line
          x1="21"
          y1="58"
          x2="26.5"
          y2="63.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="136"
          y="61"
          fontFamily="monospace"
          fontSize="14"
          fontWeight="700"
          fill="currentColor"
        >
          {"</>"}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 110"
      fill="none"
      className={className}
      role="img"
      aria-label="Mohamed Abayazid signature logo"
    >
      <text
        x="200"
        y="58"
        textAnchor="middle"
        fontFamily="'Yellowtail', cursive"
        fontSize="38"
        fill="currentColor"
      >
        Mohamed Abayazid
      </text>
      <path
        d="M40 78 Q200 92 360 78"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
      <circle
        cx="34"
        cy="73"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
      <line
        x1="40.5"
        y1="79.5"
        x2="47"
        y2="86"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="366"
        y="82"
        fontFamily="monospace"
        fontSize="18"
        fontWeight="700"
        fill="currentColor"
      >
        {"</>"}
      </text>
    </svg>
  );
}
