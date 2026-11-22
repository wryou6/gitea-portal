# Feature Specification: Codex-native pstack 開發流程

**Feature Branch**: `048-codex-pstack-workflow`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User request: 將 pstack 移植為 Codex-native 工作流程，完整採用並取代 Spec Kit；先將來源保持停用，逐階段審查、提交與授權。

## User Scenarios & Testing _(mandatory)_

### User Story 1 - 分階段安全導入 pstack (Priority: P1)

專案維護者先取得可辨識版本的 pstack 上游來源，但在明確授權移植前，Codex 不會載入或依照來源中的工作指示行動。

**Why this priority**: 來源隔離與授權邊界是開始移植的前提，避免原版流程在審查前影響工作方式。

**Independent Test**: 檢查匯入檔案位於停用位置、固定上游版本，且 Codex 活躍 skills/agents 清單不包含該來源；階段提交後流程停止等待授權。

**Acceptance Scenarios**:

1. **Given** pstack 尚未獲准移植，**When** 上游來源匯入專案，**Then** 來源不會被 Codex 自動載入或用來指導工作。
2. **Given** 第一階段已完成並提交，**When** 尚未收到明確授權，**Then** 移植工作不會開始。

### User Story 2 - 完整移植並審查 pstack 工作方式 (Priority: P1)

專案維護者能確認上游 pstack 的每個相關做法都已保留，或有具證據且必要的 Codex 適配，不會因方便而默默改變原意。提供給 AI 執行的 workflow instructions 可保留上游語言，不要求翻譯成繁體中文。

**Why this priority**: 目標是盡可能完整使用 pstack；未審核的語意差異會使移植結果偏離目標。

**Independent Test**: 以完整上游清單逐項核對來源行為、Codex 版本、差異理由、證據和行為影響；無未處置項目或未解決重大問題。

**Acceptance Scenarios**:

1. **Given** 上游工作方式與 Codex 或專案現行規則不同，**When** 移植者提出改動，**Then** 必須記錄差異、必要性依據與行為影響。
2. **Given** 某項差異無法證明必要且正確，**When** 完成審查，**Then** 保留原版做法或列為待維護者決策，不得默默降級替代。
3. **Given** 一個移植子階段完成，**When** Codex Review 與來源覆蓋檢查通過，**Then** 建立該子階段獨立 commit，移植稿仍保持停用。

### User Story 3 - 定義適合本專案的持續性產物 (Priority: P1)

專案維護者在完整理解移植後的 pstack 流程後，確認專案規則、產品契約、計畫、決策紀錄、驗收與歷史文件如何維護。

**Why this priority**: 不預設 pstack 對專案文件的要求；依完整盤點證據決定最終文件模型。

**Independent Test**: 檢查文件模型逐項對應已盤點的 pstack 工作方式，明確標示保留、遷移、新增或移除的產物及理由，並取得維護者確認。

**Acceptance Scenarios**:

1. **Given** 文件模型尚未經完整盤點，**When** 開始移植，**Then** 暫時保留 `specs/current/` 與 `specs/archive/`，不預判其最終去留。
2. **Given** 完整盤點提出不同的文件模型，**When** 需要調整現有契約或歷史文件，**Then** 先提出證據與影響，經維護者確認後才採用。

### User Story 4 - 切換至 Codex-native pstack，之後退役 Spec Kit (Priority: P1)

專案維護者在移植與文件模型完成審查後，啟用 Codex-native pstack 工作流程；先保留 Spec Kit 完成這個 feature 的實作與審查，之後再經授權移除其執行依賴。

**Why this priority**: 專案最終目標是以 pstack 形式開發，切換需在相容性與文件政策已確認後進行。

**Independent Test**: 以代表性調查、功能、錯誤修復、規劃、委派及交付情境確認 Codex 能使用新流程；Spec Kit 仍可用時完成 Phase 4 實作範圍 Converge，再由維護者執行 Codex Review，發現事項已處置或明確決定；啟用期間 Spec Kit 仍可用。授權退役 closeout 另行驗收 Spec Kit 入口與有效依賴已移除。

**Acceptance Scenarios**:

1. **Given** 維護者已確認移植稿和文件模型，**When** 執行切換，**Then** Codex 能從專案入口使用適當的 pstack 流程。
2. **Given** `$speckit-implement` 已完成核准的遷移實作 tasks 且 Spec Kit 仍可用，**When** 維護者在 Phase 4 Review 前執行 `$speckit-converge`，**Then** Converge 僅檢查實作與啟用範圍；補入的實作 tasks 依 clarify/plan/tasks/analyze/implement/converge 流程完成，直到沒有未完成的實作要求。Spec Kit 退役和使用者驗收後的封存屬於後續授權 closeout，不納入此 Converge 驗收範圍。Converge 完成後由維護者執行 Codex Review，處置發現後才建立保留 Spec Kit 的啟用 commit。
3. **Given** 啟用 commit 已完成且維護者授權退役，**When** 維護者審查退役變更並完成 closeout，**Then** 不再有有效 Spec Kit 執行入口，且保留或遷移的文件連結有效。Spec Kit 退役後不再執行 Converge。

