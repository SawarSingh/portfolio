import { projects } from "@/data/projects";

export function Stats() {
  const platforms = new Set(projects.flatMap((p) => p.platforms));
  const stats = [
    { value: String(projects.length).padStart(2, "0"), label: "products built end to end" },
    { value: String(platforms.size).padStart(2, "0"), label: "platforms shipped to" },
    { value: "Idea → live", label: "design, build and deploy" },
    { value: "Live", label: "demo for every project" },
  ];

  return (
    <section className="border-b border-border/60 bg-card/40">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
