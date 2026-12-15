"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav, megaLinks, menus, mobileExtra, navKeyFor, routes, type NavKey } from "@/config/navigation";
import { site } from "@/config/site";
import { IMG, img } from "@/lib/img";
import { Logo } from "@/components/ui/Logo";
import { Arrow, Chevron, CloseIcon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics/events";

/** Routes whose hero sits under a transparent header (design: overlay + dark theme). */
const OVERLAY_ROUTES = new Set(["/", routes.babesa]);

type MenuKey = "dev" | "guide" | "nrb";

export function Header() {
  const pathname = usePathname() || "/";
  const active = navKeyFor(pathname);
  const overlay = OVERLAY_ROUTES.has(pathname.endsWith("/") ? pathname : `${pathname}/`);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mob, setMob] = useState(false);
  const [sub, setSub] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (Cache Components keeps routes mounted via <Activity>).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMob(false);
    setSub(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mob) {
        setMob(false);
        menuBtnRef.current?.focus();
      } else setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mob]);

  // Mobile dialog: lock scroll, move focus in, trap Tab.
  useEffect(() => {
    if (!mob) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dlg = dialogRef.current;
    dlg?.querySelector<HTMLElement>("button, a")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dlg) return;
      const f = Array.from(dlg.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", trap);
    };
  }, [mob]);

  const enter = useCallback((k: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  }, []);
  const leave = useCallback((ms: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), ms);
  }, []);

  const solid = !overlay || scrolled;
  const darkTop = overlay && !scrolled;
  const navColor = (k: NavKey) => (darkTop ? "#F5F2EB" : active === k ? "#2C3971" : "#302B27");
  const mega = img(IMG.babesaV1);
  const megaSm1 = img(IMG.interiorLiving);
  const megaSm2 = img(IMG.paroFields);

  return (
    <header
      className="ek-header"
      data-scrolled={scrolled ? "true" : "false"}
      style={{
        position: "relative",
        zIndex: 50,
        color: "#302B27",
        background: solid ? "#FFFFFF" : "transparent",
        borderBottom: `1px solid ${scrolled ? "#DED9CF" : solid ? "#E9E4D9" : "transparent"}`,
        boxShadow: scrolled ? "0 12px 30px -20px rgba(44,57,113,.45)" : "none",
        transition: "background-color .3s, box-shadow .3s, border-color .3s",
      }}
    >
      <div className="ek-container ek-container--wide ek-header-bar" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <Link href="/" aria-label="Kaachi Estates — home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", flex: "none" }}>
          <span className="ek-logo-md">
            <Logo tone={darkTop ? "dark" : "light"} scale="md" priority />
          </span>
          <span className="ek-logo-sm">
            <Logo tone={darkTop ? "dark" : "light"} scale="sm" priority />
          </span>
        </Link>

        {/* Desktop navigation (≥1180px) */}
        <nav aria-label="Main" className="ek-nav-desktop" style={{ flex: 1, justifyContent: "center" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 28 }}>
            {mainNav.map((item) => {
              const m = item.key in menus ? menus[item.key as MenuKey] : null;
              const key = item.key as MenuKey;
              const isOpen = !!m && open === key;
              const cls = `ek-nav-link${active === item.key ? " is-active" : ""}`;
              return (
                <li
                  key={item.key}
                  className={isOpen ? "is-open" : ""}
                  style={{ position: "relative" }}
                  onMouseEnter={m ? () => enter(key) : undefined}
                  onMouseLeave={m ? () => leave(m.mega ? 260 : 120) : undefined}
                >
                  {!m ? (
                    <Link className={cls} href={item.href} aria-current={active === item.key ? "page" : undefined} style={{ color: navColor(item.key) }}>
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        className={cls}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-controls={`menu-${key}`}
                        onClick={() => setOpen(isOpen ? null : key)}
                        style={{ color: navColor(item.key) }}
                      >
                        {item.label}
                        <Chevron />
                      </button>
                      {isOpen && !m.mega ? (
                        <div
                          id={`menu-${key}`}
                          className="ek-drop"
                          style={{ position: "absolute", top: "calc(100% + 14px)", left: -24, width: 360, background: "#FFFFFF", border: "1px solid #DED9CF", boxShadow: "0 24px 48px -24px rgba(44,57,113,.4)", padding: 10, display: "flex", flexDirection: "column" }}
                        >
                          <span aria-hidden="true" style={{ position: "absolute", top: -15, left: 0, right: 0, height: 15 }} />
                          {m.menu.map((l) => (
                            <Link key={l.label} className="ek-drop-link" href={l.href}>
                              <strong>{l.label}</strong>
                              <span>{l.desc}</span>
                            </Link>
                          ))}
                          <div style={{ margin: "6px 4px 2px", padding: "12px 10px 6px", borderTop: "1px solid #DED9CF" }}>
                            <Link className="ek-link" href={m.footHref} style={{ fontSize: 14.5 }}>
                              {m.footLabel} <Arrow size={16} />
                            </Link>
                          </div>
                        </div>
                      ) : null}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ek-nav-desktop" style={{ alignItems: "center", gap: 24, flex: "none" }}>
          <Link className={`ek-nav-link${active === "partner" ? " is-active" : ""}`} href={routes.partner} style={{ color: darkTop ? "#F5F2EB" : active === "partner" ? "#2C3971" : "#302B27" }}>
            Partner With Us
          </Link>
          <Link className="ek-btn ek-btn--primary ek-btn--sm" href={routes.contact} onClick={() => track("cta_click", { cta: "talk_to_us", location: "header" })}>
            Talk to Us
          </Link>
        </div>

        {/* Narrow (<1180px) */}
        <div className="ek-nav-narrow" style={{ alignItems: "center", gap: 8 }}>
          <Link className="ek-icon-btn ek-icon-btn--dark" href={routes.contact} aria-label="Contact Kaachi Estates" style={{ color: darkTop ? "#F5F2EB" : "#302B27", borderColor: darkTop ? "rgba(245,242,235,.45)" : "#CFC8BA" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z" />
            </svg>
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="ek-icon-btn ek-icon-btn--dark"
            aria-label="Open menu"
            aria-expanded={mob}
            aria-controls="mobile-menu"
            onClick={() => setMob(true)}
            style={{ background: "#2C3971", color: "#F5F2EB", borderColor: "#2C3971" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M10 17h10" />
            </svg>
          </button>
        </div>
      </div>

      {/* Developments mega panel */}
      {open === "dev" ? (
        <div id="menu-dev" className="ek-mega ek-nav-desktop-block" role="region" aria-label="Developments menu" onMouseEnter={() => enter("dev")} onMouseLeave={() => leave(200)}>
          <div className="ek-container ek-container--wide" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.7fr) minmax(0, 1.1fr)", gap: 40, paddingTop: 36, paddingBottom: 40, position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <p className="ek-mega-h">Developments</p>
                <button type="button" aria-label="Close menu" onClick={() => setOpen(null)} style={{ width: 32, height: 32, flex: "none", borderRadius: "50%", border: "1px solid rgba(245,242,235,.35)", background: "transparent", color: "#F5F2EB", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <CloseIcon size={16} />
                </button>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                {megaLinks.map((m) => (
                  <li key={m.label}>
                    <Link className="ek-mega-link" href={m.href}>
                      <span>{m.label}</span>
                      <small>{m.desc}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link className="ek-mega-card" href={routes.babesa}>
              <span className="ek-mega-img">
                <Image src={mega.src} alt="Babesa Project, architectural visualisation" width={mega.w} height={mega.h} sizes="40vw" style={{ objectPosition: "center 40%" }} />
                <span className="ek-mega-badge">Under construction · ~70%</span>
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, paddingTop: 14 }}>
                <strong style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 22 }}>
                  Babesa Project <span style={{ color: "#C9A97C", fontWeight: 400 }}>| Thimphu</span>
                </strong>
                <span style={{ fontSize: 13, color: "#C8CDE0" }}>Handover April 2027</span>
              </span>
              <span style={{ fontSize: 14, color: "#C8CDE0", paddingTop: 4 }}>13 homes · 4 BHK flats &amp; duplexes · 1,425–2,070 sq ft</span>
            </Link>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Link className="ek-mega-card ek-mega-card--sm" href={`${routes.babesa}#homes`}>
                <span className="ek-mega-img" style={{ aspectRatio: "16/9" }}>
                  <Image src={megaSm1.src} alt="Interior visualisation of a living room" width={megaSm1.w} height={megaSm1.h} sizes="25vw" />
                </span>
                <span style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, fontSize: 15 }}>
                  Homes &amp; floor plans <Arrow size={16} />
                </span>
              </Link>
              <Link className="ek-mega-card ek-mega-card--sm" href={routes.partner}>
                <span className="ek-mega-img" style={{ aspectRatio: "16/9" }}>
                  <Image src={megaSm2.src} alt="Fields in the Paro valley" width={megaSm2.w} height={megaSm2.h} sizes="25vw" />
                </span>
                <span style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, fontSize: 15 }}>
                  Have land? Partner with us <Arrow size={16} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile full-screen dialog */}
      {mob ? (
        <div
          id="mobile-menu"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="ek-drop"
          style={{ position: "fixed", top: 0, left: 0, right: 0, height: "100dvh", zIndex: 80, background: "#FFFFFF", overflowY: "auto", display: "flex", flexDirection: "column" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, padding: "0 20px", borderBottom: "1px solid #DED9CF", flex: "none" }}>
            <Link href="/" aria-label="Kaachi Estates — home" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
              <Logo tone="light" scale="sm" />
            </Link>
            <button
              type="button"
              className="ek-icon-btn ek-icon-btn--dark"
              aria-label="Close menu"
              onClick={() => {
                setMob(false);
                menuBtnRef.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile" style={{ padding: "12px 24px 0", flex: 1 }}>
            {[...mainNav, ...mobileExtra].map((item) => {
              const m = item.key in menus ? menus[item.key as MenuKey] : null;
              const color = active === item.key ? "#7A5C38" : "#2C3971";
              if (!m)
                return (
                  <Link key={item.key} className="ek-mlink" href={item.href} aria-current={active === item.key ? "page" : undefined} style={{ color }}>
                    {item.label}
                  </Link>
                );
              const key = item.key as MenuKey;
              const subOpen = sub === key;
              return (
                <div key={item.key} className={subOpen ? "is-open" : ""}>
                  <button type="button" className="ek-mlink" aria-expanded={subOpen} aria-controls={`msub-${key}`} onClick={() => setSub(subOpen ? null : key)} style={{ color }}>
                    {item.label}
                    <Chevron size={20} strokeWidth={1.8} />
                  </button>
                  {subOpen ? (
                    <div id={`msub-${key}`} className="ek-drop" style={{ padding: "6px 0 10px", borderBottom: "1px solid #DED9CF" }}>
                      <Link className="ek-msub" href={item.href}>
                        Overview
                      </Link>
                      {m.menu.map((l) => (
                        <Link key={l.label} className="ek-msub" href={l.href}>
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14, flex: "none" }}>
            <Link className="ek-btn ek-btn--primary ek-btn--block" href={routes.contact}>
              Talk to Us
            </Link>
            <Link className="ek-btn ek-btn--secondary ek-btn--block" href={routes.register}>
              Register for Priority Updates
            </Link>
            <a href={`mailto:${site.email}`} style={{ textAlign: "center", color: "#2C3971", fontWeight: 500, padding: "8px 0" }}>
              {site.email}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
