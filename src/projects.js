export const github = "https://github.com/rafaelaboldt";
export const linkedin = "https://www.linkedin.com/in/rafaela-boldt/";
export const projects = [
  {
    id: "ativai",
    img: "ativ",
    name: "AtivAI",
    area: "Full stack",
    repo: "ativai",
    tech: [
      ["JavaScript", "Formulário e prévia"],
      ["Express", "API de atividades"],
      ["OpenRouter", "Acesso aos modelos de IA"],
      ["Puppeteer", "Geração do PDF"],
    ],
    intro:
      "Um gerador de atividades para professores do 1º ao 5º ano, do planejamento da aula à impressão.",
    problem:
      "Preparar uma folha de exercícios envolve escolher o conteúdo, adequar a linguagem à turma e organizar o material para impressão. No AtivAI, essas etapas acontecem na mesma tela.",
    design:
      "O formulário reúne ano, disciplina e conteúdo à esquerda. A prévia à direita já ocupa o espaço de uma folha antes mesmo da primeira geração. O professor pode revisar o material sem perder de vista os critérios usados para criá-lo.",
    build:
      "A API em Express monta o pedido com orientações pedagógicas e envia os dados ao OpenRouter. O frontend usa Marked para apresentar a resposta em HTML. Na exportação, o Puppeteer transforma a atividade em PDF, preservando a formatação para impressão.",
  },
  {
    id: "nexolar",
    img: "nexolar",
    name: "Nexolar",
    area: "Full stack",
    repo: "imobiliaria_nexolar",
    tech: [
      ["React e TypeScript", "Interface do cliente e painel administrativo"],
      ["Tailwind CSS", "Estilos e layout responsivo"],
      ["Node.js e Express", "API REST e autenticação"],
      ["Prisma e PostgreSQL", "Modelagem e persistência dos dados"],
    ],
    intro:
      "Uma imobiliária digital com busca de imóveis, envio de propostas, agendamento de visitas e painel de gestão.",
    problem:
      "Projeto acadêmico desenvolvido em equipe para a disciplina de Programação Full Stack. A proposta é conectar a busca de imóveis do cliente à rotina administrativa da imobiliária, reunindo catálogo, propostas e visitas na mesma aplicação.",
    design:
      "A busca aparece na abertura, enquanto os filtros permitem refinar os imóveis por cidade, tipo e modalidade de negócio. Cada imóvel tem uma página de detalhes com opções de proposta e agendamento. O histórico fica em Minhas interações, e a administração tem uma navegação própria para imóveis, clientes, propostas e visitas.",
    build:
      "O frontend usa React, TypeScript, Tailwind CSS e React Router. Uma API REST em Node.js e Express trata autenticação, regras de negócio e operações do catálogo. O Prisma integra a aplicação ao PostgreSQL, com modelos para os imóveis e as interações dos clientes.",
  },
  {
    id: "food",
    img: "food",
    name: "Food",
    area: "Frontend",
    repo: "projetos-front-end/tree/main/food",
    tech: [
      ["HTML", "Cardápio e avaliações"],
      ["CSS", "Layout responsivo"],
      ["JavaScript", "Navegação entre seções"],
      ["jQuery", "Eventos do menu"],
    ],
    intro:
      "Cardápio, avaliações e contato em uma página para quem está decidindo onde comer.",
    problem:
      "Quem chega à página de um restaurante pode querer ver os pratos ou simplesmente ligar. O desafio foi deixar os dois caminhos acessíveis já na primeira tela.",
    design:
      "As fotos mostram o tipo de cozinha antes da leitura do cardápio. O amarelo marca as ações principais e se repete nas avaliações. Cada prato tem a mesma ordem de informações para facilitar a comparação.",
    build:
      "A navegação usa âncoras para ligar a abertura, o cardápio e os depoimentos. O JavaScript controla o menu móvel e o destaque da seção atual. As imagens e os blocos de texto se reorganizam de acordo com a largura disponível.",
  },
  {
    id: "hardwarevision",
    img: "hardware",
    name: "HardwareVision AI",
    area: "Backend",
    repo: "HardwareVision-AI",
    tech: [
      ["Node.js", "Recebimento da imagem"],
      ["Python", "Execução da análise"],
      ["PyTorch", "Classificação da imagem"],
    ],
    intro:
      "Uma API de visão computacional que identifica componentes de hardware a partir de uma foto.",
    problem:
      "Um modelo treinado em Python precisa de uma forma simples de receber imagens de quem não usa o terminal. O projeto conecta a inferência a uma interface de upload no navegador.",
    design:
      "A área de envio aceita arrastar uma imagem ou selecionar um arquivo. No resultado, a classe prevista vem acompanhada do nível de confiança. Esse detalhe ajuda a interpretar o que o modelo reconheceu.",
    build:
      "O servidor Node.js recebe a imagem e faz a ponte com o script Python. O script carrega os pesos da rede neural convolucional em PyTorch, executa a inferência e devolve a previsão para a interface.",
  },
];

export const projectUrl = (project) => "?projeto=" + project.id;
