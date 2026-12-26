import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/page";
import { site } from "@/config/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="btn absolute top-2 left-2 z-30 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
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
