// Finish a wheel or touch gesture only when the next panel is mostly in view.
// Native proximity can pull a small wheel step back to its starting point.
export function enableSectionSnap() {
  let timer = 0;
  let direction = 0;
  let touchOrigin = 0;
  let touching = false;

  function cancel() {
    window.clearTimeout(timer);
    direction = 0;
    touching = false;
  }

  function settle() {
    const travel = direction;
    cancel();
    if (!travel || document.querySelector("dialog[open]")) return;
    const height = document.documentElement.clientHeight;
    if (window.visualViewport && window.visualViewport.scale !== 1) return;

    // Measure after the gesture so reflow, expanded answers and the pinned
    // statement all count at their current height. Never target the footer.
    const panels = document.querySelectorAll(
      "main > section, main > .section, main > div:not(.service-page) > .section, " +
        ".service-page > section, .service-page > .section, .service-page > div > .section, main > article > div",
    );
    for (const panel of panels) {
      const box = panel.getBoundingClientRect();
      const distance = travel * box.top;
      if (distance <= 1 || distance > height * 0.38) continue;
      if (Math.abs(box.height - height) < 1) {
        window.scrollBy({ top: box.top, behavior: "smooth" });
      }
      break;
    }
  }

  function schedule() {
    if (!direction || touching) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(settle, 140);
  }
  function wheel(event: WheelEvent) {
    if (
      event.ctrlKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      (event.target instanceof Element &&
        event.target.closest("textarea,select,dialog"))
    ) {
      cancel();
      return;
    }
    // A passive wheel event can arrive after the compositor has scrolled.
    direction = Math.sign(event.deltaY);
    schedule();
  }
  function start(event: TouchEvent) {
    cancel();
    if (event.touches.length === 1) {
      touching = true;
      touchOrigin = window.scrollY;
    }
  }
  function end() {
    if (!touching) return;
    direction = Math.sign(window.scrollY - touchOrigin);
    touching = false;
    schedule();
  }

  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  window.addEventListener("wheel", wheel, options);
  window.addEventListener("scroll", schedule, options);
  window.addEventListener("touchstart", start, options);
  window.addEventListener("touchend", end, options);
  for (const type of [
    "touchcancel",
    "keydown",
    "pointerdown",
    "click",
    "focusin",
    "popstate",
    "hashchange",
  ]) {
    window.addEventListener(type, cancel, options);
  }
  return () => {
    cancel();
    controller.abort();
  };
}
