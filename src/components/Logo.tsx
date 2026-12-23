// The Trilot logo: three rising dots, then the lowercase wordmark.
// The wordmark is outlined Familjen Grotesk, so it looks the same before fonts load.
// During a season (see data/seasons.ts) the yellow dot dresses up.

import { useSeason } from "../lib/useSeason";

type LogoProps = {
  // How many dots are filled in (0 to 3). The navbar fills them as you scroll.
  filled?: number;
  className?: string;
};

const dots = [
  { cx: 15, cy: -15 },
  { cx: 57, cy: -50 },
  { cx: 99, cy: -85 },
];

export function Logo({ filled = 3, className }: LogoProps) {
  const season = useSeason();
  return (
    <svg
      viewBox="0 -127 502 131"
      className={className ?? "h-7 w-auto"}
      role="img"
      aria-label="Trilot"
    >
      {dots.map((dot, i) => {
        const on = i < filled;
        const last = i === dots.length - 1;
        return (
          <circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r={on ? 15 : 13.5}
            className={last ? "fill-yellow stroke-yellow" : "fill-current stroke-current"}
            // An empty dot is just its outline
            fillOpacity={on ? 1 : 0}
            strokeWidth={on ? 0 : 3}
            style={{ transition: "fill-opacity 0.3s, stroke-width 0.3s" }}
          />
        );
      })}
      {season === "christmas" && <SantaHat />}
      <path transform="translate(150 0)" fill="currentColor" d="M 24.30 0.00 C 22.00 -2.70 20.18 -5.95 18.82 -9.75 C 17.48 -13.55 16.80 -19.25 16.80 -26.85 L 16.80 -72.90 L 4.50 -72.90 L 4.50 -90.00 L 17.10 -90.00 L 17.10 -112.50 L 40.95 -112.50 L 40.95 -90.00 L 55.50 -90.00 L 55.50 -72.90 L 40.95 -72.90 L 40.95 -29.40 C 40.95 -21.50 41.85 -15.45 43.65 -11.25 C 45.45 -7.05 47.60 -3.60 50.10 -0.90 L 50.10 0.00 Z M 24.30 0.00 M 65.40 0.00 L 65.40 -90.00 L 87.60 -90.00 L 87.60 -73.50 L 91.20 -73.50 C 91.80 -76.50 92.92 -79.32 94.58 -81.98 C 96.23 -84.62 98.75 -86.77 102.15 -88.43 C 105.55 -90.07 110.10 -90.90 115.80 -90.90 L 120.60 -90.90 L 120.60 -69.00 L 114.00 -69.00 C 105.50 -69.00 99.33 -66.85 95.48 -62.55 C 91.62 -58.25 89.70 -51.80 89.70 -43.20 L 89.70 0.00 Z M 65.40 0.00 M 130.80 0.00 L 130.80 -90.00 L 155.10 -90.00 L 155.10 0.00 Z M 142.95 -100.35 C 138.65 -100.35 135.40 -101.48 133.20 -103.73 C 131.00 -105.98 129.90 -108.90 129.90 -112.50 C 129.90 -116.10 131.00 -119.02 133.20 -121.27 C 135.40 -123.52 138.65 -124.65 142.95 -124.65 C 147.25 -124.65 150.50 -123.52 152.70 -121.27 C 154.90 -119.02 156.00 -116.10 156.00 -112.50 C 156.00 -108.90 154.90 -105.98 152.70 -103.73 C 150.50 -101.48 147.25 -100.35 142.95 -100.35 Z M 142.95 -100.35 M 179.25 0.00 C 176.45 -3.20 174.48 -6.82 173.32 -10.88 C 172.18 -14.93 171.60 -20.25 171.60 -26.85 L 171.60 -120.00 L 195.90 -120.00 L 195.90 -29.40 C 195.90 -21.80 196.75 -15.88 198.45 -11.62 C 200.15 -7.38 202.40 -3.80 205.20 -0.90 L 205.20 0.00 Z M 179.25 0.00 M 252.00 2.25 C 237.10 2.25 225.98 -2.02 218.63 -10.57 C 211.27 -19.12 207.60 -30.60 207.60 -45.00 C 207.60 -59.40 211.27 -70.88 218.63 -79.43 C 225.98 -87.98 237.10 -92.25 252.00 -92.25 C 266.90 -92.25 278.02 -87.98 285.38 -79.43 C 292.73 -70.88 296.40 -59.40 296.40 -45.00 C 296.40 -30.60 292.73 -19.12 285.38 -10.57 C 278.02 -2.02 266.90 2.25 252.00 2.25 Z M 252.00 -13.95 C 258.64 -13.95 263.50 -16.55 266.58 -21.75 C 269.66 -26.95 271.20 -34.73 271.20 -45.07 C 271.20 -55.43 269.66 -63.18 266.58 -68.32 C 263.50 -73.48 258.64 -76.05 252.00 -76.05 C 245.36 -76.05 240.50 -73.48 237.42 -68.32 C 234.34 -63.18 232.80 -55.43 232.80 -45.07 C 232.80 -34.73 234.34 -26.95 237.42 -21.75 C 240.50 -16.55 245.36 -13.95 252.00 -13.95 Z M 252.00 -13.95 M 320.40 0.00 C 318.10 -2.70 316.28 -5.95 314.92 -9.75 C 313.58 -13.55 312.90 -19.25 312.90 -26.85 L 312.90 -72.90 L 300.60 -72.90 L 300.60 -90.00 L 313.20 -90.00 L 313.20 -112.50 L 337.05 -112.50 L 337.05 -90.00 L 351.60 -90.00 L 351.60 -72.90 L 337.05 -72.90 L 337.05 -29.40 C 337.05 -21.50 337.95 -15.45 339.75 -11.25 C 341.55 -7.05 343.70 -3.60 346.20 -0.90 L 346.20 0.00 Z M 320.40 0.00" />
    </svg>
  );
}

// A little Santa hat that sits on the yellow dot, leaning with the dots
function SantaHat() {
  return (
    <g aria-hidden="true">
      <path d="M84 -95 C 88 -112, 104 -128, 126 -122 C 120 -116, 116 -108, 116 -94 Z" fill="#d7353b" />
      <path d="M100 -118 C 108 -124, 118 -126, 126 -122 C 120 -116, 116 -108, 116 -100 C 112 -108, 106 -114, 100 -118 Z" fill="#b02a30" />
      <rect x="81" y="-99" width="38" height="9" rx="4.5" fill="#f1f6f4" transform="rotate(-6 100 -94)" />
      <circle cx="127" cy="-121" r="6" fill="#f1f6f4" />
    </g>
  );
}

// Just the three dots, for small spaces like avatars and the favicon
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -100 114 100" className={className} aria-hidden="true">
      <circle cx="15" cy="-15" r="15" fill="currentColor" />
      <circle cx="57" cy="-50" r="15" fill="currentColor" />
      <circle cx="99" cy="-85" r="15" className="fill-yellow" />
    </svg>
  );
}
