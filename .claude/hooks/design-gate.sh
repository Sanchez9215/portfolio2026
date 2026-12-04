#!/bin/bash
# Blocks edits to visual files until the design rules were read this session.
# One script, three events: PostToolUse marks them read, SessionStart clears the mark, PreToolUse checks it.
input=$(cat)
get() { jq -r "$1 // empty" <<<"$input"; }
session=$(get .session_id)
[ -n "$session" ] || exit 0
mark="${TMPDIR:-/tmp}/design-rules-${session//[^A-Za-z0-9_-]/}"
file=$(get .tool_input.file_path)

case "$(get .hook_event_name)" in
  SessionStart) rm -f "$mark" ;;
  PostToolUse)
    if [[ "$file" == */.claude/skills/design/SKILL.md || "$(get .tool_input.skill)" == design ]]; then touch "$mark"; fi ;;
  PreToolUse)
    [[ "$file" == "${CLAUDE_PROJECT_DIR:-$PWD}"/* ]] || exit 0
    [[ "$file" == *.tsx || "$file" == *.css || "$file" == */tokens.json ]] || exit 0
    [ -e "$mark" ] && exit 0
    jq -n '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:"Read .claude/skills/design/SKILL.md first, then retry this edit."}}' ;;
esac
exit 0
