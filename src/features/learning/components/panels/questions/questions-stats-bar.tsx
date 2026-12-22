"use client";

import type { QuestionStats } from "@/features/learning/components/panels/questions/types";
import { Button } from "@/shared/components/ui/button";
import { Progress } from "@/shared/components/ui/progress";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { memo } from "react";

interface QuestionsStatsBarProps {
  stats: QuestionStats;
  onReviewWrong: () => void;
  onResetAll: () => void;
}

export const QuestionsStatsBar = memo(
  ({ stats, onReviewWrong, onResetAll }: QuestionsStatsBarProps) => {
    const completionPercent =
      stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0;

    return (
      <div className="space-y-3 rounded-xl border border-border-subtle bg-surface-secondary px-5 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
            <span className="font-semibold text-zinc-100">
              {`${stats.correct}/${stats.total} acertos`}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="tabular-nums text-zinc-300">
              {stats.answered > 0
                ? `${stats.accuracyPercent}% de precisão`
                : "Nenhuma respondida"}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="tabular-nums text-zinc-400">
              {`${stats.pending} ${stats.pending === 1 ? "pendente" : "pendentes"}`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {stats.wrong > 0 && (
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={onReviewWrong}
                className="cursor-pointer border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 hover:text-amber-100"
              >
                <AlertTriangle className="h-3 w-3" />
                <span>{`Revisar erros (${stats.wrong})`}</span>
              </Button>
            )}

            {stats.answered > 0 && (
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={onResetAll}
                className="cursor-pointer border-border-strong bg-surface-tertiary text-zinc-300 hover:bg-surface-elevated hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Limpar respostas</span>
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Progress
            value={completionPercent}
            aria-label="Progresso de questões respondidas"
            className="h-1.5 flex-1 bg-surface-tertiary"
          />
          <span className="w-10 text-right font-mono text-[11px] tabular-nums text-zinc-400">
            {`${completionPercent}%`}
          </span>
        </div>
      </div>
    );
  },
);

QuestionsStatsBar.displayName = "QuestionsStatsBar";
