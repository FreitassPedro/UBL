"use client";

import DocumentsPanel from "@/features/learning/components/panels/documents-panel";
import QuestionsPanel from "@/features/learning/components/panels/questions-panel";
import { getSubjectResourceBundle } from "@/features/learning/lib/subject-resources";
import LessonActionBar from "@/features/progress/components/subject-progress/lesson-progress/lesson-action-bar";
import LessonPlaylistRail, {
  type LessonSidebarView,
} from "@/features/progress/components/subject-progress/lesson-progress/lesson-playlist-rail";
import LessonStudyTabs from "@/features/progress/components/subject-progress/lesson-progress/lesson-study-tabs";
import LessonStudyToolbar from "@/features/progress/components/subject-progress/lesson-progress/lesson-study-toolbar";
import useUserLessonProgress from "@/features/progress/hooks/use-user-lesson-progress";
import { VideoPlayer } from "@/shared/components/common/video-player";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import { Lesson } from "@/shared/types/course/lesson.interface";
import { Subject } from "@/shared/types/course/subject.interface";
import { ArrowLeft, FileText, PlayCircle } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

type StageMode = "video" | "reading";

interface LessonStudyViewProps {
  subject: Subject;
  lessons: Lesson[];
  currentLesson: Lesson;
}

export const LessonStudyView = ({
  subject,
  lessons,
  currentLesson,
}: LessonStudyViewProps) => {
  const { progress, toggleUserLessonProgress, isLoading } =
    useUserLessonProgress();

  const [stageMode, setStageMode] = useState<StageMode>("video");
  const [sidebarView, setSidebarView] = useState<LessonSidebarView>("playlist");
  const [selectedContent, setSelectedContent] = useState<string>("all");
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(true);
  const [isFocusMode, setIsFocusMode] = useState(false);

  const bundle = useMemo(() => getSubjectResourceBundle(subject), [subject]);

  const orderedLessons = useMemo(
    () => [...lessons].sort((a, b) => a.number - b.number),
    [lessons],
  );

  const currentIndex = useMemo(
    () => orderedLessons.findIndex((item) => item.id === currentLesson.id),
    [orderedLessons, currentLesson.id],
  );

  const previousLesson =
    currentIndex > 0 ? orderedLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < orderedLessons.length - 1
      ? orderedLessons[currentIndex + 1]
      : null;

  const completedLessonIds = useMemo(
    () => new Set(progress.lessons),
    [progress.lessons],
  );

  const questionEntries = useMemo(
    () => bundle.questions.map((question) => ({ question })),
    [bundle.questions],
  );

  const isCurrentCompleted = completedLessonIds.has(currentLesson.id);

  const handleToggleLesson = useCallback(
    (lessonId: string) => {
      void toggleUserLessonProgress(lessonId);
    },
    [toggleUserLessonProgress],
  );

  const handleToggleCurrentCompleted = useCallback(() => {
    void toggleUserLessonProgress(currentLesson.id);
  }, [currentLesson.id, toggleUserLessonProgress]);

  const handleToggleFocusMode = useCallback(() => {
    setIsFocusMode((prev) => !prev);
  }, []);

  const handleOpenPlaylist = useCallback(() => {
    setIsPlaylistOpen(true);
  }, []);

  const handleClosePlaylist = useCallback(() => {
    setIsPlaylistOpen(false);
  }, []);

  const handleBackToLesson = useCallback(() => {
    setSidebarView("playlist");
  }, []);

  const handleOpenQuestions = useCallback(() => {
    setSidebarView("questions");
  }, []);

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col lg:overflow-y-auto">
        <LessonStudyToolbar
          subject={subject}
          isFocusMode={isFocusMode}
          onToggleFocusMode={handleToggleFocusMode}
        />

        {sidebarView === "questions" ? (
          <div className="mx-auto w-full max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-ubl-blue">
                  {selectedContent === "all"
                    ? "Todas as listas"
                    : selectedContent}
                </p>
                <h1 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                  {`Questões · ${subject.name}`}
                </h1>
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleBackToLesson}
                className="cursor-pointer border-border-strong bg-surface-secondary text-zinc-200 hover:bg-surface-elevated hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Voltar para a aula</span>
              </Button>
            </div>

            <QuestionsPanel
              key={selectedContent}
              entries={questionEntries}
              contentFilter={selectedContent}
              onContentFilterChange={setSelectedContent}
              onBackToLessons={handleBackToLesson}
            />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-5xl space-y-5 px-4 py-4 sm:px-6 sm:py-5">
            {bundle.documents.length > 0 && (
              <div className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface-secondary p-1">
                <button
                  type="button"
                  onClick={() => setStageMode("video")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                    stageMode === "video"
                      ? "bg-surface-elevated text-zinc-50"
                      : "text-zinc-400 hover:text-zinc-200",
                  )}
                >
                  <PlayCircle className="h-3.5 w-3.5 text-ubl-green" />
                  <span>Videoaula</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode("reading")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                    stageMode === "reading"
                      ? "bg-surface-elevated text-zinc-50"
                      : "text-zinc-400 hover:text-zinc-200",
                  )}
                >
                  <FileText className="h-3.5 w-3.5 text-ubl-blue" />
                  <span>Texto de apoio</span>
                </button>
              </div>
            )}

            {stageMode === "video" ? (
              <VideoPlayer key={currentLesson.id} url={currentLesson.embedUrl} />
            ) : (
              <DocumentsPanel
                entries={bundle.documents.map((document) => ({ document }))}
              />
            )}

            <LessonActionBar
              currentLesson={currentLesson}
              previousLesson={previousLesson}
              nextLesson={nextLesson}
              isCompleted={isCurrentCompleted}
              onToggleCompleted={handleToggleCurrentCompleted}
            />

            <LessonStudyTabs
              subject={subject}
              bundle={bundle}
              lessons={orderedLessons}
              currentLesson={currentLesson}
              completedLessonIds={completedLessonIds}
              isLoading={isLoading}
              onToggleLessonProgress={handleToggleLesson}
              onOpenQuestions={handleOpenQuestions}
            />
          </div>
        )}
      </div>

      <LessonPlaylistRail
        subjectName={subject.name}
        currentLesson={currentLesson}
        lessons={orderedLessons}
        questions={bundle.questions}
        completedLessonIds={completedLessonIds}
        isLoading={isLoading}
        isOpen={isPlaylistOpen}
        isFocusMode={isFocusMode}
        activeView={sidebarView}
        selectedContent={selectedContent}
        onChangeView={setSidebarView}
        onSelectContent={setSelectedContent}
        onOpen={handleOpenPlaylist}
        onClose={handleClosePlaylist}
        onToggleLessonProgress={handleToggleLesson}
      />
    </div>
  );
};

export default LessonStudyView;
