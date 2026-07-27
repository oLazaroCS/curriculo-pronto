"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { resumeSchema } from "@/schemas/resume.schema";
import type { PersonalInfo, ResumeData } from "@/types/resume";
import { createEmptyResume } from "@/utils/resume";

export const RESUME_STORAGE_KEY = "curriculo-pronto:resume";
export const RESUME_STORAGE_VERSION = 1;

type HydrationStatus = "loading" | "ready" | "error";
type SaveStatus = "idle" | "saving" | "saved";

interface PersistedResumeState {
  resume: ResumeData;
}

interface ResumeStore extends PersistedResumeState {
  hydrationStatus: HydrationStatus;
  saveStatus: SaveStatus;
  storageError: string | null;
  replaceResume: (resume: ResumeData) => void;
  updatePersonalInfo: <K extends keyof PersonalInfo>(
    field: K,
    value: PersonalInfo[K],
  ) => void;
  updateProfileText: (field: "summary" | "objective", value: string) => void;
  startNewResume: () => void;
  setHydrationStatus: (status: HydrationStatus, message?: string) => void;
}

function withUpdatedAt(resume: ResumeData): ResumeData {
  return { ...resume, updatedAt: new Date().toISOString() };
}

function isResumeDraftShape(candidate: unknown): candidate is Partial<ResumeData> {
  if (!candidate || typeof candidate !== "object") return false;
  const value = candidate as Record<string, unknown>;
  return (
    typeof value.templateId === "string" &&
    Boolean(value.personalInfo && typeof value.personalInfo === "object") &&
    Array.isArray(value.experiences) &&
    Array.isArray(value.education) &&
    Array.isArray(value.technicalSkills) &&
    Array.isArray(value.softSkills) &&
    Boolean(value.customization && typeof value.customization === "object")
  );
}

export function migratePersistedState(
  persistedState: unknown,
  version = RESUME_STORAGE_VERSION,
): PersistedResumeState {
  if (version > RESUME_STORAGE_VERSION) {
    return { resume: createEmptyResume() };
  }

  if (!persistedState || typeof persistedState !== "object") {
    return { resume: createEmptyResume() };
  }

  const candidate =
    "resume" in persistedState
      ? (persistedState as { resume: unknown }).resume
      : persistedState;
  const parsed = resumeSchema.safeParse(candidate);

  if (parsed.success) return { resume: parsed.data };

  // Rascunhos podem conter URLs ainda incompletas ou cards recém-criados.
  // Preservamos a estrutura reconhecida e deixamos a validação final para a interface.
  if (isResumeDraftShape(candidate)) {
    const base = createEmptyResume();
    const draft = candidate as Partial<ResumeData>;
    return {
      resume: {
        ...base,
        ...draft,
        personalInfo: {
          ...base.personalInfo,
          ...(draft.personalInfo ?? {}),
        },
        customization: {
          ...base.customization,
          ...(draft.customization ?? {}),
        },
      },
    };
  }

  return { resume: createEmptyResume() };
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resume: createEmptyResume(),
      hydrationStatus: "loading",
      saveStatus: "idle",
      storageError: null,
      replaceResume: (resume) =>
        set({
          resume: withUpdatedAt(resume),
          saveStatus: "saved",
        }),
      updatePersonalInfo: (field, value) =>
        set((state) => ({
          resume: withUpdatedAt({
            ...state.resume,
            personalInfo: { ...state.resume.personalInfo, [field]: value },
          }),
          saveStatus: "saved",
        })),
      updateProfileText: (field, value) =>
        set((state) => ({
          resume: withUpdatedAt({ ...state.resume, [field]: value }),
          saveStatus: "saved",
        })),
      startNewResume: () =>
        set({
          resume: createEmptyResume(),
          saveStatus: "saved",
          storageError: null,
        }),
      setHydrationStatus: (hydrationStatus, storageError) =>
        set({ hydrationStatus, storageError: storageError ?? null }),
    }),
    {
      name: RESUME_STORAGE_KEY,
      version: RESUME_STORAGE_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ resume: state.resume }) as ResumeStore,
      migrate: (persistedState, version) =>
        migratePersistedState(persistedState, version) as ResumeStore,
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          state?.setHydrationStatus(
            "error",
            "Não foi possível restaurar os dados salvos. Você pode começar novamente.",
          );
          return;
        }
        state?.setHydrationStatus("ready");
      },
    },
  ),
);
