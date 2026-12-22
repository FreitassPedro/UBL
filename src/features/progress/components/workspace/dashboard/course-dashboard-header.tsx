"use client";

import type { CourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import QuickStudySearch, {
  type StudySearchItem,
} from "@/features/learning/components/search/quick-study-search";
import { useCourseWorkspaceActions } from "@/features/progress/components/workspace/course-workspace-context";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import type { Course } from "@/shared/types/course/course.interface";
import { BookOpen, FlaskConical, MessagesSquare, PanelLeftOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { memo, useCallback } from "react";

interface CourseDashboardHeaderProps {
  course: Course;
  theme: CourseVisualTheme;
  searchItems: StudySearchItem[];
  practiceCount: number;
  libraryCount: number;
}

export const CourseDashboardHeader = memo(
  ({
    course,
    theme,
    searchItems,
    practiceCount,
    libraryCount,
  }: CourseDashboardHeaderProps) => {
    const { setMobileDrawerOpen } = useCourseWorkspaceActions();

    const handleOpenDrawer = useCallback(() => {
      setMobileDrawerOpen(true);
    }, [setMobileDrawerOpen]);

    return (
      <header className="relative overflow-hidden px-5 py-7 sm:px-8 sm:py-9">
        <Image
          src={theme.image}
          alt={`Capa do curso ${course.name}`}
          preload
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-surface-primary via-surface-primary/88 to-surface-primary/65" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={handleOpenDrawer}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-secondary/90 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-surface-elevated"
                >
                  <PanelLeftOpen className="h-3.5 w-3.5" />
                  <span>Navegação do curso</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium backdrop-blur-xs",
                    theme.accentPill,
                  )}
                >
                  <span
                    className={cn("h-1.5 w-1.5 rounded-full", theme.accentDot)}
                  />
                  <span>{theme.areaLabel}</span>
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {course.name}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-zinc-200/90">
                {course.description || theme.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <QuickStudySearch
                items={searchItems}
                placeholder="Buscar disciplina, leitura ou lab"
              />

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={routes.coursePractice(course.slug)}
                  prefetch={false}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-secondary/85 px-3 text-xs font-medium text-zinc-200 backdrop-blur-xs transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
                >
                  <FlaskConical
                    className={cn("h-3.5 w-3.5", theme.accentText)}
                  />
                  <span>{`Labs e questões (${practiceCount})`}</span>
                </Link>
                <Link
                  href={routes.courseLibrary(course.slug)}
                  prefetch={false}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-secondary/85 px-3 text-xs font-medium text-zinc-200 backdrop-blur-xs transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
                >
                  <BookOpen className={cn("h-3.5 w-3.5", theme.accentText)} />
                  <span>{`Biblioteca (${libraryCount})`}</span>
                </Link>
                <Link
                  href={routes.courseCommunity(course.slug)}
                  prefetch={false}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-secondary/85 px-3 text-xs font-medium text-zinc-200 backdrop-blur-xs transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-white"
                >
                  <MessagesSquare
                    className={cn("h-3.5 w-3.5", theme.accentText)}
                  />
                  <span>Fórum</span>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </header>
    );
  },
);
