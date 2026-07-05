# syntax=docker/dockerfile:1

# ---------- 1. Bağımlılıklar ----------
FROM node:20-alpine AS deps
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
# postinstall -> prisma generate (şema kopyalandıktan sonra çalışmalı)
RUN npm ci --no-audit --no-fund

# ---------- 2. Build ----------
FROM node:20-alpine AS builder
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Prerender sırasında sayfalar DB okuyacağı için geçici bir build DB'si
# oluşturulup seed edilir. Gerçek veriler runtime'da volume'daki DB'den gelir.
# Ayrıca ilk açılışta volume'u başlatmak için şema uygulanmış boş bir
# şablon DB üretilir (runtime'da prisma CLI gerektirmemek için).
ENV DATABASE_URL="file:/tmp/build.db"
RUN npx prisma db push --skip-generate \
  && node prisma/seed.mjs \
  && DATABASE_URL="file:/app/db-template.db" npx prisma db push --skip-generate \
  && npm run build

# ---------- 3. Runtime ----------
FROM node:20-alpine AS runner
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    DATABASE_URL="file:/app/data/prod.db"

# Standalone çıktı: server.js + gerekli node_modules
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Seed script'i ve ilk açılış için şema uygulanmış şablon DB
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/db-template.db ./db-template.db

# Seed'in import ettiği paketler (bcryptjs route bundle'ına gömüldüğü için
# standalone node_modules'da paket olarak bulunmaz)
COPY --from=deps /app/node_modules/bcryptjs ./node_modules/bcryptjs
COPY --from=deps /app/node_modules/@prisma/client ./node_modules/@prisma/client
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma

COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh \
  && mkdir -p /app/data \
  && chown -R node:node /app

USER node
EXPOSE 3000

ENTRYPOINT ["./docker-entrypoint.sh"]
