import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const estruturasDeDadosQuestions: SubjectQuestion[] = [
  {
    id: "ed-asym-01",
    contentKey: "estruturas-de-dados",
    content: "Notação Assintótica",
    difficulty: "Fácil",
    lessonNumber: 3,
    hint: "Big-O representa uma cota superior assintótica: a partir de um certo n₀, f(n) não ultrapassa um múltiplo constante de g(n).",
    prompt:
      "Para funções f, g : ℕ → ℝ≥₀, qual definição formal corresponde a f(n) = O(g(n))?",
    options: [
      { id: "a", text: "Existem constantes c > 0 e n₀ ≥ 0 tais que 0 ≤ f(n) ≤ c · g(n) para todo n ≥ n₀." },
      {
        id: "b",
        text: "Existem constantes c > 0 e n₀ ≥ 0 tais que f(n) ≥ c · g(n) para todo n ≥ n₀.",
        feedback: "Essa é a definição de cota inferior assintótica, Ω(g(n)).",
      },
      {
        id: "c",
        text: "Para toda constante c > 0 existe n₀ tal que f(n) < c · g(n) para todo n ≥ n₀.",
        feedback: "Essa definição mais restritiva corresponde a little-o, o(g(n)).",
      },
      {
        id: "d",
        text: "f(n) ≤ g(n) para todo n ≥ 0, sem fator constante.",
        feedback: "A notação assintótica ignora fatores constantes e valores pequenos de n.",
      },
    ],
    correctOptionId: "a",
    explanation:
      "A notação O(g(n)) descreve crescimento limitado superiormente por um múltiplo constante de g(n) a partir de algum limiar n₀.",
    status: "mock",
  },
  {
    id: "ed-heap-01",
    contentKey: "estruturas-de-dados",
    content: "Heaps",
    difficulty: "Fácil",
    hint: "Pense em uma árvore binária quase completa em que cada nó é menor ou igual aos seus filhos.",
    prompt:
      "Qual estrutura garante simultaneamente consulta do menor elemento em O(1) e remoção desse menor elemento em O(log n)?",
    options: [
      {
        id: "a",
        text: "Vetor não ordenado",
        feedback: "Sem ordenação, encontrar o mínimo exige varredura linear O(n).",
      },
      { id: "b", text: "Min-Heap binária" },
      {
        id: "c",
        text: "Pilha (LIFO) simples",
        feedback: "Uma pilha só expõe o último elemento inserido, não necessariamente o mínimo.",
      },
      {
        id: "d",
        text: "Tabela Hash com encadeamento",
        feedback: "Tabelas hash não mantêm relação de ordem entre chaves; achar o mínimo exige O(n).",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Em uma Min-Heap, a raiz sempre armazena o menor elemento (consulta O(1)). Ao removê-lo (extractMin), a restauração da propriedade de heap percorre no máximo a altura O(log n).",
    status: "mock",
  },
  {
    id: "ed-queue-01",
    contentKey: "estruturas-de-dados",
    content: "Pilhas e Filas",
    difficulty: "Médio",
    lessonNumber: 6,
    hint: "Transferir uma pilha para outra inverte a ordem dos elementos uma vez.",
    prompt:
      "Ao implementar uma fila (FIFO) utilizando duas pilhas (in e out), qual estratégia garante custo amortizado O(1) tanto para enfileirar quanto para desenfileirar?",
    options: [
      {
        id: "a",
        text: "Transferir todos os elementos de in para out e de volta em toda inserção.",
        feedback: "Fazer a transferência dupla em cada inserção resulta em custo O(n) por operação.",
      },
      { id: "b", text: "Inserir sempre em in; ao remover, transferir in → out apenas quando out estiver vazia e remover do topo de out." },
      {
        id: "c",
        text: "Inserir e remover apenas em out usando in como cópia de segurança.",
        feedback: "Usar apenas uma pilha mantém comportamento LIFO, não FIFO.",
      },
      {
        id: "d",
        text: "Manter ambas as pilhas ordenadas a cada operação.",
        feedback: "Ordenar a cada passo custaria pelo menos O(n) ou O(log n) e violaria a ordem de chegada.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Cada elemento entra em `in` uma vez, é movido para `out` no máximo uma vez (o que inverte a ordem LIFO para FIFO) e sai de `out` uma vez. Como o custo total por elemento é constante, o custo amortizado é O(1).",
    status: "mock",
  },
  {
    id: "ed-hash-01",
    contentKey: "estruturas-de-dados",
    content: "Tabelas Hash",
    difficulty: "Difícil",
    hint: "O fator de carga α = n / m mede o tamanho esperado de cada lista encadeada sob hashing uniforme simples.",
    prompt:
      "Em uma tabela hash com encadeamento separado (separate chaining), n chaves, m buckets e fator de carga α = n/m sob hashing uniforme simples, qual é o custo esperado de busca?",
    options: [
      {
        id: "a",
        text: "Θ(log n)",
        feedback: "Busca logarítmica ocorre em árvores balanceadas, não em encadeamento por lista simples.",
      },
      { id: "b", text: "Θ(1 + α)" },
      {
        id: "c",
        text: "Θ(m)",
        feedback: "Não é preciso percorrer todos os m buckets quando a função hash mapeia diretamente ao índice.",
      },
      {
        id: "d",
        text: "Θ(n²)",
        feedback: "Mesmo no pior caso absoluto de colisão total, percorrer uma única lista custa O(n).",
      },
    ],
    correctOptionId: "b",
    explanation:
      "O cálculo da função hash leva tempo O(1), e o comprimento médio de cada bucket é α = n/m. Logo, o custo esperado de busca (com ou sem sucesso) é Θ(1 + α).",
    status: "mock",
  },
];
