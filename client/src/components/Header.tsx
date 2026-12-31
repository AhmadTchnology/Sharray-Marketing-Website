import { useEffect, useState } from "react";
import { useSite } from "../site";
import { Logo } from "./Logo";
import { LINKS } from "./links";

export function Header() {
  const { t, lang, theme, route, toggleLang, toggleTheme, requestOrder } = useSite();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  const switchLabel = lang === "ar" ? "Switch to English" : "التبديل إلى العربية";

  return (
    <header>
      <a href="#/home" aria-label="Sharray home"><Logo /></a>
      <nav className={open ? "open" : ""}>
        {LINKS.map(([href, label, className]) => (
          <a key={href} href={href} className={className || undefined}
            aria-current={href === `#/${route}` ? "page" : undefined}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
            {t(label)}
          </a>
        ))}
      </nav>
      <button className="tg icon lang-btn" id="lang" aria-label={switchLabel} title={switchLabel} onClick={toggleLang}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>
      </button>
      <button className="tg" id="theme" onClick={toggleTheme}>
        {theme === "dark" ? (lang === "ar" ? "فاتح" : "Light") : lang === "ar" ? "داكن" : "Dark"}
      </button>
      <button className="b" id="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{t("Menu")}</button>
      <a className="tg client" href="https://admin-dev.sharray.io/" target="_blank" rel="noopener">{t("Client login")}</a>
      <a className="b" id="nav-cta" href="#/contact" onClick={() => requestOrder()}>{t("Order Now")}</a>
    </header>
  );
}
