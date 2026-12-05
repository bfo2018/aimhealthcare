import { BiddingButton } from "@/components/franchise/BiddingButton";
import {
  AuctionBannerView,
  type AuctionGroup,
} from "@/components/sections/AuctionBannerView";
import { getUpcomingAuctions } from "@/lib/auctions";
import { auctionBannerContent } from "@/lib/franchise-content";
import { formatIst, zoneTitle } from "@/lib/zone-utils";
import { getZones } from "@/lib/zones";

/**
 * Upcoming auction banner. Reads `getUpcomingAuctions()`; when there is
 * nothing to show it renders NOTHING (no placeholder, no empty box).
 *
 * Auctions that start at the same moment are shown together as one banner.
 * An auction that points at a zone id that does not exist is skipped, so a
 * typo in data/auctions.json hides that zone instead of breaking the page.
 *
 * Server component: it prepares plain data and hands it to the client-side
 * countdown (`AuctionBannerView`), which handles the clock.
 */
export async function AuctionBanner() {
  const auctions = await getUpcomingAuctions();
  if (auctions.length === 0) return null;

  const { zones } = await getZones();
  const zonesById = new Map(zones.map((zone) => [zone.id, zone]));

  const groups = new Map<string, AuctionGroup>();
  for (const auction of auctions) {
    const zone = zonesById.get(auction.zoneId);
    if (!zone) continue;

    const key = `${auction.startsAt}|${auction.endsAt}`;
    const group = groups.get(key) ?? {
      id: key,
      title: auction.title ?? auctionBannerContent.titleFallback,
      startsAtIso: auction.startsAt,
      startsAt: Date.parse(auction.startsAt),
      endsAt: Date.parse(auction.endsAt),
      startText: formatIst(auction.startsAt),
      zones: [],
    };
    // A title on any auction in the group is used for the whole banner.
    if (auction.title && group.title === auctionBannerContent.titleFallback) {
      group.title = auction.title;
    }
    group.zones.push({ id: zone.id, label: zoneTitle(zone) });
    groups.set(key, group);
  }

  if (groups.size === 0) return null;

  return (
    <AuctionBannerView
      groups={[...groups.values()].sort((a, b) => a.startsAt - b.startsAt)}
      content={auctionBannerContent}
      cta={<BiddingButton variant="inverse" />}
    />
  );
}
