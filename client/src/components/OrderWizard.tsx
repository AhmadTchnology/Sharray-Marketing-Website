import { Fragment, useEffect, useState, type FormEvent } from "react";
import { DEVICES, EXTRAS, SHOP_TYPES, type Order, type Plan } from "../../../shared/order";
import { useSite } from "../site";
import { ICONS, PAY_GROUPS, PLANS } from "./wizardData";

const STEPS = ["Your shop", "Plan", "Devices", "Review", "Payment"];
const EMPTY: Order = { name: "", shop: "", whatsapp: "", type: "Grocery", plan: "Pro", device: "Android terminal", extra: [], pay: "" };

const Icon = ({ name }: { name: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={name} /></svg>;

function Logo({ slug, icon }: { slug: string; icon: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <i>
      <Icon name={icon} />
      {!missing && <img src={`images/pay/${slug}.png`} alt="" onError={() => setMissing(true)} />}
    </i>
  );
}

export function OrderWizard() {
  const { t, orderRequest } = useSite();
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<Order>(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const set = (change: Partial<Order>) => setOrder((o) => ({ ...o, ...change }));
  const { plan } = order;

  useEffect(() => {
    if (!orderRequest.n) return;
    if (orderRequest.plan) set({ plan: orderRequest.plan as Plan });
    setStep(0); setDone(false); setError("");
  }, [orderRequest]);

  const go = (next: number) => { setStep(next); setError(""); };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0) {
      const inputs = [...event.currentTarget.querySelectorAll<HTMLInputElement>("fieldset:first-of-type input")];
      const empty = inputs.find((i) => !i.value.trim());
      if (empty) { empty.setCustomValidity(""); set({ [empty.name]: "" }); empty.reportValidity(); return; }
      if (!/^\+?[\d ()-]{7,20}$/.test(order.whatsapp.trim())) {
        inputs[2].setCustomValidity(t("Enter a valid phone number."));
        inputs[2].reportValidity();
        return;
      }
    }
    if (step < (plan === "Custom" ? 3 : 4)) {
      go(step === 1 && plan === "Basic" ? 3 : step + 1);
      document.getElementById("demo")?.scrollIntoView();
      return;
    }
    if (plan !== "Custom" && !order.pay) { setError("Choose a payment method."); return; }
    setSending(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order),
      });
      if (!response.ok) throw new Error();
      setDone(true); setOrder(EMPTY); setStep(0);
    } catch {
      setError("Your order could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const summary: [string, string[]][] = [
    ["Your name", [order.name]], ["Shop name", [order.shop]], ["WhatsApp number", [order.whatsapp]],
    ["Shop type", [order.type]], ["Plan", [plan]],
    ...(plan === "Basic" ? [] : ([["Devices", [order.device]], ["Add-ons", order.extra.length ? order.extra : ["None"]]] as [string, string[]][])),
  ];
  const field = (label: string, name: "name" | "shop" | "whatsapp", type: string, autoComplete: string, placeholder: string) => (
    <label className="fl">
      {t(label)}
      <input name={name} type={type} autoComplete={autoComplete} placeholder={t(placeholder)} required maxLength={120}
        value={order[name]} onChange={(e) => { e.target.setCustomValidity(""); set({ [name]: e.target.value }); }} />
    </label>
  );

  return (
    <section className="demo" id="demo">
      <h2>{t("Order Now")}</h2>
      <ol id="prog" hidden={done}>
        {STEPS.map((label, i) => (
          <li key={label} className={i < step ? "done" : i === step ? "on" : ""} aria-current={i === step ? "step" : undefined}
            hidden={(i === 2 && plan === "Basic") || (i === 4 && plan === "Custom")}>
            <span>{t(label)}</span>
          </li>
        ))}
      </ol>
      <form id="f" noValidate hidden={done} onSubmit={submit}>
        <fieldset hidden={step !== 0}>
          <legend>{t("Tell us about your shop")}</legend>
          <div className="row2">
            {field("Your name", "name", "text", "name", "e.g. Ahmed Ali")}
            {field("Shop name", "shop", "text", "organization", "e.g. Al-Nour Grocery")}
          </div>
          {field("WhatsApp number", "whatsapp", "tel", "tel", "e.g. 0750 123 4567")}
          <label className="fl">
            {t("Shop type")}
            <select name="type" value={order.type} onChange={(e) => set({ type: e.target.value })}>
              {SHOP_TYPES.map((v) => <option key={v} value={v}>{t(v)}</option>)}
            </select>
          </label>
        </fieldset>

        <fieldset className="pf" hidden={step !== 1}>
          <legend>{t("Choose a plan")}</legend>
          <div className="pcs">
            {PLANS.map(([name, price, features]) => (
              <label className="pc" key={name}>
                <input type="radio" name="plan" value={name} checked={plan === name} onChange={() => set({ plan: name as Plan })} />
                <strong>{t(name)}</strong>
                <span className="big">{t(price)}</span>
                <ul className="tick">{features.map((f) => <li key={f}>{t(f)}</li>)}</ul>
                <span className="pick"><span className="no">{t("Choose")}</span><span className="yes">{t("Selected")}</span></span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset hidden={step !== 2}>
          <legend>{t("Choose your devices")}</legend>
          <div className="opts">
            {DEVICES.map((v) => (
              <label className="opt" key={v}>
                <input type="radio" name="device" value={v} checked={order.device === v} onChange={() => set({ device: v })} />
                <i><Icon name={ICONS[v]} /></i><span>{t(v)}</span>
              </label>
            ))}
          </div>
          <p>{t("Add-ons")}</p>
          <div className="opts">
            {EXTRAS.map((v) => (
              <label className="opt" key={v}>
                <input type="checkbox" name="extra" value={v} checked={order.extra.includes(v)}
                  onChange={(e) => set({ extra: EXTRAS.filter((x) => (x === v ? e.target.checked : order.extra.includes(x))) })} />
                <i><Icon name={ICONS[v]} /></i><span>{t(v)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset hidden={step !== 3}>
          <legend>{t("Review your order")}</legend>
          <dl id="sum">
            {summary.map(([label, values]) => values.map((value, i) => (
              <Fragment key={label + value}><dt>{i ? "" : t(label)}</dt><dd>{t(value)}</dd></Fragment>
            )))}
          </dl>
          {plan === "Custom" && error && <p role="alert">{t(error)}</p>}
        </fieldset>

        <fieldset hidden={step !== 4}>
          <legend>{t("How would you like to pay?")}</legend>
          {PAY_GROUPS.map(([heading, methods]) => (
            <Fragment key={heading}>
              <p className="gh">{t(heading)}</p>
              <div className="pms">
                {methods.map(([name, icon, slug, soon]) => (
                  <label className="pm" key={name}>
                    <input type="radio" name="pay" value={name} disabled={!!soon} checked={order.pay === name} onChange={() => set({ pay: name })} />
                    <Logo slug={slug} icon={icon} />
                    <span>{t(name)}</span>
                    {soon && <small>{t(soon)}</small>}
                  </label>
                ))}
              </div>
            </Fragment>
          ))}
          <p className="total"><span>{t("Plan price")}</span><b id="tot">{t(plan === "Basic" ? "300,000 IQD" : "500,000 IQD")}</b></p>
          <p id="err" role="alert">{t(error)}</p>
        </fieldset>

        <div className="nav2">
          <button type="button" className="tg" id="back" style={{ visibility: step ? "visible" : "hidden" }}
            onClick={() => go(step === 3 && plan === "Basic" ? 1 : step - 1)}>{t("Back")}</button>
          <button className="b" id="next" disabled={sending}>
            {t(step === 4 ? "Place order" : step === 3 && plan === "Custom" ? "Send request" : "Continue")}
          </button>
        </div>
      </form>
      <p id="ok" role="status">{done && t("Your order was saved. No payment was taken.")}</p>
    </section>
  );
}