## Edge Cases

- 上游來源無法固定版本、缺少授權資訊，或來源目錄有遺漏。
- pstack 某項流程依賴 Codex 沒有直接等價的能力。
- 原版行為與專案明確規則衝突，或適配會改變使用者可見的工作流程。
- review 找到重大問題、技能互相矛盾、引用失效，或代表性情境無法走通。
- 使用者尚未授權下一階段，或未確認第三階段提出的文件模型。
- 移除 Spec Kit 後仍有有效文件或流程依賴其入口。

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: 專案 MUST 固定 pstack 上游來源版本與授權資訊，並在授權移植前保持來源停用。
- **FR-002**: 每個遷移階段 MUST 在開始下一階段前完成檢查、建立獨立 Conventional Commit，並等待維護者審閱與授權。
- **FR-003**: 移植 MUST 盤點上游所有相關 skills、principles、playbooks、agents、設定、引用、工具依賴與要求產物。
- **FR-004**: 每項改寫、刪除、替換或新增 MUST 記錄原版行為、Codex 實作、差異理由、證據及行為影響。
- **FR-005**: 移植 MUST 保留原版工作意圖；無法證明必要且正確的差異 MUST 回復原版做法，無法相容或涉及政策取捨者 MUST 交由維護者決定。
- **FR-006**: 第二階段 MUST 分為上游盤點、核心原則與路由、工作流程與獨立 skills、Codex 適配、整體整合審查五個子階段；每個子階段各自 review 並提交一筆 commit。
- **FR-007**: 移植稿 MUST 在文件模型確認及切換階段前保持停用。
- **FR-008**: 專案文件模型 MUST 在完整盤點 pstack 後提出；初始盤點期間 MUST 暫時保留 `specs/current/` 與 `specs/archive/`，其後的去留 MUST 依盤點證據提出並由維護者確認。
- **FR-009**: 本 feature 以 Spec Kit 完成 specify、clarify、plan、tasks、analyze、implement、converge；Converge MUST 在 Spec Kit 仍可用時，於 Phase 4 Review 前完成，範圍限於實作與啟用，不含授權後的 Spec Kit 退役及使用者驗收後的封存。若 Converge 補入實作 tasks，MUST 完成後再次執行，直到沒有未完成的實作要求。維護者於各階段執行 Codex Review，並將範圍、發現及處置記錄於 `codex-review.md`；若 review 發現需要修改規格、tasks 或實作的問題，MUST 回到 clarify/plan/tasks/analyze/implement/converge 完成修正，再交由維護者審查。Phase 4 啟用 commit MUST 保留 Spec Kit；只有取得明確授權並完成獨立 Codex Review 後，才能以另一筆 Conventional Commit 移除其執行依賴。Spec Kit 退役後不再執行 Converge。
- **FR-010**: 切換 MUST 保留、遷移或明確處置仍有效的專案治理與產品需求文件，不得因工具退役而遺失其內容。
- **FR-011**: 各階段 commit 前，遷移新增／改寫檔案 MUST 通過 `git diff --cached --check`；固定版本的未改寫上游 snapshot MUST 以來源 SHA 與 snapshot hash 驗證，且 MUST NOT 為通過格式檢查而改寫上游內容。本次遷移 MUST NOT 推送變更。
- **FR-012**: 代表性 Codex 工作流程驗證 MUST 將情境、預期路由、實際結果與未解問題記錄於 `workflow-validation.md`，使 review 與後續工作可追溯。
- **FR-013**: 移植 pstack 的 AI-facing workflow instructions MUST 保留上游語言；MUST NOT 僅為符合繁體中文文件偏好而翻譯。維護者閱讀的遷移盤點、差異與驗證紀錄仍 MUST 使用繁體中文。
- **FR-014**: Phase 2A–2E、Phase 3、Phase 4 啟用及 Spec Kit 退役變更 MUST 由維護者以 Codex Review 審查當階段 diff，並將審查命令、審查範圍、結果與發現處置記錄於 `codex-review.md`；Phase 1 不得透過 review 載入 pstack 原文。
- **FR-015**: Spec Kit 退役 MUST 在 Phase 4 啟用 commit 之後，經維護者明確授權、Codex Review 及獨立 Conventional Commit 完成；退役前 Codex Review 必須確認有效入口與依賴的移除範圍完整。

