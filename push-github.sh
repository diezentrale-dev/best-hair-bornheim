#!/usr/bin/env bash
set -euo pipefail

# Pfad zu diesem Projekt (= Ordner dieser Datei)
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

# GitHub CLI (falls bereits installiert, zuletzt nach ~/.local/bin)
export PATH="${HOME}/.local/bin:${PATH}"

REPO_SLUG="${GITHUB_REPO_NAME:-best-hair-bornheim}"

if ! command -v gh >/dev/null 2>&1; then
  echo "Fehler: „gh“ (GitHub CLI) nicht gefunden."
  echo "Installieren: https://cli.github.com/"
  exit 1
fi

echo "Projektordner: $ROOT"
echo "Geplanter Repo-Name auf GitHub: $REPO_SLUG"
echo "(Anderen Namen verwenden mit: GITHUB_REPO_NAME=my-name ./push-github.sh)"
echo ""

if ! gh auth status >&2; then
  echo ""
  echo "→ Melde dich bei GitHub an (Browser öffnet sich ggf.)."
  gh auth login -h github.com -p https -w --git-protocol https
fi

echo ""
if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote „origin“ existiert bereits: $(git remote get-url origin)"
  git push -u origin main
else
  gh repo create "$REPO_SLUG" \
    --public \
    --source=. \
    --remote=origin \
    --push \
    --description "Best Hair – Friseursalon Berger Straße Frankfurt (Landing)"
fi

USERNAME="$(gh api user --jq '.login')"
REPO_HTML_URL="https://${USERNAME}.github.io/${REPO_SLUG}"
echo ""
echo "Fertig gepusht."
echo ""
echo "GitHub Repo: https://github.com/${USERNAME}/${REPO_SLUG}"
echo "GitHub Pages: → Repository → Settings → Pages → Branch „main“, Ordner „/ (root)“"
echo "    Danach: https://${USERNAME}.github.io/${REPO_SLUG}/"
echo ""
