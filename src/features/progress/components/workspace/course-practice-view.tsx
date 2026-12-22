"use client";

import { getCourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import LabsPanel from "@/features/learning/components/panels/labs-panel";
import QuestionsPanel from "@/features/learning/components/panels/questions-panel";
import { getSubjectResourceBundle } from "@/features/learning/lib/subject-resources";
import { useCourseWorkspaceActions } from "@/features/progress/components/workspace/course-workspace-context";
import { cn } from "@/shared/lib/utils";
import { Course } from "@/shared/types/course/course.interface";
import { FlaskConical, HelpCircle, PanelLeftOpen } from "lucide-react";
import { useMemo, useState } from "react";

interface CoursePracticeViewProps {
  course: Course;
}

export const CoursePracticeView = ({ course }: CoursePracticeViewProps) => {
  const { setMobileDrawerOpen } = useCourseWorkspaceActions();
  const theme = getCourseVisualTheme(course.slug);
  const [selectedStage, setSelectedStage] = useState<"all" | number>("all");

  const stageSubjects = useMemo(() => {
    if (selectedStage === "all") {
      const seen = new Set<string>();
      const list = [];
      for (const sem of course.semesters) {
        for (const subject of sem.subjects) {
          if (!seen.has(subject.id)) {
            seen.add(subject.id);
            list.push(subject);
          }
        }
      }
      return list;
    }
    const sem = course.semesters.find((s) => s.number === selectedStage);
    return sem ? sem.subjects : [];
  }, [course.semesters, selectedStage]);

  const { labs, questions } = useMemo(() => {
    const stageLabs = [];
    const stageQuestions = [];

    for (const subject of stageSubjects) {
      const bundle = getSubjectResourceBundle(subject);
      for (const lab of bundle.labs) {
        stageLabs.push({
          lab,
          subjectName: subject.name,
          subjectSlug: subject.slug,
        });
      }
      for (const question of bundle.questions) {
        stageQuestions.push({
          question,
          subjectName: subject.name,
          subjectSlug: subject.slug,
        });
      }
    }

    return { labs: stageLabs, questions: stageQuestions };
  }, [stageSubjects]);

  const [section, setSection] = useState<"labs" | "questions">(() =>
    questions.length > 0 || labs.length === 0 ? "questions" : "labs",
  );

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
              Questões e Laboratórios
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400">
              Visualize todo o banco verificado do curso ou filtre por etapa curricular para praticar retenção conceitual.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-tertiary p-1">
            <button
              type="button"
              onClick={() => setSection("questions")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                section === "questions"
                  ? "bg-surface-elevated text-zinc-50"
                  : "text-zinc-400 hover:text-zinc-200",
              )}
            >
              <HelpCircle className="h-3.5 w-3.5 text-ubl-blue" />
              <span>{`Questões (${questions.length})`}</span>
            </button>
            <button
              type="button"
              onClick={() => setSection("labs")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                section === "labs"
                  ? "bg-surface-elevated text-zinc-50"
                  : "text-zinc-400 hover:text-zinc-200",
              )}
            >
              <FlaskConical className="h-3.5 w-3.5 text-ubl-green" />
              <span>{`Laboratórios (${labs.length})`}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-6 sm:px-8 sm:py-8">
        {course.semesters.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border-subtle pb-4">
            <button
              type="button"
              onClick={() => setSelectedStage("all")}
              className={cn(
                "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                selectedStage === "all"
                  ? theme.activeTab
                  : "border-border-subtle bg-surface-tertiary text-zinc-400 hover:text-zinc-200",
              )}
            >
              Todas as etapas
            </button>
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

        {section === "labs" ? (
          <LabsPanel key={`labs-stage-${selectedStage}`} entries={labs} />
        ) : (
          <QuestionsPanel
            key={`questions-stage-${selectedStage}`}
            entries={questions}
          />
        )}
      </div>
    </div>
  );
};

export default CoursePracticeView;
