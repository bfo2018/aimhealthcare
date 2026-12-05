import { Icon } from "@/components/Icon";
import { PhoneFrame } from "@/components/sections/PhoneFrame";
import { getService, hero } from "@/lib/data";
import { Search, Wifi, BatteryFull, Siren } from "lucide-react";

/**
 * Phone mockup built purely from Tailwind/CSS. Decorative: the real content
 * of the hero lives in the text beside it, so the whole thing is hidden from
 * assistive technology.
 */
export function PhoneMockup() {
  const { mockup } = hero;
  const quickActions = mockup.quickActionIds.map(getService);

  return (
    <PhoneFrame
      aria-hidden="true"
      className="animate-float-slow motion-reduce:animate-none"
    >
      {/* Header */}
      <div className="bg-brand-gradient px-4 pt-3 pb-4 text-primary-foreground">
        <div className="flex items-center justify-between text-[10px] font-semibold">
          <span>{mockup.time}</span>
          <span className="flex items-center gap-1">
            <Wifi className="size-3" />
            <BatteryFull className="size-3.5" />
          </span>
        </div>
        <p className="mt-4 text-[11px] opacity-80">{mockup.greeting}</p>
        <p className="text-sm font-bold">{mockup.userName}</p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-[11px] text-muted-foreground">
          <Search className="size-3.5" />
          {mockup.searchPlaceholder}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 px-3.5 pt-3.5">
        <p className="text-[11px] font-bold text-foreground">
          {mockup.servicesLabel}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((service) => (
            <div
              key={service.id}
              data-accent={service.accent}
              className="flex min-w-0 items-center gap-1.5 rounded-xl bg-white p-1.5 shadow-soft"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-tone-soft text-tone-ink">
                <Icon name={service.icon} className="size-3.5" />
              </span>
              <span className="min-w-0 text-[9px] leading-tight font-semibold break-words text-foreground">
                {service.title}
              </span>
            </div>
          ))}
        </div>

        {/* Sample "doctor online" card */}
        <div
          data-accent={mockup.upcoming.accent}
          className="rounded-xl bg-white p-3 shadow-soft"
        >
          <div className="flex items-center gap-1.5 text-[9px] font-semibold tracking-wide text-tone-ink uppercase">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-tone opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-tone" />
            </span>
            {mockup.upcoming.label}
          </div>
          <p className="mt-1.5 text-xs font-bold text-foreground">
            {mockup.upcoming.title}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {mockup.upcoming.doctor}
          </p>
          <p className="text-[10px] font-medium text-tone-ink">
            {mockup.upcoming.status}
          </p>
        </div>

        {/* Emergency button */}
        <div className="emergency-pulse mt-auto flex items-center justify-center gap-1.5 rounded-xl bg-emergency py-2.5 text-[11px] font-bold text-emergency-foreground">
          <Siren className="size-3.5" />
          {mockup.emergencyLabel}
        </div>
      </div>

      {/* Tab bar */}
      <div className="mt-3 flex items-center justify-around border-t border-border bg-white px-2 py-2">
        {mockup.tabs.map((tab, index) => (
          <div
            key={tab.label}
            className={
              index === 0
                ? "flex flex-col items-center gap-0.5 text-primary"
                : "flex flex-col items-center gap-0.5 text-muted-foreground"
            }
          >
            <Icon name={tab.icon} className="size-3.5" />
            <span className="text-[8px] font-medium">{tab.label}</span>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
