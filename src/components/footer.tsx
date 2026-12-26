import Link from "next/link";
import { formatPhone, site, whatsappLink } from "@/config/site";
import { categories, coursesIn } from "@/data/catalog/courses";
import { ugcSource } from "@/data/catalog/universities";
import { tools } from "@/data/nav";
import { Icon } from "./icon";
import { External } from "./page";

const policies = [
  ["/contact", "Contact us"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/refunds", "Fees and refunds"],
];

export function Footer() {
  return (
    <footer className="mt-20 bg-ink pb-24 text-white md:pb-0">
      <div className="wrap grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((c) => (
          <Column key={c.id} title={c.name} links={coursesIn(c.id).map((x) => [`/courses/${x.slug}`, x.name])} />
        ))}
        <Column title="Tools" links={tools.map((t) => [t.href, t.name])} wide />
        <Column title="Universities" links={[["/universities", "All universities"], ["/universities?mode=online", "Online courses"], ["/universities?mode=distance", "Distance courses"], ["/universities?type=Open+university", "Open universities"], ["/universities?state=Bihar", "Universities in Bihar"], ["/universities?state=Jharkhand", "Universities in Jharkhand"]]} />
        <Column title="Help and policies" links={policies} />
        <section className="lg:col-span-2">
          <h2 className="text-sm font-semibold">Talk to us</h2>
          <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {site.phones.map((p) => (
              <li key={p}>
                <a href={`tel:+91${p}`} className="flex min-h-9 items-center gap-2 hover:underline">
                  <Icon name="phone" className="size-4 text-board" />
                  {formatPhone(p)}
                </a>
              </li>
            ))}
            {site.whatsapp && (
              <li>
                <a href={whatsappLink("Hello, I need help with an admission.")} className="flex min-h-9 items-center gap-2 hover:underline">
                  <Icon name="chat" className="size-4 text-board" />
                  WhatsApp
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex min-h-9 items-center gap-2 break-all hover:underline">
                  <Icon name="pen" className="size-4 text-board" />
                  {site.email}
                </a>
              </li>
            )}
          </ul>
          {site.address && <p className="mt-3 text-sm text-white/80">{site.address}</p>}
        </section>
      </div>
      <div className="border-t border-white/20">
        <div className="wrap space-y-3 py-6 text-xs text-white/80 [&_.link]:text-white">
          <p className="max-w-[110ch]">
            {site.name} guides students and helps with applications. We are not a board, university or government office, and
            we do not issue certificates. University and course details come from the <External href={ugcSource.url}>UGC list for {ugcSource.year}</External>,
            read on {ugcSource.checkedOn}. A listing is not a tie-up. Lists change, so check the official site before you pay.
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

function Column({ title, links, wide }: { title: string; links: string[][]; wide?: boolean }) {
  return (
    <nav aria-label={title} className={wide ? "sm:col-span-2 lg:col-span-1" : undefined}>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className={`mt-2 text-sm text-white/85 ${wide ? "sm:columns-2 lg:columns-1" : ""}`}>
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-8 items-center hover:text-white hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
