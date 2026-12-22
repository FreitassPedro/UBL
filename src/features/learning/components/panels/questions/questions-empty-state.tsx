"use client";

import { Button } from "@/shared/components/ui/button";
import { ArrowLeft, ExternalLink, HelpCircle } from "lucide-react";
import Link from "next/link";
import { memo } from "react";

interface QuestionsEmptyStateProps {
  mode: "no-content" | "no-matches";
  backToLessonsHref?: string;
  onBackToLessons?: () => void;
  onClearFilters?: () => void;
}

const CONTRIBUTE_ISSUE_URL =
  "https://github.com/Universidade-Livre/universidade/issues/new?title=" +
  encodeURIComponent("[Questões] Sugestão de banco de questões");

export const QuestionsEmptyState = memo(
  ({
    mode,
    backToLessonsHref,
    onBackToLessons,
    onClearFilters,
  }: QuestionsEmptyStateProps) => {
    if (mode === "no-matches") {
      return (
        <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-10 text-center">
          <HelpCircle className="mx-auto mb-2.5 h-5 w-5 text-zinc-500" />
          <p className="text-sm font-medium text-zinc-200">
            Nenhuma questão corresponde aos filtros selecionados
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Ajuste o nível, o estado ou o conteúdo para visualizar mais itens.
          </p>
          {onClearFilters && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onClearFilters}
              className="mt-4 cursor-pointer border-border-strong bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated hover:text-white"
            >
              Limpar filtros
            </Button>
          )}
        </div>
      );
    }

    return (
      <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-10 text-center">
        <HelpCircle className="mx-auto mb-3 h-6 w-6 text-zinc-500" />
        <p className="text-sm font-semibold text-zinc-100">
          Banco de questões em curadoria para esta disciplina
        </p>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
          Exibimos apenas questões verificadas tecnicamente — nenhum conteúdo
          genérico é preenchido automaticamente. Enquanto esta etapa está em
          validação, você pode acompanhar as videoaulas ou sugerir exercícios à
          comunidade.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {onBackToLessons ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onBackToLessons}
              className="cursor-pointer border-border-strong bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar às aulas</span>
            </Button>
          ) : (
            backToLessonsHref && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-border-strong bg-surface-tertiary text-zinc-200 hover:bg-surface-elevated hover:text-white"
              >
                <Link href={backToLessonsHref} prefetch={false}>
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Voltar às aulas</span>
                </Link>
              </Button>
            )
          )}

          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-ubl-blue/40 bg-ubl-blue/10 text-sky-200 hover:bg-ubl-blue/20 hover:text-white"
          >
            <a
              href={CONTRIBUTE_ISSUE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Sugerir questões no GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    );
  },
);

QuestionsEmptyState.displayName = "QuestionsEmptyState";
