# Implementation Plan: Codex-native pstack 開發流程

**Branch**: `048-codex-pstack-workflow` | **Date**: 2026-11-21 | **Spec**: [spec.md](spec.md)

## Summary

以四階段遷移將專案開發流程轉成 Codex-native pstack：先保存停用的固定上游來源；經維護者授權後完整移植並嚴格審查原版做法的每項差異；再依完整盤點結果確認專案文件模型；最後啟用新流程。遷移依 specify/clarify/plan/tasks/analyze/implement/converge 流程執行，並由維護者在各階段審查點執行 Codex Review。Phase 4 的 Converge 僅涵蓋實作與啟用，在 Spec Kit 退役前完成；授權後的 Spec Kit 退役及使用者驗收後的封存是獨立 closeout。Phase 4 實作與審查完成後建立保留 Spec Kit 的啟用 commit；經明確授權後以獨立 commit 退役 Spec Kit。Phase 4 啟用與 Spec Kit 退役分成兩筆 commit。Phase 1、Phase 2 的五個子階段、Phase 3、Phase 4 啟用及 Spec Kit 退役共九筆階段 commit；Phase 2 不另加彙總 commit。使用者驗收後的 feature 封存另依 lifecycle 提交。

## Technical Context

**Language/Version**: AI-facing workflow instructions 保留 pstack 上游語言；維護者閱讀的遷移文件使用繁體中文；格式為 Markdown、JSON、Codex skill/agent metadata；無產品程式語言變更

**Primary Dependencies**: Codex skills、project-scoped agents、目前 Spec Kit scripts/skills（遷移期間）

**Storage**: Git-tracked workflow/source/document artifacts；遷移中的暫存 audit artifacts

**Testing**: Markdown/link/frontmatter/path checks；來源對照與差異審查；代表性 Codex workflow evaluations；`git diff --check`

**Target Platform**: Codex 專案工作區，Windows PowerShell repo 環境

**Project Type**: 內部工程工作流程與文件遷移

**Performance Goals**: N/A

**Constraints**: pstack 原始來源在明確授權前保持停用；Codex 移植稿也須保持停用至文件模型確認和 cutover；AI-facing instructions 保留上游語言，不因繁體中文文件偏好而翻譯；維護者閱讀的遷移紀錄使用繁體中文；每階段/子階段獨立 commit；不推送；保留未確認移除的有效產品文件；遵守專案憲章中資料權限、secret 和 Git 規則。

**Scale/Scope**: 一個 repo、四個階段、第二階段五個子階段；上游項目數量於授權後完整盤點確定。

## Constitution Check

- **Source of truth / credentials / authorization**: 通過。只處理開發流程；不得讀取、複製或提交 `.env`、OAuth secret 或其他 credentials。
- **Repo-wide contract changes**: 通過。無 Portal runtime/API contract 變更；產品現行契約的去留由階段三提出並經維護者確認。
- **Spec Kit lifecycle**: 本 feature 使用 specify/clarify/plan/tasks/analyze/implement/converge 完成 Phase 4 實作與啟用範圍；Converge 完成後由維護者執行 Codex Review。若發現需修改規格、tasks 或實作的問題，回到 clarify/plan/tasks/analyze/implement/converge 完成修正後再次審查。授權後的 Spec Kit 退役和驗收後封存是 Converge 範圍外的 gated closeout；啟用 commit 保留 Spec Kit，退役須經明確授權並另建 commit，退役後不再執行 Converge。最後 cutover 依使用者明確目標調整憲章中的 Development Process 條文，保留其餘產品與安全原則，並依憲章治理規則更新版本與修訂說明。
- **Git**: 每個遷移階段/子階段一筆 Conventional Commit；commit 前核對 staged diff 並對遷移新增／改寫檔案執行 `git diff --cached --check`。固定版本的未改寫上游 snapshot 以來源 SHA 與 snapshot hash 驗證，不為消除上游既有 whitespace 變更原文；不推送、不 force-push、不使用 `git reset --hard` 或 `git checkout --`。
- **Parallelism**: 移植子工作可依不重疊檔案分割；實際委派依 Codex capability 和當時授權執行，共享檔案修改序列化。Review 分離是品質要求，不得藉委派弱化主代理人整合責任。

## Project Structure

### Documentation (this feature)

```text
specs/048-codex-pstack-workflow/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── workflow-validation.md
├── codex-review.md
├── tasks.md
└── checklists/requirements.md
```

### Source / migration artifacts

```text
vendor/pstack-upstream/             固定版本、非自動載入的原始來源
specs/048-codex-pstack-workflow/    來源清單、差異對照和遷移驗收
.agents/skills/                     最終啟用的 Codex-native workflow skills
.codex/agents/                      Codex project-scoped agent definitions
.agents/skills/speckit-*/           遷移期間保留；最後 cutover 移除執行入口
AGENTS.md / README.md               專案工作方式、入口與文件政策
.specify/memory/constitution.md     保留並更新專案治理，不再規定 Spec Kit gate
specs/current/                      暫時保留；依第三階段文件模型決議處理
specs/archive/                      暫時保留；依第三階段文件模型決議處理
```

