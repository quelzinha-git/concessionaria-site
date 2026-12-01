/**
 * Dados iniciais do catálogo de veículos — Rota Motores
 * Referência especificada em briefing.md e conteudo.md
 */

export const FOTOS_PADRAO = {
  Sedan: "assets/images/corolla-a2.webp",
  SUV: "assets/images/renegade-a2.webp",
  Hatch: "assets/images/argo-a2.webp",
  Picape: "assets/images/strada-a2.webp"
};

export const VEICULOS_INICIAIS = [
  {
    id: 1,
    nome: "Toyota Corolla GLi",
    categoria: "Sedan",
    ano: "2022/2023",
    anoModelo: 2023,
    km: 34000,
    cambio: "Automático CVT",
    combustivel: "Flex",
    cor: "Prata Metálico",
    preco: 124900,
    destaque: true,
    dataCadastro: "2026-11-01T10:00:00.000Z",
    imagemUrl: FOTOS_PADRAO.Sedan,
    descricao: "Sedã demonstrativo para explorar uma rotina com mais espaço. Compare ano, quilometragem, câmbio e preço na ficha e leve este modelo para a simulação. Os dados são exemplos acadêmicos e não comprovam equipamentos ou condição de um veículo real."
  },
  {
    id: 2,
    nome: "Jeep Renegade Sport",
    categoria: "SUV",
    ano: "2021/2022",
    anoModelo: 2022,
    km: 42500,
    cambio: "Automático 6 marchas",
    combustivel: "Flex",
    cor: "Cinza Grafite",
    preco: 98500,
    destaque: true,
    dataCadastro: "2026-11-02T11:30:00.000Z",
    imagemUrl: FOTOS_PADRAO.SUV,
    descricao: "SUV demonstrativo para quem deseja comparar opções de uso diário e viagens. Consulte as características cadastradas e experimente diferentes valores de entrada e prazo no simulador. Os dados são exemplos acadêmicos."
  },
  {
    id: 3,
    nome: "Fiat Argo Drive",
    categoria: "Hatch",
    ano: "2023/2023",
    anoModelo: 2023,
    km: 21000,
    cambio: "Manual",
    combustivel: "Flex",
    cor: "Branco Banchisa",
    preco: 68900,
    destaque: true,
    dataCadastro: "2026-11-03T09:15:00.000Z",
    imagemUrl: FOTOS_PADRAO.Hatch,
    descricao: "Hatch demonstrativo para explorar alternativas para o dia a dia. Compare preço, ano, quilometragem e câmbio com os demais modelos da vitrine. Os dados são exemplos acadêmicos e não representam uma oferta comercial."
  },
  {
    id: 4,
    nome: "Fiat Strada Endurance",
    categoria: "Picape",
    ano: "2022/2022",
    anoModelo: 2022,
    km: 48000,
    cambio: "Manual",
    combustivel: "Flex",
    cor: "Vermelho Montecarlo",
    preco: 79900,
    destaque: false,
    dataCadastro: "2026-11-04T14:20:00.000Z",
    imagemUrl: FOTOS_PADRAO.Picape,
    descricao: "Picape demonstrativa para quem busca comparar possibilidades para a rotina e o trabalho. Explore a ficha e uma estimativa de parcelas antes do próximo passo. Os dados são exemplos acadêmicos e não comprovam capacidade ou equipamentos de um veículo real."
  }
];
