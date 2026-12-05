import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { InlineVideo } from "@/components/DemoVideo";

export const statusLabels: Record<NonNullable<Project["status"]>, string> = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.demo?.desktop.poster ?? project.cover ?? project.screenshots?.[0]?.src ?? project.image;
  const live = project.links.find((l) => /live/i.test(l.label));
  const code = project.links.find((l) => /github/i.test(l.label));

  return (
    <article className="group grid gap-8 rounded-3xl border border-border bg-card/60 p-5 transition-colors hover:border-accent/40 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
      <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
        <Link href={`/projects/${project.slug}`} className="block overflow-hidden rounded-2xl border border-border bg-muted">
          {project.demo ? (
            <InlineVideo
              demo={project.demo.desktop}
              label={`${project.title} walkthrough`}
              className="block aspect-[16/10] w-full object-cover"
            />
          ) : cover ? (
            <Image src={cover} alt={`${project.title} preview`} width={1280} height={800} className="h-auto w-full" />
          ) : null}
        </Link>
        {project.demo?.phone ? (
          <div className="pointer-events-none absolute -right-3 -bottom-6 hidden w-[24%] rounded-[1.4rem] border border-border bg-[#0b0f12] p-1.5 shadow-2xl shadow-black/60 sm:block">
            <InlineVideo
              demo={project.demo.phone}
              label={`${project.title} on a phone`}
              className="block aspect-[390/844] w-full rounded-[1.1rem] object-cover"
            />
          </div>
        ) : null}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium uppercase tracking-[0.16em] text-accent">{project.category}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="text-muted-foreground">{project.year}</span>
          {project.concept ? (
            <span className="rounded-full border border-border px-2.5 py-0.5 text-muted-foreground">Concept build</span>
          ) : null}
          {project.status ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 px-2.5 py-0.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {statusLabels[project.status]}
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 text-3xl font-semibold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-lg leading-snug text-foreground/90">{project.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Platforms">
          {project.platforms.map((p) => (
            <li key={p} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            {project.demo ? "Case study & demo" : "Case study"}
          </Link>
          {live ? (
            <a
              href={live.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/60 hover:text-accent"
            >
              Try it live ↗
            </a>
          ) : null}
          {code ? (
            <a
              href={code.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              Code ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
