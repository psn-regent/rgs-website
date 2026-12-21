"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { X, Check, Accessibility } from "lucide-react";

type Option = "still" | "spacious" | "contrast" | "large";
const choices: [Option, string][] = [
  ["still", "Reduce motion"],
  ["large", "Larger text"],
  ["spacious", "Extra text spacing"],
  ["contrast", "High contrast"],
];
const Prefs = createContext({
  ready: false,
  reduce: true,
  enabled: [] as Option[],
  toggle: (_key: Option) => {},
});
export const usePreferences = () => useContext(Prefs);

// A decorative animation should only advance while somebody can see it.
export function useVisibleMotion<T extends Element>(paused = false) {
  const ref = useRef<T>(null);
  const { reduce, enabled } = usePreferences();
  const disabled = paused || reduce || enabled.includes("contrast");
  useEffect(() => {
    const element = ref.current;
    if (!element || disabled || !("IntersectionObserver" in window)) return;
    let visible = false;
    function update() {
      element?.toggleAttribute("data-lit", visible && !document.hidden);
    }
    const observer = new IntersectionObserver((entries) => {
      // A quick scroll can cross both edges before the callback runs.
      visible = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.takeRecords();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      element.removeAttribute("data-lit");
    };
  }, [disabled]);
  return ref;
}

export function Experience({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<Option[]>([]);
  const [system, setSystem] = useState(true);
  const [ready, setReady] = useState(false);
  const reduce = system || enabled.includes("still");
  const path = usePathname();
  useEffect(() => {
    const match = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystem(match.matches);
    update();
    match.addEventListener("change", update);
    try {
      setEnabled(
        choices
          .map(([key]) => key)
          .filter((key) => localStorage.getItem("rgs-" + key) === "on"),
      );
    } catch {}
    setReady(true);
    return () => match.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!ready) return;
    for (const [key] of choices)
      document.documentElement.classList.toggle(key, enabled.includes(key));
  }, [enabled, ready]);
  function toggle(key: Option) {
    const next = enabled.includes(key)
      ? enabled.filter((x) => x !== key)
      : [...enabled, key];
    setEnabled(next);
    try {
      localStorage.setItem("rgs-" + key, next.includes(key) ? "on" : "off");
    } catch {}
  }
  useEffect(() => {
    if (reduce) return;
    function glow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const node = (event.target as HTMLElement).closest<HTMLElement>(
        ".service-band a,.pill,.post-grid .tint",
      );
      if (!node) return;
      const box = node.getBoundingClientRect();
      node.style.setProperty("--pointer-x", event.clientX - box.left + "px");
      node.style.setProperty("--pointer-y", event.clientY - box.top + "px");
    }
    document.addEventListener("pointermove", glow, { passive: true });
    const animations = new Set<gsap.core.Tween>();
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (entry.target.contains(document.activeElement)) return;
          const tween = gsap.from(entry.target, {
            y: 28,
            opacity: 0.35,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            onComplete() {
              animations.delete(tween);
            },
          });
          animations.add(tween);
        }),
      { rootMargin: "0px 0px 40px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((e) => observer.observe(e));
    return () => {
      document.removeEventListener("pointermove", glow);
      observer.disconnect();
      animations.forEach((t) => t.revert());
    };
  }, [path, reduce]);
  return (
    <Prefs.Provider value={{ enabled, toggle, reduce, ready }}>
      <MotionConfig reducedMotion="user">
        {!reduce && !enabled.includes("contrast") && <PointerLight />}
        <div className="reading-line" aria-hidden="true" />
        {children}
      </MotionConfig>
    </Prefs.Provider>
  );
}

function PointerLight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ring = ref.current!;
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const x = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const y = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });
    let timer = 0;
    function hide() {
      ring.removeAttribute("data-visible");
      clearTimeout(timer);
    }
    function move(event: PointerEvent) {
      const el = event.target;
      if (
        !fine.matches ||
        event.pointerType !== "mouse" ||
        !(el instanceof Element) ||
        el.closest("input,textarea,select,[contenteditable],dialog") ||
        event.buttons
      ) {
        hide();
        return;
      }
      const first = !ring.hasAttribute("data-visible");
      x(event.clientX, first ? event.clientX : undefined);
      y(event.clientY, first ? event.clientY : undefined);
      ring.toggleAttribute("data-over", !!el.closest("a,button,summary,label"));
      ring.setAttribute("data-visible", "");
      clearTimeout(timer);
      timer = window.setTimeout(hide, 1300);
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerdown", hide);
    document.addEventListener("keydown", hide);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      x.tween.kill();
      y.tween.kill();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);
  return (
    <div ref={ref} className="pointer-light" aria-hidden="true">
      <span />
    </div>
  );
}

export function Options() {
  const { enabled, toggle } = usePreferences();
  return (
    <div className="options">
      {choices.map(([key, text]) => (
        <button
          key={key}
          aria-pressed={enabled.includes(key)}
          onClick={() => toggle(key)}
        >
          {text}
          <span>{enabled.includes(key) && <Check size={16} />}</span>
        </button>
      ))}
      <p>Your device’s reduced motion setting always takes priority.</p>
    </div>
  );
}
export function PreferencesButton() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="circle access"
        title="Reading preferences"
        aria-label="Reading preferences"
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
      >
        <Accessibility size={21} strokeWidth={1.8} />
      </button>
      <dialog
        className="preferences"
        aria-labelledby="preferences-title"
        ref={ref}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 id="preferences-title">Reading preferences</h2>
            <button
              className="circle"
              aria-label="Close preferences"
              onClick={() => ref.current?.close()}
            >
              <X />
            </button>
          </div>
          <Options />
        </div>
      </dialog>
    </>
  );
}
