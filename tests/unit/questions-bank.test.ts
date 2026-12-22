import {
  getAllCuratedQuestionBanks,
  getCuratedQuestionsBySubjectSlug,
  resolveQuestionContentKey,
} from "@/features/learning/data/questions";
import { describe, expect, it } from "vitest";

const VALID_DIFFICULTIES = new Set(["Fácil", "Médio", "Difícil"]);
const VALID_STATUSES = new Set(["mock", "draft", "reviewed"]);

describe("curated question banks integrity", () => {
  it("contains valid, uniquely identified questions across all content keys", () => {
    const banks = getAllCuratedQuestionBanks();
    const contentKeys = Object.keys(banks);
    expect(contentKeys.length).toBeGreaterThanOrEqual(6);

    const seenIds = new Set<string>();

    for (const [contentKey, questions] of Object.entries(banks)) {
      expect(
        questions.length,
        `content ${contentKey} should not be empty`,
      ).toBeGreaterThan(0);

      for (const question of questions) {
        expect(
          seenIds.has(question.id),
          `duplicate question id: ${question.id}`,
        ).toBe(false);
        seenIds.add(question.id);

        expect(question.contentKey).toBe(contentKey);
        expect(question.content.trim().length).toBeGreaterThan(0);
        expect(question.prompt.trim().length).toBeGreaterThan(0);
        expect(question.explanation.trim().length).toBeGreaterThan(0);
        expect(VALID_DIFFICULTIES.has(question.difficulty)).toBe(true);
        expect(VALID_STATUSES.has(question.status)).toBe(true);

        expect(question.options.length).toBeGreaterThanOrEqual(2);
        const optionIds = new Set<string>();
        for (const option of question.options) {
          expect(
            optionIds.has(option.id),
            `duplicate option id ${option.id} in ${question.id}`,
          ).toBe(false);
          optionIds.add(option.id);
          expect(option.text.trim().length).toBeGreaterThan(0);
        }

        expect(
          optionIds.has(question.correctOptionId),
          `correctOptionId ${question.correctOptionId} missing in ${question.id}`,
        ).toBe(true);
      }
    }
  });

  it("shares the same question bank across distinct course playlists for the same content", () => {
    expect(resolveQuestionContentKey("calculo-i")).toBe("calculo-i");
    expect(resolveQuestionContentKey("calculo-i-matematica")).toBe("calculo-i");

    const fromComputacao = getCuratedQuestionsBySubjectSlug("calculo-i");
    const fromMatematica = getCuratedQuestionsBySubjectSlug(
      "calculo-i-matematica",
    );

    expect(fromComputacao.length).toBeGreaterThan(0);
    expect(fromMatematica).toEqual(fromComputacao);
  });

  it("shares Matemática Discreta questions with Lógica e Matemática Discreta", () => {
    expect(resolveQuestionContentKey("logica-e-matematica-discreta")).toBe(
      "matematica-discreta",
    );
    expect(
      getCuratedQuestionsBySubjectSlug("logica-e-matematica-discreta"),
    ).toEqual(getCuratedQuestionsBySubjectSlug("matematica-discreta"));
  });

  it("returns an empty array for subjects without a curated bank", () => {
    expect(getCuratedQuestionsBySubjectSlug("disciplina-inexistente")).toEqual(
      [],
    );
  });
});
