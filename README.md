# FT Pinturas — site

## Rodar localmente
Abra a pasta no terminal e rode `python3 -m http.server 8000`, depois acesse http://localhost:8000. (Dar duplo clique no index.html também funciona.)

## Publicar
Envie a pasta inteira para Netlify (arrastar e soltar em app.netlify.com/drop), Cloudflare Pages, Vercel ou GitHub Pages. Todos têm plano gratuito.

## Trocar imagens
Coloque arquivos em `assets/images/` (preferencialmente .webp, até ~200 KB). Nomes esperados: residencial, comercial, industrial, fachada, madeira, acabamentos, sobre, antes, depois, galeria-01 a galeria-08 (todos .webp). Onde o arquivo não existir, aparece um placeholder identificado. Para outros nomes, edite js/config.js. Antes e depois devem ter o mesmo enquadramento e proporção 16:10.

## Telefone, Instagram e rastreamento
Tudo em `js/config.js`: `whatsapp` (só dígitos com 55 + DDD), `instagram`, `googleReviewUrl`, `horario`, IDs de GA4/GTM/Ads/Pixel e a lista `testimonials`. O Instagram só aparece quando preenchido.

## Domínio
No provedor escolhido, adicione o domínio em "Custom domain", crie no registro.br (ou onde comprou) os registros DNS indicados por ele (CNAME para www e A/ALIAS para o domínio raiz) e aguarde a propagação. Depois substitua `SEU-DOMINIO.com.br` em robots.txt e sitemap.xml, e envie o sitemap no Google Search Console.

## Pendências do cliente
- Número de WhatsApp; link do Instagram; horário de atendimento (se quiser exibir)
- Fotos reais: serviços, galeria, equipe, antes e depois
- Link de avaliação do Google e, quando houver, depoimentos reais
- Domínio; endereço/telefone para o Schema.org LocalBusiness, se desejado
- IDs de GA4, GTM, Google Ads (ID e rótulo) e Meta Pixel
- Imagem de compartilhamento (og:image) 1200×630
