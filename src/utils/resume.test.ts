import { describe, expect, it } from "vitest";
import { formatMonthYear, moveItem, sanitizeFileName } from "@/utils/resume";

describe("resume utils", () => {
  it("gera um nome seguro para o PDF", () => {
    expect(sanitizeFileName("  João da Silva  ")).toBe("curriculo-joao-da-silva.pdf");
  });

  it("formata mês e ano em português", () => {
    expect(formatMonthYear("2026-07")).toMatch(/jul.*2026/i);
  });

  it("reordena itens sem alterar o array original", () => {
    const original = ["a", "b", "c"];
    expect(moveItem(original, 0, 2)).toEqual(["b", "c", "a"]);
    expect(original).toEqual(["a", "b", "c"]);
  });
});
