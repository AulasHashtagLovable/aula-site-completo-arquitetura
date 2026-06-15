import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Hero ocupa tela cheia apenas na home; nas demais a navbar ja inicia solida.
  const overHero = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile ao trocar de rota.
  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || !overHero || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-soft",
        solid
          ? "bg-paper/95 backdrop-blur-sm text-ink border-b border-sand"
          : "bg-transparent text-paper border-b border-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link
          to="/"
          className="font-display text-2xl font-medium tracking-tightish"
          aria-label="ARCH STUDIO, ir para o inicio"
        >
          {site.nome}
        </Link>

        {/* Navegacao desktop */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Principal">
          {navLinks.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              end={l.href === "/"}
              className={({ isActive }) =>
                cn(
                  "font-sans text-xs uppercase tracking-label transition-colors duration-300 ease-soft hover:text-clay",
                  isActive && "text-clay"
                )
              }
            >
              {l.rotulo}
            </NavLink>
          ))}
        </nav>

        {/* Botao mobile */}
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <nav
          className="border-t border-sand bg-paper md:hidden"
          aria-label="Principal mobile"
        >
          <div className="container flex flex-col py-6">
            {navLinks.map((l) => (
              <NavLink
                key={l.href}
                to={l.href}
                end={l.href === "/"}
                className={({ isActive }) =>
                  cn(
                    "py-3 font-sans text-sm uppercase tracking-label text-ink",
                    isActive && "text-clay"
                  )
                }
              >
                {l.rotulo}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
