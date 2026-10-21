import { useState } from "react";
import { Icon, I } from "./icons";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["Services", "#services"], ["How it works", "#how"], ["Reviews", "#reviews"], ["FAQ", "#faq"]];
  return (
    <header className="sticky top-0 z-30 bg-pine/95 backdrop-blur text-white" style={{ paddingTop: "env(safe-area-inset-top,0px)" }}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-extrabold text-xl">
          <span className="w-7 h-7 rounded-full bg-lime grid place-items-center text-pine"><Icon d={I.spark} className="w-4 h-4" /></span>
          FreshNest
        </a>
        <nav className="hidden md:flex gap-8 text-sm text-white/80">
          {links.map(([t, h]) => <a key={t} href={h} className="hover:text-lime">{t}</a>)}
        </nav>
        <a href="tel:+13035550142" className="hidden md:flex items-center gap-2 bg-lime text-pine font-semibold text-sm px-4 py-2 rounded-full hover:brightness-95">
          <Icon d={I.phone} className="w-4 h-4" /> (303) 555-0142
        </a>
        <button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </button>
      </div>
      {open && (
        <div className="md:hidden px-5 pb-5 grid gap-3 text-white/90">
          {links.map(([t, h]) => <a key={t} href={h} onClick={() => setOpen(false)} className="py-1">{t}</a>)}
          <a href="#quote" onClick={() => setOpen(false)} className="bg-lime text-pine font-semibold text-center py-2.5 rounded-full">Get instant price</a>
        </div>
      )}
    </header>
  );
}
