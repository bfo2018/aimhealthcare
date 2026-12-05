"use client";

import dynamic from "next/dynamic";

/**
 * Below-the-fold sections, code-split with next/dynamic so their JavaScript
 * (tabs, scroll-linked animation, carousel) is fetched in separate chunks
 * instead of the route's initial bundle. They are still server-rendered, so
 * the content is in the HTML for search engines and no-JS visitors. The
 * `loading` fallback reserves space to avoid layout shift on client-side
 * navigations.
 *
 * `next/dynamic` code-splits only when it's called from a Client Component,
 * which is why this module is marked "use client".
 */
function SectionSkeleton({ minHeight }: { minHeight: string }) {
  return (
    <div aria-hidden="true" className="section-y" style={{ minHeight }}>
      <div className="layout-container">
        <div className="mx-auto h-8 w-48 animate-pulse rounded-full bg-muted motion-reduce:animate-none" />
        <div className="mx-auto mt-6 h-64 max-w-4xl animate-pulse rounded-3xl bg-muted/60 motion-reduce:animate-none" />
      </div>
    </div>
  );
}

export const LazyAppsTabs = dynamic(
  () => import("@/components/sections/AppsTabs").then((m) => m.AppsTabs),
  { loading: () => <SectionSkeleton minHeight="48rem" /> },
);

export const LazyHowItWorks = dynamic(
  () => import("@/components/sections/HowItWorks").then((m) => m.HowItWorks),
  { loading: () => <SectionSkeleton minHeight="40rem" /> },
);

export const LazyTestimonials = dynamic(
  () =>
    import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { loading: () => <SectionSkeleton minHeight="32rem" /> },
);
