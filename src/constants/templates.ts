import type { ResumeTemplateMetadata } from "@/types/template";
import { FONT_FAMILIES, RESUME_SECTIONS } from "@/types/resume";

const baseTokens = {
  pageMargin: "14mm",
  fontSizeBody: "10.5pt",
  fontSizeHeading: "12pt",
  fontSizeName: "25pt",
  lineHeight: 1.45,
  sectionGap: "5mm",
  borderRadius: "2mm",
};

export const TEMPLATE_CATALOG: ResumeTemplateMetadata[] = [
  {
    id: "classic",
    name: "Clássico",
    description: "Elegante, tradicional e sem foto.",
    supportsPhoto: false,
    supportedFonts: ["Georgia", "Times New Roman", "Arial"],
    colorOptions: [{ id: "ink", name: "Tinta", value: "#25324a", foreground: "#ffffff" }],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: false,
    tokens: { ...baseTokens, fontSizeName: "24pt" },
  },
  {
    id: "professional",
    name: "Profissional",
    description: "Presença marcante com espaço para foto.",
    supportsPhoto: true,
    supportedFonts: ["Arial", "Calibri", "Helvetica"],
    colorOptions: [
      { id: "navy", name: "Azul-marinho", value: "#24446c", foreground: "#ffffff" },
      { id: "forest", name: "Verde-floresta", value: "#245548", foreground: "#ffffff" },
    ],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: false,
    tokens: { ...baseTokens, borderRadius: "3mm" },
  },
  {
    id: "modern",
    name: "Moderno",
    description: "Duas colunas para uma leitura rápida e organizada.",
    supportsPhoto: true,
    supportedFonts: ["Arial", "Calibri", "Verdana", "Helvetica"],
    colorOptions: [
      { id: "violet", name: "Violeta", value: "#5b4bc4", foreground: "#ffffff" },
      { id: "blue", name: "Azul", value: "#2b63b7", foreground: "#ffffff" },
    ],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: true,
    tokens: { ...baseTokens, pageMargin: "12mm", fontSizeName: "26pt" },
  },
  {
    id: "minimal",
    name: "Minimalista",
    description: "Tipografia limpa, muito respiro e foco no conteúdo.",
    supportsPhoto: false,
    supportedFonts: ["Arial", "Calibri", "Helvetica"],
    colorOptions: [
      { id: "graphite", name: "Grafite", value: "#34383f", foreground: "#ffffff" },
    ],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: false,
    tokens: { ...baseTokens, sectionGap: "6mm", borderRadius: "0" },
  },
  {
    id: "creative",
    name: "Criativo",
    description: "Composição expressiva para áreas visuais.",
    supportsPhoto: true,
    supportedFonts: ["Arial", "Verdana", "Helvetica"],
    colorOptions: [
      { id: "coral", name: "Coral", value: "#ca554d", foreground: "#ffffff" },
      { id: "plum", name: "Ameixa", value: "#733f70", foreground: "#ffffff" },
    ],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: true,
    tokens: { ...baseTokens, fontSizeName: "28pt", borderRadius: "4mm" },
  },
  {
    id: "ats",
    name: "ATS",
    description: "Estrutura simples e otimizada para sistemas de recrutamento.",
    supportsPhoto: false,
    supportedFonts: [...FONT_FAMILIES],
    colorOptions: [
      { id: "black", name: "Preto", value: "#17191d", foreground: "#ffffff" },
    ],
    defaultSectionOrder: [...RESUME_SECTIONS],
    allowedSections: [...RESUME_SECTIONS],
    lockedSectionOrder: true,
    tokens: { ...baseTokens, borderRadius: "0", fontSizeName: "22pt" },
  },
];

export const getTemplateMetadata = (templateId: string) =>
  TEMPLATE_CATALOG.find((template) => template.id === templateId);
