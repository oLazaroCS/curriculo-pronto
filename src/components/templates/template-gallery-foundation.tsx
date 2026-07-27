"use client";

import { createElement, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Camera, Check, Eye, FileUser, X } from "lucide-react";
import { TEMPLATE_CATALOG } from "@/constants/templates";
import { DEMO_PHOTO } from "@/data/demo-photo";
import { DEMO_RESUME } from "@/data/demo-resume";
import { useResumeStore } from "@/store/resume-store";
import { getPreviewTemplate } from "@/templates/registry";

export function TemplateGalleryFoundation() {
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const resume = useResumeStore((state) => state.resume);
  const replaceResume = useResumeStore((state) => state.replaceResume);

  const chooseTemplate = (templateId: string, colorId: string) => {
    replaceResume({
      ...resume,
      templateId,
      customization: {
        ...resume.customization,
        colorId,
      },
    });
    router.push("/construtor");
  };

  return (
    <div className="template-grid">
      {TEMPLATE_CATALOG.map((template, index) => {
        const accent = template.colorOptions[0].value;
        const isSelected = resume.templateId === template.id;
        const previewData = {
          ...DEMO_RESUME,
          templateId: template.id,
          personalInfo: {
            ...DEMO_RESUME.personalInfo,
            photo: template.supportsPhoto ? DEMO_PHOTO : null,
          },
          customization: {
            ...DEMO_RESUME.customization,
            colorId: template.colorOptions[0].id,
            fontFamily: template.supportedFonts[0],
          },
        };

        return (
          <article className="template-card" key={template.id}>
            <div
              className={`template-real-thumbnail template-real-${(index % 3) + 1}`}
              style={{ "--template-accent": accent } as React.CSSProperties}
              aria-label={`Miniatura real do modelo ${template.name}`}
            >
              <div className="template-thumbnail-document">
                {createElement(getPreviewTemplate(template.id), { data: previewData })}
              </div>
              <button
                className="template-expand"
                type="button"
                onClick={() => setExpandedId(template.id)}
                aria-label={`Ampliar modelo ${template.name}`}
              >
                <Eye size={16} aria-hidden="true" /> Ampliar
              </button>
            </div>

            <div className="template-card-body">
              <div className="template-card-title">
                <div>
                  <h2>{template.name}</h2>
                  <span className="photo-label">
                    {template.supportsPhoto ? (
                      <Camera size={14} aria-hidden="true" />
                    ) : (
                      <FileUser size={14} aria-hidden="true" />
                    )}
                    {template.supportsPhoto ? "Com foto" : "Sem foto"}
                  </span>
                </div>
                {isSelected && (
                  <span className="selected-chip">
                    <Check size={13} aria-hidden="true" /> Selecionado
                  </span>
                )}
              </div>
              <p>{template.description}</p>
              <button
                className="button button-secondary template-button"
                type="button"
                onClick={() => chooseTemplate(template.id, template.colorOptions[0].id)}
              >
                Escolher este modelo
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </article>
        );
      })}

      {expandedId &&
        (() => {
          const template = TEMPLATE_CATALOG.find((item) => item.id === expandedId);
          if (!template) return null;
          const previewData = {
            ...DEMO_RESUME,
            templateId: template.id,
            personalInfo: {
              ...DEMO_RESUME.personalInfo,
              photo: template.supportsPhoto ? DEMO_PHOTO : null,
            },
            customization: {
              ...DEMO_RESUME.customization,
              colorId: template.colorOptions[0].id,
              fontFamily: template.supportedFonts[0],
            },
          };
          return (
            <div className="template-modal" role="dialog" aria-modal="true">
              <div className="template-modal-bar">
                <div>
                  <strong>{template.name}</strong>
                  <span>{template.description}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  aria-label="Fechar visualização"
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>
              <div className="template-modal-stage">
                <div className="template-modal-page">
                  {createElement(getPreviewTemplate(template.id), { data: previewData })}
                </div>
              </div>
              <div className="template-modal-actions">
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => chooseTemplate(template.id, template.colorOptions[0].id)}
                >
                  Escolher este modelo <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
