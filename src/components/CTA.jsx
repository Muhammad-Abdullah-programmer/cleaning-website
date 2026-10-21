import { useState } from "react";
import { Icon, I } from "./icons";

export default function CTA() {
  return (
    <section className="max-w-6xl mx-auto px-5 pb-20">
      <div className="rounded-[2rem] bg-lime p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-pine max-w-md">Give your weekend back</h2>
        <div className="flex flex-wrap gap-3">
          <a href="#quote" className="bg-pine text-white font-semibold px-6 py-3 rounded-full hover:bg-moss">Get instant price</a>
          <a href="tel:+13035550142" className="border border-pine text-pine font-semibold px-6 py-3 rounded-full">(303) 555-0142</a>
        </div>
      </div>
    </section>
  );
}
