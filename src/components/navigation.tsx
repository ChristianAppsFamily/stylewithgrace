"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/business";

function NavigationLinks({ pathname, mobile, close }: { pathname: string; mobile?: boolean; close?: () => void }) {
  return navigation.map(({ label, href }) => {
    const inquire = href === "/inquire";
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={inquire ? "button button--ink nav-inquire" : "nav-link"}
        onClick={close}
        data-analytics={inquire ? "inquiry_cta_click" : undefined}
        data-placement={inquire ? (mobile ? "mobile_menu" : "header") : undefined}
      >
        {label}
        {inquire && <ArrowRight size={15} aria-hidden="true" />}
      </Link>
    );
  });
}

export function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      <NavigationLinks pathname={pathname} />
    </nav>
  );
}

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dismiss = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => {
      if (breakpoint.matches) panel.current?.close();
    };
    breakpoint.addEventListener("change", onDesktop);
    return () => breakpoint.removeEventListener("change", onDesktop);
  }, []);

  function showMenu() {
    panel.current?.showModal();
    setOpen(true);
    dismiss.current?.focus();
  }

  function closeMenu() {
    panel.current?.close();
  }

  function restoreFocus() {
    setOpen(false);
    if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true });
  }

  return (
    <div className="mobile-nav">
      <button
        ref={trigger}
        type="button"
        className="menu-trigger icon-button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-expanded={open}
        onClick={showMenu}
      >
        <Menu size={25} aria-hidden="true" strokeWidth={1.6} />
      </button>
      <dialog
        ref={panel}
        className="mobile-menu"
        id="mobile-menu"
        aria-labelledby="mobile-menu-heading"
        onClose={restoreFocus}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top">
            <p className="eyebrow" id="mobile-menu-heading">Menu</p>
            <button ref={dismiss} type="button" className="icon-button" aria-label="Close menu" onClick={closeMenu}>
              <X size={24} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-links">
            <NavigationLinks mobile pathname={pathname} close={closeMenu} />
          </nav>
        </div>
      </dialog>
    </div>
  );
}

function InquiryDock() {
  return (
    <div className="mobile-inquiry">
      <Link className="button button--accent" href="/inquire" data-analytics="inquiry_cta_click" data-placement="mobile_sticky">
        Plan Your Celebration <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}

function HomeInquiryDock() {
  const [pastMainButton, setPastMainButton] = useState(false);

  useEffect(() => {
    const mainButton = document.querySelector(".hero-actions .button");
    if (!mainButton) return;

    const updateVisibility = () => {
      setPastMainButton(mainButton.getBoundingClientRect().bottom <= 0);
    };
    const observer = new IntersectionObserver(updateVisibility);
    observer.observe(mainButton);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return pastMainButton ? <InquiryDock /> : null;
}

export function StickyInquiry() {
  const pathname = usePathname();
  if (pathname === "/inquire") return null;
  return pathname === "/" ? <HomeInquiryDock /> : <InquiryDock />;
}
