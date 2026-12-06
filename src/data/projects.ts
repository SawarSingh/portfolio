export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectScreenshot = {
  src: string;
  caption: string;
};

export type DemoVideo = {
  src: string;
  poster: string;
};

export type Project = {
  slug: string;
  title: string;
  /** One line shown on cards, under the title. */
  tagline: string;
  summary: string;
  /** Short category label, e.g. "Commute app" or "Booking site". */
  category: string;
  stack: string[];
  platforms: string[];
  /** Image for the home page collage; defaults to the demo poster. */
  cover?: string;
  /** Screen-recorded walkthroughs with captions. */
  demo?: {
    desktop: DemoVideo;
    phone?: DemoVideo;
    /** Shown above the player; defaults to describing a recorded walkthrough. */
    note?: string;
  };
  description: string[];
  features?: string[];
  highlights?: string[];
  screenshots?: ProjectScreenshot[];
  year: number;
  featured?: boolean;
  status?: "live" | "in-progress" | "archived";
  /** Set for self-initiated builds for a fictional client; explains where the brief came from. */
  concept?: string;
  image?: string;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "wayline",
    title: "Wayline",
    tagline: "Tells commuters anywhere in India when to leave, not just how long the drive is.",
    category: "Commute app",
    stack: ["Next.js", "TypeScript", "SQLite", "TomTom APIs", "Capacitor", "WidgetKit", "Chrome extension"],
    platforms: ["Web", "iPhone", "iOS widget", "Chrome"],
    demo: {
      desktop: { src: "/projects/demos/wayline-demo-desktop.mp4", poster: "/projects/demos/wayline-demo-desktop.jpg" },
      phone: { src: "/projects/demos/wayline-demo-phone.mp4", poster: "/projects/demos/wayline-demo-phone.jpg" },
    },
    summary:
      "Every arrival, precisely timed. Wayline is a commute companion for routes anywhere in India: it solves backwards from your arrival target to a leave-by time, using live traffic snapshots and historical durations learned by clock time. It ships as a responsive web board, an iPhone app, a home-screen widget, and a Chrome reminder extension.",
    description: [
      "Wayline started as a web dashboard and grew into a multi-client product. The web app manages named routes, records live traffic snapshots, and predicts leave-by times from historical duration at the departure clock time. I added email/password auth with httpOnly session cookies plus Google and Apple OAuth, wrapped the web UI in an iPhone shell, built a home-screen widget that shares a read-only token through an App Group, and shipped a browser extension that bootstraps its own token from the web session to send leave-by reminders.",
    ],
    features: [
      "Multiple named routes, each with an arrival target and an optional via point to pin the intended corridor.",
      "Leave-by time solved backwards from your arrival target using recorded history: last 7 days, then same week last year, then the live ETA.",
      "Paired return trips that stay in sync as either side is edited.",
      "Route discovery with typeahead place search across India, ranked near your route, and up to three alternatives on dark map previews.",
      "History and insights: 7-day fastest/typical/slowest, on-time rate, today's 15-minute trend, a 24-hour best-time profile, and a same-week-last-year comparison.",
      "Live traffic snapshots refreshed by a background worker, so history builds even when the app is closed.",
      "iPhone app and home-screen widget showing the next route, live drive time, and leave-by, with zero-setup token sharing.",
      "Chrome extension that mirrors your web session and sends leave-by notifications at configurable lead times.",
    ],
    highlights: [
      "Built a full-stack commute intelligence web app with live traffic, route history, and departure-time prediction.",
      "Integrated live traffic and historical snapshots to solve leave-by time from a user's arrival target.",
      "Designed a Weather-inspired, full-screen UI with swipeable route pages and semantic timing colors.",
      "Implemented email/password sessions plus Google/Apple OAuth with provider-verified emails.",
      "Added an iPhone app and home-screen widget using App Groups for zero-setup token sharing.",
      "Built a browser extension that bootstraps its own read-only token from the web session and mirrors logout.",
      "Deployed the web app to Railway with a persistent volume, installed the iOS app/widget on a physical device with automatic token sharing, and packaged the browser extension for distribution.",
    ],
    screenshots: [
      {
        src: "/projects/wayline-overview.jpg",
        caption: "Live overview board: every saved route with its drive time and leave-by time.",
      },
      {
        src: "/projects/wayline-detail.jpg",
        caption: "Route detail: live ETA, leave-by, 7-day history, and on-time rate.",
      },
      {
        src: "/projects/wayline-settings.jpg",
        caption: "Route manager and read-only widget token access.",
      },
      {
        src: "/projects/wayline-mobile.jpg",
        caption: "The commute board at phone width.",
      },
    ],
    year: 2026,
    featured: true,
    status: "live",
    image: "/projects/wayline.svg",
    links: [
      {
        label: "Live app",
        url: "https://wayline.up.railway.app",
      },
      { label: "GitHub", url: "https://github.com/SawarSingh/wayline" },
    ],
  },
  {
    slug: "saymuse",
    title: "Saymuse",
    tagline: "Hold a key, say it, let go: private voice dictation into any app on Mac, Windows and Linux.",
    category: "Desktop app",
    cover: "/projects/saymuse-cover.jpg",
    demo: {
      desktop: { src: "/projects/demos/saymuse-demo-desktop.mp4", poster: "/projects/demos/saymuse-demo-desktop.jpg" },
      note: "An animated walkthrough built from Saymuse's real recording pill, its status labels and the app icon; the apps it types into are stand-ins. Unmute to hear the dictation.",
    },
    stack: ["Swift", "SwiftUI", "WhisperKit", "Core ML", "Rust", "Tauri", "whisper.cpp", "Ollama", "Claude API", "Gemini API"],
    platforms: ["macOS", "Windows", "Linux"],
    summary:
      "A multi-platform app for push-to-talk dictation on Mac, Windows and Linux. Hold a key, speak, release, and clean text is pasted into whatever field has focus: email, Slack, a browser, an editor. Speech is transcribed on the computer with Whisper, so audio never leaves the machine, and an optional cleanup pass removes filler words and self-corrections.",
    description: [
      "Saymuse is a native macOS app built in Swift. A global hotkey listener starts recording while the key is held, a floating pill shows a live waveform, and on release the audio is transcribed on-device with Whisper running on Core ML and the Neural Engine. The result is pasted into the focused field in any app.",
      "The Windows and Linux version is a separate Rust app built with Tauri, sharing the Mac app's behaviour, prompts and safety checks. It transcribes with whisper.cpp, listens for the key with a low-level keyboard hook on Windows and X11 and through /dev/input on Wayland, and lives in the system tray with the same recording pill. Its text pipeline is a standalone Rust library with unit tests, and GitHub Actions builds the Windows and Linux installers.",
      "Raw speech isn't writing, so the text goes through two cleanup stages. A built-in filter drops filler sounds and stutters instantly with no AI. An optional language model, either a local open-source model through Ollama or the Claude or Gemini API, then handles the harder cases: \"like\" and \"you know\", false starts, and corrections such as \"at 3, no wait, at 4\". It matches the tone of the app you're typing in, formal in email and casual in chat.",
      "It also adapts to you without retraining any model. A personal dictionary steers recognition toward your names and jargon, and Saymuse learns spellings from your corrections, suggests words you use often, adjusts each app's style to your edits, and shows the cleanup model examples of your own writing.",
    ],
    features: [
      "Runs on Mac, Windows and Linux: push-to-talk on fn or Right Ctrl (or another key), and double-tap for hands-free dictation.",
      "On-device Whisper transcription with a choice of speech model; works offline after the first download.",
      "Free, instant filler removal, plus optional AI cleanup with a local model, Claude or Gemini.",
      "Per-app style: formal in email and documents, casual in chat, detected from the app or website.",
      "Personal dictionary and voice snippets everywhere, plus learning from your corrections and edits on the Mac.",
      "Guided setup for each system's permissions (including Wayland's), a try-it tutorial, launch at login, and a local history of recent dictations.",
    ],
    highlights: [
      "Ran speech recognition fully on-device (Core ML on the Mac, whisper.cpp on Windows and Linux), so audio never leaves the computer.",
      "Ported the app to Windows and Linux in Rust and Tauri, with a ~12 MB installer, and worked around Wayland's limits on global hotkeys and synthetic typing.",
      "Designed a two-stage cleanup: a deterministic filter first, then a language model only where judgment is needed.",
      "Long dictations are cleaned in pieces, and a check rejects any output that drops details from what was said.",
      "Built a learning layer on top of fixed models, using spelling corrections, edit-based style and writing examples, all stored locally.",
    ],
    screenshots: [
      {
        src: "/projects/saymuse-settings.jpg",
        caption: "Settings: hold-to-dictate key, hands-free mode and permissions, with tabs for models, dictionary, snippets, style and cleanup.",
      },
    ],
    year: 2026,
    featured: true,
    image: "/projects/saymuse-cover.jpg",
    status: "live",
    links: [
      { label: "Live site", url: "https://saymuse.vercel.app" },
      { label: "Download for Mac", url: "https://github.com/SawarSingh/saymuse/releases/latest/download/Saymuse.dmg" },
      { label: "Download for Windows", url: "https://github.com/SawarSingh/saymuse-desktop/releases/latest/download/Saymuse-Windows-x64-setup.exe" },
      { label: "Download for Linux", url: "https://github.com/SawarSingh/saymuse-desktop/releases/latest/download/Saymuse-Linux-x86_64.AppImage" },
      { label: "GitHub (Mac)", url: "https://github.com/SawarSingh/saymuse" },
      { label: "GitHub (Windows & Linux)", url: "https://github.com/SawarSingh/saymuse-desktop" },
    ],
  },
  {
    slug: "fade-and-co",
    title: "Fade & Co.",
    tagline: "Online booking, reminders and a staff schedule for an independent barbershop.",
    category: "Booking site",
    cover: "/projects/fadeandco-home.jpg",
    stack: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS", "Docker", "Railway"],
    platforms: ["Web", "Mobile web"],
    demo: {
      desktop: { src: "/projects/demos/fadeandco-demo-desktop.mp4", poster: "/projects/demos/fadeandco-demo-desktop.jpg" },
      phone: { src: "/projects/demos/fadeandco-demo-phone.mp4", poster: "/projects/demos/fadeandco-demo-phone.jpg" },
    },
    summary:
      "A booking website for an independent barbershop. Clients see prices, pick a barber and book a real free time in under a minute, with confirmation and reminder emails. Staff get a simple schedule to run the day, block time off and edit prices.",
    concept:
      "Fade & Co. is a fictional shop. The brief comes from problems a real salon owner described publicly after their WordPress site let them down: slow pages on phones, double bookings, appointments that never confirmed, unclear prices, plugin updates breaking the layout, and weak local search.",
    description: [
      "Small shops need booking that just works, not a stack of plugins. I built Fade & Co. as a single Next.js app with no runtime dependencies beyond the framework: a fast public site, a four-step booking flow, private manage links for clients, and a password-protected admin for the shop.",
      "Double booking is ruled out by the database rather than by hoping two clicks don't collide. Every booking and every blocked break holds one row per 15-minute slot, keyed on barber, date and slot, so two holders of the same slot can never both be saved. Availability, lead time, opening hours and the booking window are checked again on the server, and the booking logic is covered by tests.",
    ],
    features: [
      "Four-step booking: service, barber or \"any barber\", date and time, details. Only genuinely free times are shown.",
      "Confirmation and day-before reminder emails, with a private link to view, cancel (up to 2 hours before) or add the appointment to a calendar.",
      "Staff schedule with expected takings, and one-click done, no-show or cancel for each appointment.",
      "Block off lunches, breaks and days off; edit service prices, lengths and availability without touching code.",
      "\"Any barber\" assigns the free barber with the fewest bookings that day.",
      "Local business structured data, sitemap and opening hours for local search.",
    ],
    highlights: [
      "Made double booking impossible at the database level with a per-slot primary key, covered by tests.",
      "Kept the public site fast on phones: no plugins, no client-side libraries beyond React.",
      "Built a real email trail (confirmation, reminder, cancellation) that works with Resend or logs to an outbox without a provider.",
      "Signed, httpOnly admin sessions; private, unguessable manage links for clients.",
    ],
    screenshots: [
      {
        src: "/projects/fadeandco-home.jpg",
        caption: "Home page: next opening, services and prices, barbers and hours.",
      },
      {
        src: "/projects/fadeandco-booking.jpg",
        caption: "Booking flow: only real free times are shown, with a live summary.",
      },
      {
        src: "/projects/fadeandco-confirmation.jpg",
        caption: "Confirmation page with add-to-calendar and online cancellation.",
      },
      {
        src: "/projects/fadeandco-admin.jpg",
        caption: "Staff schedule: the day's appointments and expected takings.",
      },
      {
        src: "/projects/fadeandco-mobile.jpg",
        caption: "The home page at phone width.",
      },
    ],
    year: 2026,
    image: "/projects/fadeandco.svg",
    status: "live",
    links: [
      { label: "Live demo", url: "https://web-production-943f6098.up.railway.app" },
      { label: "GitHub", url: "https://github.com/SawarSingh/fadeandco" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
