# LITMAT LMS

Plataforma de aprendizagem (LMS) front-end para estudantes do Ensino Médio e pré-vestibulandos, feita em HTML, CSS e JavaScript puro.

> **Projeto de estudo.** Usuários e sessão ficam no `localStorage` do navegador. Isso **não** é um sistema de autenticação seguro: qualquer pessoa com acesso ao DevTools pode ler ou alterar esses dados. Para produção, é necessário um back-end.

## Design system (regra 60/30/10)

| Proporção | Cor | Uso |
|---|---|---|
| 60% | `#F4F6F8` | Fundo |
| 30% | `#106EBE` | Títulos, contornos, hierarquia |
| 10% | `#0FFCBE` | Botões de ação principal (`.btn-cta`) |

## Funcionalidades

- **Cadastro e login** por e-mail e senha, com validação (e-mail válido, senha de no mínimo 8 caracteres) e mensagens de erro inline.
- **Usuários indexados por e-mail** (`litmat_users`); cadastro duplicado é bloqueado.
- **Senha com hash** SHA-256 + salt (Web Crypto API; exige HTTPS ou `localhost`).
- **Proteção de rotas** (`Auth.requireAuth()`) no dashboard e nas páginas de curso, executada no `<head>` para não exibir conteúdo antes do redirecionamento.
- **Bloqueio por tentativas:** 5 senhas erradas bloqueiam o e-mail por 5 minutos.
- **Login simultâneo:** se a mesma conta for aberta em dois lugares ao mesmo tempo (duas abas/janelas), as duas sessões caem e é preciso entrar de novo. A sessão é por aba (`sessionStorage`) e um "estou vivo" a cada 60 s ajuda a detectar sessões abandonadas.
- **Dashboard** com nome do usuário, grid responsivo de cursos e logout.
- **Páginas de curso** (Matemática e Literatura) com ementa por módulo e carga horária.
- **Headers de segurança** no deploy (CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`), definidos em `front/vercel.json`.

## Estrutura

```
.
├── .gitignore
├── README.md
└── front/
    ├── index.html             # Cadastro
    ├── login.html             # Login
    ├── cursos.html            # Dashboard (rota protegida)
    ├── curso-matematica.html  # Curso de Matemática (rota protegida)
    ├── curso-literatura.html  # Curso de Literatura (rota protegida)
    ├── style.css              # Estilos globais
    ├── auth.js                # Autenticação (usuários, sessão, hash, bloqueios)
    ├── guard.js               # Proteção de rota (carregado no <head>)
    ├── script.js              # Formulários de cadastro e login
    ├── cursos.js              # Dashboard (nome do usuário, logout)
    ├── favicon.svg            # Ícone
    └── vercel.json            # Headers de segurança do deploy
```

Ordem de carregamento: `auth.js` sempre antes de `guard.js`, `script.js` e `cursos.js`.

## Como executar localmente

```bash
git clone https://github.com/felipe-almeidap/LITMAT.git
cd LITMAT/front
python3 -m http.server 8000
```

Acesse `http://localhost:8000/index.html`.

## Deploy na Vercel

1. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório `LITMAT`.
2. Em **Root Directory**, selecione `front`.
3. **Framework Preset:** `Other`. Deixe *Build Command* e *Output Directory* vazios (site estático).
4. Clique em **Deploy**. A cada `git push` na `main`, a Vercel publica automaticamente.

O site roda em HTTPS, requisito da Web Crypto API usada no hash de senhas.

## Limitações conhecidas

- Dados ficam no `localStorage`: sem back-end e sem persistência entre dispositivos.
- Bloqueio de tentativas e detecção de login simultâneo funcionam apenas no mesmo navegador.
- Hash SHA-256 com salt é rápido demais para produção; em um sistema real, use bcrypt ou Argon2 no servidor.

## Autor

Felipe Almeida — Desenvolvedor Web
