#!/bin/zsh
# Builds chingu-brand-book.pdf from print.html with headless Google Chrome.
# Usage: zsh build-pdf.sh   (from anywhere)
set -e
cd "${0:A:h}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP=$(mktemp -d)
"$CHROME" --headless=new --disable-gpu --no-first-run --user-data-dir="$TMP" \
  --allow-file-access-from-files --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf="$PWD/chingu-brand-book.pdf" "file://$PWD/print.html" 2>/dev/null
rm -rf "$TMP"
echo "wrote chingu-brand-book.pdf"
