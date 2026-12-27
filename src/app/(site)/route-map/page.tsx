import type { Metadata } from "next";
import { PageHead } from "@/components/page";
import { RouteMap } from "@/components/route-map";

export const metadata: Metadata = {
  title: "Route map from Class 10 to MBA",
  description: "Choose your last exam and see every recognised route open to you, from Class 10 to MBA, MTech and medical PG.",
  alternates: { canonical: "/route-map" },
};

export default function RouteMapPage() {
  return (
    <>
      <PageHead title="See every route from Class 10 to MBA" crumb="Route map" photo="students">
        <p>Choose the last exam you gave. The routes open to you light up.</p>
      </PageHead>
      <div className="wrap">
        <RouteMap />
      </div>
    </>
  );
}
