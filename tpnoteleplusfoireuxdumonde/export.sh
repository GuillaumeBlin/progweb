
#!/usr/bin/env bash
set -euo pipefail

# Usage : ./export.sh ["Nom Prénom"]
# À lancer depuis la racine du projet GitHub Codespaces.

ROOT="$(pwd)"

# ============================================
# 1. Identification de l'étudiant
# ============================================

if (( $# > 1 )); then
  echo "Usage : $0 [\"Nom Prénom\"]" >&2
  exit 1
fi

if (( $# == 1 )); then
  STUDENT_NAME="$1"
else
  read -r -p "Nom et prénom de l'étudiant : " STUDENT_NAME
fi

if [[ -z "${STUDENT_NAME//[[:space:]]/}" ]]; then
  echo "Erreur : nom de l'étudiant vide." >&2
  exit 1
fi

SAFE_NAME="$(
  printf '%s' "$STUDENT_NAME" |
    sed -E \
      's/[[:space:]]+/-/g; s/[^[:alnum:]_-]//g; s/^-+//; s/-+$//'
)"

if [[ -z "$SAFE_NAME" ]]; then
  echo "Erreur : nom de fichier invalide." >&2
  exit 1
fi

ZIP_FILE="$ROOT/rendu-todo-${SAFE_NAME}.zip"


  echo "Création de l'archive..."

  OUTPUT="$ZIP_FILE"

if [[ "$OUTPUT" != *.zip ]]; then
  echo "Erreur : le fichier de sortie doit avoir l'extension .zip" >&2
  exit 1
fi

items=(client src tests .env compose.dev.yaml compose.yaml Dockerfile)
found=()
missing=()
for item in "${items[@]}"; do
  if [[ -e "$ROOT/$item" ]]; then
    found+=("$item")
  else
    missing+=("$item")
  fi
done

if (( ${#found[@]} == 0 )); then
  echo "Erreur : aucun des éléments attendus n'existe dans $ROOT" >&2
  exit 1
fi

mkdir -p "$(dirname "$OUTPUT")"
rm -f -- "$OUTPUT"
(
  cd "$ROOT"
  zip -q -r "$OUTPUT" "${found[@]}" \
    -x '*/node_modules/*' '*/.git/*' '*/.DS_Store' '*/__pycache__/*'
)

echo "Archive créée : $OUTPUT"
echo "Éléments inclus : ${found[*]}"
if (( ${#missing[@]} > 0 )); then
  echo "Éléments absents (ignorés) : ${missing[*]}"
fi
if command -v unzip >/dev/null 2>&1; then
  echo "Contenu de l'archive :"
  unzip -Z -1 "$OUTPUT"
fi

