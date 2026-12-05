// How much an element is drawn scaled (e.g. inside a LiveEmbed): 1 on a full-size
// screen. Floating panels portal to <body>, outside that scale, so they apply it
// themselves. SVG marks have no layout width, so their nearest div is measured.
export function renderedScale(element: Element | null): number {
  const box = element instanceof HTMLElement ? element : element?.closest("div");
  return box?.offsetWidth ? box.getBoundingClientRect().width / box.offsetWidth : 1;
}