**Structure Decision**: 原始與改寫後的 pstack 內容須在 cutover 前隔離於 Codex 自動載入路徑。最終路徑可依 Codex discovery review 調整，但不得提前啟用或改變對照語意。特定上游檔案清單在使用者授權前不預設。

## Implementation Phases

### Phase 1 — Inert upstream snapshot

- 使用者授權前只固定並保存來源版本和授權資訊，不以來源敘述指導工作。
- 確認來源不位於 Codex skill/agent discovery path，feature task tracking 持續留在 Spec Kit。
- 執行來源完整性與 diff 檢查，建立一筆 Conventional Commit，回報後等待明確授權。

### Phase 2 — Codex port, still inactive

各子階段前檢查前置產物與授權；每批完成差異對照、由維護者執行 Codex Review、專項驗證後，各建一筆 commit。review 命令、範圍、結果和問題處置記錄於 `codex-review.md`。所有改寫須有原版依據、必要性論證、Codex 證據及行為影響。Phase 1 不以 Codex Review 掃描上游原文。

1. **2A Inventory**: 固定來源檔案清單和 item-level mapping schema；逐項列出類型、引用、工具依賴、預期輸出與驗收方法。
2. **2B Principles and router**: 移植原則、主模式入口及 playbook routing；Codex-specific metadata/instructions only where required; 保留上游語言，不作繁中翻譯；document each divergence.
3. **2C Workflows and skills**: 依 dependency graph 移植 playbooks、leaf skills、references、assets/scripts；完整保留功能和上游語言，不適用項目須給依據和使用者決策。
4. **2D Codex adapters**: 建立 Codex agents/model configuration、worktree、UI/CLI、PR/review、transcript/automation 的替代流程；只做必要的 Codex 適配並保留 workflow 語言，凡無等價能力者不得默默弱化。
5. **2E Integration review**: 靜態檢查 metadata/path/link、完整 source-to-port reconciliation、cross-skill consistency 與語言差異；跑代表性 skill routing and execution scenarios，清除 blocker/重大未決差異後提交。

每個子階段的成果維持停用；2E 完成後交維護者審閱並等待下一階段授權。

### Phase 3 — Project artifact model

- 依已完成的來源盤點與移植結果整理本 repo 的持續性產物、適用情境、儲存位置、審核/驗收與保留方式。
- 初始保留 `specs/current/`、`specs/archive/` 及有效產品治理內容；如建議調整，先提交 evidence-backed alternatives 和 migration impact，待維護者確認。
- 更新專案文件政策與 constitution 中的開發流程條文；確認版本治理、相對連結和遷移產物後建立一筆 commit。

### Phase 4 — Pstack cutover, review, and Spec Kit retirement

- 先依第三階段核准的模型啟用 Codex skills/agents，更新 `AGENTS.md`、README、migration docs 和 workflow entrypoints；保留 Spec Kit skills/scripts/templates 以供 Implement 使用。
- 保留/搬遷核准的有效契約與歷史記錄；檢查新入口、技能/eval/文件連結及代表性工作流程，將情境、預期路由、實際結果與未解問題記錄於 `workflow-validation.md`。
- 透過 `$speckit-implement` 完成全部核准的遷移實作 tasks 後，在 Spec Kit 仍可用時執行 `$speckit-converge`；Converge 僅涵蓋實作與啟用範圍，不包含授權後的 Spec Kit 退役及使用者驗收後的封存。若追加實作 tasks，依 clarify/plan/tasks/analyze/implement/converge 完成直到沒有未完成的實作要求。
- Converge 完成後停下，請維護者執行 Codex Review 審查 Phase 4 實作與啟用 diff，並將審查範圍、結果及發現處置記錄於 `codex-review.md`。若 review 發現需要修改規格、tasks 或實作的問題，回到 clarify/plan/tasks/analyze/implement/converge 流程完成修正，之後再次由維護者審查；其餘 findings 經維護者決定並記錄後，建立保留 Spec Kit 的 Phase 4 啟用 commit。
- 維護者明確授權退役後，準備 Spec Kit 退役 diff；再由維護者執行 Codex Review、記錄結果並處置 findings，才以獨立 Conventional Commit 移除 Spec Kit tooling、skills、scripts、templates、workflow registry/reference。依 `quickstart.md` 執行最終 stale-reference、技能路徑與 `git diff --check`。
- 使用者明確驗收後依現行 feature lifecycle 將遷移 feature 封存；封存為 Spec Kit 退役後的獨立 lifecycle commit，留存這次遷移的 Spec Kit artifacts 作為歷史紀錄。
- Spec Kit 退役與使用者驗收後的 feature 封存都在 Phase 4 Converge 完成後處理；Spec Kit 移除後不再有 Converge 可用。

## Complexity Tracking

無憲章原則豁免。調整 Spec Kit 開發流程條文是本 feature 的明確目標；其他治理原則不得順帶移除。
