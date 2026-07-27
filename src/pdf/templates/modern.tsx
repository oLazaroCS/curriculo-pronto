import type { ResumeData } from "@/types/resume";
import { PdfResumeDocument } from "@/pdf/templates/shared/pdf-resume-document";

export function ModernPdf({ data }: { data: ResumeData }) {
  return <PdfResumeDocument data={data} variant="modern" />;
}
