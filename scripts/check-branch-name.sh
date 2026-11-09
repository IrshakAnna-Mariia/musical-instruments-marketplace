#!/bin/sh
# Validates the current (or given) git branch name.
# Allowed: main | stage | develop | feat/<task> | fix/<task> | style/<task>
# <task> = task number or short name: lowercase letters, digits, ".", "_" or "-"
#   e.g. feat/123, fix/login-redirect, style/MIM-42-header (uppercase ticket keys allowed)

branch="${1:-$(git symbolic-ref --short -q HEAD)}"

# Detached HEAD (rebase, bisect, ...) — nothing to check
[ -z "$branch" ] && exit 0

pattern='^(main|stage|develop|(feat|fix|style)/[A-Za-z0-9][A-Za-z0-9._-]*)$'

if ! printf '%s' "$branch" | grep -Eq "$pattern"; then
  echo "✖ Invalid branch name: \"$branch\""
  echo ""
  echo "  Allowed: main, stage, develop, feat/<task>, fix/<task>, style/<task>"
  echo "  Examples: feat/123, fix/cart-total, style/MIM-42-header"
  echo ""
  echo "  Rename with: git branch -m <new-name>"
  exit 1
fi
