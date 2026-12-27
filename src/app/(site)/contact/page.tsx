import type { Metadata } from "next";
import { CallbackForm } from "@/components/callback-form";
import { PageHead } from "@/components/page";
import { formatPhone, site, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, message or ask for a call back at a time that suits you.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHead title="Talk to a counsellor" photo="counselling">
        <p>Choose how and when we contact you. We share your details with a college only to file an application you agreed to.</p>
      </PageHead>
      <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <CallbackForm />
        <section>
          <h2 className="text-xl">Or contact us now</h2>
          <ul className="mt-4 space-y-3 text-lg">
            {site.phones.map((p) => (
              <li key={p}>
                <a className="link" href={`tel:+91${p}`}>
                  {formatPhone(p)}
                </a>
              </li>
            ))}
            {site.whatsapp && (
              <li>
                <a className="link" href={whatsappLink("Hello, I need help with an admission.")}>
                  WhatsApp {formatPhone(site.whatsapp)}
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a className="link break-all" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            )}
          </ul>
          {site.address && <p className="mt-5">{site.address}</p>}
        </section>
      </div>
    </>
  );
}
