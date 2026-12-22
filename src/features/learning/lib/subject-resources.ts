import { getCuratedQuestionsBySubjectSlug } from "@/features/learning/data/questions";
import { Course } from "@/shared/types/course/course.interface";
import { SubjectBook } from "@/shared/types/course/subject-book.interface";
import { Subject } from "@/shared/types/course/subject.interface";
import {
  CommunityDebateThread,
  CuratedBookRecommendation,
  IsometricMotif,
  SubjectDocument,
  SubjectLab,
  SubjectQuestion,
  SubjectResourceBundle,
} from "@/shared/types/learning/learning-resources.interface";

type SubjectSeedPartial = Omit<
  SubjectResourceBundle,
  "subjectSlug" | "questions"
>;

const MOTIF_CYCLE: readonly IsometricMotif[] = [
  "tensor-cube",
  "code-matrices",
  "vector-vault",
  "agent-network",
  "compute-stack",
  "logic-gates",
  "manifold-axes",
  "syntax-tree",
] as const;

const hashString = (value: string): number => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
};

export const pickMotifForSlug = (slug: string): IsometricMotif =>
  MOTIF_CYCLE[hashString(slug) % MOTIF_CYCLE.length] ?? "tensor-cube";

// Only curated, non-synthetic complementary resources live here.
// Leituras (documents) are intentionally left empty for uncurated subjects
// until verified recommendations are approved by maintainers.
const CURATED_SUBJECT_BUNDLES: Record<string, SubjectSeedPartial> = {
  "fundamentos-de-modelos-e-llms": {
    summaryDescription:
      "Acompanhe o caminho do texto bruto até a predição probabilística: tokenização subword, embeddings, autoatenção em Transformers e calibração de saída.",
    motif: "tensor-cube",
    accentDomain: "ia",
    documents: [],
    labs: [
      {
        id: "lab-llm-bpe-tokenizer",
        subjectSlug: "fundamentos-de-modelos-e-llms",
        title: "Implementando um Tokenizador BPE Minimalista do Zero",
        summary:
          "Construa em Python puro o loop de fusão de pares (merge table), codifique frases em português e meça a taxa de compressão.",
        difficulty: "Intermediário",
        durationMinutes: 35,
        environment: "Python 3 · Script / Notebook",
        lessonNumber: 1,
        objective:
          "Implementar `get_pair_counts` e `merge_pair` sobre bytes UTF-8 para treinar 50 merges e inspecionar tokens resultantes.",
        starterCode: `def get_pair_counts(ids: list[int]) -> dict[tuple[int, int], int]:
    counts: dict[tuple[int, int], int] = {}
    for pair in zip(ids, ids[1:]):
        counts[pair] = counts.get(pair, 0) + 1
    return counts

def merge_pair(ids: list[int], pair: tuple[int, int], new_id: int) -> list[int]:
    out: list[int] = []
    i = 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out`,
        tasks: [
          {
            id: "task-bpe-1",
            instruction:
              "Converta um parágrafo em português para lista de bytes UTF-8 (`list(texto.encode('utf-8'))`).",
            hint: "Caracteres acentuados ocupam 2 bytes em UTF-8; observe como o BPE os funde nas primeiras iterações.",
          },
          {
            id: "task-bpe-2",
            instruction:
              "Execute 50 rodadas escolhendo o par mais frequente e registrando a tabela `(par) -> novo_token_id`.",
          },
          {
            id: "task-bpe-3",
            instruction:
              "Implemente `decode(ids)` garantindo round-trip exato `decode(encode(s)) == s`.",
          },
        ],
        deliverable:
          "Script validando round-trip sem perda e relatório da razão bytes/token antes e após o treino.",
      },
      {
        id: "lab-llm-attention-numpy",
        subjectSlug: "fundamentos-de-modelos-e-llms",
        title: "Simulando Máscara Causal e Softmax com Temperatura",
        summary:
          "Implemente um bloco de autoatenção causal matricial e visualize os pesos atribuídos a tokens anteriores.",
        difficulty: "Intermediário",
        durationMinutes: 40,
        environment: "Python · NumPy / PyTorch",
        lessonNumber: 3,
        objective:
          "Verificar numericamente como a máscara triangular superior impede vazamento de tokens futuros.",
        starterCode: `import numpy as np

def causal_self_attention(Q: np.ndarray, K: np.ndarray, V: np.ndarray) -> np.ndarray:
    d_k = Q.shape[-1]
    scores = (Q @ K.T) / np.sqrt(d_k)
    mask = np.triu(np.ones_like(scores), k=1) * -1e9
    weights = np.exp(scores + mask - np.max(scores + mask, axis=-1, keepdims=True))
    weights /= weights.sum(axis=-1, keepdims=True)
    return weights @ V`,
        tasks: [
          {
            id: "task-att-1",
            instruction:
              "Teste matrizes Q, K, V de dimensão (6, 16) e confirme que cada linha dos pesos soma 1.0.",
          },
          {
            id: "task-att-2",
            instruction:
              "Altere o último token da entrada e verifique que as saídas das posições 0..4 permanecem idênticas.",
          },
        ],
        deliverable:
          "Teste unitário comprovando invariância causal das posições anteriores.",
      },
    ],
    curatedBooks: [
      {
        id: "book-jurafsky-slp3",
        title: "Speech and Language Processing (3rd ed. draft)",
        authors: "Dan Jurafsky & James H. Martin",
        level: "Intermediário",
        whyRead:
          "Referência aberta de Stanford cobrindo BPE, embeddings, Transformers, pré-treino e alinhamento com clareza matemática.",
        focusChapters: "Capítulos 2 (Tokenização), 6 (Embeddings) e 10 (Transformers)",
        isOpenAccess: true,
        url: "https://web.stanford.edu/~jurafsky/slp3/",
      },
      {
        id: "book-udl-prince",
        title: "Understanding Deep Learning",
        authors: "Simon J. D. Prince",
        level: "Aprofundamento",
        whyRead:
          "Excelente tratamento geométrico e visual de Transformers, atenção multi-cabeça e treinamento moderno.",
        focusChapters: "Capítulo 12 — Transformers",
        isOpenAccess: true,
        url: "https://udlbook.github.io/udlbook/",
      },
    ],
    discussions: [],
  },

  "inferencia-e-engenharia-de-contexto": {
    summaryDescription:
      "KV Cache, quantização, saídas estruturadas com schemas rigorosos, orçamento de janela de contexto e avaliação sistemática.",
    motif: "code-matrices",
    accentDomain: "ia",
    documents: [],
    labs: [
      {
        id: "lab-inf-structured-eval",
        subjectSlug: "inferencia-e-engenharia-de-contexto",
        title: "Pipeline de Extração Estruturada com Validação Zod e Suite de Eval",
        summary:
          "Construa um extrator tipado e um avaliador determinístico com casos de borda para medir precisão antes de alterar prompts.",
        difficulty: "Intermediário",
        durationMinutes: 45,
        environment: "TypeScript / Python · JSON Schema",
        lessonNumber: 2,
        objective:
          "Garantir conformidade de schema 100% e calcular F1 por campo extraído em um dataset de 15 exemplos.",
        starterCode: `import { z } from "zod";

export const PaperMetadataSchema = z.object({
  titulo: z.string().min(3),
  areaPrincipal: z.enum(["computacao", "matematica", "ia"]),
  conceitosChave: z.array(z.string()).min(1).max(5),
  possuiExperimentoReprodutivel: z.boolean(),
});`,
        tasks: [
          {
            id: "task-inf-1",
            instruction:
              "Posicione o contexto estático e o schema no prefixo imutável e os dados variáveis ao final.",
          },
          {
            id: "task-inf-2",
            instruction:
              "Implemente um runner de avaliação que pontua exatidão por campo e registra regressões.",
          },
        ],
        deliverable:
          "Relatório JSON comparando acurácia e tokens consumidos entre duas variantes de contexto.",
      },
    ],
    curatedBooks: [
      {
        id: "book-huyen-ai-eng",
        title: "AI Engineering: Building Applications with Foundation Models",
        authors: "Chip Huyen",
        level: "Intermediário",
        whyRead:
          "Aborda avaliação orientada a dados, latência de inferência, guardrails e arquitetura de aplicações reais.",
        focusChapters: "Capítulos 3 (Evaluation), 5 (Prompt/Context) e 9 (Inference Optimization)",
        isOpenAccess: false,
        url: "https://github.com/chiphuyen/aie-book",
      },
    ],
    discussions: [],
  },

  "busca-vetorial-e-arquiteturas-rag": {
    summaryDescription:
      "Recuperação híbrida (BM25 + vetores densos), chunking semântico, índices HNSW, reranking cross-encoder e geração ancorada em fontes verificáveis.",
    motif: "vector-vault",
    accentDomain: "ia",
    documents: [],
    labs: [
      {
        id: "lab-rag-hybrid-search",
        subjectSlug: "busca-vetorial-e-arquiteturas-rag",
        title: "Construindo um Motor Híbrido BM25 + Similaridade de Cosseno com Citações",
        summary:
          "Indexe apostilas de Matemática e Computação, combine busca léxica e vetorial via RRF e exija citações verificáveis por trecho.",
        difficulty: "Intermediário",
        durationMinutes: 50,
        environment: "Python / PostgreSQL + pgvector",
        lessonNumber: 3,
        objective:
          "Comparar Recall@5 de busca vetorial isolada versus busca híbrida com RRF em consultas com termos técnicos.",
        starterCode: `def reciprocal_rank_fusion(rankings: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for ranking in rankings:
        for rank_idx, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank_idx)
    return sorted(scores.items(), key=lambda item: item[1], reverse=True)`,
        tasks: [
          {
            id: "task-rag-1",
            instruction:
              "Segmente documentos preservando títulos de seção como metadados de cada chunk.",
          },
          {
            id: "task-rag-2",
            instruction:
              "Aplique `reciprocal_rank_fusion` sobre os rankings BM25 e cosseno e calcule Recall@5.",
          },
        ],
        deliverable:
          "Benchmark com 10 perguntas técnicas mostrando ganho de Recall@5 e verificação de citações.",
      },
    ],
    curatedBooks: [
      {
        id: "book-manning-ir",
        title: "Introduction to Information Retrieval",
        authors: "Christopher D. Manning, Prabhakar Raghavan & Hinrich Schütze",
        level: "Intermediário",
        whyRead:
          "Obra clássica gratuita de Stanford sobre índices invertidos, TF-IDF/BM25 e métricas rigorosas de avaliação (Precision, Recall, NDCG).",
        focusChapters: "Capítulos 1, 6 e 8 (Evaluation in Information Retrieval)",
        isOpenAccess: true,
        url: "https://nlp.stanford.edu/IR-book/",
      },
    ],
    discussions: [],
  },

  "agentes-autonomos-e-orquestracao": {
    summaryDescription:
      "Loops de tool-calling determinísticos, máquinas de estados, delegação multi-agente, memória episódica e barreiras contra prompt injection.",
    motif: "agent-network",
    accentDomain: "ia",
    documents: [],
    labs: [
      {
        id: "lab-agents-tool-loop",
        subjectSlug: "agentes-autonomos-e-orquestracao",
        title: "Orquestrador de Agente com Ferramentas Tipadas e Orçamento de Passos",
        summary:
          "Implemente um executor com validação de argumentos, tratamento resiliente de erros de ferramenta e proteção contra loops infinitos.",
        difficulty: "Avançado",
        durationMinutes: 55,
        environment: "TypeScript / Python",
        lessonNumber: 3,
        objective:
          "Construir um agente pesquisador capaz de consultar calculadora simbólica e base local respeitando `maxSteps = 6`.",
        starterCode: `export interface ToolCallResult {
  toolName: string;
  ok: boolean;
  output: string;
}

export async function runBoundedAgent(goal: string, maxSteps = 6) {
  for (let step = 1; step <= maxSteps; step += 1) {
    // TODO: executar decisão do modelo, validar args da tool e registrar trace
  }
  throw new Error("Limite de passos excedido com segurança.");
}`,
        tasks: [
          {
            id: "task-ag-1",
            instruction:
              "Retorne erros de validação de argumentos como observação estruturada para o agente corrigir a chamada.",
          },
          {
            id: "task-ag-2",
            instruction:
              "Registre um trace completo (passo, ferramenta, latência, tokens) para auditoria.",
          },
        ],
        deliverable:
          "Executor testado contra 5 tarefas multi-etapa e 2 cenários simulados de falha de ferramenta.",
      },
    ],
    curatedBooks: [
      {
        id: "book-russell-norvig",
        title: "Artificial Intelligence: A Modern Approach (4th ed.)",
        authors: "Stuart Russell & Peter Norvig",
        level: "Aprofundamento",
        whyRead:
          "Conecta agentes modernos baseados em LLMs aos fundamentos clássicos de agentes racionais, busca, planejamento e decisão sob incerteza.",
        focusChapters: "Capítulos 2 (Intelligent Agents) e 11 (Automated Planning)",
        isOpenAccess: false,
        url: "https://aima.cs.berkeley.edu/",
      },
    ],
    discussions: [],
  },

  "algebra-linear-i": {
    summaryDescription:
      "Espaços vetoriais, transformações lineares, autovalores, decomposições matriciais e projeções ortogonais.",
    motif: "manifold-axes",
    accentDomain: "matematica",
    documents: [],
    labs: [
      {
        id: "lab-alglin-pca-svd",
        subjectSlug: "algebra-linear-i",
        title: "Compressão de Imagens e Redução Dimensional com SVD na Prática",
        summary:
          "Use decomposição em valores singulares para comprimir matrizes mantendo 95% da energia espectral.",
        difficulty: "Iniciante",
        durationMinutes: 35,
        environment: "Python · NumPy",
        lessonNumber: 4,
        objective:
          "Reconstruir uma matriz com apenas os k maiores valores singulares e medir o erro de Frobenius.",
        starterCode: `import numpy as np

def low_rank_approx(A: np.ndarray, k: int) -> np.ndarray:
    U, s, Vt = np.linalg.svd(A, full_matrices=False)
    return (U[:, :k] * s[:k]) @ Vt[:k, :]`,
        tasks: [
          {
            id: "task-alg-1",
            instruction:
              "Plote a razão de energia acumulada ∑_{i=1..k} σ_i² / ∑ σ_j² para k = 1..50.",
          },
          {
            id: "task-alg-2",
            instruction:
              "Verifique o teorema de Eckart-Young comparando com aproximações aleatórias de mesmo posto.",
          },
        ],
        deliverable:
          "Notebook demonstrando taxa de compressão vs erro relativo de reconstrução.",
      },
    ],
    curatedBooks: [
      {
        id: "book-axler-ladone",
        title: "Linear Algebra Done Right (4th ed. — Open Access)",
        authors: "Sheldon Axler",
        level: "Aprofundamento",
        whyRead:
          "Edição oficial aberta pela Springer; constrói intuição estrutural sobre operadores lineares sem depender prematuramente de determinantes.",
        focusChapters: "Capítulos 1–3 (Espaços e Mapas Lineares) e 7 (Operadores Autoadjuntos e SVD)",
        isOpenAccess: true,
        url: "https://linear.axler.net/",
      },
      {
        id: "book-mml-deisenroth",
        title: "Mathematics for Machine Learning",
        authors: "Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong",
        level: "Intermediário",
        whyRead:
          "Ponte ideal unindo Matemática, Computação e IA com foco em álgebra linear matricial, decomposições e cálculo vetorial.",
        focusChapters: "Capítulos 2, 3 e 4",
        isOpenAccess: true,
        url: "https://mml-book.github.io/",
      },
    ],
    discussions: [],
  },

  "estruturas-de-dados": {
    summaryDescription:
      "Listas, pilhas, filas, árvores balanceadas, heaps e tabelas hash com análise assintótica e trade-offs de memória.",
    motif: "syntax-tree",
    accentDomain: "computacao",
    documents: [],
    labs: [
      {
        id: "lab-ed-lru-cache",
        subjectSlug: "estruturas-de-dados",
        title: "Construindo um Cache LRU O(1) com Hash Map + Lista Duplamente Encadeada",
        summary:
          "Combine acesso direto por chave e reordenação em tempo constante para implementar política Least Recently Used.",
        difficulty: "Intermediário",
        durationMinutes: 45,
        environment: "Python / C / TypeScript",
        lessonNumber: 4,
        objective:
          "Garantir complexidade O(1) estrita em `get(key)` e `put(key, value)` sob capacidade fixa.",
        starterCode: `class Node:
    def __init__(self, key: str, value: int):
        self.key = key
        self.value = value
        self.prev: "Node | None" = None
        self.next: "Node | None" = None`,
        tasks: [
          {
            id: "task-ed-1",
            instruction:
              "Use nós sentinelas `head` e `tail` para eliminar ramificações de ponteiro nulo ao remover/inserir.",
          },
          {
            id: "task-ed-2",
            instruction:
              "Escreva um teste de estresse com 10.000 operações verificando a ordem exata de evicção.",
          },
        ],
        deliverable:
          "Implementação de `LRUCache` passando casos de borda de capacidade 1 e atualização de chaves existentes.",
      },
    ],
    curatedBooks: [
      {
        id: "book-ods-morin",
        title: "Open Data Structures",
        authors: "Pat Morin",
        level: "Intermediário",
        whyRead:
          "Livro totalmente aberto e conciso cobrindo arrays, listas, skiplists, hashing, árvores binárias, heaps e grafos.",
        focusChapters: "Capítulos 2, 5 (Hash Tables), 6–10 (Árvores e Heaps)",
        isOpenAccess: true,
        url: "https://opendatastructures.org/",
      },
    ],
    discussions: [],
  },
};

