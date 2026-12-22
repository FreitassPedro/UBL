import type { StudySearchItem } from "@/features/learning/components/search/quick-study-search";
import type { CourseAggregatedResources } from "@/features/learning/lib/subject-resources";
import { routes } from "@/shared/lib/routes";

export const buildCourseSearchItems = (
  resources: CourseAggregatedResources,
): StudySearchItem[] => {
  const items: StudySearchItem[] = [];

  for (const subject of resources.subjects) {
    items.push({
      id: `mod-${subject.id}`,
      title: subject.name,
      subtitle: `${subject.lessons} aulas · Plano completo da disciplina`,
      kind: "module",
      href: routes.subject(subject.slug),
    });
  }

  for (const { subject, lab } of resources.allLabs) {
    items.push({
      id: `lab-${lab.id}`,
      title: lab.title,
      subtitle: `${subject.name} · ${lab.environment}`,
      kind: "lab",
      href: routes.subjectLabs(subject.slug),
    });
  }

  for (const { subject, document } of resources.allDocuments) {
    items.push({
      id: `doc-${document.id}`,
      title: document.title,
      subtitle: `${subject.name} · ${document.readingTimeMinutes} min de leitura`,
      kind: "document",
      href: routes.subjectReadings(subject.slug),
    });
  }

  for (const { subject, book } of resources.allBooks) {
    items.push({
      id: `book-${subject.slug}-${book.id}`,
      title: book.title,
      subtitle: `${subject.name} · ${book.authors}`,
      kind: "book",
      href: routes.subjectBooks(subject.slug),
    });
  }

  return items;
};
