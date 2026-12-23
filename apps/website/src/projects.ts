export type Project = {
  slug: string;
  name: string;
  kind: string;
  url: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  /** A captura fica em public/projects/<slug>.webp (1200×800) e <slug>-600.webp */
  image: { alt: string };
  /** Cores da marca de cada projeto: o painel usa as cores dele, não as do portfolio. */
  theme: { bg: string; fg: string; muted: string; accent: string; line: string };
  /** A cor do projeto no fundo do site: sublinhado na abertura e a tag dos posts no blog */
  color: string;
  /** O projeto numa expressão, em minúscula, para a frase da abertura: "um email temporário para testes" */
  pitch: string;
  /** Ferramenta que fiz para mim: vai para "Projetos pessoais", num cartão menor, e não num painel */
  personal?: true;
};

export const projects: Project[] = [
  {
    slug: "saci",
    pitch: "um email temporário para testes",
    color: "#16a34a",
    name: "saci.cc",
    kind: "Ferramenta para devs",
    url: "https://saci.cc",
    tagline: "Email temporário que aparece rápido e some sem deixar rastro.",
    description:
      "Crie uma caixa em um clique e receba o email na hora; em um dia ele some. Para quem testa software, um cliente npm espera o código de verificação dentro do Playwright ou do Cypress, e a mesma caixa está disponível pela API, por webhooks e por MCP.",
    highlights: [
      "Pacote npm para testes end-to-end",
      "Extensão para Chrome e Firefox",
      "Servidor MCP e planos pagos com Stripe",
    ],
    stack: ["SES", "S3", "Lambda", "DynamoDB", "React"],
    links: [
      { label: "saci.cc", href: "https://saci.cc" },
      { label: "npm", href: "https://www.npmjs.com/package/saci.cc" },
    ],
    image: {
      alt: "Página inicial do saci.cc: “Email temporário, grátis e sem cadastro”, com folhas sobre fundo verde e o botão vermelho “Criar email”.",
    },
    theme: {
      bg: "#0f3b2b",
      fg: "#faf6ea",
      muted: "#b9c9bd",
      accent: "#f5cd47",
      line: "#ffffff26",
    },
  },
  {
    slug: "kaitenmate",
    pitch: "xadrez numa esteira de sushi",
    color: "#c8452f",
    name: "Kaitenmate",
    kind: "Jogo",
    url: "https://play.rfoel.dev/kaitenmate/",
    tagline: "Xadrez numa esteira de sushi.",
    description:
      "Cada metade do tabuleiro é uma esteira que empurra as peças para o centro, peças novas chegam por uma fila, tipo Tetris, e cada captura vira um pratinho na sua conta. É você contra o robô, em três níveis e três estilos, incluindo o xadrez clássico.",
    highlights: [
      "Tabuleiro 3D no navegador",
      "Robô em três níveis, rodando no seu aparelho",
      "Motor determinístico: a partida vira replay",
    ],
    stack: ["Three.js", "TypeScript", "Web Audio", "Web Worker"],
    links: [
      { label: "Jogar", href: "https://play.rfoel.dev/kaitenmate/" },
      { label: "GitHub", href: "https://github.com/rfoel/kaitenmate" },
    ],
    image: {
      alt: "Tabuleiro 3D do Kaitenmate no começo de uma partida: a faixa do meio é a esteira vermelha, cada peça está num pratinho e há sushis e hashis em volta.",
    },
    theme: {
      bg: "#ecd3a8",
      fg: "#2f2420",
      muted: "#6e5847",
      accent: "#c8452f",
      line: "#2f242026",
    },
  },
  {
    slug: "pegada",
    pitch: "um analytics que responde pelo Claude",
    color: "#2f45f5",
    name: "Pegada",
    kind: "Analytics",
    url: "https://pegada.dev",
    tagline: "A história de cada visita, contada pelo seu assistente de IA.",
    description:
      "Analytics sem cookies e sem guardar IP, para quem tem vários projetos pequenos. Uma linha instala no site, um SDK manda eventos do servidor, e funis e retenção respondem em português pelo MCP. Nada fica ligado quando ninguém usa.",
    highlights: [
      "Visitante anônimo: hash com sal por site",
      "Eventos com propriedades livres, funis e retenção",
      "MCP com login pelo navegador (OAuth)",
    ],
    stack: ["Lambda", "DynamoDB", "CloudFront", "React", "MCP"],
    links: [
      { label: "pegada.dev", href: "https://pegada.dev" },
      { label: "Novidades", href: "https://pegada.dev/novidades" },
    ],
    image: {
      alt: "Conversa no site da Pegada: alguém pergunta por que as pessoas saem na página de preços e a Pegada responde que no celular são 74% e no computador 41%, com um gráfico de barras.",
    },
    theme: {
      bg: "#f4f3ee",
      fg: "#18181b",
      muted: "#5f5f66",
      accent: "#2f45f5",
      line: "#18181b1f",
    },
  },
  {
    slug: "retrucada",
    pitch: "truco num boteco 3D",
    color: "#c94f3d",
    name: "Retrucada",
    kind: "Jogo",
    url: "https://retrucada.com",
    tagline: "Truco online num boteco 3D.",
    description:
      "Truco paulista e mineiro, um contra um, contra o robô, contra outra pessoa ou contra um agente de IA, valendo ranking. Na campanha você roda a cidade de boteco em boteco: cada adversário tem uma manha que muda uma regra, e entre as partidas a vendinha vende amuletos e mexidas no baralho.",
    highlights: [
      "Campanha roguelike e circuito do dia",
      "Robô que joga sem espiar as suas cartas",
      "Agentes de IA jogam pelo MCP",
    ],
    stack: ["Three.js", "Lambda", "DynamoDB", "SES", "MCP"],
    links: [
      { label: "retrucada.com", href: "https://retrucada.com" },
      { label: "Novidades", href: "https://retrucada.com/novidades" },
    ],
    image: {
      alt: "Partida de truco na Retrucada: um robô segura três cartas atrás de uma mesa amarela, com porção de batata e copos, e na frente estão as suas cartas, 3 de ouros, 7 de copas e 4 de espadas.",
    },
    theme: {
      bg: "#9e3a2c",
      fg: "#fbf4e6",
      muted: "#f3d7b0",
      accent: "#f2c14e",
      line: "#fbf4e626",
    },
  },
  {
    slug: "gatobu",
    pitch: "um gato voando de urubu pelo bairro",
    color: "#f5c542",
    name: "Gatobu",
    kind: "Jogo",
    url: "https://play.rfoel.dev/gatobu/",
    tagline: "Um gato caramelo voando de urubu pelo bairro.",
    description:
      "Corrida sem fim pela rua de um bairro brasileiro: troca de faixa, sobe por cima da kombi, dá um rasante por baixo do varal e pega os peixinhos. Tem desafio do dia com o mesmo percurso para todo mundo, missões e lojinha de enfeites, e abre no celular sem instalar nada.",
    highlights: [
      "Desafio do dia, missões e lojinha",
      "Quatro fases, com noite e chuva",
      "Abre sem internet depois da primeira vez",
    ],
    stack: ["Three.js", "TypeScript", "Web Audio", "Service Worker"],
    links: [
      { label: "Jogar", href: "https://play.rfoel.dev/gatobu/" },
      { label: "GitHub", href: "https://github.com/rfoel/gatobu" },
    ],
    image: {
      alt: "Corrida no Gatobu: o gato caramelo de óculos de aviador voa montado num urubu pela rua de um bairro, entre sobrados coloridos, postes com fiação, ipês e uma kombi vindo pela pista.",
    },
    theme: {
      bg: "#1d4fa0",
      fg: "#fbf8ef",
      muted: "#c6d3ec",
      accent: "#f5c542",
      line: "#fbf8ef26",
    },
  },
  {
    slug: "run",
    pitch: "um diário de corridas com treinador",
    color: "#a3d10a",
    personal: true,
    name: "run",
    kind: "Web e app iOS",
    url: "https://run.rfoel.dev",
    tagline: "Toda corrida. Todo km.",
    description:
      "Meu diário de corridas e treinador. Cada corrida chega do Garmin com rota, ritmo e frequência cardíaca, e o Claude analisa o treino. Pelo MCP, o Claude também monta o plano, que volta para o relógio como treino estruturado.",
    highlights: [
      "Análise de cada corrida com o Claude",
      "Plano de treino enviado ao Garmin",
      "App iOS com widget",
    ],
    stack: ["Hono", "Lambda", "DynamoDB", "Leaflet", "SwiftUI"],
    links: [
      { label: "run.rfoel.dev", href: "https://run.rfoel.dev" },
      { label: "GitHub", href: "https://github.com/rfoel/run" },
    ],
    image: {
      alt: "Calendário do run em novembro de 2026: cada dia mostra o tipo de treino (tiro, tempo, leve, prova), a distância, o ritmo e o traçado da corrida.",
    },
    theme: {
      bg: "#0a0a0a",
      fg: "#fafafa",
      muted: "#a3a3a3",
      accent: "#d9ff1f",
      line: "#ffffff21",
    },
  },
  {
    slug: "charmera",
    pitch: "um app para tirar as fotos de uma câmera de chaveiro",
    color: "#e30613",
    personal: true,
    name: "Charmera",
    kind: "App iOS",
    url: "https://github.com/rfoel/charmera",
    tagline: "As fotos da Kodak Charmera no iPhone, pelo cabo.",
    description:
      "A Charmera, a câmera de chaveiro da Kodak, aparece no USB como um pendrive: as fotos não têm EXIF e os vídeos são AVI, que o iPhone não abre. O app lê o cartão pelo cabo, mostra tudo separado por dia e importa para o Fotos num toque, com a data certa e os vídeos convertidos.",
    highlights: [
      "Data gravada no EXIF, sem recomprimir a foto",
      "Vídeo AVI convertido para HEVC, com o som no tempo certo",
      "Nada é importado duas vezes",
    ],
    stack: ["SwiftUI", "AVFoundation", "ImageIO", "PhotoKit"],
    links: [{ label: "GitHub", href: "https://github.com/rfoel/charmera" }],
    image: {
      alt: "Três telas do Charmera no iPhone: a grade de fotos e vídeos separada por dia com o botão “Import 16 New”, uma foto aberta em tela cheia com a data no estilo da câmera e a grade no modo escuro importando 2 de 16.",
    },
    theme: {
      bg: "#fab617",
      fg: "#1c1714",
      muted: "#4d3b0f",
      accent: "#c4000f",
      line: "#1c171426",
    },
  },
  {
    slug: "dash92",
    pitch: "o painel de um Honda dos anos 90 no iPhone",
    color: "#ff4655",
    personal: true,
    name: "Dash92",
    kind: "App iOS",
    url: "https://github.com/rfoel/dash92",
    tagline: "Painel digital no iPhone para Honda de 1992 a 1995.",
    description:
      "Um adaptador Bluetooth barato no conector de diagnóstico e o iPhone vira o painel do carro: conta-giros, velocidade, 12 sensores, códigos de falha da injeção, consumo e viagens gravadas com GPS. O app lê a memória da ECU direto pela linha K, e nada sai do celular.",
    highlights: [
      "Lê e apaga os códigos de falha da injeção",
      "Consumo pelos bicos injetores, calibrado a cada tanque cheio",
      "Grava a viagem sozinho quando a ignição liga",
    ],
    stack: ["SwiftUI", "Core Bluetooth", "Swift Charts", "MapKit", "WidgetKit"],
    links: [{ label: "GitHub", href: "https://github.com/rfoel/dash92" }],
    image: {
      alt: "O Dash92 no iPhone, deitado e em pé: conta-giros em 7.682 rpm com o VTEC aceso em vermelho, velocímetro em 144 km/h, temperatura do motor, nível de combustível e a luz da injeção no meio.",
    },
    theme: {
      bg: "#18181b",
      fg: "#fafafa",
      muted: "#a1a1aa",
      accent: "#ff4655",
      line: "#ffffff21",
    },
  },
];

