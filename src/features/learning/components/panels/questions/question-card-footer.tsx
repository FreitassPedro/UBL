"use client";

import {  Flag } from "lucide-react";
import { memo } from "react";

interface QuestionCardFooterProps {
  questionId: string;
  contentKey: string;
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
    contentKey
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
      </div>
    );
  },
);

QuestionCardFooter.displayName = "QuestionCardFooter";
