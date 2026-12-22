/** Points forwards: right in English, left in Arabic. */
export function Arrow() {
  return (
    // Plex's web subset has no arrow, so take it from the system font.
    <span
      aria-hidden="true"
      className="inline-block leading-none font-[system-ui] rtl:-scale-x-100"
    >
      →
    </span>
  );
}
