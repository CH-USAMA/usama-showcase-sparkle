import { Check, MessageCircle } from "lucide-react";
import CTA from "@/components/system/CTA";
import type { PostOffer as Offer } from "@/data/postOffers";
import { WHATSAPP_URL } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

/**
 * A short service offer at the end of a post (see src/data/postOffers.ts). Static markup with
 * no entrance class, so it prerenders and needs no useEnter.
 */
const PostOffer = ({ offer, post }: { offer: Offer; post: string }) => {
  const track = (target: string) => () => trackEvent("post_offer_click", { offer: offer.id, target, post });
  const whatsapp = `${WHATSAPP_URL.split("?")[0]}?text=${encodeURIComponent(offer.whatsapp)}`;

  return (
    <aside aria-label={offer.eyebrow} className="mt-14 rounded-2xl border border-hairline/[0.12] bg-surface-1 p-6 sm:p-8">
      <p className="mono-tiny text-primary">{offer.eyebrow}</p>
      <p className="type-h3 mt-3 text-foreground">{offer.title}</p>
      <p className="type-body mt-3 text-muted-foreground">{offer.text}</p>
      <ul className="mt-5 space-y-2.5">
        {offer.points.map((point) => (
          <li key={point} className="flex gap-3 font-inter text-[15px] leading-relaxed text-muted-foreground">
            <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <CTA to="/book" arrow onClick={track("book")}>
          Book a free call
        </CTA>
        <CTA to={offer.service.to} tone="ghost" onClick={track("service")}>
          {offer.service.label}
        </CTA>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={track("whatsapp")}
          className="inline-flex items-center gap-2 px-2 font-inter text-sm font-medium text-muted-foreground underline-offset-4 transition-colors duration-standard hover:text-foreground hover:underline"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </aside>
  );
};

export default PostOffer;
