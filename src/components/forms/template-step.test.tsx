import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TemplateStep } from "@/components/forms/template-step";
import { DEMO_RESUME } from "@/data/demo-resume";

describe("TemplateStep", () => {
  it("seleciona um modelo e aplica sua configuração inicial", () => {
    const onChange = vi.fn();
    render(<TemplateStep data={DEMO_RESUME} onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: /Moderno/i }));

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        templateId: "modern",
        customization: expect.objectContaining({ colorId: "violet" }),
      }),
    );
  });
});
