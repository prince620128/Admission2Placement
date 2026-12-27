import type { Metadata } from "next";
import { Suspense } from "react";
import { External, PageHead } from "@/components/page";
import { UniversityExplorer, UniversityExplorerFromUrl } from "@/components/university-explorer";
import { ugcSource, universities } from "@/data/catalog/universities";

export const metadata: Metadata = {
  title: "Universities with recognised online and distance courses",
  description: `${universities.length} universities from the UGC list for ${ugcSource.year}. Filter by course, mode, state and type.`,
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  return (
    <>
      <PageHead title="Universities" photo="campus">
        <p>
          Online and distance courses that UGC recognises for {ugcSource.year}. <External href={ugcSource.url}>Source: UGC</External>, read on{" "}
          {ugcSource.checkedOn}. A listing here is not a tie-up.
        </p>
      </PageHead>
      <Suspense fallback={<UniversityExplorer />}>
        <UniversityExplorerFromUrl />
      </Suspense>
    </>
  );
}
