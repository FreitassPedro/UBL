"use client";

import { CourseCurriculumFilters } from "@/features/progress/components/workspace/dashboard/course-curriculum-filters";
import { CourseSemesterSection } from "@/features/progress/components/workspace/dashboard/course-semester-section";
import useUserSubjectLessonProgress from "@/features/progress/hooks/use-user-subject-lesson-progress";
import {
  buildCourseProgressSummary,
  filterCourseProgressSemesters,
  type ProgressStatusFilter,
} from "@/features/progress/lib/course-progress";
import { Button } from "@/shared/components/ui/button";
import type { Course } from "@/shared/types/course/course.interface";
import type { SubjectResourceBundle } from "@/shared/types/learning/learning-resources.interface";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

interface StageParamSyncProps {
  validSemesterNumbers: ReadonlySet<number>;
  onSync: (semesterNumber: number | null, hasEtapaParam: boolean) => void;
}

const StageParamSync = ({
  validSemesterNumbers,
  onSync,
}: StageParamSyncProps) => {
  const searchParams = useSearchParams();
  const rawEtapa = searchParams.get("etapa");

  useEffect(() => {
    if (!rawEtapa) {
      onSync(null, false);
      return;
    }

    const parsedStage = Number(rawEtapa);
    onSync(
      Number.isInteger(parsedStage) && validSemesterNumbers.has(parsedStage)
        ? parsedStage
        : null,
      true,
    );
  }, [onSync, rawEtapa, validSemesterNumbers]);

  return null;
};

interface CourseCurriculumSectionProps {
  course: Course;
  bundlesBySlug: ReadonlyMap<string, SubjectResourceBundle>;
  activeTabClass: string;
}

/**
 * Owns stage/status filter state and URL sync so toggling filters never
 * rerenders the dashboard header, banner, search bar, or navigation links.
 */
export const CourseCurriculumSection = memo(
  ({
    course,
    bundlesBySlug,
    activeTabClass,
  }: CourseCurriculumSectionProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const { getSubjectLessonProgress } = useUserSubjectLessonProgress();

    const [selectedSemester, setSelectedSemester] = useState<number | null>(
      null,
    );
    const [hasEtapaParam, setHasEtapaParam] = useState<boolean>(false);
    const [statusFilter, setStatusFilter] =
      useState<ProgressStatusFilter>("all");

    const { semesterNumbers, validSemesterNumbers } = useMemo(() => {
      const numbers = course.semesters
        .map((semester) => semester.number)
        .sort((a, b) => a - b);
      return {
        semesterNumbers: numbers,
        validSemesterNumbers: new Set(numbers),
      };
    }, [course.semesters]);

    const handleSyncStageParam = useCallback(
      (semesterNumber: number | null, hasParam: boolean) => {
        setSelectedSemester(semesterNumber);
        setHasEtapaParam(hasParam);
      },
      [],
    );

    const selectSemester = useCallback(
      (semesterNumber: number | null) => {
        setSelectedSemester(semesterNumber);
        if (semesterNumber === null && hasEtapaParam) {
          router.replace(pathname, { scroll: false });
        }
      },
      [hasEtapaParam, pathname, router],
    );

    const handleResetFilters = useCallback(() => {
      setStatusFilter("all");
      selectSemester(null);
    }, [selectSemester]);

    const summary = useMemo(
      () => buildCourseProgressSummary(course, getSubjectLessonProgress),
      [course, getSubjectLessonProgress],
    );

    const filteredSemesters = useMemo(
      () =>
        filterCourseProgressSemesters(summary.semesters, {
          status: statusFilter,
          semesterNumber: selectedSemester,
          query: "",
        }),
      [summary.semesters, statusFilter, selectedSemester],
    );

    return (
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-6 sm:px-8 sm:py-8">
        <Suspense fallback={null}>
          <StageParamSync
            validSemesterNumbers={validSemesterNumbers}
            onSync={handleSyncStageParam}
          />
        </Suspense>

        <CourseCurriculumFilters
          semesterNumbers={semesterNumbers}
          selectedSemester={selectedSemester}
          statusFilter={statusFilter}
          activeTabClass={activeTabClass}
          onSelectSemester={selectSemester}
          onSelectStatus={setStatusFilter}
        />

        {filteredSemesters.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-subtle bg-surface-secondary p-10 text-center">
            <p className="text-sm font-medium text-zinc-200">
              Nenhuma disciplina encontrada para este filtro
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleResetFilters}
              className="mt-3 cursor-pointer border-border-strong bg-surface-tertiary text-zinc-100"
            >
              Mostrar todas as disciplinas
            </Button>
          </div>
        ) : (
          <div className="space-y-9">
            {filteredSemesters.map((semesterEntry) => (
              <CourseSemesterSection
                key={semesterEntry.semester.id}
                semesterEntry={semesterEntry}
                bundlesBySlug={bundlesBySlug}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);
