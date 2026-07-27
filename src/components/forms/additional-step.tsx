import { BookOpen, Plus } from "lucide-react";
import { FIELD_LIMITS } from "@/constants/field-limits";
import type {
  Award,
  Certification,
  Course,
  Language,
  Project,
  Publication,
  ResumeData,
  ResumeSection,
  VolunteerWork,
} from "@/types/resume";
import { createId } from "@/utils/id";
import {
  CheckboxField,
  TextAreaField,
  TextField,
} from "@/components/forms/form-controls";
import { SortableCardList } from "@/components/builder/sortable-card-list";

interface FieldDefinition<T> {
  key: keyof T;
  label: string;
  type?: "text" | "month" | "url";
  maxLength: number;
  full?: boolean;
  textarea?: boolean;
  placeholder?: string;
}

function AdditionalCollection<T extends { id: string }>({
  title,
  description,
  section,
  enabled,
  items,
  onToggle,
  onChange,
  createItem,
  fields,
  titleKey,
  subtitleKey,
}: {
  title: string;
  description: string;
  section: ResumeSection;
  enabled: boolean;
  items: T[];
  onToggle: (section: ResumeSection, enabled: boolean) => void;
  onChange: (items: T[]) => void;
  createItem: () => T;
  fields: Array<FieldDefinition<T>>;
  titleKey: keyof T;
  subtitleKey?: keyof T;
}) {
  return (
    <section className={`additional-section${enabled ? " active" : ""}`}>
      <div className="additional-heading">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <CheckboxField
          label={enabled ? "Ativada" : "Ativar"}
          checked={enabled}
          onChange={(checked) => onToggle(section, checked)}
        />
      </div>
      {enabled && (
        <>
          {items.length > 0 && (
            <SortableCardList
              items={items}
              onChange={onChange}
              getTitle={(item) => String(item[titleKey] || "")}
              getSubtitle={
                subtitleKey ? (item) => String(item[subtitleKey] || "") : undefined
              }
              itemName={title.toLowerCase()}
              renderFields={(item, update) => (
                <div className="field-grid">
                  {fields.map((field) =>
                    field.textarea ? (
                      <TextAreaField
                        key={String(field.key)}
                        label={field.label}
                        value={String(item[field.key] ?? "")}
                        maxLength={field.maxLength}
                        rows={4}
                        onChange={(event) =>
                          update({ [field.key]: event.target.value } as Partial<T>)
                        }
                      />
                    ) : (
                      <TextField
                        key={String(field.key)}
                        label={field.label}
                        type={field.type}
                        full={field.full}
                        value={String(item[field.key] ?? "")}
                        maxLength={field.maxLength}
                        placeholder={field.placeholder}
                        onChange={(event) =>
                          update({ [field.key]: event.target.value } as Partial<T>)
                        }
                      />
                    ),
                  )}
                </div>
              )}
            />
          )}
          <button
            className="button button-secondary add-secondary"
            type="button"
            onClick={() => onChange([...items, createItem()])}
          >
            <Plus size={16} aria-hidden="true" /> Adicionar em {title.toLowerCase()}
          </button>
        </>
      )}
    </section>
  );
}

