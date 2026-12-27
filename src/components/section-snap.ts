// These are the page-level sections, including wrappers for service chapters
// and articles. Cards, the contact strip in the footer and the footer itself
// aren't scroll destinations.
const sections = [
  "main > section",
  "main > .section",
  "main > div:not(.service-page) > .section",
  ".service-page > section",
  ".service-page > .section",
  ".service-page > div > .section",
  "main > article > div",
].join(",");

function nextScreen(direction: number, step: number, travelled: number) {
  const height = document.documentElement.clientHeight;
  const panels = document.querySelectorAll(sections);
  // Read live positions so expanded answers, font changes and the pinned
  // statement count towards the length of the section we're leaving.
  const first = direction > 0 ? 1 : panels.length - 1;
  for (let i = first; i > 0 && i < panels.length; i += direction) {
    const below = panels[i];
    const boundary = below.getBoundingClientRect().top;
    const distance = direction > 0 ? boundary : height - boundary;
    if (distance <= 1 || distance > height + Math.max(64, step)) continue;

    const current = direction > 0 ? panels[i - 1] : below;
    const box = current.getBoundingClientRect();
    if (box.height < height - 2) continue;
    // If a panel grew a little (e.g. an expanded answer or larger text),
    // land on its last lines first. Count from the start of the gesture:
    // a swipe may already have moved the page by the time the finger lifts.
    const remaining = distance - height;
    if (
      remaining + direction * travelled > 1 &&
      box.height > height + 1 &&
      box.height < height * 1.35 &&
      !current.hasAttribute("data-pinned")
    ) {
      return remaining > 1 && remaining <= step ? direction * remaining : 0;
    }
    // Let the scroll-driven reading panel complete its entire reveal.
    const margin =
      box.height <= height + 1 || current.hasAttribute("data-pinned")
        ? 1
        : Math.min(height * 0.07, 64);
    if (distance > height + margin) continue;
    // When going back, land at the bottom of a tall chapter, not its start.
    return direction * distance;
  }
  return 0;
}

function ignore(event: Event) {
  if (window.visualViewport && window.visualViewport.scale !== 1) return true;
  if (event.defaultPrevented || document.querySelector("dialog[open]"))
    return true;
  if (!(event.target instanceof Element)) return false;
  if (event.target.closest("textarea,select,dialog,.nav-panel")) return true;
  // Leave internally scrolling menus and indexes in control of their own input.
  const nav = event.target.closest("nav");
  return (
    !!nav &&
    nav.scrollHeight > nav.clientHeight + 1 &&
    /auto|scroll/.test(getComputedStyle(nav).overflowY)
  );
}

export function enableSectionSnap() {
  let frame = 0;
  let glide = 0;
  let lastWheel = 0;
  let lastSpeed = 0;
  let tailUntil = 0;
  let nativeDirection = 0;
  let nativeUntil = 0;
  let gestureStart = 0;
  let firstWheelScroll = false;
  let touch: Touch | undefined;

  function cancel() {
    cancelAnimationFrame(frame);
    firstWheelScroll = false;
    frame = glide = nativeDirection = tailUntil = 0;
    touch = undefined;
  }

  function advance(direction: number, step = 0) {
    const distance = nextScreen(direction, step, window.scrollY - gestureStart);
    if (!distance) return false;
    nativeDirection = 0;
    glide = direction;
    const from = window.scrollY;
    const start = performance.now();
    const duration =
      260 + 280 * Math.min(1, Math.abs(distance) / window.innerHeight);
    function move(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = t * t * (3 - 2 * t);
      window.scrollTo({ top: from + distance * eased, behavior: "instant" });
      frame = t < 1 ? requestAnimationFrame(move) : 0;
      if (!frame) tailUntil = now + 230;
    }
    frame = requestAnimationFrame(move);
    return true;
  }

  function wheel(event: WheelEvent) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
      !event.cancelable ||
      ignore(event)
    ) {
      cancel();
      return;
    }
    const direction = Math.sign(event.deltaY);
    const now = performance.now();
    // Absorb the low-speed tail of a trackpad flick without imposing a
    // cooldown on the next wheel step. Reversing direction always interrupts.
    const speed = Math.abs(event.deltaY);
    const gap = now - lastWheel;
    if (speed < lastSpeed && gap < 120) tailUntil = now + 230;
    const tail =
      event.deltaMode === 0 &&
      (speed <= 3
        ? gap < 240
        : gap < 120 && now < tailUntil && speed < 32 && speed <= lastSpeed + 1);
    lastWheel = now;
    lastSpeed = speed;
    if (glide === direction && (frame || tail)) {
      event.preventDefault();
      return;
    }
    cancel();
    gestureStart = window.scrollY;
    const pixels =
      speed *
      (event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? window.innerHeight
          : 1);
    if (advance(direction, pixels)) {
      event.preventDefault();
      return;
    }
    // In a long section the browser owns scrolling. Check again as the
    // native movement crosses the boundary, even for a single wheel notch.
    // On first paint the compositor can deliver that first scroll late.
    nativeDirection = direction;
    firstWheelScroll = true;
    nativeUntil = now + 600;
  }

  function onScroll() {
    const now = performance.now();
    if (!nativeDirection || now >= nativeUntil) return;
    // Keep the original short follow-up window once wheel movement starts.
    if (firstWheelScroll) {
      firstWheelScroll = false;
      nativeUntil = now + 180;
    }
    advance(nativeDirection);
  }

  function start(event: TouchEvent) {
    cancel();
    gestureStart = window.scrollY;
    if (event.touches.length === 1 && !ignore(event)) touch = event.touches[0];
  }

  function end(event: TouchEvent) {
    if (!touch || !event.changedTouches.length) return;
    const finger = event.changedTouches[0];
    const dy = touch.clientY - finger.clientY;
    const dx = touch.clientX - finger.clientX;
    touch = undefined;
    if (Math.abs(dy) < 14 || Math.abs(dy) <= Math.abs(dx) || ignore(event))
      return;
    // Keep dragging native and finish a vertical swipe only after release.
    const direction = Math.sign(dy);
    if (advance(direction)) {
      if (event.cancelable) event.preventDefault();
    } else {
      nativeDirection = direction;
      nativeUntil = performance.now() + 400;
    }
  }

  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  window.addEventListener("wheel", wheel, { ...options, passive: false });
  window.addEventListener("scroll", onScroll, options);
  window.addEventListener("touchstart", start, options);
  window.addEventListener("touchend", end, { ...options, passive: false });
  for (const type of [
    "touchcancel",
    "keydown",
    "pointerdown",
    "click",
    "focusin",
    "popstate",
    "hashchange",
    "resize",
    "pagehide",
  ]) {
    window.addEventListener(type, cancel, options);
  }
  return () => {
    cancel();
    controller.abort();
  };
}
