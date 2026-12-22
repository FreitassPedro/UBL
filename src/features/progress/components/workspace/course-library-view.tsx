"use client";

import { getCourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import BooksShelfPanel from "@/features/learning/components/panels/books-shelf-panel";
import DocumentsPanel from "@/features/learning/components/panels/documents-panel";
import { getSubjectResourceBundle } from "@/features/learning/lib/subject-resources";
import { useCourseWorkspaceActions } from "@/features/progress/components/workspace/course-workspace-context";
import { cn } from "@/shared/lib/utils";
import { Course } from "@/shared/types/course/course.interface";
import { BookOpen, FileText, PanelLeftOpen } from "lucide-react";
import { useMemo, useState } from "react";

interface CourseLibraryViewProps {
  course: Course;
}

export const CourseLibraryView = ({ course }: CourseLibraryViewProps) => {
  const { setMobileDrawerOpen } = useCourseWorkspaceActions();
  const theme = getCourseVisualTheme(course.slug);
  const [section, setSection] = useState<"documents" | "books">("documents");
  const [selectedStage, setSelectedStage] = useState<number>(
    course.semesters[0]?.number ?? 1,
  );

  const stageSubjects = useMemo(() => {
    const sem = course.semesters.find((s) => s.number === selectedStage);
    return sem ? sem.subjects : [];
  }, [course.semesters, selectedStage]);

  const { documents, books } = useMemo(() => {
    const stageDocs = [];
    const stageBooks = [];

    for (const subject of stageSubjects) {
      const bundle = getSubjectResourceBundle(subject);
      for (const document of bundle.documents) {
        stageDocs.push({
          document,
          subjectName: subject.name,
          subjectSlug: subject.slug,
        });
      }
      for (const book of bundle.curatedBooks) {
        stageBooks.push({
          book,
          subjectName: subject.name,
          subjectSlug: subject.slug,
        });
      }
    }

    return { documents: stageDocs, books: stageBooks };
  }, [stageSubjects]);

  return (
    <div className="min-h-0 w-full flex-1 bg-surface-primary lg:overflow-y-auto">
      <header className="border-b border-border-subtle bg-surface-secondary px-5 py-6 sm:px-8 sm:py-7">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="mb-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-tertiary px-3 py-1.5 text-xs font-medium text-zinc-200"
              >
                <PanelLeftOpen className="h-3.5 w-3.5" />
                <span>Navegação do curso</span>
              </button>
            </div>
            <p className={cn("text-xs font-medium", theme.accentText)}>
              {course.name}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Biblioteca e Leituras Técnicas
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400">
              Notas de aula estruturadas em texto e obras abertas recomendadas para cada etapa da formação.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-tertiary p-1">
            <button
              type="button"
              onClick={() => setSection("documents")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                section === "documents"
                  ? "bg-surface-elevated text-zinc-50"
                  : "text-zinc-400 hover:text-zinc-200",
              )}
            >
              <FileText className="h-3.5 w-3.5 text-ubl-blue" />
              <span>{`Textos (${documents.length})`}</span>
            </button>
            <button
              type="button"
              onClick={() => setSection("books")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                section === "books"
                  ? "bg-surface-elevated text-zinc-50"
                  : "text-zinc-400 hover:text-zinc-200",
              )}
            >
              <BookOpen className="h-3.5 w-3.5 text-ubl-green" />
              <span>{`Bibliografia (${books.length})`}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-6 sm:px-8 sm:py-8">
        {course.semesters.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border-subtle pb-4">
            {course.semesters.map((sem) => (
              <button
                key={sem.id}
                type="button"
                onClick={() => setSelectedStage(sem.number)}
                className={cn(
                  "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  selectedStage === sem.number
                    ? theme.activeTab
                    : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:text-zinc-200",
                )}
              >
                {`Etapa ${sem.number}`}
              </button>
            ))}
          </div>
        )}

        {section === "documents" ? (
          <DocumentsPanel
            key={`docs-stage-${selectedStage}`}
            entries={documents}
          />
        ) : (
          <BooksShelfPanel
            key={`books-stage-${selectedStage}`}
            entries={books}
          />
        )}
      </div>
    </div>
  );
};

export default CourseLibraryView;
