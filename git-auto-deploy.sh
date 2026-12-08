#!/usr/bin/env bash
# Plesk deploy for barbarabacelle.es: run by the Git extension after every pull
# ("additional deployment actions": bash git-auto-deploy.sh).
#
# It no longer installs or builds anything. After this script the Plesk Node.js
# extension ("Installing, building and restarting the Node.js application")
# installs the dependencies with its own pnpm (12.x), runs the build
# (vite build + prerender + esbuild of the server into dist/) and restarts the app.
# Installing here too ran a second pnpm version (the one in "packageManager") on
# the same node_modules: it refused to rebuild a node_modules made by pnpm 12
# without a TTY (ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY) and the step failed.
#
# The Plesk action can be removed; then this file can be deleted as well.
set -euo pipefail

cd "$(dirname "$0")"

echo "Deploying $(git rev-parse --short HEAD 2>/dev/null || echo 'files'): install, build and restart are done by the Plesk Node.js extension."
