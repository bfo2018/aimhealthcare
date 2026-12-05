import { FadeIn } from "@/components/animations/FadeIn";
import { Icon } from "@/components/Icon";
import { AppPhone } from "@/components/sections/AppPhone";
import { StoreButtons } from "@/components/sections/StoreButtons";
import { appsPage, type AppInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Overview block for one app on /apps. Alternates sides by index. */
export function AppDetail({ app, index }: { app: AppInfo; index: number }) {
  const headingId = `${app.id}-heading`;
  const flipped = index % 2 === 1;

  return (
    <section
      id={app.id}
      aria-labelledby={headingId}
      data-accent={app.accent}
      className={cn("scroll-mt-16 section-y", flipped && "bg-surface")}
    >
      <div className="layout-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn
          direction={flipped ? "right" : "left"}
          className={flipped ? "lg:order-2" : "lg:order-1"}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-tone-soft px-3 py-1 text-xs font-semibold text-tone-ink">
            <Icon name={app.icon} className="size-3.5" />
            {app.audience}
          </p>
          <h2
            id={headingId}
            className="mt-4 text-3xl font-extrabold sm:text-4xl"
          >
            {app.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {app.tagline}
          </p>

          <h3 className="mt-8 text-sm font-bold">{appsPage.featuresHeading}</h3>
          <ul className="mt-4 grid gap-3">
            {app.features.map((feature) => (
              <li
                key={feature.label}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
                  <Icon
                    name={feature.icon}
                    className="size-4.5"
                    strokeWidth={1.75}
                  />
                </span>
                {feature.label}
              </li>
            ))}
          </ul>

          <StoreButtons
            links={app.storeLinks}
            label={`${appsPage.downloadHeading}: ${app.name}`}
            className="mt-9"
          />
        </FadeIn>

        <FadeIn
          delay={0.1}
          direction={flipped ? "left" : "right"}
          className={flipped ? "lg:order-1" : "lg:order-2"}
        >
          <div className="relative isolate flex items-center justify-center py-4">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[80%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-full bg-tone-soft"
            />
            <AppPhone app={app} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
