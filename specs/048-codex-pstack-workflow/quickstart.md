# Quickstart: 遷移驗收

## Prerequisites

- 本 repo checkout，Spec Kit 可用。
- pstack 原始來源只在 Phase 1 完成後經維護者授權才讀取和盤點。
- Codex desktop/CLI 工作環境可讀取 project skills、agents 及可用 MCP/tools。

## Validation scenarios

1. **Inert import**: 確認上游版本/授權資訊固定，來源位於 Codex 不會自動載入的位置；在沒有授權前，工作入口不會路由到 pstack。
2. **Source parity**: 逐項檢查 inventory 中每個項目有 port 或明確處置；每個差異具有必要性證據和行為影響。
3. **Instruction language parity**: 確認 AI-facing pstack/Codex instructions 保留上游語言，沒有僅為符合繁體中文偏好而翻譯；必要的語言差異已記錄於 `port-differences.md` 並說明語意影響。維護者閱讀的盤點、差異與驗證紀錄使用繁體中文。
4. **Codex routing**: 對代表性 investigation、feature、bug fix、plan、review 和 long-running task prompts 驗證觸發到對應 skill/agent。
5. **Tool adapters**: 驗證代表性的 worktree、subagent、UI/CLI、review/PR 和 transcript/automation flows；不支援的 capability 必須可見並標成待決策。
6. **Durable workflow evidence**: T017、T023 執行的每個情境都更新 `workflow-validation.md`，記錄驗證階段、情境、前置條件、預期路由、實際結果、證據位置和未解問題；不得把未執行項目寫成通過。
7. **Cutover**: 檢查 Codex discoverable skills/agents、有效專案文件模型、相對連結，以及 Spec Kit 有效入口與依賴已清除。

8. **Post-Implementation Spec Kit retirement**: `$speckit-implement` 完成後，確認 T024 的 Phase 4 Codex Review 已通過且 findings 已修正或經維護者決定；取得明確授權才準備退役 diff。維護者再以同一 Codex Review 命令審查退役 diff，將結果記錄於 `codex-review.md` 並處置 findings，才移除 Spec Kit skills/scripts/templates/integrations。移除後重開 Codex 工作階段，確認不再發現 Spec Kit skills；搜尋 `AGENTS.md`、README、current 文件與有效工作流程中的 Spec Kit 執行入口，確認只有遷移 archive 保留歷史提及；執行 `git diff --check` 並以獨立 Conventional Commit 提交。使用者明確驗收後，另依 feature lifecycle 封存並提交。

## Commands

```powershell
git diff --check -- . ':(exclude)vendor/pstack-upstream/**'
git diff --cached --check -- . ':(exclude)vendor/pstack-upstream/**'
codex review --uncommitted "Review only the current migration-stage diff. Compare it with specs/048-codex-pstack-workflow/spec.md, plan.md, and tasks.md. For Phase 2, also verify source parity against the pinned upstream files and upstream-inventory.md. Find actionable omissions, semantic drift, unnecessary changes, unsupported Codex capability claims, broken metadata/links, and authorization-boundary violations. Do not modify files. Return findings by severity with file references; if none, say no findings."
```

The pinned upstream snapshot under `vendor/pstack-upstream/` is immutable reference input. Do not rewrite it to satisfy formatting checks; verify it using `upstream-source.md` and its indexed snapshot hash. The path-scoped diff checks above apply to migration-authored files only.

Run Codex Review from the repository root before committing Phase 2A–2E, Phase 3, Phase 4 activation, and Spec Kit retirement. Confirm `git status --short` contains only the current phase; `--uncommitted` includes staged, unstaged and untracked changes. The maintainer runs the command and decides the gate. Resolve findings or record an explicit maintainer disposition in `codex-review.md` before creating the phase commit. Do not run this command in Phase 1 because the review could load the quarantined pstack source before authorization.

代表性工作流程以 Codex 對話/skills 實際執行，不以 Portal runtime test 替代。Codex Review 是實作 diff review，需搭配 `workflow-validation.md` 的情境執行結果；此遷移不改 Portal runtime，因此不要求執行 Portal build/test，除非實際 diff 涉及產品程式。
