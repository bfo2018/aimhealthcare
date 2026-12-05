import Image from "next/image";
import { Icon } from "@/components/Icon";
import { PhoneFrame } from "@/components/sections/PhoneFrame";
import type { AppInfo } from "@/lib/data";

/**
 * Phone showing an app's screenshot, or a CSS placeholder screen until a real
 * image path is set in `lib/data.ts` (`screenshot.src`). Inherits its tone
 * from the nearest `data-accent` ancestor.
 */
export function AppPhone({ app }: { app: AppInfo }) {
  const { screenshot } = app;

  return (
    <PhoneFrame
      role="img"
      aria-label={screenshot.alt}
      className="animate-float-slow motion-reduce:animate-none"
    >
      {screenshot.src ? (
        <Image
          src={screenshot.src}
          alt=""
          fill
          sizes="(min-width: 640px) 272px, 248px"
          className="object-cover"
        />
      ) : (
        <div aria-hidden="true" className="flex flex-1 flex-col">
          {/* App header */}
          <div className="bg-tone px-4 pt-9 pb-5 text-tone-on">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/20">
              <Icon name={app.icon} className="size-5" />
            </span>
            <p className="mt-3 text-sm font-bold">{app.name}</p>
            <p className="text-[10px]">{app.audience}</p>
          </div>

          {/* Skeleton content */}
          <div className="flex flex-1 flex-col gap-2.5 p-3.5">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-soft"
              >
                <span className="size-8 shrink-0 rounded-lg bg-tone-soft" />
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="h-2 w-3/4 rounded-full bg-muted" />
                  <span className="h-2 w-1/2 rounded-full bg-muted" />
                </span>
              </div>
            ))}
            <div className="mt-auto rounded-xl border border-dashed border-tone/40 bg-tone-soft px-3 py-3 text-center text-[10px] font-semibold text-tone-ink">
              {screenshot.placeholderLabel}
            </div>
          </div>
        </div>
      )}
    </PhoneFrame>
  );
}
