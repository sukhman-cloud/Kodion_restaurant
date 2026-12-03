/*
 * Desktop: two landing sections get a finished look and motion.
 *
 *   - "AI can make a web page in minutes…": the comparison table. The Kodion
 *     column is marked by an orange band that grows down the table when it
 *     is reached; the rows slide in one after another.
 *   - "Restaurant website questions": the questions become cards that rise
 *     in, one after another, when the grid is reached.
 * Elements are tagged here (dc-*, dq-*); the look is in kinetic.css
 * ("Desktop: comparison table", "Desktop: questions"). Nothing is hidden on
 * phones or for reduced motion.
 */

export function createDeskSections(kdl: HTMLElement): { destroy(): void } | null {
  if (!window.matchMedia("(min-width: 900px)").matches) return null;
  const view = kdl.querySelector<HTMLElement>("#landing .vd");
  if (!view) return null;
  const tagged: [HTMLElement, string[]][] = [];
  const tag = (el: HTMLElement, ...names: string[]) => {
    el.classList.add(...names);
    tagged.push([el, names]);
  };
  const watched: HTMLElement[] = [];

  // The comparison table: the box whose header names "Kodion team".
  const table = Array.from(view.querySelectorAll<HTMLElement>("div")).find(
    (d) => d.firstElementChild?.children.length === 3 && /Kodion team/.test(d.firstElementChild.textContent ?? "") && d.children.length > 3,
  );
  if (table) {
    tag(table, "dc-table");
    tag(table.firstElementChild as HTMLElement, "dc-head");
    Array.from(table.children)
      .slice(1)
      .forEach((row, i) => {
        tag(row as HTMLElement, "dc-row");
        (row as HTMLElement).style.setProperty("--dk-i", String(i));
      });
    watched.push(table);
  }

  // The questions: the grid after the "Restaurant website questions" heading.
  const heading = Array.from(view.querySelectorAll("h2")).find((h) => /Restaurant website questions/.test(h.textContent ?? ""));
  const faq = heading?.nextElementSibling as HTMLElement | null;
  if (faq && faq.querySelector(":scope > div > h3 + p")) {
    tag(faq, "dq-grid");
    Array.from(faq.children).forEach((item, i) => {
      tag(item as HTMLElement, "dq-item");
      (item as HTMLElement).style.setProperty("--dk-i", String(i));
    });
    watched.push(faq);
  }
  if (!watched.length) return null;

  const moving = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (moving) kdl.classList.add("dx");
  const watch = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("dx-in")),
    { threshold: 0.12 },
  );
  watched.forEach((el) => watch.observe(el));

  return {
    destroy() {
      watch.disconnect();
      kdl.classList.remove("dx");
      watched.forEach((el) => el.classList.remove("dx-in"));
      tagged.forEach(([el, names]) => {
        el.classList.remove(...names);
        el.style.removeProperty("--dk-i");
      });
    },
  };
}
