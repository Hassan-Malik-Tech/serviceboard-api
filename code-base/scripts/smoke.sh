#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:3002}"

echo "Checking ${BASE_URL}/health"
curl --fail --silent "${BASE_URL}/health"
echo

echo "Checking ${BASE_URL}/ready"
curl --fail --silent "${BASE_URL}/ready"
echo

echo "Smoke checks passed."
