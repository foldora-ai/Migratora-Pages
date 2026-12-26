import { motion } from "framer-motion";
import { Brain, CalendarDays, Eye, FileText, FolderTree, ShieldCheck, Tags, WifiOff } from "lucide-react";

const features = [
  { icon: FolderTree, title: "Application inventory", desc: "Discover installed applications from Windows registry and current-user MSIX entries." },
  { icon: FileText, title: "Migration checklist", desc: "Compare the source inventory with the destination PC and copy a checklist of missing apps or version differences." },
  { icon: Tags, title: "Supported app preferences", desc: "Select eligible settings for Windows Terminal, VS Code Stable, Git and Notepad++." },
  { icon: ShieldCheck, title: "Encrypted archives", desc: "Protect selected backup contents with a password and store archives locally." },
  { icon: Eye, title: "Review before restoring", desc: "Inspect archive items and preview supported profile changes before confirming writes." },
  { icon: CalendarDays, title: "Personal files", desc: "Choose folders for encrypted file backup and restore selected files to a chosen destination." },
  { icon: Brain, title: "Browser bookmarks", desc: "Include eligible HTTPS bookmarks from Chrome, Edge or Firefox HTML exports." },
  { icon: WifiOff, title: "Local workflow", desc: "Create and inspect archives on your Windows PC." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding">
      <div className="container">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Migration features that keep you in control
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground md:text-lg">
            Bring selected preferences, bookmarks and personal files across to your next PC.
          </p>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl border border-border bg-gradient-card p-7 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <nav aria-label="Migration guides" className="mt-8 flex flex-wrap justify-center gap-6 text-primary-readable underline">
          <a href="/guides/transfer-windows-terminal-settings/">Move Windows Terminal settings to a new PC</a>
          <a href="/alternatives/cloneapp/">Compare Migratora with a CloneApp workflow</a>
          <a href="https://foldoraai.com/">Organize and rename files after the transfer with Foldora AI</a>
        </nav>
      </div>
    </section>
  );
};

export default FeaturesSection;

