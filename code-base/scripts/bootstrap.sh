#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f .env ]]; then
  cp .env.example .env
  echo "Created .env from .env.example; replace the local secret before shared use."
fi

npm ci
npm run db:setup
npm test
