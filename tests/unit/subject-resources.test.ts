import { getCourseVisualTheme } from "@/features/courses/components/catalog/course-theme";
import {
  aggregateCourseResources,
  getLessonFormatDescriptor,
  getSubjectResourceBundle,
} from "@/features/learning/lib/subject-resources";
import { Course } from "@/shared/types/course/course.interface";
import { Subject } from "@/shared/types/course/subject.interface";
import { describe, expect, it } from "vitest";

const sampleAISubject: Subject = {
  id: "sub-llm",
  slug: "fundamentos-de-modelos-e-llms",
  name: "Fundamentos de Modelos e LLMs",
  description: null,
  category: "Inteligência Artificial",
  number: 1,
  lessons: 5,
  lessonsDurationSeconds: 6440,
  firstLessonId: "l-1",
  books: [
    {
      id: "b-extra",
      name: "Lista complementar de papers",
      url: "https://example.com/papers",
    },
  ],
  prerequisites: [],
  tracks: [
    {
      number: 4,
      course: {
        slug: "inteligencia-artificial",
        name: "Inteligência Artificial",
        alternativeName: "Engenharia de IA",
      },
      semester: { id: "sem-ai-3", number: 3 },
    },
  ],
};

const sampleMathSubject: Subject = {
  id: "sub-topo",
  slug: "introducao-a-topologia-geral",
  name: "Introdução a Topologia Geral",
  description: null,
  category: "Matemática",
  number: 2,
  lessons: 18,
  lessonsDurationSeconds: 21600,
  firstLessonId: "l-topo-1",
  books: [],
  prerequisites: [
    { id: "sub-an", slug: "analise-na-reta", name: "Análise na Reta", number: 1 },
  ],
  tracks: [
    {
      number: 2,
      course: {
        slug: "matematica",
        name: "Matemática",
        alternativeName: null,
      },
      semester: { id: "sem-math-5", number: 5 },
    },
  ],
};

const sampleStage1Subject: Subject = {
  id: "sub-cd",
  slug: "circuitos-digitais",
  name: "Circuitos Digitais",
  description: null,
  category: "Computação",
  number: 1,
  lessons: 93,
  lessonsDurationSeconds: 109980,
  firstLessonId: "l-cd-1",
  books: [],
  prerequisites: [],
  tracks: [
    {
      number: 1,
      course: {
        slug: "ciencia-da-computacao",
        name: "Ciência da Computação",
        alternativeName: null,
      },
      semester: { id: "sem-cc-1", number: 1 },
    },
  ],
};

describe("multimodal learning resources & integrated AI track", () => {
  it("resolves curated bundles honestly without synthetic documents or forum threads", () => {
    const bundle = getSubjectResourceBundle(sampleAISubject);

    expect(bundle.accentDomain).toBe("ia");
    expect(bundle.documents).toHaveLength(0);
    expect(bundle.discussions).toHaveLength(0);
    expect(bundle.labs.length).toBeGreaterThanOrEqual(2);
    expect(bundle.questions.length).toBeGreaterThanOrEqual(3);
    expect(
      bundle.curatedBooks.some((b) => b.url === "https://example.com/papers"),
    ).toBe(true);

    const lesson1Format = getLessonFormatDescriptor(bundle, 1, 5);
    expect(lesson1Format.hasLab).toBe(true);
    expect(lesson1Format.hasDocument).toBe(false);
    expect(lesson1Format.hasQuestions).toBe(true);
  });

  it("returns empty complementary arrays for uncurated catalog subjects", () => {
    const mathBundle = getSubjectResourceBundle(sampleMathSubject);

    expect(mathBundle.accentDomain).toBe("matematica");
    expect(mathBundle.documents).toHaveLength(0);
    expect(mathBundle.labs).toHaveLength(0);
    expect(mathBundle.questions).toHaveLength(0);
    expect(mathBundle.curatedBooks).toHaveLength(0);
    expect(mathBundle.discussions).toHaveLength(0);

    const format = getLessonFormatDescriptor(mathBundle, 1, 18);
    expect(format.tags).toEqual(["Vídeo"]);
  });

  it("attaches verified question banks to core Stage 1 subjects without fabricating docs or labs", () => {
    const cdBundle = getSubjectResourceBundle(sampleStage1Subject);

    expect(cdBundle.accentDomain).toBe("computacao");
    expect(cdBundle.questions.length).toBeGreaterThanOrEqual(5);
    expect(cdBundle.documents).toHaveLength(0);
    expect(cdBundle.labs).toHaveLength(0);
    expect(cdBundle.discussions).toHaveLength(0);
  });

  it("aggregates real resources across a course and resolves course themes", () => {
    const aiTheme = getCourseVisualTheme("inteligencia-artificial");
    expect(aiTheme.domain).toBe("ia");

    const course: Course = {
      id: "c-ai",
      slug: "inteligencia-artificial",
      name: "Inteligência Artificial",
      alternativeName: "Engenharia de IA",
      description: "Formação integrada.",
      semesters: [
        {
          id: "s-1",
          number: 1,
          subjectsDurationSeconds: 28040,
          subjects: [sampleAISubject, sampleMathSubject, sampleStage1Subject],
        },
      ],
    };

    const aggregated = aggregateCourseResources(course);
    expect(aggregated.subjects).toHaveLength(3);
    expect(aggregated.allLabs.length).toBeGreaterThanOrEqual(2);
    expect(aggregated.allDocuments).toHaveLength(0);
    expect(aggregated.allDiscussions).toHaveLength(0);
    expect(aggregated.allQuestions.length).toBeGreaterThanOrEqual(8);
    expect(aggregated.allBooks.length).toBeGreaterThanOrEqual(3);
  });
});
