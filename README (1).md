# GitHub Explorer

Aplicação web para buscar perfis do GitHub e ver os repositórios mais recentes de cada pessoa. Projeto final da disciplina de React, usando a API pública do GitHub.

## Funcionalidades

- Busca de perfil pelo nome de usuário, com mensagens de carregando, erro e "usuário não encontrado"
- Página do usuário (`/usuario/:login`) com foto, bio, números e lista de repositórios recentes
- Tema claro e escuro, salvo no navegador
- Layout responsivo (celular, tablet e desktop)
- Navegação sem recarregar a página

## Tecnologias

- React
- React Router
- Tailwind CSS
- Vite
- ESLint
- API pública do GitHub

## Como rodar localmente

```bash
git clone LINK-DO-REPOSITORIO
cd github-explorer
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Outros comandos:

```bash
npm run lint    # verifica o código com ESLint
npm run build   # gera a versão de produção na pasta dist
```

A API do GitHub não precisa de chave. Sem autenticação, o limite é de 60 requisições por hora.

## Estrutura de pastas

```
src/
  components/   Button, Card, Header, Footer, Layout
  pages/        Home, Buscar, Usuario, Sobre
  services/     api.js (chamadas à API)
  contexts/     ThemeContext e ThemeProvider
  hooks/        useTheme
public/_redirects   regra de rotas para a Netlify
vercel.json         regra de rotas para a Vercel
```

## Deploy

O app é uma SPA, então o servidor precisa devolver o `index.html` para qualquer rota (por exemplo `/usuario/octocat`). Sem isso, abrir o link direto dá erro 404. Isso está configurado no `vercel.json` (Vercel) e no `public/_redirects` (Netlify).

## Reflexão

Um projeto publicado e documentado é uma **prova concreta** do que sei fazer. Em vez de só dizer no currículo que conheço React, a pessoa pode abrir o link, usar o app e ver o código. Ele também mostra que eu sei terminar um projeto, do código até o deploy, e que me preocupo em deixar o trabalho fácil de entender e de rodar para outras pessoas, o que importa muito em trabalho em equipe.
