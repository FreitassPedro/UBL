"use client";

import { Button } from "@/shared/components/ui/button";
import { ChevronLeft, ChevronRight, Flag } from "lucide-react";
import { memo } from "react";

interface QuestionCardFooterProps {
  questionId: string;
  contentKey: string;
  index: number;
  totalFiltered: number;
  onPrev: () => void;
  onNext: () => void;
}

const buildIssueReportUrl = (questionId: string, contentKey: string): string => {
  const title = encodeURIComponent(
    `[Questão] Revisão ou correção: ${questionId} (${contentKey})`,
  );
  const body = encodeURIComponent(
    [
      `**ID da questão:** \`${questionId}\``,
      `**Conteúdo (chave):** \`${contentKey}\``,
      "",
      "### O que precisa ser ajustado?",
      "- [ ] Enunciado ambíguo ou erro de digitação",
      "- [ ] Gabarito incorreto",
      "- [ ] Explicação ou feedback incompleto",
      "- [ ] Sugestão de fonte/referência",
      "",
      "### Detalhes",
      "Descreva brevemente o problema encontrado:",
    ].join("\n"),
  );
  return `https://github.com/Universidade-Livre/universidade/issues/new?title=${title}&body=${body}`;
};

export const QuestionCardFooter = memo(
  ({
    questionId,
    contentKey,
    index,
    totalFiltered,
    onPrev,
    onNext,
  }: QuestionCardFooterProps) => {
    const issueUrl = buildIssueReportUrl(questionId, contentKey);

    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <a
          href={issueUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <Flag className="h-3 w-3" />
          <span>Reportar erro nesta questão</span>
        </a>

        {totalFiltered > 1 && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={index === 0}
              onClick={onPrev}
              className="cursor-pointer border-border-subtle bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={index >= totalFiltered - 1}
              onClick={onNext}
              className="cursor-pointer border-border-subtle bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated"
            >
              <span>Próxima questão</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    );
  },
);

QuestionCardFooter.displayName = "QuestionCardFooter";
