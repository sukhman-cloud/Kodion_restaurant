/*
 * Desktop: depth for the hero slider (the demo screens beside the form).
 *
 * As the pointer moves over the slider, the stack of screens tilts a few
 * degrees toward it and a soft light follows it (--dh-x, --dh-y, --dh-rx,
 * --dh-ry); it settles back when the pointer leaves. The per-slide motion
 * (a loading line in the browser bar, a glint across the phones) is CSS
 * only, in kinetic.css ("Desktop: hero slider"). Nothing runs on phones or
 * for reduced motion.
 */

export function createDeskHero(kdl: HTMLElement): { destroy(): void } | null {
  if (!window.matchMedia("(min-width: 900px) and (hover: hover)").matches) return null;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const slider = kdl.querySelector<HTMLElement>("#hero-slider");
  if (!slider) return null;

  slider.classList.add("dh");
  let frame = 0;
  let last: PointerEvent | null = null;

  const apply = () => {
    frame = 0;
    if (!last) return;
    const r = slider.getBoundingClientRect();
    const x = (last.clientX - r.left) / r.width;
    const y = (last.clientY - r.top) / r.height;
    slider.style.setProperty("--dh-x", `${(x * 100).toFixed(1)}%`);
    slider.style.setProperty("--dh-y", `${(y * 100).toFixed(1)}%`);
    slider.style.setProperty("--dh-ry", `${((x - 0.5) * 3.5).toFixed(2)}deg`);
    slider.style.setProperty("--dh-rx", `${((0.5 - y) * 3).toFixed(2)}deg`);
  };
  const onMove = (event: PointerEvent) => {
    last = event;
    slider.classList.add("dh-on");
    if (!frame) frame = requestAnimationFrame(apply);
  };
  const onLeave = () => {
    last = null;
    slider.classList.remove("dh-on");
    ["--dh-rx", "--dh-ry"].forEach((p) => slider.style.removeProperty(p));
  };

  slider.addEventListener("pointermove", onMove);
  slider.addEventListener("pointerleave", onLeave);

  return {
    destroy() {
      cancelAnimationFrame(frame);
      slider.removeEventListener("pointermove", onMove);
      slider.removeEventListener("pointerleave", onLeave);
      slider.classList.remove("dh", "dh-on");
      ["--dh-x", "--dh-y", "--dh-rx", "--dh-ry"].forEach((p) => slider.style.removeProperty(p));
    },
  };
}
