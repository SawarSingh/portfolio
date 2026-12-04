const services = [
  {
    title: "Booking & business websites",
    body: "Fast sites for local businesses with online booking, reminders and a simple admin, so owners can run the day without plugins breaking.",
  },
  {
    title: "Web apps & dashboards",
    body: "Products with accounts, live data and charts that stay quick and clear, from the first screen to the database behind it.",
  },
  {
    title: "Mobile apps & widgets",
    body: "Your web product on the iPhone home screen, with native widgets and sign-in that just works across devices.",
  },
  {
    title: "Browser extensions",
    body: "Chrome extensions that connect to your product, send timely notifications and share the user's session safely.",
  },
];

const steps = [
  { title: "Understand", body: "A short call to pin down who it's for, what it must do, and what done looks like." },
  { title: "Build in the open", body: "A working link early, so you see progress every few days instead of a big reveal." },
  { title: "Launch & hand over", body: "Deployed on your domain, with the code, docs and access handed over to you." },
];

export function Services() {
  return (
    <section id="services" className="border-y border-border/60 bg-card/30 scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Services</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">What I can build for you.</h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <span className="text-xs font-semibold text-accent">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-xl font-semibold tracking-tight">How a project runs</h3>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="relative border-t border-border pt-5">
              <span className="absolute -top-px left-0 h-px w-12 bg-accent" aria-hidden="true" />
              <p className="text-sm font-semibold">
                <span className="mr-2 text-accent">{index + 1}.</span>
                {step.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
