import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { getProjeto, getProjetoVizinho } from "@/data/projetos";
import { NaoEncontrado } from "./NaoEncontrado";

export function ProjetoDetalhe() {
  const { slug } = useParams();
  const projeto = slug ? getProjeto(slug) : undefined;

  if (!projeto) return <NaoEncontrado />;

  const proximo = getProjetoVizinho(projeto.slug);

  const meta = [
    { rotulo: "Ano", valor: String(projeto.ano) },
    { rotulo: "Local", valor: projeto.local },
    { rotulo: "Area", valor: projeto.area },
    { rotulo: "Categoria", valor: projeto.categoria },
    { rotulo: "Cliente", valor: projeto.cliente },
  ];

  return (
    <>
      {/* Capa grande */}
      <section className="pt-20">
        <div className="container pt-12">
          <Reveal>
            <p className="label-eyebrow mb-4">
              {projeto.numero} &mdash; {projeto.categoria}
            </p>
            <h1 className="display text-5xl leading-[1.02] md:text-8xl">
              {projeto.nome}
            </h1>
          </Reveal>
        </div>
        <Reveal className="container mt-12">
          <div className="overflow-hidden bg-sand/40">
            <img
              src={projeto.capa}
              alt={`${projeto.nome}, vista principal`}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Metadados + descricao */}
      <Section spacing="large">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Coluna lateral de metadados */}
          <Reveal className="md:col-span-3">
            <dl className="space-y-6">
              {meta.map((m) => (
                <div key={m.rotulo}>
                  <dt className="label-eyebrow mb-1">{m.rotulo}</dt>
                  <dd className="font-sans text-sm text-ink">{m.valor}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Texto descritivo */}
          <Reveal className="md:col-span-7 md:col-start-5" delay={100}>
            <div className="max-w-prose space-y-6 font-sans text-lg leading-relaxed text-ink">
              {projeto.descricao.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Galeria vertical com respiro */}
      <section className="pb-24 md:pb-32">
        <div className="container space-y-12 md:space-y-20">
          {projeto.galeria.map((img, i) => (
            <Reveal key={i}>
              <div className="overflow-hidden bg-sand/40">
                <img
                  src={img}
                  alt={`${projeto.nome}, imagem ${i + 1}`}
                  loading="lazy"
                  className={
                    i % 2 === 0
                      ? "aspect-[16/10] w-full object-cover"
                      : "mx-auto aspect-[4/5] w-full object-cover md:w-2/3"
                  }
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Navegacao para o proximo projeto */}
      <Section className="border-t border-sand" spacing="default">
        <Link to={`/projetos/${proximo.slug}`} className="group block">
          <Reveal className="flex items-center justify-between gap-6">
            <div>
              <p className="label-eyebrow mb-3">Proximo projeto</p>
              <p className="display text-4xl transition-colors duration-300 ease-soft group-hover:text-clay md:text-6xl">
                {proximo.nome}
              </p>
            </div>
            <ArrowRight
              className="shrink-0 text-stone transition-all duration-300 ease-soft group-hover:translate-x-2 group-hover:text-clay"
              size={40}
              strokeWidth={1}
            />
          </Reveal>
        </Link>
      </Section>
    </>
  );
}
