import { plannerSlug } from "@/content/pages";
import { motion } from "framer-motion";
export default function Navbar() {
  return <motion.nav initial={false} className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
    <div className="container flex h-16 items-center justify-between gap-1 px-3 sm:px-8">
      <a href="/" className="flex items-center gap-1 text-base sm:gap-2 sm:text-lg font-bold text-foreground"><img src="/icon-192.png" width={32} height={32} alt="" aria-hidden="true" className="h-8 w-8 rounded-lg object-contain" />Migratora</a>
      <div className="hidden items-center gap-4 lg:flex lg:gap-8">
        <a href="/#features" className="text-sm text-muted-foreground hover:text-foreground">Features</a>
        <a href="/#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">How It Works</a>
        <a href="/docs/install/" className="text-sm text-muted-foreground hover:text-foreground">Installation</a>
        <a href="/#faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</a>
      </div>
      <a href={`/${plannerSlug}/`} className="text-sm font-semibold text-primary-readable hover:underline">Free Tool</a>
      <a href="/#pricing" className="rounded-lg bg-gradient-primary px-3 sm:px-5 py-2 text-sm font-semibold text-primary-foreground">Pricing</a>
    </div>
  </motion.nav>;
}
