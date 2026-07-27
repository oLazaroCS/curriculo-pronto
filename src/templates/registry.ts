import type { ComponentType } from "react";
import type { ResumeData } from "@/types/resume";
import { AtsPreview } from "@/templates/ats/preview";
import { ClassicPreview } from "@/templates/classic/preview";
import { CreativePreview } from "@/templates/creative/preview";
import { MinimalPreview } from "@/templates/minimal/preview";
import { ModernPreview } from "@/templates/modern/preview";
import { ProfessionalPreview } from "@/templates/professional/preview";

export const PREVIEW_TEMPLATE_REGISTRY: Record<
  string,
  ComponentType<{ data: ResumeData }>
> = {
  classic: ClassicPreview,
  professional: ProfessionalPreview,
  modern: ModernPreview,
  minimal: MinimalPreview,
  creative: CreativePreview,
  ats: AtsPreview,
};

export function getPreviewTemplate(templateId: string) {
  return PREVIEW_TEMPLATE_REGISTRY[templateId] ?? ClassicPreview;
}
