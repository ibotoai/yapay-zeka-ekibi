#!/bin/sh
BEN="$(cd "$(dirname "$0")" && pwd)"
cd "$BEN/../../.." || exit 1
N=node
if ! node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)" >/dev/null 2>&1; then
  N="$PWD/.motor/node/bin/node"
  if [ ! -x "$N" ]; then
    echo "Node.js indiriliyor..."
    [ "$(uname -s)" = Darwin ] && S=darwin || S=linux
    case "$(uname -m)" in arm64|aarch64) M=arm64;; *) M=x64;; esac
    mkdir -p .motor/node
    curl -fsSL --retry 3 -o .motor/node.tgz "https://nodejs.org/dist/v26.15.1/node-v26.15.1-$S-$M.tar.gz" &&
      tar -xzf .motor/node.tgz -C .motor/node --strip-components 1 && rm .motor/node.tgz
  fi
  [ -x "$N" ] || { echo "HATA: Node.js indirilemedi, internet bağlantısına bak."; exit 1; }
fi
exec "$N" "$BEN/motor.mjs" "$@"
