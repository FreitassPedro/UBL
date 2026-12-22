"use client";

import { getCourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import { aggregateCourseResources } from "@/features/learning/lib/subject-resources";
import { CourseCurriculumSection } from "@/features/progress/components/workspace/dashboard/course-curriculum-section";
import { CourseDashboardHeader } from "@/features/progress/components/workspace/dashboard/course-dashboard-header";
import { buildCourseSearchItems } from "@/features/progress/components/workspace/dashboard/course-search-items";
import { Separator } from "@/shared/components/ui/separator";
import { cn } from "@/shared/lib/utils";
import type { Course } from "@/shared/types/course/course.interface";
import { useMemo } from "react";

interface CourseProgressDashboardProps {
  course: Course;
}

export const CourseProgressDashboard = ({
  course,
}: CourseProgressDashboardProps) => {
  const theme = useMemo(() => getCourseVisualTheme(course.slug), [course.slug]);

  const { bundlesBySlug, searchItems, practiceCount, libraryCount } = useMemo(
    () => {
      const resources = aggregateCourseResources(course);
      return {
        bundlesBySlug: resources.bundlesBySlug,
        searchItems: buildCourseSearchItems(resources),
        practiceCount: resources.allLabs.length + resources.allQuestions.length,
        libraryCount:
          resources.allDocuments.length + resources.allBooks.length,
      };
    },
    [course],
  );

  return (
    <div className="flex w-full flex-col bg-surface-primary">
      <CourseDashboardHeader
        course={course}
        theme={theme}
        searchItems={searchItems}
        practiceCount={practiceCount}
        libraryCount={libraryCount}
      />

      <Separator
        className={cn("data-[orientation=horizontal]:h-0.5", theme.accentBar)}
      />

      <CourseCurriculumSection
        course={course}
        bundlesBySlug={bundlesBySlug}
        activeTabClass={theme.activeTab}
      />
    </div>
  );
};

export default CourseProgressDashboard;
