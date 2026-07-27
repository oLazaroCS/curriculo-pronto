"use client";

import { createElement, useState } from "react";
import { Maximize2, Minus, Plus, X } from "lucide-react";
import type { ResumeData } from "@/types/resume";
import { getTemplateMetadata } from "@/constants/templates";
import { getPreviewTemplate } from "@/templates/registry";

export function ResumePreview({ data }: { data: ResumeData }) {
  const [zoom, setZoom] = useState(0.78);
  const [mobileOpen, setMobileOpen] = useState(false);
  const metadata = getTemplateMetadata(data.templateId);

  const preview = (
    <div className="preview-scroll">
      <div
        className="a4-preview-wrapper"
        style={{
          width: `${210 * zoom}mm`,
          minHeight: `${297 * zoom}mm`,
        }}
      >
        <div
          className="a4-preview-scale"
          style={{
            width: "210mm",
            minHeight: "297mm",
            transform: `scale(${zoom})`,
          }}
        >
          {createElement(getPreviewTemplate(data.templateId), { data })}
        </div>
      </div>
      <p className="page-caption">Página 1 · A paginação final é calculada no PDF</p>
    </div>
  );

  return (
    <>
      <aside className="builder-preview" aria-label="Prévia do currículo">
        <div className="preview-controls">
          <div>
            <span className="live-dot" />
            Prévia ao vivo
            <b>{metadata?.name}</b>
          </div>
          <div className="zoom-controls">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(0.5, value - 0.1))}
              aria-label="Diminuir zoom"
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span>{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(1.1, value + 0.1))}
              aria-label="Aumentar zoom"
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        {preview}
      </aside>

      <button
        className="button button-primary mobile-preview-button"
        type="button"
        onClick={() => setMobileOpen(true)}
      >
        <Maximize2 size={17} aria-hidden="true" /> Abrir prévia
      </button>

      {mobileOpen && (
        <div className="mobile-preview-modal" role="dialog" aria-modal="true">
          <div className="mobile-preview-header">
            <strong>Prévia do currículo</strong>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar prévia"
            >
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          {preview}
        </div>
      )}
    </>
  );
}
