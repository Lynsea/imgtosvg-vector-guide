import type { SVGProps } from "react";

/**
 * Clean JSX output pattern matching imgtosvg SVG Viewer (/svg-viewer) export:
 * - Preserves responsive viewBox
 * - Converts SVG kebab-case attributes to React camelCase
 * - Uses currentColor for effortless theme recoloring
 */
export function VectorLayerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </svg>
  );
}
