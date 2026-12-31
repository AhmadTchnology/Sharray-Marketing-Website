import { createContext, useContext } from "react";

export interface Site {
  lang: "en" | "ar";
  theme: string;
  route: string;
  t: (text: string) => string;
  toggleLang: () => void;
  toggleTheme: () => void;
  requestOrder: (plan?: string) => void;
  orderRequest: { n: number; plan?: string };
  zoom: (image: HTMLImageElement) => void;
}

export const SiteContext = createContext<Site>(null!);
export const useSite = () => useContext(SiteContext);
