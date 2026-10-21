import { useState } from "react";
import { Icon, I } from "./icons";

export default function FAQ() {
  const qs = [
    ["Do I need to be home?", "No. Many clients leave a key or door code. You’ll get a text when the crew arrives and when they leave."],
    ["Are your products safe for pets?", "Yes. We use plant-based, child- and pet-safe products by default. Tell us if you prefer your own."],
    ["How is the price set?", "By home size, service type and any extras. The estimate above is what you’ll be charged, with no hidden fees."],
    ["What if I need to reschedule?", "Free up to 24 hours before your visit. Just reply to your confirmation text."],
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="max-w-3xl mx-auto px-5 py-20">
      <h2 className="text-3xl md:text-4xl font-extrabold">Questions, answered</h2>
      <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {qs.map(([q, a], k) => (
          <div key={q}>
            <button className="w-full flex items-center justify-between text-left py-5 font-semibold" aria-expanded={open === k} onClick={() => setOpen(open === k ? -1 : k)}>
              {q}
              <span className={"transition-transform " + (open === k ? "rotate-45" : "")}><Icon d={I.plus} /></span>
            </button>
            {open === k && <p className="pb-5 text-ink/70 -mt-1 max-w-xl">{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
