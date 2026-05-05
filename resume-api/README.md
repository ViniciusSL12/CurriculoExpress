# 📄 Resume API

API REST completa para um App de Currículo, construída com **Express** + **PostgreSQL**.

---

## 🚀 Início rápido

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar banco de dados
```bash
cp .env.example .env
# Edite o .env com suas credenciais PostgreSQL
```

### 3. Criar as tabelas
```bash
psql -U postgres -d resume_db -f sql/schema.sql
```

### 4. Iniciar o servidor
```bash
npm run dev   # com hot-reload (nodemon)
npm start     # produção
```

---

## 🗂️ Entidades e Relacionamentos

```
profile (1)
  ├── experience  (N)
  ├── education   (N)
  ├── skill_category (N)
  │     └── skill (N)
  ├── project (N)
  │     └── project_skill (N:M) ↔ skill
  ├── certificate (N)
  ├── language    (N)
  └── contact_message (N)
```

---

## 🔗 Endpoints

### Profile
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile` | Lista todos os perfis |
| GET    | `/api/profile/:id` | Busca perfil por ID |
| POST   | `/api/profile` | Cria novo perfil |
| PUT    | `/api/profile/:id` | Atualiza perfil |
| DELETE | `/api/profile/:id` | Remove perfil |

### Experience
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile/:profileId/experience` | Lista experiências |
| GET    | `/api/profile/:profileId/experience/:id` | Busca por ID |
| POST   | `/api/profile/:profileId/experience` | Cria experiência |
| PUT    | `/api/profile/:profileId/experience/:id` | Atualiza |
| DELETE | `/api/profile/:profileId/experience/:id` | Remove |

### Education
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile/:profileId/education` | Lista formações |
| GET    | `/api/profile/:profileId/education/:id` | Busca por ID |
| POST   | `/api/profile/:profileId/education` | Cria formação |
| PUT    | `/api/profile/:profileId/education/:id` | Atualiza |
| DELETE | `/api/profile/:profileId/education/:id` | Remove |

### Skills
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile/:profileId/skills` | Lista skills |
| POST   | `/api/profile/:profileId/skills` | Cria skill |
| PUT    | `/api/profile/:profileId/skills/:id` | Atualiza |
| DELETE | `/api/profile/:profileId/skills/:id` | Remove |
| GET    | `/api/profile/:profileId/skills/categories` | Lista categorias |
| POST   | `/api/profile/:profileId/skills/categories` | Cria categoria |
| PUT    | `/api/profile/:profileId/skills/categories/:catId` | Atualiza categoria |
| DELETE | `/api/profile/:profileId/skills/categories/:catId` | Remove categoria |

### Projects
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile/:profileId/projects` | Lista projetos (com skills) |
| GET    | `/api/profile/:profileId/projects/:id` | Busca por ID |
| POST   | `/api/profile/:profileId/projects` | Cria projeto |
| PUT    | `/api/profile/:profileId/projects/:id` | Atualiza |
| DELETE | `/api/profile/:profileId/projects/:id` | Remove |

### Certificates
| Método | Rota |
|--------|------|
| GET / POST | `/api/profile/:profileId/certificates` |
| GET / PUT / DELETE | `/api/profile/:profileId/certificates/:id` |

### Languages
| Método | Rota |
|--------|------|
| GET / POST | `/api/profile/:profileId/languages` |
| GET / PUT / DELETE | `/api/profile/:profileId/languages/:id` |

### Contact Messages
| Método | Rota | Descrição |
|--------|------|-----------|
| GET    | `/api/profile/:profileId/contact` | Lista mensagens |
| POST   | `/api/profile/:profileId/contact` | Envia mensagem |
| PATCH  | `/api/profile/:profileId/contact/:id/read` | Marca como lido |
| DELETE | `/api/profile/:profileId/contact/:id` | Remove mensagem |

---

## 📦 Exemplo de body — POST /api/profile

```json
{
  "full_name": "João Silva",
  "title": "Fullstack Developer",
  "email": "joao@email.com",
  "phone": "+55 81 99999-0000",
  "location": "Recife, PE",
  "linkedin": "https://linkedin.com/in/joaosilva",
  "github": "https://github.com/joaosilva",
  "bio": "Desenvolvedor apaixonado por tecnologia."
}
```

## 📦 Exemplo de body — POST /api/profile/:id/projects

```json
{
  "name": "Meu Portfolio",
  "description": "Site pessoal com projetos e blog.",
  "url": "https://joao.dev",
  "repo_url": "https://github.com/joaosilva/portfolio",
  "start_date": "2024-01-01",
  "featured": true,
  "skill_ids": [1, 2, 3]
}
```

---

## 🛠️ Tecnologias

- Node.js + Express
- PostgreSQL (via `pg`)
- express-validator
- dotenv
- cors
