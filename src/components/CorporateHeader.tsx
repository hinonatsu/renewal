"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CorporateData } from "@/data/companies/types";

export function CorporateHeader({ company, currentPath }: { company: CorporateData; currentPath: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="corporate-header" data-menu-open={open}>
      <Link className="corporate-brand" href={`/renewal/${company.slug}`} onClick={() => setOpen(false)}>
        <span className="corporate-brand__name">{company.name}</span>
        <span className="corporate-brand__latin">{company.latin}</span>
      </Link>

      <nav className="desktop-nav" aria-label={`${company.name} グローバルナビゲーション`}>
        {company.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={currentPath === item.href ? "is-active" : undefined}
            aria-current={currentPath === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls={`${company.slug}-mobile-menu`}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "CLOSE" : "MENU"}</span>
        <span className="menu-button__lines" aria-hidden="true"><i /><i /></span>
      </button>

      <div id={`${company.slug}-mobile-menu`} className="mobile-menu" data-open={open} aria-hidden={!open}>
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
              <span>{String(index + 1).padStart(2, "0")}</span>{item.label}<b aria-hidden="true">↗</b>
            </Link>
          ))}
        </nav>
        <p>{company.location}</p>
      </div>
    </header>
  );
}
