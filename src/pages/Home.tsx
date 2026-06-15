import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { projetosDestaque } from "@/data/projetos";
import { premios, clientes } from "@/data/premios";
import { images } from "@/data/images";
import { site } from "@/data/site";

export function Home() {
  return (
    <>
      {/* HERO em tela cheia */}
      <section className="relative flex h-screen min-h-[640px] items-end overflow-hidden">
        <img
          src={images.heroHome}
          alt="Fachada de concreto banhada por luz natural"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/30" aria-hidden />
        <div className="container relative z-10 pb-20 text-paper">
          <h1 className="font-display text-[18vw] font-light leading-[0.85] tracking-tightish md:text-[12vw]">
            ARCH
            <br />
            STUDIO
          </h1>
          <p className="mt-6 max-w-md font-sans text-base font-light text-paper/90">
            {site.posicionamento}
          </p>
        </div>

        {/* Indicador de scroll discreto */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-paper/80">
          <span className="block h-12 w-px animate-pulse bg-paper/60" aria-hidden />
        </div>
      </section>

      {/* PROJETOS EM DESTAQUE, layout assimetrico */}
      <Section spacing="large">
        <Reveal className="mb-16 flex items-end justify-between">
          <div>
            <p className="label-eyebrow mb-4">Selecao</p>
            <h2 className="display text-5xl md:text-6xl">Projetos em destaque</h2>
          </div>
          <Link
            to="/projetos"
            className="hidden font-sans text-xs uppercase tracking-label text-stone transition-colors duration-300 ease-soft hover:text-clay md:block"
          >
            Ver todos
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
          {/* Primeiro projeto, grande, deslocado */}
          {projetosDestaque[0] && (
            <Reveal className="md:col-span-7">
              <ProjectCard projeto={projetosDestaque[0]} aspect="paisagem" />
            </Reveal>
          )}
          {/* Segundo, retrato, empurrado para baixo */}
          {projetosDestaque[1] && (
            <Reveal className="md:col-span-5 md:mt-32" delay={120}>
              <ProjectCard projeto={projetosDestaque[1]} aspect="retrato" />
            </Reveal>
          )}
          {/* Terceiro, retrato, na coluna inicial */}
          {projetosDestaque[2] && (
            <Reveal className="md:col-span-5 md:col-start-2">
              <ProjectCard projeto={projetosDestaque[2]} aspect="paisagem" />
            </Reveal>
          )}
        </div>

        <div className="mt-16 md:hidden">
          <Button asChild variant="link">
            <Link to="/projetos">Ver todos os projetos</Link>
          </Button>
        </div>
      </Section>

      {/* FILOSOFIA, coluna estreita com citacao */}
      <Section className="border-t border-sand">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label-eyebrow">Filosofia</p>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-5" delay={100}>
            <p className="display text-3xl leading-[1.25] md:text-4xl">
              Projetamos para o tempo, nao para o instante. Cada espaco comeca
              por uma pergunta simples: como se vive aqui?
            </p>
            <div className="mt-10 max-w-prose space-y-6 font-sans text-base leading-relaxed text-stone">
              <p>
                Nosso trabalho parte da contencao. Acreditamos que o luxo esta no
                respiro, na luz bem colocada e na materia que envelhece com
                dignidade. Reduzimos cada projeto ao seu nucleo essencial e o
                executamos com rigor.
              </p>
              <p>
                Do estudo preliminar a obra concluida, acompanhamos cada decisao
                de perto, convencidos de que a boa arquitetura se revela nos
                detalhes que quase nao se percebem.
              </p>
            </div>
            <div className="mt-10">
              <Button asChild variant="link">
                <Link to="/sobre">Conheca o estudio</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* PREMIOS E CLIENTES */}
      <Section className="border-t border-sand" spacing="compact">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="label-eyebrow mb-8">Reconhecimento</p>
            <ul className="divide-y divide-sand">
              {premios.map((p, i) => (
                <li
                  key={i}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="font-sans text-sm text-ink">{p.titulo}</span>
                  <span className="shrink-0 font-sans text-xs uppercase tracking-label text-stone">
                    {p.ano}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={100}>
            <p className="label-eyebrow mb-8">Clientes</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
              {clientes.map((c) => (
                <li
                  key={c}
                  className="font-sans text-xs uppercase tracking-label text-stone"
                >
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* CTA FINAL */}
      <Section className="border-t border-sand" spacing="large">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label-eyebrow mb-6">Vamos conversar</p>
          <p className="display text-4xl leading-tight md:text-6xl">
            Tem um terreno, uma ideia ou um espaco para transformar?
          </p>
          <div className="mt-12">
            <Button asChild variant="outline">
              <Link to="/contato">Iniciar um projeto</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
