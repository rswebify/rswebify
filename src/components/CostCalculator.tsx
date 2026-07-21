import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Calculator, Calendar, DollarSign, Clock, CheckCircle, ArrowRight, Layers, LayoutGrid, Check } from "lucide-react";

export default function CostCalculator({ onOpenQuote }: { onOpenQuote: () => void }) {
  const [webType, setWebType] = useState("corporate");
  const [pages, setPages] = useState("5-15");
  const [designLevel, setDesignLevel] = useState("premium");
  const [integrations, setIntegrations] = useState<string[]>(["whatsapp", "seo"]);

  const basePrices: Record<string, number> = {
    landing: 350,
    blog: 500,
    corporate: 850,
    ecommerce: 1450,
    custom: 1850,
  };

  const pageMultipliers: Record<string, number> = {
    "1": 1.0,
    "1-5": 1.15,
    "5-15": 1.4,
    "15-30": 1.8,
    "30+": 2.5,
  };

  const designMultipliers: Record<string, number> = {
    template: 0.8,
    standard: 1.0,
    premium: 1.35,
    editorial: 1.8,
  };

  const integrationPrices: Record<string, number> = {
    whatsapp: 49,
    crm: 199,
    payment: 149,
    multilang: 180,
    booking: 120,
    seo: 99,
  };

  const calculations = useMemo(() => {
    const base = basePrices[webType] || 800;
    const pageMult = pageMultipliers[pages] || 1.0;
    const designMult = designMultipliers[designLevel] || 1.0;

    let total = base * pageMult * designMult;

    // Add integrations
    integrations.forEach((key) => {
      total += integrationPrices[key] || 0;
    });

    // Timeline calculation
    let weeks = 3;
    if (webType === "landing") weeks = 1.5;
    else if (webType === "ecommerce") weeks = 6;
    else if (webType === "custom") weeks = 8;

    if (pages === "15-30") weeks += 1;
    if (pages === "30+") weeks += 3;
    if (designLevel === "editorial") weeks += 2;
    if (integrations.length > 3) weeks += 1;

    return {
      price: Math.round(total),
      timeline: weeks,
    };
  }, [webType, pages, designLevel, integrations]);

  const toggleIntegration = (id: string) => {
    if (integrations.includes(id)) {
      setIntegrations(integrations.filter((item) => item !== id));
    } else {
      setIntegrations([...integrations, id]);
    }
  };

  return (
    <div className="bg-white border border-slate-150 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] overflow-hidden grid grid-cols-1 lg:grid-cols-12" id="website-cost-calculator">
      {/* Configuration Column */}
      <div className="p-6 md:p-10 lg:col-span-7 space-y-8">
        <div>
          <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block mb-1">Specification Worksheet</span>
          <h3 className="text-2xl font-black text-slate-950 flex items-center gap-2 tracking-tight">
            <Calculator className="text-blue-600" size={24} /> Budget Configurator
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Formulate your target website scope in real-time. Values are mapped directly to standard Lucknow regional tariffs.
          </p>
        </div>

        <div className="border-b border-slate-100 pb-2" />

        {/* 1. Website Type */}
        <div className="space-y-3">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">1. Select Website Category</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {[
              { id: "landing", label: "Landing Page", desc: "Single Page / Sales Funnel" },
              { id: "blog", label: "Blog / Magazine", desc: "News & CMS Articles" },
              { id: "corporate", label: "Corporate Profile", desc: "For SMEs & Startups" },
              { id: "ecommerce", label: "E-Commerce Hub", desc: "WooCommerce / Shopify Store" },
              { id: "custom", label: "Custom Portal", desc: "Dynamic SaaS / CRM System" },
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setWebType(type.id)}
                className={`p-4 text-left border rounded-2xl transition-all duration-200 cursor-pointer ${
                  webType === type.id
                    ? "border-blue-600 bg-blue-50/20 ring-1 ring-blue-600 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/30"
                }`}
              >
                <span className="block font-bold text-xs text-slate-950">{type.label}</span>
                <span className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5 block">{type.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Page Count */}
        <div className="space-y-3">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">2. Website Size (Page Volume)</label>
          <div className="flex gap-2 flex-wrap">
            {[
              { id: "1", label: "1 Page" },
              { id: "1-5", label: "1 - 5 Pages" },
              { id: "5-15", label: "5 - 15 Pages" },
              { id: "15-30", label: "15 - 30 Pages" },
              { id: "30+", label: "30+ Pages" },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPages(p.id)}
                className={`px-4.5 py-2.5 text-xs font-bold rounded-xl border transition-all duration-200 cursor-pointer ${
                  pages === p.id
                    ? "bg-blue-600 border-blue-600 text-white shadow"
                    : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Design Level */}
        <div className="space-y-3">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">3. Visual Style & Layout Fidelity</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              { id: "template", label: "Clean Template", desc: "Sleek layout presets" },
              { id: "standard", label: "Custom Standard", desc: "Bespoke clean styling" },
              { id: "premium", label: "Premium Craft", desc: "Rich custom UX elements" },
              { id: "editorial", label: "Editorial / Art", desc: "Elite award-winning brands" },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDesignLevel(d.id)}
                className={`p-3.5 text-center border rounded-2xl transition-all duration-200 cursor-pointer ${
                  designLevel === d.id
                    ? "border-blue-600 bg-blue-50/20 ring-1 ring-blue-600 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/30"
                }`}
              >
                <span className="block font-bold text-xs text-slate-950 leading-none">{d.label}</span>
                <span className="text-[9px] text-slate-400 font-medium mt-1 block">{d.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 4. Integrations */}
        <div className="space-y-3">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">4. API & System Integrations</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {[
              { id: "whatsapp", label: "WhatsApp Chat Box", price: "+$49" },
              { id: "crm", label: "CRM Lead Routing", price: "+$199" },
              { id: "payment", label: "Stripe/UPI Gateway", price: "+$149" },
              { id: "multilang", label: "Multi-Language (i18n)", price: "+$180" },
              { id: "booking", label: "Calendar Scheduling", price: "+$120" },
              { id: "seo", label: "SEO Schema Markup", price: "+$99" },
            ].map((integration) => {
              const isSelected = integrations.includes(integration.id);
              return (
                <button
                  key={integration.id}
                  type="button"
                  onClick={() => toggleIntegration(integration.id)}
                  className={`p-4 text-left border rounded-2xl flex items-center justify-between transition-all duration-200 cursor-pointer ${
                    isSelected 
                      ? "border-blue-600 bg-blue-50/10 ring-1 ring-blue-600 shadow-sm" 
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/30"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      isSelected ? "bg-blue-600 border-blue-600 text-white" : "border-slate-300 bg-white"
                    }`}>
                      {isSelected && <Check size={10} strokeWidth={3} />}
                    </div>
                    <span className="font-bold text-[11px] text-slate-800 leading-tight">{integration.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-blue-600 font-bold whitespace-nowrap">{integration.price}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Result Display Voucher Column */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 p-6 md:p-10 flex flex-col justify-between text-white relative">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <Calculator size={200} />
        </div>

        <div className="relative space-y-6">
          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-300 text-[10px] uppercase tracking-widest font-black rounded-full border border-blue-500/20">
            Estimate Worksheet
          </span>

          <div className="space-y-1.5">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Total Estimated Investment</span>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-4xl md:text-5xl font-black tracking-tight font-mono text-white">${calculations.price}</span>
              <span className="text-xs text-blue-300 font-bold font-mono">USD</span>
              <span className="text-xs text-slate-400 font-sans block">
                (~₹{(calculations.price * 83).toLocaleString("en-IN")})
              </span>
            </div>
            <p className="text-[10px] text-slate-500 leading-normal font-medium">
              *Approximate Lucknow, IN regional standard cost. Full service includes free 3 months support.
            </p>
          </div>

          <div className="border-t border-slate-800 my-4" />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl shrink-0">
                <Clock size={16} />
              </div>
              <div>
                <span className="text-slate-400 text-[9px] uppercase block font-bold tracking-wider leading-none">Timeline</span>
                <span className="font-extrabold text-xs text-white block mt-1">{calculations.timeline} Weeks</span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60">
              <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl shrink-0">
                <Calendar size={16} />
              </div>
              <div>
                <span className="text-slate-400 text-[9px] uppercase block font-bold tracking-wider leading-none">Support SLA</span>
                <span className="font-extrabold text-xs text-white block mt-1">90 Days Maintenance</span>
              </div>
            </div>
          </div>

          <div className="p-4.5 bg-blue-950/20 border border-blue-800/20 rounded-2xl space-y-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 block">RS Webify Guarantees:</span>
            <ul className="text-[11px] text-slate-300 space-y-1.5 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle size={12} className="text-blue-400 shrink-0" /> PageSpeed Score 90+ Guaranteed
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={12} className="text-blue-400 shrink-0" /> Standard SEO & FAQ Schema setup
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={12} className="text-blue-400 shrink-0" /> Fully responsive cross-device layout
              </li>
            </ul>
          </div>
        </div>

        <button
          onClick={onOpenQuote}
          className="relative mt-8 w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black text-xs rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer uppercase tracking-wider"
        >
          Request Quote with this Spec 
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
