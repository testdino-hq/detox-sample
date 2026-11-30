#!/usr/bin/env bash
# Builds the reporter from the checked-out branch into ./testdino-detox.tgz, without its source maps:
# they hold the reporter's private source, and this repository's runs are public.
set -euo pipefail
cd .reporter/packages/detox
npm ci --ignore-scripts
npm run build
find dist -name '*.map' -delete
npm pack --silent
mv testdino-detox-*.tgz "$GITHUB_WORKSPACE/testdino-detox.tgz"
echo "Reporter built from $(git -C "$GITHUB_WORKSPACE/.reporter" rev-parse --short HEAD)" >> "$GITHUB_STEP_SUMMARY"
rm -rf "$GITHUB_WORKSPACE/.reporter"
