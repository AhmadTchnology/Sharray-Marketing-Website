import { useEffect, useRef } from "react";
import { useSite } from "../site";

const url = (id: string, file: string) => `https://assets.mixkit.co/videos/${id}/${id}-${file}`;

export function Video({ id, tall, hero }: { id: string; tall?: string; hero?: boolean }) {
  const { lang } = useSite();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const phone = matchMedia("(max-width: 700px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting && !calm ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.25 },
    );
    const load = () => {
      const source = (phone.matches && tall) || id;
      video.muted = true;
      video.poster = url(source, `thumb-360-${source === "15914" ? 1 : 0}.jpg`);
      video.innerHTML = (phone.matches ? ["360", "720"] : ["720", "360"])
        .map((q) => `<source src="${url(source, `${q}.mp4`)}" type="video/mp4">`)
        .join("");
      video.preload = "none";
      if (calm) video.autoplay = false;
      video.load();
      observer.unobserve(video);
      observer.observe(video);
    };
    load();
    phone.addEventListener("change", load);
    return () => { phone.removeEventListener("change", load); observer.disconnect(); };
  }, [id, tall]);

  const label = lang === "ar" ? "زبون يدفع عند الكاشير" : "A customer paying at a shop counter";
  return <video ref={ref} muted loop playsInline autoPlay={hero} aria-label={hero ? label : undefined} />;
}
