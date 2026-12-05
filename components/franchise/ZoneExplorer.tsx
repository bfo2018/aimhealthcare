"use client";

import {
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, SearchX, Search, X } from "lucide-react";
import { InterestDialog } from "@/components/franchise/InterestDialog";
import { SelectionTray } from "@/components/franchise/SelectionTray";
import { ZoneCard } from "@/components/franchise/ZoneCard";
import { useZoneSelection } from "@/components/franchise/useZoneSelection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BiddingLink } from "@/lib/bidding-url";
import {
  availabilityNote,
  zoneInterestContent,
  type ZonesPageContent,
  type ZoneStatusContent,
} from "@/lib/franchise-content";
import {
  STATUS_ORDER,
  cityOptions,
  countByStatus,
  fill,
  filterByLocationAndText,
  filterZones,
  filtersToSearch,
  groupZones,
  hasActiveFilters,
  parseFilters,
  stateOptions,
  type StatusFilter,
  type ZoneFilters,
} from "@/lib/zone-utils";
import { MAX_INTEREST_ZONES } from "@/lib/zone-interest-schema";
import type { PublicStatus, Zone } from "@/lib/zones";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------
 * The URL query string is the source of truth for State, City and Status.
 *
 * Reading it with useSyncExternalStore means the server (and the first client
 * render) show every zone, so the static HTML contains the full list; right
 * after hydration the filters from the URL are applied. Writing uses
 * history.replaceState, which Next.js supports and keeps in sync, so changing
 * a filter is instant (no navigation, no network) and the page can be shared.
 * ----------------------------------------------------------------------- */

const URL_EVENT = "aim:zone-filters";
const SEARCH_DEBOUNCE_MS = 300;
const EASE = [0.22, 1, 0.36, 1] as const;

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_EVENT, onChange);
  };
}
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const getUrlSearch = () => window.location.search;
const getServerUrlSearch = () => "";

