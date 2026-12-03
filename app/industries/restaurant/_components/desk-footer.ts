/*
 * Desktop: the footer (landing page and demo pages).
 *
 * The phone number and email, plain text in the design, become two links
 * (call, write) so the look in kinetic.css ("Desktop: footer") can show
 * them as buttons. The words stay the same; destroy() puts the text back.
 */

export function createDeskFooter(kdl: HTMLElement): { destroy(): void } | null {
  if (!window.matchMedia("(min-width: 900px)").matches) return null;
  const footers = Array.from(kdl.querySelectorAll<HTMLElement>(".vd footer"));
  const undo: (() => void)[] = [];

  footers.forEach((footer) => {
    footer.classList.add("df");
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
    const contact = footer.querySelector<HTMLElement>("div > span:last-child");
    const text = contact?.textContent ?? "";
    const [phone, email] = text.split("·").map((s) => s.trim());
    if (!contact || !phone || !email?.includes("@")) return;
    const call = document.createElement("a");
    call.className = "df-call";
    call.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
    call.textContent = phone;
    const mail = document.createElement("a");
    mail.className = "df-mail";
    mail.href = `mailto:${email}`;
    mail.textContent = email;
    contact.classList.add("df-contact");
    contact.replaceChildren(call, mail);
    undo.push(() => {
      contact.classList.remove("df-contact");
      contact.textContent = text;
    });
  });
  if (!footers.length) return null;

  return {
    destroy() {
      undo.forEach((fn) => fn());
      footers.forEach((f) => f.classList.remove("df"));
    },
  };
}
