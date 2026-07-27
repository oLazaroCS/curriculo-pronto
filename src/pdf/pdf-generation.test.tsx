// @vitest-environment node

import { renderToBuffer } from "@react-pdf/renderer";
import { describe, expect, it } from "vitest";
import { DEMO_RESUME } from "@/data/demo-resume";
import { getPdfTemplate } from "@/pdf/registry";
import { TEMPLATE_CATALOG } from "@/constants/templates";

describe("PDF generation", () => {
  it("gera um documento PDF real, não uma captura de tela", async () => {
    const ClassicPdf = getPdfTemplate("classic");
    const buffer = await renderToBuffer(<ClassicPdf data={DEMO_RESUME} />);
    expect(buffer.subarray(0, 4).toString()).toBe("%PDF");
    expect(buffer.length).toBeGreaterThan(1000);
  }, 20_000);

  it.each(TEMPLATE_CATALOG.map((template) => template.id))(
    "gera o modelo %s sem perder a estrutura PDF",
    async (templateId) => {
      const PdfTemplate = getPdfTemplate(templateId);
      const data = { ...DEMO_RESUME, templateId };
      const buffer = await renderToBuffer(<PdfTemplate data={data} />);
      expect(buffer.subarray(0, 4).toString()).toBe("%PDF");
    },
    20_000,
  );

  it("pagina currículos longos em três ou mais páginas", async () => {
    const ClassicPdf = getPdfTemplate("classic");
    const experiences = Array.from({ length: 14 }, (_, index) => ({
      ...DEMO_RESUME.experiences[0],
      id: `long-experience-${index}`,
      role: `Experiência profissional ${index + 1}`,
      description: `${"Descrição detalhada das responsabilidades e atividades. ".repeat(20)}`,
      achievements: `${"Resultado relevante alcançado com impacto mensurável. ".repeat(8)}`,
    }));
    const buffer = await renderToBuffer(
      <ClassicPdf data={{ ...DEMO_RESUME, experiences }} />,
    );
    const pageMarkers = buffer.toString("latin1").match(/\/Type\s*\/Page(?!s)\b/g);
    expect(pageMarkers?.length ?? 0).toBeGreaterThanOrEqual(3);
  }, 30_000);
});
