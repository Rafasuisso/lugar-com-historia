# Como contribuir

Obrigado por querer contar a história de um lugar. Há duas formas de ajudar: pesquisar uma história e melhorar o código.

## Contribuir com uma história

1. Veja se o lugar já tem ficha em `data/lugares/<cidade>/`. Se não tiver, crie um arquivo novo seguindo `data/schema/lugar.schema.json` — a ficha do Silveira serve de exemplo.
2. Escreva o resumo em 3 a 5 linhas: quem foi a pessoa homenageada ou de onde veio o nome.
3. **Cite as fontes.** Cada afirmação do resumo precisa de pelo menos uma fonte com link (lei municipal de denominação, arquivo público, estudo acadêmico, Wikipédia, jornal). Sem fonte, a ficha fica como `rascunho` e não aparece em verde no mapa.
4. Se algo for hipótese ou memória oral, marque no campo `observacoes` e diga de onde veio. Hipótese nunca vira afirmação.
5. Abra um pull request. A revisão confere as fontes, não o seu estilo de escrita.

### Onde pesquisar

- **Lei de denominação do logradouro** (Câmara Municipal / Diário Oficial): costuma trazer a justificativa com quem foi o homenageado. É a fonte mais forte para ruas e praças.
- **Arquivo público da cidade**: plantas de loteamento, processos de denominação, fotos antigas.
- **Estudos de toponímia** de universidades e artigos acadêmicos.
- **Wikipédia e imprensa local**, como ponto de partida — confirme em outra fonte quando der.
- **Memória oral** de moradores antigos: valiosa, mas registrada como memória oral, com nome e data quando a pessoa autorizar.

### Status de uma ficha

- `rascunho` — em pesquisa, ainda sem fontes suficientes. Não aparece em verde.
- `em-pesquisa` — alguém já está investigando (futuramente, outra cor no mapa).
- `publicado` — resumo com fontes conferidas. Aparece em verde.

## Contribuir com código

O projeto usa Angular e Docker desde o início. Para rodar:

```bash
docker compose up --build        # produção local em http://localhost:8080
docker compose -f compose.dev.yaml up   # desenvolvimento em http://localhost:4200
```

Ou, com Node.js 24 local: `npm ci && npm start`.

Antes de abrir um PR, rode:

```bash
npm run validate:data
npm test -- --watch=false
npm run build
```

A `main` é protegida: todo merge passa por pull request aprovado pelo mantenedor ou por moderadores. Veja `docs/mvp.md` para o desenho das fatias e `docs/issues-iniciais.md` para as primeiras tarefas. Issues pequenas e bem descritas são o caminho: pegue uma, comente que vai fazer e abra um PR.

## Licenças das contribuições

Ao contribuir, você concorda que o código entra sob a licença MIT (`LICENSE`) e que os textos de histórias entram sob CC BY-SA 4.0 (`LICENSE-CONTENT.md`).
