import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
import { Icon } from "./icon";

/** Call, message and apply: always one tap away. */
export function ContactBar() {
  const chat = site.whatsapp && whatsappLink("Hello, I need help with admission, training or placement.");
  return (
    <>
      <nav aria-label="Contact" className="no-print fixed inset-x-0 bottom-0 z-20 grid h-14 grid-cols-3 border-t border-rule bg-white text-xs font-semibold md:hidden">
        <a href={`tel:+91${site.phones[0]}`} className="flex items-center justify-center gap-1.5">
          <Icon name="phone" className="size-5 text-stamp" />
          Call
        </a>
        {chat && (
          <a href={chat} className="flex items-center justify-center gap-1.5 border-x border-rule">
            <Icon name="chat" className="size-5 text-done" />
            WhatsApp
          </a>
        )}
        <Link href="/apply" className="flex items-center justify-center gap-1.5 bg-stamp text-white">
          <Icon name="ticket" className="size-5" />
          Apply now
        </Link>
      </nav>
      {chat && (
        <a href={chat} aria-label="Message us on WhatsApp" title="Message us on WhatsApp" className="no-print fixed right-3 bottom-20 z-20 hidden size-13 place-items-center rounded-full bg-done text-white shadow-pop hover:brightness-90 md:grid">
          <Icon name="chat" className="size-6" />
        </a>
      )}
    </>
  );
}
