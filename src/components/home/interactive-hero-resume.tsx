"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const stages = [
  { label: "Perfil revisado", section: "profile" },
  { label: "Experiência atualizada", section: "experience" },
  { label: "Alterações salvas", section: "skills" },
] as const;

export function InteractiveHeroResume() {
  const visualRef = useRef<HTMLButtonElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reducedMotion) return;

    const timer = window.setInterval(
      () => setStage((current) => (current + 1) % stages.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, []);

  const updateTilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-y", `${horizontal * 8}deg`);
    event.currentTarget.style.setProperty("--tilt-x", `${vertical * -7}deg`);
    event.currentTarget.style.setProperty("--glow-x", `${(horizontal + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--glow-y", `${(vertical + 0.5) * 100}%`);
  };

  const resetTilt = () => {
    visualRef.current?.style.setProperty("--tilt-y", "1.5deg");
    visualRef.current?.style.setProperty("--tilt-x", "0deg");
    visualRef.current?.style.setProperty("--glow-x", "52%");
    visualRef.current?.style.setProperty("--glow-y", "38%");
  };

  const active = stages[stage];

  return (
    <button
      ref={visualRef}
      className="hero-visual hero-interactive"
      type="button"
      aria-label="Prévia interativa de um currículo. Clique para alternar a seção destacada."
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
      onBlur={resetTilt}
      onClick={() => setStage((current) => (current + 1) % stages.length)}
    >
      <span className="visual-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      <span className="hero-paper-wrap" aria-hidden="true">
        <span className="paper-back paper-back-one" />
        <span className="paper-back paper-back-two" />
        <span className="hero-document">
          <span className="document-top">
            <span className="document-avatar">
              MC
              <i />
            </span>
            <span className="document-identity">
              <span className="document-name" />
              <span className="document-role" />
            </span>
          </span>
          <span className="document-rule" />

          <span
            className={`document-section interactive-section ${
              active.section === "profile" ? "is-active" : ""
            }`}
          >
            <span className="document-section-label">
              Perfil
              <i />
            </span>
            <span className="document-line" />
            <span className="document-line" />
            <span className="document-line short" />
          </span>

          <span
            className={`document-section interactive-section ${
              active.section === "experience" ? "is-active" : ""
            }`}
          >
            <span className="document-section-label">
              Experiência
              <i />
            </span>
            <span className="document-columns">
              <span className="document-block">
                <i />
                <i />
                <i />
              </span>
              <span className="document-block">
                <i />
                <i />
              </span>
            </span>
          </span>

          <span
            className={`document-tags interactive-section ${
              active.section === "skills" ? "is-active" : ""
            }`}
          >
            <span />
            <span />
            <span />
          </span>

          <span className="document-cursor">
            <i />
            Editando agora
          </span>
        </span>
      </span>

      <span className="floating-chip chip-top" aria-hidden="true">
        <span className="status-pulse" />
        {active.label}
      </span>
      <span className="floating-chip chip-bottom" aria-hidden="true">
        <span className="success-icon">✓</span>
        Prévia ao vivo
      </span>
      <span className="interaction-hint" aria-hidden="true">
        Mova o cursor
      </span>
    </button>
  );
}
