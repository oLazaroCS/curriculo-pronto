import type { ComponentType } from "react";
import type { ResumeData } from "@/types/resume";
import { AtsPdf } from "@/pdf/templates/ats";
import { ClassicPdf } from "@/pdf/templates/classic";
import { CreativePdf } from "@/pdf/templates/creative";
import { MinimalPdf } from "@/pdf/templates/minimal";
import { ModernPdf } from "@/pdf/templates/modern";
import { ProfessionalPdf } from "@/pdf/templates/professional";

export const PDF_TEMPLATE_REGISTRY: Record<
  string,
  ComponentType<{ data: ResumeData }>
> = {
  classic: ClassicPdf,
  professional: ProfessionalPdf,
  modern: ModernPdf,
  minimal: MinimalPdf,
  creative: CreativePdf,
  ats: AtsPdf,
};

export function getPdfTemplate(templateId: string) {
  return PDF_TEMPLATE_REGISTRY[templateId] ?? ClassicPdf;
}
