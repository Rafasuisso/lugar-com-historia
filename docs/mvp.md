# MVP — fatias de construção

Objetivo: provar a experiência central com um único bairro, antes de qualquer escala, sobre uma fundação que já nasce pronta para crescer.

## Fatia 1 — fundação (esta entrega)

- Aplicação Angular (standalone, TypeScript, roteamento) com página inicial em pt-BR apresentando o projeto e o conceito “verde = tem história”.
- Docker desde o início: `Dockerfile` multi-stage (build Angular + Nginx), `compose.yaml` e `compose.dev.yaml`.
- Estrutura de autenticação futura em `src/app/core/auth`, configurada por environment e desligada: nenhum provedor SSO escolhido ainda, nenhum login falso.
- Fichas de lugares em JSON validadas por schema (`npm run validate:data`), com a ficha do Silveira como rascunho.
- CI no GitHub Actions: validação de dados, testes, build de produção e build/subida da imagem Docker.
- Licenças: MIT para o código, CC BY-SA 4.0 para os textos das histórias.

## Fatia 2 — dados do Silveira

- Polígono oficial do bairro em GeoJSON (base aberta da PBH ou OpenStreetMap), registrando fonte e licença dos dados.
- Revisão das fontes primárias da ficha do Silveira até ela poder virar `publicado`.

## Fatia 3 — o mapa

- Mapa centrado no Silveira, com o polígono destacado em verde (borda + fundo transparente).
- Clique no bairro abre o modal com nome, tipo, resumo de 3 a 5 linhas e fontes com links.
- Legenda discreta: verde = história registrada.

## Fatia 4 — busca e modal-convite

- Busca por nome entre as fichas; escolher um resultado voa até o lugar e destaca.
- Clique fora de qualquer lugar registrado abre o modal-convite: “ainda não sabemos a história deste lugar”, com links para contribuir e pedir pesquisa.
- Acessibilidade do modal: foco, teclado, leitor de tela e gaveta inferior no celular.

## Depois do MVP

- Ruas individuais do Silveira e novos bairros/cidades, conforme as fichas com fonte forem chegando.
- Login real via SSO (OpenID Connect) conectado à estrutura de `core/auth`, edição pelo site e moderação — só quando houver comunidade para justificar.
- Página de história completa: texto longo, linha do tempo e fotos.

## Decisões técnicas

- **Front-end:** Angular desde o início, para o login futuro via SSO entrar como estrutura e configuração, sem trocar de framework. Organização em `core` / `features` / `shared`.
- **Mapa:** biblioteca aberta (Leaflet ou MapLibre, a fechar na fatia 3) com tiles do OpenStreetMap. Geometrias em GeoJSON, separadas das fichas — a ficha referencia a geometria pelo `id`.
- **Dados:** fichas em JSON neste repositório, validadas pelo schema em CI. Sem banco de dados no começo; contribuir é abrir um pull request.
- **Docker:** imagem de produção com Nginx servindo o build estático; a mesma imagem roda local, em CI e em qualquer servidor.
- **Licenças:** MIT (código) + CC BY-SA 4.0 (textos das histórias). Dados geográficos de terceiros mantêm a licença da fonte.

## Critério de pronto do MVP

Uma pessoa que nunca viu o projeto abre a página, entende em 5 segundos que verde = tem história, clica no Silveira, lê o resumo, abre uma fonte — e entende como contribuir com a rua dela.
