## Quick Start (CLI)

```bash
npx create-souro-api my-project
```
# 🚀 Node.js REST API Boilerplate

A production-ready REST API starter built with **Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT Auth & AI Integration**.

Stop wasting time setting up the same boilerplate for every project. Clone, configure, and ship. ⚡

---

## ✨ Features

- ✅ **TypeScript** — fully typed codebase
- ✅ **JWT Authentication** — access & refresh tokens
- ✅ **Prisma ORM** — type-safe database queries
- ✅ **PostgreSQL** — production-grade database
- ✅ **Zod Validation** — runtime input validation
- ✅ **AI Integration** — OpenAI & Anthropic (Claude) ready
- ✅ **Swagger Docs** — auto-generated API documentation
- ✅ **Docker Compose** — one-command setup
- ✅ **Security** — Helmet, CORS, rate limiting ready

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20 |
| Language | TypeScript |
| Framework | Express.js |
| ORM | Prisma v5 |
| Database | PostgreSQL 15 |
| Auth | JWT (access + refresh tokens) |
| Validation | Zod |
| AI | OpenAI / Anthropic Claude |
| Docs | Swagger UI |
| DevOps | Docker & Docker Compose |

---

## 📁 Project Structure

```
src/
├── ai/               # AI integration (OpenAI & Anthropic)
├── auth/             # Authentication (register, login, logout, refresh)
├── config/           # App configuration (env, prisma, swagger)
├── middleware/        # Auth & validation middleware
├── routes/           # Route index
├── users/            # User CRUD
└── index.ts          # App entry point
```

---

## 🚀 Quick Start

### Option 1 — Docker (recommended)

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/node-api-boilerplate.git
cd node-api-boilerplate

# 2. Copy and configure environment
cp .env.example .env

# 3. Start everything
docker-compose up --build
```

API is running at `http://localhost:3000` 🎉

### Option 2 — Local

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env

# 3. Run database migrations
npx prisma migrate dev

# 4. Start development server
npx ts-node src/index.ts
```

---

## 🔑 Environment Variables

```bash
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://admin:password@localhost:5432/api_boilerplate"
POSTGRES_PASSWORD=your_postgres_password

# JWT
JWT_SECRET=your_super_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# AI Provider (mock | openai | anthropic)
AI_PROVIDER=mock
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
```

---

## 📄 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | ❌ |
| POST | `/api/auth/login` | Login | ❌ |
| POST | `/api/auth/refresh` | Refresh access token | ❌ |
| POST | `/api/auth/logout` | Logout | ✅ |

### Users
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/users/me` | Get profile | ✅ |
| PUT | `/api/users/me` | Update profile | ✅ |
| DELETE | `/api/users/me` | Delete account | ✅ |

### AI
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/ai/chat` | Chat with AI | ✅ |

### Docs
| | Endpoint | |
|---|---|---|
| Swagger UI | `/api/docs` | Interactive API documentation |
| Health check | `/health` | Server status |

---

## 📚 Swagger Documentation

Once running, visit:
```
http://localhost:3000/api/docs
```

---

## 🤖 AI Integration

Switch AI providers via the `AI_PROVIDER` environment variable:

```bash
AI_PROVIDER=mock       # No API key needed (testing)
AI_PROVIDER=openai     # Uses GPT-4o-mini
AI_PROVIDER=anthropic  # Uses Claude
```

Example request:
```json
POST /api/ai/chat
Authorization: Bearer <token>

{
  "message": "Hello, who are you?",
  "systemPrompt": "You are a helpful assistant.",
  "history": []
}
```

---

## 📜 License

MIT — free to use in personal and commercial projects.

---

## 🙋 Support

Found a bug or need help? Open an issue on GitHub.
