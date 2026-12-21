import { motion } from "framer-motion";
export default function Navbar() {
  return <motion.nav initial={false} className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
    <div className="container flex h-16 items-center justify-between">
      <a href="/" className="flex items-center gap-2 text-lg font-bold text-foreground"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-white">M</span>Migratora</a>
      <div className="hidden items-center gap-8 md:flex">
        <a href="/#features" className="text-sm text-muted-foreground hover:text-foreground">Features</a>
        <a href="/#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">How It Works</a>
        <a href="/docs/install/" className="text-sm text-muted-foreground hover:text-foreground">Installation</a>
        <a href="/#faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</a>
      </div>
      <a href="/#pricing" className="rounded-lg bg-gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Pricing</a>
    </div>
  </motion.nav>;
}
