import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Eye, ShieldCheck, WifiOff } from "lucide-react";
import { installerDownloadUrl, product } from "@/config/product";
import { trackEvent } from "@/lib/analytics";

const trustItems = [
  { icon: WifiOff, label: "Local archives" },
  { icon: Eye, label: "Preview first" },
  { icon: ShieldCheck, label: "Encrypted backup" },
  { icon: CheckCircle2, label: "One-time price" },
];

export default function HeroSection() {
  const installerUrl = installerDownloadUrl();
  return (
    <section className="relative overflow-hidden border-b border-border/60 pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(to right, hsl(var(--border) / 0.4) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.35) 1px, transparent 1px)", backgroundSize: "48px 48px", maskImage: "linear-gradient(to bottom, black, transparent 72%)" }} />
      <div className="container relative pb-16 md:pb-24">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-300" /> Windows PC migration and backup
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-7xl">
            Move to your next PC<br /><span className="text-gradient">with your setup intact</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">Migratora helps you bring selected application settings, bookmarks and personal files to your next Windows PC, with encrypted backups and a reviewable restore.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-lg font-semibold text-primary-foreground glow-shadow">See pricing <ArrowRight className="h-5 w-5" /></a>
            {installerUrl && <a href={installerUrl} onClick={() => trackEvent("platform_download_cta_clicked", { platform: "windows", location: "hero" })} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-secondary px-8 py-4 text-lg font-semibold text-white">Download for Windows</a>}
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-secondary px-8 py-4 text-lg font-semibold text-white">How it works</a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{product.price.display} one-time price · Two Windows PCs{!product.checkout.enabled && " · Coming soon"}</p>
          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-2 gap-2 text-left sm:grid-cols-4">
            {trustItems.map(item => <div key={item.label} className="flex min-h-11 items-center gap-2 rounded-md border border-border/70 bg-background/70 px-3 text-sm text-secondary-foreground"><item.icon className="h-4 w-4 shrink-0 text-primary" />{item.label}</div>)}
          </div>
        </motion.div>
        <div className="mx-auto mt-12 max-w-6xl md:mt-16">
          <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
            <img src="/evidence/backup.png" alt="Actual Migratora desktop application, Create a backup screen" className="block h-auto w-full" />
            <figcaption className="border-t border-border p-4 text-sm text-muted-foreground">Migratora desktop application — backup workspace.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
