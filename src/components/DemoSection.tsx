const captures = [
  { image: "migration", title: "Plan application migration", text: "Compare the captured inventory with the destination PC and copy the reinstall checklist." },
  { image: "restore", title: "Inspect and restore", text: "Open an encrypted archive, select available items and review the changes." },
  { image: "files", title: "Transfer personal files", text: "Choose Desktop, Documents, Pictures or custom folders for a separate encrypted file backup." },
];

export default function DemoSection() {
  return <section id="demo" className="section-padding border-t border-border">
    <div className="container"><div className="mx-auto max-w-3xl text-center"><h2 className="text-3xl font-bold md:text-5xl">See Migratora <span className="text-gradient">in action</span></h2><p className="mt-4 text-muted-foreground md:text-lg">Actual release-candidate screens before importing an archive or selecting folders.</p></div>
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">{captures.map(capture => <article key={capture.image} className="overflow-hidden rounded-xl border border-border bg-card"><a href={`/evidence/${capture.image}.png`}><img src={`/evidence/${capture.image}.png`} alt={`Actual Migratora ${capture.title} screen`} className="block h-auto w-full" loading="lazy" /></a><div className="p-6"><h3 className="text-xl font-semibold">{capture.title}</h3><p className="mt-2 text-sm text-muted-foreground">{capture.text}</p></div></article>)}</div>
    </div>
  </section>;
}
