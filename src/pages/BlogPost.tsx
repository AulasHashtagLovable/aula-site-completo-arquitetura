import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getPost, formatarData } from "@/data/posts";
import { NaoEncontrado } from "./NaoEncontrado";

export function BlogPost() {
  const { slug } = useParams();
  const post = slug ? getPost(slug) : undefined;

  if (!post) return <NaoEncontrado />;

  return (
    <article className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="container">
        {/* Cabecalho centrado, coluna estreita */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="font-sans text-xs uppercase tracking-label text-stone">
              {formatarData(post.data)}
            </span>
            <span className="font-sans text-xs uppercase tracking-label text-clay">
              {post.categoria}
            </span>
          </div>
          <h1 className="display text-4xl leading-[1.1] md:text-6xl">
            {post.titulo}
          </h1>
        </Reveal>

        {/* Imagem de destaque */}
        {post.imagem && (
          <Reveal className="mx-auto mt-16 max-w-4xl">
            <div className="overflow-hidden bg-sand/40">
              <img
                src={post.imagem}
                alt={post.titulo}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </Reveal>
        )}

        {/* Corpo de leitura confortavel */}
        <Reveal className="mx-auto mt-16 max-w-prose">
          <div className="space-y-7 font-sans text-lg leading-[1.8] text-ink">
            {post.conteudo.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-16 border-t border-sand pt-8">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-3 font-sans text-xs uppercase tracking-label text-stone transition-colors duration-300 ease-soft hover:text-clay"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-300 ease-soft group-hover:-translate-x-1"
              />
              Voltar para as notas
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
