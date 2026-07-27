"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  FilePlus2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { AdditionalStep } from "@/components/forms/additional-step";
import { CustomizationStep } from "@/components/forms/customization-step";
import { EducationStep } from "@/components/forms/education-step";
import { ExperienceStep } from "@/components/forms/experience-step";
import { PersonalInfoStep } from "@/components/forms/personal-info-step";
import { ProfileStep } from "@/components/forms/profile-step";
import { SkillsStep } from "@/components/forms/skills-step";
import { TemplateStep } from "@/components/forms/template-step";
import { PdfDownloadButton } from "@/components/pdf/pdf-download-button";
import { ResumePreview } from "@/components/preview/resume-preview";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DEMO_RESUME } from "@/data/demo-resume";
import { personalInfoSchema } from "@/schemas/resume.schema";
import { useResumeStore } from "@/store/resume-store";
import type { ResumeData } from "@/types/resume";

const steps = [
  "Modelo",
  "Dados pessoais",
  "Apresentação",
  "Experiência",
  "Formação",
  "Competências",
  "Seções extras",
  "Personalizar e baixar",
] as const;

export function ResumeBuilder() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState("");
  const [confirmAction, setConfirmAction] = useState<"clear" | "new" | null>(null);
  const resume = useResumeStore((state) => state.resume);
  const hydrationStatus = useResumeStore((state) => state.hydrationStatus);
  const storageError = useResumeStore((state) => state.storageError);
  const replaceResume = useResumeStore((state) => state.replaceResume);
  const startNewResume = useResumeStore((state) => state.startNewResume);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  if (hydrationStatus === "loading") {
    return (
      <div className="workspace-loading" role="status">
        <span className="loading-dot" />
        Restaurando seu currículo…
      </div>
    );
  }

  const change = (next: ResumeData) => {
    replaceResume(next);
    setErrors({});
  };

  const validateCurrentStep = () => {
    const nextErrors: Record<string, string> = {};
    if (step === 1) {
      if (!resume.personalInfo.fullName.trim())
        nextErrors.fullName = "Informe seu nome completo.";
      if (!resume.personalInfo.professionalTitle.trim())
        nextErrors.professionalTitle = "Informe seu cargo ou título.";
      if (!resume.personalInfo.email.trim()) nextErrors.email = "Informe seu e-mail.";

      const parsed = personalInfoSchema.safeParse(resume.personalInfo);
      if (!parsed.success) {
        parsed.error.issues.forEach((issue) => {
          const field = String(issue.path[0] ?? "");
          if (field && !nextErrors[field]) nextErrors[field] = issue.message;
        });
      }
    }
    if (step === 2) {
      if (resume.profileMode === "summary" && !resume.summary.trim())
        nextErrors.profile = "Escreva o resumo ou selecione “Não utilizar”.";
      if (resume.profileMode === "objective" && !resume.objective.trim())
        nextErrors.profile = "Escreva o objetivo ou selecione “Não utilizar”.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setToast("Revise os campos destacados antes de continuar.");
      return false;
    }
    return true;
  };

  const next = () => {
    if (!validateCurrentStep()) return;
    setStep((current) => Math.min(steps.length - 1, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepContent: ReactNode[] = [
    <TemplateStep data={resume} onChange={change} key="template" />,
    <PersonalInfoStep data={resume} onChange={change} errors={errors} key="personal" />,
    <ProfileStep data={resume} onChange={change} error={errors.profile} key="profile" />,
    <ExperienceStep data={resume} onChange={change} key="experience" />,
    <EducationStep data={resume} onChange={change} key="education" />,
    <SkillsStep data={resume} onChange={change} key="skills" />,
    <AdditionalStep data={resume} onChange={change} key="additional" />,
    <CustomizationStep data={resume} onChange={change} key="customization" />,
  ];

  return (
    <>
      {storageError && (
        <div className="error-banner" role="alert">
          {storageError}
        </div>
      )}

      <div className="builder-topbar">
        <div>
          <span className="eyebrow">
            Etapa {step + 1} de {steps.length}
          </span>
          <h1>{steps[step]}</h1>
        </div>
        <div className="toolbar-actions">
          <span className="save-indicator" role="status">
            <Cloud size={15} aria-hidden="true" /> Alterações salvas
          </span>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => {
              replaceResume(DEMO_RESUME);
              setToast("Dados de demonstração carregados.");
            }}
          >
            <Sparkles size={16} aria-hidden="true" /> Demonstração
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => setConfirmAction("new")}
          >
            <FilePlus2 size={16} aria-hidden="true" /> Novo
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => setConfirmAction("clear")}
          >
            <RotateCcw size={16} aria-hidden="true" /> Limpar
          </button>
        </div>
      </div>

      <div
        className="builder-progress"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={step + 1}
        aria-label={`Etapa ${step + 1} de ${steps.length}`}
      >
        <span style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
      </div>

      <nav className="step-tabs" aria-label="Etapas do currículo">
        {steps.map((label, index) => (
          <button
            type="button"
            key={label}
            className={index === step ? "active" : index < step ? "completed" : ""}
            aria-current={index === step ? "step" : undefined}
            onClick={() => {
              if (index < step || validateCurrentStep()) setStep(index);
            }}
          >
            <span>{index < step ? <Check size={13} /> : index + 1}</span>
            {label}
          </button>
        ))}
      </nav>

      <div className="full-builder-grid">
        <section className="full-form-panel">
          {stepContent[step]}
          <div className="builder-navigation">
            <button
              className="button button-secondary"
              type="button"
              disabled={step === 0}
              onClick={() => setStep((current) => Math.max(0, current - 1))}
            >
              <ChevronLeft size={17} aria-hidden="true" /> Voltar
            </button>
            {step < steps.length - 1 ? (
              <button className="button button-primary" type="button" onClick={next}>
                Continuar <ChevronRight size={17} aria-hidden="true" />
              </button>
            ) : (
              <PdfDownloadButton
                data={resume}
                onValidationError={(message) => setToast(message)}
              />
            )}
          </div>
        </section>
        <ResumePreview data={resume} />
      </div>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={
          confirmAction === "new" ? "Começar um novo currículo?" : "Limpar currículo?"
        }
        description="Os dados atuais armazenados neste navegador serão removidos."
        confirmLabel={confirmAction === "new" ? "Começar novo" : "Limpar"}
        onCancel={() => setConfirmAction(null)}
        onConfirm={() => {
          startNewResume();
          setStep(0);
          setConfirmAction(null);
          setToast("Novo currículo iniciado.");
        }}
      />
    </>
  );
}
