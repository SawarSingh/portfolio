"use client";

import { useEffect, useRef, useState } from "react";
import type { DemoVideo as Demo, Project } from "@/data/projects";

/** Muted looping preview that only plays while on screen. */
export function InlineVideo({
  demo,
  label,
  className = "",
  controls = false,
}: {
  demo: Demo;
  label: string;
  className?: string;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce && !controls) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [controls]);

  return (
    <video
      ref={ref}
      className={className}
      src={demo.src}
      poster={demo.poster}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      aria-label={label}
    />
  );
}

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[min(300px,80vw)] rounded-[2.6rem] border border-border bg-[#0b0f12] p-2.5 shadow-2xl shadow-black/50">
      <div className="relative overflow-hidden rounded-[2.1rem] bg-black">
        <div className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}

/** Desktop / phone walkthrough player for a project page. */
export function DemoPlayer({ project }: { project: Project }) {
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const demo = project.demo;
  if (!demo) return null;
  const active = view === "phone" && demo.phone ? demo.phone : demo.desktop;

  return (
    <div>
      {demo.phone ? (
        <div className="inline-flex rounded-full border border-border bg-card p-1 text-sm" role="tablist" aria-label="Demo format">
          {(["desktop", "phone"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 font-medium capitalize transition-colors ${
                view === v ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {v === "desktop" ? "Desktop" : "Phone"}
            </button>
          ))}
        </div>
      ) : null}
      <div className="mt-6">
        {view === "phone" && demo.phone ? (
          <PhoneFrame>
            <InlineVideo
              key={active.src}
              demo={active}
              controls
              label={`${project.title} walkthrough on a phone`}
              className="block aspect-[390/844] w-full bg-black object-cover"
            />
          </PhoneFrame>
        ) : (
          <BrowserFrame>
            <InlineVideo
              key={active.src}
              demo={active}
              controls
              label={`${project.title} walkthrough on desktop`}
              className="block aspect-[16/10] w-full bg-black object-cover"
            />
          </BrowserFrame>
        )}
      </div>
    </div>
  );
}
