import Link from "next/link";
import { formatPhone, site, whatsappLink } from "@/config/site";
import { programs } from "@/data/programs";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-ink-soft">
            We guide students and help with applications. We are not a board, university or government office, and we do
            not issue certificates.
          </p>
          <ul className="mt-5 space-y-1.5">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:+91${phone}`} className="link">
                  {formatPhone(phone)}
                </a>
              </li>
            ))}
            {site.whatsapp && (
              <li>
                <a href={whatsappLink("Hello, I need help with an admission.")} className="link">
                  Message us on WhatsApp
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="link break-all">
                  {site.email}
                </a>
              </li>
            )}
          </ul>
          {site.address && <p className="mt-4 text-ink-soft">{site.address}</p>}
        </div>
        <nav aria-label="Courses">
          <h2 className="text-base">Courses</h2>
          <ul className="mt-3 space-y-1.5">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}`} className="hover:underline">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-base">Help and policies</h2>
          <ul className="mt-3 space-y-1.5">
            {[
              ["/track", "Check status"],
              ["/verify", "Verify a college"],
              ["/proof", "Our proof"],
              ["/contact", "Contact"],
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
              ["/refunds", "Fees and refunds"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap border-t border-rule py-5 text-sm text-ink-soft">
        <p>
          © {new Date().getFullYear()} {site.legalName || site.name}
          {site.registration && `. Registration ${site.registration}`}
        </p>
      </div>
    </footer>
  );
}
