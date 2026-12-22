const env = import.meta.env ?? (typeof process !== "undefined" ? process.env : {});

export const site = {
  name: "Migratora",
  url: (env.VITE_SITE_URL || "https://migratora.computoraai.com").replace(/\/$/, ""),
  supportEmail: env.VITE_SUPPORT_EMAIL || "support@computoraai.com",
  analyticsMeasurementId: env.VITE_GA4_MEASUREMENT_ID ?? "",
  title: "Migratora | Windows PC settings and file migration",
  description: "Back up selected Windows application settings and personal files, compare installed apps, and preview restores with Migratora.",
};

export const product = {
  productName: "Migratora",
  price: { amount: 39.99, currency: "USD", display: "$39.99", label: "Lifetime license", billing: "one-time purchase" },
  checkout: {
    enabled: false,
    paddle: {
      liveEnabled: env.VITE_PADDLE_LIVE_ENABLED === "true",
      clientToken: (env.VITE_PADDLE_LIVE_CLIENT_TOKEN ?? "").trim(),
      priceId: (env.VITE_PADDLE_LIVE_PRICE_MIGRATORA ?? "").trim(),
    },
    gumroadUrl: (env.VITE_GUMROAD_CHECKOUT_URL ?? "").trim(),
  },
  download: {
    enabled: false,
    url: (env.VITE_INSTALLER_URL ?? "").trim(),
  },
  platforms: {
    supported: ["Windows x64"],
    requirements: ["64-bit Windows PC", "Free space for encrypted archives and restored files", "Internet access for license activation and validation"],
  },
  claims: ["Installed application inventory and migration checklist", "Selective application settings backup", "Encrypted personal-file backups", "Browser bookmark HTML exports", "Restore preview and overwrite confirmation"],
};

export function absoluteUrl(route = "") {
  return new URL(route.replace(/^\//, ""), site.url + "/").href;
}

export function onProductionSite(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const configured = new URL(site.url);
    return configured.protocol === "https:" && window.location.origin === configured.origin;
  } catch {
    return false;
  }
}

export function gumroadCheckoutUrl(): string | undefined {
  if (!product.checkout.enabled || !onProductionSite()) return;
  try {
    const url = new URL(product.checkout.gumroadUrl);
    if (url.protocol !== "https:" || url.hostname !== "computora.gumroad.com" || !!url.port || !!url.username || !!url.password || !/^\/l\/[^/]+\/?$/.test(url.pathname)) return;
    url.searchParams.set("utm_source", new URL(site.url).hostname);
    url.searchParams.set("utm_medium", "referral");
    url.searchParams.set("utm_campaign", "homepage");
    url.searchParams.set("utm_content", "pricing-gumroad");
    return url.toString();
  } catch {
    return;
  }
}

export function installerDownloadUrl(): string | undefined {
  if (!product.download.enabled || (typeof window !== "undefined" && !onProductionSite())) return;
  try {
    const url = new URL(product.download.url);
    const approvedPath = /^\/foldora-ai\/Migratora-Pages\/releases\/download\/v[\w.-]+\/Migratora-[\w.-]+-win-x64\.msi$/;
    if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port || url.username || url.password || url.search || url.hash || !approvedPath.test(url.pathname)) return;
    return url.href;
  } catch {
    return;
  }
}

