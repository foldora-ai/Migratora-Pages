import { useState } from "react";
import { Download } from "lucide-react";
import { plannerSlug } from "@/content/pages";

const groups = [
  {
    title: "Applications",
    choices: ["Microsoft Office", "VS Code", "Windows Terminal", "Other applications"],
    prepare: "Locate installers and check account access for",
    restore: "Reinstall and launch these applications before restoring their preferences",
  },
  {
    title: "Files",
    choices: ["Desktop", "Documents", "Pictures", "Downloads", "Other folders"],
    prepare: "Back up these folders, including any cloud files you need offline",
    restore: "Copy these folders to the new PC and open sample files from each",
  },
  {
    title: "Browser bookmarks",
    choices: ["Edge", "Chrome", "Firefox", "Other browsers"],
    prepare: "Export each profile's bookmarks to a separate file",
    restore: "Import bookmarks into the matching profiles and test a saved link",
  },
  {
    title: "Settings",
    choices: ["App preferences", "Display", "Keyboard and language", "Printers"],
    prepare: "Export available preferences and take screenshots of the remaining settings",
    restore: "Apply your saved preferences and compare them with the old PC",
  },
];

function buildChecklist(selected: string[]) {
  const prepare = ["Check free space on the new PC and choose where to store your backup."];
  const restore: string[] = [];
  for (const group of groups) {
    const items = group.choices.filter(choice => selected.includes(choice));
    if (!items.length) continue;
    prepare.push(`${group.prepare}: ${items.join(", ")}.`);
    restore.push(`${group.restore}: ${items.join(", ")}.`);
  }
  return [
    { title: "On your old PC", tasks: prepare },
    { title: "On your new PC", tasks: restore },
    { title: "Before retiring your old PC", tasks: [
      "Use the new PC for a typical work session and check for anything missing.",
      "Confirm you can access your backup independently of the old PC.",
    ] },
  ];
}

export function PlannerPreview() {
  return <section className="container max-w-5xl py-12">
    <div className="content-callout grid items-center gap-8 md:grid-cols-2">
      <div>
        <p className="content-eyebrow">Free tool</p>
        <h2 className="content-section-title mt-3">What's coming to your new PC?</h2>
        <p className="content-copy">Pick your apps, folders, bookmarks and settings to get a Windows migration checklist you can download.</p>
        <a className="content-primary-button mt-5" href={`/${plannerSlug}/`}>Build my free checklist</a>
      </div>
      <div className="content-card bg-background">
        <h3 className="font-semibold">Sample checklist</h3>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          <li>&#9744; Back up Documents and Pictures</li>
          <li>&#9744; Export Edge bookmarks</li>
          <li>&#9744; Reinstall VS Code</li>
        </ul>
      </div>
    </div>
  </section>;
}

export default function MigrationPlanner() {
  const [selected, setSelected] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const phases = buildChecklist(selected);
  const tasks = phases.flatMap(phase => phase.tasks);
  const done = tasks.filter(task => completed.includes(task)).length;

  function toggleChoice(choice: string) {
    const next = selected.includes(choice)
      ? selected.filter(item => item !== choice)
      : [...selected, choice];
    setSelected(next);
    const remaining = buildChecklist(next).flatMap(phase => phase.tasks);
    setCompleted(completed.filter(task => remaining.includes(task)));
  }

  function exportChecklist() {
    const lines = ["Windows PC migration checklist", `${done} of ${tasks.length} complete`];
    for (const phase of phases) {
      lines.push("", phase.title);
      for (const task of phase.tasks) {
        lines.push(`[${completed.includes(task) ? "x" : " "}] ${task}`);
      }
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" }));
    link.download = "windows-migration-checklist.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return <>
    <section>
      <h2 className="content-section-title">What do you want to move?</h2>
      <p className="content-copy">Select as many items as you need. Your choices stay in this tab. Export your progress before refreshing or leaving.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {groups.map(group => <fieldset key={group.title} className="content-card min-w-0">
          <legend className="px-2 text-lg font-semibold">{group.title}</legend>
          {group.choices.map(choice => <label key={choice} className="flex cursor-pointer items-center gap-3 py-2">
            <input type="checkbox" className="h-5 w-5 accent-primary" checked={selected.includes(choice)} onChange={() => toggleChoice(choice)} />
            {choice}
          </label>)}
        </fieldset>)}
      </div>
    </section>
    <section className="content-callout">
      <h2 className="content-section-title">Your migration checklist</h2>
      <p role="status" className="mt-3 text-primary-readable">
        {selected.length ? `${done} of ${tasks.length} tasks complete` : "Select an item above to start your checklist."}
      </p>
      {selected.length > 0 && <>
        {phases.map(phase => <div key={phase.title} className="mt-6 border-t border-border pt-5">
          <h3 className="mb-2 text-lg font-semibold">{phase.title}</h3>
          {phase.tasks.map(task => <label key={task} className="flex cursor-pointer items-start gap-3 py-2">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-primary" checked={completed.includes(task)}
              onChange={event => setCompleted(event.target.checked ? [...completed, task] : completed.filter(item => item !== task))} />
            <span className={completed.includes(task) ? "text-muted-foreground line-through" : ""}>{task}</span>
          </label>)}
        </div>)}
        <button type="button" className="content-primary-button mt-6 gap-2" onClick={exportChecklist}>
          <Download size={18} aria-hidden="true" /> Export checklist (.txt)
        </button>
      </>}
    </section>
    <section>
      <h2 className="content-section-title">Ready to move your files and settings?</h2>
      <p className="content-copy">The free checklist records your choices. To transfer the data, Migratora ($29.99 once) backs up selected files, bookmarks and supported app settings on Windows x64. Reinstall programs separately.</p>
      <p className="content-copy">Before retiring your old PC, open a sample document and photo on the new one. If a copied video stops early, compare it with the original and try copying again. For a damaged original, see <a className="underline" href="https://recoverora.computoraai.com/repair-truncated-camera-mov/">how to check a cut-off camera MOV</a>.</p>
      <a href="/#pricing" className="content-primary-button mt-5">Buy Migratora</a>
    </section>
  </>;
}
