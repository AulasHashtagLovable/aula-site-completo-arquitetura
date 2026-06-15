export type Categoria =
  | "Residencial"
  | "Comercial"
  | "Cultural"
  | "Interiores";

export interface Projeto {
  slug: string;
  numero: string; // ex: "01"
  nome: string;
  categoria: Categoria;
  ano: number;
  local: string;
  area: string; // ex: "320 m2"
  cliente: string;
  resumo: string; // frase curta para listagens
  descricao: string[]; // paragrafos
  capa: string; // url da imagem de capa
  galeria: string[]; // urls
  destaque?: boolean;
  orientacao: "retrato" | "paisagem"; // ajuda o layout assimetrico
}

export interface Post {
  slug: string;
  titulo: string;
  data: string; // ISO
  categoria: string;
  resumo: string;
  conteudo: string[]; // paragrafos
  imagem?: string;
}

export interface Servico {
  numero: string;
  nome: string;
  descricao: string;
}

export interface Premio {
  ano: string;
  titulo: string;
  origem: string;
}
