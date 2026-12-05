import type { Metadata } from "next";
import { Suspense } from "react";
import { AuctionBanner } from "@/components/sections/AuctionBanner";
import { ZoneExplorer } from "@/components/franchise/ZoneExplorer";
import { ZonesHeader } from "@/components/franchise/ZonesHeader";
import { getBiddingLink } from "@/lib/bidding-url";
import { zoneStatusContent, zonesPage } from "@/lib/franchise-content";
import { titledMetadata } from "@/lib/metadata";
import { formatAsOf } from "@/lib/zone-utils";
import { getZones } from "@/lib/zones";

export const metadata: Metadata = titledMetadata(
  zonesPage.meta,
  "/franchise/zones",
);

/**
 * The zone data is read inside <Suspense>: with the live API it is a network
 * read (cached for about 60 seconds), and while the cache is cold or bypassed
 * the page shows this placeholder instead of blocking the whole route.
 */
function ZonesFallback() {
  return (
    <div aria-busy="true" className="bg-surface py-16">
      <div className="layout-container space-y-4">
        <div className="h-10 w-2/3 max-w-md animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
        <div className="h-40 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
        <div className="h-64 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
      </div>
    </div>
  );
}

// No JSON-LD on purpose: zone data is not marked up as structured data.
export default function FranchiseZonesPage() {
  return (
    <Suspense fallback={<ZonesFallback />}>
      <ZonesContent />
    </Suspense>
  );
}

async function ZonesContent() {
  const { zones, asOf, source, loadFailed } = await getZones();

  const counts = {
    total: zones.length,
    available: zones.filter((zone) => zone.publicStatus === "available").length,
    sold: zones.filter((zone) => zone.publicStatus === "sold").length,
  };

  return (
    <>
      {process.env.NODE_ENV === "development" && (
        <p className="bg-amber-100 px-4 py-1.5 text-center text-xs font-semibold text-amber-900">
          {source === "api" ? "Data: AIM API" : "Data: local JSON fallback"}
        </p>
      )}
      <ZonesHeader content={zonesPage.header} counts={counts} />
      <AuctionBanner />
      <ZoneExplorer
        zones={zones}
        lastUpdated={formatAsOf(asOf)}
        content={zonesPage}
        statusContent={zoneStatusContent}
        bidLink={getBiddingLink()}
        interestEnabled={source === "api" && !loadFailed}
        loadFailed={loadFailed}
      />
    </>
  );
}
