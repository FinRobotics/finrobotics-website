/**
 * For in-page links like "/#fuer-unternehmen": after the router has navigated
 * (or if we're already on the page), scroll the target section into view.
 */
export function scrollToHash(href: string) {
  const id = href.split("#")[1];
  if (!id) return;
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}
