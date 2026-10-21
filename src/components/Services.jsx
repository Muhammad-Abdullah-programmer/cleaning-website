import { useState } from "react";
import { Icon, I } from "./icons";

export default function Services() {
  const list = [
    [I.home, "Standard cleaning", "Kitchens, bathrooms, floors, dusting and trash. Great for weekly upkeep.", "from $90"],
    [I.spark, "Deep cleaning", "Baseboards, grout, behind appliances, and the corners people skip.", "from $160"],
    [I.box, "Move-in / move-out", "An empty-home reset so you get your deposit back or start fresh.", "from $210"],
    [I.bed, "Airbnb turnover", "Linen swaps, restocking and photo-ready finishes between guests.", "from $75"],
    [I.fridge, "Appliance detail", "Inside oven, fridge and microwave, scrubbed back to shiny.", "from $30"],
    [I.leaf, "Eco-only cleaning", "Plant-based products only, safe for kids, pets and allergies.", "same price"],
  ];
  return (
    <section id="services" className="bg-mist py-20">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-3xl md:text-4xl font-extrabold max-w-xl">Pick the clean that fits your week</h2>
        <p className="mt-3 text-ink/70 max-w-lg">Every visit includes supplies, equipment and a checklist you can see.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map(([d, t, p, price], i) => (
            <article key={t} className={"rounded-3xl p-6 flex flex-col " + (i === 1 ? "bg-pine text-white" : "bg-white")}>
              <div className={"w-11 h-11 rounded-xl grid place-items-center " + (i === 1 ? "bg-lime text-pine" : "bg-mist text-moss")}><Icon d={d} /></div>
              <h3 className="mt-5 text-xl font-bold">{t}</h3>
              <p className={"mt-2 text-sm flex-1 " + (i === 1 ? "text-white/80" : "text-ink/70")}>{p}</p>
              <p className="mt-5 font-semibold">{price}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
