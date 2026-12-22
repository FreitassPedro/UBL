import bannerCCImg from "@/assets/bannerCC.png";
import bannerMathImg from "@/assets/bannerMath.jpeg";
import bannerStudyImg from "@/assets/bannerStudy.jpeg";
import { StaticImageData } from "next/image";

export interface CourseVisualTheme {
  image: StaticImageData;
  domain: "computacao" | "matematica" | "ia";
  codePrefix: string;
  areaLabel: string;
  tagline: string;
  accentBar: string;
  accentText: string;
  accentDot: string;
  accentPill: string;
  activeTab: string;
  buttonPrimary: string;
}

const COURSE_THEMES: Record<string, CourseVisualTheme> = {
  "ciencia-da-computacao": {
    image: bannerCCImg,
    domain: "computacao",
    codePrefix: "CC",
    areaLabel: "Computação & Sistemas",
    tagline:
      "Formação aberta em arquitetura de computadores, algoritmos, estruturas de dados, sistemas operacionais, redes e compiladores.",
    accentBar: "bg-ubl-green",
    accentText: "text-ubl-green",
    accentDot: "bg-ubl-green",
    accentPill: "border-ubl-green/35 bg-ubl-green/12 text-ubl-green",
    activeTab: "border-ubl-green/60 bg-ubl-green/15 text-zinc-50",
    buttonPrimary: "bg-ubl-green text-zinc-950 hover:bg-ubl-green/90",
  },
  matematica: {
    image: bannerMathImg,
    domain: "matematica",
    codePrefix: "MAT",
    areaLabel: "Matemática Universitária",
    tagline:
      "Formação rigorosa em lógica, cálculo, álgebra linear, análise real e complexa, estruturas algébricas, topologia e probabilidade.",
    accentBar: "bg-ubl-blue",
    accentText: "text-ubl-blue",
    accentDot: "bg-ubl-blue",
    accentPill: "border-ubl-blue/40 bg-ubl-blue/15 text-sky-300",
    activeTab: "border-ubl-blue/65 bg-ubl-blue/20 text-zinc-50",
    buttonPrimary: "bg-ubl-blue text-white hover:bg-ubl-blue/90",
  },
  "inteligencia-artificial": {
    image: bannerStudyImg,
    domain: "ia",
    codePrefix: "IA",
    areaLabel: "Trilha Integrada · Computação + Matemática + IA",
    tagline:
      "Currículo integrado unindo base matemática, algoritmos, redes neurais profundas, LLMs, recuperação vetorial (RAG) e agentes.",
    accentBar: "bg-ubl-purple",
    accentText: "text-violet-300",
    accentDot: "bg-ubl-purple",
    accentPill: "border-ubl-purple/40 bg-ubl-purple/15 text-violet-200",
    activeTab: "border-ubl-purple/65 bg-ubl-purple/20 text-zinc-50",
    buttonPrimary: "bg-ubl-purple text-white hover:bg-ubl-purple/90",
  },
};

const DEFAULT_THEME: CourseVisualTheme = {
  image: bannerStudyImg,
  domain: "computacao",
  codePrefix: "UBL",
  areaLabel: "Currículo Aberto",
  tagline:
    "Currículo universitário aberto estruturado em etapas, videoaulas, textos técnicos, laboratórios práticos, questões e bibliografia.",
  accentBar: "bg-ubl-green",
  accentText: "text-ubl-green",
  accentDot: "bg-ubl-green",
  accentPill: "border-border-strong bg-surface-elevated text-zinc-200",
  activeTab: "border-border-strong bg-surface-elevated text-zinc-50",
  buttonPrimary: "bg-ubl-green text-zinc-950 hover:bg-ubl-green/90",
};

export const getCourseVisualTheme = (slug: string): CourseVisualTheme =>
  COURSE_THEMES[slug] ?? DEFAULT_THEME;
