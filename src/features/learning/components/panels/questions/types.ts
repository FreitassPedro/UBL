import type {
  QuestionDifficulty,
  SubjectQuestion,
} from "@/shared/types/learning/learning-resources.interface";

export interface QuestionEntry {
  question: SubjectQuestion;
  subjectName?: string;
  subjectSlug?: string;
}

export type QuestionDifficultyFilter = "Todas" | QuestionDifficulty;
export type QuestionStatusFilter = "all" | "pending" | "wrong" | "correct";
