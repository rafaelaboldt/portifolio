# Rafaela Boldt · Portfólio

Portfólio pessoal com foco em desenvolvimento frontend e design UI/UX, reunindo também projetos de backend e aplicações full stack.

**[Acessar o portfólio →](https://rafaela-boldt-portfolio.rrafaboldt.workers.dev/)**

![Página inicial do portfólio de Rafaela Boldt, com tipografia editorial, fundo em tons de lilás e uma escultura metálica em 3D.](docs/preview.png)

## Sobre o projeto

Uma experiência que combina apresentação profissional, projetos em contexto e interações construídas para a web. A identidade visual usa tons claros, lilás e tipografia com contraste entre DM Sans e Bodoni Moda.

O site inclui:

- Escultura em 3D renderizada em tempo real, com reflexos e movimentos que respondem ao cursor e à rolagem.
- Projetos apresentados em leque, com animação reversível ao descer e subir a página.
- Filtros por frontend e backend, com páginas individuais para contexto, decisões de interface e implementação.
- Faixas animadas de tecnologias, com pausa por interação e controle manual.
- Seções de apresentação, trajetória e contato, com e-mail selecionável e botão de copiar.
- Layout responsivo, navegação por teclado e respeito à preferência de movimento reduzido.

Quando WebGL não está disponível, a escultura utiliza uma imagem estática.

## Tecnologias do portfólio

| Tecnologia | Uso |
| --- | --- |
| React e JavaScript | Componentes, páginas e interações |
| Vite | Desenvolvimento local e build de produção |
| CSS | Layout responsivo, identidade visual e animações |
| Three.js e GLSL | Geometria, iluminação e material da escultura |
| Web Animations API | Animação dos projetos sincronizada com a rolagem |
| Lucide React | Ícones da interface |
| Fontsource | Fontes servidas junto com o site |
| Cloudflare Workers Static Assets | Hospedagem dos arquivos de produção |
| Wrangler | Publicação pela linha de comando |

A seção de tecnologias do site também apresenta linguagens e ferramentas utilizadas nos outros projetos do GitHub.

## Projetos em destaque

| Projeto | Proposta | Repositório |
| --- | --- | --- |
| AtivAI | Geração de atividades pedagógicas com IA e exportação em PDF | [Ver código](https://github.com/rafaelaboldt/ativai) |
| Digital Agency | Página responsiva para apresentação de uma agência digital | [Ver código](https://github.com/rafaelaboldt/projetos-front-end/tree/main/digital-agency) |
| Food | Página de restaurante com cardápio, avaliações e contato | [Ver código](https://github.com/rafaelaboldt/projetos-front-end/tree/main/food) |
| HardwareVision AI | Identificação de componentes de hardware por imagem | [Ver código](https://github.com/rafaelaboldt/HardwareVision-AI) |

## Executar localmente

É necessário ter Node.js 22.12 ou superior, npm e Git instalados.

```sh
git clone https://github.com/rafaelaboldt/portifolio.git
cd portifolio
npm ci
npm run dev
```

O Vite mostra no terminal o endereço local para abrir no navegador.

### Comandos disponíveis

| Comando | Ação |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera os arquivos de produção em `dist/` |
| `npm run preview` | Permite conferir o build localmente |
| `npm run deploy` | Gera o build e publica na Cloudflare |

Para conferir a versão de produção localmente:

```sh
npm run build
npm run preview
```

## Estrutura

```text
portifolio/
├── docs/
│   └── preview.png             # Prévia do site publicado
├── public/                     # Imagens e monograma
├── src/
│   ├── components/             # Componentes compartilhados e seções
│   ├── pages/                  # Página inicial e detalhes dos projetos
│   ├── main.jsx                # Entrada da aplicação
│   ├── projects.js             # Conteúdo dos projetos
│   ├── Sculpture.jsx           # Componente da escultura e imagem alternativa
│   ├── orbit.js                # Cena 3D e shaders
│   ├── useProjectFan.js         # Animação dos projetos
│   └── style.css               # Estilos e adaptações responsivas
├── index.html
├── vite.config.js
└── wrangler.jsonc              # Configuração da publicação
```

## Atualizar o conteúdo

- **Projetos** — edite [src/projects.js](src/projects.js). Cada projeto reúne título, área, tecnologias e os textos do estudo de caso.
- **Apresentação** — edite [Profile.jsx](src/components/Profile.jsx) e [HomePage.jsx](src/pages/HomePage.jsx).
- **Tecnologias** — atualize as listas de [TechnologyStack.jsx](src/components/TechnologyStack.jsx).
- **Contato** — os links sociais estão em [src/projects.js](src/projects.js), e o endereço de e-mail em [EmailContact.jsx](src/components/EmailContact.jsx).
- **Visual** — ajuste [src/style.css](src/style.css). As imagens utilizadas pelos projetos ficam em `public/`.

As páginas de projeto usam o parâmetro `?projeto=` na URL. O cabeçalho, o rodapé e as capas são componentes reutilizados entre as páginas.

## Publicação

O site utiliza [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). A configuração em [wrangler.jsonc](wrangler.jsonc) envia o conteúdo de `dist/` para o projeto `rafaela-boldt-portfolio`.

Em uma máquina ainda não autorizada, faça login na conta Cloudflare responsável pelo site:

```sh
npx wrangler login --scopes account:read user:read workers:write workers_scripts:write
```

Depois, publique com:

```sh
npm run deploy
```

**O push para o GitHub e a publicação são independentes.** Após atualizar o código, execute o comando de deploy para atualizar o site público.

As credenciais de autenticação são gerenciadas pelo Wrangler. Arquivos de ambiente, caches locais e a pasta de build ficam fora do versionamento.

## Contato

[LinkedIn](https://www.linkedin.com/in/rafaela-boldt/) · [GitHub](https://github.com/rafaelaboldt) · [rafaelaboldt.dev@gmail.com](mailto:rafaelaboldt.dev@gmail.com)
