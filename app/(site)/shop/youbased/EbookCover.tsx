import { readFileSync } from "node:fs";
import path from "node:path";

// The cover is drawn as an SVG that uses the site's own fonts, so it is
// inlined rather than loaded as an <img> (an <img> can't use web fonts).
const svg = readFileSync(
  path.join(process.cwd(), "public/images/youbased/cover.svg"),
  "utf8",
).replace(
  'viewBox="0 0 640 620"',
  'viewBox="130 70 390 470" width="100%" height="auto"',
);

export function EbookCover({ className = "" }: { className?: string }) {
  return (
    <div
      className={className}
      // Static file from this repo, not user input.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
