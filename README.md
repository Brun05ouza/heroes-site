# Heróis QG Teresópolis

Site estático de uma pizzaria temática, feito com HTML, CSS e JavaScript. Inclui rodízio, experiência interativa, área kids, formulário de solicitação de reserva pelo WhatsApp e personagens animados.

## Rodar localmente

Abra `index.html` no navegador ou inicie um servidor estático na raiz:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:4173`. A página `preview-mobile.html` apresenta o site em uma moldura de 390 px.

## Publicar na Vercel

Importe este repositório e use a branch `main`:

- Framework Preset: **Other**.
- Root Directory: raiz do repositório.
- Sem comando de build ou instalação; sem variáveis de ambiente.
- Output Directory: `.`.

O arquivo `vercel.json` já configura a saída estática. O formulário abre uma mensagem preenchida no WhatsApp; a equipe confirma a reserva na conversa, sem servidor ou banco de dados.

## Arquivos principais

- `index.html`: conteúdo e estrutura.
- `base.css`, `styles.css`, `universe.css`: estilos e animações.
- `script.js`: cenas animadas, pausa, repetição, capítulos e resumo da reserva.
- `booking.js`: menu, contadores e mensagem do WhatsApp.
- `assets/`: fotos, ilustrações e favicons.

## Conteúdo e créditos

As fotos, informações comerciais e contatos vieram do HTML de referência. Confirme valores e condições com o estabelecimento antes de publicar.

Os PNGs de Homem-Aranha, Batman e Homem de Ferro usados na prévia têm licença informada como **CC BY-NC 4.0** nas páginas de origem. Não estão liberados para uso comercial na pizzaria; substitua por artes autorizadas antes da publicação comercial. Fontes e condições estão em `credits.html`. As ilustrações não confirmam a programação dos shows.

O favicon do escudo HQ foi desenhado para este projeto. A animação respeita `prefers-reduced-motion` e pode ser pausada pelo visitante.
