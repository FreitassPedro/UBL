"use client";

import {
  toggleDocumentRead,
  useLearningActivity,
} from "@/features/learning/stores/learning-activity-store";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import { SubjectDocument } from "@/shared/types/learning/learning-resources.interface";
import { CheckCircle2, Clock3, FileText } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface DocumentEntry {
  document: SubjectDocument;
  subjectName?: string;
  subjectSlug?: string;
}

interface DocumentsPanelProps {
  entries: DocumentEntry[];
}

export const DocumentsPanel = ({ entries }: DocumentsPanelProps) => {
  const { readDocumentIds } = useLearningActivity();
  const readSet = new Set(readDocumentIds);
  const [selectedId, setSelectedId] = useState<string>(
    entries[0]?.document.id ?? "",
  );

  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-10 text-center">
        <FileText className="mx-auto mb-2.5 h-5 w-5 text-zinc-500" />
        <p className="text-sm font-medium text-zinc-200">
          Leituras técnicas em fase de curadoria
        </p>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
          Ainda não há leituras técnicas recomendadas para esta disciplina. Esta
          área está em fase de curadoria e não exibe textos genéricos.
        </p>
      </div>
    );
  }

  const activeEntry =
    entries.find((e) => e.document.id === selectedId) ?? entries[0]!;
  const { document, subjectName, subjectSlug } = activeEntry;
  const isRead = readSet.has(document.id);
  const hasMultiple = entries.length > 1;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6",
        hasMultiple && "lg:grid-cols-[260px_minmax(0,1fr)]",
      )}
    >
      {hasMultiple && (
        <aside className="space-y-2">
          <p className="px-1 text-xs font-medium text-zinc-400">
            {`Textos disponíveis (${entries.length})`}
          </p>
          <div className="max-h-[34rem] space-y-1.5 overflow-y-auto pr-1">
            {entries.map((entry) => {
              const active = entry.document.id === document.id;
              const done = readSet.has(entry.document.id);
              return (
                <button
                  key={entry.document.id}
                  type="button"
                  onClick={() => setSelectedId(entry.document.id)}
                  className={cn(
                    "flex w-full cursor-pointer flex-col gap-1 rounded-xl border px-3.5 py-3 text-left transition-colors",
                    active
                      ? "border-ubl-blue/55 bg-surface-elevated text-zinc-50"
                      : "border-border-subtle bg-surface-secondary text-zinc-400 hover:border-border-strong hover:bg-surface-elevated hover:text-zinc-200",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                    <span className="truncate">
                      {entry.subjectName ?? entry.document.formatLabel}
                    </span>
                    {done && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-ubl-green" />
                    )}
                  </div>
                  <span className="line-clamp-2 text-xs font-medium leading-snug text-zinc-100">
                    {entry.document.title}
                  </span>
                  <span className="text-[11px] tabular-nums text-zinc-500">
                    {`${entry.document.readingTimeMinutes} min`}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      <article className="rounded-xl border border-border-subtle bg-surface-secondary p-6 sm:p-8">
        <header className="flex flex-col gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-400">
              <span className="rounded-md border border-ubl-blue/35 bg-ubl-blue/12 px-2 py-0.5 font-medium text-sky-300">
                {document.formatLabel}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock3 className="h-3.5 w-3.5 text-zinc-500" />
                <span>{`${document.readingTimeMinutes} min de leitura`}</span>
              </span>
              {subjectName && subjectSlug && (
                <Link
                  href={routes.subject(subjectSlug)}
                  prefetch={false}
                  className="font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline"
                >
                  {subjectName}
                </Link>
              )}
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              {document.title}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              {document.summary}
            </p>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => toggleDocumentRead(document.id)}
            className={cn(
              "shrink-0 cursor-pointer gap-1.5",
              isRead
                ? "border-ubl-green/45 bg-ubl-green/15 text-ubl-green hover:bg-ubl-green/25"
                : "border-border-strong bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated hover:text-white",
            )}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{isRead ? "Leitura concluída" : "Marcar como lido"}</span>
          </Button>
        </header>

        <div className="mt-6 max-w-3xl space-y-6">
          {document.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h3 className="text-base font-semibold text-zinc-100">
                {section.heading}
              </h3>
              <p className="text-sm leading-7 text-zinc-300">{section.body}</p>
              {section.codeOrFormula && (
                <div className="overflow-x-auto rounded-lg border border-border-subtle bg-surface-tertiary p-4">
                  {section.codeLabel && (
                    <p className="mb-2 font-mono text-[11px] text-zinc-400">
                      {section.codeLabel}
                    </p>
                  )}
                  <pre className="font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
                    <code>{section.codeOrFormula}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}

          {document.keyTakeaways.length > 0 && (
            <div className="rounded-lg border border-border-subtle bg-surface-tertiary p-4">
              <p className="text-xs font-semibold text-zinc-200">
                Pontos-chave para revisão
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-zinc-300">
                {document.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ubl-green" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default DocumentsPanel;
