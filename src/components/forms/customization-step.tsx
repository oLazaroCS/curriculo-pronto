import { Check, Palette, Type } from "lucide-react";
import { getTemplateMetadata } from "@/constants/templates";
import type { ResumeData } from "@/types/resume";
import { SectionManager } from "@/components/builder/section-manager";

export function CustomizationStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  const template = getTemplateMetadata(data.templateId);
  if (!template) return null;

  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Personalização</span>
        <h2>Finalize sem quebrar o design</h2>
        <p>As opções disponíveis foram selecionadas para manter o currículo legível.</p>
      </div>

      <section className="customization-block">
        <div className="customization-title">
          <Type size={20} aria-hidden="true" />
          <div>
            <h3>Família da fonte</h3>
            <p>Os tamanhos e espaçamentos continuam controlados pelo modelo.</p>
          </div>
        </div>
        <div className="font-options">
          {template.supportedFonts.map((font) => (
            <button
              type="button"
              key={font}
              className={data.customization.fontFamily === font ? "selected" : ""}
              style={{ fontFamily: font }}
              onClick={() =>
                onChange({
                  ...data,
                  customization: { ...data.customization, fontFamily: font },
                })
              }
            >
              Aa <span>{font}</span>
              {data.customization.fontFamily === font && (
                <Check size={14} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="customization-block">
        <div className="customization-title">
          <Palette size={20} aria-hidden="true" />
          <div>
            <h3>Cor de destaque</h3>
            <p>Cores seguras para leitura em tela e impressão.</p>
          </div>
        </div>
        <div className="color-options">
          {template.colorOptions.map((color) => (
            <button
              type="button"
              key={color.id}
              className={data.customization.colorId === color.id ? "selected" : ""}
              onClick={() =>
                onChange({
                  ...data,
                  customization: { ...data.customization, colorId: color.id },
                })
              }
            >
              <span style={{ background: color.value }} />
              {color.name}
              {data.customization.colorId === color.id && (
                <Check size={14} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="customization-block">
        <div className="customization-title">
          <span className="section-order-icon">↕</span>
          <div>
            <h3>Ordem das seções</h3>
            <p>Arraste ou use os botões acessíveis para reorganizar.</p>
          </div>
        </div>
        <SectionManager
          sections={data.sectionOrder}
          locked={template.lockedSectionOrder}
          onChange={(sectionOrder) => onChange({ ...data, sectionOrder })}
        />
      </section>
    </div>
  );
}
