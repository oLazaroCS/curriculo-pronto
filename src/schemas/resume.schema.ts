import { z } from "zod";
import { FIELD_LIMITS, IMAGE_UPLOAD_RULES } from "@/constants/field-limits";
import { FONT_FAMILIES, RESUME_SECTIONS } from "@/types/resume";

const optionalUrl = z
  .string()
  .max(FIELD_LIMITS.url, `Use no máximo ${FIELD_LIMITS.url} caracteres.`)
  .refine(
    (value) => value === "" || z.string().url().safeParse(value).success,
    "Informe uma URL válida, incluindo http:// ou https://.",
  );

const optionalMonth = z
  .string()
  .refine(
    (value) => value === "" || /^\d{4}-(0[1-9]|1[0-2])$/.test(value),
    "Data inválida.",
  );

const repeatableItem = {
  id: z.string().min(1, "O item precisa de um identificador."),
};

const datedRange = <T extends z.ZodRawShape>(shape: T) =>
  z.object(shape).superRefine((value, context) => {
    const dates = value as { startDate?: string; endDate?: string; isCurrent?: boolean };
    if (
      dates.startDate &&
      dates.endDate &&
      !dates.isCurrent &&
      dates.endDate < dates.startDate
    ) {
      context.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "A data final não pode ser anterior à data inicial.",
      });
    }
  });

export const professionalLinkSchema = z.object({
  ...repeatableItem,
  label: z.string().min(1, "Informe um rótulo.").max(50),
  url: optionalUrl,
});

export const photoSchema = z.object({
  dataUrl: z.string().startsWith("data:image/", "Imagem inválida."),
  fileName: z.string().min(1).max(255),
  mimeType: z.enum(IMAGE_UPLOAD_RULES.acceptedMimeTypes),
  size: z.number().positive().max(IMAGE_UPLOAD_RULES.maxSizeInBytes),
  positionX: z.number().min(0).max(100),
  positionY: z.number().min(0).max(100),
  zoom: z.number().min(1).max(3),
});

export const personalInfoSchema = z.object({
  fullName: z.string().max(FIELD_LIMITS.fullName),
  professionalTitle: z.string().max(FIELD_LIMITS.professionalTitle),
  location: z.string().max(FIELD_LIMITS.location),
  phone: z
    .string()
    .max(FIELD_LIMITS.phone)
    .refine(
      (value) => value === "" || /^[+()\d\s.-]{8,30}$/.test(value),
      "Informe um telefone válido.",
    ),
  email: z
    .string()
    .max(FIELD_LIMITS.email)
    .refine(
      (value) => value === "" || z.string().email().safeParse(value).success,
      "Informe um e-mail válido.",
    ),
  linkedin: optionalUrl,
  github: optionalUrl,
  website: optionalUrl,
  otherLinks: z.array(professionalLinkSchema),
  photo: photoSchema.nullable(),
});

export const experienceSchema = datedRange({
  ...repeatableItem,
  role: z.string().max(FIELD_LIMITS.experienceRole),
  company: z.string().max(FIELD_LIMITS.company),
  location: z.string().max(FIELD_LIMITS.location),
  startDate: optionalMonth,
  endDate: optionalMonth,
  isCurrent: z.boolean(),
  description: z.string().max(FIELD_LIMITS.experienceDescription),
  achievements: z.string().max(FIELD_LIMITS.experienceDescription),
});

export const educationSchema = datedRange({
  ...repeatableItem,
  course: z.string().max(FIELD_LIMITS.educationCourse),
  institution: z.string().max(FIELD_LIMITS.institution),
  location: z.string().max(FIELD_LIMITS.location),
  degreeLevel: z.string().max(80),
  startDate: optionalMonth,
  endDate: optionalMonth,
  isCurrent: z.boolean(),
  description: z.string().max(FIELD_LIMITS.educationDescription),
});

export const skillSchema = z.object({
  ...repeatableItem,
  name: z.string().min(1, "Informe a competência.").max(FIELD_LIMITS.skill),
  category: z.enum(["technical", "soft"]),
});

export const courseSchema = z.object({
  ...repeatableItem,
  name: z.string().max(FIELD_LIMITS.courseOrCertification),
  institution: z.string().max(FIELD_LIMITS.institution),
  completionDate: optionalMonth,
  workload: z.string().max(50),
  description: z.string().max(FIELD_LIMITS.genericDescription),
});

export const certificationSchema = z.object({
  ...repeatableItem,
  name: z.string().max(FIELD_LIMITS.courseOrCertification),
  issuer: z.string().max(FIELD_LIMITS.institution),
  issueDate: optionalMonth,
  credentialUrl: optionalUrl,
  description: z.string().max(FIELD_LIMITS.genericDescription),
});

export const languageSchema = z.object({
  ...repeatableItem,
  name: z.string().min(1).max(80),
  proficiency: z.string().min(1).max(80),
});

