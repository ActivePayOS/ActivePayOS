"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import type { Toolkit, ToolkitAction, ToolkitSection } from "@/data/toolkits/types";
import {
  parseToolkitProgress, readToolkitProgress, subscribeToolkitProgress,
  toolkitProgressKey, writeToolkitProgress,
} from "@/lib/profile/toolkit-progress";

function sectionId(section: ToolkitSection) {
  return ("id" in section && section.id) || section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ResourceLink({ action, card = false }: { action: ToolkitAction; card?: boolean }) {
  const external = action.href.startsWith("https://");
  const className = card
    ? "block rounded-2xl border p-4 hover:bg-gray-50 transition"
    : "inline-block text-sm font-medium underline underline-offset-4 hover:text-gray-600";
  const content = <>
    <span>{action.label}{external ? <span aria-hidden="true"> ↗</span> : null}</span>
    {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    {card && action.note ? <span className="mt-1 block text-sm font-normal text-gray-600">{action.note}</span> : null}
  </>;
  return external
    ? <a href={action.href} target="_blank" rel="noopener noreferrer" className={className} title={action.note}>{content}</a>
    : <Link href={action.href} className={className}>{content}</Link>;
}

export default function ToolkitPage({ toolkit }: { toolkit: Toolkit }) {
  const storageKey = toolkitProgressKey(toolkit.slug);
  const raw = useSyncExternalStore(subscribeToolkitProgress, () => readToolkitProgress(storageKey), () => "{}");
  const checked = useMemo(() => parseToolkitProgress(raw), [raw]);
  const tasks = toolkit.sections.flatMap(section => section.type === "checklist" ? section.items : []);
  const done = tasks.filter(task => checked[task.id]).length;
  const total = tasks.length;
  const pct = total ? Math.round(done / total * 100) : 0;

  function toggle(id: string) {
    const latest = parseToolkitProgress(readToolkitProgress(storageKey));
    writeToolkitProgress(storageKey, { ...latest, [id]: !latest[id] });
  }

  function renderSection(section: ToolkitSection) {
    const id = sectionId(section);
    return <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 rounded-3xl border bg-white p-5 shadow-sm sm:p-6">
      <h2 id={`${id}-heading`} className="text-lg font-semibold">{section.title}</h2>
      {section.type === "text" ? <p className="mt-2 text-gray-600">{section.text}</p> : null}
      {section.type === "bullets" ? <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">{section.items.map(item => <li key={item}>{item}</li>)}</ul> : null}
      {section.type === "actions" ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{section.actions.map(action => <ResourceLink key={action.href + action.label} action={action} card />)}</div> : null}
      {section.type === "checklist" ? <ul className="mt-5 space-y-6">
        {section.items.map(task => <li key={task.id} className="flex items-start gap-3">
          <input type="checkbox" id={`${toolkit.slug}-${task.id}`} checked={checked[task.id] === true}
            onChange={() => toggle(task.id)} className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-gray-900" />
          <div className="min-w-0 space-y-2">
            <label htmlFor={`${toolkit.slug}-${task.id}`} className={`block cursor-pointer font-medium ${checked[task.id] ? "text-gray-500 line-through" : "text-gray-900"}`}>{task.text}</label>
            <p className="text-sm leading-6 text-gray-600">{task.detail}</p>
            {task.links?.length ? <ul className="flex flex-wrap gap-x-5 gap-y-2">{task.links.map(action => <li key={action.href}><ResourceLink action={action} /></li>)}</ul> : null}
          </div>
        </li>)}
      </ul> : null}
    </section>;
  }

  return <main className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
    <header className="space-y-5">
      <Link href="/toolkits" className="text-sm font-medium text-gray-600 hover:underline">← All toolkits</Link>
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{toolkit.title}</h1>
        <p className="mt-2 max-w-3xl text-gray-600">{toolkit.subtitle}</p>
      </div>
      <nav aria-label="Toolkit steps" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
        {toolkit.sections.map(section => <a key={sectionId(section)} href={`#${sectionId(section)}`} className="underline underline-offset-4">{section.title}</a>)}
      </nav>
      {total ? <div className="rounded-3xl border bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-gray-700" role="status">{done} of {total} steps complete</p>
          <button type="button" onClick={() => writeToolkitProgress(storageKey, {})} className="text-sm text-gray-600 underline underline-offset-4">Reset progress</button>
        </div>
        <div role="progressbar" aria-label="Toolkit progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full rounded-full bg-gray-900 transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-xs leading-5 text-gray-500">Check off completed steps or those that do not apply. Progress is saved in this browser when storage is available. External resources open in a new tab.</p>
      </div> : null}
    </header>
    {toolkit.sections.map(renderSection)}
    <div className="flex flex-wrap gap-5 text-sm font-medium">
      <Link href="/toolkits" className="underline underline-offset-4">Explore other toolkits</Link>
      <Link href="/budget" className="underline underline-offset-4">Open your budget</Link>
      <Link href="/resources" className="underline underline-offset-4">More official resources</Link>
    </div>
  </main>;
}
