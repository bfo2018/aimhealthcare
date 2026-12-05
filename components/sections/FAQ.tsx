import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/structured-data";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeader } from "@/components/sections/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, type FaqContent } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * `tone="plain"` drops the grey band and the bottom padding. The home page
 * uses it when the sections around the FAQ are hidden, so the FAQ does not
 * sit directly under another grey section or leave a double gap above the
 * call to action.
 */
export function FAQ({
  content = faq,
  tone = "surface",
}: {
  content?: FaqContent;
  tone?: "surface" | "plain";
}) {
  return (
    <section
      id={content.id}
      aria-labelledby="faq-heading"
      className={cn("section-y", tone === "surface" ? "bg-surface" : "pb-0!")}
    >
      <JsonLd data={faqJsonLd(content)} />
      <div className="layout-container">
        <SectionHeader
          headingId="faq-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <FadeIn delay={0.1} className="mx-auto mt-12 max-w-3xl sm:mt-16">
          <Accordion type="single" collapsible className="gap-3">
            {content.items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-2xl border border-border bg-card px-5 shadow-soft not-last:border-b"
              >
                <AccordionTrigger className="items-center gap-4 py-5 text-base font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.answer}
                  {item.link && (
                    <>
                      {" "}
                      <Link
                        href={item.link.href}
                        className="inline-flex items-center gap-1 rounded-md font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {item.link.label}
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-muted-foreground">
            {content.contactPrompt}
            <Link
              href={content.contactCta.href}
              className="group inline-flex items-center gap-1 rounded-md font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {content.contactCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
