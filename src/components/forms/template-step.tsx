import { Camera, Check, FileUser } from "lucide-react";
import { TEMPLATE_CATALOG } from "@/constants/templates";
import type { ResumeData } from "@/types/resume";

export function TemplateStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Modelo</span>
        <h2>Escolha a base visual</h2>
        <p>Cada opção possui tipografia, cores e organização próprias.</p>
      </div>
      <div className="builder-template-grid">
        {TEMPLATE_CATALOG.map((template, index) => {
          const selected = template.id === data.templateId;
          return (
            <button
              className={`builder-template-card${selected ? " selected" : ""}`}
              type="button"
              key={template.id}
              onClick={() =>
                onChange({
                  ...data,
                  templateId: template.id,
                  sectionOrder: [...template.defaultSectionOrder],
                  customization: {
                    fontFamily: template.supportedFonts.includes(
                      data.customization.fontFamily,
                    )
                      ? data.customization.fontFamily
                      : template.supportedFonts[0],
                    colorId: template.colorOptions[0].id,
                    enabledSections: data.customization.enabledSections.filter(
                      (section) => template.allowedSections.includes(section),
                    ),
                  },
                })
              }
            >
              <span
                className={`builder-template-preview template-mini-${(index % 3) + 1}`}
                style={
                  {
                    "--mini-accent": template.colorOptions[0].value,
                  } as React.CSSProperties
                }
              >
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="builder-template-info">
                <strong>{template.name}</strong>
                <small>
                  {template.supportsPhoto ? (
                    <Camera size={12} aria-hidden="true" />
                  ) : (
                    <FileUser size={12} aria-hidden="true" />
                  )}
                  {template.supportsPhoto ? "Com foto" : "Sem foto"}
                </small>
              </span>
              {selected && (
                <span className="template-check">
                  <Check size={14} aria-hidden="true" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
