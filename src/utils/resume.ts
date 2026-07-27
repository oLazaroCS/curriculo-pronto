import type { ResumeData } from "@/types/resume";
import { RESUME_SECTIONS } from "@/types/resume";

export function createEmptyResume(): ResumeData {
  return {
    templateId: "classic",
    personalInfo: {
      fullName: "",
      professionalTitle: "",
      location: "",
      phone: "",
      email: "",
      linkedin: "",
      github: "",
      website: "",
      otherLinks: [],
      photo: null,
    },
    profileMode: "summary",
    summary: "",
    objective: "",
    experiences: [],
    education: [],
    technicalSkills: [],
    softSkills: [],
    courses: [],
    certifications: [],
    languages: [],
    projects: [],
    volunteerWork: [],
    awards: [],
    publications: [],
    additionalInformation: "",
    sectionOrder: [...RESUME_SECTIONS],
    customization: {
      fontFamily: "Arial",
      colorId: "ink",
      enabledSections: [...RESUME_SECTIONS],
    },
    updatedAt: new Date().toISOString(),
  };
}

export function sanitizeFileName(value: string): string {
  const normalized = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `curriculo-${normalized || "profissional"}.pdf`;
}

export function formatMonthYear(value: string): string {
  if (!/^\d{4}-\d{2}$/.test(value)) return value;
  const [year, month] = value.split("-");
  return new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1)));
}

export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  if (from < 0 || to < 0 || from >= items.length || to >= items.length || from === to) {
    return [...items];
  }

  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
