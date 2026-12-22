"use client";

import SubjectProgressTile from "@/features/progress/components/workspace/subject-progress-tile";
import type { SemesterWithProgress } from "@/features/progress/lib/course-progress";
import { Progress } from "@/shared/components/ui/progress";
import type { SubjectResourceBundle } from "@/shared/types/learning/learning-resources.interface";
import { memo } from "react";


function SectionHeader ({ semesterEntry }: { semesterEntry: SemesterWithProgress }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-baseline gap-3">
        <h2 className="text-base font-semibold text-zinc-100 sm:text-lg">
          {`Etapa ${semesterEntry.semester.number}`}
        </h2>
        <span className="text-xs text-zinc-400">
          {`${semesterEntry.completedSubjects}/${semesterEntry.subjects.length} disciplinas concluídas`}
        </span>
      </div>

      <div className="flex items-center gap-3 sm:min-w-48">
        <Progress
          value={semesterEntry.percentage}
          className="h-1 flex-1 bg-surface-elevated"
        />
        <span className="w-9 text-right font-mono text-xs text-zinc-300">
          {`${semesterEntry.percentage}%`}
        </span>
      </div>
    </div>
  )
}
interface CourseSemesterSectionProps {
  semesterEntry: SemesterWithProgress;
  bundlesBySlug: ReadonlyMap<string, SubjectResourceBundle>;
}

export const CourseSemesterSection = memo(
  ({
    semesterEntry,
    bundlesBySlug,
  }: CourseSemesterSectionProps) => {
    const semesterNumber = semesterEntry.semester.number;

    return (
      <section id={`etapa-${semesterNumber}`} className="space-y-4">
        <SectionHeader semesterEntry={semesterEntry} />

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {semesterEntry.subjects.map((item) => {
            const bundle = bundlesBySlug.get(item.subject.slug);
            if (!bundle) {
              return null;
            }

            return (
              <SubjectProgressTile
                key={item.subject.id}
                subject={item.subject}
                bundle={bundle}
                completed={item.progress.completed}
                total={item.progress.total}
                percentage={item.progress.percentage}
                status={item.status}
              />
            );
          })}
        </div>
      </section>
    );
  },
);
