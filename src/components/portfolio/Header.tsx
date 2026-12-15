"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { interfaceLabels, navigation, profile } from "@/data/content";

export function Header() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateSection = () => {
      const index = navigation.reduce((current, item, index) => {
        const section = document.getElementById(item.href.slice(1));
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35 ? index : current;
      }, 0);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveIndex(atEnd ? navigation.length - 1 : index);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateSection);
    };
    onScroll();
    document.addEventListener("toggle", onScroll, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("toggle", onScroll, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1080px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const followAnchor = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    dialogRef.current?.close();
    // Keep native anchor scrolling and history; move keyboard focus to its destination.
    target?.focus({ preventScroll: true });
  };

  const links = navigation.map((item, index) => (
    <a key={item.href} href={item.href} onClick={followAnchor}
      aria-current={index === activeIndex ? "location" : undefined}>
      {item.label}
    </a>
  ));

  const cvLink = (
    <a href={profile.cv} download className="button cv-link">
      <Download size={17} aria-hidden="true" />
      {interfaceLabels.downloadCv}
    </a>
  );

  return (
    <>
      <a href="#contenu" onClick={followAnchor} className="skip-link">{interfaceLabels.skipToContent}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#accueil" onClick={followAnchor}>
            <svg viewBox="0 0 40 40" width="38" height="38" fill="currentColor" aria-hidden="true">
              <path d="M2 5h8a15 15 0 0 1 0 30H2l4-8h4a7 7 0 0 0 0-14H2z" />
              <path d="M22 5h1a15 15 0 1 1 0 30h-1a19 19 0 0 0 0-30Z" />
            </svg>
            {profile.name}
          </a>
          <nav className="main-nav" aria-label={interfaceLabels.mainNavigation}>{links}</nav>
          {cvLink}
          <button type="button" className="menu-toggle" aria-label={interfaceLabels.openMenu}
            aria-controls="mobile-menu" aria-expanded={menuOpen} aria-haspopup="dialog"
            onClick={() => { dialogRef.current?.showModal(); setMenuOpen(true); }}>
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog id="mobile-menu" ref={dialogRef} aria-label={interfaceLabels.mobileNavigation}
        onClose={() => setMenuOpen(false)} className="mobile-menu">
        <div className="shell">
          <div className="dialog-heading">
            <strong>{profile.name}</strong>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label={interfaceLabels.closeMenu}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={interfaceLabels.mobileNavigation}>{links}</nav>
          {cvLink}
        </div>
      </dialog>
    </>
  );
}
