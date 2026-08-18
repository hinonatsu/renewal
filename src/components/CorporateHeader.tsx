"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CorporateData } from "@/data/companies/types";
import { navigationLabel } from "@/lib/navigation";

export function CorporateHeader({ company, currentPath }: { company: CorporateData; currentPath: string }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const menuLinks = Array.from(headerRef.current?.querySelectorAll<HTMLAnchorElement>(".mobile-menu a") ?? []);
    const focusable: Array<HTMLButtonElement | HTMLAnchorElement> = [...menuLinks];
    if (menuButtonRef.current) focusable.unshift(menuButtonRef.current);
    menuLinks[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }

      if (event.key === "Tab" && focusable.length > 0) {
        const first = focusable.at(0);
        const last = focusable.at(-1);
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const backgroundRegions = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    for (const region of backgroundRegions) {
      if (open) region.setAttribute("inert", "");
      else region.removeAttribute("inert");
    }
    return () => {
      document.body.style.overflow = "";
      for (const region of backgroundRegions) region.removeAttribute("inert");
    };
  }, [open]);

  return (
    <header ref={headerRef} className="corporate-header" data-menu-open={open}>
      <Link className="corporate-brand" href={`/renewal/${company.slug}`} onClick={() => setOpen(false)}>
        {company.logo ? <Image className="corporate-brand__logo" src={company.logo.src} alt={company.logo.alt} width={company.logo.width} height={company.logo.height} priority /> : <span className="corporate-brand__name">{company.name}</span>}
      </Link>

      <nav className="desktop-nav" aria-label={`${company.name} グローバルナビゲーション`}>
        {company.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={currentPath === item.href ? "is-active" : undefined}
            aria-current={currentPath === item.href ? "page" : undefined}
          >
            {item.displayLabel ?? navigationLabel(item.label)}
          </Link>
        ))}
      </nav>

      <button
        ref={menuButtonRef}
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={`${company.slug}-mobile-menu`}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "CLOSE" : "MENU"}</span>
        <span className="menu-button__lines" aria-hidden="true"><i /><i /></span>
      </button>

      <div
        id={`${company.slug}-mobile-menu`}
        className="mobile-menu"
        data-open={open}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-label={`${company.name} メニュー`}
        aria-hidden={!open}
      >
        <nav aria-label={`${company.name} モバイルナビゲーション`}>
          {company.nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={currentPath === item.href ? "is-active" : undefined}
              aria-current={currentPath === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>{item.displayLabel ?? navigationLabel(item.label)}<b aria-hidden="true">→</b>
            </Link>
          ))}
        </nav>
        <p>{company.location}</p>
      </div>
    </header>
  );
}