export function AdditionalStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  const enabled = new Set(data.customization.enabledSections);
  const toggle = (section: ResumeSection, active: boolean) => {
    const enabledSections = active
      ? Array.from(new Set([...data.customization.enabledSections, section]))
      : data.customization.enabledSections.filter((item) => item !== section);
    onChange({
      ...data,
      customization: { ...data.customization, enabledSections },
    });
  };

  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Seções adicionais</span>
        <h2>Complete sua trajetória</h2>
        <p>Ative apenas as seções relevantes. Os dados desativados continuam salvos.</p>
      </div>

      <div className="additional-list">
        <AdditionalCollection<Course>
          title="Cursos"
          description="Cursos livres e aperfeiçoamentos."
          section="courses"
          enabled={enabled.has("courses")}
          items={data.courses}
          onToggle={toggle}
          onChange={(courses) => onChange({ ...data, courses })}
          createItem={() => ({
            id: createId("course"),
            name: "",
            institution: "",
            completionDate: "",
            workload: "",
            description: "",
          })}
          titleKey="name"
          subtitleKey="institution"
          fields={[
            {
              key: "name",
              label: "Curso",
              maxLength: FIELD_LIMITS.courseOrCertification,
            },
            {
              key: "institution",
              label: "Instituição",
              maxLength: FIELD_LIMITS.institution,
            },
            { key: "completionDate", label: "Conclusão", type: "month", maxLength: 7 },
            { key: "workload", label: "Carga horária", maxLength: 50 },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.genericDescription,
              textarea: true,
            },
          ]}
        />

        <AdditionalCollection<Certification>
          title="Certificações"
          description="Credenciais profissionais verificáveis."
          section="certifications"
          enabled={enabled.has("certifications")}
          items={data.certifications}
          onToggle={toggle}
          onChange={(certifications) => onChange({ ...data, certifications })}
          createItem={() => ({
            id: createId("certification"),
            name: "",
            issuer: "",
            issueDate: "",
            credentialUrl: "",
            description: "",
          })}
          titleKey="name"
          subtitleKey="issuer"
          fields={[
            {
              key: "name",
              label: "Certificação",
              maxLength: FIELD_LIMITS.courseOrCertification,
            },
            { key: "issuer", label: "Emissor", maxLength: FIELD_LIMITS.institution },
            { key: "issueDate", label: "Emissão", type: "month", maxLength: 7 },
            {
              key: "credentialUrl",
              label: "URL da credencial",
              type: "url",
              maxLength: FIELD_LIMITS.url,
              full: true,
            },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.genericDescription,
              textarea: true,
            },
          ]}
        />

        <AdditionalCollection<Language>
          title="Idiomas"
          description="Idiomas e nível de domínio."
          section="languages"
          enabled={enabled.has("languages")}
          items={data.languages}
          onToggle={toggle}
          onChange={(languages) => onChange({ ...data, languages })}
          createItem={() => ({ id: createId("language"), name: "", proficiency: "" })}
          titleKey="name"
          subtitleKey="proficiency"
          fields={[
            { key: "name", label: "Idioma", maxLength: 80 },
            {
              key: "proficiency",
              label: "Nível",
              maxLength: 80,
              placeholder: "Ex.: avançado",
            },
          ]}
        />

        <AdditionalCollection<Project>
          title="Projetos"
          description="Projetos profissionais, pessoais ou acadêmicos."
          section="projects"
          enabled={enabled.has("projects")}
          items={data.projects}
          onToggle={toggle}
          onChange={(projects) => onChange({ ...data, projects })}
          createItem={() => ({
            id: createId("project"),
            name: "",
            role: "",
            url: "",
            startDate: "",
            endDate: "",
            description: "",
          })}
          titleKey="name"
          subtitleKey="role"
          fields={[
            { key: "name", label: "Projeto", maxLength: FIELD_LIMITS.projectName },
            {
              key: "role",
              label: "Seu papel",
              maxLength: FIELD_LIMITS.professionalTitle,
            },
            { key: "startDate", label: "Início", type: "month", maxLength: 7 },
            { key: "endDate", label: "Término", type: "month", maxLength: 7 },
            {
              key: "url",
              label: "Link",
              type: "url",
              full: true,
              maxLength: FIELD_LIMITS.url,
            },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.projectDescription,
              textarea: true,
            },
          ]}
        />

        <AdditionalCollection<VolunteerWork>
          title="Trabalho voluntário"
          description="Atuação voluntária e impacto social."
          section="volunteerWork"
          enabled={enabled.has("volunteerWork")}
          items={data.volunteerWork}
          onToggle={toggle}
          onChange={(volunteerWork) => onChange({ ...data, volunteerWork })}
          createItem={() => ({
            id: createId("volunteer"),
            role: "",
            organization: "",
            startDate: "",
            endDate: "",
            description: "",
          })}
          titleKey="role"
          subtitleKey="organization"
          fields={[
            { key: "role", label: "Atuação", maxLength: FIELD_LIMITS.experienceRole },
            {
              key: "organization",
              label: "Organização",
              maxLength: FIELD_LIMITS.company,
            },
            { key: "startDate", label: "Início", type: "month", maxLength: 7 },
            { key: "endDate", label: "Término", type: "month", maxLength: 7 },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.genericDescription,
              textarea: true,
            },
          ]}
        />

        <AdditionalCollection<Award>
          title="Prêmios e reconhecimentos"
          description="Conquistas e reconhecimentos relevantes."
          section="awards"
          enabled={enabled.has("awards")}
          items={data.awards}
          onToggle={toggle}
          onChange={(awards) => onChange({ ...data, awards })}
          createItem={() => ({
            id: createId("award"),
            title: "",
            issuer: "",
            date: "",
            description: "",
          })}
          titleKey="title"
          subtitleKey="issuer"
          fields={[
            {
              key: "title",
              label: "Prêmio ou reconhecimento",
              maxLength: FIELD_LIMITS.courseOrCertification,
            },
            { key: "issuer", label: "Instituição", maxLength: FIELD_LIMITS.institution },
            { key: "date", label: "Data", type: "month", maxLength: 7 },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.genericDescription,
              textarea: true,
            },
          ]}
        />

        <AdditionalCollection<Publication>
          title="Publicações"
          description="Artigos, livros e outras publicações."
          section="publications"
          enabled={enabled.has("publications")}
          items={data.publications}
          onToggle={toggle}
          onChange={(publications) => onChange({ ...data, publications })}
          createItem={() => ({
            id: createId("publication"),
            title: "",
            publisher: "",
            date: "",
            url: "",
            description: "",
          })}
          titleKey="title"
          subtitleKey="publisher"
          fields={[
            {
              key: "title",
              label: "Título",
              maxLength: FIELD_LIMITS.courseOrCertification,
            },
            {
              key: "publisher",
              label: "Veículo ou editora",
              maxLength: FIELD_LIMITS.institution,
            },
            { key: "date", label: "Data", type: "month", maxLength: 7 },
            {
              key: "url",
              label: "Link",
              type: "url",
              full: true,
              maxLength: FIELD_LIMITS.url,
            },
            {
              key: "description",
              label: "Descrição",
              maxLength: FIELD_LIMITS.genericDescription,
              textarea: true,
            },
          ]}
        />

        <section
          className={`additional-section${enabled.has("additionalInformation") ? " active" : ""}`}
        >
          <div className="additional-heading">
            <div>
              <h3>Informações adicionais</h3>
              <p>Disponibilidade, habilitação ou outras informações pertinentes.</p>
            </div>
            <CheckboxField
              label={enabled.has("additionalInformation") ? "Ativada" : "Ativar"}
              checked={enabled.has("additionalInformation")}
              onChange={(checked) => toggle("additionalInformation", checked)}
            />
          </div>
          {enabled.has("additionalInformation") && (
            <TextAreaField
              label="Informações adicionais"
              value={data.additionalInformation}
              maxLength={FIELD_LIMITS.genericDescription}
              rows={5}
              onChange={(event) =>
                onChange({ ...data, additionalInformation: event.target.value })
              }
            />
          )}
        </section>
      </div>
      <div className="privacy-callout">
        <BookOpen size={20} aria-hidden="true" />
        <p>
          Inclua somente informações que contribuam para a candidatura. Dados sensíveis
          não são necessários.
        </p>
      </div>
    </div>
  );
}
