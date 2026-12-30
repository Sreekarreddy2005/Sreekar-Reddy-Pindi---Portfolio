#!/bin/sh
# Preview the built site on this computer: double-click, or run: sh preview.command
cd "$(dirname "$0")" || exit 1
# Unpack the delivered build, unless you have rebuilt out/ yourself since it was made.
if [ ! -f out/index.html ] || [ site-build.tar.gz -nt out/index.html ]; then tar -xzf site-build.tar.gz || exit 1; fi
(sleep 1 && open "http://localhost:4173") >/dev/null 2>&1 &
if command -v node >/dev/null 2>&1; then
  exec node scripts/serve.mjs
fi
exec python3 -m http.server 4173 --bind 127.0.0.1 --directory out
