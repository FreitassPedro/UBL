"use client";

import { cn } from "@/shared/lib/utils";
import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";
import { memo } from "react";

interface QuestionOptionsListProps {
  options: SubjectQuestion["options"];
  correctOptionId: string;
  submittedOptionId: string | undefined;
  pendingOptionId: string | null;
  isAnswered: boolean;
  onSelectOption: (optionId: string) => void;
}


export const QuestionOptionsList = memo(
  ({
    options,
    correctOptionId,
    submittedOptionId,
    pendingOptionId,
    isAnswered,
    onSelectOption,
  }: QuestionOptionsListProps) => {
    return (
      <fieldset className=" space-y-2.5">
        <legend className="sr-only">Alternativas da questão</legend>
        {options.map((option) => {
          const isPicked = isAnswered
            ? submittedOptionId === option.id
            : pendingOptionId === option.id;
          const isRightOption = option.id === correctOptionId;

          let optionStyle =
            "text-zinc-200 hover:border-border-strong hover:bg-surface-elevated";

          if (isAnswered) {
            if (isRightOption) {
              optionStyle =
                "border-ubl-green/50 bg-ubl-green/12 text-emerald-100";
            } else if (isPicked) {
              optionStyle =
                "border-amber-500/50 bg-amber-500/10 text-amber-100";
            } else {
              optionStyle =
                "border-border-subtle bg-surface-tertiary/50 text-zinc-500";
            }
          } else if (isPicked) {
            optionStyle = "text-white ring-1 bg-surface-elevated/60 ring-foreground/35";
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={isAnswered}
              aria-pressed={isPicked}
              onClick={() => onSelectOption(option.id)}
              className={cn(
                "flex w-full items-start gap-3.5 rounded-lg px-4 py-3 text-left text-sm transition-colors",
                isAnswered ? "cursor-default" : "cursor-pointer",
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
      </fieldset>
    );
  },
);

QuestionOptionsList.displayName = "QuestionOptionsList";
