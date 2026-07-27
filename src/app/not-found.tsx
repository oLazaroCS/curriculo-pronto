import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found">
      <FileQuestion size={42} aria-hidden="true" />
      <span className="eyebrow">Página não encontrada</span>
      <h1>Este caminho não faz parte do seu currículo.</h1>
      <p>Volte ao início para continuar de onde parou.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft size={17} aria-hidden="true" />
        Voltar ao início
      </Link>
    </section>
  );
}
