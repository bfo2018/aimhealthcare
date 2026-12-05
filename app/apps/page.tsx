import type { Metadata } from "next";
import Link from "next/link";
import { AppDetail } from "@/components/sections/AppDetail";
import { CTA } from "@/components/sections/CTA";
import { LazyHowItWorks } from "@/components/sections/lazy";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/sections/PageHero";
import { apps, appsPage } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(appsPage.intro, "/apps");

export default function AppsPage() {
  return (
    <>
      <PageHero intro={appsPage.intro}>
        <nav aria-label={appsPage.intro.eyebrow}>
          <ul className="flex flex-wrap items-center justify-center gap-2.5">
            {apps.map((app) => (
              <li key={app.id} data-accent={app.accent}>
                <Link
                  href={`#${app.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-semibold shadow-soft outline-none transition-colors hover:bg-tone-soft focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Icon name={app.icon} className="size-4 text-tone-ink" />
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {apps.map((app, index) => (
        <AppDetail key={app.id} app={app} index={index} />
      ))}

      <LazyHowItWorks />
      <CTA />
    </>
  );
}
