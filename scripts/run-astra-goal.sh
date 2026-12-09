#!/usr/bin/env bash
set -uo pipefail

REPO_DIR="/Users/mac/.gemini/antigravity/scratch/vibe-dictionary"
STOP_FILE="/tmp/vibe-astra-goal.stop"
PID_FILE="/tmp/vibe-astra-goal.pid"

cd "$REPO_DIR"
rm -f "$STOP_FILE"

LAST_ITER="$(grep -oE 'Iteration [0-9]+' "$REPO_DIR/OVERNIGHT_LOG.md" 2>/dev/null | awk '{print $2}' | sort -n | tail -n 1 || echo 0)"
ITER=$(( ${LAST_ITER:-0} + 1 ))
FAIL_STREAK=0

echo "============================================================"
echo "[Astra Goal] Started at $(date '+%Y-%m-%d %H:%M:%S') (starting at Iteration $ITER)"
echo "[Astra Goal] Repo: $REPO_DIR"
echo "[Astra Goal] Model: gpt-6.2-astra (OpenAI ChatGPT)"
echo "============================================================"

while true; do
  if [ -f "$STOP_FILE" ]; then
    echo "[Astra Goal] Stop file detected ($STOP_FILE). Exiting cleanly at $(date '+%Y-%m-%d %H:%M:%S')."
    break
  fi

  echo ""
  echo ">>> [Iteration $ITER] Started at $(date '+%Y-%m-%d %H:%M:%S') <<<"

  RECENT_COMMITS="$(git log -n 8 --oneline 2>/dev/null || true)"
  RECENT_LOG="$(tail -n 30 "$REPO_DIR/OVERNIGHT_LOG.md" 2>/dev/null || echo 'No previous iterations yet.')"
  CURRENT_STATS="$(node "$REPO_DIR/bin/vibe-dict.mjs" stats 2>/dev/null || echo 'stats unavailable')"

  TMP_OUT="$(mktemp /tmp/astra-iter-XXXXXX.log)"

  codex exec \
    --ignore-user-config \
    -c features.respect_system_proxy=true \
    -m gpt-6.2-astra \
    -s workspace-write \
    -c model_reasoning_effort="high" \
    -C "$REPO_DIR" - <<EOF 2>&1 | tee "$TMP_OUT"
You are running **Iteration $ITER** of the unattended overnight **Astra Goal** on \`vibe-dictionary\`.

Read \`GOAL_OVERNIGHT_ASTRA.md\` in full first and strictly obey all 3 Pillars, the \`AppleControlCenter\` visual benchmark, and every technical constraint.

Current Repository Snapshot:
- Stats: $CURRENT_STATS
- Recent commits:
$RECENT_COMMITS

- Recent OVERNIGHT_LOG.md:
$RECENT_LOG

YOUR MISSION FOR ITERATION $ITER:
1. Choose the highest-impact next step across the 3 Pillars (unlimited Big Tech authentic cases, product UX/performance like lazy snippet loading & export formats, or open-source ecosystem/tests/docs).
2. Implement cleanly with museum-grade authentic original-product fidelity (Light/Dark adaptive, dynamic Masonry \`w-full\` natural height, zero external image URLs).
3. Wire all new assets end-to-end into \`src/data/catalog.json\`, \`src/demos/DemoRegistry.tsx\`, \`src/App.tsx\`, and sync snippets.
4. Verify \`npx tsc --noEmit && npm run build\` and \`node bin/vibe-dict.mjs stats\` pass with 0 errors.
5. Append a concise 3-line summary for Iteration $ITER to \`OVERNIGHT_LOG.md\`. (Skip \`git commit\` — the outer runner commits atomically right after you finish!)
EOF

  EXIT_CODE=${PIPESTATUS[0]}

  if [ "$EXIT_CODE" -ne 0 ] && grep -qiE "insufficient_quota|usage_limit|quota exceeded|out of credits|429 Too Many Requests|rate_limit_exceeded|billing_hard_limit_reached" "$TMP_OUT"; then
    echo "[Astra Goal] Quota/token limit reached at Iteration $ITER ($(date '+%Y-%m-%d %H:%M:%S')). Stopping cleanly."
    rm -f "$TMP_OUT"
    break
  fi
  rm -f "$TMP_OUT"

  if [ "$EXIT_CODE" -ne 0 ]; then
    FAIL_STREAK=$((FAIL_STREAK + 1))
    echo "[Astra Goal] Iteration $ITER exited with code $EXIT_CODE (fail streak: $FAIL_STREAK/3)."
    if [ "$FAIL_STREAK" -ge 3 ]; then
      echo "[Astra Goal] 3 consecutive failures. Exiting to keep repo safe."
      break
    fi
    sleep 15
  else
    FAIL_STREAK=0
    if [ -n "$(git status --porcelain)" ]; then
      if npx tsc --noEmit && npm run build; then
        git add -A
        git commit -m "Astra Goal Iteration $ITER: autonomous product & authentic case upgrade"
        echo "[Astra Goal] Iteration $ITER built & committed atomically on main at $(date '+%Y-%m-%d %H:%M:%S')."
      else
        echo "[Astra Goal] Iteration $ITER build failed; leaving changes uncommitted for next iteration to fix."
      fi
    else
      echo "[Astra Goal] Iteration $ITER finished with no file changes."
    fi
    sleep 5
  fi

  ITER=$((ITER + 1))
done

rm -f "$PID_FILE"
echo "[Astra Goal] Finished at $(date '+%Y-%m-%d %H:%M:%S')."
