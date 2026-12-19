# Pousada Mar & Sol — site

Site institucional da Pousada Mar & Sol (Peruíbe/SP): https://maresolpousada.com.br/

Recriação do site original (feito no Manus em React + servidor) como **site estático**: HTML, CSS e JavaScript puros, sem build e sem dependências. Abre direto no navegador e pode ser hospedado em qualquer lugar (GitHub Pages, Netlify, Vercel, Hostinger etc.).

## Estrutura

```
index.html            página única com todas as seções
assets/css/style.css  estilos e animações
assets/js/main.js     menu, galeria, lightbox, formulário de pré-reserva
assets/img/           hero, logo, ícones e fotos da galeria (WebP otimizado)
robots.txt, sitemap.xml
```

## Seções

Hero · Quem somos · Destaques · Quarto Quádruplo · Galeria (com filtros e tela cheia) · Pré-reserva pelo WhatsApp · Localização (mapa, Google Maps e Waze) · Avaliações do Google · Rodapé.

## Animações

- Hero: aproximação lenta da foto, slogan surgindo linha a linha e ondas animadas na base.
- Blocos aparecem em cascata ao rolar a página; fotos com efeito de profundidade (parallax).
- Selo "bem-vindos" girando com sol pulsando; fotos do quarto trocando sozinhas.
- Galeria animada ao filtrar e ao ampliar (teclado e deslize no celular).
- Nota do Google contando até 4,8 com estrelas surgindo; botão do WhatsApp pulsando.
- Menu do celular abrindo em círculo.
- Quem usa "reduzir movimento" no sistema vê o site sem animações.

## Pré-reserva

O formulário não grava nada: monta a mensagem (datas, diárias, adultos, crianças com idade, pet, observações) e abre o WhatsApp `(13) 99196-4599`. Regra de capacidade: até 4 pessoas por quarto; crianças com menos de 5 anos não contam.

## Rastreamento

Google Analytics 4 (`G-FT8Y65CVZD`) com eventos de clique nos botões de WhatsApp, pré-reserva, Maps, Waze e avaliações. Meta tag do Google Search Console mantida.

## Rodar localmente

```
python -m http.server 8000
```

e abrir http://localhost:8000

## Publicar no GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, pasta `/ (root)`. Para usar o domínio `maresolpousada.com.br`, informe-o em *Custom domain* e aponte o DNS para o GitHub Pages.
