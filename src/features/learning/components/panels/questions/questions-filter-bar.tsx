"use client";

import type {
  QuestionDifficultyFilter,
  QuestionStatusFilter,
} from "@/features/learning/components/panels/questions/types";
import { cn } from "@/shared/lib/utils";
import { memo, useId } from "react";

interface QuestionsFilterBarProps {
  difficultyFilter: QuestionDifficultyFilter;
  statusFilter: QuestionStatusFilter;
  contentFilter: string;
  contents: readonly string[];
  onDifficultyChange: (next: QuestionDifficultyFilter) => void;
  onStatusChange: (next: QuestionStatusFilter) => void;
  onContentChange: (next: string) => void;
}

const DIFFICULTIES: readonly QuestionDifficultyFilter[] = [
  "Todas",
  "Fácil",
  "Médio",
  "Difícil",
];

const STATUS_OPTIONS: ReadonlyArray<{
  id: QuestionStatusFilter;
  label: string;
}> = [
  { id: "all", label: "Todas" },
  { id: "pending", label: "Pendentes" },
  { id: "wrong", label: "Errei" },
  { id: "correct", label: "Acertei" },
];

export const QuestionsFilterBar = memo(
  ({
    difficultyFilter,
    statusFilter,
    contentFilter,
    contents,
    onDifficultyChange,
    onStatusChange,
    onContentChange,
  }: QuestionsFilterBarProps) => {
    const contentSelectId = useId();

    return (
      <div className="flex flex-col gap-3 rounded-xl  lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <fieldset className="flex flex-wrap items-center gap-1.5">
            <legend className="mr-1.5 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              Nível
            </legend>
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                type="button"
                aria-pressed={difficultyFilter === diff}
                onClick={() => onDifficultyChange(diff)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  difficultyFilter === diff
                    ? "border-ubl-blue/60 bg-ubl-blue/20 text-zinc-50"
                    : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:border-border-strong hover:text-zinc-200",
                )}
              >
                {diff}
              </button>
            ))}
          </fieldset>

          <fieldset className="flex flex-wrap items-center gap-1.5">
            <legend className="mr-1.5 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              Estado
            </legend>
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={statusFilter === opt.id}
                onClick={() => onStatusChange(opt.id)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  statusFilter === opt.id
                    ? opt.id === "wrong"
                      ? "border-amber-500/50 bg-amber-500/15 text-amber-100"
                      : opt.id === "correct"
                        ? "border-ubl-green/55 bg-ubl-green/15 text-emerald-100"
                        : "border-ubl-blue/60 bg-ubl-blue/20 text-zinc-50"
                    : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:border-border-strong hover:text-zinc-200",
                )}
              >
                {opt.label}
              </button>
            ))}
          </fieldset>
        </div>

        {contents.length > 1 && (
          <div className="flex items-center gap-2">
            <label
              htmlFor={contentSelectId}
              className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-zinc-500"
            >
              Conteúdo
            </label>
            <select
              id={contentSelectId}
              value={contentFilter}
              onChange={(event) => onContentChange(event.target.value)}
              className="h-8 min-w-44 cursor-pointer rounded-lg border border-border-subtle bg-surface-tertiary px-2.5 text-xs text-zinc-200 transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="all">Todos os conteúdos</option>
              {contents.map((content) => (
                <option key={content} value={content}>
                  {content}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    );
  },
);

QuestionsFilterBar.displayName = "QuestionsFilterBar";
