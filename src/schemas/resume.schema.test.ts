import { describe, expect, it } from "vitest";
import { finalResumeSchema, resumeSchema } from "@/schemas/resume.schema";
import { DEMO_RESUME } from "@/data/demo-resume";
import { FIELD_LIMITS } from "@/constants/field-limits";
import { createEmptyResume } from "@/utils/resume";

describe("resumeSchema", () => {
  it("aceita um currículo completo válido", () => {
    expect(resumeSchema.safeParse(DEMO_RESUME).success).toBe(true);
  });

  it("mantém o rascunho vazio, mas impede a finalização sem campos obrigatórios", () => {
    const emptyResume = createEmptyResume();

    expect(resumeSchema.safeParse(emptyResume).success).toBe(true);
    expect(finalResumeSchema.safeParse(emptyResume).success).toBe(false);
  });

  it("rejeita uma experiência cuja data final antecede a inicial", () => {
    const invalidResume = {
      ...DEMO_RESUME,
      experiences: [
        {
          ...DEMO_RESUME.experiences[0],
          isCurrent: false,
          startDate: "2025-01",
          endDate: "2024-01",
        },
      ],
    };

    expect(resumeSchema.safeParse(invalidResume).success).toBe(false);
  });

  it("rejeita textos que ultrapassam os limites sem cortá-los", () => {
    const invalidResume = {
      ...DEMO_RESUME,
      summary: "a".repeat(FIELD_LIMITS.summary + 1),
    };
    expect(resumeSchema.safeParse(invalidResume).success).toBe(false);
  });

  it("preserva links longos dentro do limite permitido", () => {
    const validResume = {
      ...DEMO_RESUME,
      personalInfo: {
        ...DEMO_RESUME.personalInfo,
        website: `https://exemplo.com/${"pagina-".repeat(20)}`,
      },
    };
    expect(resumeSchema.safeParse(validResume).success).toBe(true);
  });
});
