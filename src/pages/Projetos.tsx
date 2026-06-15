import { useState } from "react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { projetos, categorias } from "@/data/projetos";
import { cn } from "@/lib/utils";

type Filtro = "Todos" | (typeof categorias)[number];

export function Projetos() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const lista =
    filtro === "Todos"
      ? projetos
      : projetos.filter((p) => p.categoria === filtro);

  const opcoes: Filtro[] = ["Todos", ...categorias];

  return (
    <Section className="pt-36 md:pt-44">
      <Reveal className="mb-12">
        <p className="label-eyebrow mb-6">Portfolio</p>
        <h1 className="display text-5xl leading-[1.05] md:text-7xl">Projetos</h1>
      </Reveal>

      {/* Filtro discreto por categoria */}
      <Reveal className="mb-16 flex flex-wrap gap-x-8 gap-y-3 border-b border-sand pb-6">
        {opcoes.map((opcao) => (
          <button
            key={opcao}
            type="button"
            onClick={() => setFiltro(opcao)}
            className={cn(
              "font-sans text-xs uppercase tracking-label transition-colors duration-300 ease-soft hover:text-clay",
              filtro === opcao ? "text-ink" : "text-stone"
            )}
            aria-pressed={filtro === opcao}
          >
            {opcao}
          </button>
        ))}
      </Reveal>

      {/* Grid assimetrico: alterna deslocamento e proporcao */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2">
        {lista.map((projeto, i) => (
          <Reveal
            key={projeto.slug}
            delay={(i % 2) * 100}
            className={cn(i % 2 === 1 && "md:mt-24")}
          >
            <ProjectCard
              projeto={projeto}
              aspect={i % 3 === 0 ? "paisagem" : "retrato"}
            />
          </Reveal>
        ))}
      </div>

      {lista.length === 0 && (
        <p className="font-sans text-sm text-stone">
          Nenhum projeto nesta categoria por enquanto.
        </p>
      )}
    </Section>
  );
}
