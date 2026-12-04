import Image from "next/image";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export function Hero() {
  const covers = projects
    .filter((p) => p.demo?.desktop.poster || p.screenshots?.[0])
    .slice(0, 3)
    .map((p) => ({ slug: p.slug, title: p.title, category: p.category, src: p.cover ?? p.demo?.desktop.poster ?? p.screenshots![0].src }));

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 pt-20 pb-24 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </p>

          <h1 className="mt-8 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Hi, I&apos;m {profile.shortName}.
            <br />
            <span className="gradient-text">I build products</span>
            <br />
            people use.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.role} based in {profile.location.split(" · ")[0]}. {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              Start a project
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>

        {covers.length > 0 ? (
          <div className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[420px]" aria-label="Recent projects">
            <div className="absolute -inset-8 rounded-[3rem] bg-accent/10 blur-3xl" aria-hidden="true" />
            {covers.map((cover, i) => (
              <a
                key={cover.slug}
                href={`/projects/${cover.slug}`}
                className={`group absolute overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/40 transition-transform duration-500 hover:z-30 hover:-translate-y-2 ${
                  i === 0
                    ? "top-0 left-0 z-20 w-[82%] -rotate-2"
                    : i === 1
                      ? "right-0 bottom-0 z-10 w-[78%] rotate-3"
                      : "top-1/3 left-1/4 z-0 w-[60%]"
                }`}
              >
                <Image
                  src={cover.src}
                  alt={`${cover.title} screenshot`}
                  width={1280}
                  height={800}
                  className="h-auto w-full"
                  priority={i === 0}
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1 text-xs font-medium backdrop-blur">
                  {cover.title} · {cover.category}
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
