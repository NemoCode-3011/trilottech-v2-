import { cn } from "../lib/cn";

type LiveLineProps = {
  // The SVG path to draw, in the coordinates of viewBox
  d: string;
  viewBox: string;
  // Starts the drawing. Leave it true to draw on page load.
  drawn?: boolean;
  // Seconds the drawing takes
  duration?: number;
  delay?: number;
  // "none" stretches the line to fill its box, which suits loops around photos
  preserveAspectRatio?: string;
  className?: string;
};

// The hand-drawn line that runs through the site: it draws the logo in the hero,
// circles the work, runs along the process and comes back at the end.
// pathLength="1" lets one dash cover any path, so we only animate its offset from 1 to 0.
export function LiveLine({
  d,
  viewBox,
  drawn = true,
  duration = 2.4,
  delay = 0,
  preserveAspectRatio,
  className,
}: LiveLineProps) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={cn("pointer-events-none overflow-visible", className)}
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        // Browsers measure dashes in screen pixels once a stroke stops scaling, which leaves
        // gaps in a stretched line. So stretched lines let their stroke scale instead.
        vectorEffect={preserveAspectRatio === "none" ? undefined : "non-scaling-stroke"}
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        style={{
          transition: `stroke-dashoffset ${duration}s ease-in-out ${delay}s`,
        }}
      />
    </svg>
  );
}
