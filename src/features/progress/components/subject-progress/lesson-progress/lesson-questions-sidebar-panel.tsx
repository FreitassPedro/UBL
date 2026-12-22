"use client";

import {
  resetQuestionAnswers,
  useLearningActivity,
} from "@/features/learning/stores/learning-activity-store";
import { Progress } from "@/shared/components/ui/progress";
import { cn } from "@/shared/lib/utils";
import type {
  QuestionDifficulty,
  SubjectQuestion,
} from "@/shared/types/learning/learning-resources.interface";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { memo, useMemo } from "react";

interface ContentListSummary {
  content: string;
  total: number;
  answered: number;
  correct: number;
  difficultyLabel: QuestionDifficulty;
}

interface LessonQuestionsSidebarPanelProps {
  subjectName: string;
  questions: readonly SubjectQuestion[];
  selectedContent: string;
  onSelectContent: (content: string) => void;
  className?: string;
}

const DIFFICULTY_RANK: Readonly<Record<QuestionDifficulty, number>> = {
  Fácil: 1,
  Médio: 2,
  Difícil: 3,
};

const pickPredominantDifficulty = (
  items: readonly SubjectQuestion[],
): QuestionDifficulty => {
  const counts = new Map<QuestionDifficulty, number>();
  for (const item of items) {
    counts.set(item.difficulty, (counts.get(item.difficulty) ?? 0) + 1);
  }
  let best: QuestionDifficulty = "Fácil";
  let bestCount = -1;
  for (const [difficulty, count] of counts.entries()) {
    if (
      count > bestCount ||
      (count === bestCount && DIFFICULTY_RANK[difficulty] < DIFFICULTY_RANK[best])
    ) {
      best = difficulty;
      bestCount = count;
    }
  }
  return best;
};

export const LessonQuestionsSidebarPanel = memo(
  ({
    subjectName,
    questions,
    selectedContent,
    onSelectContent,
    className,
  }: LessonQuestionsSidebarPanelProps) => {
    const { questionAnswers } = useLearningActivity();

    const { totalAnswered, totalCorrect, completionPercent, contentLists } =
      useMemo(() => {
        let answered = 0;
        let correct = 0;
        const grouped = new Map<string, SubjectQuestion[]>();

        for (const question of questions) {
          const userAnswer = questionAnswers[question.id];
          if (userAnswer) {
            answered += 1;
            if (userAnswer === question.correctOptionId) {
              correct += 1;
            }
          }
          const existing = grouped.get(question.content);
          if (existing) {
            existing.push(question);
          } else {
            grouped.set(question.content, [question]);
          }
        }

        const lists: ContentListSummary[] = [];
        for (const [content, items] of grouped.entries()) {
          let listAnswered = 0;
          let listCorrect = 0;
          for (const item of items) {
            const ans = questionAnswers[item.id];
            if (ans) {
              listAnswered += 1;
              if (ans === item.correctOptionId) {
                listCorrect += 1;
              }
            }
          }
          lists.push({
            content,
            total: items.length,
            answered: listAnswered,
            correct: listCorrect,
            difficultyLabel: pickPredominantDifficulty(items),
          });
        }

        const percent =
          questions.length > 0
            ? Math.round((answered / questions.length) * 100)
            : 0;

        return {
          totalAnswered: answered,
          totalCorrect: correct,
          completionPercent: percent,
          contentLists: lists,
        };
      }, [questions, questionAnswers]);

    const handleResetAll = () => {
      resetQuestionAnswers(questions.map((q) => q.id));
    };

    return (
      <div className={cn("flex min-h-0 flex-col bg-sidebar", className)}>
        <div className="shrink-0 space-y-3 border-b border-border-subtle px-4 py-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold tracking-tight text-zinc-100">
              {`Questões · ${subjectName}`}
            </h3>
            <span className="shrink-0 text-xs font-semibold tabular-nums text-zinc-200">
              {`${totalCorrect} / ${questions.length}`}
            </span>
          </div>

          <Progress
            value={completionPercent}
            aria-label="Progresso de questões respondidas"
            className="h-1.5 bg-surface-tertiary"
          />

          <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
            <span className="tabular-nums">
              {`${totalAnswered} ${totalAnswered === 1 ? "respondida" : "respondidas"}`}
            </span>
            {totalAnswered > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex cursor-pointer items-center gap-1 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Limpar</span>
              </button>
            )}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {questions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-subtle px-4 py-8 text-center">
              <p className="text-xs font-medium text-zinc-300">
                Nenhuma questão disponível
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                Esta disciplina ainda não possui listas de exercícios no banco.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="px-1 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                Listas por conteúdo
              </p>

              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    aria-current={selectedContent === "all" ? "true" : undefined}
                    onClick={() => onSelectContent("all")}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors",
                      selectedContent === "all"
                        ? "border-ubl-blue/60 bg-ubl-blue/15 text-white"
                        : "border-border-subtle bg-surface-secondary text-zinc-300 hover:border-border-strong hover:bg-surface-elevated hover:text-white",
                    )}
                  >
                    <span className="font-medium">Todos os conteúdos</span>
                    <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                      {`${totalAnswered}/${questions.length}`}
                    </span>
                  </button>
                </li>

                {contentLists.map((item) => {
                  const isSelected = selectedContent === item.content;
                  const isComplete = item.answered >= item.total;

                  return (
                    <li key={item.content}>
                      <button
                        type="button"
                        aria-current={isSelected ? "true" : undefined}
                        onClick={() => onSelectContent(item.content)}
                        className={cn(
                          "flex w-full cursor-pointer flex-col gap-1 rounded-lg border px-3 py-2.5 text-left transition-colors",
                          isSelected
                            ? "border-ubl-blue/60 bg-ubl-blue/15 text-white"
                            : "border-border-subtle bg-surface-secondary text-zinc-300 hover:border-border-strong hover:bg-surface-elevated hover:text-white",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-medium">
                            {item.content}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-400">
                            {isComplete && (
                              <CheckCircle2 className="h-3 w-3 text-ubl-green" />
                            )}
                            <span>{`${item.answered}/${item.total}`}</span>
                          </span>
                        </div>
                        <span className="text-[11px] text-zinc-500">
                          {`Nível ${item.difficultyLabel} · ${item.total} ${item.total === 1 ? "questão" : "questões"}`}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  },
);

LessonQuestionsSidebarPanel.displayName = "LessonQuestionsSidebarPanel";

export default LessonQuestionsSidebarPanel;