### Key Entities

- **上游項目**: pstack 中一項可盤點的 skill、原則、playbook、agent、設定、引用或工具依賴。
- **移植差異**: 上游做法與 Codex 實作不同之處，包含理由、證據與行為影響。
- **遷移階段**: 有明確輸入、交付、驗收、commit 和授權邊界的工作單位。
- **專案文件模型**: 本 repo 對長期契約、計畫、任務、決策紀錄、驗收與歷史資料的處理規則。

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 所有上游項目皆出現在來源清單，並有明確的保留、適配、替代或待決策結果。
- **SC-002**: 每個已採用的移植差異都有理由、可查證依據與行為影響；沒有未解決的重大差異即可進入切換審查。
- **SC-003**: 遷移包含 Phase 1、Phase 2 的五個子階段、Phase 3、Phase 4 啟用及 Spec Kit 退役共九筆獨立階段 commit；Phase 2 不另加彙總 commit，且每個授權點均有維護者確認。使用者驗收後的 feature 封存依 lifecycle 另行提交。
- **SC-004**: 代表性 Codex 任務情境全部能進入預期流程，且驗證結果記錄於 `workflow-validation.md`；Phase 4 實作與啟用範圍的 Converge 完成且 Codex Review 發現均已處置或明確決定；無失效引用或未處置 Cursor 依賴；授權退役 closeout 完成後不再有有效 Spec Kit 執行入口。
- **SC-005**: 文件模型經完整盤點後由維護者確認，現行產品需求與必要歷史內容均有明確處置。
- **SC-006**: AI-facing pstack/Codex workflow instructions 沒有僅為語言本地化而產生的翻譯差異；維護者閱讀的遷移紀錄使用繁體中文。
- **SC-007**: Phase 2A–2E、Phase 3、Phase 4 啟用及 Spec Kit 退役變更都有維護者執行並記錄的 Codex Review；Phase 1 不執行 Codex Review，以免讀取 pstack 原文。

## Assumptions

- 遷移本身使用現有 Spec Kit 完成 specify、clarify、plan、tasks、analyze、implement、converge；Phase 4 Converge 與 Codex Review 在退役前完成，退役及使用者驗收後封存則依授權分開 closeout。
- 每階段或子階段的 commit 是本次遷移的交付界線；此要求不自動套用至日後所有功能工作。
- 047 OAuth Session Lifecycle 已完成，不屬於本 feature 的待辦工作。
- 使用者可在任一審查點要求修正移植差異或文件模型；未獲授權不得進入下一階段。

## Clarifications

### Session 2026-11-21

- Q: 導入時 Spec Kit 的用途？ → A: 用到 pstack 切換完成，作為持續任務追蹤工具。
- Q: 第二階段 commit 粒度？ → A: 五個移植子階段各自建立 commit。
- Q: 第二階段是否另有一筆整體 commit？ → A: 否；五個子階段 commits 取代 Phase 2 的單一 commit，階段與退役 commits 共九筆，驗收後封存另行提交。
- Q: 代表性 Codex 流程的驗證證據要保存在哪裡？ → A: 記錄於 feature 目錄的 `workflow-validation.md`，包括情境、預期路由、實際結果與未解問題。
- Q: 移植 pstack 的 AI-facing instructions 是否要翻譯成繁體中文？ → A: 不需要；保留上游語言以避免翻譯造成語意漂移。維護者閱讀的盤點、差異審查與驗證紀錄仍使用繁體中文。
- Q: 初始文件處置？ → A: 先保留 `specs/current/` 與 `specs/archive/`，完整盤點後再確認文件模型。
- Q: 047 OAuth Session Lifecycle 狀態？ → A: 已完成，不列為本 feature 工作。

### Session 2026-11-22

- Q: 本 feature 應採用哪個 Spec Kit 工作順序？ → A: `$speckit-specify`、`$speckit-clarify`、必要時重複 clarify、`$speckit-plan`、`$speckit-tasks`、`$speckit-analyze`、`$speckit-implement`、`$speckit-converge`；Converge 補入實作 tasks 時，回到 clarify/plan/tasks/analyze/implement/converge 直到實作範圍沒有缺口。若維護者 Codex Review 發現需要修改規格、tasks 或實作的問題，完成修正後再次審查。Spec Kit 退役與驗收後封存是後續 closeout，不納入 Converge 範圍。
- Q: Codex Review 與 Phase 4 兩筆 commit 如何安排？ → A: Converge 完成後由維護者執行 Codex Review，處理或明確決定 findings 後提交保留 Spec Kit 的啟用 commit；取得明確授權後再 review 並以獨立 commit 退役 Spec Kit。Converge 只能在 Spec Kit 退役前執行。
