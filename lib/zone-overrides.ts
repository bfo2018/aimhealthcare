/**
 * TEMPORARY SAFETY OVERRIDE.
 *
 * These zones are suspended and must never be shown (or accepted for interest)
 * as available, even if the AIM API still reports them as available.
 *
 * Remove once the AIM API returns soldOut:true for suspended zones.
 * (Listed in docs/owner-confirmation.md.)
 */
export const forcedSoldSlugs: readonly string[] = [
  "tamil-nadu-chennai-zone-4",
  "karnataka-bengaluru-zone-1",
];
