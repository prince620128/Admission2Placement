import Link from "next/link";
import { formatPhone, site, whatsappLink } from "@/config/site";
import { courses, coursesIn, type CategoryId } from "@/data/catalog/courses";
import { ugcSource } from "@/data/catalog/universities";
import { tools } from "@/data/nav";
import { Icon, type IconId } from "./icon";
import { InstallButton } from "./install";
import { Logo } from "./logo";
import { External } from "./page";

type Links = string[][];

const links = (...ids: CategoryId[]): Links => ids.flatMap((id) => coursesIn(id)).map((c) => [`/courses/${c.slug}`, c.name]);
const [afterGraduation, afterTwelfth] = [["mtech", "medical-pg"], ["btech", "medical-ug"]].map((slugs) => slugs.map((slug) => courses.find((c) => c.slug === slug)!).map((c) => [`/courses/${c.slug}`, c.name]));
const group = (name: "before" | "after"): Links => tools.filter((t) => t.group === name).map((t) => [t.href, t.name]);
const inMode = (mode: string): Links => ["mba", "mca", "bba", "bca", "bcom", "ba", "ma"].map((code) => [`/universities?course=${code}&mode=${mode}`, courses.find((c) => c.degree === code)!.name]);

const columns: [string, Links][] = [
  ["After 12th", [...links("ug"), ...afterTwelfth]],
  ["After graduation", [...links("pg"), ...afterGraduation]],
  ["Free tools", group("before")],
  ["Help", [...group("after"), ["/privacy", "Privacy"], ["/terms", "Terms"], ["/refunds", "Fees and refunds"]]],
];

const rows: [string, Links][] = [
  ["Class 10 and 12", [...links("school"), ["/nios-vs-bosse", "NIOS or BOSSE"]]],
  ["Online degrees", inMode("online")],
  ["Distance degrees", inMode("distance")],
  ["Universities by state", ["Bihar", "Jharkhand", "Uttar Pradesh", "Delhi", "West Bengal", "Haryana", "Rajasthan", "Karnataka", "Tamil Nadu"].map((s) => [`/universities?state=${encodeURIComponent(s)}`, s])],
];

export function Footer() {
  const contact: { href: string; icon: IconId; text: string }[] = [
    ...site.phones.map((p) => ({ href: `tel:+91${p}`, icon: "phone" as const, text: formatPhone(p) })),
    ...(site.whatsapp ? [{ href: whatsappLink("Hello, I need help with admission, training or placement."), icon: "chat" as const, text: "WhatsApp" }] : []),
    ...(site.email ? [{ href: `mailto:${site.email}`, icon: "mail" as const, text: site.email }] : []),
  ];
  return (
    <footer className="mt-20 border-t border-rule bg-mist pb-20 md:mt-24 md:pb-0">
      <div className="wrap grid gap-x-10 gap-y-12 py-14 lg:grid-cols-[1.25fr_2.6fr] lg:py-16">
        <section aria-labelledby="contact-us">
          <Logo large />
          <p className="mt-4 max-w-[38ch] text-sm text-ink-soft">Admission from Class 10 to MBA, then training and placement, with the official source beside every figure.</p>
          <h2 id="contact-us" className="sr-only">
            Contact us
          </h2>
          <ul className="mt-5 space-y-1 text-sm font-medium">
            {contact.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="group inline-flex min-h-11 items-center gap-3 break-all hover:text-stamp">
                  <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-rule bg-white text-stamp group-hover:border-stamp">
                    <Icon name={c.icon} className="size-4.5" />
                  </span>
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
          <InstallButton className="mt-5" />
          {site.address && <p className="mt-4 text-sm text-ink-soft">{site.address}</p>}
        </section>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {columns.map(([title, items]) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-sans text-sm tracking-normal">{title}</h2>
              <ul className="mt-3 text-sm text-ink-soft">
                {items.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-9 items-center hover:text-stamp hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="space-y-4 border-t border-rule py-8 md:space-y-1">
          {rows.map(([title, items]) => (
            <nav key={title} aria-label={title} className="text-sm md:grid md:grid-cols-[12rem_1fr] md:items-baseline">
              <h2 className="font-sans text-sm tracking-normal">{title}</h2>
              <ul className="flex flex-wrap gap-x-5 text-ink-soft">
                {items.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-9 items-center hover:text-stamp hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="space-y-3 border-t border-rule py-8 text-xs text-ink-soft">
          <p className="max-w-[110ch]">
            {site.name} guides students, helps with applications, and offers training and placement. We are not a board, university or government office, and
            we do not issue certificates. University and course details come from the <External href={ugcSource.url}>UGC list for {ugcSource.year}</External>,
            read on {ugcSource.checkedOn}. A listing is not a tie-up. Lists change, so check the official site before you pay.
          </p>
          <p className="max-w-[110ch]">
            Logos belong to their owners and only help you recognise a name. Photos are from Unsplash and do not show our students or office.
          </p>
          <p>
            © {new Date().getFullYear()} {site.legalName || site.name}
            {site.registration && `. Registration ${site.registration}`}
          </p>
        </div>
      </div>
    </footer>
  );
}
