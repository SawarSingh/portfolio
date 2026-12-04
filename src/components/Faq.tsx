import { profile } from "@/data/profile";

const questions = [
  {
    q: "What kind of projects do you take on?",
    a: "Web apps, business websites with booking or ordering, dashboards, mobile apps built on the web, and browser extensions. If it runs in a browser or on a phone, I can probably help.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely and keep to clear written updates, so time zones don't get in the way.",
  },
  {
    q: "What are concept builds?",
    a: "Complete products I build for fictional businesses, using requirements real owners have described publicly. They show how I'd solve a real problem; they aren't client work.",
  },
  {
    q: "Will I own the code?",
    a: "Yes. You get the full source code, the deployment set up on your accounts, and notes on how to run it.",
  },
  {
    q: "How do we start?",
    a: `Send a few lines about what you need and when. I'll reply with questions or a short plan. Email: ${profile.email}.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-border/60 bg-card/30 scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            FAQs
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Good questions, clear answers.
          </h2>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {questions.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium">
                {item.q}
                <span className="text-lg text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
