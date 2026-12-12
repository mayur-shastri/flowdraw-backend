#!/bin/sh
set -e
# Idempotent: applies pending migrations, no-op when up to date.
npx prisma migrate deploy
exec node dist/index.js
