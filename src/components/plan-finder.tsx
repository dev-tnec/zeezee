// ZeeZee plan finder. Same two-panel estimator layout as the CSQ landing:
// left = form (contact volume, QR accounts, free add-ons), right = live result
// cards. The recommendation comes from the shared plan logic, so the numbers
// here always match the pricing section.
import { useState } from "react";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PLANS, CUSTOM_PLAN, recommendPlan } from "@/lib/plans";

const ADDONS = [
  "WhatsApp Warmer",
  "Website chat widget",
  "Chat tags and notes",
];

function formatUsd(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function PlanFinder() {
  const [contacts, setContacts] = useState(2500);
  const [qrAccounts, setQrAccounts] = useState(0);
  const [addons, setAddons] = useState<Record<string, boolean>>({});

  const planId = recommendPlan(contacts, qrAccounts);
  const plan = PLANS.find((p) => p.id === planId);

  function toggle(key: string) {
    setAddons((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <section id="cost" className="bg-gradient-to-b from-green-50/70 via-[#F4FBF7] to-white py-16 text-slate-900 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-16">
        <div className="mb-12 text-center">
          <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-green-700">Plan finder</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
            Find the ZeeZee plan that fits your business
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base leading-relaxed text-slate-600">
            Tell us your contact volume and how many QR numbers you need. We pick the smallest plan that covers it.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_30px_90px_-40px_rgba(21,128,61,0.25)] lg:grid-cols-2">
          {/* Left: form */}
          <div className="divide-y divide-slate-100 border border-green-200/60 bg-white p-8 lg:p-12">
            {/* Contact volume */}
            <div className="pb-8">
              <h3 className="text-sm font-semibold text-slate-900">How many contacts do you manage?</h3>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={100}
                  max={10000}
                  step={100}
                  value={contacts}
                  onChange={(e) => setContacts(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-green-100 accent-green-600"
                  aria-label="Number of contacts"
                  aria-valuemin={100}
                  aria-valuemax={10000}
                  aria-valuenow={contacts}
                />
                <span className="w-16 shrink-0 text-right font-mono-data text-lg font-bold text-green-700">
                  {contacts.toLocaleString("en-US")}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-500" aria-hidden="true">
                <span>100</span>
                <span>10,000</span>
              </div>
            </div>

            {/* QR accounts */}
            <div className="py-8">
              <h3 className="text-sm font-semibold text-slate-900">How many WhatsApp QR accounts?</h3>
              <p className="mt-1 text-xs text-slate-500">Extra numbers linked by QR for sending and warming. Cloud API numbers are unlimited.</p>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={qrAccounts}
                  onChange={(e) => setQrAccounts(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-green-100 accent-green-600"
                  aria-label="Number of WhatsApp QR accounts"
                  aria-valuemin={0}
                  aria-valuemax={20}
                  aria-valuenow={qrAccounts}
                />
                <span className="w-16 shrink-0 text-right font-mono-data text-lg font-bold text-green-700">
                  {qrAccounts === 0 ? "None" : qrAccounts}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-slate-500" aria-hidden="true">
                <span>None</span>
                <span>20</span>
              </div>
            </div>

            {/* Add-ons (free) */}
            <div className="pt-8">
              <h3 className="text-sm font-semibold text-slate-900">Add-ons (free)</h3>
              <div className="mt-4 space-y-3">
                {ADDONS.map((a) => (
                  <button
                    key={a}
                    aria-pressed={!!addons[a]}
                    onClick={() => toggle(a)}
                    className="flex w-full items-center justify-between gap-3 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
                          addons[a] ? "border-green-600 bg-green-600 text-white" : "border-slate-300"
                        )}
                      >
                        {addons[a] && <Check size={12} weight="bold" />}
                      </span>
                      <span className="text-sm text-slate-700">{a}</span>
                    </span>
                    <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[10px] font-semibold text-green-700">Free</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: result cards */}
          <div className="min-h-[717px] border border-green-200/60 bg-gradient-to-b from-white to-green-50/40 p-8 lg:p-12">
            <h3 className="text-sm font-semibold text-slate-900">Your recommendation</h3>
            <p className="mt-2 text-xs text-slate-500">
              {plan
                ? `For ${contacts.toLocaleString("en-US")} contacts${qrAccounts > 0 ? ` and ${qrAccounts} QR account${qrAccounts === 1 ? "" : "s"}` : ""}.`
                : `For ${contacts.toLocaleString("en-US")} contacts${qrAccounts > 0 ? ` and ${qrAccounts} QR accounts` : ""} - beyond self-serve limits.`}
            </p>

            <div className="mt-6 space-y-3" aria-live="polite">
              <ResultCard
                title="Recommended plan"
                subtitle={plan ? plan.tagline : CUSTOM_PLAN.tagline}
                price={plan ? formatUsd(plan.price) : "Custom"}
                period={plan ? plan.period : CUSTOM_PLAN.period}
              />
              <ResultCard
                title="QR accounts"
                subtitle={plan && plan.qrAccounts > 0 ? "Included with this plan" : plan ? "Add QR accounts with Platinum or Pro" : "Tailored to your volume"}
                price={plan && plan.qrAccounts > 0 ? `${plan.qrAccounts}` : plan ? "0" : "Custom"}
                period={plan && plan.qrAccounts > 0 ? "QR accounts" : ""}
              />
              <ResultCard
                title="Total"
                subtitle={planId === "custom" ? "Talk to sales for volume pricing" : planId === "trial" ? "One-time trial, no card required" : "Billed per 30 days"}
                price={plan ? formatUsd(plan.price) : "Custom"}
                period={plan ? plan.period : CUSTOM_PLAN.period}
                highlight
              />
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-slate-500">
              Every plan includes the chatbot, Cloud API access, chat tags, and notes.
              All add-ons above are free on any plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultCard({ title, subtitle, price, period, highlight = false }: { title: string; subtitle: string; price: string; period: string; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        highlight
          ? "bg-gradient-to-r from-green-800 to-green-700 text-white shadow-[0_20px_50px_-20px_rgba(21,128,61,0.55)]"
          : "border border-green-100 bg-white text-slate-900 shadow-sm"
      )}
    >
      <p className={cn("text-xs", highlight ? "text-white/80" : "text-green-700")}>{title}</p>
      <p className="mt-3 text-4xl font-bold tracking-tight">
        {price}
        {period && <span className={cn("ml-1 text-sm font-medium", highlight ? "text-white/70" : "text-slate-500")}>{period}</span>}
      </p>
      <p className={cn("mt-1 text-xs", highlight ? "text-white/90" : "text-slate-500")}>{subtitle}</p>
    </div>
  );
}
