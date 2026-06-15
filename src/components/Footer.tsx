import { Link } from "react-router-dom";
import { navLinks, site } from "@/data/site";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-paper">
      <div className="container py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Logo e posicionamento */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-3xl font-medium tracking-tightish"
            >
              {site.nome}
            </Link>
            <p className="mt-4 max-w-xs font-display text-lg font-light leading-snug text-stone">
              {site.posicionamento}
            </p>
          </div>

          {/* Navegacao */}
          <div className="md:col-span-3">
            <p className="label-eyebrow mb-5">Navegacao</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="font-sans text-sm text-ink transition-colors duration-300 ease-soft hover:text-clay"
                  >
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="md:col-span-2">
            <p className="label-eyebrow mb-5">Contato</p>
            <ul className="space-y-3 font-sans text-sm text-ink">
              <li>{site.contato.endereco}</li>
              <li>
                <a
                  href={`mailto:${site.contato.email}`}
                  className="transition-colors duration-300 ease-soft hover:text-clay"
                >
                  {site.contato.email}
                </a>
              </li>
              <li>{site.contato.telefone}</li>
            </ul>
          </div>

          {/* Redes */}
          <div className="md:col-span-2">
            <p className="label-eyebrow mb-5">Redes</p>
            <ul className="space-y-3">
              {site.redes.map((r) => (
                <li key={r.nome}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-sm text-ink transition-colors duration-300 ease-soft hover:text-clay"
                  >
                    {r.nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-sand pt-8 font-sans text-xs uppercase tracking-label text-stone md:flex-row md:items-center md:justify-between">
          <span>
            &copy; {ano} {site.nome}
          </span>
          <span>Arquitetura e interiores</span>
        </div>
      </div>
    </footer>
  );
}
