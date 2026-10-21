import { useState } from "react";
import { Icon, I } from "./icons";

const REVIEWS = [
  ["Tyler F.", "They did a great deep clean on our house. Flexible with timing, and they texted before arriving. Already booked our next one."],
  ["Nikki N.", "We have two big dogs and a muddy backyard, so the floors were a mess. They were thorough and my place has never been this clean."],
  ["Carol S.", "Moved out of a rental and got my full deposit back. The move-out clean was worth every dollar."],
];

export default function Reviews() {
  const [i, setI] = useState(0);
  const [n, who] = [REVIEWS[i][1], REVIEWS[i][0]];
  return (
    <section id="reviews" className="bg-pine text-white py-20">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <div className="flex justify-center gap-1 text-lime" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map(k => <Icon key={k} d={I.star} className="w-5 h-5" />)}</div>
        <blockquote className="mt-6 font-display text-2xl md:text-3xl leading-snug min-h-[9rem]">“{n}”</blockquote>
        <p className="mt-4 text-white/70">{who}, Google review</p>
        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((r, k) => (
            <button key={k} aria-label={"Show review " + (k + 1)} aria-current={i === k} onClick={() => setI(k)}
              className={"h-2.5 rounded-full transition-all " + (i === k ? "w-8 bg-lime" : "w-2.5 bg-white/40")} />
          ))}
        </div>
      </div>
    </section>
  );
}
