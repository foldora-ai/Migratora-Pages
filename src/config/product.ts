export const site = {
  name: "Migratora",
  url: (import.meta.env?.VITE_SITE_URL ?? (typeof process !== "undefined" ? process.env.VITE_SITE_URL : undefined) ?? "https://migratora.computoraai.com").replace(/\/$/, ""),
  title: "Migratora | Windows PC settings and file migration",
  description: "Back up selected Windows application settings and personal files, compare installed apps, and preview restores with Migratora.",
};

export const product = {
  productName: "Migratora",
  price: { amount: 39.99, currency: "USD", display: "$39.99", label: "Proposed launch price", billing: "one-time purchase" },
  checkout: { enabled: false },
  platforms: {
    supported: ["Windows x64"],
    requirements: ["64-bit Windows PC", "Free space for encrypted archives and restored files", "Internet access for license activation and validation"],
  },
  claims: ["Installed application inventory and migration checklist", "Selective application settings backup", "Encrypted personal-file backups", "Browser bookmark HTML exports", "Restore preview and overwrite confirmation"],
};

export function absoluteUrl(route = "") {
  return new URL(route.replace(/^\//, ""), site.url + "/").href;
}

