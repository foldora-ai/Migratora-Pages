import { absoluteUrl, product, site } from "@/config/product";
export interface FaqItem { q: string; a: string }

export function organizationSchema() {
  return { "@type": "Organization", "@id": absoluteUrl("#organization"), name: site.name, url: absoluteUrl(), parentOrganization: { "@type": "Organization", name: "Computora AI", url: "https://computoraai.com/" } };
}
export function websiteSchema() {
  return { "@type": "WebSite", "@id": absoluteUrl("#website"), name: site.name, url: absoluteUrl(), publisher: { "@id": absoluteUrl("#organization") }, inLanguage: "en" };
}
export function softwareApplicationSchema() {
  return { "@type": "SoftwareApplication", "@id": absoluteUrl("#software"), name: product.productName, url: absoluteUrl(), applicationCategory: "UtilitiesApplication", operatingSystem: product.platforms.supported.join(", "), image: absoluteUrl("evidence/backup.png"), description: site.description, featureList: product.claims, publisher: { "@id": absoluteUrl("#organization") } };
}
export function homepagePageSchema() {
  return { "@type": "WebPage", "@id": absoluteUrl("#webpage"), url: absoluteUrl(), name: site.title, description: site.description, isPartOf: { "@id": absoluteUrl("#website") }, about: { "@id": absoluteUrl("#software") }, inLanguage: "en" };
}
export function faqSchema(faqs: FaqItem[]) {
  return { "@type": "FAQPage", mainEntity: faqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) };
}
export function breadcrumbSchema(items: Array<{ name: string; route?: string }>) {
  return { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.route ?? "") })) };
}
export function homepageSchema(faqs: FaqItem[]) {
  return { "@context": "https://schema.org", "@graph": [organizationSchema(), websiteSchema(), homepagePageSchema(), softwareApplicationSchema(), faqSchema(faqs)] };
}

export function plannerSchema(page: { title: string; description: string }, route: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema([{ name: "Home" }, { name: page.title, route }]),
      {
        "@type": "WebApplication",
        name: page.title,
        url: absoluteUrl(route),
        description: page.description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Windows",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  };
}
