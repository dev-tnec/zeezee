// Pricing section. Three self-serve plans driven by the shared plan data, plus
// the platform-wide guarantees beneath the cards. The CSQ landing's card
// language (soft green borders, warm shadows, anchored popular card).
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PLANS } from "@/lib/plans";
import { openPaddleCheckout } from "@/lib/paddle";

const GUARANTEES = [
  "End-to-end encrypted sessions",
  "99.9% uptime SLA",
  "Sub-second delivery",
  "Multi-device ready",
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#F4FBF7] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="text-center">
          <p className="font-mono-data text-xs font-medium uppercase tracking-[0.2em] text-green-700">Simple pricing</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
            Plans for every team size.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Start with the 7-day trial, scale up when you are ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-7 shadow-[0_25px_60px_-24px_rgba(20,26,23,0.12)]",
                plan.popular
                  ? "border-green-200 ring-2 ring-green-700/20 shadow-[0_30px_70px_-24px_rgba(21,128,61,0.25)]"
                  : "border-slate-200"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-green-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold tracking-tight text-slate-900">{plan.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{plan.tagline}</p>

              <p className="mt-5">
                {plan.wasPrice && (
                  <span className="mr-2 align-middle font-mono-data text-lg font-medium text-slate-500 line-through">
                    ${plan.wasPrice.toLocaleString("en-US")}
                  </span>
                )}
                <span className="font-display text-4xl font-extrabold tracking-tight text-slate-900">
                  ${plan.price.toLocaleString("en-US")}
                </span>
                <span className="ml-1 text-sm text-slate-500">{plan.period}</span>
              </p>

              <button
                type="button"
                onClick={() => openPaddleCheckout(plan.paddlePriceId)}
                className={cn(
                  "mt-6 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors",
                  plan.popular
                    ? "bg-green-700 text-white hover:bg-green-800"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                {plan.price === 0 ? "Start free trial" : `Choose ${plan.name}`}
              </button>

              <ul className="mt-7 space-y-2.5 border-t border-slate-100 pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check size={15} weight="bold" className="mt-0.5 shrink-0 text-green-700" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-600">
          {GUARANTEES.map((g) => (
            <span key={g} className="inline-flex items-center gap-2">
              <Check size={15} weight="bold" className="text-green-700" /> {g}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
