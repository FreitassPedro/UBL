"use client";

import type { QuestionEntry } from "@/features/learning/components/panels/questions/types";
import { Button } from "@/shared/components/ui/button";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { memo, useState } from "react";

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
    const [showHint, setShowHint] = useState(false);

    const { question, subjectName, subjectSlug } = entry;
    const effectiveSlug = subjectSlug ?? question.contentKey;
    const isAnswered = Boolean(submittedOptionId);
    const isCorrect = submittedOptionId === question.correctOptionId;
    const selectedWrongOption =
      isAnswered && !isCorrect
        ? question.options.find((opt) => opt.id === submittedOptionId)
        : undefined;
    const issueUrl = buildIssueReportUrl(question.id, effectiveSlug);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-zinc-300">
              {`Questão ${index + 1} de ${totalFiltered}`}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="rounded-md border border-border-subtle bg-surface-tertiary px-2 py-0.5 text-zinc-300">
              {question.difficulty}
            </span>
            <span className="rounded-md border border-border-subtle bg-surface-tertiary px-2 py-0.5 text-zinc-300">
              {question.content}
            </span>
            {question.lessonNumber ? (
              <span className="font-mono text-[11px] text-zinc-500">
                {`Aula ${String(question.lessonNumber).padStart(2, "0")}`}
              </span>
            ) : null}
            {question.status === "mock" && (
              <span
                title="Questão de exemplo (mock) utilizada para validação da interface."
                className="rounded-md border border-ubl-blue/35 bg-ubl-blue/10 px-2 py-0.5 text-[11px] font-medium text-sky-300"
              >
                Exemplo · Mock
              </span>
            )}
            {question.status === "draft" && (
              <span
                title="Questão verificada tecnicamente, aguardando revisão final dos mantenedores."
                className="rounded-md border border-ubl-blue/35 bg-ubl-blue/10 px-2 py-0.5 text-[11px] font-medium text-sky-300"
              >
                Rascunho · Em revisão
              </span>
            )}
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

        {question.hint && !isAnswered && (
          <div className="max-w-3xl space-y-2">
            <button
              type="button"
              aria-expanded={showHint}
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle bg-surface-tertiary px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-border-strong hover:text-white"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-300" />
              <span>{showHint ? "Ocultar dica" : "Ver dica"}</span>
            </button>
            {showHint && (
              <p className="rounded-lg border border-amber-500/25 bg-amber-500/8 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100/90">
                {question.hint}
              </p>
            )}
          </div>
        )}

        <fieldset className="max-w-3xl space-y-2.5">
          <legend className="sr-only">Alternativas da questão</legend>
          {question.options.map((option) => {
            const isPicked = isAnswered
              ? submittedOptionId === option.id
              : pendingOptionId === option.id;
            const isRightOption = option.id === question.correctOptionId;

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
            } else if (isPicked) {
              optionStyle =
                "border-ubl-blue/70 bg-ubl-blue/15 text-white ring-1 ring-ubl-blue/35";
            }

            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                aria-pressed={isPicked}
                onClick={() => onSelectOption(option.id)}
                className={cn(
                  "flex w-full items-start gap-3.5 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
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

        <div className="flex max-w-3xl flex-wrap items-center gap-2.5">
          {!isAnswered ? (
            <>
              <Button
                type="button"
                size="sm"
                disabled={!pendingOptionId}
                onClick={onVerifyAnswer}
                className="cursor-pointer bg-ubl-blue font-semibold text-white hover:bg-ubl-blue/90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                Verificar resposta
              </Button>
              {!pendingOptionId && (
                <span className="text-xs text-zinc-500">
                  Selecione uma alternativa para conferir.
                </span>
              )}
            </>
          ) : (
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
          )}
        </div>

        {isAnswered && (
          <div className="max-w-3xl space-y-2.5 rounded-lg border border-border-subtle bg-surface-tertiary p-4 text-sm leading-relaxed text-zinc-300">
            {selectedWrongOption?.feedback && (
              <p className="rounded-md border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-100 sm:text-sm">
                <span className="font-semibold">
                  {`Sobre a alternativa ${selectedWrongOption.id.toUpperCase()}: `}
                </span>
                <span>{selectedWrongOption.feedback}</span>
              </p>
            )}

            <p>
              <span className="font-semibold text-zinc-100">
                Resolução comentada:{" "}
              </span>
              <span>{question.explanation}</span>
            </p>

            {question.source && (
              <p className="text-xs text-zinc-400">
                <span className="font-medium text-zinc-300">Referência: </span>
                <span>{question.source}</span>
              </p>
            )}
          </div>
        )}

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
      </div>
    );
  },
);

QuestionCard.displayName = "QuestionCard";
