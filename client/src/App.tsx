import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AR } from "./ar";
import { SEO } from "./seo";
import { SiteContext, type Site } from "./site";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Features } from "./pages/Features";
import { Shops } from "./pages/Shops";
import { Hardware } from "./pages/Hardware";
import { Pricing } from "./pages/Pricing";
import { Help } from "./pages/Help";
import { Contact } from "./pages/Contact";

const PAGES = { home: Home, features: Features, shops: Shops, hardware: Hardware, pricing: Pricing, help: Help, contact: Contact };
const readRoute = () => {
  const key = location.hash.slice(2);
  return Object.hasOwn(PAGES, key) ? key : "home";
};
const save = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* storage blocked */ }
};

export function App() {
  const root = document.documentElement;
  const [lang, setLang] = useState<"en" | "ar">(root.lang === "ar" ? "ar" : "en");
  const [theme, setTheme] = useState(root.dataset.theme ?? "light");
  const [route, setRoute] = useState(readRoute);
  const [orderRequest, setOrderRequest] = useState<Site["orderRequest"]>({ n: 0 });
  const [picture, setPicture] = useState({ src: "", alt: "" });
  const dialog = useRef<HTMLDialogElement>(null);

  const t = (text: string) => {
    const key = text.trim();
    return lang === "ar" && Object.hasOwn(AR, key) ? text.replace(key, AR[key]) : text;
  };

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useLayoutEffect(() => { scrollTo({ top: 0 }); }, [route]);

  useLayoutEffect(() => {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.dataset.theme = theme;
    const [title, description] = SEO[lang][route] ?? SEO[lang].home;
    document.title = title;
    const meta = (selector: string, value: string) => document.querySelector(selector)?.setAttribute("content", value);
    meta('meta[name="description"]', description);
    meta('meta[property="og:title"]', title);
    meta('meta[property="og:description"]', description);
    meta('meta[name="twitter:title"]', title);
    meta('meta[name="twitter:description"]', description);
    meta('meta[property="og:locale"]', lang === "ar" ? "ar_IQ" : "en_US");
  }, [lang, theme, route, root]);

  const site: Site = {
    lang, theme, route, t, orderRequest,
    toggleLang: () => { const next = lang === "ar" ? "en" : "ar"; setLang(next); save("lang", next); },
    toggleTheme: () => { const next = theme === "dark" ? "light" : "dark"; setTheme(next); save("theme", next); },
    requestOrder: (plan) => setOrderRequest((r) => ({ n: r.n + 1, plan })),
    zoom: (image) => { setPicture({ src: image.src, alt: image.alt }); dialog.current?.showModal(); },
  };

  return (
    <SiteContext.Provider value={site}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const top = document.getElementById("top"); top?.scrollIntoView(); top?.focus(); }}>
        {t("Skip to content")}
      </a>
      <Header />
      <main id="top" tabIndex={-1}>
        {Object.entries(PAGES).map(([key, Page]) => (
          <div className="page" data-page={key} key={key} hidden={key !== route}><Page /></div>
        ))}
      </main>
      <Footer />
      <dialog id="zoom" aria-label="Screenshot" ref={dialog} onClick={() => dialog.current?.close()}>
        <img src={picture.src || undefined} alt={picture.alt} />
      </dialog>
    </SiteContext.Provider>
  );
}
