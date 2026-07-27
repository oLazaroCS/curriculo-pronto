import Link from "next/link";
import {
  ArrowRight,
  Eye,
  FileCheck2,
  Layers3,
  LockKeyhole,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import { InteractiveHeroResume } from "@/components/home/interactive-hero-resume";

const benefits = [
  {
    icon: MousePointer2,
    title: "Feito passo a passo",
    text: "Você responde, a gente organiza. Sem precisar dominar design.",
  },
  {
    icon: Eye,
    title: "Prévia enquanto escreve",
    text: "Veja cada informação tomar forma no currículo em tempo real.",
  },
  {
    icon: LockKeyhole,
    title: "Seus dados são seus",
    text: "O conteúdo fica salvo apenas no navegador deste dispositivo.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={15} aria-hidden="true" />
              Simples por fora, profissional no resultado
            </span>
            <h1>Um currículo que conta bem a sua história.</h1>
            <p>
              Escolha um modelo, preencha suas experiências com orientação e acompanhe o
              resultado enquanto escreve.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/modelos">
                Criar meu currículo
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <Link className="button button-secondary button-large" href="/construtor">
                Continuar rascunho
              </Link>
            </div>
            <div className="trust-row" aria-label="Características do serviço">
              <span>
                <FileCheck2 size={16} aria-hidden="true" /> Sem cadastro
              </span>
              <span>
                <LockKeyhole size={16} aria-hidden="true" /> Armazenamento local
              </span>
              <span>
                <Layers3 size={16} aria-hidden="true" /> Estrutura preparada para PDF
              </span>
            </div>
          </div>

          <InteractiveHeroResume />
        </div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <div className="section-intro">
            <span className="eyebrow">Menos preocupação, mais clareza</span>
            <h2>Você cuida da sua história. A estrutura cuida do resto.</h2>
          </div>
          <div className="benefits-grid">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article className="benefit-card" key={title}>
                <span className="benefit-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
