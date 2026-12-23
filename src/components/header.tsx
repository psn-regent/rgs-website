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
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ArrowRight,
  Compass,
  UsersRound,
  Leaf,
} from "lucide-react";
import { Flow, Light } from "./currents";
import { PreferencesButton, usePreferences } from "./experience";
import { menuServices } from "@/content/services";
import { categories } from "./service-menu";
import { site } from "@/content/site";
export const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/products", "Products"],
  ["/about", "About us"],
  ["/insights", "Insights"],
  ["/careers", "Careers"],
];

const company = [
  { href: "/about", label: "Discover RGS", icon: Compass },
  { href: "/team", label: "Our team", icon: UsersRound },
  { href: "/sustainability", label: "Sustainability", icon: Leaf },
];

const groups = [
  ["Technology", ["managed-it", "web-development", "data-management"]],
  [
    "Business services",
    ["digital-marketing", "customer-support", "business-process-outsourcing"],
  ],
  [
    "Education",
    ["student-management-systems", "digital-learning", "admissions-support"],
  ],
] as const satisfies readonly [string, readonly (keyof typeof categories)[]][];
const serviceNames = new Map(
  menuServices.map(({ slug, name }) => [slug, name]),
);

const orbits = [
  "M-10 170 Q154 -24 310 114",
  "M-10 72 Q120 229 310 37",
  "M8 204 Q133 118 279 -8",
];

