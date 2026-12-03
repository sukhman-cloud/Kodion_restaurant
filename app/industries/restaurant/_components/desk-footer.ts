/*
 * The footer, on desktop (landing page and demo pages) and on phones
 * (landing page).
 *
 * The phone number and email, plain text in the design, become two links
 * (call, write) so the look in kinetic.css ("Desktop: footer", "Phones: the
 * closing section and the footer") can show them as buttons. The words stay
 * the same; destroy() puts the text back.
 */

/** Turns "phone · email" in `contact` into two links; returns the undo. */
function linkContact(contact: HTMLElement | null, cls: string): (() => void) | null {
  const text = contact?.textContent ?? "";
  const [phone, email] = text.split("·").map((s) => s.trim());
  if (!contact || !phone || !email?.includes("@")) return null;
  const call = document.createElement("a");
  call.className = `${cls}-call`;
  call.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
  call.textContent = phone;
  const mail = document.createElement("a");
  mail.className = `${cls}-mail`;
  mail.href = `mailto:${email}`;
  mail.textContent = email;
  contact.classList.add(`${cls}-contact`);
  contact.replaceChildren(call, mail);
  return () => {
    contact.classList.remove(`${cls}-contact`);
    contact.textContent = text;
  };
}

export function createDeskFooter(kdl: HTMLElement): { destroy(): void } | null {
  const desktop = window.matchMedia("(min-width: 900px)").matches;
  const cls = desktop ? "df" : "mf";
  const footers = Array.from(kdl.querySelectorAll<HTMLElement>(desktop ? ".vd footer" : ".vm #get-sample + footer"));
  const undo: (() => void)[] = [];

  footers.forEach((footer) => {
    footer.classList.add(cls);
    if (!desktop) {
      const done = linkContact(footer.querySelector<HTMLElement>(":scope > span:last-child"), cls);
      if (done) undo.push(done);
      return;
    }
    // The " · " after the company name only separated it from the line; the
    // logo and a divider do that now.
    const name = footer.querySelector("div > span:first-child > strong");
    const after = name?.nextSibling;
    if (after?.nodeType === Node.TEXT_NODE && /^\s*·\s*/.test(after.textContent ?? "")) {
      const was = after.textContent ?? "";
      after.textContent = was.replace(/^\s*·\s*/, "");
      undo.push(() => {
        after.textContent = was;
      });
    }
    const done = linkContact(footer.querySelector<HTMLElement>("div > span:last-child"), cls);
    if (done) undo.push(done);
  });
  if (!footers.length) return null;

  return {
    destroy() {
      undo.forEach((fn) => fn());
      footers.forEach((f) => f.classList.remove(cls));
    },
  };
}
