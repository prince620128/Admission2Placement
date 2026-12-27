import { CompareTray } from "@/components/compare";
import { ContactBar } from "@/components/contact-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { OfflineReady } from "@/components/install";
import { JsonLd } from "@/components/page";
import { site } from "@/config/site";
import { categories, coursesIn } from "@/data/catalog/courses";

const menu = categories.map((c) => ({
  ...c,
  courses: coursesIn(c.id).map(({ slug, name, fullName, icon }) => ({ slug, name, fullName, icon })),
}));

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="btn absolute top-2 left-2 z-40 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <Header menu={menu} />
      <main id="main">{children}</main>
      <Footer />
      <ContactBar />
      <CompareTray />
      <OfflineReady />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.name,
          url: site.url,
          description: site.description,
          telephone: site.phones.map((p) => `+91${p}`),
          email: site.email,
          areaServed: "IN",
          ...(site.address && { address: site.address }),
        }}
      />
    </>
  );
}
