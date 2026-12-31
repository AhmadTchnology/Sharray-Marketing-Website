import { useSite } from "../site";

export function Help() {
  const { t, requestOrder } = useSite();
  return (
<>
<section className={"head"}>
<h1>
{t("Help centre")}
</h1>
<p>
{t("Short guides for setting up and running your shop.")}
</p>
</section>
<section className={""}>
<h2>
{t("Guides")}
</h2>
<div className={"g rows"}>
<article className={"card"}>
<h3>
{t("Add your products")}
</h3>
<p>
{t("Open Items, then add a name, price and image.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Receive stock")}
</h3>
<p>
{t("Open Stock and record quantity, batch and expiry.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Pair a terminal")}
</h3>
<p>
{t("Create a code in Settings and enter it on the device.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Add staff")}
</h3>
<p>
{t("Open Users and choose a role.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Record an expense")}
</h3>
<p>
{t("Open Expenses and pick a wallet.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Read your reports")}
</h3>
<p>
{t("Open Analytics and set the dates.")}
</p>
</article>
</div>
</section>
<section className={"faq"}>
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
