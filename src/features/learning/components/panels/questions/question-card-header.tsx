"use client";

import type { QuestionEntry } from "@/features/learning/components/panels/questions/types";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { memo } from "react";

interface QuestionCardHeaderProps {
  entry: QuestionEntry;
  index: number;
  totalFiltered: number;
  isAnswered: boolean;
  isCorrect: boolean;
}

export const QuestionCardHeader = memo(
  ({
    entry,
    index,
    totalFiltered,
    isAnswered,
    isCorrect,
  }: QuestionCardHeaderProps) => {
    const { question, subjectName, subjectSlug } = entry;

    return (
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
    );
  },
);

QuestionCardHeader.displayName = "QuestionCardHeader";
