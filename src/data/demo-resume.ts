import type { ResumeData } from "@/types/resume";
import { RESUME_SECTIONS } from "@/types/resume";

export const DEMO_RESUME: ResumeData = {
  templateId: "classic",
  personalInfo: {
    fullName: "Marina Costa",
    professionalTitle: "Product Designer",
    location: "Belo Horizonte, MG",
    phone: "(31) 99999-0000",
    email: "marina.costa@exemplo.com",
    linkedin: "https://linkedin.com/in/marinacosta",
    github: "",
    website: "https://marinacosta.design",
    otherLinks: [],
    photo: null,
  },
  profileMode: "summary",
  summary:
    "Designer de produtos digitais com experiência em transformar problemas complexos em experiências claras, acessíveis e orientadas a resultados.",
  objective: "",
  experiences: [
    {
      id: "demo-experience-1",
      role: "Product Designer Sênior",
      company: "Horizonte Tecnologia",
      location: "Remoto",
      startDate: "2022-03",
      endDate: "",
      isCurrent: true,
      description:
        "Liderança do processo de descoberta e evolução de produtos B2B em parceria com produto e engenharia.",
      achievements:
        "Redução de 28% no tempo de conclusão do fluxo principal após pesquisa e redesign.",
    },
  ],
  education: [
    {
      id: "demo-education-1",
      course: "Design Digital",
      institution: "Universidade Exemplo",
      location: "Belo Horizonte, MG",
      degreeLevel: "Bacharelado",
      startDate: "2015-02",
      endDate: "2018-12",
      isCurrent: false,
      description: "",
    },
  ],
  technicalSkills: [
    { id: "demo-skill-1", name: "Product discovery", category: "technical" },
    { id: "demo-skill-2", name: "Design systems", category: "technical" },
    { id: "demo-skill-3", name: "Figma", category: "technical" },
  ],
  softSkills: [
    { id: "demo-soft-skill-1", name: "Facilitação", category: "soft" },
    { id: "demo-soft-skill-2", name: "Comunicação", category: "soft" },
  ],
  courses: [],
  certifications: [],
  languages: [{ id: "demo-language-1", name: "Inglês", proficiency: "Avançado" }],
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
  updatedAt: "2026-01-01T12:00:00.000Z",
};
