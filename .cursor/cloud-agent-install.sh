#!/usr/bin/env bash
# Idempotent Cloud Agent install for the jgf-dev environment.
# Runs from the inkstory checkout after the environment.json guard cds here.
# Toolchains go on the default PATH because login shells skip ~/.bashrc.
set -euo pipefail

install_bun() {
  if command -v bun >/dev/null 2>&1 && [[ "$(bun --version)" == "1.4.4" ]]; then
    return 0
  fi
  curl -fsSL https://bun.sh/install | bash -s "bun-v1.4.4"
}

install_uv() {
  if command -v uv >/dev/null 2>&1; then
    return 0
  fi
  curl -LsSf https://astral.sh/uv/install.sh | sh
}

install_bun
sudo ln -sfn "${HOME}/.bun/bin/bun" /usr/local/bin/bun
if [[ -x "${HOME}/.bun/bin/bunx" ]]; then
  sudo ln -sfn "${HOME}/.bun/bin/bunx" /usr/local/bin/bunx
fi

install_uv
if [[ -x "${HOME}/.local/bin/uv" ]]; then
  sudo ln -sfn "${HOME}/.local/bin/uv" /usr/local/bin/uv
fi
if [[ -x "${HOME}/.local/bin/uvx" ]]; then
  sudo ln -sfn "${HOME}/.local/bin/uvx" /usr/local/bin/uvx
fi

export PATH="/usr/local/bin:${PATH}"

if [[ -f /agent/repos/inkstory/bun.lock ]]; then
  (cd /agent/repos/inkstory && bun install --frozen-lockfile)
fi

if [[ -f /agent/repos/agent-boxes/uv.lock ]]; then
  (cd /agent/repos/agent-boxes && uv sync --frozen)
fi

if [[ -f /agent/repos/agent-boxes/docker-sbx/bun.lock ]]; then
  (cd /agent/repos/agent-boxes/docker-sbx && bun install --frozen-lockfile)
fi
