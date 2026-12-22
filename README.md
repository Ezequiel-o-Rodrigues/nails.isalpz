# Ana Martins | Nail designer

Site estatico de divulgacao profissional feito com HTML, CSS e JavaScript puro. Nao ha framework, etapa de build, Worker de aplicacao ou bindings Cloudflare. O Wrangler publica os arquivos estaticos da raiz do repositorio.

## Estrutura

- `index.html` — conteudo e estrutura da pagina.
- `styles.css` — estilos responsivos.
- `script.js` — menu mobile, links de agendamento e ano do rodape.
- `wrangler.jsonc` — configuracao do Wrangler e diretorio de assets.
- `.dev.vars.example` — informa que o site nao requer variaveis locais atualmente.

## Rodar localmente

Requer Node.js e npm.

```sh
npm install
npm run dev
```

O Wrangler inicia o servidor local. A pagina pode ser aberta no endereco indicado no terminal.

## Validar e publicar na Cloudflare

1. Instale as dependencias com `npm install`.
2. Valide a configuracao e o pacote de assets:

   ```sh
   npm run deploy:dry-run
   ```

3. Autentique o Wrangler com `npx wrangler login` (ou configure as credenciais da Cloudflare no ambiente).
4. Publique:

   ```sh
   npm run deploy
   ```

O projeto nao tem pipeline GitHub Actions configurado. A publicacao pela linha de comando usa a conta Cloudflare autenticada localmente.

## Antes de publicar

Atualize o nome da profissional, o numero de WhatsApp, as imagens, a trajetoria e as avaliacoes de clientes no conteudo do site. Avaliacoes e notas devem corresponder a fontes reais.
