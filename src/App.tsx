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
import { pages } from "@/content/pages";
import { absoluteUrl, site } from "@/config/product";
import { homepageSchema, breadcrumbSchema } from "@/lib/seo";

export default function App({ pathname = "/" }: { pathname?: string }) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  const page = pages[slug as keyof typeof pages];
  if (slug && !page) return <><Navbar /><main className="content-page-main"><div className="container py-32"><h1 className="text-4xl font-bold">Page not found</h1><a href="/" className="mt-5 inline-block text-primary-readable">Return to Migratora</a></div></main><Footer /></>;
  return <div className="min-h-screen bg-background">
    <SeoHead title={page ? `${page.title} | Migratora` : site.title} description={page?.description ?? site.description} canonical={absoluteUrl(slug ? slug + "/" : "")} schema={page ? { "@context": "https://schema.org", "@graph": [breadcrumbSchema([{ name: "Home" }, { name: page.title, route: slug + "/" }])] } : homepageSchema(homepageFaqs)} />
    <Navbar />
    {page ? <main className="content-page-main"><section className="content-hero"><div className="content-hero-inner"><div className="content-eyebrow">Migratora</div><h1 className="content-title">{page.title}</h1><p className="content-intro">{page.description}</p></div></section><article className="content-body">{page.sections.map(section => <section key={section.title}><h2 className="content-section-title">{section.title}</h2><p className="content-copy">{section.content}</p></section>)}<div className="content-callout"><a href="/#pricing" className="text-primary-readable underline">View pricing and availability</a></div></article></main> :
      <main><HeroSection /><FeaturesSection /><HowItWorksSection /><DemoSection /><PricingSection /><FAQSection /></main>}
    <Footer />
  </div>;
}
