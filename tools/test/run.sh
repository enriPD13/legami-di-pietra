#!/bin/sh
# Costruisce la versione di test e lancia i test automatici (serve: pip install playwright && playwright install chromium)
cd "$(dirname "$0")/../.." && python3 tools/build.py --test >/dev/null && for t in tools/test/*.py; do echo "== $t"; timeout 180 python3 "$t" 2>&1 | tail -3; done
