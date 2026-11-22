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
7. **Cutover**: 檢查 Codex discoverable skills/agents、有效專案文件模型及相對連結；Spec Kit 在 Phase 4 實作、維護者審查及啟用 commit 期間必須仍可用。Spec Kit 有效入口與依賴的移除狀態於授權退役 closeout 後驗證。

8. **Post-Implementation Converge, Review and Spec Kit retirement**: `$speckit-implement` 完成實作 tasks 後，在 Spec Kit 仍可用時執行 `$speckit-converge`。Converge 只評估實作與啟用範圍；若追加實作 tasks，依 clarify → plan → tasks → analyze → implement → converge 完成至沒有實作缺口。授權後的 Spec Kit 退役與使用者驗收後的封存是後續 closeout，不納入此 Converge 驗收範圍。Converge 完成後停下來請維護者執行 Phase 4 Codex Review，並將結果與發現處置記錄於 `codex-review.md`。若 findings 要求修改規格、tasks 或實作，完成修正後再次執行 Converge 並請維護者審查。審查完成後建立保留 Spec Kit 的啟用 commit。取得明確退役授權後，維護者審查退役變更並以獨立 Conventional Commit 移除 Spec Kit 執行依賴；退役後不再執行 Converge。使用者明確驗收後，另依 feature lifecycle 封存並提交。

## Commands

```powershell
git diff --check -- . ':(exclude)vendor/pstack-upstream/**'
git diff --cached --check -- . ':(exclude)vendor/pstack-upstream/**'
codex review --uncommitted
```

各階段到達審查點時停止修改並請維護者執行 Codex Review。Phase 2A–2E review 時，將下列提示一併提供給 Codex Review：

> 請依本階段 spec/tasks、`upstream-inventory.md` 與對應上游原文審查此 diff，確認來源項目完整覆蓋、移植行為沒有未說明的語意差異、Codex 能力宣稱有證據，且未跨越授權範圍；只回報具體可處理的 findings。

審查範圍、結果及發現處置記錄於 `codex-review.md`，審查完成後再提交階段 commit。Phase 1 不執行審查，以免載入尚未授權的 pstack 原文。

The pinned upstream snapshot under `vendor/pstack-upstream/` is immutable reference input. Do not rewrite it to satisfy formatting checks; verify it using `upstream-source.md` and its indexed snapshot hash. The path-scoped diff checks above apply to migration-authored files only.

代表性工作流程以 Codex 對話/skills 實際執行，不以 Portal runtime test 替代。Codex Review 是實作 diff review，需搭配 `workflow-validation.md` 的情境執行結果；此遷移不改 Portal runtime，因此不要求執行 Portal build/test，除非實際 diff 涉及產品程式。
