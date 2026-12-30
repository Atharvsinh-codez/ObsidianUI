"use client";

import { useDeferredValue, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Command, useCommandState } from "cmdk";
import { Check, CornerDownLeft, Laptop, Moon, Search, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { componentEntries, pageEntries, readRecent, rememberRecent, scoreCommand, setupEntries, type CommandEntry } from "./command-entries";
import { GlassIcon, GlassKey, MatchedText, SelectionDrop } from "./search-parts";

const themes = [
  { id: "light", name: "Light", hint: "Light theme", icon: Sun },
  { id: "dark", name: "Dark", hint: "Dark theme", icon: Moon },
  { id: "system", name: "System", hint: "Theme that matches your device", icon: Laptop },
];

function Row({ value, name, hint, icon, end, onSelect }: {
  value: string;
  name: string;
  hint: string;
  icon: LucideIcon;
  /** Replaces the return key shown on the selected row. */
  end?: ReactNode;
  onSelect: () => void;
}) {
  const search = useCommandState(state => state.search);
  return (
    <Command.Item value={value} keywords={[name, hint]} onSelect={onSelect} aria-label={name} className="command-row">
      <GlassIcon icon={icon} />
      <span className="command-row-name"><MatchedText text={name} search={search} /></span>
      <span className="command-row-hint">{hint}</span>
      <span className="command-row-end" data-always={end ? "" : undefined}>{end ?? <CornerDownLeft aria-hidden="true" />}</span>
    </Command.Item>
  );
}

function ResultCount() {
  const count = useCommandState(state => state.filtered.count);
  const searching = useCommandState(state => Boolean(state.search.trim()));
  return (
    <span role="status">
      {searching ? `${count} ${count === 1 ? "result" : "results"}` : `${componentEntries.length} components`}
    </span>
  );
}

function EmptyResults() {
  const search = useCommandState(state => state.search.trim());
  return (
    <Command.Empty className="command-empty">
      <GlassIcon icon={Search} className="mb-2" />
      <span>Nothing matches &ldquo;{search}&rdquo;</span>
      <span>Try a component name, like slider or dashboard.</span>
    </Command.Empty>
  );
}

/** Everything inside the search dialog. Mounted fresh each time it opens. */
export function CommandPanel({ onRun }: { onRun: (command: () => void) => void }) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [recent] = useState(readRecent);
  // The glass and the input paint first. Rendering every row in the same frame stalls the opening motion.
  const rowsReady = useDeferredValue(true, false);

  const visit = (href: string) => onRun(() => {
    rememberRecent(href);
    router.push(href);
  });

  const renderEntries = (entries: CommandEntry[], prefix = "") => entries.map(entry => (
    <Row
      key={entry.href}
      value={`${prefix}${entry.name} ${entry.href}`}
      name={entry.name}
      hint={entry.hint}
      icon={entry.icon}
      onSelect={() => visit(entry.href)}
    />
  ));

  return (
    <Command label="Search components and commands" filter={scoreCommand} loop className="command-body">
      <div className="command-field">
        <Search aria-hidden="true" />
        <Command.Input value={search} onValueChange={setSearch} placeholder="Search ObsidianUI" spellCheck={false} />
        {/* Out of the tab order because the Escape key it names already does this. */}
        <DialogPrimitive.Close tabIndex={-1} aria-label="Close search" className="command-close glass-key">esc</DialogPrimitive.Close>
      </div>

      <Command.List className="command-list">
        <SelectionDrop />
        {rowsReady ? (
          <>
            <EmptyResults />
            {recent.length && !search.trim() ? <Command.Group heading="Recent">{renderEntries(recent, "recent ")}</Command.Group> : null}
            <Command.Group heading="Components">{renderEntries(componentEntries)}</Command.Group>
            <Command.Group heading="Pages">{renderEntries(pageEntries)}</Command.Group>
            <Command.Group heading="Setup">{renderEntries(setupEntries)}</Command.Group>
            <Command.Group heading="Theme">
              {themes.map(({ id, ...option }) => (
                <Row
                  key={id}
                  value={`theme ${id}`}
                  {...option}
                  end={theme === id ? <Check aria-label="Current theme" /> : undefined}
                  onSelect={() => onRun(() => setTheme(id))}
                />
              ))}
            </Command.Group>
          </>
        ) : null}
      </Command.List>

      <div className="command-footer">
        <ResultCount />
        <span className="command-shortcuts" aria-hidden="true">
          <GlassKey>↑</GlassKey><GlassKey>↓</GlassKey> Move
          <GlassKey>↵</GlassKey> Open
        </span>
      </div>
    </Command>
  );
}
