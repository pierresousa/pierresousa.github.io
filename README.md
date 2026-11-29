# pierresousa.github.io

Meu site pessoal: https://pierresousa.github.io

HTML, CSS e JavaScript puros, sem build. O GitHub Pages serve os arquivos como estão, de graça.

```
index.html            página principal em português
en/index.html         mesma página em inglês
assets/css/site.css   estilos e paleta (azul, branco e preto)
assets/js/site.js     monta a lista de projetos
assets/img/           foto e favicon
data/projects.json    catálogo de projetos exibido na página
game-of-life/         projeto que roda aqui: pierresousa.github.io/game-of-life/
_modelo/              esqueleto para começar um projeto novo
404.html              página de "não encontrado"
```

## Idiomas (português e inglês)

O site tem duas versões: `/` em português e `/en/` em inglês, com o seletor PT/EN no topo.

- Na primeira visita, quem tem o navegador em outro idioma vai direto para `/en/`. Depois disso vale a última escolha no seletor.
- Qualquer mudança de texto precisa ser feita nos dois arquivos: `index.html` e `en/index.html`.
- Na lista de projetos, `name_en`, `summary_en` e `tags_en` são os textos em inglês. Se faltarem, aparece o texto em português.

## Editar a trajetória

Abra `index.html` (e `en/index.html`) e procure `class="timeline"`. Cada emprego é um `<li class="step">`; copie um, edite e deixe o mais recente em cima.

## Adicionar um projeto à lista

Acrescente um item em `data/projects.json`:

```json
{
  "name": "Nome do projeto",
  "year": 2026,
  "name_en": "Project name",
  "summary": "Uma ou duas frases dizendo o que ele faz.",
  "summary_en": "One or two sentences on what it does.",
  "tags": ["Python", "FastAPI"],
  "app": "https://endereco-onde-roda.com/",
  "repo": "https://github.com/pierresousa/nome-do-repo"
}
```

- `app` é opcional. Se começar com `/` (ex.: `/meu-projeto/`), aparece como "Roda aqui no site"; se for um endereço externo (Vercel, Render…), aparece como "Hospedado fora".
- Sem `app`, o projeto entra no filtro "Só código".

## Publicar um projeto em pierresousa.github.io/nome-do-projeto

Funciona para qualquer coisa que rode **só no navegador**: HTML/CSS/JS, jogos, calculadoras, ferramentas, e apps React/Vue/Svelte depois do build. O que precisa de servidor ou banco (como o backend do Porquinho) continua em outro lugar, com o link no catálogo.

### Opção A: projeto simples, dentro deste repositório

1. Copie a pasta `_modelo` com o nome do projeto, por exemplo `calculadora/`.
2. Escreva o projeto lá dentro (`calculadora/index.html` é a página inicial).
3. Adicione a entrada em `data/projects.json` com `"app": "/calculadora/"`.
4. Commit e push. Em 1 ou 2 minutos está no ar em `pierresousa.github.io/calculadora/`.

Use caminhos relativos dentro da pasta (`style.css`, não `/style.css`).

### Opção B: projeto com repositório próprio

Todo repositório seu com GitHub Pages ligado vira automaticamente `pierresousa.github.io/nome-do-repo`. Assim o código fica separado e o endereço continua o mesmo.

1. No repositório do projeto: **Settings → Pages → Build and deployment**.
2. Para HTML puro, escolha **Deploy from a branch**, branch `main`, pasta `/` (ou `/docs`).
3. Para React/Vite/Next estático, escolha **GitHub Actions** e use o workflow de exemplo que o GitHub sugere. No Vite, configure `base: "/nome-do-repo/"`; no Next, `output: "export"` e `basePath: "/nome-do-repo"`.
4. Adicione a entrada em `data/projects.json` com `"app": "/nome-do-repo/"`.

Cuidado com nomes: se existir uma pasta aqui com o mesmo nome de um repositório com Pages, a pasta daqui ganha.

## Testar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Abrir o `index.html` direto do disco não carrega a lista de projetos, porque o navegador bloqueia a leitura do JSON fora de um servidor.
