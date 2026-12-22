import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const calculoIQuestions: SubjectQuestion[] = [
  {
    id: "calc1-lim-01",
    contentKey: "calculo-i",
    content: "Limites",
    difficulty: "Fácil",
    hint: "Fatore o numerador como diferença de quadrados: x² - 4 = (x - 2)(x + 2).",
    prompt: "Qual é o valor de lim (x → 2) (x² - 4) / (x - 2)?",
    options: [
      {
        id: "a",
        text: "0",
        feedback: "Substituir x = 2 diretamente gera a indeterminação 0/0, não 0.",
      },
      {
        id: "b",
        text: "2",
        feedback: "Após simplificar (x - 2), resta (x + 2), não x.",
      },
      { id: "c", text: "4" },
      {
        id: "d",
        text: "Não existe",
        feedback: "A indeterminação 0/0 é removível por fatoração.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "Como (x² - 4)/(x - 2) = (x - 2)(x + 2)/(x - 2) = x + 2 para x ≠ 2, o limite quando x → 2 é 2 + 2 = 4.",
    status: "mock",
  },
  {
    id: "calc1-der-01",
    contentKey: "calculo-i",
    content: "Derivadas",
    difficulty: "Médio",
    hint: "Aplique a regra da cadeia: derive a função externa e multiplique pela derivada de 3x.",
    prompt: "Qual é a derivada de f(x) = sen(3x) em relação a x?",
    options: [
      {
        id: "a",
        text: "cos(3x)",
        feedback: "Faltou multiplicar pela derivada da função interna (3x)' = 3.",
      },
      { id: "b", text: "3 cos(3x)" },
      {
        id: "c",
        text: "-3 cos(3x)",
        feedback: "A derivada de sen(u) é +cos(u), não -cos(u).",
      },
      {
        id: "d",
        text: "3 sen(3x)",
        feedback: "A derivada do seno é o cosseno.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Pela regra da cadeia, f'(x) = cos(3x) · d/dx(3x) = 3 cos(3x).",
    status: "mock",
  },
  {
    id: "calc1-int-01",
    contentKey: "calculo-i",
    content: "Integrais",
    difficulty: "Difícil",
    hint: "Encontre a primitiva de 2x + 1 e avalie de 0 até 3 pelo Teorema Fundamental do Cálculo.",
    prompt: "Qual é o valor da integral definida ∫₀³ (2x + 1) dx?",
    options: [
      {
        id: "a",
        text: "9",
        feedback: "9 corresponde apenas à integral de 2x de 0 a 3; faltou integrar o termo +1.",
      },
      { id: "b", text: "12" },
      {
        id: "c",
        text: "10",
        feedback: "Revise o termo linear: ∫₀³ 1 dx = 3.",
      },
      {
        id: "d",
        text: "15",
        feedback: "A primitiva de 2x é x², não 2x².",
      },
    ],
    correctOptionId: "b",
    explanation:
      "A primitiva é F(x) = x² + x. Pelo Teorema Fundamental do Cálculo: F(3) - F(0) = (9 + 3) - 0 = 12.",
    status: "mock",
  },
];
