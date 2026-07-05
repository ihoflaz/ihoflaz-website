#!/bin/sh
set -e

# Ilk acilis: volume bos ise sema uygulanmis sablon DB'yi kopyala
if [ ! -f /app/data/prod.db ]; then
  echo "[entrypoint] Yeni veritabani olusturuluyor..."
  cp /app/db-template.db /app/data/prod.db
fi

echo "[entrypoint] Seed calistiriliyor (yalnizca bos tablolar doldurulur)..."
node prisma/seed.mjs

echo "[entrypoint] Next.js baslatiliyor..."
exec node server.js
