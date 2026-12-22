"use client";

import type { CourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import type { ProgressStatusFilter } from "@/features/progress/lib/course-progress";
import { cn } from "@/shared/lib/utils";
import { memo } from "react";

const STATUS_TABS: ReadonlyArray<{
  value: ProgressStatusFilter;
  label: string;
}> = [
  { value: "all", label: "Todas" },
  { value: "in_progress", label: "Em andamento" },
  { value: "completed", label: "Concluídas" },
];

const INACTIVE_FILTER_CLASS =
  "border-border-subtle bg-surface-tertiary text-zinc-400 hover:text-zinc-200";

interface CourseCurriculumFiltersProps {
  semesterNumbers: readonly number[];
  selectedSemester: number | null;
  statusFilter: ProgressStatusFilter;
  activeTabClass: CourseVisualTheme["activeTab"];
  onSelectSemester: (semesterNumber: number | null) => void;
  onSelectStatus: (status: ProgressStatusFilter) => void;
}

export const CourseCurriculumFilters = memo(
  ({
    semesterNumbers,
    selectedSemester,
    statusFilter,
    activeTabClass,
    onSelectSemester,
    onSelectStatus,
  }: CourseCurriculumFiltersProps) => (
    <div className="flex flex-col gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-center sm:justify-between">
      {semesterNumbers.length > 1 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectSemester(null)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
              selectedSemester === null ? activeTabClass : INACTIVE_FILTER_CLASS,
            )}
          >
            Todas as etapas
          </button>
          {semesterNumbers.map((semesterNumber) => {
            const isSelected = selectedSemester === semesterNumber;
            return (
              <button
                key={semesterNumber}
                type="button"
                onClick={() =>
                  onSelectSemester(isSelected ? null : semesterNumber)
                }
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  isSelected ? activeTabClass : INACTIVE_FILTER_CLASS,
                )}
              >
                {`Etapa ${semesterNumber}`}
              </button>
            );
          })}
        </div>
      ) : (
        <div />
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => onSelectStatus(tab.value)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
              statusFilter === tab.value
                ? activeTabClass
                : INACTIVE_FILTER_CLASS,
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  ),
);
