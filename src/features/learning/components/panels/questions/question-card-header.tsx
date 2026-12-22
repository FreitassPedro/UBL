"use client";

import type { QuestionEntry } from "@/features/learning/components/panels/questions/types";
import { routes } from "@/shared/lib/routes";

import Link from "next/link";
import { memo } from "react";

interface QuestionCardHeaderProps {
  entry: QuestionEntry;
  index: number;
  totalFiltered: number;
}

export const QuestionCardHeader = memo(
  ({
    entry,
    index,
    totalFiltered,
  }: QuestionCardHeaderProps) => {
    const { question, subjectName, subjectSlug } = entry;

    return (
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-zinc-300">
            {`Questão ${index + 1} de ${totalFiltered}`}
          </span>
          <span className="text-zinc-600">·</span>
          <span className="rounded-md border border-border-subtle bg-surface-tertiary px-2 py-0.5 text-zinc-400">
            {question.difficulty}
          </span>
          <span className="rounded-md border border-border-subtle bg-surface-tertiary px-2 py-0.5 text-zinc-400">
            {question.content}
          </span>

          {question.status === "mock" && (
            <span
              title="Questão de exemplo (mock) utilizada para validação da interface."
              className="rounded-md border-ubl-blue/35 bg-ubl-blue/10 px-2 py-0.5 text-[11px] font-medium text-sky-300"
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

        
      </div>
    );
  },
);

QuestionCardHeader.displayName = "QuestionCardHeader";
