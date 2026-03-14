# Provietti Odontologia

Landing page institucional da Provietti Odontologia, desenvolvida com React, TypeScript e Tailwind CSS.

## Tecnologias

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Como executar localmente

```sh
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173` (porta padrão do Vite).

## Build de produção

```sh
npm run build
npm run preview
```

## Variáveis de ambiente (avaliações Google)

O bloco de avaliações usa reviews do Google quando as variáveis abaixo estiverem válidas.  
Se estiverem ausentes/inválidas, o componente usa o mock local automaticamente.

```bash
VITE_GOOGLE_MAPS_API_KEY=AIza...
VITE_GOOGLE_PLACE_ID=ChIJ...
```

## Estrutura principal

- `src/pages/Index.tsx`: página principal
- `src/components/sections/HeroSection.tsx`: seção hero e conteúdo dinâmico
- `src/components/testimonials/TestimonialSwiper.tsx`: bloco de avaliações
- `src/components/layout/Header.tsx`: cabeçalho e navegação

## Identidade do projeto

Este projeto está configurado e documentado como **Provietti Odontologia**.
