/** Every public route, used by the sitemap. */
export const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/apps", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pharmacy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/emergency", priority: 0.8, changeFrequency: "monthly" },
  { path: "/franchise", priority: 0.7, changeFrequency: "monthly" },
  { path: "/franchise/how-it-works", priority: 0.6, changeFrequency: "monthly" },
  { path: "/franchise/zones", priority: 0.7, changeFrequency: "weekly" },
  { path: "/franchise/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/join", priority: 0.7, changeFrequency: "monthly" },
  { path: "/join/doctor", priority: 0.7, changeFrequency: "monthly" },
  { path: "/join/pharmacy", priority: 0.7, changeFrequency: "monthly" },
  { path: "/join/driver", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
] as const;
