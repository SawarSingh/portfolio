import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { DemoPlayer } from "@/components/DemoVideo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <article className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-24">
          <Link
            href="/#work"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to work
          </Link>

          <header className="mt-8">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium uppercase tracking-[0.16em] text-accent">{project.category}</span>
              <span className="mx-2">·</span>
              {project.year}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {project.summary}
            </p>
            {project.concept ? (
              <p className="mt-6 rounded-xl border border-border bg-muted/40 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Concept build. </span>
                {project.concept}
              </p>
            ) : null}
          </header>

          {project.demo ? (
            <section className="mt-12" aria-labelledby="demo-heading">
              <h2 id="demo-heading" className="text-sm font-medium">
                Watch how it works
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.demo.note ?? "A recorded walkthrough of the real app, with each step captioned."}
              </p>
              <div className="mt-5">
                <DemoPlayer project={project} />
              </div>
            </section>
          ) : project.image ? (
            <figure className="mt-10">
              <div className="relative aspect-[1200/630] overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                  priority
                />
              </div>
            </figure>
          ) : null}

          <dl className="mt-12 grid gap-6 border-y border-border py-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Platforms</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.platforms.map((p) => (
                  <span key={p} className="rounded-full bg-muted px-3 py-1 text-xs">
                    {p}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Built with</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {project.screenshots?.length ? (
            <section className="mt-12">
              <h2 className="text-sm font-medium">Screenshots</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-border bg-muted"
                  >
                    <div className="relative h-60 sm:h-72">
                      <Image
                        src={shot.src}
                        alt={shot.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 384px"
                        className="object-contain p-3"
                      />
                    </div>
                    <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12 space-y-10">
            {project.description.length > 0 ? (
              <section>
                <h2 className="text-sm font-medium">What I built</h2>
                <div className="mt-4 space-y-4">
                  {project.description.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ) : null}

            {project.features?.length ? (
              <section>
                <h2 className="text-sm font-medium">Features</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.highlights?.length ? (
              <section>
                <h2 className="text-sm font-medium">Highlights</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {project.links.length > 0 ? (
            <div className="mt-10 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
