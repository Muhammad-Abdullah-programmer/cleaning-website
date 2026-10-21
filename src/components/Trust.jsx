import { useState } from "react";
import { Icon, I } from "./icons";

export default function Trust() {
  const items = [
    [I.shield, "Vetted crew", "Every cleaner passes a background check and in-person training."],
    [I.tag, "Flat pricing", "The price you see is the price you pay. No surprise fees."],
    [I.clock, "Re-clean promise", "Not happy? Tell us within 24 hours and we’ll come back free."],
  ];
  return (
    <section className="max-w-6xl mx-auto px-5 -mt-0 py-14 grid md:grid-cols-3 gap-8">
      {items.map(([d, t, p]) => (
        <div key={t} className="flex gap-4">
          <div className="shrink-0 w-12 h-12 rounded-2xl bg-lime/50 text-pine grid place-items-center"><Icon d={d} /></div>
          <div><h3 className="font-bold text-lg">{t}</h3><p className="text-ink/70 text-sm mt-1 max-w-xs">{p}</p></div>
        </div>
      ))}
    </section>
  );
}
