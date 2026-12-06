import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { apps, services, siteConfig, type NavLink } from "@/lib/data";

const linkClass =
  "rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50";

function LinkColumn({ heading, links }: { heading: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-foreground">{heading}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { footer } = siteConfig;

  const serviceLinks: NavLink[] = services.map((service) => ({
    label: service.title,
    href: service.href,
  }));
  const appLinks: NavLink[] = apps
    .filter((app) => app.id !== "driver")
    .map((app) => ({
      label: app.name,
      href: `/apps#${app.id}`,
    }));

  return (
    <footer className="border-t border-border bg-surface">
      <div className="layout-container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-3">
            {/* Footer is a light surface, so the navy logo applies. */}
            <Logo imageClassName="h-14" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {footer.blurb}
            </p>
          </div>

          {/* Five link columns. Nested so the Join column fits without squeezing the rest. */}
          <div className="grid grid-cols-2 gap-10 sm:col-span-2 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5 lg:gap-8">
            <LinkColumn heading={footer.servicesHeading} links={serviceLinks} />
            <LinkColumn heading={footer.appsHeading} links={appLinks} />
            <LinkColumn
              heading={footer.companyHeading}
              links={footer.companyLinks}
            />
            <LinkColumn heading={footer.joinHeading} links={footer.joinLinks} />

            <div>
              <h2 className="text-sm font-semibold text-foreground">
                {footer.contactHeading}
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                {footer.contact.map((item) => (
                  <div key={item.label}>
                    <dt className="font-medium text-foreground">{item.label}</dt>
                    <dd className="text-muted-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl leading-relaxed">{footer.emergencyNotice}</p>
          <p className="shrink-0">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
