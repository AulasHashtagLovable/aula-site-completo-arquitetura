import type { Post } from "@/lib/types";
import { images } from "./images";

export const posts: Post[] = [
  {
    slug: "o-vazio-como-material",
    titulo: "O vazio como material",
    data: "2024-11-12",
    categoria: "Ensaio",
    resumo:
      "Pensar o espaco que nao se ocupa: por que o vazio e tao projetual quanto a parede.",
    conteudo: [
      "Ha uma tendencia em medir a arquitetura pelo que ela acrescenta ao terreno. Contamos metros, paredes, volumes. Mas talvez o gesto mais decisivo de um projeto esteja naquilo que ele decide nao construir.",
      "O vazio organiza. Um patio, uma fenda de luz, um recuo generoso na fachada: cada um deles ordena os ambientes ao redor e estabelece um ritmo de respiracao para quem habita o espaco.",
      "Trabalhar o vazio exige a mesma precisao que se dedica a um detalhe construtivo. Suas proporcoes, sua orientacao e a qualidade da luz que ele admite definem o carater de toda a obra.",
      "No fim, a arquitetura que permanece costuma ser aquela que soube deixar espaco para o silencio.",
    ],
    imagem: images.editorial1,
  },
  {
    slug: "luz-do-norte-luz-do-sul",
    titulo: "Luz do norte, luz do sul",
    data: "2024-09-03",
    categoria: "Processo",
    resumo:
      "Como a orientacao solar deixa de ser dado tecnico e vira decisao de projeto.",
    conteudo: [
      "Antes de desenhar qualquer planta, observamos o sol. A maneira como a luz percorre um terreno ao longo do dia e das estacoes e o primeiro material com que trabalhamos.",
      "A luz do norte, constante e difusa, e ideal para ateliers e galerias. A luz do sul, mais dramatica, pede filtros, beirais e pausas.",
      "Mapear esse percurso nos permite posicionar aberturas com intencao, evitando o desperdicio energetico e construindo atmosferas que mudam de hora em hora.",
    ],
    imagem: images.editorial2,
  },
  {
    slug: "contra-o-excesso",
    titulo: "Contra o excesso",
    data: "2024-06-21",
    categoria: "Ensaio",
    resumo:
      "Uma defesa da contencao em tempos de arquitetura espetaculo.",
    conteudo: [
      "Vivemos um momento em que a imagem do edificio frequentemente precede a sua experiencia. A pressao por formas marcantes empurra muitos projetos para o excesso.",
      "Acreditamos no caminho oposto. A contencao nao e ausencia de ideia, e a ideia depurada ate o seu nucleo. Menos gestos, melhor executados.",
      "Um espaco contido envelhece bem porque nao depende de modas. Ele se entrega lentamente, recompensando quem o habita com o tempo.",
    ],
    imagem: images.editorial3,
  },
  {
    slug: "materia-e-tempo",
    titulo: "Materia e tempo",
    data: "2024-03-08",
    categoria: "Materiais",
    resumo:
      "Por que escolhemos materiais que aceitam envelhecer a vista.",
    conteudo: [
      "Concreto, madeira, pedra, cal. Os materiais que preferimos tem em comum a honestidade de envelhecer sem disfarce.",
      "Uma superficie que registra o tempo conta a historia do lugar. A patina nao e defeito, e memoria acumulada.",
      "Projetar com esses materiais significa antecipar como eles estarao daqui a vinte anos, e aceitar essa transformacao como parte do projeto.",
    ],
    imagem: images.detalheConcreto,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatarData(iso: string): string {
  const meses = [
    "jan",
    "fev",
    "mar",
    "abr",
    "mai",
    "jun",
    "jul",
    "ago",
    "set",
    "out",
    "nov",
    "dez",
  ];
  const d = new Date(iso + "T00:00:00");
  return `${String(d.getDate()).padStart(2, "0")} ${meses[d.getMonth()]} ${d.getFullYear()}`;
}
