// Centralizamos aqui todas as URLs de imagem para facilitar a troca.
// Sao placeholders do Unsplash (arquitetura, concreto, interiores) com
// composicoes em tons neutros/terrosos. Troque livremente por imagens proprias.

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // Heros e capas
  heroHome: u("photo-1487958449943-2429e8be8625", 2000), // fachada concreto
  heroSobre: u("photo-1503387762-592deb58ef4e", 2000), // estrutura urbana
  heroProjetos: u("photo-1449157291145-7efd050a4d0e", 2000), // vidro e luz

  // Projetos (capas e galerias)
  casaPatio: u("photo-1600585154340-be6161a56a0c"),
  casaPatioInt1: u("photo-1600566753086-00f18fb6b3ea"),
  casaPatioInt2: u("photo-1600607687939-ce8a6c25118c"),

  pavilhao: u("photo-1511818966892-d7d671e672a2"),
  pavilhaoInt1: u("photo-1486325212027-8081e485255e"),
  pavilhaoInt2: u("photo-1503389152951-9f343605f61e"),

  galeriaArte: u("photo-1518998053901-5348d3961a04"),
  galeriaArteInt1: u("photo-1545324418-cc1a3fa10c00"),
  galeriaArteInt2: u("photo-1525909002-1b05e0c869d8"),

  lojaConceito: u("photo-1497366216548-37526070297c"),
  lojaConceitoInt1: u("photo-1497366811353-6870744d04b2"),
  lojaConceitoInt2: u("photo-1524758631624-e2822e304c36"),

  aptoTerraco: u("photo-1502005229762-cf1b2da7c5d6"),
  aptoTerracoInt1: u("photo-1493809842364-78817add7ffb"),
  aptoTerracoInt2: u("photo-1567767292278-a4f21aa2d36e"),

  centroCultural: u("photo-1431576901776-e539bd916ba2"),
  centroCulturalInt1: u("photo-1470723710355-95304d8aece4"),
  centroCulturalInt2: u("photo-1517411032315-54ef2cb783bb"),

  // Equipe (P&B)
  equipe1: u("photo-1507003211169-0a1dd7228f2d", 800),
  equipe2: u("photo-1494790108377-be9c29b29330", 800),
  equipe3: u("photo-1500648767791-00dcc994a43e", 800),
  equipe4: u("photo-1438761681033-6461ffad8d80", 800),

  // Editorial / blog
  editorial1: u("photo-1416339306562-f3d12fefd36f"),
  editorial2: u("photo-1460472178825-e5240623afd5"),
  editorial3: u("photo-1554995207-c18c203602cb"),

  // Filosofia / detalhe
  detalheConcreto: u("photo-1494145904049-0dca59b4bbad"),
  detalheLuz: u("photo-1524230572899-a752b3835840"),
};
