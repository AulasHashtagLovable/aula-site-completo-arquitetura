import type { Projeto } from "@/lib/types";
import { images } from "./images";

export const projetos: Projeto[] = [
  {
    slug: "casa-patio",
    numero: "01",
    nome: "Casa Patio",
    categoria: "Residencial",
    ano: 2024,
    local: "Sao Paulo, Brasil",
    area: "320 m2",
    cliente: "Familia Andrade",
    resumo:
      "Uma residencia organizada ao redor de um patio central que conduz a luz e o vento por toda a casa.",
    descricao: [
      "A Casa Patio nasce de um gesto simples: abrir um vazio no centro do terreno e deixar que toda a vida domestica se organize ao redor dele. O patio funciona como pulmao da casa, trazendo luz difusa para os ambientes internos e estabelecendo um ritmo silencioso entre cheios e vazios.",
      "Os materiais foram reduzidos ao essencial. Concreto aparente, madeira clara e grandes panos de vidro dialogam com a vegetacao do patio, criando uma atmosfera de calma contida. Cada abertura foi pensada para emoldurar uma vista especifica do jardim interno.",
      "A circulacao acontece sempre em contato visual com o exterior, de modo que o morador nunca perde a referencia do ceu e das estacoes. O resultado e uma casa introspectiva que, ainda assim, respira.",
    ],
    capa: images.casaPatio,
    galeria: [images.casaPatioInt1, images.casaPatioInt2, images.detalheLuz],
    destaque: true,
    orientacao: "paisagem",
  },
  {
    slug: "pavilhao-vidro",
    numero: "02",
    nome: "Pavilhao de Vidro",
    categoria: "Comercial",
    ano: 2023,
    local: "Curitiba, Brasil",
    area: "1.180 m2",
    cliente: "Editora Margem",
    resumo:
      "Um pavilhao de trabalho transparente, onde a estrutura desaparece para dar lugar a paisagem.",
    descricao: [
      "O Pavilhao de Vidro propoe um ambiente de trabalho que recusa a divisao rigida entre interior e exterior. A pele de vidro, sustentada por uma malha esbelta de aco, dissolve os limites do edificio e mantem os colaboradores em contato permanente com o bosque ao redor.",
      "Internamente, o espaco e organizado por planos suspensos de madeira que definem areas sem fecha-las. A ausencia de paredes opacas reforca a sensacao de continuidade e horizonte.",
      "A cobertura ajardinada e os beirais profundos garantem conforto termico, comprovando que transparencia e eficiencia podem coexistir.",
    ],
    capa: images.pavilhao,
    galeria: [images.pavilhaoInt1, images.pavilhaoInt2, images.detalheConcreto],
    destaque: true,
    orientacao: "retrato",
  },
  {
    slug: "galeria-de-arte-norte",
    numero: "03",
    nome: "Galeria de Arte Norte",
    categoria: "Cultural",
    ano: 2023,
    local: "Lisboa, Portugal",
    area: "740 m2",
    cliente: "Fundacao Norte",
    resumo:
      "Salas brancas e silenciosas, calibradas para que a obra de arte seja sempre a protagonista.",
    descricao: [
      "A Galeria de Arte Norte foi concebida como uma sequencia de salas neutras de proporcoes precisas. A luz zenital, filtrada por leitosos planos translucidos, banha as obras de maneira uniforme ao longo do dia.",
      "O percurso expositivo alterna pe-direito alto e compressao espacial, criando pausas que preparam o olhar para cada nucleo de obras.",
      "Os acabamentos foram mantidos rigorosamente discretos: microcimento claro no piso, paredes brancas e detalhes em latao escovado apenas onde o toque acontece.",
    ],
    capa: images.galeriaArte,
    galeria: [
      images.galeriaArteInt1,
      images.galeriaArteInt2,
      images.editorial3,
    ],
    destaque: true,
    orientacao: "paisagem",
  },
  {
    slug: "loja-conceito-terra",
    numero: "04",
    nome: "Loja Conceito Terra",
    categoria: "Interiores",
    ano: 2022,
    local: "Porto, Portugal",
    area: "180 m2",
    cliente: "Marca Terra",
    resumo:
      "Um interior comercial taluvio de tons de areia, onde o produto repousa sobre superficies tateis.",
    descricao: [
      "Para a Loja Conceito Terra, partimos de uma paleta integralmente terrosa: reboco a base de cal, madeira queimada e pedra bruta. A intencao foi construir um cenario calmo, quase domestico, que convidasse a permanencia.",
      "O mobiliario foi desenhado sob medida como pecas escultoricas, dispostas com generoso espacamento para que cada produto tenha o seu proprio campo de silencio.",
      "A iluminacao, pontual e quente, reforca a textura das superficies e cria sombras suaves que mudam ao longo do dia.",
    ],
    capa: images.lojaConceito,
    galeria: [
      images.lojaConceitoInt1,
      images.lojaConceitoInt2,
      images.detalheLuz,
    ],
    orientacao: "retrato",
  },
  {
    slug: "apartamento-terraco",
    numero: "05",
    nome: "Apartamento Terraco",
    categoria: "Residencial",
    ano: 2022,
    local: "Rio de Janeiro, Brasil",
    area: "210 m2",
    cliente: "Reservado",
    resumo:
      "A reforma de um apartamento que abre para um terraco continuo, borrando a linha entre dentro e fora.",
    descricao: [
      "O Apartamento Terraco reorganiza uma planta antiga em torno de um eixo unico de luz que atravessa todo o pavimento ate o terraco. Paredes foram removidas para revelar a profundidade total do espaco.",
      "A continuidade do piso, interno e externo, em um mesmo tom de pedra, dissolve a fronteira com o terraco e amplia a sensacao de amplitude.",
      "Marcenaria de madeira clara e tecidos de linho compoem um ambiente sereno, pensado para a luz intensa do litoral.",
    ],
    capa: images.aptoTerraco,
    galeria: [images.aptoTerracoInt1, images.aptoTerracoInt2, images.editorial1],
    orientacao: "paisagem",
  },
  {
    slug: "centro-cultural-vazio",
    numero: "06",
    nome: "Centro Cultural Vazio",
    categoria: "Cultural",
    ano: 2021,
    local: "Belo Horizonte, Brasil",
    area: "2.400 m2",
    cliente: "Municipio",
    resumo:
      "Um centro cultural que faz do vazio coberto o seu maior gesto publico.",
    descricao: [
      "O Centro Cultural Vazio entende o espaco publico como ponto de partida. Em vez de ocupar todo o lote, o projeto abre um grande vazio coberto que pertence a cidade e abriga encontros, feiras e descanso.",
      "Os programas fechados (auditorio, biblioteca, salas de oficina) sao distribuidos nas bordas, liberando o centro e mantendo a permeabilidade visual de uma rua a outra.",
      "A estrutura de concreto, deixada aparente, assume um carater monumental sereno, sem ostentacao.",
    ],
    capa: images.centroCultural,
    galeria: [
      images.centroCulturalInt1,
      images.centroCulturalInt2,
      images.detalheConcreto,
    ],
    orientacao: "paisagem",
  },
];

export const categorias = [
  "Residencial",
  "Comercial",
  "Cultural",
  "Interiores",
] as const;

export function getProjeto(slug: string): Projeto | undefined {
  return projetos.find((p) => p.slug === slug);
}

export function getProjetoVizinho(slug: string): Projeto {
  const i = projetos.findIndex((p) => p.slug === slug);
  return projetos[(i + 1) % projetos.length];
}

export const projetosDestaque = projetos.filter((p) => p.destaque);
