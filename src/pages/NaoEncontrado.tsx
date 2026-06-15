import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NaoEncontrado() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="label-eyebrow mb-6">Erro 404</p>
        <h1 className="display text-6xl md:text-8xl">Pagina nao encontrada</h1>
        <p className="mt-6 font-sans text-base text-stone">
          O endereco que voce procura nao existe ou foi movido.
        </p>
        <div className="mt-10">
          <Button asChild variant="outline">
            <Link to="/">Voltar ao inicio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
