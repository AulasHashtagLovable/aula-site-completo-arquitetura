import { Link } from "react-router-dom";
import type { Projeto } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  projeto: Projeto;
  className?: string;
  /** proporcao da imagem; sustenta o layout assimetrico */
  aspect?: "retrato" | "paisagem" | "quadrado";
}

const aspectMap = {
  retrato: "aspect-[3/4]",
  paisagem: "aspect-[4/3]",
  quadrado: "aspect-square",
};

export function ProjectCard({ projeto, className, aspect }: ProjectCardProps) {
  const ratio = aspect ?? projeto.orientacao;

  return (
    <Link
      to={`/projetos/${projeto.slug}`}
      className={cn("group block", className)}
    >
      <div className="overflow-hidden bg-sand/40">
        <img
          src={projeto.capa}
          alt={`${projeto.nome}, ${projeto.categoria}`}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover grayscale transition-all duration-700 ease-soft group-hover:scale-[1.03] group-hover:grayscale-0",
            aspectMap[ratio]
          )}
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div>
          <p className="label-eyebrow mb-1">
            {projeto.numero} &mdash; {projeto.categoria}
          </p>
          <h3 className="font-display text-2xl font-light tracking-tightish text-ink transition-colors duration-300 ease-soft group-hover:text-clay">
            {projeto.nome}
          </h3>
        </div>
        <span className="font-sans text-xs text-stone">{projeto.ano}</span>
      </div>
    </Link>
  );
}
