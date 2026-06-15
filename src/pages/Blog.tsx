import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { posts, formatarData } from "@/data/posts";

export function Blog() {
  return (
    <>
      <Section className="pt-36 md:pt-44" spacing="compact">
        <Reveal className="md:max-w-3xl">
          <p className="label-eyebrow mb-6">Escritos</p>
          <h1 className="display text-5xl leading-[1.05] md:text-7xl">
            Notas do estudio
          </h1>
          <p className="mt-6 max-w-prose font-sans text-base leading-relaxed text-stone">
            Ensaios curtos sobre processo, materia e o oficio de projetar com
            contencao.
          </p>
        </Reveal>
      </Section>

      {/* Lista editorial, sem thumbnails pesados */}
      <section className="pb-24 md:pb-32">
        <div className="container">
          <ul className="border-t border-sand">
            {posts.map((post, i) => (
              <li key={post.slug} className="border-b border-sand">
                <Link to={`/blog/${post.slug}`} className="group block py-12">
                  <Reveal
                    className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-8"
                    delay={i * 60}
                  >
                    <div className="flex items-center gap-4 md:col-span-3">
                      <span className="font-sans text-xs uppercase tracking-label text-stone">
                        {formatarData(post.data)}
                      </span>
                      <span className="font-sans text-xs uppercase tracking-label text-clay">
                        {post.categoria}
                      </span>
                    </div>
                    <h2 className="font-display text-3xl font-light tracking-tightish text-ink transition-colors duration-300 ease-soft group-hover:text-clay md:col-span-5 md:text-4xl">
                      {post.titulo}
                    </h2>
                    <p className="max-w-prose font-sans text-sm leading-relaxed text-stone md:col-span-4">
                      {post.resumo}
                    </p>
                  </Reveal>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
