"use client";

import { Button } from "@/shared/components/ui/button";
import { RotateCcw } from "lucide-react";
import { memo } from "react";

interface QuestionActionBarProps {
  isAnswered: boolean;
  hasPendingSelection: boolean;
  correctOptionId: string;
  onVerifyAnswer: () => void;
  onRetryQuestion: () => void;
}

export const QuestionActionBar = memo(
  ({
    isAnswered,
    hasPendingSelection,
    correctOptionId,
    onVerifyAnswer,
    onRetryQuestion,
  }: QuestionActionBarProps) => {
    return (
      <div className="flex max-w-3xl flex-wrap items-center gap-2.5">
        {!isAnswered ? (
          <>
            <Button
              type="button"
              size="sm"
              disabled={!hasPendingSelection}
              onClick={onVerifyAnswer}
              className="cursor-pointer bg-ubl-blue font-semibold text-white hover:bg-ubl-blue/90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Verificar resposta
            </Button>
            {!hasPendingSelection && (
              <span className="text-xs text-zinc-500">
                Selecione uma alternativa para conferir.
              </span>
            )}
          </>
        ) : (
          <>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onRetryQuestion}
              className="cursor-pointer border-border-strong bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Tentar novamente</span>
            </Button>
            <span className="text-xs font-medium text-zinc-300">
              {`Correta: ${correctOptionId.toUpperCase()}`}
            </span>
          </>
        )}
      </div>
    );
  },
);

QuestionActionBar.displayName = "QuestionActionBar";
