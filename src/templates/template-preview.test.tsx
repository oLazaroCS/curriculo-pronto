import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ClassicPreview } from "@/templates/classic/preview";
import { ProfessionalPreview } from "@/templates/professional/preview";
import { DEMO_PHOTO } from "@/data/demo-photo";
import { DEMO_RESUME } from "@/data/demo-resume";

describe("resume template preview", () => {
  it("oculta seções sem conteúdo", () => {
    render(<ClassicPreview data={DEMO_RESUME} />);

    expect(screen.getByText("Experiência profissional")).toBeInTheDocument();
    expect(screen.queryByText("Prêmios e reconhecimentos")).not.toBeInTheDocument();
    expect(screen.queryByText("Publicações")).not.toBeInTheDocument();
  });

  it("mantém links associados ao texto exibido", () => {
    render(<ClassicPreview data={DEMO_RESUME} />);
    const portfolio = screen.getByRole("link", {
      name: /Site ou portfólio:.*marinacosta\.design/i,
    });
    expect(portfolio).toHaveAttribute("href", "https://marinacosta.design");
  });

  it("exibe a foto nos modelos que oferecem esse recurso", () => {
    render(
      <ProfessionalPreview
        data={{
          ...DEMO_RESUME,
          templateId: "professional",
          personalInfo: { ...DEMO_RESUME.personalInfo, photo: DEMO_PHOTO },
        }}
      />,
    );
    expect(screen.getByRole("img", { name: "Foto de Marina Costa" })).toHaveAttribute(
      "src",
      DEMO_PHOTO.dataUrl,
    );
  });
});
