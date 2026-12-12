// Coded ZeeZee omnichannel inbox preview for the hero (a real component preview
// of the product, not a fake screenshot). Frosted-glass frame wrapping the
// actual inbox layout: mini sidebar, conversation list with channel badges,
// and a chat thread that ends on the automation moment (campaign flow replies,
// then the AI agent creates the order). Static, pointer-events-none.
import {
  PaperPlaneTilt,
  FlowArrow,
  Megaphone,
  Users,
  Robot,
  DotsThreeVertical,
  MagnifyingGlass,
  WhatsappLogo,
  InstagramLogo,
  TelegramLogo,
  CheckCircle,
} from "@phosphor-icons/react";

export function DashboardPreview() {
  return (
    <div className="liquid-glass w-full max-w-5xl overflow-hidden rounded-2xl p-2 sm:p-3 select-none pointer-events-none" aria-hidden="true">
      <div className="flex h-[240px] overflow-hidden rounded-xl bg-white md:h-[360px]">
        {/* Mini sidebar */}
        <aside className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-slate-200 bg-white py-4 sm:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white">
            <PaperPlaneTilt size={18} weight="fill" />
          </span>
          <NavIcon icon={PaperPlaneTilt} active />
          <NavIcon icon={FlowArrow} />
          <NavIcon icon={Megaphone} />
          <NavIcon icon={Users} />
          <NavIcon icon={Robot} />
        </aside>

        {/* Conversation list */}
        <div className="hidden w-48 shrink-0 border-r border-slate-200 bg-white md:block">
          <div className="flex items-center justify-between px-3 py-3">
            <span className="text-xs font-semibold text-slate-900">Inbox</span>
            <MagnifyingGlass size={13} className="text-slate-400" />
          </div>
          <div className="space-y-1 px-2">
            <ConvRow name="Ava Winters" preview="Is the flash sale still on?" time="09:02" icon={WhatsappLogo} active />
            <ConvRow name="Noah Kim" preview="Restock date for size L?" time="08:47" icon={InstagramLogo} />
            <ConvRow name="Lina Petrova" preview="Order #4807 shipping?" time="Yest" icon={TelegramLogo} />
          </div>
        </div>

        {/* Chat panel */}
        <div className="flex min-w-0 flex-1 flex-col bg-slate-50/50">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-slate-900">
                Ava Winters
                <WhatsappLogo size={12} weight="fill" className="shrink-0 text-green-600" />
              </p>
              <p className="text-[10px] font-medium text-green-700">Chatbot flow active</p>
            </div>
            <DotsThreeVertical size={16} className="text-slate-400" />
          </div>
          <div className="flex-1 space-y-2.5 p-4">
            <Bubble side="in">Is the flash sale still on?</Bubble>
            <Bubble side="out" tag="Campaign flow">
              Yes — 40% off ends tonight at 23:59. Want me to apply the code to your order?
            </Bubble>
            <Bubble side="in">Yes please. Can it arrive before Saturday?</Bubble>
            <Bubble side="out" tag="AI agent · order created">
              Done. Order #4812 ships Friday — the tracking link will arrive right here on WhatsApp.
            </Bubble>
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-2.5">
            <div className="flex-1 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] text-slate-600">Type a message...</div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-white">
              <PaperPlaneTilt size={13} weight="fill" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavIcon({ icon: Icon, active = false }: { icon: typeof PaperPlaneTilt; active?: boolean }) {
  return (
    <span
      className={
        "flex h-8 w-8 items-center justify-center rounded-lg " +
        (active ? "bg-slate-100 text-slate-900" : "text-slate-400")
      }
    >
      <Icon size={16} />
    </span>
  );
}

function ConvRow({ name, preview, time, icon: Icon, active = false }: { name: string; preview: string; time: string; icon: typeof PaperPlaneTilt; active?: boolean }) {
  return (
    <div className={"rounded-lg px-2.5 py-2 " + (active ? "bg-slate-100" : "")}>
      <div className="flex items-center justify-between gap-1">
        <p className="flex min-w-0 items-center gap-1 text-[11px] font-semibold text-slate-900">
          <Icon size={11} weight="fill" className="shrink-0 text-green-600" />
          <span className="truncate">{name}</span>
        </p>
        <p className="shrink-0 text-[9px] text-slate-600">{time}</p>
      </div>
      <p className="truncate text-[10px] text-slate-600">{preview}</p>
    </div>
  );
}

function Bubble({ side, tag, children }: { side: "in" | "out"; tag?: string; children: React.ReactNode }) {
  const isIn = side === "in";
  return (
    <div className={`flex ${isIn ? "justify-start" : "justify-end"}`}>
      <div className="max-w-[82%]">
        {tag && (
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[9px] font-medium text-green-700">
            <CheckCircle size={10} weight="fill" /> {tag}
          </span>
        )}
        <div
          className={
            "px-3 py-2 text-[11px] leading-relaxed " +
            (isIn
              ? "rounded-[1rem_1rem_1rem_0.25rem] bg-slate-100 text-slate-800"
              : "rounded-[1rem_1rem_0.25rem_1rem] bg-green-100 text-green-900")
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
