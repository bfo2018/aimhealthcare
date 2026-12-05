import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers/Providers";
import { siteConfig } from "@/lib/data";
import { getAvailableLottieFiles } from "@/lib/lottie-manifest";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Resized copies of public/brand/aim-icon.png (no app/icon file, so nothing
  // conflicts). /favicon.ico is a real file in public/.
  icons: {
    icon: siteConfig.icon.variants.map(({ src, size }) => ({
      url: src,
      type: "image/png",
      sizes: `${size}x${size}`,
    })),
    shortcut: siteConfig.icon.favicon,
    apple: [
      {
        url: siteConfig.icon.appleTouch.src,
        type: "image/png",
        sizes: `${siteConfig.icon.appleTouch.size}x${siteConfig.icon.appleTouch.size}`,
      },
    ],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const lottieFiles = await getAvailableLottieFiles();

  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          {siteConfig.skipToContentLabel}
        </a>
        <Providers lottieFiles={lottieFiles}>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
