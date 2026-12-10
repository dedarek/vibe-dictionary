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

count_authentic() {
  node -e '
    const fs = require("node:fs");
    const cat = JSON.parse(fs.readFileSync("src/data/catalog.json", "utf8"));
    console.log(cat.effects.filter(e => e.category === "big-tech-authentic").length);
  ' 2>/dev/null || echo 0
}

scoreboard_info() {
  node -e '
    const fs = require("node:fs");
    const cat = JSON.parse(fs.readFileSync("src/data/catalog.json", "utf8"));
    const auth = cat.effects.filter(e => e.category === "big-tech-authentic");
    const targets = ["apple","google","openai","aws","tencent","linear","figma","notion","stripe","microsoft","alibaba","github","anthropic","bytedance","airbnb","shopify"];
    const counts = {};
    for (const t of targets) counts[t] = 0;
    for (const e of auth) for (const b of e.brands || []) counts[b] = (counts[b] || 0) + 1;
    const maxId = Math.max(...cat.effects.map(e => e.id));
    const sorted = Object.entries(counts).sort((a, b) => a[1] - b[1]);
    const nextBrand = sorted[0];
    console.log("Total authentic cases: " + auth.length + " | Max ID: " + maxId);
    console.log("Scoreboard (target >= 50 each): " + sorted.map(([b, c]) => `${b}:${c}/50`).join(" | "));
    console.log("RECOMMENDED NEXT TARGET BRAND: " + nextBrand[0] + " (currently " + nextBrand[1] + "/50)");
  ' 2>/dev/null || echo "Scoreboard unavailable"
}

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

  BEFORE_AUTH="$(count_authentic)"
  SCOREBOARD="$(scoreboard_info)"
  RECENT_LOG="$(tail -n 12 "$REPO_DIR/OVERNIGHT_LOG.md" 2>/dev/null || echo 'No previous iterations yet.')"

  echo "$SCOREBOARD"

  TMP_OUT="$(mktemp /tmp/astra-iter-XXXXXX.log)"

  codex exec \
    --ignore-user-config \
    -c features.respect_system_proxy=true \
    -m gpt-6.2-astra \
    -s workspace-write \
    -c model_reasoning_effort="high" \
    -C "$REPO_DIR" - <<EOF 2>&1 | tee "$TMP_OUT"
You are running **Iteration $ITER** of the Astra Goal on \`vibe-dictionary\`.

Read \`GOAL_OVERNIGHT_ASTRA.md\` in full first.
CRITICAL: CLI/MCP/audit/export/docs are DONE. DO NOT touch CLI/MCP/audit/docs.
Your ONLY job this iteration is to add **10–15 brand-new, authentic, interactive, AppleControlCenter-grade Big Tech original cases** (\`category: 'big-tech-authentic'\`).

LIVE SCOREBOARD:
$SCOREBOARD

Recent OVERNIGHT_LOG.md:
$RECENT_LOG

EXECUTION STEPS FOR ITERATION $ITER:
1. Pick the lowest-count brand from the scoreboard above (or start one of the 4 new brands if ready) and design **10–15 real, iconic, interactive UI cases** from its official product & design system.
2. Put the new React components in a clean lazy-loaded module under \`src/demos/authentic/\` (e.g. \`AppleBatch2.tsx\`, \`GoogleBatch2.tsx\`, \`Anthropic.tsx\`, etc.), using authentic brand tokens, Light/Dark adaptive styles, zero external image URLs, and natural \`w-full\` height.
3. Register all new cases in:
   - \`src/data/bigTechAuthenticPack.ts\` (unique monotonic IDs > Max ID, unique \`case-<brand>-*\` slugs)
   - \`src/demos/BigTechAuthenticRegistry.tsx\` (lazy \`demoPack\`)
   - \`src/data/catalog.json\` (sync cleanly)
   - \`src/App.tsx\` (\`BRAND_SECTIONS\` if adding a new brand)
4. Run \`node scripts/generate-snippets.mjs\` and then verify \`npx tsc --noEmit && npm run build && npm run verify && node bin/vibe-dict.mjs stats\` all pass with 0 errors.
5. Append a concise 3-line summary for Iteration $ITER to \`OVERNIGHT_LOG.md\`. (Skip \`git commit\` — the outer runner commits atomically right after you finish!)
EOF

  EXIT_CODE=${PIPESTATUS[0]}

  if [ "$EXIT_CODE" -ne 0 ] && grep -qiE "You’ve hit your usage limit|insufficient_quota|usage_limit|quota exceeded|out of credits|429 Too Many Requests|rate_limit_exceeded|billing_hard_limit_reached" "$TMP_OUT"; then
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
    AFTER_AUTH="$(count_authentic)"
    DELTA=$((AFTER_AUTH - BEFORE_AUTH))
    if [ -n "$(git status --porcelain)" ]; then
      if npx tsc --noEmit && npm run build && npm run verify; then
        git add -A
        git commit -m "Astra Goal Iteration $ITER: +$DELTA authentic cases (total $AFTER_AUTH)"
        echo "[Astra Goal] Iteration $ITER committed (+$DELTA authentic cases, total $AFTER_AUTH) at $(date '+%Y-%m-%d %H:%M:%S')."
      else
        echo "[Astra Goal] Iteration $ITER verification failed; leaving changes uncommitted for next iteration to fix."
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
