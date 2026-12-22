import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const algebraLinearIQuestions: SubjectQuestion[] = [
  {
    id: "al-rank-01",
    contentKey: "algebra-linear-i",
    content: "Núcleo e Imagem",
    difficulty: "Fácil",
    hint: "Lembre do Teorema do Núcleo e da Imagem: dim(Nuc(A)) + dim(Im(A)) = número de colunas.",
    prompt:
      "Seja A uma matriz real 5 × 5 cujo núcleo (nullspace) possui dimensão 2. Pelo Teorema do Núcleo e da Imagem, qual é o posto (rank) de A?",
    options: [
      {
        id: "a",
        text: "2",
        feedback: "2 é a nulidade (dimensão do núcleo), não o posto (dimensão da imagem).",
      },
      { id: "b", text: "3" },
      {
        id: "c",
        text: "5",
        feedback: "Posto 5 exigiria núcleo trivial (dimensão 0).",
      },
      {
        id: "d",
        text: "0",
        feedback: "Posto 0 só ocorre para a matriz nula, cujo núcleo teria dimensão 5.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "O Teorema do Núcleo e da Imagem estabelece que dim(Nuc(A)) + posto(A) = n (número de colunas). Logo, 2 + posto(A) = 5 ⇒ posto(A) = 3.",
    status: "mock",
  },
  {
    id: "al-inv-01",
    contentKey: "algebra-linear-i",
    content: "Invertibilidade",
    difficulty: "Fácil",
    hint: "Uma matriz quadrada é invertível quando não colapsa nenhuma direção não-nula no vetor zero.",
    prompt:
      "Para uma matriz quadrada real A ∈ ℝⁿˣⁿ, qual condição é necessária e suficiente para que A seja invertível?",
    options: [
      {
        id: "a",
        text: "Todos os elementos da diagonal principal são diferentes de zero.",
        feedback: "Contraexemplo: [[1, 1], [1, 1]] tem diagonal não-nula e não é invertível (det = 0).",
      },
      { id: "b", text: "det(A) ≠ 0" },
      {
        id: "c",
        text: "A é simétrica (A = Aᵀ).",
        feedback: "A matriz nula é simétrica mas não é invertível, e matrizes não-simétricas podem ser invertíveis.",
      },
      {
        id: "d",
        text: "O traço de A é diferente de zero.",
        feedback: "Contraexemplo: a rotação de 90° em ℝ² tem traço 0 e é invertível.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Uma matriz quadrada A é invertível se e somente se det(A) ≠ 0 (equivalentemente: posto(A) = n, colunas linearmente independentes e 0 não é autovalor de A).",
    status: "mock",
  },
  {
    id: "al-eig-01",
    contentKey: "algebra-linear-i",
    content: "Autovalores e Traço",
    difficulty: "Médio",
    hint: "Em qualquer matriz 2 × 2, tr(A) = λ₁ + λ₂ e det(A) = λ₁ · λ₂.",
    prompt:
      "Uma matriz real 2 × 2 possui traço tr(A) = 7 e determinante det(A) = 10. Quais são os dois autovalores de A?",
    options: [
      {
        id: "a",
        text: "1 e 10",
        feedback: "O produto é 10, mas a soma é 11 (diferente do traço 7).",
      },
      {
        id: "b",
        text: "3 e 4",
        feedback: "A soma é 7, mas o produto é 12 (diferente do determinante 10).",
      },
      { id: "c", text: "2 e 5" },
      {
        id: "d",
        text: "-2 e -5",
        feedback: "A soma seria -7, não +7.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "O polinômio característico de uma matriz 2 × 2 é λ² - tr(A)λ + det(A) = λ² - 7λ + 10 = (λ - 2)(λ - 5) = 0. Logo, os autovalores são 2 e 5.",
    status: "mock",
  },
  {
    id: "al-ort-01",
    contentKey: "algebra-linear-i",
    content: "Ortogonalidade",
    difficulty: "Difícil",
    hint: "Calcule ‖Qx‖₂² usando produto interno: (Qx)ᵀ(Qx) = xᵀ(QᵀQ)x.",
    prompt:
      "Se Q ∈ ℝⁿˣⁿ é uma matriz ortogonal (ou seja, QᵀQ = I), qual propriedade é sempre válida para qualquer vetor x ∈ ℝⁿ?",
    options: [
      {
        id: "a",
        text: "Qx = x",
        feedback: "Apenas a matriz identidade fixa todos os vetores; rotações e reflexões também são ortogonais.",
      },
      {
        id: "b",
        text: "det(Q) = +1",
        feedback: "Reflexões são ortogonais mas têm det(Q) = -1. Em geral, det(Q) = ±1.",
      },
      { id: "c", text: "‖Qx‖₂ = ‖x‖₂" },
      {
        id: "d",
        text: "Todos os autovalores de Q são reais.",
        feedback: "Rotações no plano ℝ² (exceto 0° e 180°) são ortogonais e têm autovalores complexos conjugados.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "Como QᵀQ = I, temos ‖Qx‖₂² = (Qx)ᵀ(Qx) = xᵀ(QᵀQ)x = xᵀx = ‖x‖₂². Portanto, matrizes ortogonais são isometrias lineares que preservam normas e ângulos.",
    status: "mock",
  },
];
