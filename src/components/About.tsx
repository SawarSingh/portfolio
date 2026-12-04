import { profile } from "@/data/profile";

const principles = [
  {
    title: "Real requirements first",
    body: "I start from what the people using it actually need, not a feature list, and build the smallest thing that solves it well.",
  },
  {
    title: "Fast on every screen",
    body: "Phones first, no unnecessary libraries, and pages that load quickly on a patchy connection.",
  },
  {
    title: "Ready for the real world",
    body: "Accounts, emails, tests and deployment are part of the build, not an afterthought.",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">About me</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            One person, the whole product.
          </h2>
          <p className="mt-6 text-sm text-muted-foreground">{profile.location}</p>
        </div>

        <div>
          <div className="space-y-4">
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {profile.skills.map((skill) => (
              <div key={skill.group}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">{skill.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {principles.map((point, index) => (
          <div key={point.title} className="rounded-2xl border border-border bg-card p-6">
            <span className="text-xs font-semibold text-accent">0{index + 1}</span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{point.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
