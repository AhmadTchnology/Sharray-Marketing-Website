export const PLAN_PRICES = { Basic: 300_000, Pro: 500_000, Custom: null } as const;
export type Plan = keyof typeof PLAN_PRICES;
export const SHOP_TYPES = ["Grocery", "Clothing", "Flowers and gifts", "Electronics", "Cafe", "Pharmacy", "Sweets", "Other"];
export const DEVICES = ["Android terminal", "Windows terminal", "I already have a device"];
export const EXTRAS = ["Receipt printer", "Barcode scanner"];
export const PAY_METHODS = ["ZainCash", "FIB", "FastPay", "NassWallet", "AsiaHawala", "Qi Card", "Visa", "Mastercard", "Bank transfer", "Cash to our agent"];

export interface Order {
  name: string;
  shop: string;
  whatsapp: string;
  type: string;
  plan: Plan;
  device: string;
  extra: string[];
  pay: string;
}
