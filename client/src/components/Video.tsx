import { useEffect, useRef } from "react";
import { useSite } from "../site";

const url = (id: string, file: string) => `https://assets.mixkit.co/videos/${id}/${id}-${file}`;
const poster = (id: string, frame: number) => url(id, `thumb-720-${frame}.jpg`);
const sources = (id: string) =>
  ["720", "360"]
    .map((q) => `<source src="${url(id, `${q}.mp4`)}" type="video/mp4">`)
    .join("");

type Entry = {
  video: HTMLVideoElement;
  active: boolean;
  setActive: (on: boolean) => void;
};

// Shared coordinator: on phones only the most visible video decodes at a time,
// so several 720p autoplaying videos never compete for memory or hardware decoders.
const entries = new Set<Entry>();
let scheduled = false;

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    reconcile();
  });
}

function visibleRatio(video: HTMLVideoElement) {
  const r = video.getBoundingClientRect();
  if (r.bottom <= 0 || r.top >= innerHeight || !r.height) return 0;
  return (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height;
}

function reconcile() {
  const phone = matchMedia("(max-width: 700px)").matches;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hidden = document.hidden;

  if (calm || hidden) {
    entries.forEach((e) => e.setActive(false));
    return;
  }

  let winner: Entry | null = null;
  let best = -Infinity;
  for (const e of entries) {
    // Fresh geometry avoids stale IntersectionObserver ratios while scrolling.
    const ratio = visibleRatio(e.video);
    if (phone) {
      // Prefer the most visible clip; break ties by closeness to screen center.
      const r = e.video.getBoundingClientRect();
      const score = ratio - 0.2 * Math.abs(r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      if (ratio >= 0.1 && score > best) {
        best = score;
        winner = e;
      }
    } else {
      e.setActive(ratio >= 0.25);
    }
  }
  if (phone) entries.forEach((e) => e.setActive(e === winner));
}

export function Video({ id, hero }: { id: string; hero?: boolean }) {
  const { lang } = useSite();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    // Native lazy-loading of media (HTML 2026); JS coordinator below covers older browsers.
    video.setAttribute("loading", hero ? "eager" : "lazy");
    const entry: Entry = {
      video,
      active: false,
      setActive(on) {
        if (on === entry.active) return;
        entry.active = on;
        if (!on) {
          video.pause();
          // Release decoder and buffers; the full-res poster stays visible.
          if (video.querySelector("source")) {
            video.innerHTML = "";
            video.load();
          }
          return;
        }
        if (!video.querySelector("source")) {
          video.innerHTML = sources(id);
          video.load();
        }
        video.play().catch(() => {});
      },
    };
    entries.add(entry);

    const observer = new IntersectionObserver(
      () => schedule(),
      { rootMargin: "100px 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75] },
    );
    observer.observe(video);

    const phone = matchMedia("(max-width: 700px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    phone.addEventListener("change", schedule);
    calm.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    schedule();

    return () => {
      observer.disconnect();
      phone.removeEventListener("change", schedule);
      calm.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      entries.delete(entry);
      entry.setActive(false);
      schedule();
    };
  }, [id, hero]);

  const label = lang === "ar"
    ? "زبون يدفع عند الكاشير"
    : "A customer paying at a shop counter";
  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      poster={poster(id, id === "15914" ? 1 : 0)}
      aria-label={label}
    />
  );
}
