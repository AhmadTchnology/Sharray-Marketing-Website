import { useSite } from "../site";
import { ShopTiles } from "../components/ShopTiles";

export function Shops() {
  const { t, requestOrder } = useSite();
  return (
<>
<section className={"head"}>
<h1>
{t("Shop types")}
</h1>
<p>
{t("Start with your products and add the tools you need.")}
</p>
</section>
<section id={"shops"} className={"shops-sec"}>
<ShopTiles className="shops" />
</section>
<section className={"alt"}>
<h2>
{t("More shops")}
</h2>
<div className={"g"}>
<article className={"card"}>
<h3>
{t("Electronics")}
</h3>
<p>
{t("Product codes and stock counts.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Cafe")}
</h3>
<p>
{t("Tap a product to add it.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Pharmacy")}
</h3>
<p>
{t("Batches and expiry dates.")}
</p>
</article>
<article className={"card"}>
<h3>
{t("Sweets")}
</h3>
<p>
{t("Phone and delivery orders.")}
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
