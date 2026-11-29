"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./brand";
import { NavLinks } from "./nav-links";
import { company } from "@/lib/company";

export function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 760px)");
    function close() { setOpen(false); }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    }
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <div onClick={() => setOpen(false)}><Logo /></div>
        <nav className="desktop-nav" aria-label="Main navigation"><NavLinks /></nav>
        <a className="header-call" href={company.phoneUrl}><Phone size={16} />{company.phone}</a>
        <button type="button" className="menu-toggle" ref={trigger} aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <div className="menu-panel" data-open={open} aria-hidden={!open} inert={!open} id="mobile-nav">
        <div className="menu-clip">
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <NavLinks onNavigate={() => {
              trigger.current?.focus({ preventScroll: true });
              setOpen(false);
            }} />
          </nav>
        </div>
      </div>
    </header>
  );
}
