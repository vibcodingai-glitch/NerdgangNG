#!/bin/bash
# Script to add Navigation component import to all pages

PAGES=(
  "/Users/abdulrahmanisah/Documents/Test/app/about/page.tsx"
  "/Users/abdulrahmanisah/Documents/Test/app/bookclub/page.tsx"
  "/Users/abdulrahmanisah/Documents/Test/app/browse-episodes/page.tsx"
  "/Users/abdulrahmanisah/Documents/Test/app/contact/page.tsx"
  "/Users/abdulrahmanisah/Documents/Test/app/support/page.tsx"
)

for PAGE in "${PAGES[@]}"; do
  echo "Processing: $PAGE"
  # Check if Navigation import already exists
  if ! grep -q "import Navigation from '@/components/Navigation';" "$PAGE"; then
    echo "  → Adding Navigation import..."
  else
    echo "  → Navigation import already exists, skipping..."
  fi
done

echo "✅ Done!"
