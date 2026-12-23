# DUO 0.4.0 release candidate

Unpublished. The stable npm channel still serves 0.3.5. The candidate requires Node.js 24.15.0 or newer.

## Upgrading from 0.3.5

The candidate includes the [RC.1](notes-0.4.0-rc.1.md) and [RC.2](notes-0.4.0-rc.2.md) features. Use `duoctl setup` to configure a new project. For an existing project, keep its Truth files and run `duoctl status`, `duoctl index` and `duoctl doctor`. The analyzer changed, so the previous index can be stale even for Python and C++ projects. MCP can refresh the index on a safe call. Agent removal preserves pre-existing files as in [0.3.5](notes-0.3.5.md).

## Changes since RC.2

- Switch the UI between English and Korean, preview the session file graph and read who can confirm a pending Decision before expanding it (#214, #218, #232).
- Long-running MCP sessions reuse each Tree-sitter grammar within the process (#227).
- Invalid JSON in a Windows TypeScript configuration produces a warning during indexing (#205). Unexpected CLI exceptions now report `CLI_INTERNAL_ERROR` (#220).
- The bundled cross-spawn dependency moves from 7.0.6 to 7.1.2. See [compatibility](compatibility.md) for the change classifications.

## Limits and rollback

Review refuses to give a verdict on mismatched snapshot inputs (`REVIEW_SNAPSHOT_MISMATCH`, #160). An ignored or excluded TS/JS configuration created after indexing can leave status at current (#151). Run `duoctl index` explicitly after that change. Stage B is outside this candidate.

To return to the previous global CLI, install `npm install -g @duo-director/cli@0.3.5`, check `duoctl --version` and rebuild the index. Check agent launchers separately if they pin a version.
