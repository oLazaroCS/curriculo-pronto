import type { ResumeData } from "@/types/resume";
import { ResumeTemplateDocument } from "@/templates/shared/resume-template";

export function CreativePreview({ data }: { data: ResumeData }) {
  return <ResumeTemplateDocument data={data} variant="creative" />;
}
