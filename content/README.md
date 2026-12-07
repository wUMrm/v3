# Adicionar posts / write-ups

1. Copia `content/posts/_template.md` para um novo ficheiro em `content/posts/`,
   por exemplo `content/posts/picoctf-2026-babyrop.md`.
2. Preenche o frontmatter (`title`, `category`, `date`, `excerpt`, `tags`, `author`).
   `category` define a área onde o post aparece em `/posts`:
   - `writeups` — Write-ups de desafios
   - `team-log` — notícias da equipa e eventos (default se faltar)
   - `guides` — tutoriais e recursos
   - `archive` — posts antigos e documentos de referência

   Cada área mostra os 3 posts mais recentes em `/posts`, e todos em
   `/posts/category/<área>`. Para criar uma área nova, adiciona-a a `CATEGORIES`
   em `lib/posts.ts`.
3. Escreve o conteúdo em Markdown (suporta tabelas, listas, blocos de código com
   syntax highlighting, imagens, etc.).
4. Faz commit e push. A página `/posts/picoctf-2026-babyrop` é criada
   automaticamente e o post aparece na lista de `/posts` e na homepage.

Notas:

- O nome do ficheiro é o URL. Usa apenas minúsculas, números e hífens.
- Ficheiros começados por `_` são ignorados (úteis para templates).
- `draft: true` esconde o post sem o apagar.
- Imagens: coloca-as em `public/posts/<slug>/` e referencia-as com
  `![alt](/posts/<slug>/imagem.png)`.
- Uma `> citação` é renderizada como uma janela de terminal escura — útil para
  destacar info do desafio (categoria, pontos, etc.).
