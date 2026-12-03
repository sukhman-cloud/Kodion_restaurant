/*
 * Phones: the delivery-app calculator told as two steps.
 *
 *   1  Your numbers            (the three steppers, each with an icon)
 *   2  What the apps cost you  (the monthly fee; a bar showing the 3 in 10
 *                               orders that could come direct; what you keep
 *                               a month and a year; when Level 2 pays back)
 *
 * The figures stay the page's own (data-t="cFee", "cKeep", "cWeeks"); this
 * only adds labels, the bar and the yearly figure, which follows "cKeep".
 * The look is in kinetic.css ("Phones: calculator story").
 */

export function createCalcStory(kdl: HTMLElement): { destroy(): void } | null {
  const section = kdl.querySelector<HTMLElement>('#landing .vm section:has([data-t="cFee"])');
  const inputs = section?.querySelector<HTMLElement>(":scope > div:nth-of-type(2)");
  const result = section?.querySelector<HTMLElement>(":scope > div:nth-of-type(3)");
  const keep = section?.querySelector<HTMLElement>('[data-t="cKeep"]');
  if (!section || !inputs || !result || !keep) return null;

  const added: Element[] = [];
  const step = (n: string, text: string) => {
    const p = document.createElement("p");
    p.className = "cx-step";
    p.innerHTML = `<span aria-hidden="true">${n}</span>`;
    p.append(text);
    added.push(p);
    return p;
  };
  inputs.before(step("1", "Your numbers"));
  result.before(step("2", "What the apps cost you"));

  // The bar: the whole fee, with the share that direct orders would save.
  const blocks = result.querySelectorAll<HTMLElement>(":scope > div");
  const names = ["cx-fee", "cx-keep", "cx-pay"];
  blocks.forEach((b, i) => {
    if (names[i]) b.classList.add(names[i]);
  });
  result.querySelector(":scope > span:last-child")?.classList.add("cx-note");
  const bar = document.createElement("div");
  bar.className = "cx-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML =
    '<div class="cx-track"><span class="cx-apps"></span><span class="cx-you"></span></div>' +
    '<div class="cx-legend"><span class="cx-l-apps">Still to the apps</span><span class="cx-l-you">Kept by you</span></div>';
  blocks[0]?.after(bar);
  added.push(bar);

  // A year of what you keep.
  const year = document.createElement("span");
  year.className = "cx-year";
  blocks[1]?.append(year);
  added.push(year);
  const updateYear = () => {
    const text = keep.textContent ?? "";
    const n = Number(text.replace(/[^\d.]/g, ""));
    if (!n) return;
    const symbol = text.trim().match(/^[^\d\s]+/)?.[0] ?? "";
    year.textContent = `That's about ${symbol}${(Math.round((n * 12) / 10) * 10).toLocaleString("en-US")} a year.`;
  };
  updateYear();
  const mo = new MutationObserver(updateYear);
  mo.observe(keep, { childList: true, characterData: true, subtree: true });

  section.classList.add("cx");

  return {
    destroy() {
      mo.disconnect();
      added.forEach((el) => el.remove());
      section.classList.remove("cx");
      blocks.forEach((b) => b.classList.remove(...names));
      result.querySelector(".cx-note")?.classList.remove("cx-note");
    },
  };
}
