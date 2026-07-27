"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { FIELD_LIMITS } from "@/constants/field-limits";
import type { ResumeData, Skill, SkillCategory } from "@/types/resume";
import { createId } from "@/utils/id";
import { TextField } from "@/components/forms/form-controls";
import { SortableCardList } from "@/components/builder/sortable-card-list";
import { EmptyState } from "@/components/ui/empty-state";

function SkillGroup({
  title,
  description,
  category,
  items,
  onChange,
}: {
  title: string;
  description: string;
  category: SkillCategory;
  items: Skill[];
  onChange: (items: Skill[]) => void;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const add = () => {
    const clean = name.trim();
    if (!clean) return;
    if (items.some((item) => item.name.toLowerCase() === clean.toLowerCase())) {
      setError("Esta competência já foi adicionada.");
      return;
    }
    onChange([...items, { id: createId("skill"), name: clean, category }]);
    setName("");
    setError("");
  };

  return (
    <section className="skill-group">
      <div className="additional-heading">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="inline-add">
        <TextField
          label="Nova competência"
          value={name}
          maxLength={FIELD_LIMITS.skill}
          error={error}
          placeholder="Digite e pressione Enter"
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              add();
            }
          }}
        />
        <button className="button button-primary" type="button" onClick={add}>
          <Plus size={16} aria-hidden="true" /> Adicionar
        </button>
      </div>
      {items.length > 0 && (
        <SortableCardList
          items={items}
          onChange={onChange}
          getTitle={(item) => item.name}
          itemName="competência"
          renderFields={(item, update) => (
            <TextField
              label="Competência"
              full
              value={item.name}
              maxLength={FIELD_LIMITS.skill}
              onChange={(event) => update({ name: event.target.value })}
            />
          )}
        />
      )}
    </section>
  );
}

export function SkillsStep({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}) {
  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Competências</span>
        <h2>O que você faz bem?</h2>
        <p>Adicione competências objetivas. Não usamos porcentagens ou níveis vagos.</p>
      </div>

      {data.technicalSkills.length === 0 && data.softSkills.length === 0 && (
        <EmptyState
          icon={Sparkles}
          title="Comece pelas suas principais competências"
          description="Liste tecnologias, métodos e qualidades profissionais relevantes para a vaga."
        />
      )}

      <SkillGroup
        title="Competências técnicas"
        description="Ferramentas, tecnologias, métodos e conhecimentos específicos."
        category="technical"
        items={data.technicalSkills}
        onChange={(technicalSkills) => onChange({ ...data, technicalSkills })}
      />
      <SkillGroup
        title="Competências comportamentais"
        description="Formas de trabalhar, colaborar e resolver problemas."
        category="soft"
        items={data.softSkills}
        onChange={(softSkills) => onChange({ ...data, softSkills })}
      />
    </div>
  );
}
