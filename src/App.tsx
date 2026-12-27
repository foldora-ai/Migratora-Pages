import MigrationPlanner, { PlannerPreview } from "@/components/MigrationPlanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DemoSection from "@/components/DemoSection";
import FAQSection from "@/components/FAQSection";
import PricingSection from "@/components/PricingSection";
import SeoHead from "@/components/SeoHead";
import { homepageFaqs } from "@/content/homepageFaqs";
import { pages, plannerSlug } from "@/content/pages";
import { absoluteUrl, product, site } from "@/config/product";
import { plannerSchema, homepageSchema, breadcrumbSchema } from "@/lib/seo";
import { useEffect } from "react";
import { loadAnalytics, trackEvent, trackPageView } from "@/lib/analytics";
import AnalyticsSection from "@/components/AnalyticsSection";

export default function App({ pathname = "/" }: { pathname?: string }) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  const page = pages[slug as keyof typeof pages];
  useEffect(() => {
    let tracked = false;
    const recordPage = () => {
      if (tracked || !loadAnalytics()) return;
      tracked = true;
      const trackedPath = page ? `/${slug}/` : slug ? "/404" : "/";
      trackPageView(trackedPath, page ? `${page.title} | Migratora` : site.title);
      trackEvent(!slug ? "homepage_viewed" : page ? "documentation_page_viewed" : "not_found_viewed", { page: trackedPath });
    };
    recordPage();
    document.addEventListener("migratora:consent-change", recordPage);
    return () => document.removeEventListener("migratora:consent-change", recordPage);
  }, [pathname, slug, page]);
  const isPlanner = slug === plannerSlug;
  if (slug && !page) return <><SeoHead title="Page not found | Migratora" description="This Migratora page could not be found." robots="noindex,follow" /><Navbar /><main className="content-page-main"><div className="container py-32"><h1 className="text-4xl font-bold">Page not found</h1><a href="/" className="mt-5 inline-block text-primary-readable">Return to Migratora</a></div></main><Footer /></>;
  const schema = page ? {
    "@context": "https://schema.org",
    "@graph": [breadcrumbSchema([{ name: "Home" }, { name: page.title, route: slug + "/" }])],
  } : homepageSchema(homepageFaqs);
  return <div className="min-h-screen bg-background">
    <SeoHead
      title={page ? `${page.title} | Migratora` : site.title}
      description={page?.description ?? site.description}
      canonical={absoluteUrl(slug ? slug + "/" : "")}
      schema={isPlanner ? plannerSchema(pages[plannerSlug], plannerSlug + "/") : schema}
    />
    <Navbar />
    {page ? <main className="content-page-main"><section className="content-hero"><div className="content-hero-inner"><div className="content-eyebrow">Migratora</div><h1 className="content-title">{page.title}</h1><p className="content-intro">{page.description}</p></div></section><article className="content-body">
      {isPlanner ? <MigrationPlanner /> : <>
        {page.sections.map(section => <section key={section.title}><h2 className="content-section-title">{section.title}</h2><p className="content-copy">{section.content}</p></section>)}<div className="content-callout"><a href="/#pricing" className="text-primary-readable underline">View pricing and availability</a></div>
      </>}
    </article></main> :
      <main><HeroSection /><FeaturesSection /><PlannerPreview /><HowItWorksSection /><AnalyticsSection event="demo_section_reached"><DemoSection /></AnalyticsSection><AnalyticsSection event="pricing_section_viewed" payload={{ price: product.price.amount, currency: product.price.currency }}><PricingSection /></AnalyticsSection><FAQSection /></main>}
    <Footer />
  </div>;
}