const inferDomainFromSubject = (
  subject: Pick<Subject, "slug" | "name" | "category" | "tracks">,
): "computacao" | "matematica" | "ia" => {
  const normalized = `${subject.slug} ${subject.name} ${subject.category ?? ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (
    normalized.includes("inteligencia artificial") ||
    normalized.includes("deep learning") ||
    normalized.includes("llm") ||
    normalized.includes("rag") ||
    normalized.includes("agentes") ||
    normalized.includes("inferencia") ||
    (subject.tracks.some((t) => t.course.slug === "inteligencia-artificial") &&
      !subject.tracks.some(
        (t) =>
          t.course.slug === "matematica" ||
          t.course.slug === "ciencia-da-computacao",
      ))
  ) {
    return "ia";
  }

  if (
    subject.category?.toLowerCase().includes("matem") ||
    normalized.includes("calculo") ||
    normalized.includes("algebra") ||
    normalized.includes("geometria") ||
    normalized.includes("probabilidade") ||
    normalized.includes("estatistica") ||
    normalized.includes("topologia") ||
    normalized.includes("equacoes") ||
    normalized.includes("aneis") ||
    normalized.includes("corpos") ||
    normalized.includes("conjuntos") ||
    normalized.includes("analise")
  ) {
    return "matematica";
  }

  return "computacao";
};

const mapDatabaseBooks = (
  subject: Pick<Subject, "name" | "books">,
): CuratedBookRecommendation[] =>
  subject.books.map((book: SubjectBook, index) => ({
    id: `db-book-${book.id}`,
    title: book.name,
    authors: "Curadoria Universidade Brasileira Livre",
    level: index === 0 ? "Introdutório" : "Aprofundamento",
    whyRead: `Bibliografia selecionada pela comunidade aberta da UBL para acompanhar ${subject.name}.`,
    focusChapters: "Guia completo de leituras e referências da disciplina",
    isOpenAccess: true,
    url: book.url,
  }));

export const getSubjectResourceBundle = (
  subject: Subject,
): SubjectResourceBundle => {
  const curated = CURATED_SUBJECT_BUNDLES[subject.slug];
  const questions = getCuratedQuestionsBySubjectSlug(subject.slug);
  const dbBooks = mapDatabaseBooks(subject);

  if (!curated) {
    const domain = inferDomainFromSubject(subject);
    return {
      subjectSlug: subject.slug,
      summaryDescription:
        subject.description?.trim() ||
        `Disciplina aberta de ${subject.name} organizada em videoaulas e referências da Universidade Brasileira Livre.`,
      motif: pickMotifForSlug(subject.slug),
      accentDomain: domain,
      documents: [],
      labs: [],
      questions,
      curatedBooks: dbBooks,
      discussions: [],
    };
  }

  const curatedUrls = new Set(curated.curatedBooks.map((b) => b.url));
  const mergedBooks: CuratedBookRecommendation[] = [
    ...curated.curatedBooks,
    ...dbBooks.filter((b) => !curatedUrls.has(b.url)),
  ];

  return {
    subjectSlug: subject.slug,
    ...curated,
    summaryDescription:
      subject.description?.trim() || curated.summaryDescription,
    questions,
    curatedBooks: mergedBooks,
  };
};

export interface LessonFormatDescriptor {
  tags: string[];
  hasLab: boolean;
  hasDocument: boolean;
  hasQuestions: boolean;
}

export const getLessonFormatDescriptor = (
  bundle: SubjectResourceBundle,
  lessonNumber: number,
  totalLessons: number,
): LessonFormatDescriptor => {
  const hasDocument = bundle.documents.some(
    (doc) => doc.lessonNumber === lessonNumber,
  );
  const hasLab = bundle.labs.some(
    (lab) =>
      lab.lessonNumber === lessonNumber ||
      (lessonNumber === totalLessons &&
        bundle.labs.length > 0 &&
        totalLessons <= 6),
  );
  const hasQuestions = bundle.questions.some(
    (q) => q.lessonNumber === lessonNumber,
  );

  const tags: string[] = [hasLab ? "Vídeo e lab" : "Vídeo"];
  if (hasDocument) {
    tags.push("Leitura");
  }
  if (hasQuestions) {
    tags.push("Questões");
  }

  return {
    tags,
    hasLab,
    hasDocument,
    hasQuestions,
  };
};

export interface CourseAggregatedResources {
  subjects: Subject[];
  bundlesBySlug: Map<string, SubjectResourceBundle>;
  allLabs: Array<{ subject: Subject; lab: SubjectLab }>;
  allQuestions: Array<{ subject: Subject; question: SubjectQuestion }>;
  allDocuments: Array<{ subject: Subject; document: SubjectDocument }>;
  allBooks: Array<{ subject: Subject; book: CuratedBookRecommendation }>;
  allDiscussions: Array<{ subject: Subject; thread: CommunityDebateThread }>;
}

export const aggregateCourseResources = (
  course: Course,
): CourseAggregatedResources => {
  const seenSubjectIds = new Set<string>();
  const subjects: Subject[] = [];
  const bundlesBySlug = new Map<string, SubjectResourceBundle>();

  const allLabs: Array<{ subject: Subject; lab: SubjectLab }> = [];
  const allQuestions: Array<{ subject: Subject; question: SubjectQuestion }> = [];
  const allDocuments: Array<{ subject: Subject; document: SubjectDocument }> = [];
  const allBooks: Array<{ subject: Subject; book: CuratedBookRecommendation }> = [];
  const allDiscussions: Array<{
    subject: Subject;
    thread: CommunityDebateThread;
  }> = [];

  for (const semester of course.semesters) {
    for (const subject of semester.subjects) {
      if (seenSubjectIds.has(subject.id)) {
        continue;
      }
      seenSubjectIds.add(subject.id);
      subjects.push(subject);

      const bundle = getSubjectResourceBundle(subject);
      bundlesBySlug.set(subject.slug, bundle);

      for (const lab of bundle.labs) {
        allLabs.push({ subject, lab });
      }
      for (const question of bundle.questions) {
        allQuestions.push({ subject, question });
      }
      for (const document of bundle.documents) {
        allDocuments.push({ subject, document });
      }
      for (const book of bundle.curatedBooks) {
        allBooks.push({ subject, book });
      }
      for (const thread of bundle.discussions) {
        allDiscussions.push({ subject, thread });
      }
    }
  }

  return {
    subjects,
    bundlesBySlug,
    allLabs,
    allQuestions,
    allDocuments,
    allBooks,
    allDiscussions,
  };
};
