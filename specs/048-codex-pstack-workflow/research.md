# Research: Codex-native pstack 開發流程

## Decisions

### D1. Keep migration artifacts inactive until cutover

- **Decision**: 原始 pstack source 和 Codex port 在各階段審查完成前都不放入 active skill discovery path。
- **Rationale**: 保持使用者指定的逐階段授權界線，避免工作流程在 review 前影響日常代理行為。
- **Alternatives considered**: 匯入即放進 `.agents/skills/`；拒絕，會提前啟用內容。

### D2. Codex-native capability mapping

- **Decision**: 可用 Agent Skills 提供可重複流程、project-scoped agents 提供角色、Codex worktrees/goal/review 與 repo 工具承接原版依賴；不可等價的部分須留作明確差異，不假造能力。
- **Rationale**: Codex 提供 skills、custom agents、worktrees、goal mode 和 review 入口；不同平台的 model/tool surface 仍須逐項確認。
- **Evidence**: [Codex agent skills](https://developers.openai.com/plugins/concepts/skills), [Codex custom agents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [Codex commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli), [Codex goals](https://learn.chatgpt.com/docs/use-cases/follow-goals), [Codex plugin packaging](https://developers.openai.com/plugins/build/plugins).
- **Alternatives considered**: 原樣保留 Cursor metadata/commands；拒絕，無法證明 Codex 會正確 discovery 或執行。

### D3. Use Spec Kit as temporary migration tracking

- **Decision**: 本次遷移的 spec/plan/tasks 維持到 cutover 完成，最後把其交付紀錄封存。
- **Rationale**: 使用者希望透過持久任務清單跨 context compaction 保持方向，且原流程工具在被退役前仍可追蹤工作。
- **Alternatives considered**: 只用當前 Codex plan；拒絕，缺少使用者要求的持久 feature tasks。

### D4. Defer final product-document policy until source audit

- **Decision**: 目前暫時保留 `specs/current/` 和 `specs/archive/`；Phase 3 基於完整 pstack source-to-port map 提案並等待使用者確認。
- **Rationale**: 尚未完整盤點上游產物期待，先宣稱 pstack 沒有規範會過早決定。
- **Alternatives considered**: 現在固定保留或刪除 specs；都會先於證據作決定。

## Open items intentionally deferred

- pstack 完整 source inventory、每個 workflow/document output 和 dependencies：只能在 Phase 1 commit 後取得明確授權時盤點。
- 最終 specs/current、archive、constitution 和 plan/decision artifact model：由 Phase 3 根據完成的盤點資料和使用者確認決定。
- Codex 上每個外部工具的 exact adapter：由 Phase 2D 根據當時可用的 Codex MCP/tools/custom agents 驗證。
