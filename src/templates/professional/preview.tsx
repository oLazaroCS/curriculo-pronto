import type { ResumeData } from "@/types/resume";
import { ResumeTemplateDocument } from "@/templates/shared/resume-template";

export function ProfessionalPreview({ data }: { data: ResumeData }) {
  return <ResumeTemplateDocument data={data} variant="professional" />;
}
