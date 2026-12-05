import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { contactPage, siteConfig } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(contactPage.intro, "/contact");

const contactIcons = {
  Phone,
  Email: Mail,
  Address: MapPin,
} as const;

export default function ContactPage() {
  const { form, details } = contactPage;

  return (
    <>
      <PageHero intro={contactPage.intro} />

      <section aria-labelledby="contact-form-heading" className="section-y">
        <div className="layout-container grid gap-10 lg:grid-cols-5 lg:gap-12">
          <FadeIn direction="left" className="lg:col-span-3">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
              <h2 id="contact-form-heading" className="text-2xl font-extrabold">
                {form.heading}
              </h2>
              <p className="mt-2 mb-8 text-sm text-muted-foreground">
                {form.description}
              </p>
              <ContactForm />
            </div>
          </FadeIn>

          <FadeIn
            direction="right"
            delay={0.1}
            className="space-y-6 lg:col-span-2"
          >
            <div className="rounded-3xl bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-bold">{details.heading}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {details.description}
              </p>
              <ul className="mt-6 space-y-5">
                {siteConfig.footer.contact.map((item) => {
                  const Icon =
                    contactIcons[item.label as keyof typeof contactIcons] ??
                    Mail;
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <dl>
                        <dt className="text-sm font-semibold">{item.label}</dt>
                        <dd className="text-sm text-muted-foreground">
                          {item.value}
                        </dd>
                      </dl>
                    </li>
                  );
                })}
                <li className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Clock aria-hidden="true" className="size-5" />
                  </span>
                  <dl>
                    <dt className="text-sm font-semibold">
                      {details.hoursLabel}
                    </dt>
                    <dd className="text-sm text-muted-foreground">
                      {details.hours}
                    </dd>
                  </dl>
                </li>
              </ul>
            </div>

            <div
              data-accent="emergency"
              className="flex items-start gap-3 rounded-3xl border border-emergency/25 bg-emergency-soft p-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emergency text-white">
                <Siren aria-hidden="true" className="size-5" />
              </span>
              <p className="text-sm leading-relaxed">
                {details.emergencyNote}{" "}
                <Link
                  href="/emergency"
                  className="font-semibold text-emergency underline underline-offset-4"
                >
                  {
                    siteConfig.navLinks.find((l) => l.href === "/emergency")
                      ?.label
                  }
                </Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
