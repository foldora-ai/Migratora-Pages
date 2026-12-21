import { Check, CreditCard, ShieldCheck } from "lucide-react";
import { product } from "@/config/product";

const included = [
  "Migratora desktop app for 64-bit Windows",
  "Supported app-settings and bookmark backup",
  "Installed-application inventory and migration checklist",
  "Encrypted personal-file backup and restore",
  "Reviewable restore with explicit overwrite approval",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding border-t border-border">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">Simple <span className="text-gradient">pricing</span></h2>
          <p className="mt-4 text-muted-foreground md:text-lg">One payment. No subscription planned.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-xl border border-primary/30 bg-card p-8">
            <div className="text-sm font-semibold uppercase tracking-wide text-primary-readable">{product.price.label}</div>
            <div className="mt-4 flex items-end gap-2"><span className="text-5xl font-extrabold text-foreground">{product.price.display}</span><span className="pb-2 text-sm text-muted-foreground">USD</span></div>
            <p className="mt-3 text-sm text-muted-foreground">Proposed one-time purchase price for Migratora.</p>
            <div className="mt-8 flex flex-col gap-3">
              <button disabled className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-primary px-6 py-3 text-base font-semibold text-primary-foreground opacity-60 cursor-not-allowed"><CreditCard className="h-5 w-5" /> Get Migratora — {product.price.display}</button>
              <button disabled className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-secondary px-6 py-3 text-base font-semibold text-muted-foreground cursor-not-allowed">Checkout unavailable</button>
            </div>
            <div className="mt-6 flex items-start gap-2 text-sm text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p>Purchases will open after licensing, delivery and refund terms have been finalized.</p></div>
            <p className="mt-4 text-center text-xs text-muted-foreground"><a href="/docs/purchase/" className="underline underline-offset-4">Purchase and delivery information</a></p>
            <p className="mt-3 text-center text-xs text-muted-foreground"><a href="/docs/install/" className="underline underline-offset-4">Windows installation guide</a></p>
          </div>
          <div className="grid gap-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-xl font-semibold text-foreground">What buyers receive</h3>
              <ul className="mt-4 space-y-3">{included.map(item => <li key={item} className="flex gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6"><h3 className="text-lg font-semibold">Supported systems</h3><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{product.platforms.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}</ul></div>
              <div className="rounded-xl border border-border bg-card p-6"><h3 className="text-lg font-semibold">After purchase</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground"><li>Receive download and license instructions.</li><li>Install on a supported Windows PC.</li><li>Activate the license and begin backup.</li></ol></div>
            </div>
            <div className="rounded-xl border border-border bg-card p-6"><h3 className="text-lg font-semibold">License and refund information</h3><p className="mt-2 text-sm text-muted-foreground">Review the planned licensing and purchase support process before sales become available.</p><div className="mt-4 flex flex-wrap gap-3"><a href="/legal/terms/" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold">Terms &amp; license</a><a href="/legal/refunds/" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold">Refund information</a></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
