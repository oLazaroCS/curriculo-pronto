import type { ComponentType } from "react";
import type { FontFamily, ResumeData, ResumeSection } from "@/types/resume";

export interface TemplateColor {
  id: string;
  name: string;
  value: string;
  foreground: string;
}

export interface TemplateTokens {
  pageMargin: string;
  fontSizeBody: string;
  fontSizeHeading: string;
  fontSizeName: string;
  lineHeight: number;
  sectionGap: string;
  borderRadius: string;
}

export interface ResumeTemplateMetadata {
  id: string;
  name: string;
  description: string;
  supportsPhoto: boolean;
  supportedFonts: FontFamily[];
  colorOptions: TemplateColor[];
  defaultSectionOrder: ResumeSection[];
  allowedSections: ResumeSection[];
  lockedSectionOrder: boolean;
  tokens: TemplateTokens;
}

export interface ResumeTemplate extends ResumeTemplateMetadata {
  PreviewComponent: ComponentType<{ data: ResumeData }>;
  PdfComponent: ComponentType<{ data: ResumeData }>;
}
