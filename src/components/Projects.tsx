import { projects } from "@/data/projects";
import { CompactProjectCard, ProjectCard } from "@/components/ProjectCard";

export function Projects() {
  if (projects.length === 0) return null;
  // Featured projects get the full showcase; the rest are listed more compactly underneath.
  const featured = projects.filter((p) => p.featured);
  const lead = featured.length > 0 ? featured : projects;
  const others = projects.filter((p) => !lead.includes(p));
  const hasConcept = others.some((p) => p.concept);

  return (
    <section id="work" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Selected work</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Things I&apos;ve built.</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Each project is a complete, working product with a live demo. Watch the walkthroughs below to see how they
            work on desktop and on a phone.
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-10">
        {lead.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      {others.length > 0 ? (
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Also built</h3>
            {hasConcept ? (
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">Concept builds</span> are complete products for fictional
                businesses, built from requirements real owners have described.
              </p>
            ) : null}
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {others.map((project) => (
              <CompactProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
