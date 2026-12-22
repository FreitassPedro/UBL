"use client";

import type { QuestionEntry } from "@/features/learning/components/panels/questions/types";
import { cn } from "@/shared/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { memo } from "react";

interface QuestionsNavigatorProps {
  entries: readonly QuestionEntry[];
  activeIndex: number;
  questionAnswers: Readonly<Record<string, string>>;
  onSelectIndex: (index: number) => void;
}

export const QuestionsNavigator = memo(
  ({
    entries,
    activeIndex,
    questionAnswers,
    onSelectIndex,
  }: QuestionsNavigatorProps) => {
    if (entries.length <= 1) {
      return null;
    }

    return (
      <div className="mb-5 flex flex-col gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-center sm:justify-between">
        <nav
          className="flex flex-wrap items-center gap-1.5"
          aria-label="Navegação entre questões"
        >
          {entries.map((item, idx) => {
            const ans = questionAnswers[item.question.id];
            const isCorrect = ans === item.question.correctOptionId;
            const isCurrent = idx === activeIndex;

            return (
              <button
                key={item.question.id}
                type="button"
                aria-label={`Ir para questão ${idx + 1}${
                  ans ? (isCorrect ? " (correta)" : " (incorreta)") : ""
                }`}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => onSelectIndex(idx)}
                className={cn(
                  "inline-flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-md border px-2 font-mono text-xs transition-colors",
                  isCurrent
                    ? "border-ubl-blue bg-ubl-blue font-semibold text-white"
                    : ans
                      ? isCorrect
                        ? "border-ubl-green/45 bg-ubl-green/15 text-ubl-green hover:bg-ubl-green/25"
                        : "border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                      : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:border-border-strong hover:text-zinc-200",
                )}
              >
                {idx + 1}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-[11px] text-zinc-500 xl:inline">
            Atalhos: A–D · Enter · ←/→
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={activeIndex === 0}
              aria-label="Questão anterior"
              onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface-tertiary text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={activeIndex >= entries.length - 1}
              aria-label="Próxima questão"
              onClick={() =>
                onSelectIndex(Math.min(entries.length - 1, activeIndex + 1))
              }
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface-tertiary text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  },
);

QuestionsNavigator.displayName = "QuestionsNavigator";
