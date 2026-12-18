#!/usr/bin/env bash
# Boot the InkStory dev server. agent-boxes is a library; its dependencies
# are installed by cloud-agent-install.sh and it has no long-running process.
set -euo pipefail

export PATH="/usr/local/bin:${PATH}"

cd /agent/repos/inkstory

if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:3000/; then
  echo "InkStory dev server already listening on port 3000"
  exit 0
fi

exec bun run dev -- --host 0.0.0.0
