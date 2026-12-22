import { algebraLinearIQuestions } from "@/features/learning/data/questions/algebra-linear-i.questions";
import { calculoIQuestions } from "@/features/learning/data/questions/calculo-i.questions";
import { circuitosDigitaisQuestions } from "@/features/learning/data/questions/circuitos-digitais.questions";
import { estruturasDeDadosQuestions } from "@/features/learning/data/questions/estruturas-de-dados.questions";
import { iaQuestionsBySlug } from "@/features/learning/data/questions/ia-llms.questions";
import { matematicaDiscretaQuestions } from "@/features/learning/data/questions/matematica-discreta.questions";
import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

// Canonical question banks indexed by content key rather than a single course playlist.
// Multiple course tracks with different playlists share the same bank via alias mapping.
const QUESTION_BANKS_BY_CONTENT: Readonly<Record<string, SubjectQuestion[]>> = {
  "calculo-i": calculoIQuestions,
  "circuitos-digitais": circuitosDigitaisQuestions,
  "matematica-discreta": matematicaDiscretaQuestions,
  "estruturas-de-dados": estruturasDeDadosQuestions,
  "algebra-linear-i": algebraLinearIQuestions,
  ...iaQuestionsBySlug,
};

const CONTENT_KEY_BY_SUBJECT_SLUG: Readonly<Record<string, string>> = {
  "calculo-i-matematica": "calculo-i",
  "calculo-ii-matematica": "calculo-ii",
  "calculo-iii-matematica": "calculo-iii",
  "geometria-analitica-matematica": "geometria-analitica",
  "logica-e-matematica-discreta": "matematica-discreta",
};

export const resolveQuestionContentKey = (subjectSlug: string): string =>
  CONTENT_KEY_BY_SUBJECT_SLUG[subjectSlug] ?? subjectSlug;

export const getCuratedQuestionsBySubjectSlug = (
  subjectSlug: string,
): SubjectQuestion[] =>
  QUESTION_BANKS_BY_CONTENT[resolveQuestionContentKey(subjectSlug)] ?? [];

export const getAllCuratedQuestionBanks = (): Readonly<
  Record<string, SubjectQuestion[]>
> => QUESTION_BANKS_BY_CONTENT;
