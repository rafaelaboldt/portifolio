# Portfólio · Rafaela Boldt

Portfólio em React e Vite com projetos de frontend e backend, escultura interativa em Three.js e animações que acompanham a rolagem.

Site publicado em [rafaela-boldt-portfolio.rrafaboldt.workers.dev](https://rafaela-boldt-portfolio.rrafaboldt.workers.dev).

## Desenvolvimento

Use Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

## Build de produção

```sh
npm run build
npm run preview
```

Os arquivos de produção são gerados em `dist/`.

## Publicação na Cloudflare

O projeto usa Workers Static Assets. A configuração está em `wrangler.jsonc` e publica somente o conteúdo de `dist/`.

Após autorizar o Wrangler na conta Cloudflare, execute:

```sh
npm run deploy
```

O comando gera um novo build e o envia ao projeto `rafaela-boldt-portfolio`. As alterações no GitHub são independentes da publicação. Para atualizar o site, execute o comando de deploy novamente.

## Conteúdo

- `src/projects.js` reúne os dados dos projetos.
- `src/components/` contém os componentes compartilhados.
- `src/pages/` contém a página inicial e os detalhes dos projetos.
- `src/orbit.js` contém a escultura e os efeitos de iluminação.
- `public/` contém as imagens e o monograma.

As animações respeitam a preferência de movimento reduzido. Quando WebGL não está disponível, a escultura usa uma imagem estática.
