#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/website"
pnpm install
pnpm run build:cloudflare
pnpm run serve
