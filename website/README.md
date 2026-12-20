# Website WebSales

Site institucional estático (HTML, CSS e JavaScript, sem build) com ligação ao portal https://portal.websales-mz.com/.

## Ver localmente

```bash
cd website
python3 -m http.server 8080   # abrir http://localhost:8080
```

## Configurar

Tudo o que muda com frequência está em `js/config.js`:

- `portal.login` / `portal.signup`: endereços de entrada e registo no portal. Os botões dos planos acrescentam `?plano=...&periodo=mensal|anual`.
- `contact.endpoint`: URL que recebe o pedido de demonstração (POST JSON). Sem endpoint, o formulário abre o WhatsApp (`contact.whatsapp`) ou o e-mail (`contact.email`).
- `plans`: nomes, preços (MT/mês) e funções de cada plano. Anual = 10 meses.

## Publicar

É uma pasta estática: pode ir para Cloudflare Pages (pasta `website`, sem comando de build), Nginx num Droplet, ou qualquer alojamento estático.
