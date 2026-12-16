#!/usr/bin/env bash
# Build the static site and publish it to the gh-pages branch (served by GitHub Pages at
# https://rohithsusan.github.io/kcreatives/). Run from the project root: npm run deploy
set -euo pipefail

REPO_URL="$(git remote get-url origin)"
NAME="$(basename -s .git "$REPO_URL")"

rm -rf out
NEXT_PUBLIC_BASE_PATH="/$NAME" npm run build
touch out/.nojekyll

cd out
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C .. config user.name)" -c user.email="$(git -C .. config user.email)" \
  commit -q -m "Deploy $(git -C .. rev-parse --short HEAD)"
git push -q -f "$REPO_URL" gh-pages
rm -rf .git
echo "Deployed to https://$(echo "$REPO_URL" | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#' | tr 'A-Z' 'a-z').github.io/$NAME/"
