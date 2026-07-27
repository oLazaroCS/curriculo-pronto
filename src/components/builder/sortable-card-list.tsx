"use client";

import { useState, type ReactNode } from "react";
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
import { ChevronDown, ChevronUp, Copy, GripVertical, Pencil, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { createId } from "@/utils/id";

interface Identifiable {
  id: string;
}

export function SortableCardList<T extends Identifiable>({
  items,
  onChange,
  getTitle,
  getSubtitle,
  renderFields,
  itemName,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  getTitle: (item: T) => string;
  getSubtitle?: (item: T) => string;
  renderFields: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
  itemName: string;
}) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    onChange(arrayMove(items, oldIndex, newIndex));
  };

  const duplicate = (item: T) => {
    const index = items.findIndex((candidate) => candidate.id === item.id);
    const clone = { ...item, id: createId(itemName) };
    const next = [...items];
    next.splice(index + 1, 0, clone);
    onChange(next);
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="sortable-list">
            {items.map((item, index) => (
              <SortableCard
                item={item}
                index={index}
                total={items.length}
                key={item.id}
                title={getTitle(item)}
                subtitle={getSubtitle?.(item)}
                onUpdate={(patch) =>
                  onChange(
                    items.map((candidate) =>
                      candidate.id === item.id ? { ...candidate, ...patch } : candidate,
                    ),
                  )
                }
                onDuplicate={() => duplicate(item)}
                onDelete={() => setDeleteId(item.id)}
                onMove={(direction) =>
                  onChange(arrayMove(items, index, index + direction))
                }
              >
                {renderFields}
              </SortableCard>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <ConfirmDialog
        open={Boolean(deleteId)}
        title={`Excluir ${itemName}?`}
        description="Esta ação remove o item do currículo. Os demais dados serão preservados."
        confirmLabel="Excluir"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          onChange(items.filter((item) => item.id !== deleteId));
          setDeleteId(null);
        }}
      />
    </>
  );
}

function SortableCard<T extends Identifiable>({
  item,
  index,
  total,
  title,
  subtitle,
  onUpdate,
  onDuplicate,
  onDelete,
  onMove,
  children,
}: {
  item: T;
  index: number;
  total: number;
  title: string;
  subtitle?: string;
  onUpdate: (patch: Partial<T>) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMove: (direction: -1 | 1) => void;
  children: (item: T, update: (patch: Partial<T>) => void) => ReactNode;
}) {
  const [expanded, setExpanded] = useState(true);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id });

  return (
    <article
      ref={setNodeRef}
      className={`sortable-card${isDragging ? " is-dragging" : ""}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <div className="sortable-card-header">
        <button
          className="drag-handle"
          type="button"
          aria-label={`Arrastar ${title || "item"} para reordenar`}
          {...attributes}
          {...listeners}
        >
          <GripVertical size={19} aria-hidden="true" />
        </button>
        <button
          className="card-summary"
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          <strong>{title || "Novo item"}</strong>
          {subtitle && <span>{subtitle}</span>}
        </button>
        <div className="card-actions">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-label={`Editar ${title || "item"}`}
          >
            <Pencil size={15} aria-hidden="true" />
          </button>
          <button type="button" onClick={onDuplicate} aria-label="Duplicar item">
            <Copy size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onMove(-1)}
            disabled={index === 0}
            aria-label="Mover item para cima"
          >
            <ChevronUp size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            disabled={index === total - 1}
            aria-label="Mover item para baixo"
          >
            <ChevronDown size={16} aria-hidden="true" />
          </button>
          <button
            className="delete-action"
            type="button"
            onClick={onDelete}
            aria-label="Excluir item"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      {expanded && <div className="sortable-card-fields">{children(item, onUpdate)}</div>}
    </article>
  );
}
