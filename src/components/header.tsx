"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X, ArrowRight } from "lucide-react";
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

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={site.name + " home"}>
      <Image
        src="/regent.png"
        width={1099}
        height={354}
        loading="eager"
        unoptimized
        alt={site.name}
      />
    </Link>
  );
}
export function Header() {
  const pathname = usePathname();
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
              <Link
                className="navlink"
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onFocus={() => setOpen(false)}
              >
                {name}
              </Link>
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
                  <Link href="/services" className="all-link">
                    All services <ArrowRight size={18} />
                  </Link>
                  {menuServices.map((s) => (
                    <Link key={s.slug} href={"/services/" + s.slug}>
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            ),
          )}
          <Link className="mobile-contact navlink" href="/contact">
            Contact us <ArrowUpRight size={18} />
          </Link>
        </nav>
        <div className="header-actions flex items-center">
          <PreferencesButton />
          <Link className="pill small" href="/contact">
            Let’s talk <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </header>
  );
}
