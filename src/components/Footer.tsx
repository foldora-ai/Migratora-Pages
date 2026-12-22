import { site } from "@/config/product";
import { trackEvent } from "@/lib/analytics";
export default function Footer() {
  return <footer className="border-t border-border py-12"><div className="container">
    <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
      <a href="/" className="flex items-center gap-2 text-lg font-bold"><img src="/icon-192.png" width={32} height={32} alt="" aria-hidden="true" className="h-8 w-8 rounded-lg object-contain" />Migratora</a>
      <a href="https://computoraai.com/" className="rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">By Computora AI</a>
      <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground" aria-label="Footer navigation">
        <a href="/#features">Features</a><a href="/docs/install/">Install</a><a href="/docs/purchase/">Purchase</a><a href="/legal/terms/">Terms &amp; License</a><a href="/legal/refunds/">Refund Policy</a><a href="/legal/privacy/">Privacy Policy</a><a href="https://repairora.computoraai.com/">Repairora</a><a href="https://recoverora.computoraai.com/">Recoverora</a>
        {site.supportEmail && <a href={`mailto:${site.supportEmail}`} onClick={() => trackEvent("contact_support_clicked", { location: "footer" })}>Contact support</a>}
        <button type="button" data-migratora-privacy-open className="hover:text-foreground">Privacy Settings</button>
      </nav>
    </div><p className="mt-8 text-center text-xs text-muted-foreground">Copyright {new Date().getFullYear()} Migratora. All rights reserved.</p>
  </div></footer>;
}
