#!/usr/bin/env bash
# Keep one GitHub issue in step with the weekly report.
# Usage: report_issue.sh REPORT_FILE   (an empty file means nothing needs a look)
set -euo pipefail

title="Weekly check: projects that need a look"
report=$(cat "$1")

last=$(gh issue list --state all --search "in:title \"$title\"" --limit 1 --json number,state,body --jq '.[0] // {}')
number=$(jq -r '.number // empty' <<<"$last")
state=$(jq -r '.state // empty' <<<"$last")

if [ -z "$report" ]; then
  if [ "$state" = OPEN ]; then
    gh issue close "$number" --comment "No project needs a look any more."
  fi
elif [ "$report" = "$(jq -r '.body // empty' <<<"$last")" ]; then
  echo "Issue $number already says this."  # open, or closed by someone who has decided
elif [ "$state" = OPEN ]; then
  gh issue edit "$number" --body-file "$1"
else
  gh issue create --title "$title" --body-file "$1"
fi
