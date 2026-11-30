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
    text: "I upgrade, fix and build Asterisk systems for call centers and businesses. Tell me what you run today, and after a free 30-minute call you get a fixed quote before any work starts.",
    points: [
      "Upgrades to Asterisk 22 or 24 LTS, chan_sip to PJSIP, with a rollback plan",
      "Fixes for one-way audio, dropped registrations and failing trunks",
      "Call center builds: dialers, IVRs, live dashboards and CRM sync",
    ],
    service: { to: "/services/voip-asterisk#asterisk-upgrades", label: "See what is included" },
    whatsapp: "Hi Usama, I need help with our Asterisk system",
  },
];

export const offerForTags = (tags: string[] = []) =>
  POST_OFFERS.find((offer) => offer.tags.some((t) => tags.includes(t)));