function ServiceMenu({ pathname }: { pathname: string }) {
  return (
    <>
      <HeaderLink
        href="/services"
        className="all-link"
        aria-current={pathname === "/services" ? "page" : undefined}
      >
        <div className="service-orbit" aria-hidden="true">
          <Flow viewBox="0 0 300 200" className="menu-trails">
            {orbits.map((path, i) => (
              <g key={path}>
                <path
                  d={path}
                  stroke="#71e7ed"
                  strokeWidth=".8"
                  opacity=".48"
                />
                <Light path={path} seconds={5 + i * 1.3} phase={20 + i * 26} />
              </g>
            ))}
          </Flow>
          <div className="orbit-mark">
            <Image
              src="/regent-mark-white.svg"
              width={50}
              height={60}
              alt=""
              unoptimized
            />
          </div>
        </div>
        <strong>
          Where can we <em className="ink">help?</em>
        </strong>
        <span>
          All services <ArrowRight size={18} />
        </span>
      </HeaderLink>
      <div className="mega-links">
        {groups.map(([title, slugs]) => (
          <div
            className="service-column"
            role="group"
            aria-label={title}
            key={title}
          >
            <span className="menu-label" aria-hidden="true">
              {title}
            </span>
            {slugs.map((slug) => {
              const [Icon, caption] = categories[slug];
              const href = "/services/" + slug;
              return (
                <HeaderLink
                  className="mega-item"
                  key={slug}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  <span className="tile">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>
                  <span>
                    <strong>{serviceNames.get(slug)}</strong>
                    <small>{caption}</small>
                  </span>
                </HeaderLink>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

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
        src="/regent.svg"
        width={1005}
        height={324}
        loading="eager"
        unoptimized
        alt={site.name}
      />
      <Image
        className="logo-reverse"
        src="/regent-white.svg"
        width={1005}
        height={324}
        loading="eager"
        unoptimized
        alt=""
      />
    </HeaderLink>
  );
}
export function Header() {
  const { ready, reduce, enabled } = usePreferences();
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const mast = header.current!;
    const bar = mast.firstElementChild!;
    const main = document.querySelector("main")!;
    let frame = 0;
    function paint(dark: boolean) {
      const tone = dark ? "dark" : "light";
      if (mast.dataset.tone !== tone) mast.dataset.tone = tone;
    }
    function measure() {
      frame = 0;
      if (window.scrollY < 64) {
        paint(pathname === "/");
        return;
      }
      // Sample the middle of the visible bar, including when it is shrinking.
      const line = bar.getBoundingClientRect().height / 2;
      const bands = document.querySelectorAll(
        "main .hero,main .night,main .enquire,footer",
      );
      paint(
        Array.from(bands).some((band) => {
          const box = band.getBoundingClientRect();
          return box.top <= line && box.bottom > line;
        }),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    // The bar must recover its full height in the same paint as the scroll.
    // Keep the slot in the document fixed so in-page links stay put.
    let previous = -1;
    function onScroll() {
      const collapse = Math.min(1, Math.max(0, window.scrollY / 64));
      if (previous !== collapse) {
        mast.style.setProperty("--collapse", String(collapse));
        mast.dataset.compact = String(collapse === 1);
        previous = collapse;
      }
      if (collapse < 1) paint(pathname === "/");
      else schedule();
    }
    const sizes = new ResizeObserver(schedule);
    sizes.observe(bar);
    sizes.observe(main);
    const content = new MutationObserver(schedule);
    content.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", onScroll);
    onScroll();
    return () => {
      sizes.disconnect();
      content.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const current = company.some((item) => item.href === pathname)
    ? "/about"
    : "/" + (pathname.split("/")[1] ?? "");
  function close() {
    setOpen(null);
    setMobile(false);
    setHovered(null);
  }
  useLayoutEffect(() => {
    close();
  }, [pathname]);
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
      else if (!(e.target as Element).closest(".nav-group")) setOpen(null);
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
      data-tone={pathname === "/" ? "dark" : "light"}
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) {
            setOpen(null);
            header.current
              ?.querySelector<HTMLButtonElement>(
                'button[aria-controls="' + open + '"]',
              )
              ?.focus();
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
          disabled={!ready}
          className="menu-toggle"
          aria-label={mobile ? "Close menu" : "Open menu"}
          ref={menu}
          aria-controls="main-nav"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setOpen(null);
          }}
        >
          <span>{mobile ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
        <nav
          aria-label="Main"
          id="main-nav"
          data-open={mobile}
          onPointerLeave={() => setHovered(null)}
        >
          {links.map(([href, name]) => {
            const services = href === "/services";
            const products = href === "/products";
            const about = href === "/about";
            const id = services
              ? "service-list"
              : products
                ? "product-list"
                : about
                  ? "company-list"
                  : undefined;
            const selected = hovered
              ? hovered === href
              : open
                ? open === id
                : current === href;
            const highlight = selected && (
              <motion.span
                className="nav-highlight"
                aria-hidden="true"
                layoutId={
                  reduce || enabled.includes("contrast")
                    ? undefined
                    : "nav-highlight"
                }
                transition={{ type: "spring", stiffness: 435, damping: 36 }}
              />
            );
            const follow = (e: React.PointerEvent) => {
              if (e.pointerType === "mouse") setHovered(href);
            };
            if (!id)
              return (
                <HeaderLink
                  className="navlink"
                  key={href}
                  href={href}
                  onPointerEnter={follow}
                  aria-current={pathname === href ? "page" : undefined}
                  onFocus={() => setOpen(null)}
                >
                  {highlight}
                  {name}
                  <ArrowUpRight className="mobile-arrow" size={17} />
                </HeaderLink>
              );
            return (
              <div
                key={href}
                className={
                  services ? "nav-group services-nav" : "nav-group compact-nav"
                }
              >
                <button
                  type="button"
                  disabled={!ready}
                  className="navlink"
                  aria-expanded={open === id}
                  aria-controls={id}
                  data-active={current === href}
                  onPointerEnter={follow}
                  onFocus={() => setOpen((prev) => (prev === id ? prev : null))}
                  onClick={() => setOpen(open === id ? null : id)}
                >
                  {highlight}
                  {name}{" "}
                  <ChevronDown aria-hidden="true" size={16} strokeWidth={2} />
                </button>
                <div
                  id={id}
                  className={services ? "nav-panel" : "nav-panel small-menu"}
                  hidden={open !== id}
                >
                  {services ? (
                    <ServiceMenu pathname={pathname} />
                  ) : products ? (
                    <HeaderLink
                      href="/products/empsure"
                      aria-current={
                        pathname === "/products/empsure" ? "page" : undefined
                      }
                    >
                      <div className="product-brand">
                        <Image
                          src="/empsure.svg"
                          alt="EmpSure"
                          width={117}
                          height={25}
                          unoptimized
                        />
                        <span aria-hidden="true" className="product-people">
                          <UsersRound size={24} />
                        </span>
                      </div>
                      <strong>HR &amp; people management</strong>
                      <small>
                        Hiring, onboarding, attendance and pay in one place.
                      </small>
                      <span className="product-action">
                        Explore EmpSure <ArrowRight size={17} />
                      </span>
                    </HeaderLink>
                  ) : (
                    <>
                      <div className="company-view" aria-hidden="true">
                        <Image
                          src="/art/kochi.webp"
                          alt=""
                          width={435}
                          height={145}
                          unoptimized
                        />
                      </div>
                      {company.map(({ href, label, icon: Icon }) => (
                        <HeaderLink
                          href={href}
                          key={href}
                          aria-current={pathname === href ? "page" : undefined}
                        >
                          <span className="tile">
                            <Icon size={20} />
                          </span>
                          {label}
                          <ArrowUpRight size={17} />
                        </HeaderLink>
                      ))}
                    </>
                  )}
                </div>
              </div>
            );
          })}
          <HeaderLink className="mobile-contact navlink" href="/contact">
            Contact us <ArrowUpRight size={18} />
          </HeaderLink>
        </nav>
        <div className="header-actions flex items-center">
          <PreferencesButton />
          <HeaderLink className="pill small" href="/contact">
            Let’s talk{" "}
            <span>
              <ArrowUpRight size={18} />
            </span>
          </HeaderLink>
        </div>
      </div>
    </header>
  );
}