function writeUrlSearch(search: string) {
  if (search === window.location.search) return;
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${search}${window.location.hash}`,
  );
  window.dispatchEvent(new Event(URL_EVENT));
}

/* ------------------------------------------------------------------------- */

const fieldClasses =
  "h-11 w-full appearance-none rounded-xl border border-input bg-background pr-10 pl-3.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60 md:text-sm";

function SelectField({
  label,
  value,
  onChange,
  disabled,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClasses}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </div>
  );
}

export interface ZoneExplorerProps {
  zones: Zone[];
  /** Already formatted, e.g. "4 Dec 2026". Null hides the line. */
  lastUpdated: string | null;
  content: ZonesPageContent;
  statusContent: Record<PublicStatus, ZoneStatusContent>;
  bidLink: BiddingLink;
  /** True when the live API is configured and readable: the interest flow is on. */
  interestEnabled: boolean;
  /** True when the API is configured but could not be read. */
  loadFailed: boolean;
}

export function ZoneExplorer({
  zones,
  lastUpdated,
  content,
  statusContent,
  bidLink,
  interestEnabled,
  loadFailed,
}: ZoneExplorerProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const router = useRouter();
  const interest = zoneInterestContent;
  const selection = useZoneSelection();
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const search = useSyncExternalStore(
    subscribeToUrl,
    getUrlSearch,
    getServerUrlSearch,
  );
  const urlFilters = useMemo(() => parseFilters(search, zones), [search, zones]);

  // Text typed in the search box. Null until the visitor types; until then the
  // box shows whatever `?q=` the URL has.
  const [typed, setTyped] = useState<string | null>(null);
  const query = typed ?? urlFilters.q;

  const filters = useMemo<ZoneFilters>(
    () => ({ ...urlFilters, q: query }),
    [urlFilters, query],
  );

  // Keep the URL in step with the search box, a moment after typing stops.
  useEffect(() => {
    if (typed === null) return;
    const timer = window.setTimeout(() => {
      writeUrlSearch(filtersToSearch({ ...urlFilters, q: typed }));
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [typed, urlFilters]);

  const apply = (patch: Partial<ZoneFilters>) => {
    writeUrlSearch(filtersToSearch({ ...filters, ...patch }));
  };

  const clearFilters = () => {
    setTyped("");
    writeUrlSearch("");
  };

  // Selected zones that are still available (stale or sold ones are ignored).
  const selectedZones = useMemo(() => {
    const byId = new Map(
      zones
        .filter((zone) => zone.publicStatus === "available")
        .map((zone) => [zone.id, zone]),
    );
    return selection.ids.flatMap((id) => {
      const zone = byId.get(id);
      return zone ? [zone] : [];
    });
  }, [selection.ids, zones]);
  const selectedSet = useMemo(
    () => new Set(selectedZones.map((zone) => zone.id)),
    [selectedZones],
  );

  const limitNotice = fill(interest.select.limitReached, {
    max: MAX_INTEREST_ZONES,
  });

  const toggleZone = (zone: Zone) => {
    if (selectedSet.has(zone.id)) {
      selection.remove([zone.id]);
      setNotice(null);
    } else if (selectedZones.length >= MAX_INTEREST_ZONES) {
      setNotice(limitNotice);
    } else {
      selection.add([zone.id]);
      setNotice(null);
    }
  };

  const toggleCity = (available: Zone[]) => {
    if (available.every((zone) => selectedSet.has(zone.id))) {
      selection.remove(available.map((zone) => zone.id));
      setNotice(null);
      return;
    }
    const room = MAX_INTEREST_ZONES - selectedZones.length;
    const fresh = available.filter((zone) => !selectedSet.has(zone.id));
    selection.add(fresh.slice(0, Math.max(room, 0)).map((zone) => zone.id));
    setNotice(fresh.length > room ? limitNotice : null);
  };

  const removeSelected = (zone: Zone) => {
    selection.remove([zone.id]);
    setNotice(null);
  };

  // ?select=<slug> (from a zone page) preselects that zone, then leaves the URL clean.
  const { add: addToSelection } = selection;
  useEffect(() => {
    if (!interestEnabled) return;
    const slugParam = new URLSearchParams(search).get("select");
    if (slugParam === null) return;
    const zone = zones.find(
      (item) => item.id === slugParam && item.publicStatus === "available",
    );
    if (zone) addToSelection([zone.id]);
    writeUrlSearch(filtersToSearch(urlFilters));
  }, [search, zones, interestEnabled, addToSelection, urlFilters]);

  const states = useMemo(() => stateOptions(zones), [zones]);
  const cities = useMemo(
    () => cityOptions(zones, filters.state),
    [zones, filters.state],
  );
  const visible = useMemo(() => filterZones(zones, filters), [zones, filters]);
  const groups = useMemo(() => groupZones(visible), [visible]);
  const chipCounts = useMemo(
    () => countByStatus(filterByLocationAndText(zones, filters)),
    [zones, filters],
  );

  const { filters: copy, results, card, empty } = content;
  const active = hasActiveFilters(filters);
  const searchId = useId();

  const chips: { value: StatusFilter; label: string }[] = [
    { value: "all", label: copy.allStatuses },
    ...STATUS_ORDER.map((status) => ({
      value: status,
      label: statusContent[status].label,
    })),
  ];

  const countLabel = (count: number) =>
    count === 1
      ? results.zoneCountOne
      : fill(results.zoneCountMany, { count });

  if (loadFailed) {
    return (
      <section
        aria-label={content.header.eyebrow}
        className="bg-surface pt-10 pb-16 sm:pt-12 sm:pb-24"
      >
        <div className="layout-container">
          <div
            role="alert"
            className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center"
          >
            <h2 className="text-xl font-bold">{interest.loadError.title}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {interest.loadError.description}
            </p>
            <Button
              type="button"
              onClick={() => router.refresh()}
              className="mt-6 h-11 rounded-full bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
            >
              {interest.loadError.retry}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={content.header.eyebrow}
      className={cn(
        "bg-surface pt-10 sm:pt-12 sm:pb-24",
        selectedZones.length > 0 ? "pb-32 lg:pb-24" : "pb-16",
      )}
    >
      <div className="layout-container">
        {/* Filter bar */}
        <form
          role="search"
          aria-label={copy.ariaLabel}
          onSubmit={(event) => event.preventDefault()}
          className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-6"
        >
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="space-y-2">
              <Label htmlFor={searchId}>{copy.searchLabel}</Label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id={searchId}
                  type="search"
                  value={query}
                  maxLength={80}
                  autoComplete="off"
                  placeholder={copy.searchPlaceholder}
                  onChange={(event) => setTyped(event.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <SelectField
              label={copy.stateLabel}
              value={filters.state}
              onChange={(state) => apply({ state, city: "" })}
            >
              <option value="">{copy.allStates}</option>
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </SelectField>

            <SelectField
              label={copy.cityLabel}
              value={filters.city}
              disabled={!filters.state}
              onChange={(city) => apply({ city })}
            >
              <option value="">
                {filters.state ? copy.allCities : copy.cityDisabled}
              </option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </SelectField>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label={copy.statusLabel}
              className="flex flex-wrap gap-2"
            >
              {chips.map((chip) => {
                const selected = filters.status === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => apply({ status: chip.value })}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted",
                    )}
                  >
                    {chip.label}
                    <span
                      className={cn(
                        "rounded-full px-1.5 text-xs tabular-nums",
                        selected
                          ? "bg-white/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {chipCounts[chip.value]}
                    </span>
                  </button>
                );
              })}
            </div>

            {active && (
              <Button
                type="button"
                variant="ghost"
                onClick={clearFilters}
                className="h-10 self-start rounded-full px-4 text-sm font-semibold text-primary sm:self-auto"
              >
                <X aria-hidden="true" />
                {copy.clear}
              </Button>
            )}
          </div>
        </form>

        {/* Summary, last updated and the required note */}
        <div className="mt-6 space-y-1.5 text-sm">
          <p
            role="status"
            aria-live="polite"
            className="font-semibold text-foreground"
          >
            {fill(results.summary, {
              shown: visible.length,
              total: zones.length,
            })}
          </p>
          {lastUpdated && (
            <p className="text-muted-foreground">
              <span className="font-semibold">{results.lastUpdatedLabel}:</span>{" "}
              <span className="tabular-nums">{lastUpdated}</span>
            </p>
          )}
          <p className="max-w-3xl text-muted-foreground">{availabilityNote}</p>
          {!interestEnabled && (
            <p role="note" className="max-w-3xl font-semibold text-muted-foreground">
              {interest.notConfigured}
            </p>
          )}
        </div>

        {/* Results: State -> City -> cards */}
        <div
          className={cn(
            "mt-8",
            interestEnabled &&
              "lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-8",
          )}
        >
          <div>
          {groups.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
              className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center"
            >
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <SearchX aria-hidden="true" className="size-7" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{empty.title}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {empty.description}
              </p>
              <Button
                type="button"
                onClick={clearFilters}
                className="mt-6 h-11 rounded-full bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
              >
                {copy.clear}
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-12">
              <AnimatePresence initial>
                {groups.map((stateGroup) => (
                  <motion.section
                    key={stateGroup.state}
                    aria-labelledby={`state-${slug(stateGroup.state)}`}
                    layout={reduceMotion ? false : "position"}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                  >
                    <h2
                      id={`state-${slug(stateGroup.state)}`}
                      className="border-b border-border pb-3 text-2xl font-extrabold"
                    >
                      {stateGroup.state}
                    </h2>

                    <div className="mt-6 space-y-10">
                      <AnimatePresence initial>
                        {stateGroup.cities.map((cityGroup) => (
                          <motion.div
                            key={cityGroup.city}
                            layout={reduceMotion ? false : "position"}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.2 }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                              <h3 className="flex items-baseline gap-3 text-lg font-bold">
                                {cityGroup.city}
                                <span className="text-sm font-medium text-muted-foreground">
                                  {countLabel(cityGroup.zones.length)}
                                </span>
                              </h3>
                              {interestEnabled &&
                                (() => {
                                  const available = cityGroup.zones.filter(
                                    (zone) => zone.publicStatus === "available",
                                  );
                                  if (available.length === 0) return null;
                                  const all = available.every((zone) =>
                                    selectedSet.has(zone.id),
                                  );
                                  return (
                                    <button
                                      type="button"
                                      aria-pressed={all}
                                      onClick={() => toggleCity(available)}
                                      className="min-h-11 rounded-full px-3 text-sm font-semibold text-primary outline-none hover:bg-primary-soft focus-visible:ring-3 focus-visible:ring-ring/50"
                                    >
                                      {all
                                        ? interest.select.deselectAllCity
                                        : interest.select.selectAllCity}
                                      <span className="sr-only">
                                        {" "}
                                        {cityGroup.city}
                                      </span>
                                    </button>
                                  );
                                })()}
                            </div>
                            <ul
                              className={cn(
                                "mt-4 grid gap-5 sm:grid-cols-2",
                                interestEnabled
                                  ? "xl:grid-cols-3"
                                  : "lg:grid-cols-3",
                              )}
                            >
                              <AnimatePresence mode="popLayout" initial>
                                {cityGroup.zones.map((zone, index) => (
                                  <ZoneCard
                                    key={zone.id}
                                    zone={zone}
                                    index={index}
                                    reduceMotion={reduceMotion}
                                    content={card}
                                    statusContent={statusContent}
                                    bidLink={bidLink}
                                    selectable={interestEnabled}
                                    selected={selectedSet.has(zone.id)}
                                    onToggleSelect={toggleZone}
                                  />
                                ))}
                              </AnimatePresence>
                            </ul>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </motion.section>
                ))}
              </AnimatePresence>
            </div>
          )}
          </div>

          {interestEnabled && (
            <SelectionTray
              zones={selectedZones}
              reduceMotion={reduceMotion}
              notice={notice}
              onRemove={removeSelected}
              onClear={() => {
                selection.clear();
                setNotice(null);
              }}
              onContinue={() => setFormOpen(true)}
            />
          )}
        </div>
      </div>

      {interestEnabled && (
        <InterestDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          zones={selectedZones}
          onRemoveZone={removeSelected}
          onSubmitted={() => {
            selection.clear();
            setNotice(null);
          }}
        />
      )}
    </section>
  );
}
