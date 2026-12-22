import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const matematicaDiscretaQuestions: SubjectQuestion[] = [
  {
    id: "md-log-01",
    contentKey: "matematica-discreta",
    content: "Lógica Proposicional",
    difficulty: "Fácil",
    lessonNumber: 2,
    hint: "A contrapositiva de p → q é ¬q → ¬p, e ambas sempre possuem o mesmo valor-verdade.",
    prompt:
      "Considere a proposição: 'Se n é par, então n² é par'. Qual das sentenças abaixo corresponde exatamente à sua contrapositiva?",
    options: [
      {
        id: "a",
        text: "Se n² é par, então n é par.",
        feedback: "Essa é a recíproca (q → p), não a contrapositiva.",
      },
      {
        id: "b",
        text: "Se n não é par, então n² não é par.",
        feedback: "Essa é a inversa (¬p → ¬q), equivalente à recíproca, não à contrapositiva.",
      },
      { id: "c", text: "Se n² não é par, então n não é par." },
      {
        id: "d",
        text: "n é par e n² não é par.",
        feedback: "Essa é a negação da implicação (p ∧ ¬q), não sua contrapositiva.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "A contrapositiva de p → q é formada invertendo e negando antecedente e consequente: ¬q → ¬p. Logo, 'Se n² não é par, então n não é par', logicamente equivalente à afirmação original.",
    status: "mock",
  },
  {
    id: "md-log-02",
    contentKey: "matematica-discreta",
    content: "Quantificadores",
    difficulty: "Fácil",
    lessonNumber: 4,
    hint: "Ao negar quantificadores, ∀ vira ∃, ∃ vira ∀ e o predicado interno é negado.",
    prompt:
      "Qual é a negação lógica correta da sentença ∀x ∈ ℝ, ∃y ∈ ℝ : x + y = 0?",
    options: [
      {
        id: "a",
        text: "∀x ∈ ℝ, ∃y ∈ ℝ : x + y ≠ 0",
        feedback: "Os quantificadores também precisam ser invertidos ao negar a sentença.",
      },
      {
        id: "b",
        text: "∃x ∈ ℝ, ∃y ∈ ℝ : x + y ≠ 0",
        feedback: "O quantificador interno ∃y deve se transformar em ∀y.",
      },
      { id: "c", text: "∃x ∈ ℝ, ∀y ∈ ℝ : x + y ≠ 0" },
      {
        id: "d",
        text: "∃x ∈ ℝ, ∀y ∈ ℝ : x + y = 0",
        feedback: "Além de inverter os quantificadores, o predicado x + y = 0 também deve ser negado.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "Aplicando ¬(∀x P(x)) ≡ ∃x ¬P(x) e ¬(∃y Q(y)) ≡ ∀y ¬Q(y), obtemos: ∃x ∈ ℝ, ∀y ∈ ℝ : x + y ≠ 0.",
    status: "mock",
  },
  {
    id: "md-conj-01",
    contentKey: "matematica-discreta",
    content: "Conjuntos",
    difficulty: "Médio",
    hint: "Para cada elemento de A há 2 escolhas independentes: pertencer ou não ao subconjunto.",
    prompt:
      "Se um conjunto finito A possui exatamente 5 elementos (|A| = 5), qual é a cardinalidade do conjunto das partes P(A)?",
    options: [
      {
        id: "a",
        text: "10",
        feedback: "10 = 2 × 5, mas o número de subconjuntos cresce exponencialmente (2^n).",
      },
      {
        id: "b",
        text: "25",
        feedback: "25 = 5², mas cada elemento tem duas possibilidades (entra ou não entra).",
      },
      {
        id: "c",
        text: "31",
        feedback: "31 = 2⁵ - 1 exclui o próprio conjunto A (ou o vazio); P(A) inclui todos os subconjuntos.",
      },
      { id: "d", text: "32" },
    ],
    correctOptionId: "d",
    explanation:
      "Cada um dos 5 elementos pode pertencer ou não a um subconjunto de A de forma independente. Pelo princípio multiplicativo, |P(A)| = 2⁵ = 32 subconjuntos (incluindo ∅ e o próprio A).",
    status: "mock",
  },
  {
    id: "md-comb-01",
    contentKey: "matematica-discreta",
    content: "Combinatória",
    difficulty: "Difícil",
    hint: "Considere o pior caso: retirar uma meia de cada cor antes de repetir qualquer cor.",
    prompt:
      "Em uma gaveta escura há meias de 4 cores distintas (com pelo menos 10 meias de cada cor). Qual é o número mínimo de meias que você deve retirar sem olhar para garantir pelo menos um par da mesma cor?",
    options: [
      {
        id: "a",
        text: "4 meias",
        feedback: "Com 4 meias ainda é possível retirar exatamente 1 meia de cada cor.",
      },
      { id: "b", text: "5 meias" },
      {
        id: "c",
        text: "8 meias",
        feedback: "8 meias já garantem um par há muito tempo, mas não é o mínimo necessário.",
      },
      {
        id: "d",
        text: "11 meias",
        feedback: "Seriam necessárias 11 meias apenas se você quisesse garantir uma cor específica com 10 de cada.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Pelo Princípio da Casa dos Pombos, com k = 4 cores (casas), ao retirar k + 1 = 5 meias (pombos), inevitavelmente pelo menos duas compartilharão a mesma cor.",
    status: "mock",
  },
];
