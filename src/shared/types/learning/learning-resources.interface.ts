type LabDifficulty = "Iniciante" | "Intermediário" | "Avançado";
export type QuestionDifficulty = "Fácil" | "Médio" | "Difícil";
type QuestionReviewStatus = "mock" | "draft" | "reviewed";

interface SubjectDocumentSection {
  heading: string;
  body: string;
  codeOrFormula?: string;
  codeLabel?: string;
}

export interface SubjectDocument {
  id: string;
  subjectSlug: string;
  title: string;
  summary: string;
  formatLabel: string;
  readingTimeMinutes: number;
  lessonNumber?: number;
  sections: SubjectDocumentSection[];
  keyTakeaways: string[];
}

interface SubjectLabTask {
  id: string;
  instruction: string;
  hint?: string;
}

export interface SubjectLab {
  id: string;
  subjectSlug: string;
  title: string;
  summary: string;
  difficulty: LabDifficulty;
  durationMinutes: number;
  environment: string;
  lessonNumber?: number;
  objective: string;
  starterCode: string;
  tasks: SubjectLabTask[];
  deliverable: string;
}

interface SubjectQuestionOption {
  id: string;
  text: string;
  /** Optional rationale explaining why this specific distractor is wrong (or right). */
  feedback?: string;
}

export interface SubjectQuestion {
  id: string;
  /** Chave canônica do conteúdo/matéria, compartilhada entre cursos e playlists distintas (ex.: "calculo-i"). */
  contentKey: string;
  /** Conteúdo específico cobrado na questão (ex.: "Limites", "Sistemas de Numeração"). */
  content: string;
  prompt: string;
  codeContext?: string;
  codeLanguage?: string;
  difficulty: QuestionDifficulty;
  lessonNumber?: number;
  hint?: string;
  options: SubjectQuestionOption[];
  correctOptionId: string;
  explanation: string;
  source?: string;
  status: QuestionReviewStatus;
}

export interface CuratedBookRecommendation {
  id: string;
  title: string;
  authors: string;
  level: "Introdutório" | "Intermediário" | "Aprofundamento";
  whyRead: string;
  focusChapters: string;
  isOpenAccess: boolean;
  url: string;
}

export type DebateCategory =
  | "Debate Conceitual"
  | "Dúvida Técnica"
  | "Projeto Prático"
  | "Grupo de Estudo";

export interface CommunityDebateReply {
  id: string;
  authorName: string;
  authorRole?: string;
  content: string;
  createdAtLabel: string;
}

export interface CommunityDebateThread {
  id: string;
  subjectSlug: string;
  title: string;
  category: DebateCategory;
  authorName: string;
  authorRole: string;
  createdAtLabel: string;
  prompt: string;
  tags: string[];
  upvotes: number;
  replies: CommunityDebateReply[];
}

export type IsometricMotif =
  | "tensor-cube"
  | "compute-stack"
  | "code-matrices"
  | "vector-vault"
  | "agent-network"
  | "logic-gates"
  | "manifold-axes"
  | "syntax-tree";

export interface SubjectResourceBundle {
  subjectSlug: string;
  summaryDescription: string;
  motif: IsometricMotif;
  accentDomain: "computacao" | "matematica" | "ia";
  documents: SubjectDocument[];
  labs: SubjectLab[];
  questions: SubjectQuestion[];
  curatedBooks: CuratedBookRecommendation[];
  discussions: CommunityDebateThread[];
}
