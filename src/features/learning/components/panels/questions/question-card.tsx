"use client";

import { QuestionActionBar } from "@/features/learning/components/panels/questions/question-action-bar";
import { QuestionCardFooter } from "@/features/learning/components/panels/questions/question-card-footer";
import { QuestionCardHeader } from "@/features/learning/components/panels/questions/question-card-header";
import { QuestionExplanation } from "@/features/learning/components/panels/questions/question-explanation";
import { QuestionOptionsList } from "@/features/learning/components/panels/questions/question-options-list";
import type { QuestionEntry } from "@/features/learning/components/panels/questions/types";
import { memo } from "react";

interface QuestionCardProps {
  entry: QuestionEntry;
  index: number;
  totalFiltered: number;
  submittedOptionId: string | undefined;
  pendingOptionId: string | null;
  onSelectOption: (optionId: string) => void;
  onVerifyAnswer: () => void;
  onRetryQuestion: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const QuestionCard = memo(
  ({
    entry,
    index,
    totalFiltered,
    submittedOptionId,
    pendingOptionId,
    onSelectOption,
    onVerifyAnswer,
    onRetryQuestion,
    onPrev,
    onNext,
  }: QuestionCardProps) => {
    const { question, subjectSlug } = entry;
    const effectiveSlug = subjectSlug ?? question.contentKey;
    const isAnswered = Boolean(submittedOptionId);
    const isCorrect = submittedOptionId === question.correctOptionId;

    return (
      <div className="space-y-5">
        <QuestionCardHeader
          entry={entry}
          index={index}
          totalFiltered={totalFiltered}
          isAnswered={isAnswered}
          isCorrect={isCorrect}
        />

        <h3 className="max-w-3xl text-base font-medium leading-relaxed text-zinc-50 sm:text-lg">
          {question.prompt}
        </h3>

        {question.codeContext && (
          <div className="max-w-3xl overflow-hidden rounded-lg border border-border-subtle bg-surface-tertiary">
            {question.codeLanguage && (
              <div className="border-b border-border-subtle px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wide text-zinc-500">
                {question.codeLanguage}
              </div>
            )}
            <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{question.codeContext}</code>
            </pre>
          </div>
        )}

        <QuestionOptionsList
          options={question.options}
          correctOptionId={question.correctOptionId}
          submittedOptionId={submittedOptionId}
          pendingOptionId={pendingOptionId}
          isAnswered={isAnswered}
          onSelectOption={onSelectOption}
        />

        <QuestionActionBar
          isAnswered={isAnswered}
          hasPendingSelection={Boolean(pendingOptionId)}
          correctOptionId={question.correctOptionId}
          onVerifyAnswer={onVerifyAnswer}
          onRetryQuestion={onRetryQuestion}
        />

        {isAnswered && (
          <QuestionExplanation
            explanation={question.explanation}
            source={question.source}
          />
        )}

        <QuestionCardFooter
          questionId={question.id}
          contentKey={effectiveSlug}
          index={index}
          totalFiltered={totalFiltered}
          onPrev={onPrev}
          onNext={onNext}
        />
      </div>
    );
  },
);

QuestionCard.displayName = "QuestionCard";
