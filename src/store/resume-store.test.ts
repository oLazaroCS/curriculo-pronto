import { describe, expect, it } from "vitest";
import { DEMO_RESUME } from "@/data/demo-resume";
import { migratePersistedState } from "@/store/resume-store";

describe("resume storage migration", () => {
  it("restaura dados válidos", () => {
    expect(migratePersistedState({ resume: DEMO_RESUME }).resume).toEqual(DEMO_RESUME);
  });

  it("substitui dados corrompidos por um currículo vazio", () => {
    const migrated = migratePersistedState({ resume: { unexpected: true } });
    expect(migrated.resume.personalInfo.fullName).toBe("");
    expect(migrated.resume.templateId).toBe("classic");
  });
});
