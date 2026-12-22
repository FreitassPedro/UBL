"use client";

import {
  getLessonFormatDescriptor,
  getSubjectResourceBundle,
} from "@/features/learning/lib/subject-resources";
import {
  toggleLessonBookmark,
  useLearningActivity,
} from "@/features/learning/stores/learning-activity-store";
import useUserLessonProgress from "@/features/progress/hooks/use-user-lesson-progress";
import { Input } from "@/shared/components/ui/input";
import { routes } from "@/shared/lib/routes";
import { formatDuration } from "@/shared/lib/time";
import { cn } from "@/shared/lib/utils";
import { Lesson } from "@/shared/types/course/lesson.interface";
import { Subject } from "@/shared/types/course/subject.interface";
import {
  Bookmark,
  BookOpen,
  Check,
  FileText,
  FlaskConical,
  HelpCircle,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type LessonListFilter = "all" | "pending" | "completed" | "bookmarked";

interface SubjectStudyHubProps {
  subject: Subject;
  lessons: Lesson[];
}

export const SubjectStudyHub = ({ subject, lessons }: SubjectStudyHubProps) => {
  const { progress } = useUserLessonProgress();
  const { bookmarkedLessonIds } = useLearningActivity();

  const [filter, setFilter] = useState<LessonListFilter>("all");
  const [query, setQuery] = useState("");

  const bundle = useMemo(() => getSubjectResourceBundle(subject), [subject]);

  const orderedLessons = useMemo(
    () => [...lessons].sort((a, b) => a.number - b.number),
    [lessons],
  );

  const completedSet = useMemo(
    () => new Set(progress.lessons),
    [progress.lessons],
  );
  const bookmarkedSet = useMemo(
    () => new Set(bookmarkedLessonIds),
    [bookmarkedLessonIds],
  );

  const filteredLessons = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orderedLessons.filter((lesson) => {
      if (filter === "completed" && !completedSet.has(lesson.id)) {
        return false;
      }
      if (filter === "pending" && completedSet.has(lesson.id)) {
        return false;
      }
      if (filter === "bookmarked" && !bookmarkedSet.has(lesson.id)) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return (
        lesson.name.toLowerCase().includes(needle) ||
        String(lesson.number).includes(needle)
      );
    });
  }, [bookmarkedSet, completedSet, filter, orderedLessons, query]);

  const filterButtons: ReadonlyArray<{
    id: LessonListFilter;
    label: string;
  }> = [
    { id: "all", label: "Todas" },
    { id: "pending", label: "Pendentes" },
    { id: "completed", label: "Concluídas" },
    { id: "bookmarked", label: "Salvas" },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
      <section aria-labelledby="plano-aulas" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  filter === btn.id
                    ? "border-ubl-green/60 bg-ubl-green/15 text-zinc-50"
                    : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:text-zinc-200",
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {orderedLessons.length > 6 && (
            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrar aulas..."
                className="h-8 border-border-subtle bg-surface-secondary pl-8 text-xs text-zinc-100 placeholder:text-zinc-500"
              />
            </div>
          )}
        </div>

        {filteredLessons.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-8 text-center text-sm text-zinc-400">
            Nenhuma aula corresponde ao filtro selecionado.
          </div>
        ) : (
          <div className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface-secondary">
            {filteredLessons.map((lesson) => {
              const isCompleted = completedSet.has(lesson.id);
              const isBookmarked = bookmarkedSet.has(lesson.id);
              const descriptor = getLessonFormatDescriptor(
                bundle,
                lesson.number,
                orderedLessons.length,
              );

              return (
                <div
                  key={lesson.id}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-surface-elevated sm:px-5"
                >
                  <Link
                    href={routes.lesson(lesson.id)}
                    prefetch={false}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium transition-colors",
                        isCompleted
                          ? "border-ubl-green/45 bg-ubl-green/15 text-ubl-green"
                          : "border-border-subtle bg-surface-tertiary text-zinc-400 group-hover:border-border-strong group-hover:text-zinc-200",
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        String(lesson.number).padStart(2, "0")
                      )}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <h3 className="truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                        {lesson.name}
                      </h3>
                      <p className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-400">
                        {lesson.durationSeconds ? (
                          <span className="tabular-nums">
                            {formatDuration(lesson.durationSeconds)}
                          </span>
                        ) : (
                          <span>Aula</span>
                        )}
                        {descriptor.tags.map((tag) => (
                          <span key={tag} className="inline-flex gap-2">
                            <span>·</span>
                            <span>{tag}</span>
                          </span>
                        ))}
                      </p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleLessonBookmark(lesson.id)}
                    aria-label={
                      isBookmarked ? "Remover dos salvos" : "Salvar aula"
                    }
                    aria-pressed={isBookmarked}
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors",
                      isBookmarked
                        ? "text-ubl-green"
                        : "text-zinc-500 hover:bg-surface-tertiary hover:text-zinc-200",
                    )}
                  >
                    <Bookmark
                      className={cn("h-4 w-4", isBookmarked && "fill-current")}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <aside className="space-y-4">
        <div className="space-y-3 rounded-xl border border-border-subtle bg-surface-secondary p-4">
          <h2 className="text-xs font-semibold text-zinc-200">
            Materiais complementares
          </h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            Estude além das videoaulas acessando as áreas dedicadas desta disciplina:
          </p>
          <div className="space-y-1.5 text-xs">
            <Link
              href={routes.subjectReadings(subject.slug)}
              prefetch={false}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-tertiary px-3 py-2 text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-ubl-blue" />
                <span>Leituras técnicas</span>
              </span>
              <span
                className={cn(
                  bundle.documents.length > 0
                    ? "font-mono text-zinc-400"
                    : "text-[11px] text-zinc-500",
                )}
              >
                {bundle.documents.length > 0
                  ? bundle.documents.length
                  : "Em curadoria"}
              </span>
            </Link>

            <Link
              href={routes.subjectLabs(subject.slug)}
              prefetch={false}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-tertiary px-3 py-2 text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <FlaskConical className="h-3.5 w-3.5 text-ubl-green" />
                <span>Laboratórios práticos</span>
              </span>
              <span
                className={cn(
                  bundle.labs.length > 0
                    ? "font-mono text-zinc-400"
                    : "text-[11px] text-zinc-500",
                )}
              >
                {bundle.labs.length > 0 ? bundle.labs.length : "Em curadoria"}
              </span>
            </Link>

            <Link
              href={routes.subjectQuestions(subject.slug)}
              prefetch={false}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-tertiary px-3 py-2 text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <HelpCircle className="h-3.5 w-3.5 text-ubl-purple" />
                <span>Questões de fixação</span>
              </span>
              <span
                className={cn(
                  bundle.questions.length > 0
                    ? "font-mono text-zinc-400"
                    : "text-[11px] text-zinc-500",
                )}
              >
                {bundle.questions.length > 0
                  ? bundle.questions.length
                  : "Em curadoria"}
              </span>
            </Link>

            <Link
              href={routes.subjectBooks(subject.slug)}
              prefetch={false}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-tertiary px-3 py-2 text-zinc-300 transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-ubl-green" />
                <span>Bibliografia comentada</span>
              </span>
              <span
                className={cn(
                  bundle.curatedBooks.length > 0
                    ? "font-mono text-zinc-400"
                    : "text-[11px] text-zinc-500",
                )}
              >
                {bundle.curatedBooks.length > 0
                  ? bundle.curatedBooks.length
                  : "Em curadoria"}
              </span>
            </Link>
          </div>
        </div>

        <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface-secondary p-4">
          <h2 className="text-xs font-semibold text-zinc-200">
            Pré-requisitos recomendados
          </h2>
          {subject.prerequisites.length === 0 ? (
            <p className="text-xs leading-relaxed text-zinc-400">
              Disciplina introdutória aberta — nenhum pré-requisito exigido.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {subject.prerequisites.map((prereq) => (
                <Link
                  key={prereq.id}
                  href={routes.subject(prereq.slug)}
                  prefetch={false}
                  className="rounded-md border border-border-subtle bg-surface-tertiary px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-border-strong hover:text-white"
                >
                  {prereq.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default SubjectStudyHub;
