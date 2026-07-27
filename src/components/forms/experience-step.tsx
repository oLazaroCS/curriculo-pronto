import { BriefcaseBusiness, Plus } from "lucide-react";
import { FIELD_LIMITS } from "@/constants/field-limits";
import type { Experience, ResumeData } from "@/types/resume";
import { createId } from "@/utils/id";
import {
  CheckboxField,
  TextAreaField,
  TextField,
} from "@/components/forms/form-controls";
import { SortableCardList } from "@/components/builder/sortable-card-list";
import { EmptyState } from "@/components/ui/empty-state";

function emptyExperience(): Experience {
  return {
    id: createId("experience"),
    role: "",
    company: "",
    location: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    description: "",
    achievements: "",
  };
}

export function ExperienceStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  const setItems = (experiences: Experience[]) => onChange({ ...data, experiences });

  return (
    <div className="step-content">
      <div className="step-copy step-copy-action">
        <div>
          <span className="eyebrow">Experiência</span>
          <h2>Mostre onde você gerou valor</h2>
          <p>Arraste os cards ou use as setas para definir a ordem no currículo.</p>
        </div>
        <button
          className="button button-primary"
          type="button"
          onClick={() => setItems([...data.experiences, emptyExperience()])}
        >
          <Plus size={17} aria-hidden="true" /> Adicionar experiência
        </button>
      </div>

      {data.experiences.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title="Nenhuma experiência adicionada"
          description="Você pode continuar sem esta seção ou adicionar sua primeira experiência."
        />
      ) : (
        <SortableCardList
          items={data.experiences}
          onChange={setItems}
          getTitle={(item) => item.role}
          getSubtitle={(item) => item.company}
          itemName="experiência"
          renderFields={(item, update) => (
            <div className="field-grid">
              <TextField
                label="Cargo"
                value={item.role}
                maxLength={FIELD_LIMITS.experienceRole}
                onChange={(event) => update({ role: event.target.value })}
              />
              <TextField
                label="Empresa"
                value={item.company}
                maxLength={FIELD_LIMITS.company}
                onChange={(event) => update({ company: event.target.value })}
              />
              <TextField
                label="Cidade ou tipo de trabalho"
                full
                value={item.location}
                maxLength={FIELD_LIMITS.location}
                placeholder="Ex.: São Paulo, SP · Remoto"
                onChange={(event) => update({ location: event.target.value })}
              />
              <TextField
                label="Data de início"
                type="month"
                value={item.startDate}
                onChange={(event) => update({ startDate: event.target.value })}
              />
              <TextField
                label="Data de término"
                type="month"
                value={item.endDate}
                disabled={item.isCurrent}
                error={
                  item.startDate &&
                  item.endDate &&
                  !item.isCurrent &&
                  item.endDate < item.startDate
                    ? "A data final não pode ser anterior à inicial."
                    : undefined
                }
                onChange={(event) => update({ endDate: event.target.value })}
              />
              <div className="field-full">
                <CheckboxField
                  label="Trabalho atualmente"
                  checked={item.isCurrent}
                  onChange={(checked) =>
                    update({ isCurrent: checked, endDate: checked ? "" : item.endDate })
                  }
                />
              </div>
              <TextAreaField
                label="Descrição das atividades"
                value={item.description}
                maxLength={FIELD_LIMITS.experienceDescription}
                rows={5}
                help="Descreva responsabilidades de forma objetiva."
                onChange={(event) => update({ description: event.target.value })}
              />
              <TextAreaField
                label="Principais resultados ou conquistas"
                value={item.achievements}
                maxLength={FIELD_LIMITS.experienceDescription}
                rows={4}
                help="Sempre que possível, use resultados mensuráveis."
                onChange={(event) => update({ achievements: event.target.value })}
              />
            </div>
          )}
        />
      )}
    </div>
  );
}
