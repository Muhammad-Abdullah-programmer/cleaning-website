import { useState } from "react";
import { Icon, I } from "./icons";

export default function How() {
  const steps = [["Tell us about your home", "Rooms, pets, extras. It takes about a minute."], ["Pick a time", "Choose a slot that suits you. Same-week openings are common."], ["Relax", "Your crew arrives with everything. We text when we’re done."]];
  return (
    <section id="how" className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl md:text-4xl font-extrabold">Booked in three steps</h2>
        <ol className="mt-8 space-y-6">
          {steps.map(([t, p], i) => (
            <li key={t} className="flex gap-4">
              <span className="shrink-0 w-9 h-9 rounded-full bg-pine text-lime font-display font-bold grid place-items-center">{i + 1}</span>
              <div><h3 className="font-bold text-lg">{t}</h3><p className="text-ink/70 text-sm">{p}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative rounded-[2rem] bg-lime p-8 overflow-hidden">
        <svg viewBox="0 0 320 260" className="w-full" aria-label="Illustration of a clean room checklist">
          <rect x="30" y="30" width="260" height="200" rx="22" fill="#fff" />
          {["Kitchen counters", "Bathrooms scrubbed", "Floors vacuumed & mopped", "Beds made"].map((t, i) => (
            <g key={t} transform={`translate(54 ${62 + i * 40})`}>
              <circle cx="12" cy="0" r="12" fill="#0f3d33" />
              <path d="M6 0l4 4 8-8" stroke="#b7f35c" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="34" y="5" fontSize="15" fill="#10211c" fontFamily="Instrument Sans">{t}</text>
            </g>
          ))}
        </svg>
        <p className="mt-4 text-pine font-semibold text-center">Your checklist, ticked off every visit</p>
      </div>
    </section>
  );
}
