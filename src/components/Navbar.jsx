import { useState } from "react";
import { nav, profile } from "../data.js";
import { useActiveSection, useTheme } from "../hooks.js";

const ids = nav.map(([id]) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const [, toggleTheme] = useTheme();

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 w-[min(1040px,100%-40px)] items-center justify-between" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 text-[15px] font-bold">
          <span className="grid size-8 place-items-center rounded-md bg-accent text-[13px] font-extrabold text-bg">LA</span>
          {profile.name}
        </a>

        <div
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-16 flex-col border-b border-line bg-bg px-5 pb-4 pt-2 md:static md:flex md:flex-row md:gap-7 md:border-0 md:p-0`}
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`border-b-2 py-3 text-sm font-medium md:py-1.5 ${
                active === id ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex gap-2">
          <button onClick={toggleTheme} aria-label="Switch colour theme" className="grid size-9 cursor-pointer place-items-center rounded-md border border-line hover:border-accent">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} className="grid size-9 cursor-pointer place-items-center rounded-md border border-line hover:border-accent md:hidden">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
