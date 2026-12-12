// CTA + FAQ combined section, same two-column layout as the CSQ landing:
// left = animated-gradient CTA card (ZeeZee-green blobs, CSS @property animation,
// GPU-friendly, reduced-motion safe), right = FAQ accordion with chevron toggle.
import { useState, useId } from "react";
import { CaretDown, CaretUp } from "@phosphor-icons/react";
import { SUPPORT_EMAIL } from "@/lib/brand";

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is ZeeZee and how does it work?",
    a: "ZeeZee is an all-in-one cloud platform for WhatsApp, Instagram, Telegram, and Messenger marketing. You connect your channels, build chatbot flows and campaigns in the dashboard, and your team answers every conversation from one shared inbox.",
  },
  {
    q: "Do I need a verified WhatsApp Business account?",
    a: "Not to start. You can link a regular WhatsApp number by scanning a QR code, or connect the official Meta Business API for approved templates, campaigns, and unlimited Cloud API numbers. Many teams begin with QR and move to the Cloud API as volume grows.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. The trial runs 7 days with 100 contacts and includes the chatbot and Cloud API access. No credit card required, and you can upgrade to Platinum or Pro whenever you are ready.",
  },
  {
    q: "Can I reach thousands of contacts with campaigns?",
    a: "Yes. Campaigns run through Meta-approved message templates on the Cloud API. Build the template, send it to your phonebook, and watch delivery and replies in the live campaign dashboard. QR-linked numbers can also run campaigns with the WhatsApp Warmer.",
  },
  {
    q: "How does the AI chatbot builder work?",
    a: "Drag nodes onto the canvas, connect steps, and launch: send messages, check conditions, make webhook requests, hand off to an AI agent, or route to a human. No code needed, and the AI assistant can draft flows from a plain-language prompt.",
  },
  {
    q: "Can multiple agents use the same WhatsApp number?",
    a: "Yes. The unified inbox lets several agents share one number. Assign conversations, add tags and notes, track tasks, and monitor response times without two people answering the same customer.",
  },
  {
    q: "Is my data secure?",
    a: "Conversations are encrypted in transit and at rest, sessions are end-to-end encrypted, and each workspace is isolated from the others. Access is scoped per agent, and you can revoke a teammate at any time.",
  },
];

export function FaqCta() {
  return (
    <section id="faq" className="bg-white py-20 text-neutral-900 md:py-24">
      <div className="mx-auto max-w-[1100px] w-full px-5">
        <div className="grid grid-cols-1 gap-[30px] items-stretch md:grid-cols-[1.6fr_1fr] md:gap-[60px]">
          {/* Left: animated gradient CTA card */}
          <div
            className="ZeeZee-animated-gradient flex flex-col justify-center items-center rounded-[24px] px-10 py-20 text-center text-white"
            style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)" }}
          >
            <h2 className="font-display font-extrabold leading-[1.1] mb-[15px]" style={{ fontSize: "3.5rem", letterSpacing: "-0.03em" }}>
              Ready to grow your business?
            </h2>
            <p className="text-[0.9rem] mb-[30px] font-normal text-white/95">
              Launch your first campaign in minutes. No credit card required for the 7-day trial.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#pricing"
                className="bg-neutral-900 text-white font-semibold cursor-pointer text-[0.95rem] transition-all duration-200 hover:-translate-y-0.5"
                style={{ padding: "14px 32px", borderRadius: "12px", boxShadow: "0 10px 20px rgba(0,0,0,0.3)" }}
              >
                Get started free
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Talk to ZeeZee sales")}`}
                className="text-white/95 font-semibold text-[0.95rem] underline-offset-4 hover:underline"
                style={{ padding: "14px 12px" }}
              >
                Talk to sales
              </a>
            </div>
          </div>

          {/* Right: FAQ accordion */}
          <div className="flex flex-col justify-center gap-3">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} q={f.q} a={f.a} active={i === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a, active: initialActive }: { q: string; a: string; active: boolean }) {
  const [active, setActive] = useState(initialActive);
  const panelId = useId();
  return (
    <div
      className="rounded-[10px] border bg-white px-5 py-[18px] transition-all duration-200"
      style={{
        borderColor: active ? "#eaeaea" : "#f0f0f0",
        boxShadow: active ? "0 4px 12px rgba(0,0,0,0.04)" : "0 2px 8px rgba(0,0,0,0.02)",
      }}
    >
      <button
        type="button"
        aria-expanded={active}
        aria-controls={panelId}
        onClick={() => setActive((v) => !v)}
        className="flex w-full items-center justify-between gap-3 text-left text-[0.9rem] font-normal text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/60 focus-visible:ring-offset-2"
      >
        <span>{q}</span>
        {active ? <CaretUp size={20} aria-hidden /> : <CaretDown size={20} aria-hidden />}
      </button>
      {active && (
        <p id={panelId} className="mt-3 text-[0.9rem] leading-[1.6] text-[#666]">
          {a}
        </p>
      )}
    </div>
  );
}
