import { useState } from "react";
import { Icon, I } from "./icons";

import Estimator from "./Estimator";

export default function Hero() {
  return (
    <section id="top" className="relative bg-pine text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[[8, 70, 28, 0], [22, 85, 14, 2], [55, 75, 22, 4], [72, 90, 12, 1], [90, 65, 30, 3], [40, 92, 10, 5]].map(([l, t, s, d], i) => (
          <span key={i} className="bubble absolute rounded-full border border-lime/50" style={{ left: l + "%", top: t + "%", width: s, height: s, animationDelay: d + "s" }} />
        ))}
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-moss/60" />
      </div>
      <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm bg-white/10 rounded-full px-3 py-1">
            <span className="text-lime"><Icon d={I.star} className="w-4 h-4" /></span> 4.9 from 1,200+ Denver homes
          </p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05]">
            Come home to a place that smells like nothing, because it’s spotless.
          </h1>
          <p className="mt-5 text-white/80 max-w-md text-lg">Background-checked cleaners, pet-safe products, and a flat price you see before you book.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="bg-lime text-pine font-semibold px-6 py-3 rounded-full hover:brightness-95">Get instant price</a>
            <a href="#services" className="border border-white/40 px-6 py-3 rounded-full hover:bg-white/10">See what’s included</a>
          </div>
        </div>
        <div className="flex md:justify-end"><Estimator /></div>
      </div>
    </section>
  );
}