export const projectSchema = datedRange({
  ...repeatableItem,
  name: z.string().max(FIELD_LIMITS.projectName),
  role: z.string().max(FIELD_LIMITS.professionalTitle),
  url: optionalUrl,
  startDate: optionalMonth,
  endDate: optionalMonth,
  description: z.string().max(FIELD_LIMITS.projectDescription),
});

export const volunteerWorkSchema = datedRange({
  ...repeatableItem,
  role: z.string().max(FIELD_LIMITS.experienceRole),
  organization: z.string().max(FIELD_LIMITS.company),
  startDate: optionalMonth,
  endDate: optionalMonth,
  description: z.string().max(FIELD_LIMITS.genericDescription),
});

export const awardSchema = z.object({
  ...repeatableItem,
  title: z.string().max(FIELD_LIMITS.courseOrCertification),
  issuer: z.string().max(FIELD_LIMITS.institution),
  date: optionalMonth,
  description: z.string().max(FIELD_LIMITS.genericDescription),
});

export const publicationSchema = z.object({
  ...repeatableItem,
  title: z.string().max(FIELD_LIMITS.courseOrCertification),
  publisher: z.string().max(FIELD_LIMITS.institution),
  date: optionalMonth,
  url: optionalUrl,
  description: z.string().max(FIELD_LIMITS.genericDescription),
});

export const resumeSchema = z.object({
  templateId: z.string().min(1),
  personalInfo: personalInfoSchema,
  profileMode: z.enum(["summary", "objective", "none"]),
  summary: z.string().max(FIELD_LIMITS.summary),
  objective: z.string().max(FIELD_LIMITS.objective),
  experiences: z.array(experienceSchema),
  education: z.array(educationSchema),
  technicalSkills: z.array(skillSchema),
  softSkills: z.array(skillSchema),
  courses: z.array(courseSchema),
  certifications: z.array(certificationSchema),
  languages: z.array(languageSchema),
  projects: z.array(projectSchema),
  volunteerWork: z.array(volunteerWorkSchema),
  awards: z.array(awardSchema),
  publications: z.array(publicationSchema),
  additionalInformation: z.string().max(FIELD_LIMITS.genericDescription),
  sectionOrder: z.array(z.enum(RESUME_SECTIONS)),
  customization: z.object({
    fontFamily: z.enum(FONT_FAMILIES),
    colorId: z.string().min(1),
    enabledSections: z.array(z.enum(RESUME_SECTIONS)),
  }),
  updatedAt: z.string().datetime(),
});

export const finalResumeSchema = resumeSchema.superRefine((resume, context) => {
  const requiredFields = [
    ["fullName", resume.personalInfo.fullName, "Informe seu nome completo."],
    [
      "professionalTitle",
      resume.personalInfo.professionalTitle,
      "Informe seu cargo ou título profissional.",
    ],
    ["email", resume.personalInfo.email, "Informe seu e-mail."],
  ] as const;

  requiredFields.forEach(([field, value, message]) => {
    if (!value.trim()) {
      context.addIssue({
        code: "custom",
        path: ["personalInfo", field],
        message,
      });
    }
  });

  if (resume.profileMode === "summary" && !resume.summary.trim()) {
    context.addIssue({
      code: "custom",
      path: ["summary"],
      message: "Escreva um resumo ou escolha não utilizar esta seção.",
    });
  }

  if (resume.profileMode === "objective" && !resume.objective.trim()) {
    context.addIssue({
      code: "custom",
      path: ["objective"],
      message: "Escreva um objetivo ou escolha não utilizar esta seção.",
    });
  }

  resume.experiences.forEach((item, index) => {
    if (!item.role.trim()) {
      context.addIssue({
        code: "custom",
        path: ["experiences", index, "role"],
        message: "Informe o cargo da experiência.",
      });
    }
    if (!item.company.trim()) {
      context.addIssue({
        code: "custom",
        path: ["experiences", index, "company"],
        message: "Informe a empresa da experiência.",
      });
    }
  });

  resume.education.forEach((item, index) => {
    if (!item.course.trim()) {
      context.addIssue({
        code: "custom",
        path: ["education", index, "course"],
        message: "Informe o curso da formação.",
      });
    }
    if (!item.institution.trim()) {
      context.addIssue({
        code: "custom",
        path: ["education", index, "institution"],
        message: "Informe a instituição da formação.",
      });
    }
  });

  const skillNames = [...resume.technicalSkills, ...resume.softSkills].map((skill) =>
    skill.name.trim().toLocaleLowerCase("pt-BR"),
  );
  if (new Set(skillNames).size !== skillNames.length) {
    context.addIssue({
      code: "custom",
      path: ["technicalSkills"],
      message: "Remova competências duplicadas.",
    });
  }
});

export type ResumeFormData = z.infer<typeof resumeSchema>;
