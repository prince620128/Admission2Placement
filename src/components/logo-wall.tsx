import Link from "next/link";
import { logoFor } from "@/data/catalog/logos";
import { getUniversity } from "@/data/catalog/universities";

const items = [
  { slug: "nios", name: "NIOS", note: "Class 10 and 12", href: "/nios-vs-bosse" },
  { slug: "bosse", name: "BOSSE", note: "Class 10 and 12", href: "/nios-vs-bosse" },
  ...Object.entries({
    "indira-gandhi-national-open-university-ignou": "IGNOU",
    "university-of-delhi": "Delhi University",
    "lovely-professional-university": "LPU",
    "amity-university-uttar-pradesh": "Amity",
    "manipal-university-jaipur": "Manipal Jaipur",
    "chandigarh-university": "Chandigarh University",
    "narsee-monjee-institute-of-management-studies-nmims": "NMIMS",
    "jamia-millia-islamia": "Jamia Millia",
    "sharda-university": "Sharda",
    jain: "JAIN",
  }).flatMap(([slug, name]) => {
    const u = getUniversity(slug);
    return u ? [{ slug, name, note: u.state, href: `/university/${slug}` }] : [];
  }),
];

/** Logos people already know, each one a way into its page. */
export function LogoWall() {
  return (
    <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:gap-4 lg:grid-cols-6">
      {items.map((x) => (
        <li key={x.slug} className="card card-link relative flex flex-col items-center px-2 pt-4 pb-3.5 text-center md:pt-6 md:pb-5">
          <img src={logoFor(x.slug)} alt="" width={96} height={96} loading="lazy" decoding="async" className="size-16 object-contain md:size-20" />
          <Link href={x.href} className="mt-3 text-sm leading-tight font-semibold after:absolute after:inset-0 after:rounded-lg hover:text-stamp md:text-base">
            {x.name}
          </Link>
          <span className="mt-0.5 text-xs text-ink-soft">{x.note}</span>
        </li>
      ))}
    </ul>
  );
}
