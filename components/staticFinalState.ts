// TEMP design aid for the Software Observability page: when the page's <main>
// carries STATIC_FINAL_ATTRIBUTE (see STATIC_FINAL_STATE in its page.tsx), every
// scroll-driven draw/reveal/pin inside it renders its finished state and skips
// its GSAP setup. Scoped by DOM ancestry (not a global) so the shared
// components (LabelBlock, Block, SectionIntroduction) behave normally on every
// other page.
export const STATIC_FINAL_ATTRIBUTE = "data-static-final";

export function isStaticFinal(el: Element | null | undefined): boolean {
  return !!el?.closest(`[${STATIC_FINAL_ATTRIBUTE}]`);
}
