import { useSite } from "../site";

export function Pricing() {
  const { t, requestOrder } = useSite();
  return (
<>
<section className={"head"}>
<h1>
{t("Pricing")}
</h1>
<p>
{t("Pick the plan that fits your shop.")}
</p>
</section>
<section className={"plans"}>
<h2>
{t("Choose a plan")}
</h2>
<div className={"g"}>
<article className={"card"} data-plan={"Basic"}>
<h3>
{t("Basic")}
</h3>
<div className={"big"}>
{t("300,000 IQD")}
</div>
<ul className={"tick"}>
<li>
{t("Orders and delivery")}
</li>
<li>
{t("Products and stock")}
</li>
<li>
{t("Customers and debts")}
</li>
<li>
{t("Wallets, expenses and payments")}
</li>
<li>
{t("Reports and analytics")}
</li>
<li>
{t("Staff accounts")}
</li>
</ul>
<p>
<a className={"b"} href={"#/contact"} onClick={() => requestOrder("Basic")}>
{t("Choose Basic")}
</a>
</p>
</article>
<article className={"card"} data-plan={"Pro"}>
<h3>
{t("Pro")}
</h3>
<div className={"big"}>
{t("500,000 IQD")}
</div>
<ul className={"tick"}>
<li>
{t("Everything in Basic")}
</li>
<li>
{t("POS till for counter sales")}
</li>
<li>
{t("Connect till devices")}
</li>
<li>
{t("Receipt setup for your till")}
</li>
</ul>
<p>
<a className={"b"} href={"#/contact"} onClick={() => requestOrder("Pro")}>
{t("Choose Pro")}
</a>
</p>
</article>
<article className={"card"} data-plan={"Custom"}>
<h3>
{t("Custom")}
</h3>
<div className={"big"}>
{t("Let’s talk")}
</div>
<ul className={"tick"}>
<li>
{t("Built around what your shop needs")}
</li>
<li>
{t("Tell us what you need")}
</li>
<li>
{t("We agree the price with you")}
</li>
</ul>
<p>
<a className={"b"} href={"#/contact"} onClick={() => requestOrder("Custom")}>
{t("Contact us")}
</a>
</p>
</article>
</div>
<p className={"all"}>
<a className={"lk"} href={"#/features"}>
{t("See all features")}
</a>
</p>
</section>
<section className={"alt"}>
<h2>
{t("Questions")}
</h2>
<details>
<summary>
{t("Which languages are supported?")}
</summary>
<p>
{t("Arabic and English.")}
</p>
</details>
<details>
<summary>
{t("What do I use at the counter?")}
</summary>
<p>
{t("An Android or Windows terminal, paired with a one-time code.")}
</p>
</details>
<details>
<summary>
{t("Can staff have different access?")}
</summary>
<p>
{t("Yes, each person gets a role.")}
</p>
</details>
<details>
<summary>
{t("How do I start?")}
</summary>
<p>
{t("Request a demo and we will set a time.")}
</p>
</details>
</section>
<section className={"cta"}>
<h2>
{t("See Sharray with your own products")}
</h2>
<p>
<a className={"b t"} href={"#/contact"} onClick={() => requestOrder()}>
{t("Order Now")}
</a>
</p>
</section>
</>
  );
}
