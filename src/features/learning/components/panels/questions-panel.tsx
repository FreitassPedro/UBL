"use client";

import {
  resetQuestionAnswers,
  submitQuestionAnswer,
  useLearningActivity,
} from "@/features/learning/stores/learning-activity-store";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import {
  QuestionDifficulty,
  SubjectQuestion,
} from "@/shared/types/learning/learning-resources.interface";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

interface QuestionEntry {
  question: SubjectQuestion;
  subjectName?: string;
  subjectSlug?: string;
}

interface QuestionsPanelProps {
  entries: QuestionEntry[];
}

const DIFFICULTIES: ReadonlyArray<"Todas" | QuestionDifficulty> = [
  "Todas",
  "Fundamento",
  "Aplicação",
  "Desafio",
];

export const QuestionsPanel = ({ entries }: QuestionsPanelProps) => {
  const { questionAnswers } = useLearningActivity();
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "Todas" | QuestionDifficulty
  >("Todas");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(
    () =>
      selectedDifficulty === "Todas"
        ? entries
        : entries.filter(
            (entry) => entry.question.difficulty === selectedDifficulty,
          ),
    [entries, selectedDifficulty],
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const { question } of entries) {
      const userAnswer = questionAnswers[question.id];
      if (userAnswer) {
        answered += 1;
        if (userAnswer === question.correctOptionId) {
          correct += 1;
        }
      }
    }
    return { answered, correct, total: entries.length };
  }, [entries, questionAnswers]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);
  const currentEntry = filtered[safeIndex];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-secondary px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <span className="font-semibold text-zinc-100">
            {`${stats.correct} acertos em ${stats.answered} respondidas`}
          </span>
          <span className="text-zinc-500">·</span>
          <span className="text-zinc-400">
            {`${stats.total} questões no banco`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => {
                setSelectedDifficulty(diff);
                setActiveIndex(0);
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                selectedDifficulty === diff
                  ? "border-ubl-blue/60 bg-ubl-blue/20 text-zinc-50"
                  : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:text-zinc-200",
              )}
            >
              {diff}
            </button>
          ))}

          {stats.answered > 0 && (
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() =>
                resetQuestionAnswers(entries.map((e) => e.question.id))
              }
              className="ml-1 cursor-pointer border-border-strong bg-surface-tertiary text-zinc-300 hover:bg-surface-elevated"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Limpar respostas</span>
            </Button>
          )}
        </div>
      </div>

      {!currentEntry ? (
        <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-10 text-center">
          <HelpCircle className="mx-auto mb-2.5 h-5 w-5 text-zinc-500" />
          <p className="text-sm font-medium text-zinc-200">
            Nenhuma questão encontrada neste nível
          </p>
        </div>
      ) : (
        <article className="rounded-xl border border-border-subtle bg-surface-secondary p-6 sm:p-7">
          {filtered.length > 1 && (
            <div className="mb-5 flex flex-wrap items-center gap-1.5 border-b border-border-subtle pb-4">
              {filtered.map((item, idx) => {
                const ans = questionAnswers[item.question.id];
                const ok = ans === item.question.correctOptionId;
                const isCurrent = idx === safeIndex;

                return (
                  <button
                    key={item.question.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "inline-flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-md border px-2 font-mono text-xs transition-colors",
                      isCurrent
                        ? "border-ubl-blue bg-ubl-blue font-semibold text-white"
                        : ans
                          ? ok
                            ? "border-ubl-green/45 bg-ubl-green/15 text-ubl-green"
                            : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                          : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:border-border-strong hover:text-zinc-200",
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}

          {(() => {
            const { question, subjectName, subjectSlug } = currentEntry;
            const selectedOptionId = questionAnswers[question.id];
            const isAnswered = Boolean(selectedOptionId);
            const isCorrect = selectedOptionId === question.correctOptionId;

            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-zinc-300">
                      {`Questão ${safeIndex + 1} de ${filtered.length}`}
                    </span>
                    <span>·</span>
                    <span className="rounded-md border border-border-subtle bg-surface-tertiary px-2 py-0.5 text-zinc-300">
                      {question.difficulty}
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

                  {isAnswered && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-medium",
                        isCorrect ? "text-ubl-green" : "text-amber-400",
                      )}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Correta</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Incorreta — confira a resolução</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-zinc-50 sm:text-lg">
                  {question.prompt}
                </h3>

                {question.codeContext && (
                  <pre className="mt-4 overflow-x-auto rounded-lg border border-border-subtle bg-surface-tertiary p-3.5 font-mono text-xs text-zinc-200">
                    <code>{question.codeContext}</code>
                  </pre>
                )}

                <div className="mt-5 max-w-3xl space-y-2.5">
                  {question.options.map((option) => {
                    const isPicked = selectedOptionId === option.id;
                    const isRightOption =
                      option.id === question.correctOptionId;

                    let optionStyle =
                      "border-border-subtle bg-surface-tertiary text-zinc-200 hover:border-border-strong hover:bg-surface-elevated";
                    if (isAnswered) {
                      if (isRightOption) {
                        optionStyle =
                          "border-ubl-green/55 bg-ubl-green/12 text-emerald-100";
                      } else if (isPicked) {
                        optionStyle =
                          "border-amber-500/50 bg-amber-500/10 text-amber-100";
                      } else {
                        optionStyle =
                          "border-border-subtle bg-surface-tertiary/50 text-zinc-500";
                      }
                    }

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          submitQuestionAnswer(question.id, option.id)
                        }
                        className={cn(
                          "flex w-full cursor-pointer items-start gap-3.5 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                          optionStyle,
                        )}
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs uppercase">
                          {option.id}
                        </span>
                        <span className="leading-relaxed">{option.text}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-5 max-w-3xl rounded-lg border border-border-subtle bg-surface-tertiary p-4 text-sm leading-relaxed text-zinc-300">
                    <span className="font-semibold text-zinc-100">
                      Resolução comentada:{" "}
                    </span>
                    <span>{question.explanation}</span>
                  </div>
                )}

                {filtered.length > 1 && (
                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={safeIndex === 0}
                      onClick={() =>
                        setActiveIndex((idx) => Math.max(0, idx - 1))
                      }
                      className="cursor-pointer border-border-subtle bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Anterior</span>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={safeIndex >= filtered.length - 1}
                      onClick={() =>
                        setActiveIndex((idx) =>
                          Math.min(filtered.length - 1, idx + 1),
                        )
                      }
                      className="cursor-pointer border-border-subtle bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated"
                    >
                      <span>Próxima questão</span>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            );
          })()}
        </article>
      )}
    </div>
  );
};

export default QuestionsPanel;
