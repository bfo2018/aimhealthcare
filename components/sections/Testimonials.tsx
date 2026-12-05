"use client";

import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeader } from "@/components/sections/SectionHeader";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { getApp, testimonials, type Testimonial } from "@/lib/data";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? ""),
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  const app = getApp(item.appId);

  return (
    <figure
      data-accent={item.accent}
      className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-tone-soft text-tone-ink">
          <Quote className="size-5" aria-hidden="true" />
        </span>
        {item.placeholder && (
          <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
            {testimonials.placeholderBadge}
          </span>
        )}
      </div>

      <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground">
        {item.quote}
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tone text-sm font-bold text-tone-on"
        >
          {initials(item.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold">{item.name}</span>
          <span className="block truncate text-xs text-muted-foreground">
            {item.role} · {app.name}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(testimonials.items.length);

  // Called by <Carousel> once Embla is ready; keeps the dots in sync.
  const handleApi = useCallback((carouselApi: CarouselApi) => {
    setApi(carouselApi);
    if (!carouselApi) return;
    const sync = () => {
      setSelected(carouselApi.selectedScrollSnap());
      setSnapCount(carouselApi.scrollSnapList().length);
    };
    sync();
    carouselApi.on("select", sync);
    carouselApi.on("reInit", sync);
  }, []);

  const total = testimonials.items.length;

  return (
    <section
      id={testimonials.id}
      aria-labelledby="testimonials-heading"
      className="section-y"
    >
      <div className="layout-container">
        <SectionHeader
          headingId="testimonials-heading"
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          description={testimonials.description}
        />

        <FadeIn delay={0.1} className="mt-12 sm:mt-16">
          <Carousel
            aria-label={testimonials.carouselLabel}
            opts={{
              align: "start",
              // Instant slide changes for users who prefer reduced motion.
              duration: reduceMotion ? 0 : 25,
            }}
            setApi={handleApi}
          >
            <CarouselContent className="-ml-5">
              {testimonials.items.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  aria-label={fill(testimonials.slideLabel, {
                    current: index + 1,
                    total,
                  })}
                  className="pl-5 md:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div
                role="group"
                aria-label={testimonials.dotsLabel}
                className="flex items-center gap-2"
              >
                {Array.from({ length: snapCount }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={fill(testimonials.dotLabel, {
                      index: index + 1,
                    })}
                    aria-current={index === selected ? "true" : undefined}
                    onClick={() => api?.scrollTo(index)}
                    className="group flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span
                      className={cn(
                        "size-2.5 rounded-full transition-transform duration-300 motion-reduce:transition-none",
                        index === selected
                          ? "scale-125 bg-primary"
                          : "bg-border group-hover:bg-muted-foreground/50",
                      )}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <CarouselPrevious className="static inset-auto my-0 size-10" />
                <CarouselNext className="static inset-auto my-0 size-10" />
              </div>
            </div>
          </Carousel>
        </FadeIn>
      </div>
    </section>
  );
}
