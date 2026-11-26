import { site } from "@/data/content";

// Use the deployed Azure address by default, including builds outside GitHub Actions.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
const parsedUrl = new URL(configuredUrl);

if (!["http:", "https:"].includes(parsedUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
}

export const siteUrl = parsedUrl.origin;
