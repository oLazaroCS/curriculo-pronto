"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronDown, ChevronUp, GripVertical, LockKeyhole } from "lucide-react";
import type { ResumeSection } from "@/types/resume";

export const SECTION_LABELS: Record<ResumeSection, string> = {
  profile: "Perfil profissional",
  experience: "Experiência profissional",
  education: "Formação acadêmica",
  technicalSkills: "Competências técnicas",
  softSkills: "Competências comportamentais",
  courses: "Cursos",
  certifications: "Certificações",
  languages: "Idiomas",
  projects: "Projetos",
  volunteerWork: "Trabalho voluntário",
  awards: "Prêmios e reconhecimentos",
  publications: "Publicações",
  additionalInformation: "Informações adicionais",
};

export function SectionManager({
  sections,
  locked,
  onChange,
}: {
  sections: ResumeSection[];
  locked: boolean;
  onChange: (sections: ResumeSection[]) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const dragEnd = ({ active, over }: DragEndEvent) => {
    if (locked || !over || active.id === over.id) return;
    const from = sections.indexOf(active.id as ResumeSection);
    const to = sections.indexOf(over.id as ResumeSection);
    onChange(arrayMove(sections, from, to));
  };

  return (
    <div className="section-manager">
      {locked && (
        <p className="locked-note">
          <LockKeyhole size={15} aria-hidden="true" />
          Este modelo utiliza uma ordem fixa para preservar o design.
        </p>
      )}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={dragEnd}
      >
        <SortableContext items={sections} strategy={verticalListSortingStrategy}>
          {sections.map((section, index) => (
            <SortableSection
              key={section}
              section={section}
              index={index}
              total={sections.length}
              locked={locked}
              onMove={(direction) =>
                onChange(arrayMove(sections, index, index + direction))
              }
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}

function SortableSection({
  section,
  index,
  total,
  locked,
  onMove,
}: {
  section: ResumeSection;
  index: number;
  total: number;
  locked: boolean;
  onMove: (direction: -1 | 1) => void;
}) {
  const { setNodeRef, transform, transition, attributes, listeners, isDragging } =
    useSortable({ id: section, disabled: locked });

  return (
    <div
      ref={setNodeRef}
      className={`section-order-item${isDragging ? " is-dragging" : ""}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <button
        className="drag-handle"
        type="button"
        disabled={locked}
        aria-label={`Arrastar ${SECTION_LABELS[section]}`}
        {...attributes}
        {...listeners}
      >
        <GripVertical size={18} aria-hidden="true" />
      </button>
      <span>{SECTION_LABELS[section]}</span>
      <button
        type="button"
        disabled={locked || index === 0}
        onClick={() => onMove(-1)}
        aria-label={`Mover ${SECTION_LABELS[section]} para cima`}
      >
        <ChevronUp size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        disabled={locked || index === total - 1}
        onClick={() => onMove(1)}
        aria-label={`Mover ${SECTION_LABELS[section]} para baixo`}
      >
        <ChevronDown size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
