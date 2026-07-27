import Link from "next/link";
import { FileText, ShieldCheck } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Currículo Pronto — página inicial">
          <span className="brand-mark" aria-hidden="true">
            <FileText size={20} strokeWidth={2.2} />
          </span>
          <span>Currículo Pronto</span>
        </Link>

        <nav className="main-nav" aria-label="Navegação principal">
          <Link href="/modelos">Modelos</Link>
          <Link href="/construtor">Meu currículo</Link>
          <span className="privacy-note">
            <ShieldCheck size={15} aria-hidden="true" />
            Dados só neste navegador
          </span>
        </nav>
      </div>
    </header>
  );
}
