import React from "react";
import { Check, Star, Award, HelpCircle } from "lucide-react";
import CostCalculator from "../CostCalculator";

interface PricingProps {
  onOpenQuote: () => void;
}

export default function Pricing({ onOpenQuote }: PricingProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 sm:space-y-24 animate-fadeIn" id="pricing-page-container">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 block">Pricing & Investment</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">Transparent Agency Packages</h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
          Select an agency package designed for your business scale, or use our self-service calculator below to estimate bespoke specifications.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: "Startup Core Web Plan",
            price: "$499",
            popular: false,
            desc: "Ideal for local shops, single clinics, and small startups needing immediate professional visibility.",
            features: [
              "1 - 5 Pages Custom Design Layout",
              "PageSpeed Index 90+ Optimization",
              "WhatsApp Click-to-Chat Routing",
              "Local Business Structured Schema",
              "Basic SSL Security Layers",
              "30 Days Maintenance Support",
            ],
          },
          {
            name: "Growth E-Commerce Plan",
            price: "$1,299",
            popular: true,
            desc: "Engineered for growing restaurants, retail catalogs, and agencies wanting automated leads & payments.",
            features: [
              "Up to 25 catalog / category pages",
              "Shopify or WooCommerce setup",
              "Secure Online UPI Payment gateway",
              "Automated Email lead capture forms",
              "Advanced Product & FAQ Schema",
              "90 Days Premium Maintenance support",
            ],
          },
          {
            name: "Custom Corporate Portal Plan",
            price: "$2,499",
            popular: false,
            desc: "Best for luxury builders, educational platforms, and financial groups needing complex backends.",
            features: [
              "Infinite scale & custom React logic",
              "Database systems (MongoDB / SQL)",
              "Custom CRM / ERP dashboard portals",
              "Multi-Language i18n support",
              "Blazing fast VPS server deployment",
              "180 Days Priority Developer SLA",
            ],
          },
        ].map((plan, idx) => (
          <div
            key={idx}
            className={`p-6 md:p-9 border rounded-3xl flex flex-col justify-between relative transition-all duration-300 hover:shadow-xl ${
              plan.popular
                ? "border-blue-600 shadow-xl bg-blue-50/10 ring-1 ring-blue-600"
                : "border-slate-150 shadow-sm bg-white hover:border-slate-300"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white font-black text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                Recommended Choice
              </span>
            )}

            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-widest">SLA Package</span>
                <h4 className="font-extrabold text-sm sm:text-base text-slate-950 mt-1">{plan.name}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-1.5 leading-normal font-medium">{plan.desc}</p>
                
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-3xl sm:text-4xl font-black text-slate-950 font-mono tracking-tight">{plan.price}</span>
                  <span className="text-xs text-slate-400 font-bold font-mono">USD</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-2" />

              <ul className="space-y-3 text-xs">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex gap-2.5 items-center text-slate-600 font-medium">
                    <Check size={14} strokeWidth={2.5} className="text-blue-600 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={onOpenQuote}
              className={`w-full mt-8 py-3.5 rounded-xl font-black text-xs transition-all text-center uppercase tracking-wider cursor-pointer ${
                plan.popular
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200"
              }`}
            >
              Book Plan Consult
            </button>
          </div>
        ))}
      </div>

      {/* Cost Calculator Section with clean headers */}
      <section className="pt-12 border-t border-slate-150 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-purple-600 font-extrabold block">Bespoke Spec Estimator</span>
          <h2 className="text-2xl font-black text-slate-950 tracking-tight">Interactive Cost Calculator</h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Specify language volumes, database platforms, page count, and layout design standards to receive direct, calculated price sheets.
          </p>
        </div>

        <CostCalculator onOpenQuote={onOpenQuote} />
      </section>

    </div>
  );
}
