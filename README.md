# API Music Launcher (Fastify + Prisma)

API REST em **Node.js + TypeScript + Fastify + Prisma** para upload, download, sincronização e gerenciamento de músicas por usuário, utilizando Cloudinary para armazenamento de mídia e autenticação via JWT + refresh token em cookie `httpOnly`.

## Requisitos

- Node.js 18+
- PostgreSQL (local, Docker Compose ou hospedado)
- Conta no Cloudinary (para upload de mídia)

## Variáveis de Ambiente

Copie `.env.example` para `.env` e configure:

```env
PORT=3333
CORS_ORIGIN="http://localhost:3000"
JWT_SECRET="replace-with-a-strong-random-secret"
COOKIE_SECRET="replace-with-a-strong-cookie-secret"
DATABASE_URL="postgresql://postgres:docker@localhost:5433/music_launcher?schema=public"
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

## Instalação e Execução Local

```bash
git clone https://github.com/DanielLopes41/API-Music-Launcher-CA.git
cd API-Music-Launcher-CA
npm install
docker compose up -d
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Arquitetura

- `src/controllers/` — handlers HTTP (`auth-controller.ts`, `music-controllers.ts`, `user-music-controllers.ts`)
- `src/usecases/` — regras de negócio e testes unitários (`.spec.ts`)
- `src/repositories/` — contratos e implementações Prisma
- `src/factories/` — composição de casos de uso
- `src/middlewares/` — autenticação JWT (`loginRequired`) e upload
- `src/infra/` — integração com Cloudinary
- `prisma/schema.prisma` — modelos `User`, `Music` e `UserMusic`

## Endpoints Principais

- `GET /health` — verificação de saúde da API (`{ status: "ok" }`)
- `POST /user` / `POST /login` / `POST /refresh` — cadastro, login e renovação de token
- `POST /music/upload` — upload multipart (áudio/vídeo) para o Cloudinary
- `POST /music/download` — registro de música a partir de URL
- `GET /music` / `GET /music/me` — listagem geral e músicas do usuário autenticado
- `PUT /music/:musicId/sync` — vincula música ao usuário autenticado
- `DELETE /music/:musicId` — remove vínculo e música

## Testes e Build

```bash
npm test
npm run build
```

## Deploy

Como a API utiliza servidor HTTP Fastify contínuo e aceita uploads multipart de mídia (incompatíveis com o limite de 4,5 MB de payload de funções serverless da Vercel), recomenda-se hospedar em plataformas Node.js persistentes como **Render**, **Railway** ou **Fly.io** com banco PostgreSQL (Neon/Supabase/Railway).
