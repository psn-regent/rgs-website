"use client";
import Link from "next/link";
import Image from "next/image";
import {
  type ComponentProps,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Database,
  BookOpen,
  FileCheck2,
  Files,
  Network,
  Headset,
  PanelsTopLeft,
  Megaphone,
} from "lucide-react";
import { PreferencesButton } from "./experience";
import { menuServices } from "@/content/services";
import { site } from "@/content/site";
export const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About us"],
  ["/insights", "Insights"],
  ["/careers", "Careers"],
];

const categories = {
  "student-management-systems": [
    Database,
    "Student portals, data & integrations",
  ],
  "digital-learning": [BookOpen, "Course spaces, assessments & access"],
  "admissions-support": [FileCheck2, "Applications, evidence & offers"],
  "student-records": [Files, "Enrolment, attendance & reporting"],
  "managed-it": [Network, "Devices, networks & user support"],
  "campus-support": [Headset, "Calls, enquiries & student follow-up"],
  "web-development": [PanelsTopLeft, "Course discovery & accessible journeys"],
  "digital-marketing": [Megaphone, "Recruitment campaigns, content & design"],
} as const;
function HeaderLink({
  href,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      {...props}
      href={href}
      onNavigate={() => {
        // Selecting the current route again doesn't trigger a page scroll in Next.
        if (href === window.location.pathname) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }}
    />
  );
}

export function Logo() {
  return (
    <HeaderLink href="/" className="logo" aria-label={site.name + " home"}>
      <Image
        src="/regent.png"
        width={1099}
        height={354}
        loading="eager"
        unoptimized
        alt={site.name}
      />
    </HeaderLink>
  );
}
export function Header() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [dark, setDark] = useState(pathname === "/");
  useLayoutEffect(() => {
    const bar = header.current!.firstElementChild!;
    const main = document.querySelector("main")!;
    let frame = 0;
    function measure() {
      frame = 0;
      if (window.scrollY > 64) setCompact(true);
      else if (window.scrollY < 12) setCompact(false);
      // Sample the middle of the visible bar, including when it is shrinking.
      const line = bar.getBoundingClientRect().height / 2;
      if (main.getBoundingClientRect().top > line) {
        setDark(pathname === "/");
        return;
      }
      const bands = document.querySelectorAll(
        "main .hero,main .night,main .enquire,footer",
      );
      setDark(
        Array.from(bands).some((band) => {
          const box = band.getBoundingClientRect();
          return box.top <= line && box.bottom > line;
        }),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const sizes = new ResizeObserver(schedule);
    sizes.observe(bar);
    sizes.observe(main);
    const content = new MutationObserver(schedule);
    content.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    measure();
    return () => {
      sizes.disconnect();
      content.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pageshow", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null),
    button = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    setMobile(false);
  }
  useEffect(() => {
    close();
  }, [pathname]);
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
      else if (!(e.target as Element).closest(".services-nav")) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      className="header"
      data-compact={compact}
      data-tone={dark ? "dark" : "light"}
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) {
            setOpen(false);
            button.current?.focus();
          } else if (mobile) {
            close();
            menu.current?.focus();
          }
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap header-in">
        <Logo />
        <button
          type="button"
          className="menu-toggle circle"
          aria-label={mobile ? "Close menu" : "Open menu"}
          ref={menu}
          aria-controls="main-nav"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setOpen(false);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="main-nav" data-open={mobile}>
          {links.map(([href, name]) =>
            href !== "/services" ? (
              <HeaderLink
                className="navlink"
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onFocus={() => setOpen(false)}
              >
                {name}
              </HeaderLink>
            ) : (
              <div key={href} className="services-nav">
                <button
                  type="button"
                  className="navlink"
                  ref={button}
                  aria-expanded={open}
                  aria-controls="service-list"
                  data-active={pathname.startsWith("/services")}
                  onClick={() => setOpen(!open)}
                >
                  Services <ChevronDown size={16} strokeWidth={2} />
                </button>
                <div id="service-list" hidden={!open}>
                  <HeaderLink href="/services" className="all-link">
                    <Image
                      src="/art/lightbook.webp"
                      width={220}
                      height={220}
                      unoptimized
                      alt=""
                    />
                    <strong>Where can we help?</strong>
                    <span>
                      All services <ArrowRight size={18} />
                    </span>
                  </HeaderLink>
                  <div className="mega-links">
                    {menuServices.map((s) => {
                      const [Icon, caption] =
                        categories[s.slug as keyof typeof categories];
                      return (
                        <HeaderLink
                          className="mega-item"
                          key={s.slug}
                          href={"/services/" + s.slug}
                          aria-current={
                            pathname === "/services/" + s.slug
                              ? "page"
                              : undefined
                          }
                        >
                          <span className="tile">
                            <Icon size={22} strokeWidth={1.65} />
                          </span>
                          <span>
                            <strong>{s.name}</strong>
                            <small>{caption}</small>
                          </span>
                        </HeaderLink>
                      );
                    })}
                  </div>
                </div>
              </div>
            ),
          )}
          <HeaderLink className="mobile-contact navlink" href="/contact">
            Contact us <ArrowUpRight size={18} />
          </HeaderLink>
        </nav>
        <div className="header-actions flex items-center">
          <PreferencesButton />
          <HeaderLink className="pill small" href="/contact">
            Let’s talk <ArrowUpRight size={19} />
          </HeaderLink>
        </div>
      </div>
    </header>
  );
}
