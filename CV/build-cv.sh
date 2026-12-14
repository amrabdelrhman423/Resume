#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --print-to-pdf="PDF/Amr-AbdeLrhmanCV.pdf" \
  "file://$PWD/CV/cv.html"

echo "Built PDF/Amr-AbdeLrhmanCV.pdf"
