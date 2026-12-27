import React from "react";
// Plain anchors on purpose: Next client-side navigation fetches RSC payloads
// (/Portfolio/work.txt) that GitHub Pages static export does not serve at that
// path, which rendered the 404 page on mobile. Full page loads always resolve.
export default function Link({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const path = href === "/" ? "/Portfolio/" : `/Portfolio${href.endsWith("/") ? href : href + "/"}`;
  return <a href={path} {...rest}>{children}</a>;
}
