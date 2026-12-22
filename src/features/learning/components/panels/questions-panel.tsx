"use client";

import { QuestionCard } from "@/features/learning/components/panels/questions/question-card";
import { QuestionsEmptyState } from "@/features/learning/components/panels/questions/questions-empty-state";
import { QuestionsFilterBar } from "@/features/learning/components/panels/questions/questions-filter-bar";
import { QuestionsNavigator } from "@/features/learning/components/panels/questions/questions-navigator";
import { QuestionsStatsBar } from "@/features/learning/components/panels/questions/questions-stats-bar";
import type {
  QuestionDifficultyFilter,
  QuestionEntry,
  QuestionStats,
  QuestionStatusFilter,
} from "@/features/learning/components/panels/questions/types";
import {
  clearQuestionAnswer,
  resetQuestionAnswers,
  submitQuestionAnswer,
  useLearningActivity,
} from "@/features/learning/stores/learning-activity-store";
import { useCallback, useEffect, useMemo, useState } from "react";

interface QuestionsPanelProps {
  entries: QuestionEntry[];
  backToLessonsHref?: string;
}

const OPTION_KEYS = ["a", "b", "c", "d", "e", "f"] as const;

const isEditableElement = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    target.isContentEditable
  );
};

export const QuestionsPanel = ({
  entries,
  backToLessonsHref,
}: QuestionsPanelProps) => {
  const { questionAnswers } = useLearningActivity();
  const [difficultyFilter, setDifficultyFilter] =
    useState<QuestionDifficultyFilter>("Todas");
  const [statusFilter, setStatusFilter] = useState<QuestionStatusFilter>("all");
  const [contentFilter, setContentFilter] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pendingSelection, setPendingSelection] = useState<{
    questionId: string;
    optionId: string;
  } | null>(null);

  const contents = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const { question } of entries) {
      if (!seen.has(question.content)) {
        seen.add(question.content);
        list.push(question.content);
      }
    }
    return list;
  }, [entries]);

  const stats = useMemo<QuestionStats>(() => {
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
    const total = entries.length;
    const wrong = answered - correct;
    const pending = total - answered;
    const accuracyPercent =
      answered > 0 ? Math.round((correct / answered) * 100) : 0;

    return { total, answered, correct, wrong, pending, accuracyPercent };
  }, [entries, questionAnswers]);

  const filtered = useMemo(() => {
    return entries.filter(({ question }) => {
      if (
        difficultyFilter !== "Todas" &&
        question.difficulty !== difficultyFilter
      ) {
        return false;
      }
      if (contentFilter !== "all" && question.content !== contentFilter) {
        return false;
      }
      if (statusFilter !== "all") {
        const answer = questionAnswers[question.id];
        if (statusFilter === "pending" && answer) {
          return false;
        }
        if (
          statusFilter === "wrong" &&
          (!answer || answer === question.correctOptionId)
        ) {
          return false;
        }
        if (
          statusFilter === "correct" &&
          answer !== question.correctOptionId
        ) {
          return false;
        }
      }
      return true;
    });
  }, [difficultyFilter, entries, questionAnswers, statusFilter, contentFilter]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);
  const currentEntry = filtered[safeIndex];
  const currentQuestion = currentEntry?.question;
  const submittedOptionId = currentQuestion
    ? questionAnswers[currentQuestion.id]
    : undefined;
  const pendingOptionId =
    currentQuestion &&
      pendingSelection?.questionId === currentQuestion.id
      ? pendingSelection.optionId
      : null;

  const handleDifficultyChange = useCallback(
    (next: QuestionDifficultyFilter) => {
      setDifficultyFilter(next);
      setActiveIndex(0);
    },
    [],
  );

  const handleStatusChange = useCallback((next: QuestionStatusFilter) => {
    setStatusFilter(next);
    setActiveIndex(0);
  }, []);

  const handleContentChange = useCallback((next: string) => {
    setContentFilter(next);
    setActiveIndex(0);
  }, []);

  const handleClearFilters = useCallback(() => {
    setDifficultyFilter("Todas");
    setStatusFilter("all");
    setContentFilter("all");
    setActiveIndex(0);
  }, []);

  const handleReviewWrong = useCallback(() => {
    setDifficultyFilter("Todas");
    setContentFilter("all");
    setStatusFilter("wrong");
    setActiveIndex(0);
  }, []);

  const handleResetAll = useCallback(() => {
    resetQuestionAnswers(entries.map((item) => item.question.id));
    setPendingSelection(null);
    if (statusFilter === "wrong" || statusFilter === "correct") {
      setStatusFilter("all");
    }
    setActiveIndex(0);
  }, [entries, statusFilter]);

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!currentQuestion || questionAnswers[currentQuestion.id]) {
        return;
      }
      setPendingSelection({ questionId: currentQuestion.id, optionId });
    },
    [currentQuestion, questionAnswers],
  );

  const handleVerifyAnswer = useCallback(() => {
    if (!currentQuestion || !pendingOptionId) {
      return;
    }
    submitQuestionAnswer(currentQuestion.id, pendingOptionId);
    setPendingSelection(null);
  }, [currentQuestion, pendingOptionId]);

  const handleRetryQuestion = useCallback(() => {
    if (!currentQuestion) {
      return;
    }
    clearQuestionAnswer(currentQuestion.id);
    setPendingSelection(null);
  }, [currentQuestion]);

  const handlePrev = useCallback(() => {
    setActiveIndex((idx) => Math.max(0, idx - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((idx) => Math.min(Math.max(0, filtered.length - 1), idx + 1));
  }, [filtered.length]);

  useEffect(() => {
    if (!currentQuestion) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isEditableElement(event.target)
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "arrowleft") {
        if (safeIndex > 0) {
          event.preventDefault();
          handlePrev();
        }
        return;
      }

      if (key === "arrowright") {
        if (safeIndex < filtered.length - 1) {
          event.preventDefault();
          handleNext();
        }
        return;
      }

      if (!submittedOptionId) {
        let optionIndex = OPTION_KEYS.indexOf(
          key as (typeof OPTION_KEYS)[number],
        );
        if (optionIndex === -1 && /^[1-9]$/.test(key)) {
          optionIndex = Number(key) - 1;
        }
        if (optionIndex >= 0 && optionIndex < currentQuestion.options.length) {
          const option = currentQuestion.options[optionIndex];
          if (option) {
            event.preventDefault();
            handleSelectOption(option.id);
          }
          return;
        }
      }

      if (key === "enter") {
        const isInteractiveTarget =
          event.target instanceof HTMLElement &&
          Boolean(event.target.closest("button, a"));
        if (isInteractiveTarget) {
          return;
        }
        if (!submittedOptionId && pendingOptionId) {
          event.preventDefault();
          handleVerifyAnswer();
        } else if (submittedOptionId && safeIndex < filtered.length - 1) {
          event.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentQuestion,
    filtered.length,
    handleNext,
    handlePrev,
    handleSelectOption,
    handleVerifyAnswer,
    pendingOptionId,
    safeIndex,
    submittedOptionId,
  ]);

  if (entries.length === 0) {
    return (
      <QuestionsEmptyState
        mode="no-content"
        backToLessonsHref={backToLessonsHref}
      />
    );
  }

  return (
    <div className="space-y-4">
      <QuestionsFilterBar
        difficultyFilter={difficultyFilter}
        statusFilter={statusFilter}
        contentFilter={contentFilter}
        contents={contents}
        onDifficultyChange={handleDifficultyChange}
        onStatusChange={handleStatusChange}
        onContentChange={handleContentChange}
      />

      {!currentEntry || !currentQuestion ? (
        <QuestionsEmptyState
          mode="no-matches"
          onClearFilters={handleClearFilters}
        />
      ) : (
        <article className="rounded-xl border border-border-subtle bg-surface-secondary p-6 sm:p-7">
          <QuestionsNavigator
            entries={filtered}
            activeIndex={safeIndex}
            questionAnswers={questionAnswers}
            onSelectIndex={setActiveIndex}
          />

          <QuestionCard
            key={currentQuestion.id}
            entry={currentEntry}
            index={safeIndex}
            totalFiltered={filtered.length}
            submittedOptionId={submittedOptionId}
            pendingOptionId={pendingOptionId}
            onSelectOption={handleSelectOption}
            onVerifyAnswer={handleVerifyAnswer}
            onRetryQuestion={handleRetryQuestion}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </article>
      )}
    </div>
  );
};

export default QuestionsPanel;
