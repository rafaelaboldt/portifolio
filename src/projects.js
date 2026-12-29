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
    id: "digital-agency",
    img: "agency",
    name: "Digital Agency",
    area: "Frontend",
    repo: "projetos-front-end/tree/main/digital-agency",
    tech: [
      ["HTML", "Estrutura da página"],
      ["CSS", "Layout responsivo"],
    ],
    intro:
      "Uma página responsiva que apresenta os serviços, clientes e depoimentos de uma agência digital.",
    problem:
      "Como apresentar serviços diferentes em uma página longa sem perder a continuidade da leitura? O projeto explora ritmo visual e hierarquia com tipografia, ilustrações e espaço em branco.",
    design:
      "A abertura aproxima a proposta da agência do botão de contato. Os clientes aparecem logo abaixo. A alternância entre texto e imagem separa os serviços antes de uma seção de depoimentos e de um novo convite para conversar.",
    build:
      "A estrutura usa HTML e folhas de estilo separadas para a base e as adaptações responsivas. Em telas de até 468 px, a abertura muda de duas colunas para uma pilha vertical e a navegação dá lugar a um menu compacto.",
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
