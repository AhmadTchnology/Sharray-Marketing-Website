import { useSite } from "../site";
import { Video } from "./Video";

const TILES = [
  ["23249", "Clothing", "Collections and brands"],
  ["6102", "Grocery", "Barcodes and expiry dates"],
  ["4742", "Flowers and gifts", "Phone and delivery orders"],
];

export function ShopTiles({ className }: { className: string }) {
  const { t } = useSite();
  return (
    <div className={className}>
      {TILES.map(([id, title, text]) => (
        <figure key={id}>
          <Video id={id} />
          <figcaption><h3>{t(title)}</h3>{t(text)}</figcaption>
        </figure>
      ))}
    </div>
  );
}
