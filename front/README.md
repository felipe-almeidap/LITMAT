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
- **Dashboard** com nome do usuário, grid responsivo de cursos e logout.
- **Páginas de curso** (Matemática e Literatura) com ementa por módulo e carga horária.

## Estrutura

```
front/
├── index.html             # Cadastro
├── login.html             # Login
├── cursos.html            # Dashboard (rota protegida)
├── curso-matematica.html  # Curso de Matemática (rota protegida)
├── curso-literatura.html  # Curso de Literatura (rota protegida)
├── style.css              # Estilos globais
├── auth.js                # Camada de autenticação (usuários, sessão, hash, guard)
├── script.js              # Formulários de cadastro e login
└── cursos.js              # Dashboard (nome do usuário, logout)
```

Ordem de carregamento: `auth.js` sempre antes de `script.js` / `cursos.js`.

## Como executar

```bash
git clone https://github.com/seu-usuario/litmat-lms.git
cd litmat-lms/front
python3 -m http.server 8000   # ou a extensão Live Server do VS Code
```

Acesse `http://localhost:8000/index.html`.

## Autor

Felipe Almeida — Desenvolvedor Web