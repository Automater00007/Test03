"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * The phone menu is deliberately short. Everything else lives in the footer —
 * a long scroll inside an overlay just buries the links people want most.
 */
// The phone menu mirrors the desktop nav (plus Home) minus Location, which
// keeps the list short enough to fit under the header without scrolling.
const mobileNav = [
  { label: "Home", href: "/" },
  ...nav.filter((item) => item.href !== "/location"),
];

export default function SiteNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false); // kept for type compat; never hidden
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [imageHeader, setImageHeader] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 24);
    if (open) return;
    // Navbar stays visible at all times; only its background changes.
  });

  useEffect(() => {
    setOpen(false);
    setAtTop(window.scrollY < 24);
    // Pages with a photographic header (hotel, dining) need light nav text at
    // the top, exactly like the homepage hero.
    const id = window.requestAnimationFrame(() => {
      setImageHeader(Boolean(document.querySelector(".page-header-image")));
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-lock", open);
    return () => document.documentElement.classList.remove("menu-lock");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isHome = pathname === "/";
  const overHero = (isHome || imageHeader) && atTop;

  return (
    <>
      <motion.header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-[105] border-b transition-[background-color,border-color,color,backdrop-filter] duration-500",
          atTop
            ? overHero
              ? "border-transparent bg-forest/55 text-paper backdrop-blur-md [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]"
              : "border-transparent bg-transparent text-ink"
            : "border-line bg-paper/95 text-ink backdrop-blur-md",
        )}
        initial={false}
        animate={{ y: hidden ? "-101%" : "0%" }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6 md:h-[80px]">
          <Link
            href="/"
            aria-label="Still Season — home"
            className="group flex items-center"
          >
            <Image
              src="/images/logo-defoy.webp"
              alt="Defoy"
              title="Defoy"
              width={96}
              height={86}
              priority
              fetchPriority="high"
              className={cn(
                "h-10 w-auto transition-[filter] duration-500 md:h-12",
                overHero && "drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]",
              )}
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "site-nav-link link-line inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors",
                    active
                      ? overHero
                        ? "text-paper after:scale-x-100"
                        : "text-walnut"
                      : overHero
                        ? "text-paper/90 hover:text-paper"
                        : "text-ink/65 hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {/*
              Keep the CTA's slot in the navbar on /contact. Removing the
              element entirely empties the right flex item, so `justify-between`
              redistributes the space and shoves the nav links ~100px right.
              Invisible on desktop only — below lg it is not rendered at all so
              the hamburger still sits flush right.
            */}
            <Link
              href="/contact"
              aria-hidden={pathname === "/contact" || undefined}
              tabIndex={pathname === "/contact" ? -1 : undefined}
              className={cn(
                "site-nav-cta btn !py-3 !px-5",
                pathname === "/contact"
                  ? "hidden lg:invisible lg:pointer-events-none lg:inline-flex"
                  : "hidden sm:inline-flex",
                overHero ? "!border-paper/70 !text-paper" : "btn-clay",
              )}
            >
              Reserve directly
              <Arrow />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="site-hamburger group relative h-11 w-11 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className="absolute right-0 top-1/2 flex w-7 -translate-y-1/2 flex-col items-end gap-[5px]">
                <span className={cn("block h-px w-7 transition-all duration-500 group-hover:w-5", overHero ? "bg-paper" : "bg-charcoal")} />
                <span className={cn("block h-px w-5 transition-all duration-500 group-hover:w-7", overHero ? "bg-paper" : "bg-charcoal")} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[115] flex flex-col bg-forest text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div className="shell flex h-[68px] items-center justify-between md:h-[80px]">
              <Image
                src="/images/logo-defoy.webp"
                alt="Defoy"
                title="Defoy"
                width={96}
                height={86}
                className="h-10 w-auto md:h-12"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative h-11 w-11"
                aria-label="Close menu"
              >
                <span className="absolute right-0 top-1/2 block h-4 w-6 -translate-y-1/2">
                  <span className="absolute left-0 top-1/2 block h-px w-6 rotate-45 bg-paper" />
                  <span className="absolute left-0 top-1/2 block h-px w-6 -rotate-45 bg-paper" />
                </span>
              </button>
            </div>

            <div className="shell flex flex-1 flex-col overflow-hidden">
              <div className="flex flex-1 flex-col justify-start pb-8 pt-[clamp(2rem,8vh,4.5rem)] [@media(max-height:720px)]:pt-5">
                <nav aria-label="Mobile" className="flex flex-col">
                  {mobileNav.map((item, i) => (
                    <div key={item.href} className="overflow-hidden border-b border-line-light">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.8,
                          ease: EASE,
                          delay: 0.22 + i * 0.06,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline justify-between py-[clamp(0.7rem,2vw,1.1rem)] [@media(max-height:720px)]:py-2"
                        >
                          <span className="font-display text-[clamp(2.2rem,7vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em] transition-colors group-hover:text-sand [@media(max-height:720px)]:text-[1.75rem]">
                            {item.label}
                          </span>
                          <span className="tabular text-[10px] font-semibold tracking-[0.2em] text-paper/65">
                            0{i + 1}
                          </span>
                        </Link>
                      </motion.div>
                    </div>
                  ))}
                </nav>

                <motion.div
                  className="mt-10 flex flex-wrap items-end justify-between gap-6 [@media(max-height:720px)]:mt-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <div className="eyebrow leading-[1.9] text-paper/65">
                    Laddi · Pahalgam · Jammu &amp; Kashmir
                    <br />
                    {site.coordsDisplay}
                  </div>
                  <div className="text-right">
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      className="link-line font-display text-xl font-semibold text-paper"
                    >
                      {site.phone}
                    </a>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65">
                      Direct booking
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="arrow-static"
    >
      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
