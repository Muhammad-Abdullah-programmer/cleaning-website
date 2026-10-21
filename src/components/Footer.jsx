import { useState } from "react";
import { Icon, I } from "./icons";

export default function Footer() {
  return (
    <footer className="bg-pine text-white/80" style={{ paddingBottom: "env(safe-area-inset-bottom,0px)" }}>
      <div className="max-w-6xl mx-auto px-5 py-12 grid sm:grid-cols-3 gap-8 text-sm">
        <div><div className="font-display font-extrabold text-xl text-white">FreshNest</div><p className="mt-2 max-w-xs">Home cleaning for Denver and nearby neighborhoods.</p></div>
        <div><h3 className="text-white font-bold mb-2">Areas</h3><p>Denver, Aurora, Arvada, Centennial, Edgewater, Lakewood</p></div>
        <div><h3 className="text-white font-bold mb-2">Contact</h3><p>(303) 555-0142</p><p>hello@freshnest.example</p><p>Mon–Sat, 8am–6pm</p></div>
      </div>
      <p className="text-center text-xs text-white/50 pb-6">© 2026 FreshNest Cleaning. Demo site.</p>
    </footer>
  );
}
