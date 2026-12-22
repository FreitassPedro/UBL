import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const circuitosDigitaisQuestions: SubjectQuestion[] = [
  {
    id: "cd-num-01",
    contentKey: "circuitos-digitais",
    content: "Sistemas de Numeração",
    difficulty: "Fácil",
    lessonNumber: 2,
    hint: "Some as potências de 2 correspondentes apenas aos bits iguais a 1 (da direita para a esquerda: 2⁰, 2¹, 2², ...).",
    prompt:
      "Qual é o valor em base decimal correspondente ao número binário sem sinal (101101)₂?",
    options: [
      {
        id: "a",
        text: "43",
        feedback: "Confira o bit da posição 2² (valor 4): ele está ativo em 101101₂.",
      },
      { id: "b", text: "45" },
      {
        id: "c",
        text: "47",
        feedback: "O bit da posição 2¹ (valor 2) é 0 em 101101₂.",
      },
      {
        id: "d",
        text: "53",
        feedback: "O bit da posição 2³ vale 8, não 16; reveja os pesos da esquerda para a direita.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Expandindo em potências de 2: 1×2⁵ + 0×2⁴ + 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 32 + 0 + 8 + 4 + 0 + 1 = 45.",
    status: "mock",
  },
  {
    id: "cd-num-02",
    contentKey: "circuitos-digitais",
    content: "Sistemas de Numeração",
    difficulty: "Fácil",
    lessonNumber: 3,
    hint: "Cada dígito hexadecimal equivale diretamente a exatamente 4 bits em binário.",
    prompt:
      "Qual é a representação binária exata do número hexadecimal (1A7)₁₆?",
    options: [
      {
        id: "a",
        text: "0001 1001 0111",
        feedback: "Em hexadecimal, A equivale a 10 (1010₂), e não 9 (1001₂).",
      },
      { id: "b", text: "0001 1010 0111" },
      {
        id: "c",
        text: "0001 1011 0111",
        feedback: "1011₂ corresponde a 11 (B), enquanto A corresponde a 10 (1010₂).",
      },
      {
        id: "d",
        text: "0001 1010 0110",
        feedback: "O dígito 7 em binário é 0111₂ (4+2+1), não 0110₂.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Convertendo cada dígito hexadecimal para 4 bits: 1 = 0001, A (10) = 1010 e 7 = 0111. Juntando os grupos: 0001 1010 0111₂ (423₁₀).",
    status: "mock",
  },
  {
    id: "cd-comp2-01",
    contentKey: "circuitos-digitais",
    content: "Complemento de 2",
    difficulty: "Médio",
    lessonNumber: 7,
    hint: "Para n bits em complemento de 2, o intervalo é [-2^(n-1), 2^(n-1) - 1].",
    prompt:
      "Qual é o intervalo de números inteiros representável em complemento de 2 utilizando exatamente 8 bits?",
    options: [
      {
        id: "a",
        text: "-127 a +127",
        feedback: "Esse é o intervalo de sinal-magnitude e complemento de 1, que desperdiçam uma combinação com -0.",
      },
      { id: "b", text: "-128 a +127" },
      {
        id: "c",
        text: "-128 a +128",
        feedback: "Com 8 bits há apenas 256 valores distintos; -128 a +128 exigiria 257 valores.",
      },
      {
        id: "d",
        text: "0 a +255",
        feedback: "Esse intervalo corresponde à representação binária sem sinal de 8 bits.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Em complemento de 2 não existe zero negativo, permitindo representar um valor negativo a mais: de -2⁷ (-128) até 2⁷ - 1 (+127), totalizando 256 inteiros distintos.",
    status: "mock",
  },
  {
    id: "cd-comp2-02",
    contentKey: "circuitos-digitais",
    content: "Complemento de 2",
    difficulty: "Médio",
    lessonNumber: 7,
    hint: "Escreva +18 em 8 bits, inverta todos os bits (complemento de 1) e some 1.",
    prompt:
      "Qual é a representação do inteiro -18 em complemento de 2 com 8 bits?",
    options: [
      {
        id: "a",
        text: "10010010",
        feedback: "Essa é a representação em sinal-magnitude (bit mais significativo 1 seguido de 18).",
      },
      {
        id: "b",
        text: "11101101",
        feedback: "Você esqueceu de somar 1 após inverter os bits (esse é o complemento de 1).",
      },
      { id: "c", text: "11101110" },
      {
        id: "d",
        text: "11101111",
        feedback: "Esse padrão equivale a -17 em complemento de 2 (-128 + 111).",
      },
    ],
    correctOptionId: "c",
    explanation:
      "+18 em 8 bits é 00010010. Invertendo todos os bits obtemos 11101101. Somando 1: 11101110. Verificação pelos pesos: -128 + 64 + 32 + 8 + 4 + 2 = -18.",
    status: "mock",
  },
  {
    id: "cd-bool-01",
    contentKey: "circuitos-digitais",
    content: "Álgebra Booleana",
    difficulty: "Fácil",
    lessonNumber: 18,
    hint: "Aplique a Lei de De Morgan duas vezes: primeiro no produto externo, depois na soma interna.",
    prompt:
      "Aplicando as Leis de De Morgan à expressão booleana ¬(A · (B + C)), qual forma simplificada equivalente é obtida?",
    options: [
      {
        id: "a",
        text: "¬A · (¬B + ¬C)",
        feedback: "Ao negar um produto (AND), a operação externa deve virar uma soma (OR).",
      },
      { id: "b", text: "¬A + (¬B · ¬C)" },
      {
        id: "c",
        text: "¬A + ¬B + ¬C",
        feedback: "Ao negar (B + C), o operador + se torna · (AND), não permanece +.",
      },
      {
        id: "d",
        text: "¬A · ¬B · ¬C",
        feedback: "Essa seria a equivalência de ¬(A + B + C).",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Pela primeira aplicação de De Morgan: ¬(A · (B + C)) = ¬A + ¬(B + C). Aplicando novamente a ¬(B + C), temos ¬B · ¬C. Portanto: ¬A + (¬B · ¬C).",
    status: "mock",
  },
  {
    id: "cd-nand-01",
    contentKey: "circuitos-digitais",
    content: "Universalidade NAND/NOR",
    difficulty: "Difícil",
    lessonNumber: 24,
    hint: "Reescreva A + B usando De Morgan como ¬(¬A · ¬B) e lembre que ¬X = X NAND X.",
    prompt:
      "Qual é o número mínimo de portas NAND de 2 entradas necessário para construir uma porta lógica OR (A + B)?",
    options: [
      {
        id: "a",
        text: "1 porta NAND",
        feedback: "Uma única porta NAND realiza ¬(A · B), que equivale a ¬A + ¬B (entradas negadas).",
      },
      {
        id: "b",
        text: "2 portas NAND",
        feedback: "Duas portas NAND implementam AND (uma NAND seguida de um inversor NAND), mas não OR.",
      },
      { id: "c", text: "3 portas NAND" },
      {
        id: "d",
        text: "4 portas NAND",
        feedback: "Quatro portas é o mínimo para implementar XOR usando apenas NAND.",
      },
    ],
    correctOptionId: "c",
    explanation:
      "Pela Lei de De Morgan, A + B = ¬(¬A · ¬B). Implementamos ¬A = (A NAND A), ¬B = (B NAND B) e combinamos ambos em uma terceira porta NAND: (A NAND A) NAND (B NAND B), totalizando 3 portas.",
    status: "mock",
  },
];
