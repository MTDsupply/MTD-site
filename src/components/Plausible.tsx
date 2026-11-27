import Script from "next/script";

/**
 * Analytics placeholder (brief, section 9): Plausible loads only when
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set; GA4 would slot in here the same way.
 * Nothing loads until the founders pick one (TODO.md).
 */
export function Plausible() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return <Script defer data-domain={domain} src="https://plausible.io/js/script.js" strategy="lazyOnload" />;
}
