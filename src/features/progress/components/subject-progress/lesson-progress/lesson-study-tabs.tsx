"use client";

import LessonNotesPanel from "@/features/progress/components/subject-progress/lesson-progress/lesson-notes-panel";
import LessonPlaylistPanel from "@/features/progress/components/subject-progress/lesson-progress/lesson-playlist-panel";
import LessonSubjectOverview from "@/features/progress/components/subject-progress/lesson-progress/lesson-subject-overview";
import { routes } from "@/shared/lib/routes";
import { cn } from "@/shared/lib/utils";
import { Lesson } from "@/shared/types/course/lesson.interface";
import { Subject } from "@/shared/types/course/subject.interface";
import { SubjectResourceBundle } from "@/shared/types/learning/learning-resources.interface";
import {
  BookOpen,
  FileText,
  FlaskConical,
  HelpCircle,
  Layers,
  ListVideo,
  MessagesSquare,
  NotebookPen,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type StudyTab = "playlist" | "notes" | "resources";
type DesktopStudyTab = Exclude<StudyTab, "playlist">;

interface LessonStudyTabsProps {
  subject: Subject;
  bundle: SubjectResourceBundle;
  lessons: Lesson[];
  currentLesson: Lesson;
  completedLessonIds: ReadonlySet<string>;
  isLoading: boolean;
  onToggleLessonProgress: (lessonId: string) => void;
  onOpenQuestions: () => void;
}

export const LessonStudyTabs = ({
  subject,
  bundle,
  lessons,
  currentLesson,
  completedLessonIds,
  isLoading,
  onToggleLessonProgress,
  onOpenQuestions,
}: LessonStudyTabsProps) => {
  const [desktopTab, setDesktopTab] = useState<DesktopStudyTab>("notes");
  const [mobileTab, setMobileTab] = useState<StudyTab>("playlist");

  const studyTabs: ReadonlyArray<{
    id: DesktopStudyTab;
    label: string;
    icon: typeof Layers;
  }> = [
    { id: "notes", label: "Caderno desta aula", icon: NotebookPen },
    {
      id: "resources",
      label: "Materiais e pré-requisitos",
      icon: Layers,
    },
  ];

  const availableResourceLinks = [
    {
      href: routes.subjectReadings(subject.slug),
      label: "Leituras técnicas",
      count: bundle.documents.length,
      icon: FileText,
      iconClassName: "text-ubl-blue",
    },
    {
      href: routes.subjectLabs(subject.slug),
      label: "Laboratórios práticos",
      count: bundle.labs.length,
      icon: FlaskConical,
      iconClassName: "text-ubl-green",
    },
    {
      href: routes.subjectBooks(subject.slug),
      label: "Bibliografia recomendada",
      count: bundle.curatedBooks.length,
      icon: BookOpen,
      iconClassName: "text-ubl-green",
    },
    {
      href: routes.subjectCommunity(subject.slug),
      label: "Fórum da disciplina",
      count: bundle.discussions.length,
      icon: MessagesSquare,
      iconClassName: "text-ubl-blue",
    },
  ].filter((item) => item.count > 0);

  const renderResourcesOverview = () => (
    <div className="space-y-4">
      {availableResourceLinks.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {availableResourceLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface-secondary p-4 text-xs transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <span className="inline-flex items-center gap-2 font-medium text-zinc-200">
                  <Icon className={cn("h-4 w-4", item.iconClassName)} />
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-zinc-400">{item.count}</span>
              </Link>
            );
          })}
        </div>
      )}

      <LessonSubjectOverview subject={subject} />
    </div>
  );

  const renderContent = (tab: DesktopStudyTab) => {
    switch (tab) {
      case "notes":
        return (
          <LessonNotesPanel
            key={currentLesson.id}
            lessonId={currentLesson.id}
            lessonName={currentLesson.name}
          />
        );
      case "resources":
        return renderResourcesOverview();
    }
  };

  return (
    <section aria-label="Apoio da aula" className="pb-8">
      <div
        role="tablist"
        aria-label="Seções da aula"
        className="mb-4 flex items-center gap-1 overflow-x-auto border-b border-border-subtle pb-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === "playlist"}
          onClick={() => setMobileTab("playlist")}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors lg:hidden",
            mobileTab === "playlist"
              ? "bg-surface-elevated text-white"
              : "text-zinc-400 hover:bg-surface-secondary hover:text-zinc-200",
          )}
        >
          <ListVideo className="h-3.5 w-3.5" />
          <span>Aulas</span>
          <span className="rounded bg-surface-tertiary px-1.5 py-0.5 font-mono text-[10px]">
            {lessons.length}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenQuestions}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-surface-secondary hover:text-zinc-200 lg:hidden"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Questões</span>
          {bundle.questions.length > 0 && (
            <span className="rounded bg-surface-tertiary px-1.5 py-0.5 font-mono text-[10px]">
              {bundle.questions.length}
            </span>
          )}
        </button>

        {studyTabs.map((tab) => {
          const Icon = tab.icon;
          const isSelectedDesktop = desktopTab === tab.id;
          const isSelectedMobile = mobileTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelectedDesktop}
              onClick={() => {
                setDesktopTab(tab.id);
                setMobileTab(tab.id);
              }}
              className={cn(
                "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                isSelectedMobile
                  ? "bg-surface-elevated text-white lg:bg-transparent lg:text-zinc-400"
                  : "text-zinc-400 hover:bg-surface-secondary hover:text-zinc-200",
                isSelectedDesktop && "lg:bg-surface-elevated lg:text-white",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:hidden">
        {mobileTab === "playlist" ? (
          <LessonPlaylistPanel
            currentLesson={currentLesson}
            lessons={lessons}
            completedLessonIds={completedLessonIds}
            isLoading={isLoading}
            onToggleLessonProgress={onToggleLessonProgress}
            className="max-h-[32rem] overflow-hidden rounded-xl border border-border-subtle"
          />
        ) : (
          renderContent(mobileTab)
        )}
      </div>

      <div className="hidden lg:block">{renderContent(desktopTab)}</div>
    </section>
  );
};

export default LessonStudyTabs;
