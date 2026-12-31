import { useSite } from "../site";

export function Hardware() {
  const { t, requestOrder } = useSite();
  return (
<>
<section className={"head"}>
<h1>
{t("Hardware")}
</h1>
<p>
{t("What you need at the counter.")}
</p>
</section>
<section className={""}>
<h2>
{t("Equipment")}
</h2>
<div className={"g"}>
<article className={"card"}>
<h3>
{t("Android terminal")}
</h3>
<p>
{t("Paired from Settings with a one-time code.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Windows terminal")}
</h3>
<p>
{t("Paired the same way.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Printer and scanner")}
</h3>
<p>
{t("Ask us which models fit your shop.")}
</p>
</article>
</div>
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
