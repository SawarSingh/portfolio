export type Social = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  bio: string[];
  email: string;
  resumeUrl?: string;
  socials: Social[];
  skills: { group: string; items: string[] }[];
};

export const profile: Profile = {
  name: "Sawar Pratap Singh",
  shortName: "Sawar",
  role: "Full-stack developer",
  tagline:
    "I design and build complete web and mobile products, from the first sketch to a live deployment.",
  location: "Delhi, India · working with clients worldwide",
  availability: "Available for freelance projects",
  bio: [
    "I'm a software engineer in Delhi. I take products from an idea to something real people use: the interface, the backend, the data, and the deployment.",
    "I've shipped a commute app across the web, iPhone, a home-screen widget and a Chrome extension, booking software for small businesses, and a private voice dictation app for Mac, Windows and Linux. I like work where the design and the engineering both have to be right, and I care about things being fast, clear and dependable.",
    "I also co-founded Avora with Prerit Rajput, a small studio that builds websites, web apps and client portals for businesses. There I lead the apps, AI and integrations.",
  ],
  email: "sawar.pratapsingh2021@gmail.com",
  resumeUrl: "",
  socials: [
    { label: "GitHub", url: "https://github.com/SawarSingh" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/sawar-singh-04a08514b/",
    },
  ],
  skills: [
    { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { group: "Backend & data", items: ["Node.js", "REST APIs", "SQLite", "Postgres", "Auth & OAuth"] },
    { group: "Mobile, desktop & extensions", items: ["Swift & SwiftUI (macOS)", "Rust & Tauri (Windows, Linux)", "Capacitor", "iOS widgets (WidgetKit)", "Chrome extensions"] },
    { group: "Shipping", items: ["Docker", "Vercel", "Railway", "Automated tests"] },
  ],
};

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];
