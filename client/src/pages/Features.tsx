import { useSite } from "../site";

export function Features() {
  const { t, requestOrder } = useSite();
  return (
<>
<section className={"head"}>
<h1>
{t("Everything your shop needs, in one place")}
</h1>
<p>
{t("Sharray works in your browser. Sell, follow your stock and know who owes you.")}
</p>
<nav className={"chips"} aria-label={"Feature groups"}>
<button type={"button"} data-go={"g0"} onClick={() => document.getElementById("g0")?.scrollIntoView()}>
{t("Sell")}
</button>
<button type={"button"} data-go={"g1"} onClick={() => document.getElementById("g1")?.scrollIntoView()}>
{t("Products and stock")}
</button>
<button type={"button"} data-go={"g2"} onClick={() => document.getElementById("g2")?.scrollIntoView()}>
{t("Customers and debt")}
</button>
<button type={"button"} data-go={"g3"} onClick={() => document.getElementById("g3")?.scrollIntoView()}>
{t("Money")}
</button>
<button type={"button"} data-go={"g4"} onClick={() => document.getElementById("g4")?.scrollIntoView()}>
{t("Reports")}
</button>
<button type={"button"} data-go={"g5"} onClick={() => document.getElementById("g5")?.scrollIntoView()}>
{t("Team and setup")}
</button>
</nav>
</section>
<section className={"fg"} id={"g0"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 6h18v12H3zM3 10h18"} />
</svg>
<h2>
{t("Sell")}
</h2>
<p>
{t("At the counter, by phone or online.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Quick till")}
</h3>
<p>
{t("Tap a product, add a discount or delivery fee, finish the sale.")}
</p>
</li>
<li>
<h3>
{t("Delivery orders")}
</h3>
<p>
{t("Save the name, phone, map location and delivery time.")}
</p>
</li>
<li>
<h3>
{t("Today at a glance")}
</h3>
<p>
{t("See pending and completed orders, and print the day’s sheet.")}
</p>
</li>
<li>
<h3>
{t("Online store")}
</h3>
<p>
{t("Choose which products appear on your website.")}
</p>
</li>
</ul>
</section>
<section className={"fg alt"} id={"g1"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"} />
</svg>
<h2>
{t("Products and stock")}
</h2>
<p>
{t("Know what is on your shelf.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Product list")}
</h3>
<p>
{t("Photos, prices, units and collections in one place.")}
</p>
</li>
<li>
<h3>
{t("Barcodes")}
</h3>
<p>
{t("Find items by barcode and get warned about duplicates.")}
</p>
</li>
<li>
<h3>
{t("Low stock")}
</h3>
<p>
{t("See what is running out or already finished.")}
</p>
</li>
<li>
<h3>
{t("Expiry dates")}
</h3>
<p>
{t("Catch expiring items and follow every stock movement.")}
</p>
</li>
</ul>
</section>
<section className={"fg"} id={"g2"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-8 14-8 14 0M17 4a4 4 0 010 7M19 15c2 1 3 3 3 6"} />
</svg>
<h2>
{t("Customers and debt")}
</h2>
<p>
{t("Stop keeping debts in a notebook.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Customer book")}
</h3>
<p>
{t("Phone, address and order history for each customer.")}
</p>
</li>
<li>
<h3>
{t("Who owes you")}
</h3>
<p>
{t("See what each customer bought, paid and still owes.")}
</p>
</li>
<li>
<h3>
{t("Share the debt list")}
</h3>
<p>
{t("Print it or export it as a file.")}
</p>
</li>
</ul>
</section>
<section className={"fg alt"} id={"g3"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M3 7h18v13H3zM3 7l13-4v4M16 14h2"} />
</svg>
<h2>
{t("Money")}
</h2>
<p>
{t("See where your money goes.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Wallets")}
</h3>
<p>
{t("Keep track of each place you hold money.")}
</p>
</li>
<li>
<h3>
{t("Expenses")}
</h3>
<p>
{t("Record spending by category and export to Excel.")}
</p>
</li>
<li>
<h3>
{t("Payments received")}
</h3>
<p>
{t("Record cash and bank transfers.")}
</p>
</li>
</ul>
</section>
<section className={"fg"} id={"g4"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M5 20v-7M12 20V4M19 20v-11"} />
</svg>
<h2>
{t("Reports")}
</h2>
<p>
{t("Decide with numbers, not guesses.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Daily dashboard")}
</h3>
<p>
{t("Orders, sales and your most wanted products.")}
</p>
</li>
<li>
<h3>
{t("Sold products")}
</h3>
<p>
{t("Pick a date and see what sold and how many.")}
</p>
</li>
<li>
<h3>
{t("Business analytics")}
</h3>
<p>
{t("Profit and loss, cash, products and customers, compared over time.")}
</p>
</li>
</ul>
</section>
<section className={"fg alt"} id={"g5"}>
<div>
<svg className={"ic"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
<path d={"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"} />
</svg>
<h2>
{t("Team and setup")}
</h2>
<p>
{t("Set it up to match your shop.")}
</p>
</div>
<ul>
<li>
<h3>
{t("Staff accounts")}
</h3>
<p>
{t("Give cashiers, drivers and accountants their own roles.")}
</p>
</li>
<li>
<h3>
{t("Till devices")}
</h3>
<p>
{t("Connect with a one-time code and remove a lost device.")}
</p>
</li>
<li>
<h3>
{t("Your receipts")}
</h3>
<p>
{t("Set the header, footer and tax, with a live preview.")}
</p>
</li>
<li>
<h3>
{t("Arabic and English")}
</h3>
<p>
{t("Switch language, and use dark mode if you like.")}
</p>
</li>
</ul>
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
