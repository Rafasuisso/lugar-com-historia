# Lugar com História

Um mapa colaborativo e de código aberto para contar a história de ruas, avenidas, bairros, praças e cidades — quem foi a pessoa homenageada, de onde veio o nome e como o lugar nasceu.

A ideia nasceu de uma pergunta simples: quem foi Agostinho Azzi, que dá nome a uma rua do bairro Silveira, em Belo Horizonte? A resposta não está na web aberta. Provavelmente mora numa lei municipal de denominação, num arquivo público ou na memória de moradores antigos. Este projeto quer reunir essas respostas num mapa que qualquer pessoa pode consultar — e ajudar a completar, como na Wikipédia.

## Como vai funcionar

1. Você abre o mapa e pesquisa uma rua, um bairro ou uma cidade.
2. Lugares com história registrada aparecem destacados em verde: borda verde e fundo verde transparente nos bairros e cidades, e a rua pintada de verde ao longo do traçado.
3. Ao clicar num lugar verde, abre um modal (no celular, uma gaveta subindo de baixo) com um resumo de 3 a 5 linhas e os links das fontes.
4. Um lugar ainda sem registro também abre um modal: “ainda não sabemos a história deste lugar”, com convite para contribuir ou pedir a pesquisa. O buraco vira a tarefa.

## Estado atual

Em fundação. Esta primeira fatia entrega a base do projeto: aplicação Angular com página inicial, Docker desde o início, estrutura preparada para login futuro via SSO, fichas de lugares validadas por schema e CI no GitHub Actions. O mapa interativo entra na próxima fatia, começando pelo bairro Silveira, em Belo Horizonte, cuja primeira ficha está em `data/lugares/belo-horizonte/silveira.json` como rascunho, aguardando revisão das fontes primárias.

## Como rodar

### Com Docker (recomendado)

```bash
docker compose up --build
```

Depois abra http://localhost:8080. Para usar outra porta: `PORT=8081 docker compose up --build`.

Para desenvolvimento com recarregamento automático, também em Docker:

```bash
docker compose -f compose.dev.yaml up
```

Depois abra http://localhost:4200.

### Local, sem Docker

Requer Node.js 24 e npm.

```bash
npm ci
npm start
```

Depois abra http://localhost:4200.

### Comandos úteis

```bash
npm run validate:data   # valida as fichas em data/lugares/ contra o schema
npm test                # testes unitários (Vitest, via Angular)
npm run build           # build de produção em dist/
```

## Arquitetura

- **Front-end:** Angular (standalone, TypeScript, roteamento), organizado em `src/app/core` (infraestrutura, incluindo a futura autenticação), `src/app/features` (telas) e `src/app/shared` (componentes reutilizáveis).
- **Login futuro via SSO:** a estrutura de autenticação já existe em `src/app/core/auth`, configurada por environment (`src/environments/`) e desligada por padrão. Nenhum provedor foi escolhido ainda e não há login falso: quando o provedor OpenID Connect for definido, ele é conectado nesse ponto, sem espalhar detalhes pelas features.
- **Dados:** as histórias moram em arquivos JSON neste repositório (`data/lugares/`), um por lugar, validados pelo schema em `data/schema/lugar.schema.json` localmente e no CI. Contribuir com uma história é abrir um pull request.
- **Docker:** `Dockerfile` multi-stage (build Angular + Nginx com fallback de SPA e healthcheck), `compose.yaml` para rodar a imagem e `compose.dev.yaml` para desenvolvimento.
- **CI:** GitHub Actions valida as fichas, roda os testes, faz o build de produção e constrói e sobe a imagem Docker com checagem HTTP.

## Princípios

- **Toda afirmação tem fonte.** Resumo sem fonte não entra; hipótese é marcada como hipótese.
- **Contribuir é abrir um pull request.** A `main` é protegida: nada entra sem PR aprovado pelo mantenedor ou por moderadores.
- **O resumo é curto; a história completa vem depois.** O modal mostra o essencial com fontes. Páginas longas, linha do tempo e fotos são etapas futuras.
- **Nenhum dado pessoal no repositório.** Histórias são sobre lugares, não sobre a vida privada de ninguém.

## Estrutura

```
src/app/
  core/             # infraestrutura (auth futura via SSO, etc.)
  features/         # telas (home; mapa na próxima fatia)
  shared/           # componentes reutilizáveis
src/environments/   # configuração por ambiente (inclui OIDC desligado)
data/
  lugares/          # uma ficha JSON por lugar, organizada por cidade
  schema/           # schema de validação das fichas
docs/
  mvp.md            # desenho do MVP e das fatias
  issues-iniciais.md
scripts/
  validate-data.mjs # validação das fichas contra o schema
Dockerfile
compose.yaml
compose.dev.yaml
CONTRIBUTING.md     # como pesquisar e enviar uma história
```

## Licenças

- **Código:** MIT — veja `LICENSE`.
- **Textos das histórias:** CC BY-SA 4.0, no espírito da Wikipédia — veja `LICENSE-CONTENT.md`.
- **Dados geográficos de terceiros**, quando entrarem, mantêm a licença da fonte original, registrada junto aos dados.
