import { useSite } from "../site";
import { Video } from "../components/Video";
import { ShopTiles } from "../components/ShopTiles";

export function Home() {
  const { t, requestOrder, zoom } = useSite();
  return (
<>
<section className={"hero"}>
<div>
<h1>
{t("Know what your shop sold, owes and needs")}
</h1>
<p>
{t("Sharray keeps orders, sales, stock and customer debt together, in Arabic or English.")}
</p>
<p style={{"margin": "0"}}>
<a className={"b hero-cta"} id={"q"} href={"#/contact"} onClick={() => requestOrder()}>
{t("Order Now")}
</a>
</p>
</div>
<div className={"media"}>
<Video id="15914" tall="15914" hero />
</div>
</section>
<section className={"strip"} aria-label={"Shop types"}>
<div className={"strip-track"}>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M20.38 3.46 16 2 12 5.5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"} />
</svg>
<span className={"sl"}>
{t("Clothing")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"} />
<path d={"M3 6h18"} />
<path d={"M16 10a4 4 0 0 1-8 0"} />
</svg>
<span className={"sl"}>
{t("Grocery")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"} />
<path d={"M8.5 14a2.5 2.5 0 1 0-4.33-2.5A2.5 2.5 0 0 0 8.5 14Z"} />
<path d={"M15.5 14a2.5 2.5 0 1 0 4.33-2.5 2.5 2.5 0 0 0-4.33 2.5Z"} />
<path d={"M12 8v13"} />
<path d={"M12 13c-2-2-5-2.5-7-1.5"} />
<path d={"M12 13c2-2 5-2.5 7-1.5"} />
</svg>
<span className={"sl"}>
{t("Flowers and gifts")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M13 2 4.5 13H11l-1 9 9.5-12H13z"} />
</svg>
<span className={"sl"}>
{t("Electronics")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8h1a4 4 0 1 1 0 8h-1"} />
<path d={"M3 8h14v5a7 7 0 1 1-14 0V8Z"} />
<path d={"M6 2v2"} />
<path d={"M10 2v2"} />
<path d={"M14 2v2"} />
</svg>
<span className={"sl"}>
{t("Cafe")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M8 8v8"} />
<path d={"M12 12H4"} />
<path d={"M19 6.5 17.5 5a3.54 3.54 0 0 0-5 0l-.5.5-.5-.5a3.54 3.54 0 0 0-5 5L12 15.5 17.5 10a3.54 3.54 0 0 0 1.5-3.5Z"} />
</svg>
<span className={"sl"}>
{t("Pharmacy")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 2c-4 0-7 3.1-7 7 0 2.4 1.1 4.5 3 5.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3c1.9-1.2 3-3.3 3-5.7 0-3.9-3-7-7-7Z"} />
<path d={"M9 21h6"} />
<path d={"M10 17v4"} />
<path d={"M14 17v4"} />
<path d={"M9 9h.01"} />
<path d={"M15 9h.01"} />
<path d={"M12 12h.01"} />
</svg>
<span className={"sl"}>
{t("Sweets")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8c.7-1 1-2.2 1-3.5C18 2.6 16.4 1 14.5 1c-1 0-1.9.4-2.5 1-.6-.6-1.5-1-2.5-1C7.6 1 6 2.6 6 4.5 6 5.8 6.3 7 7 8l-4 9a2 2 0 0 0 1.8 3h14.4a2 2 0 0 0 1.8-3l-4-9Z"} />
<path d={"M7 8h10"} />
</svg>
<span className={"sl"}>
{t("Bakery")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14 20 4 10a3.5 3.5 0 1 1 5-5l10 10"} />
<path d={"M14 14l4.5-4.5a2.12 2.12 0 0 0-3-3L11 11"} />
<path d={"M16.5 5.5 18 4"} />
<path d={"M19 7l1.5-1.5"} />
</svg>
<span className={"sl"}>
{t("Butcher")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 3h6l1 7H8l1-7Z"} />
<path d={"M8 10h8v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8Z"} />
<path d={"M12 10v10"} />
</svg>
<span className={"sl"}>
{t("Cosmetics")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 2h6v4H9z"} />
<path d={"M8 6h8v4l2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-2V6Z"} />
<path d={"M12 12v4"} />
<path d={"M10 14h4"} />
</svg>
<span className={"sl"}>
{t("Perfumes")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 20h9"} />
<path d={"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"} />
</svg>
<span className={"sl"}>
{t("Stationery")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M5 3v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V3"} />
<path d={"M7 3v18"} />
<path d={"M19 3v7a2 2 0 0 1-2 2h-1"} />
<path d={"M16 3a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3v6"} />
</svg>
<span className={"sl"}>
{t("Restaurants")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M3 3h2l.4 2M7 13h10l3-8H5.4"} />
<path d={"M7 13 5.4 5"} />
<path d={"M7 13l-1.6-8"} />
<path d={"M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
<path d={"M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
</svg>
<span className={"sl"}>
{t("Supermarket")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 3h12l4 6-10 12L2 9l4-6Z"} />
<path d={"M2 9h20"} />
<path d={"M12 21 8 9l4-6 4 6-4 12Z"} />
</svg>
<span className={"sl"}>
{t("Jewelry")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 6a2 2 0 1 1 2 2"} />
<path d={"M8 21v-3a2 2 0 1 1 4 0v3"} />
<path d={"M5 10h2l1 3h8l1-3h2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8Z"} />
<path d={"M10 4a2 2 0 1 0-2 2"} />
</svg>
<span className={"sl"}>
{t("Toy shop")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M16 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M6 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M21 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M12 22c-2.5 0-5-1.8-5-4.5S9.2 12 12 12s5 2.8 5 5.5S14.5 22 12 22Z"} />
</svg>
<span className={"sl"}>
{t("Pet supplies")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} />
<path d={"M9 22V12h6v10"} />
</svg>
<span className={"sl"}>
{t("Home goods")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"} />
<path d={"M11 18h2"} />
</svg>
<span className={"sl"}>
{t("Mobile phones")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M16 16 21 21"} />
<path d={"M21 16l-5 5"} />
<path d={"M3 6h16l-2 12H5L3 6Z"} />
<path d={"M7 6l2-3"} />
<path d={"M17 6l-2-3"} />
<path d={"M9 10v4"} />
<path d={"M13 10v4"} />
</svg>
<span className={"sl"}>
{t("Takeaway")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"} />
<path d={"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"} />
</svg>
<span className={"sl"}>
{t("Bookshop")}
</span>
</span>
<span>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.4 6.4a2.12 2.12 0 0 1-3-3l6.4-6.4a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"} />
</svg>
<span className={"sl"}>
{t("Hardware store")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M20.38 3.46 16 2 12 5.5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"} />
</svg>
<span className={"sl"}>
{t("Clothing")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"} />
<path d={"M3 6h18"} />
<path d={"M16 10a4 4 0 0 1-8 0"} />
</svg>
<span className={"sl"}>
{t("Grocery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"} />
<path d={"M8.5 14a2.5 2.5 0 1 0-4.33-2.5A2.5 2.5 0 0 0 8.5 14Z"} />
<path d={"M15.5 14a2.5 2.5 0 1 0 4.33-2.5 2.5 2.5 0 0 0-4.33 2.5Z"} />
<path d={"M12 8v13"} />
<path d={"M12 13c-2-2-5-2.5-7-1.5"} />
<path d={"M12 13c2-2 5-2.5 7-1.5"} />
</svg>
<span className={"sl"}>
{t("Flowers and gifts")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M13 2 4.5 13H11l-1 9 9.5-12H13z"} />
</svg>
<span className={"sl"}>
{t("Electronics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8h1a4 4 0 1 1 0 8h-1"} />
<path d={"M3 8h14v5a7 7 0 1 1-14 0V8Z"} />
<path d={"M6 2v2"} />
<path d={"M10 2v2"} />
<path d={"M14 2v2"} />
</svg>
<span className={"sl"}>
{t("Cafe")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M8 8v8"} />
<path d={"M12 12H4"} />
<path d={"M19 6.5 17.5 5a3.54 3.54 0 0 0-5 0l-.5.5-.5-.5a3.54 3.54 0 0 0-5 5L12 15.5 17.5 10a3.54 3.54 0 0 0 1.5-3.5Z"} />
</svg>
<span className={"sl"}>
{t("Pharmacy")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 2c-4 0-7 3.1-7 7 0 2.4 1.1 4.5 3 5.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3c1.9-1.2 3-3.3 3-5.7 0-3.9-3-7-7-7Z"} />
<path d={"M9 21h6"} />
<path d={"M10 17v4"} />
<path d={"M14 17v4"} />
<path d={"M9 9h.01"} />
<path d={"M15 9h.01"} />
<path d={"M12 12h.01"} />
</svg>
<span className={"sl"}>
{t("Sweets")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8c.7-1 1-2.2 1-3.5C18 2.6 16.4 1 14.5 1c-1 0-1.9.4-2.5 1-.6-.6-1.5-1-2.5-1C7.6 1 6 2.6 6 4.5 6 5.8 6.3 7 7 8l-4 9a2 2 0 0 0 1.8 3h14.4a2 2 0 0 0 1.8-3l-4-9Z"} />
<path d={"M7 8h10"} />
</svg>
<span className={"sl"}>
{t("Bakery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14 20 4 10a3.5 3.5 0 1 1 5-5l10 10"} />
<path d={"M14 14l4.5-4.5a2.12 2.12 0 0 0-3-3L11 11"} />
<path d={"M16.5 5.5 18 4"} />
<path d={"M19 7l1.5-1.5"} />
</svg>
<span className={"sl"}>
{t("Butcher")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 3h6l1 7H8l1-7Z"} />
<path d={"M8 10h8v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8Z"} />
<path d={"M12 10v10"} />
</svg>
<span className={"sl"}>
{t("Cosmetics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 2h6v4H9z"} />
<path d={"M8 6h8v4l2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-2V6Z"} />
<path d={"M12 12v4"} />
<path d={"M10 14h4"} />
</svg>
<span className={"sl"}>
{t("Perfumes")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 20h9"} />
<path d={"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"} />
</svg>
<span className={"sl"}>
{t("Stationery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M5 3v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V3"} />
<path d={"M7 3v18"} />
<path d={"M19 3v7a2 2 0 0 1-2 2h-1"} />
<path d={"M16 3a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3v6"} />
</svg>
<span className={"sl"}>
{t("Restaurants")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M3 3h2l.4 2M7 13h10l3-8H5.4"} />
<path d={"M7 13 5.4 5"} />
<path d={"M7 13l-1.6-8"} />
<path d={"M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
<path d={"M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
</svg>
<span className={"sl"}>
{t("Supermarket")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 3h12l4 6-10 12L2 9l4-6Z"} />
<path d={"M2 9h20"} />
<path d={"M12 21 8 9l4-6 4 6-4 12Z"} />
</svg>
<span className={"sl"}>
{t("Jewelry")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 6a2 2 0 1 1 2 2"} />
<path d={"M8 21v-3a2 2 0 1 1 4 0v3"} />
<path d={"M5 10h2l1 3h8l1-3h2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8Z"} />
<path d={"M10 4a2 2 0 1 0-2 2"} />
</svg>
<span className={"sl"}>
{t("Toy shop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M16 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M6 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M21 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M12 22c-2.5 0-5-1.8-5-4.5S9.2 12 12 12s5 2.8 5 5.5S14.5 22 12 22Z"} />
</svg>
<span className={"sl"}>
{t("Pet supplies")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} />
<path d={"M9 22V12h6v10"} />
</svg>
<span className={"sl"}>
{t("Home goods")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"} />
<path d={"M11 18h2"} />
</svg>
<span className={"sl"}>
{t("Mobile phones")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M16 16 21 21"} />
<path d={"M21 16l-5 5"} />
<path d={"M3 6h16l-2 12H5L3 6Z"} />
<path d={"M7 6l2-3"} />
<path d={"M17 6l-2-3"} />
<path d={"M9 10v4"} />
<path d={"M13 10v4"} />
</svg>
<span className={"sl"}>
{t("Takeaway")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"} />
<path d={"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"} />
</svg>
<span className={"sl"}>
{t("Bookshop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.4 6.4a2.12 2.12 0 0 1-3-3l6.4-6.4a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"} />
</svg>
<span className={"sl"}>
{t("Hardware store")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M20.38 3.46 16 2 12 5.5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"} />
</svg>
<span className={"sl"}>
{t("Clothing")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"} />
<path d={"M3 6h18"} />
<path d={"M16 10a4 4 0 0 1-8 0"} />
</svg>
<span className={"sl"}>
{t("Grocery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"} />
<path d={"M8.5 14a2.5 2.5 0 1 0-4.33-2.5A2.5 2.5 0 0 0 8.5 14Z"} />
<path d={"M15.5 14a2.5 2.5 0 1 0 4.33-2.5 2.5 2.5 0 0 0-4.33 2.5Z"} />
<path d={"M12 8v13"} />
<path d={"M12 13c-2-2-5-2.5-7-1.5"} />
<path d={"M12 13c2-2 5-2.5 7-1.5"} />
</svg>
<span className={"sl"}>
{t("Flowers and gifts")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M13 2 4.5 13H11l-1 9 9.5-12H13z"} />
</svg>
<span className={"sl"}>
{t("Electronics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8h1a4 4 0 1 1 0 8h-1"} />
<path d={"M3 8h14v5a7 7 0 1 1-14 0V8Z"} />
<path d={"M6 2v2"} />
<path d={"M10 2v2"} />
<path d={"M14 2v2"} />
</svg>
<span className={"sl"}>
{t("Cafe")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M8 8v8"} />
<path d={"M12 12H4"} />
<path d={"M19 6.5 17.5 5a3.54 3.54 0 0 0-5 0l-.5.5-.5-.5a3.54 3.54 0 0 0-5 5L12 15.5 17.5 10a3.54 3.54 0 0 0 1.5-3.5Z"} />
</svg>
<span className={"sl"}>
{t("Pharmacy")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 2c-4 0-7 3.1-7 7 0 2.4 1.1 4.5 3 5.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3c1.9-1.2 3-3.3 3-5.7 0-3.9-3-7-7-7Z"} />
<path d={"M9 21h6"} />
<path d={"M10 17v4"} />
<path d={"M14 17v4"} />
<path d={"M9 9h.01"} />
<path d={"M15 9h.01"} />
<path d={"M12 12h.01"} />
</svg>
<span className={"sl"}>
{t("Sweets")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8c.7-1 1-2.2 1-3.5C18 2.6 16.4 1 14.5 1c-1 0-1.9.4-2.5 1-.6-.6-1.5-1-2.5-1C7.6 1 6 2.6 6 4.5 6 5.8 6.3 7 7 8l-4 9a2 2 0 0 0 1.8 3h14.4a2 2 0 0 0 1.8-3l-4-9Z"} />
<path d={"M7 8h10"} />
</svg>
<span className={"sl"}>
{t("Bakery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14 20 4 10a3.5 3.5 0 1 1 5-5l10 10"} />
<path d={"M14 14l4.5-4.5a2.12 2.12 0 0 0-3-3L11 11"} />
<path d={"M16.5 5.5 18 4"} />
<path d={"M19 7l1.5-1.5"} />
</svg>
<span className={"sl"}>
{t("Butcher")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 3h6l1 7H8l1-7Z"} />
<path d={"M8 10h8v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8Z"} />
<path d={"M12 10v10"} />
</svg>
<span className={"sl"}>
{t("Cosmetics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 2h6v4H9z"} />
<path d={"M8 6h8v4l2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-2V6Z"} />
<path d={"M12 12v4"} />
<path d={"M10 14h4"} />
</svg>
<span className={"sl"}>
{t("Perfumes")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 20h9"} />
<path d={"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"} />
</svg>
<span className={"sl"}>
{t("Stationery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M5 3v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V3"} />
<path d={"M7 3v18"} />
<path d={"M19 3v7a2 2 0 0 1-2 2h-1"} />
<path d={"M16 3a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3v6"} />
</svg>
<span className={"sl"}>
{t("Restaurants")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M3 3h2l.4 2M7 13h10l3-8H5.4"} />
<path d={"M7 13 5.4 5"} />
<path d={"M7 13l-1.6-8"} />
<path d={"M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
<path d={"M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
</svg>
<span className={"sl"}>
{t("Supermarket")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 3h12l4 6-10 12L2 9l4-6Z"} />
<path d={"M2 9h20"} />
<path d={"M12 21 8 9l4-6 4 6-4 12Z"} />
</svg>
<span className={"sl"}>
{t("Jewelry")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 6a2 2 0 1 1 2 2"} />
<path d={"M8 21v-3a2 2 0 1 1 4 0v3"} />
<path d={"M5 10h2l1 3h8l1-3h2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8Z"} />
<path d={"M10 4a2 2 0 1 0-2 2"} />
</svg>
<span className={"sl"}>
{t("Toy shop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M16 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M6 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M21 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M12 22c-2.5 0-5-1.8-5-4.5S9.2 12 12 12s5 2.8 5 5.5S14.5 22 12 22Z"} />
</svg>
<span className={"sl"}>
{t("Pet supplies")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} />
<path d={"M9 22V12h6v10"} />
</svg>
<span className={"sl"}>
{t("Home goods")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"} />
<path d={"M11 18h2"} />
</svg>
<span className={"sl"}>
{t("Mobile phones")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M16 16 21 21"} />
<path d={"M21 16l-5 5"} />
<path d={"M3 6h16l-2 12H5L3 6Z"} />
<path d={"M7 6l2-3"} />
<path d={"M17 6l-2-3"} />
<path d={"M9 10v4"} />
<path d={"M13 10v4"} />
</svg>
<span className={"sl"}>
{t("Takeaway")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"} />
<path d={"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"} />
</svg>
<span className={"sl"}>
{t("Bookshop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.4 6.4a2.12 2.12 0 0 1-3-3l6.4-6.4a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"} />
</svg>
<span className={"sl"}>
{t("Hardware store")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M20.38 3.46 16 2 12 5.5 8 2 3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"} />
</svg>
<span className={"sl"}>
{t("Clothing")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"} />
<path d={"M3 6h18"} />
<path d={"M16 10a4 4 0 0 1-8 0"} />
</svg>
<span className={"sl"}>
{t("Grocery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"} />
<path d={"M8.5 14a2.5 2.5 0 1 0-4.33-2.5A2.5 2.5 0 0 0 8.5 14Z"} />
<path d={"M15.5 14a2.5 2.5 0 1 0 4.33-2.5 2.5 2.5 0 0 0-4.33 2.5Z"} />
<path d={"M12 8v13"} />
<path d={"M12 13c-2-2-5-2.5-7-1.5"} />
<path d={"M12 13c2-2 5-2.5 7-1.5"} />
</svg>
<span className={"sl"}>
{t("Flowers and gifts")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M13 2 4.5 13H11l-1 9 9.5-12H13z"} />
</svg>
<span className={"sl"}>
{t("Electronics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8h1a4 4 0 1 1 0 8h-1"} />
<path d={"M3 8h14v5a7 7 0 1 1-14 0V8Z"} />
<path d={"M6 2v2"} />
<path d={"M10 2v2"} />
<path d={"M14 2v2"} />
</svg>
<span className={"sl"}>
{t("Cafe")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M8 8v8"} />
<path d={"M12 12H4"} />
<path d={"M19 6.5 17.5 5a3.54 3.54 0 0 0-5 0l-.5.5-.5-.5a3.54 3.54 0 0 0-5 5L12 15.5 17.5 10a3.54 3.54 0 0 0 1.5-3.5Z"} />
</svg>
<span className={"sl"}>
{t("Pharmacy")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 2c-4 0-7 3.1-7 7 0 2.4 1.1 4.5 3 5.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3c1.9-1.2 3-3.3 3-5.7 0-3.9-3-7-7-7Z"} />
<path d={"M9 21h6"} />
<path d={"M10 17v4"} />
<path d={"M14 17v4"} />
<path d={"M9 9h.01"} />
<path d={"M15 9h.01"} />
<path d={"M12 12h.01"} />
</svg>
<span className={"sl"}>
{t("Sweets")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M17 8c.7-1 1-2.2 1-3.5C18 2.6 16.4 1 14.5 1c-1 0-1.9.4-2.5 1-.6-.6-1.5-1-2.5-1C7.6 1 6 2.6 6 4.5 6 5.8 6.3 7 7 8l-4 9a2 2 0 0 0 1.8 3h14.4a2 2 0 0 0 1.8-3l-4-9Z"} />
<path d={"M7 8h10"} />
</svg>
<span className={"sl"}>
{t("Bakery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14 20 4 10a3.5 3.5 0 1 1 5-5l10 10"} />
<path d={"M14 14l4.5-4.5a2.12 2.12 0 0 0-3-3L11 11"} />
<path d={"M16.5 5.5 18 4"} />
<path d={"M19 7l1.5-1.5"} />
</svg>
<span className={"sl"}>
{t("Butcher")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 3h6l1 7H8l1-7Z"} />
<path d={"M8 10h8v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8Z"} />
<path d={"M12 10v10"} />
</svg>
<span className={"sl"}>
{t("Cosmetics")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M9 2h6v4H9z"} />
<path d={"M8 6h8v4l2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8l2-2V6Z"} />
<path d={"M12 12v4"} />
<path d={"M10 14h4"} />
</svg>
<span className={"sl"}>
{t("Perfumes")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M12 20h9"} />
<path d={"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"} />
</svg>
<span className={"sl"}>
{t("Stationery")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M5 3v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V3"} />
<path d={"M7 3v18"} />
<path d={"M19 3v7a2 2 0 0 1-2 2h-1"} />
<path d={"M16 3a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3v6"} />
</svg>
<span className={"sl"}>
{t("Restaurants")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M3 3h2l.4 2M7 13h10l3-8H5.4"} />
<path d={"M7 13 5.4 5"} />
<path d={"M7 13l-1.6-8"} />
<path d={"M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
<path d={"M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"} />
</svg>
<span className={"sl"}>
{t("Supermarket")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M6 3h12l4 6-10 12L2 9l4-6Z"} />
<path d={"M2 9h20"} />
<path d={"M12 21 8 9l4-6 4 6-4 12Z"} />
</svg>
<span className={"sl"}>
{t("Jewelry")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 6a2 2 0 1 1 2 2"} />
<path d={"M8 21v-3a2 2 0 1 1 4 0v3"} />
<path d={"M5 10h2l1 3h8l1-3h2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8Z"} />
<path d={"M10 4a2 2 0 1 0-2 2"} />
</svg>
<span className={"sl"}>
{t("Toy shop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M11 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M16 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M6 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M21 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"} />
<path d={"M12 22c-2.5 0-5-1.8-5-4.5S9.2 12 12 12s5 2.8 5 5.5S14.5 22 12 22Z"} />
</svg>
<span className={"sl"}>
{t("Pet supplies")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} />
<path d={"M9 22V12h6v10"} />
</svg>
<span className={"sl"}>
{t("Home goods")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"} />
<path d={"M11 18h2"} />
</svg>
<span className={"sl"}>
{t("Mobile phones")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M16 16 21 21"} />
<path d={"M21 16l-5 5"} />
<path d={"M3 6h16l-2 12H5L3 6Z"} />
<path d={"M7 6l2-3"} />
<path d={"M17 6l-2-3"} />
<path d={"M9 10v4"} />
<path d={"M13 10v4"} />
</svg>
<span className={"sl"}>
{t("Takeaway")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"} />
<path d={"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"} />
</svg>
<span className={"sl"}>
{t("Bookshop")}
</span>
</span>
<span aria-hidden={"true"}>
<svg className={"si"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}>
<path d={"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.4 6.4a2.12 2.12 0 0 1-3-3l6.4-6.4a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"} />
</svg>
<span className={"sl"}>
{t("Hardware store")}
</span>
</span>
</div>
</section>
<section>
<h2>
{t("What you can manage")}
</h2>
<div className={"g rows"}>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"} />
</svg>
<h3>
{t("Product catalogue")}
</h3>
<p>
{t("Collections, brands, barcodes and Excel export.")}
</p>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"} />
</svg>
<h3>
{t("Stock")}
</h3>
<p>
{t("Batches, expiry dates and movements.")}
</p>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"} />
</svg>
<h3>
{t("Orders")}
</h3>
<p>
{t("Phone and delivery orders by day and status.")}
</p>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 4h18v12H3zM8 20h8M12 16v4"} />
</svg>
<h3>
{t("Point of sale")}
</h3>
<p>
{t("Build a cart and complete the sale.")}
</p>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-8 14-8 14 0M17 4a4 4 0 010 7M19 15c2 1 3 3 3 6"} />
</svg>
<h3>
{t("Customers and debt")}
</h3>
<p>
{t("Balances, search and CSV export.")}
</p>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 7h18v13H3zM3 7l13-4v4M16 14h2"} />
</svg>
<h3>
{t("Wallets and expenses")}
</h3>
<p>
{t("Track balances and spending.")}
</p>
</article>
</div>
<p className={"all"}>
<a className={"b"} href={"#/features"}>
{t("See all features")}
</a>
</p>
</section>
<section className={"alt shops-sec"}>
<ShopTiles className="shops" />
</section>
<section>
<h2 className={"mid"}>
{t("One day, on one receipt")}
</h2>
<article className={"zz"}>
<button type={"button"} className={"art"} onClick={(e) => zoom(e.currentTarget.querySelector("img")!)}>
<img src={"images/screen-1.webp"} width={"810"} height={"506"} alt={"Product list"} />
</button>
<div>
<h3>
{t("Your products are ready")}
</h3>
<p>
{t("Photos, prices and collections in one place.")}
</p>
</div>
</article>
<article className={"zz"}>
<button type={"button"} className={"art"} onClick={(e) => zoom(e.currentTarget.querySelector("img")!)}>
<img src={"images/screen-2.webp"} width={"900"} height={"612"} alt={"New order form"} />
</button>
<div>
<h3>
{t("An order comes in")}
</h3>
<p>
{t("Save the name, phone, map location and delivery time.")}
</p>
</div>
</article>
<article className={"zz"}>
<button type={"button"} className={"art"} onClick={(e) => zoom(e.currentTarget.querySelector("img")!)}>
<img src={"images/screen-3.webp"} width={"958"} height={"738"} alt={"Point of sale cart"} />
</button>
<div>
<h3>
{t("A customer pays")}
</h3>
<p>
{t("Tap the products, add a discount if you like, and finish the sale.")}
</p>
</div>
</article>
<article className={"zz"}>
<button type={"button"} className={"art"} onClick={(e) => zoom(e.currentTarget.querySelector("img")!)}>
<img src={"images/screen-4.webp"} width={"900"} height={"562"} alt={"Stock levels"} />
</button>
<div>
<h3>
{t("Stock runs down")}
</h3>
<p>
{t("See what is low, finished or close to expiry.")}
</p>
</div>
</article>
<article className={"zz"}>
<button type={"button"} className={"art"} onClick={(e) => zoom(e.currentTarget.querySelector("img")!)}>
<img src={"images/screen-5.webp"} width={"898"} height={"532"} alt={"Dashboard with orders and monthly chart"} />
</button>
<div>
<h3>
{t("You close the shop")}
</h3>
<p>
{t("Check your orders, customers and how each month went.")}
</p>
</div>
</article>
</section>
<section className={"alt wh"}>
<h2>
{t("Wherever your shop is today")}
</h2>
<div className={"g"}>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M4 7h16v13H4zM4 7l2-4h12l2 4M10 11h4"} />
</svg>
<h3>
{t("Just opening")}
</h3>
<ul className={"tick"}>
<li>
{t("Add products with photos and prices")}
</li>
<li>
{t("Set a low-stock level")}
</li>
<li>
{t("Give your staff their own accounts")}
</li>
</ul>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 6h18v12H3zM3 10h18"} />
</svg>
<h3>
{t("Selling at the counter")}
</h3>
<ul className={"tick"}>
<li>
{t("Tap products to build a sale")}
</li>
<li>
{t("Set up your own receipt")}
</li>
<li>
{t("Follow what customers owe")}
</li>
</ul>
</article>
<article className={"card"}>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"} />
</svg>
<h3>
{t("Selling online too")}
</h3>
<ul className={"tick"}>
<li>
{t("Choose which products show")}
</li>
<li>
{t("Save delivery locations on a map")}
</li>
<li>
{t("Set your delivery price")}
</li>
</ul>
</article>
</div>
</section>
<section className={"hs"}>
<h2>
{t("How you start")}
</h2>
<ol>
<li>
<h3>
{t("Order Sharray")}
</h3>
<p>
{t("Tell us about your shop and choose a plan.")}
</p>
</li>
<li>
<h3>
{t("Set up your shop")}
</h3>
<p>
{t("Add your name, logo, products and staff.")}
</p>
</li>
<li>
<h3>
{t("Connect and sell")}
</h3>
<p>
{t("Pair your till with a one-time code and start.")}
</p>
</li>
</ol>
<p className={"all"}>
<a className={"b"} href={"#/contact"} onClick={() => requestOrder()}>
{t("Order Now")}
</a>
</p>
</section>
<section className={"plans alt"}>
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
<section className={"cta"}>
<h2>
{t("Not sure Sharray fits your shop?")}
</h2>
<p>
{t("Tell us what you sell and we will show you how it works.")}
</p>
<p>
<a className={"b"} href={"#/contact"} onClick={() => requestOrder()}>
{t("Talk to our team")}
</a>
</p>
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
{t("Can I print receipts at the counter?")}
</summary>
<p>
{t("Yes, pair a receipt printer with your Android or Windows terminal and print a receipt after each sale.")}
</p>
</details>
<details>
<summary>
{t("Can I track batches and expiry dates?")}
</summary>
<p>
{t("Yes, record each batch with its expiry date and see which items are running low.")}
</p>
</details>
<details>
<summary>
{t("Which shops is Sharray for?")}
</summary>
<p>
{t("Grocery, clothing, flowers and gifts, electronics, cafes, pharmacies, sweets, and more.")}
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
</section>
</>
  );
}
