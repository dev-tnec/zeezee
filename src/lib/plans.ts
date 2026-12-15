// ZeeZee plan data + recommendation logic, shared by the pricing section and the
// plan finder so prices and limits exist in one place.
export type PlanId = "trial" | "platinum" | "pro" | "custom";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  price: number;
  wasPrice?: number;
  period: string;
  contacts: number;
  qrAccounts: number;
  popular?: boolean;
  features: string[];
  paddlePriceId: string;
};

export const PLANS: Plan[] = [
  {
    id: "trial",
    name: "Trial",
    tagline: "Try every core feature for 7 days",
    price: 0,
    period: "for 7 days",
    contacts: 100,
    qrAccounts: 0,
    features: [
      "Contact limit: 100",
      "Chat tags",
      "Notes",
      "Chatbot",
      "Cloud API",
    ],
    paddlePriceId: "pri_01m9wb0grmyc9387hvsen9y14e",
  },
  {
    id: "platinum",
    name: "Platinum",
    tagline: "For growing teams running their first campaigns",
    price: 499,
    wasPrice: 1000,
    period: "for 30 days",
    contacts: 10000,
    qrAccounts: 5,
    popular: true,
    features: [
      "Contact limit: 10,000",
      "Chat tags",
      "Notes",
      "Chatbot",
      "Cloud API",
      "QR add-on: 5 QR accounts",
      "QR API",
      "WhatsApp Warmer",
    ],
    paddlePriceId: "pri_01m9wargpw65516hp5hyvnektc",
  },
  {
    id: "pro",
    name: "Pro Plan",
    tagline: "For high-volume senders with multiple numbers",
    price: 999,
    wasPrice: 1499,
    period: "for 30 days",
    contacts: 10000,
    qrAccounts: 20,
    features: [
      "Contact limit: 10,000",
      "Chat tags",
      "Notes",
      "Chatbot",
      "Cloud API",
      "QR add-on: 20 QR accounts",
      "QR API",
      "WhatsApp Warmer",
    ],
    paddlePriceId: "pri_01m9wb0grk5ddy73ja5j30azsr",
  },
];

export const CUSTOM_PLAN = {
  name: "Volume plan",
  tagline: "More than 10,000 contacts or 20 QR accounts",
  period: "custom pricing",
};

// Smallest plan that covers the requested contacts and QR accounts.
// qrAccounts: 0 = no QR add-on needed. Above 10,000 contacts or 20 QR
// accounts nothing self-serve covers it, so it falls back to a volume plan.
export function recommendPlan(contacts: number, qrAccounts: number): PlanId {
  if (contacts > 10000 || qrAccounts > 20) return "custom";
  if (qrAccounts === 0 && contacts <= 100) return "trial";
  if (qrAccounts <= 5) return "platinum";
  return "pro";
}
