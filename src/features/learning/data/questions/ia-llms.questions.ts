import type { SubjectQuestion } from "@/shared/types/learning/learning-resources.interface";

export const iaQuestionsBySlug: Record<string, SubjectQuestion[]> = {
  "fundamentos-de-modelos-e-llms": [
    {
      id: "q-llm-1",
      contentKey: "fundamentos-de-modelos-e-llms",
      content: "Tokenização",
      difficulty: "Fácil",
      lessonNumber: 1,
      hint: "O BPE decide quais pares de subpalavras fundir observando exclusivamente a frequência no corpus de treinamento.",
      prompt:
        "Por que textos em português costumam consumir mais tokens do que o equivalente em inglês em vocabulários BPE treinados majoritariamente em corpus anglófono?",
      options: [
        {
          id: "a",
          text: "Porque o algoritmo BPE ignora caracteres Unicode acima de ASCII 127.",
          feedback: "BPE em nível de bytes (byte-level BPE) codifica qualquer sequência UTF-8 sem ignorar caracteres.",
        },
        {
          id: "b",
          text: "Porque radicais e sufixos menos frequentes no corpus de treino sofrem menos fusões e são quebrados em mais subpalavras.",
        },
        {
          id: "c",
          text: "Porque a camada de atenção exige um token extra para cada espaço em branco.",
          feedback: "Espaços normalmente são incorporados como prefixo do próximo token no pré-tokenizador.",
        },
        {
          id: "d",
          text: "Porque embeddings só aceitam palavras de até 4 caracteres.",
          feedback: "Embeddings mapeiam IDs inteiros de vocabulário; não existe limite de 4 caracteres por token.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "A tabela de merges do BPE prioriza pares mais frequentes no corpus de treinamento. Morfemas menos representados sofrem menos fusões, gerando sequências com mais subtokens.",
      source: "Baseado em Jurafsky & Martin (SLP3)",
      status: "mock",
    },
    {
      id: "q-llm-2",
      contentKey: "fundamentos-de-modelos-e-llms",
      content: "Autoatenção",
      difficulty: "Médio",
      lessonNumber: 3,
      hint: "Se cada coordenada de Q e K tem variância 1, qual é a variância da soma de d_k produtos?",
      prompt:
        "Na equação de Scaled Dot-Product Attention, qual é o papel principal da divisão por √d_k antes da softmax?",
      options: [
        {
          id: "a",
          text: "Reduzir o número de parâmetros treináveis das matrizes W_Q e W_K.",
          feedback: "O escalonamento é uma constante fixa e não altera a dimensão das matrizes de peso.",
        },
        {
          id: "b",
          text: "Garantir que os vetores Value tenham norma unitária.",
          feedback: "O fator √d_k atua sobre o produto QKᵀ antes da softmax, não sobre V.",
        },
        {
          id: "c",
          text: "Controlar a variância do produto escalar QKᵀ em alta dimensão, evitando saturação da softmax e desaparecimento do gradiente.",
        },
        {
          id: "d",
          text: "Substituir a necessidade de codificação posicional (Positional Encoding).",
          feedback: "A atenção sem codificação posicional continua invariante à permutação dos tokens.",
        },
      ],
      correctOptionId: "c",
      explanation:
        "Se componentes de Q e K têm média 0 e variância 1, seu produto escalar possui variância d_k. Dividir por √d_k restaura variância unitária e mantém gradientes bem comportados.",
      source: "Vaswani et al. (Attention Is All You Need)",
      status: "mock",
    },
    {
      id: "q-llm-3",
      contentKey: "fundamentos-de-modelos-e-llms",
      content: "Calibração e Abstenção",
      difficulty: "Difícil",
      lessonNumber: 5,
      prompt:
        "Um sistema médico baseado em LLM precisa decidir quando responder ou encaminhar para revisão humana. Qual estratégia representa melhor calibração e abstenção?",
      options: [
        {
          id: "a",
          text: "Usar temperatura 1.5 para diversificar diagnósticos possíveis.",
          feedback: "Temperatura alta aumenta aleatoriedade na geração e não fornece critério confiável de abstenção.",
        },
        {
          id: "b",
          text: "Avaliar incerteza calibrada em conjunto de validação e exigir evidência recuperada antes de emitir resposta final.",
        },
        {
          id: "c",
          text: "Pedir no prompt para o modelo escrever 'Tenho 100% de certeza' ao final.",
          feedback: "Confiança autodeclarada em texto livre costuma ser mal calibrada e não garante exatidão.",
        },
        {
          id: "d",
          text: "Aumentar apenas o limite máximo de tokens gerados.",
          feedback: "Mais tokens gerados não reduzem erro factual nem substituem verificação de evidências.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Verbalização livre de confiança no prompt costuma ser mal calibrada; abstenção confiável exige limiares validados empiricamente e verificação de evidências.",
      status: "mock",
    },
  ],
  "inferencia-e-engenharia-de-contexto": [
    {
      id: "q-inf-1",
      contentKey: "inferencia-e-engenharia-de-contexto",
      content: "Prefix Caching",
      difficulty: "Médio",
      prompt:
        "Qual prática de engenharia de contexto permite reduzir simultaneamente latência (TTFT) e custo em chamadas repetidas com documentos longos?",
      options: [
        {
          id: "a",
          text: "Inserir um timestamp dinâmico na primeira linha do system prompt.",
          feedback: "Mudar o primeiro token do prompt invalida todo o cache de prefixo subsequente.",
        },
        {
          id: "b",
          text: "Fixar instruções, ferramentas e documento-base no prefixo exato da mensagem, deixando apenas a pergunta variável no sufixo.",
        },
        {
          id: "c",
          text: "Reembaralhar exemplos few-shot a cada requisição.",
          feedback: "Alterar a ordem quebra a correspondência exata de tokens necessária para reaproveitar o KV Cache.",
        },
        {
          id: "d",
          text: "Desativar KV Cache para liberar largura de banda.",
          feedback: "Desativar o KV Cache força recomputação de todos os tokens anteriores a cada passo de decode.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Prefix caching reutiliza os estados KV enquanto os tokens iniciais forem idênticos byte a byte; qualquer mutação no início invalida todo o sufixo.",
      status: "mock",
    },
  ],
  "busca-vetorial-e-arquiteturas-rag": [
    {
      id: "q-rag-1",
      contentKey: "busca-vetorial-e-arquiteturas-rag",
      content: "Busca Híbrida",
      difficulty: "Fácil",
      prompt:
        "Qual vantagem principal torna o Reciprocal Rank Fusion (RRF) atrativo para combinar BM25 e similaridade vetorial?",
      options: [
        {
          id: "a",
          text: "Ele re-treina os embeddings em tempo de consulta.",
          feedback: "RRF é uma função algébrica leve aplicada após a recuperação; não realiza treino.",
        },
        {
          id: "b",
          text: "Opera apenas sobre as posições (ranks), evitando incompatibilidade de escala entre scores BM25 ilimitados e cossenos em [-1, 1].",
        },
        {
          id: "c",
          text: "Elimina a necessidade de dividir documentos longos em chunks.",
          feedback: "A estratégia de chunking continua sendo etapa anterior à indexação e busca.",
        },
        {
          id: "d",
          text: "Substitui índices HNSW por busca linear exata.",
          feedback: "HNSW é usado na busca vetorial aproximada; RRF atua apenas na fusão das listas retornadas.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Scores brutos de BM25 variam conforme tamanho da coleção e raridade dos termos; o RRF usa apenas a ordem relativa de cada documento (1 / (k + rank)).",
      status: "mock",
    },
  ],
  "agentes-autonomos-e-orquestracao": [
    {
      id: "q-ag-1",
      contentKey: "agentes-autonomos-e-orquestracao",
      content: "Segurança Agêntica",
      difficulty: "Médio",
      prompt:
        "Ao expor ferramentas para um agente que lê conteúdos externos não confiáveis, qual defesa é indispensável contra Indirect Prompt Injection?",
      options: [
        {
          id: "a",
          text: "Confiar em uma instrução textual dizendo para o modelo ignorar comandos maliciosos.",
          feedback: "Defesas apenas via prompt são probabilísticas e podem ser contornadas por instruções adversariais.",
        },
        {
          id: "b",
          text: "Aplicar controle de acesso determinístico fora do LLM, isolamento de privilégios e confirmação humana em ações sensíveis.",
        },
        {
          id: "c",
          text: "Aumentar a temperatura para dificultar ataques reproduzíveis.",
          feedback: "Temperatura maior não impede execução indevida de ferramentas e reduz confiabilidade.",
        },
        {
          id: "d",
          text: "Remover validação de tipos dos parâmetros das ferramentas.",
          feedback: "Remover validação aumenta ainda mais a superfície de ataque.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Fronteiras de segurança nunca devem depender exclusivamente do julgamento probabilístico do modelo; políticas determinísticas no host limitam o raio de impacto.",
      status: "mock",
    },
  ],
};
