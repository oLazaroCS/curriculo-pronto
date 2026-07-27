import { GraduationCap, Plus } from "lucide-react";
import { FIELD_LIMITS } from "@/constants/field-limits";
import type { Education, ResumeData } from "@/types/resume";
import { createId } from "@/utils/id";
import {
  CheckboxField,
  TextAreaField,
  TextField,
} from "@/components/forms/form-controls";
import { SortableCardList } from "@/components/builder/sortable-card-list";
import { EmptyState } from "@/components/ui/empty-state";

function emptyEducation(): Education {
  return {
    id: createId("education"),
    course: "",
    institution: "",
    location: "",
    degreeLevel: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    description: "",
  };
}

export function EducationStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  const setItems = (education: Education[]) => onChange({ ...data, education });

  return (
    <div className="step-content">
      <div className="step-copy step-copy-action">
        <div>
          <span className="eyebrow">Formação</span>
          <h2>Adicione sua formação acadêmica</h2>
          <p>Inclua graduações, cursos técnicos e formações relevantes.</p>
        </div>
        <button
          className="button button-primary"
          type="button"
          onClick={() => setItems([...data.education, emptyEducation()])}
        >
          <Plus size={17} aria-hidden="true" /> Adicionar formação
        </button>
      </div>

      {data.education.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="Nenhuma formação adicionada"
          description="Adicione uma formação ou continue para a próxima etapa."
        />
      ) : (
        <SortableCardList
          items={data.education}
          onChange={setItems}
          getTitle={(item) => item.course}
          getSubtitle={(item) => item.institution}
          itemName="formação"
          renderFields={(item, update) => (
            <div className="field-grid">
              <TextField
                label="Curso"
                value={item.course}
                maxLength={FIELD_LIMITS.educationCourse}
                onChange={(event) => update({ course: event.target.value })}
              />
              <TextField
                label="Instituição"
                value={item.institution}
                maxLength={FIELD_LIMITS.institution}
                onChange={(event) => update({ institution: event.target.value })}
              />
              <TextField
                label="Nível de formação"
                value={item.degreeLevel}
                maxLength={80}
                placeholder="Ex.: Bacharelado"
                onChange={(event) => update({ degreeLevel: event.target.value })}
              />
              <TextField
                label="Cidade"
                value={item.location}
                maxLength={FIELD_LIMITS.location}
                onChange={(event) => update({ location: event.target.value })}
              />
              <TextField
                label="Data de início"
                type="month"
                value={item.startDate}
                onChange={(event) => update({ startDate: event.target.value })}
              />
              <TextField
                label="Data de conclusão"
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
                  label="Cursando atualmente"
                  checked={item.isCurrent}
                  onChange={(checked) =>
                    update({ isCurrent: checked, endDate: checked ? "" : item.endDate })
                  }
                />
              </div>
              <TextAreaField
                label="Descrição opcional"
                value={item.description}
                maxLength={FIELD_LIMITS.educationDescription}
                rows={4}
                help="Inclua ênfases, projetos ou atividades relevantes."
                onChange={(event) => update({ description: event.target.value })}
              />
            </div>
          )}
        />
      )}
    </div>
  );
}
