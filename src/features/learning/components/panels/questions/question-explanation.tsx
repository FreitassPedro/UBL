"use client";

import { memo } from "react";

interface QuestionExplanationProps {
  explanation: string;
  source?: string;
}

export const QuestionExplanation = memo(
  ({ explanation, source }: QuestionExplanationProps) => {
    return (
      <div className="max-w-3xl space-y-2.5 rounded-lg border border-border-subtle bg-surface-tertiary p-4 text-sm leading-relaxed text-zinc-300">
        <p>
          <span className="font-semibold text-zinc-100">
            Resolução comentada:{" "}
          </span>
          <span>{explanation}</span>
        </p>

        {source && (
          <p className="text-xs text-zinc-400">
            <span className="font-medium text-zinc-300">Referência: </span>
            <span>{source}</span>
          </p>
        )}
      </div>
    );
  },
);

QuestionExplanation.displayName = "QuestionExplanation";
