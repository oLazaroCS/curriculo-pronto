import type { ResumeData } from "@/types/resume";
import { PdfResumeDocument } from "@/pdf/templates/shared/pdf-resume-document";

export function ClassicPdf({ data }: { data: ResumeData }) {
  return <PdfResumeDocument data={data} variant="classic" />;
}
