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
      setActiveIndex(index);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateSection);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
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

  return (
    <>
      <a href="#contenu" onClick={followAnchor} className="fixed top-2 left-2 z-[100] -translate-y-20 rounded-full bg-blue px-4 py-2 text-base text-white focus:translate-y-0">{interfaceLabels.skipToContent}</a>
      <header className="fixed inset-x-4 top-4 z-50 mx-auto max-w-[1520px] rounded-2xl border border-white/15 bg-blue-dark/95 shadow-xl backdrop-blur-xl sm:inset-x-6">
        <div className="flex min-h-20 items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#accueil" onClick={followAnchor} aria-current={activeIndex === 0 ? "location" : undefined} className="flex shrink-0 items-center gap-3 text-white">
            <span className="grid size-11 place-items-center rounded-xl bg-blue font-mono text-sm">{profile.initials}</span>
            <span className="hidden font-semibold sm:block">{profile.name}</span>
          </a>
          <nav aria-label={interfaceLabels.mainNavigation} className="hidden items-center gap-1 xl:flex">
            {navigation.slice(1).map((item, index) => (
              <a key={item.href} href={item.href} onClick={followAnchor} aria-current={index + 1 === activeIndex ? "location" : undefined} className={`inline-flex min-h-12 items-center rounded-xl px-3 text-sm font-semibold transition-colors ${index + 1 === activeIndex ? "bg-blue text-white" : "text-white/80 hover:bg-white/10 hover:text-sky"}`}>{item.label}</a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href={profile.cv} download className="hidden min-h-12 items-center gap-2 rounded-xl bg-blue px-4 text-sm font-semibold text-white hover:bg-[#397cff] sm:inline-flex">{interfaceLabels.downloadCv}<Download className="size-4" aria-hidden="true" /></a>
            <button type="button" aria-label={interfaceLabels.openMenu} aria-controls="mobile-menu" aria-expanded={menuOpen} aria-haspopup="dialog" onClick={() => { dialogRef.current?.showModal(); setMenuOpen(true); }} className="grid size-12 place-items-center rounded-xl border border-white/20 text-white xl:hidden"><Menu className="size-5" aria-hidden="true" /></button>
          </div>
        </div>
      </header>
      <dialog id="mobile-menu" ref={dialogRef} aria-label={interfaceLabels.mobileNavigation} onClose={() => setMenuOpen(false)} className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-blue-deep p-6 text-white">
        <div className="mx-auto max-w-3xl">
          <div className="flex justify-end"><button type="button" onClick={() => dialogRef.current?.close()} aria-label={interfaceLabels.closeMenu} className="grid size-12 place-items-center rounded-xl border border-white/20"><X className="size-5" aria-hidden="true" /></button></div>
          <nav aria-label={interfaceLabels.mobileNavigation}>
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={followAnchor} aria-current={index === activeIndex ? "location" : undefined} className={`block border-b border-white/20 py-4 text-2xl font-medium ${index === activeIndex ? "text-sky" : "text-white"}`}>{item.label}</a>
            ))}
            <a href={profile.cv} download className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue text-base font-semibold">{interfaceLabels.downloadCv}<Download className="size-4" aria-hidden="true" /></a>
          </nav>
        </div>
      </dialog>
    </>
  );
}
