import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { servicos } from "@/data/servicos";

export function Servicos() {
  return (
    <>
      <Section className="pt-36 md:pt-44" spacing="compact">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="label-eyebrow mb-6">O que fazemos</p>
            <h1 className="display text-5xl leading-[1.05] md:text-7xl">
              Servicos
            </h1>
          </Reveal>
          <Reveal
            className="self-end font-sans text-base leading-relaxed text-stone md:col-span-4 md:col-start-9"
            delay={120}
          >
            <p>
              Acompanhamos o projeto do primeiro esboco a entrega das chaves,
              oferecendo um conjunto de servicos que pode ser contratado de
              forma integral ou pontual.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Lista numerada com divisores finos */}
      <section className="pb-24 md:pb-32">
        <div className="container">
          <ul className="border-t border-sand">
            {servicos.map((s, i) => (
              <li key={s.numero} className="border-b border-sand">
                <Reveal
                  className="grid grid-cols-1 gap-4 py-12 md:grid-cols-12 md:gap-8"
                  delay={i * 60}
                >
                  <span className="label-eyebrow md:col-span-1">{s.numero}</span>
                  <h2 className="font-display text-3xl font-light tracking-tightish text-ink md:col-span-4 md:text-4xl">
                    {s.nome}
                  </h2>
                  <p className="max-w-prose font-sans text-base leading-relaxed text-stone md:col-span-6 md:col-start-7">
                    {s.descricao}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <Section className="border-t border-sand" spacing="large">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="display text-4xl leading-tight md:text-5xl">
            Conte o que voce imagina. Cuidamos do resto.
          </p>
          <div className="mt-12">
            <Button asChild variant="outline">
              <Link to="/contato">Solicitar proposta</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
