"use client";

import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { getPdfTemplate } from "@/pdf/registry";
import { finalResumeSchema } from "@/schemas/resume.schema";
import type { ResumeData } from "@/types/resume";
import { sanitizeFileName } from "@/utils/resume";

export function PdfDownloadButton({
  data,
  onValidationError,
}: {
  data: ResumeData;
  onValidationError: (message: string) => void;
}) {
  const [status, setStatus] = useState<"idle" | "generating" | "success" | "error">(
    "idle",
  );

  const download = async () => {
    const validation = finalResumeSchema.safeParse(data);
    if (!validation.success) {
      const first = validation.error.issues[0]?.message;
      onValidationError(first ?? "Revise os campos obrigatórios antes de gerar o PDF.");
      return;
    }

    setStatus("generating");
    try {
      const PdfTemplate = getPdfTemplate(data.templateId);
      const blob = await pdf(<PdfTemplate data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = sanitizeFileName(data.personalInfo.fullName);
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("error");
      onValidationError("Não foi possível gerar o PDF. Tente novamente.");
    }
  };

  return (
    <button
      className="button button-primary pdf-button"
      type="button"
      onClick={download}
      disabled={status === "generating"}
    >
      {status === "generating" ? (
        <LoaderCircle className="spin" size={18} aria-hidden="true" />
      ) : (
        <Download size={18} aria-hidden="true" />
      )}
      {status === "generating"
        ? "Gerando PDF…"
        : status === "success"
          ? "PDF baixado"
          : "Gerar currículo em PDF"}
    </button>
  );
}
