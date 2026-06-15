import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { site } from "@/data/site";

const contatoSchema = z.object({
  nome: z.string().min(2, "Informe seu nome."),
  email: z.string().email("Informe um e-mail valido."),
  assunto: z.string().min(2, "Informe o assunto."),
  mensagem: z.string().min(10, "Conte um pouco mais (minimo 10 caracteres)."),
});

type ContatoForm = z.infer<typeof contatoSchema>;

export function Contato() {
  const [enviando, setEnviando] = useState(false);

  const form = useForm<ContatoForm>({
    resolver: zodResolver(contatoSchema),
    defaultValues: { nome: "", email: "", assunto: "", mensagem: "" },
  });

  async function onSubmit(values: ContatoForm) {
    setEnviando(true);
    try {
      // Simulacao de envio. Para plugar uma API real, substitua o bloco abaixo
      // por uma chamada fetch/axios, por exemplo:
      //
      // await fetch("/api/contato", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(values),
      // });
      console.log("Mensagem de contato:", values);
      await new Promise((r) => setTimeout(r, 700));

      toast.success("Mensagem enviada", {
        description: "Obrigado pelo contato. Respondemos em breve.",
      });
      form.reset();
    } catch {
      toast.error("Nao foi possivel enviar", {
        description: "Tente novamente em instantes.",
      });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Section className="pt-36 md:pt-44">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        {/* Coluna de texto e informacoes */}
        <Reveal className="md:col-span-5">
          <p className="label-eyebrow mb-6">Contato</p>
          <h1 className="display text-5xl leading-[1.05] md:text-6xl">
            Vamos comecar uma conversa.
          </h1>
          <p className="mt-6 max-w-prose font-sans text-base leading-relaxed text-stone">
            Conte sobre o seu projeto, o terreno ou o espaco que deseja
            transformar. Respondemos a cada mensagem com atencao.
          </p>

          <div className="mt-12 space-y-8">
            <div>
              <p className="label-eyebrow mb-2">Endereco</p>
              <p className="font-sans text-sm text-ink">
                {site.contato.endereco}
              </p>
            </div>
            <div>
              <p className="label-eyebrow mb-2">E-mail</p>
              <a
                href={`mailto:${site.contato.email}`}
                className="link-underline font-sans text-sm"
              >
                {site.contato.email}
              </a>
            </div>
            <div>
              <p className="label-eyebrow mb-2">Telefone</p>
              <p className="font-sans text-sm text-ink">
                {site.contato.telefone}
              </p>
            </div>
            <div>
              <p className="label-eyebrow mb-2">Redes</p>
              <div className="flex gap-6">
                {site.redes.map((r) => (
                  <a
                    key={r.nome}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-xs uppercase tracking-label text-stone transition-colors duration-300 ease-soft hover:text-clay"
                  >
                    {r.nome}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Formulario */}
        <Reveal className="md:col-span-6 md:col-start-7" delay={120}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-10"
              noValidate
            >
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-mail</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="voce@email.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="assunto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assunto</FormLabel>
                    <FormControl>
                      <Input placeholder="Sobre o que deseja falar" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mensagem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mensagem</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Conte sobre o seu projeto"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" variant="solid" disabled={enviando}>
                {enviando ? "Enviando..." : "Enviar mensagem"}
              </Button>
            </form>
          </Form>
        </Reveal>
      </div>
    </Section>
  );
}
