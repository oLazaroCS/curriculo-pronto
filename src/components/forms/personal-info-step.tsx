"use client";

import { useRef, useState } from "react";
import { Camera, ImagePlus, Plus, Trash2, Upload, X } from "lucide-react";
import { FIELD_LIMITS, IMAGE_UPLOAD_RULES } from "@/constants/field-limits";
import { getTemplateMetadata } from "@/constants/templates";
import type { PhotoData, ResumeData } from "@/types/resume";
import { TextField } from "@/components/forms/form-controls";
import { createId } from "@/utils/id";

async function prepareImage(file: File): Promise<PhotoData> {
  if (
    !IMAGE_UPLOAD_RULES.acceptedMimeTypes.includes(
      file.type as (typeof IMAGE_UPLOAD_RULES.acceptedMimeTypes)[number],
    )
  ) {
    throw new Error("Use uma imagem JPEG, PNG ou WebP.");
  }
  if (file.size > IMAGE_UPLOAD_RULES.maxSizeInBytes) {
    throw new Error("A imagem deve ter no máximo 5 MB.");
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("O arquivo de imagem é inválido."));
    element.src = dataUrl;
  });

  const maxDimension = 900;
  const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
  const optimized = canvas.toDataURL(file.type, 0.88);

  return {
    dataUrl: optimized,
    fileName: file.name,
    mimeType: file.type as PhotoData["mimeType"],
    size: Math.round((optimized.length * 3) / 4),
    positionX: 50,
    positionY: 50,
    zoom: 1,
  };
}

