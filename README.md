# Árabe na Airfryer — site

Site estático (HTML/CSS/JS puro) publicado no Cloudflare Pages.

- `index.html` — página de vendas (Básico R$9,90 / Completo R$19,90, pop-up de saída R$11,90)
- `oferta.html` — divide os compradores 50/50 entre `upsell-a.html` e `upsell-b.html` (URL para configurar no upsell da Cakto)
- `upsell-a.html` → `downsell-a.html` → `obrigado.html`
- `upsell-b.html` → `downsell-b.html` → `obrigado.html`
- `js/config.js` — coloque aqui o ID do Pixel da Meta

Cloudflare Pages: framework "None", sem comando de build, pasta de saída `/`.
