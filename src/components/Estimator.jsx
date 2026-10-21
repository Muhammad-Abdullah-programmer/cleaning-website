import { useState } from "react";
import { Icon, I } from "./icons";

const PRICES = { Standard: 90, Deep: 160, "Move-out": 210 };

const FREQ = { "One-time": 1, Monthly: 0.95, "Every 2 weeks": 0.9, Weekly: 0.85 };

function Stepper({ label, value, set, min, max }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button aria-label={"Fewer " + label} onClick={() => set(Math.max(min, value - 1))} className="w-8 h-8 rounded-full border border-ink/20 hover:bg-mist text-lg leading-none">−</button>
        <span className="w-4 text-center font-semibold">{value}</span>
        <button aria-label={"More " + label} onClick={() => set(Math.min(max, value + 1))} className="w-8 h-8 rounded-full border border-ink/20 hover:bg-mist text-lg leading-none">+</button>
      </div>
    </div>
  );
}

export default function Estimator() {
  const [type, setType] = useState("Standard");
  const [beds, setBeds] = useState(2);
  const [baths, setBaths] = useState(1);
  const [freq, setFreq] = useState("One-time");
  const [extras, setExtras] = useState({ oven: false, fridge: false, windows: false });
  const extraCost = { oven: 35, fridge: 30, windows: 45 };
  const extraLabel = { oven: "Inside oven", fridge: "Inside fridge", windows: "Interior windows" };
  const extrasTotal = Object.keys(extras).reduce((s, k) => s + (extras[k] ? extraCost[k] : 0), 0);
  const base = PRICES[type] + (beds - 1) * 25 + (baths - 1) * 20;
  const total = Math.round(base * FREQ[freq] + extrasTotal);
  const [sent, setSent] = useState(false);

  return (
    <div id="quote" className="bg-white text-ink rounded-3xl p-6 shadow-2xl shadow-black/30 w-full max-w-md">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-bold">Price your clean</h2>
        <span className="text-xs text-ink/60">No sign-up needed</span>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4" role="radiogroup" aria-label="Service type">
        {Object.keys(PRICES).map(t => (
          <button key={t} role="radio" aria-checked={type === t} onClick={() => setType(t)}
            className={"py-2 rounded-xl text-sm font-semibold border " + (type === t ? "bg-pine text-white border-pine" : "border-ink/15 hover:bg-mist")}>{t}</button>
        ))}
      </div>
      <div className="mt-3 divide-y divide-ink/10">
        <Stepper label="Bedrooms" value={beds} set={setBeds} min={1} max={6} />
        <Stepper label="Bathrooms" value={baths} set={setBaths} min={1} max={4} />
      </div>
      <label className="block mt-3 text-sm font-medium">How often?
        <select value={freq} onChange={e => setFreq(e.target.value)} className="mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 bg-white">
          {Object.keys(FREQ).map(f => <option key={f}>{f}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap gap-2 mt-3">
        {Object.keys(extras).map(k => (
          <button key={k} aria-pressed={extras[k]} onClick={() => setExtras({ ...extras, [k]: !extras[k] })}
            className={"px-3 py-1.5 rounded-full text-xs font-semibold border " + (extras[k] ? "bg-lime border-lime text-pine" : "border-ink/20 hover:bg-mist")}>
            {extras[k] ? "✓ " : "+ "}{extraLabel[k]} (${extraCost[k]})
          </button>
        ))}
      </div>
      <div className="mt-5 flex items-end justify-between bg-mist rounded-2xl px-4 py-3">
        <div>
          <div className="text-xs text-ink/60">Estimated total</div>
          <div className="font-display text-4xl font-extrabold text-pine">${total}</div>
        </div>
        {freq !== "One-time" && <div className="text-xs font-semibold text-moss bg-lime/60 rounded-full px-2.5 py-1">{Math.round((1 - FREQ[freq]) * 100)}% recurring discount</div>}
      </div>
      <button onClick={() => setSent(true)} className="mt-4 w-full bg-pine text-white font-semibold py-3 rounded-full hover:bg-moss">
        {sent ? "Request sent. We’ll text you shortly." : "Book this clean"}
      </button>
    </div>
  );
}