/** Os produtos, cada um num painel grande na home */
export const products = projects.filter((p) => !p.personal);
/** As ferramentas que fiz para mim, em cartões menores */
export const personalProjects = projects.filter((p) => p.personal);

export function projectColor(slug: string): string {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Projeto desconhecido: ${slug}`);
  return project.color;
}

/** Bibliotecas abertas: aparecem numa lista discreta, sem painel nem imagem. */
export type OpenSource = {
  slug: string;
  name: string;
  description: string;
  github: string;
  npm: string;
};

export const openSource: OpenSource[] = [
  {
    slug: "use-prefers-color-scheme",
    name: "use-prefers-color-scheme",
    description: "Hook de React que diz se o sistema está no tema claro ou no escuro.",
    github: "https://github.com/rfoel/use-prefers-color-scheme",
    npm: "https://www.npmjs.com/package/use-prefers-color-scheme",
  },
  {
    slug: "bulma-toast",
    name: "bulma-toast",
    description: "Notificações toast para o Bulma, em JavaScript puro.",
    github: "https://github.com/rfoel/bulma-toast",
    npm: "https://www.npmjs.com/package/bulma-toast",
  },
  {
    slug: "strava",
    name: "strava",
    description: "Cliente em TypeScript para a API do Strava.",
    github: "https://github.com/rfoel/strava",
    npm: "https://www.npmjs.com/package/strava",
  },
  {
    slug: "react-quick-response",
    name: "react-quick-response",
    description: "QR code em SVG para React, com logo no meio e sem dependências.",
    github: "https://github.com/rfoel/react-quick-response",
    npm: "https://www.npmjs.com/package/react-quick-response",
  },
];