export function PersonalInfoStep({
  data,
  onChange,
  errors,
}: {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  errors: Record<string, string>;
}) {
  const [photoError, setPhotoError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const template = getTemplateMetadata(data.templateId);
  const info = data.personalInfo;
  const patch = (values: Partial<ResumeData["personalInfo"]>) =>
    onChange({ ...data, personalInfo: { ...info, ...values } });

  const onFile = async (file?: File) => {
    if (!file) return;
    setPhotoError("");
    try {
      patch({ photo: await prepareImage(file) });
    } catch (error) {
      setPhotoError(error instanceof Error ? error.message : "Imagem inválida.");
    }
  };

  return (
    <div className="step-content">
      <div className="step-copy">
        <span className="eyebrow">Informações pessoais</span>
        <h2>Como podemos apresentar você?</h2>
        <p>Use dados profissionais e mantenha seus contatos atualizados.</p>
      </div>

      {template?.supportsPhoto && (
        <div className="photo-editor">
          <div className="photo-preview">
            {info.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={info.photo.dataUrl}
                alt="Pré-visualização da foto"
                style={{
                  objectPosition: `${info.photo.positionX}% ${info.photo.positionY}%`,
                  transform: `scale(${info.photo.zoom})`,
                }}
              />
            ) : (
              <Camera size={30} aria-hidden="true" />
            )}
          </div>
          <div className="photo-controls">
            <strong>Foto profissional</strong>
            <p>JPEG, PNG ou WebP, até 5 MB. Ajuste o enquadramento abaixo.</p>
            <input
              ref={inputRef}
              className="visually-hidden"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => onFile(event.target.files?.[0])}
            />
            <div className="photo-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => inputRef.current?.click()}
              >
                {info.photo ? (
                  <ImagePlus size={16} aria-hidden="true" />
                ) : (
                  <Upload size={16} aria-hidden="true" />
                )}
                {info.photo ? "Substituir" : "Adicionar foto"}
              </button>
              {info.photo && (
                <button
                  className="button button-quiet"
                  type="button"
                  onClick={() => patch({ photo: null })}
                >
                  <Trash2 size={15} aria-hidden="true" /> Remover
                </button>
              )}
            </div>
            {photoError && (
              <span className="field-error" role="alert">
                {photoError}
              </span>
            )}
            {info.photo && (
              <div className="crop-controls">
                <label>
                  Horizontal
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={info.photo.positionX}
                    onChange={(event) =>
                      patch({
                        photo: {
                          ...info.photo!,
                          positionX: Number(event.target.value),
                        },
                      })
                    }
                  />
                </label>
                <label>
                  Vertical
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={info.photo.positionY}
                    onChange={(event) =>
                      patch({
                        photo: {
                          ...info.photo!,
                          positionY: Number(event.target.value),
                        },
                      })
                    }
                  />
                </label>
                <label>
                  Zoom
                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="0.1"
                    value={info.photo.zoom}
                    onChange={(event) =>
                      patch({
                        photo: { ...info.photo!, zoom: Number(event.target.value) },
                      })
                    }
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="field-grid">
        <TextField
          id="fullName"
          label="Nome completo *"
          full
          value={info.fullName}
          maxLength={FIELD_LIMITS.fullName}
          error={errors.fullName}
          autoComplete="name"
          onChange={(event) => patch({ fullName: event.target.value })}
        />
        <TextField
          id="professionalTitle"
          label="Cargo ou título profissional *"
          full
          value={info.professionalTitle}
          maxLength={FIELD_LIMITS.professionalTitle}
          error={errors.professionalTitle}
          autoComplete="organization-title"
          onChange={(event) => patch({ professionalTitle: event.target.value })}
        />
        <TextField
          id="email"
          label="E-mail *"
          type="email"
          value={info.email}
          maxLength={FIELD_LIMITS.email}
          error={errors.email}
          autoComplete="email"
          onChange={(event) => patch({ email: event.target.value })}
        />
        <TextField
          id="phone"
          label="Telefone"
          type="tel"
          value={info.phone}
          maxLength={FIELD_LIMITS.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(event) => patch({ phone: event.target.value })}
        />
        <TextField
          id="location"
          label="Cidade e estado"
          full
          value={info.location}
          maxLength={FIELD_LIMITS.location}
          onChange={(event) => patch({ location: event.target.value })}
        />
        <TextField
          id="linkedin"
          label="LinkedIn"
          type="url"
          value={info.linkedin}
          maxLength={FIELD_LIMITS.url}
          error={errors.linkedin}
          placeholder="https://linkedin.com/in/usuario"
          onChange={(event) => patch({ linkedin: event.target.value })}
        />
        <TextField
          id="github"
          label="GitHub"
          type="url"
          value={info.github}
          maxLength={FIELD_LIMITS.url}
          error={errors.github}
          placeholder="https://github.com/usuario"
          onChange={(event) => patch({ github: event.target.value })}
        />
        <TextField
          id="website"
          label="Site ou portfólio"
          type="url"
          full
          value={info.website}
          maxLength={FIELD_LIMITS.url}
          error={errors.website}
          placeholder="https://seusite.com"
          onChange={(event) => patch({ website: event.target.value })}
        />
        <div className="field-full professional-links">
          <div className="professional-links-heading">
            <div>
              <strong>Outras redes profissionais</strong>
              <span>Adicione somente links relevantes.</span>
            </div>
            <button
              className="button button-secondary"
              type="button"
              onClick={() =>
                patch({
                  otherLinks: [
                    ...info.otherLinks,
                    { id: createId("link"), label: "", url: "" },
                  ],
                })
              }
            >
              <Plus size={15} aria-hidden="true" /> Adicionar
            </button>
          </div>
          {info.otherLinks.map((link) => (
            <div className="professional-link-row" key={link.id}>
              <TextField
                label="Nome da rede"
                value={link.label}
                maxLength={50}
                onChange={(event) =>
                  patch({
                    otherLinks: info.otherLinks.map((item) =>
                      item.id === link.id ? { ...item, label: event.target.value } : item,
                    ),
                  })
                }
              />
              <TextField
                label="URL"
                type="url"
                value={link.url}
                maxLength={FIELD_LIMITS.url}
                onChange={(event) =>
                  patch({
                    otherLinks: info.otherLinks.map((item) =>
                      item.id === link.id ? { ...item, url: event.target.value } : item,
                    ),
                  })
                }
              />
              <button
                type="button"
                onClick={() =>
                  patch({
                    otherLinks: info.otherLinks.filter((item) => item.id !== link.id),
                  })
                }
                aria-label={`Remover ${link.label || "link"}`}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
