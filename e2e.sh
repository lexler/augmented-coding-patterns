#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/website"
pnpm run build:cloudflare
pnpm exec playwright test "$@"
