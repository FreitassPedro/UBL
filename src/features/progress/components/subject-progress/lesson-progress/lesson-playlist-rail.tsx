"use client";

import LessonPlaylistPanel from "@/features/progress/components/subject-progress/lesson-progress/lesson-playlist-panel";
import LessonQuestionsSidebarPanel from "@/features/progress/components/subject-progress/lesson-progress/lesson-questions-sidebar-panel";
import { cn } from "@/shared/lib/utils";
import { Lesson } from "@/shared/types/course/lesson.interface";
import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";
import { HelpCircle, ListVideo, PanelRightClose, PanelRightOpen } from "lucide-react";

export type LessonSidebarView = "playlist" | "questions";

interface LessonPlaylistRailProps {
  subjectName: string;
  currentLesson: Lesson;
  lessons: Lesson[];
  questions: readonly SubjectQuestion[];
  completedLessonIds: ReadonlySet<string>;
  isLoading: boolean;
  isOpen: boolean;
  isFocusMode: boolean;
  activeView: LessonSidebarView;
  selectedContent: string;
  onChangeView: (view: LessonSidebarView) => void;
  onSelectContent: (content: string) => void;
  onOpen: () => void;
  onClose: () => void;
  onToggleLessonProgress: (lessonId: string) => void;
}

export const LessonPlaylistRail = ({
  subjectName,
  currentLesson,
  lessons,
  questions,
  completedLessonIds,
  isLoading,
  isOpen,
  isFocusMode,
  activeView,
  selectedContent,
  onChangeView,
  onSelectContent,
  onOpen,
  onClose,
  onToggleLessonProgress,
}: LessonPlaylistRailProps) => {
  const showPanel = isOpen && !isFocusMode;

  return (
    <aside
      aria-label={
        activeView === "playlist" ? "Playlist de aulas" : "Questões da disciplina"
      }
      className={cn(
        "hidden shrink-0 transition-[width] duration-150 ease-out lg:flex lg:flex-col",
        isFocusMode
          ? "w-0 overflow-hidden border-l-0"
          : showPanel
            ? "w-80 border-l border-border-subtle xl:w-88"
            : "w-11 border-l border-border-subtle bg-sidebar",
      )}
    >
      {showPanel && (
        <div className="flex h-full w-80 flex-col bg-sidebar xl:w-88">
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border-subtle px-3 py-2.5">
            <div
              role="tablist"
              aria-label="Alternar entre playlist e questões"
              className="grid flex-1 grid-cols-2 gap-1 rounded-lg border border-border-subtle bg-surface-tertiary p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === "playlist"}
                onClick={() => onChangeView("playlist")}
                className={cn(
                  "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
                  activeView === "playlist"
                    ? "bg-surface-elevated text-white"
                    : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                <ListVideo className="h-3.5 w-3.5 shrink-0" />
                <span>Playlist</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeView === "questions"}
                onClick={() => onChangeView("questions")}
                className={cn(
                  "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
                  activeView === "questions"
                    ? "bg-surface-elevated text-white"
                    : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Questões</span>
                {questions.length > 0 && (
                  <span className="rounded bg-surface-primary/60 px-1.5 py-0.5 font-mono text-[10px] leading-none text-zinc-300">
                    {questions.length}
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Ocultar painel lateral"
              title="Ocultar painel lateral"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface-tertiary text-zinc-400 transition-colors hover:bg-surface-elevated hover:text-white"
            >
              <PanelRightClose className="h-4 w-4" />
            </button>
          </div>

          {activeView === "playlist" ? (
            <LessonPlaylistPanel
              currentLesson={currentLesson}
              lessons={lessons}
              completedLessonIds={completedLessonIds}
              isLoading={isLoading}
              onToggleLessonProgress={onToggleLessonProgress}
              className="min-h-0 flex-1"
            />
          ) : (
            <LessonQuestionsSidebarPanel
              subjectName={subjectName}
              questions={questions}
              selectedContent={selectedContent}
              onSelectContent={onSelectContent}
              className="min-h-0 flex-1"
            />
          )}
        </div>
      )}

      {!showPanel && !isFocusMode && (
        <div className="flex h-full w-11 flex-col items-center py-3">
          <button
            type="button"
            onClick={onOpen}
            aria-label="Mostrar painel lateral"
            title="Mostrar painel lateral"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface-tertiary text-zinc-300 transition-colors hover:bg-surface-elevated hover:text-white"
          >
            <PanelRightOpen className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
};

export default LessonPlaylistRail;
