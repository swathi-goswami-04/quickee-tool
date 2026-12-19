#!/usr/bin/env bash
# Run once from the project root (the folder with package.json). Creates a sensible commit history
# using YOUR git identity. Check it first:  git config user.name && git config user.email
set -e
[ -f package.json ] || { echo "Run this from the quickeee project folder."; exit 1; }
[ -d .git ] || git init -q -b main
echo make-git-history.sh >> .git/info/exclude
c() { msg="$1"; shift; git add -- "$@"; git commit -q -m "$msg"; echo "✓ $msg"; }

c "chore: scaffold Vite + React app"            package.json vite.config.js index.html .gitignore src/main.jsx
c "feat: add mock products, coupons and banks"  src/data
c "feat: add pricing, payment and format utils" src/utils
c "feat: add bag store with persistence"        src/store
c "style: add design tokens and base styles"    src/styles.css
c "feat: product listing with sort, filter, search and variant sheet" src/components/ProductList.jsx src/components/VariantSheet.jsx src/components/Art.jsx src/components/Header.jsx src/components/Toast.jsx
c "feat: bag screen with price breakdown and undo remove" src/components/Bag.jsx
c "feat: coupons screen with validation and best offer"   src/components/Coupons.jsx
c "feat: checkout with UPI, card, net banking and COD"    src/components/Checkout.jsx
c "feat: success screen and app wiring"          src/components/Success.jsx src/App.jsx
c "docs: add README and thought process"         README.md docs
[ -f package-lock.json ] && c "chore: add lockfile" package-lock.json
git status --short | grep -q . && { git add -A; git commit -q -m "chore: add remaining files"; }
git log --oneline
rm -- "$0"
