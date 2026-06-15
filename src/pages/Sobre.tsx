import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { images } from "@/data/images";
import { equipe } from "@/data/site";

const fotosEquipe = [images.equipe1, images.equipe2, images.equipe3, images.equipe4];

const valores = [
  {
    titulo: "Contencao",
    texto:
      "Reduzimos cada projeto ao essencial. O que permanece foi escolhido com intencao.",
  },
  {
    titulo: "Materia",
    texto:
      "Trabalhamos com materiais honestos, que aceitam o tempo e contam a historia do lugar.",
  },
  {
    titulo: "Luz",
    texto:
      "A luz natural e o primeiro material do projeto. Tudo se organiza ao redor dela.",
  },
  {
    titulo: "Rigor",
    texto:
      "Acompanhamos cada etapa de perto, do estudo preliminar ao ultimo detalhe da obra.",
  },
];

export function Sobre() {
  return (
    <>
      {/* Cabecalho editorial */}
      <Section className="pt-36 md:pt-44" spacing="compact">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="label-eyebrow mb-6">O estudio</p>
            <h1 className="display text-5xl leading-[1.05] md:text-7xl">
              Arquitetura que se entrega devagar.
            </h1>
          </Reveal>
          <Reveal
            className="space-y-6 self-end font-sans text-base leading-relaxed text-stone md:col-span-4 md:col-start-9"
            delay={120}
          >
            <p>
              Fundado em 2014, o ARCH STUDIO e um escritorio de arquitetura e
              interiores dedicado a projetos que privilegiam o respiro, a luz e a
              permanencia.
            </p>
            <p>
              Trabalhamos em residencias, espacos culturais e comerciais, sempre
              partindo do mesmo principio: menos, porem melhor.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Imagem larga */}
      <Reveal>
        <div className="container">
          <div className="overflow-hidden bg-sand/40">
            <img
              src={images.heroSobre}
              alt="Estrutura arquitetonica em concreto e vidro"
              className="aspect-[16/9] w-full object-cover grayscale"
            />
          </div>
        </div>
      </Reveal>

      {/* Abordagem */}
      <Section spacing="large">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label-eyebrow">Abordagem</p>
          </Reveal>
          <Reveal className="md:col-span-8 md:col-start-5" delay={100}>
            <p className="display text-3xl leading-[1.25] md:text-4xl">
              Cada projeto comeca com a escuta. Observamos o terreno, a luz, o
              modo de vida de quem vai habitar.
            </p>
            <div className="mt-10 max-w-prose space-y-6 font-sans text-base leading-relaxed text-stone">
              <p>
                So depois de entender o lugar comecamos a desenhar. Essa ordem
                evita gestos arbitrarios e garante que cada decisao tenha origem
                em uma necessidade real.
              </p>
              <p>
                Mantemos uma equipe enxuta e envolvida em todas as fases, o que
                preserva a coerencia entre a ideia inicial e a obra construida.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Valores */}
      <Section className="border-t border-sand">
        <Reveal className="mb-16">
          <p className="label-eyebrow mb-4">Valores</p>
          <h2 className="display text-4xl md:text-5xl">O que nos guia</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-4">
          {valores.map((v, i) => (
            <Reveal key={v.titulo} delay={i * 80}>
              <p className="font-display text-2xl font-light text-ink">
                {v.titulo}
              </p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-stone">
                {v.texto}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Equipe em P&B */}
      <Section className="border-t border-sand" spacing="large">
        <Reveal className="mb-16">
          <p className="label-eyebrow mb-4">Equipe</p>
          <h2 className="display text-4xl md:text-5xl">Quem faz</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {equipe.map((membro, i) => (
            <Reveal key={membro.nome} delay={i * 80}>
              <div className="overflow-hidden bg-sand/40">
                <img
                  src={fotosEquipe[i]}
                  alt={`${membro.nome}, ${membro.cargo}`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover grayscale transition-all duration-500 ease-soft hover:grayscale-0"
                />
              </div>
              <p className="mt-4 font-display text-xl font-light text-ink">
                {membro.nome}
              </p>
              <p className="font-sans text-xs uppercase tracking-label text-stone">
                {membro.cargo}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
