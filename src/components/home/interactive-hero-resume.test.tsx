import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { InteractiveHeroResume } from "./interactive-hero-resume";

describe("InteractiveHeroResume", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    });
  });

  it("troca a seção destacada ao clicar na prévia", () => {
    render(<InteractiveHeroResume />);

    expect(screen.getByText("Perfil revisado")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /prévia interativa de um currículo/i }),
    );

    expect(screen.getByText("Experiência atualizada")).toBeInTheDocument();
  });
});
