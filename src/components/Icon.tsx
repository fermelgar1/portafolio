/**
 * Iconos de Lucide (https://lucide.dev, licencia ISC) copiados como SVG inline:
 * sin librería JS ni requests. Trazo 2 px en rejilla 24, `currentColor`.
 * Para añadir uno: copiar los `d` de su SVG en lucide.dev (rect/circle → path).
 */
const icons = {
  check: ["M20 6 9 17l-5-5"],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"],
  "message-circle": ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"],
  "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-[1.1em]" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 ${className}`}
    >
      {icons[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
