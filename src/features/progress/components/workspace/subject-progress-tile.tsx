import type { ProgressStatusFilter } from "@/features/progress/lib/course-progress";
import { Progress } from "@/shared/components/ui/progress";
import { routes } from "@/shared/lib/routes";
import { formatDuration } from "@/shared/lib/time";
import { cn } from "@/shared/lib/utils";
import type { Subject } from "@/shared/types/course/subject.interface";
import type { SubjectResourceBundle } from "@/shared/types/learning/learning-resources.interface";
import { CheckCircle2, ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import { memo } from "react";
import SubjectIsometricArt from "./dashboard/subjectIsometricArt";

interface SubjectProgressTileProps {
  subject: Subject;
  bundle: SubjectResourceBundle;
  completed: number;
  total: number;
  percentage: number;
  status: Exclude<ProgressStatusFilter, "all">;
}

const BORDER_CLASS_BY_STATUS: Record<
  Exclude<ProgressStatusFilter, "all">,
  string
> = {
  completed:
    "border-ubl-green/40 bg-surface-secondary hover:border-ubl-green/70 hover:bg-surface-elevated",
  in_progress:
    "border-ubl-blue/45 bg-surface-secondary hover:border-ubl-blue/75 hover:bg-surface-elevated",
  not_started:
    "border-border-subtle bg-surface-secondary hover:border-border-strong hover:bg-surface-elevated",
};

const PERCENT_CLASS_BY_STATUS: Record<
  Exclude<ProgressStatusFilter, "all">,
  string
> = {
  completed: "text-ubl-green",
  in_progress: "text-sky-300",
  not_started: "text-zinc-500",
};

export const SubjectProgressTile = memo(
  ({
    subject,
    bundle,
    completed,
    total,
    percentage,
    status,

  }: SubjectProgressTileProps) => {
    const resourceParts: string[] = [];
    if (bundle.documents.length > 0) {
      resourceParts.push(
        `${bundle.documents.length} ${bundle.documents.length === 1 ? "texto" : "textos"}`,
      );
    }
    if (bundle.labs.length > 0) {
      resourceParts.push(
        `${bundle.labs.length} ${bundle.labs.length === 1 ? "lab" : "labs"}`,
      );
    }
    if (bundle.questions.length > 0) {
      resourceParts.push(
        `${bundle.questions.length} ${bundle.questions.length === 1 ? "questão" : "questões"}`,
      );
    }

    return (
      <Link
        href={routes.subject(subject.slug)}
        prefetch={false}
        className={cn(
          "group flex flex-col overflow-hidden rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          BORDER_CLASS_BY_STATUS[status],
        )}
      >
        <SubjectIsometricArt
          motif={bundle.motif}
          domain={bundle.accentDomain}
          className="h-28 w-full shrink-0 border-b border-border-subtle"
        />

        <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">

              <h3 className="text-base font-semibold leading-snug text-zinc-100 group-hover:text-white">
                {subject.name}
              </h3>
              <span
                className={cn(
                  "inline-flex items-center gap-1 font-mono text-xs font-medium",
                  PERCENT_CLASS_BY_STATUS[status],
                )}
              >
                {status === "completed" && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-ubl-green" />
                )}
                <span>{`${percentage}%`}</span>
              </span>
            </div>

            <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
              {bundle.summaryDescription}
            </p>
          </div>

          <div className="space-y-3">
            <Progress value={percentage} className="h-1 bg-surface-tertiary" />

            <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="tabular-nums text-zinc-300">
                  {`${completed}/${total} aulas`}
                </span>
                {subject.lessonsDurationSeconds > 0 ? (
                  <span className="inline-flex items-center gap-1 text-zinc-400">
                    <Clock className="h-3 w-3 text-zinc-500" />
                    <span>{formatDuration(subject.lessonsDurationSeconds)}</span>
                  </span>
                ) : null}
                {resourceParts.length > 0 && (
                  <span className="text-zinc-500">
                    {`· ${resourceParts.join(" · ")}`}
                  </span>
                )}
              </div>

              <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-200" />
            </div>
          </div>
        </div>
      </Link>
    );
  },
);

export default SubjectProgressTile;
