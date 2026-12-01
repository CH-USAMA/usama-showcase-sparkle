/**
 * Service offers shown at the end of matching blog posts (src/components/PostOffer.tsx).
 * Most search traffic lands on technical posts read by people with a live system; the box
 * gives the ones who would rather hire someone a direct next step. A post gets the first
 * offer whose tags it shares. Add an entry here to cover another topic.
 */
export interface PostOffer {
  /** Analytics label. */
  id: string;
  /** Post tags that show this offer (exact match). */
  tags: string[];
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  /** The service page section to read first. */
  service: { to: string; label: string };
  /** Prefilled WhatsApp message. */
  whatsapp: string;
}

export const POST_OFFERS: PostOffer[] = [
  {
    id: "asterisk",
    tags: ["Asterisk", "VoIP"],
    eyebrow: "Asterisk & VoIP help",
    title: "Rather have this done for you?",
    text: "I upgrade, fix and build Asterisk systems for call centers and businesses. Upgrades of a single server start from $600 and fixes from $250. Tell me what you run today, and after a free 30-minute call you get a fixed quote before any work starts.",
    points: [
      "Upgrades to Asterisk 22 or 24 LTS, chan_sip to PJSIP, with a rollback plan",
      "Fixes for one-way audio, dropped registrations and failing trunks",
      "Call center builds: dialers, IVRs, live dashboards and CRM sync",
    ],
    service: { to: "/services/voip-asterisk#asterisk-upgrades", label: "See what is included" },
    whatsapp: "Hi Usama, I need help with our Asterisk system",
  },
  {
    id: "automation",
    tags: ["n8n", "AI Automation", "Make.com"],
    eyebrow: "Workflow automation",
    title: "Rather have this automated for you?",
    text: "I build n8n workflows and custom pipelines that take repetitive back-office work off your team, with retries, alerts and a log of every run. A single workflow starts from $500. Tell me which task eats your hours, and after a free 30-minute call you get a fixed quote before any work starts.",
    points: [
      "Lead follow-up and routing between forms, CRM, email and WhatsApp",
      "Invoices, reports and data syncs that run on their own, on schedule",
      "Self-hosted n8n on your own server, with backups and no vendor lock-in",
    ],
    service: { to: "/services/automation-n8n", label: "See the automation service" },
    whatsapp: "Hi Usama, I want to automate part of our work",
  },
  {
    id: "laravel-upgrade",
    tags: ["PHP 8.6", "PHP 8.5", "Laravel 13"],
    eyebrow: "Laravel & PHP upgrades",
    title: "Rather have your upgrade done for you?",
    text: "I upgrade production Laravel apps and their PHP version, one step at a time with the tests green at each step. PHP 8.2 stops getting security fixes on 31 December 2026. A one-version upgrade starts from $800, and after a free 30-minute call you get a fixed quote before any work starts.",
    points: [
      "Laravel 10, 11 or 12 to Laravel 13, one major version at a time",
      "PHP 8.2 or 8.3 to 8.4, 8.5 or 8.6, with blocking packages replaced or patched",
      "Tests added around sign-in, payments and key workflows first, if the app has few",
    ],
    service: { to: "/services/laravel-development#laravel-upgrades", label: "See what is included" },
    whatsapp: "Hi Usama, I need help upgrading our Laravel app",
  },
  {
    id: "laravel",
    tags: ["Laravel", "PHP"],
    eyebrow: "Laravel development",
    title: "Need a Laravel developer for this?",
    text: "I build and rescue Laravel applications that carry real traffic and real money. Scoped work starts from $1,500. Tell me what you are building or what is going wrong, and after a free 30-minute call you get a clear next step and a quote.",
    points: [
      "New SaaS backends: multi-tenant, billing, roles and APIs",
      "Slow or inherited Laravel apps made fast and maintainable",
      "Upgrades to Laravel 13 and current PHP versions",
    ],
    service: { to: "/services/laravel-development", label: "See the Laravel service" },
    whatsapp: "Hi Usama, I need help with a Laravel project",
  },
];

export const offerForTags = (tags: string[] = []) =>
  POST_OFFERS.find((offer) => offer.tags.some((t) => tags.includes(t)));
