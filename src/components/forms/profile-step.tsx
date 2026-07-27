import { FIELD_LIMITS } from "@/constants/field-limits";
import type { ProfileMode, ResumeData } from "@/types/resume";
import { TextAreaField } from "@/components/forms/form-controls";

const options: Array<{ value: ProfileMode; label: string; description: string }> = [
  {
    value: "summary",
    label: "Resumo profissional",
    description: "Ideal para destacar experiência e principais competências.",
  },
  {
    value: "objective",
    label: "Objetivo profissional",
    description: "Útil para indicar a área ou oportunidade que você busca.",
  },
  {
    value: "none",
    label: "Não utilizar",
    description: "O currículo seguirá diretamente para sua experiência.",
  },
];

export function ProfileStep({
  data,
  onChange,
  error,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  error?: string;
}) {
  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Apresentação</span>
        <h2>Abra o currículo com contexto</h2>
        <p>O texto será preservado exatamente como você escrever.</p>
      </div>
      <div className="choice-grid">
        {options.map((option) => (
          <label
            className={`choice-card${data.profileMode === option.value ? " selected" : ""}`}
            key={option.value}
          >
            <input
              type="radio"
              name="profileMode"
              value={option.value}
              checked={data.profileMode === option.value}
              onChange={() => onChange({ ...data, profileMode: option.value })}
            />
            <strong>{option.label}</strong>
            <span>{option.description}</span>
          </label>
        ))}
      </div>

      {data.profileMode === "summary" && (
        <TextAreaField
          id="summary"
          label="Resumo profissional"
          value={data.summary}
          maxLength={FIELD_LIMITS.summary}
          rows={7}
          error={error}
          help="Sugestão: experiência, especialidades e resultados em 3 a 5 linhas."
          onChange={(event) => onChange({ ...data, summary: event.target.value })}
        />
      )}
      {data.profileMode === "objective" && (
        <TextAreaField
          id="objective"
          label="Objetivo profissional"
          value={data.objective}
          maxLength={FIELD_LIMITS.objective}
          rows={6}
          error={error}
          help="Seja específico sobre a área e o tipo de oportunidade desejada."
          onChange={(event) => onChange({ ...data, objective: event.target.value })}
        />
      )}
    </div>
  );
}
