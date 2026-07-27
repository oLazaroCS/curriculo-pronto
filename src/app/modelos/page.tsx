import type { Metadata } from "next";
import { TemplateGalleryFoundation } from "@/components/templates/template-gallery-foundation";

export const metadata: Metadata = {
  title: "Escolha seu modelo",
};

export default function TemplatesPage() {
  return (
    <section className="page-section templates-page">
      <div className="container">
        <div className="page-heading centered-heading">
          <span className="eyebrow">Etapa 1 de 7</span>
          <h1>Qual estilo combina com a sua história?</h1>
          <p>
            Comece por uma direção visual. Você poderá preencher e personalizar os
            detalhes nas próximas etapas.
          </p>
        </div>
        <TemplateGalleryFoundation />
      </div>
    </section>
  );
}
