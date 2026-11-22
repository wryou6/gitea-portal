# pstack 上游完整盤點

來源為 `vendor/pstack-upstream/` 固定快照，共 85 個檔案。此盤點記錄各來源檔案的角色、明示的檔案／工具依賴、預期行為或產出，以及後續移植時可採用的驗收方式；不代表已決定移植方式或差異處置。

## 驗收代碼

- **M**：核對來源 metadata、格式、路徑或固定內容；其指向路徑必須存在。
- **R**：核對引用的檔案、skill 名稱或連結能解析，並確認消費端有讀取該內容。
- **W**：以來源描述的觸發條件逐步比對流程與輸出契約；不能只以文件存在判定通過。
- **P**：核對上游來源和移植稿的功能、參數、輸入／輸出及安全性行為；執行適用的代表案例。
- **T**：檢查範本欄位或腳本介面，並以正常及邊界輸入確認輸出／錯誤行為。
- **D**：核對文件／授權文字與固定上游來源，不作流程行為驗收。

「工具依賴」列出來源明示的外部平台、工具或能力；同一列的「內部依賴」列出可辨識的上游檔案引用。無明示依賴記為「無明示」。後續若因 Codex 能力差異而改動，須在 `port-differences.md` 逐項說明依據、必要性及行為影響。

## 根目錄與 plugin metadata

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 1 | `.cursor-plugin/plugin.json` | Cursor plugin manifest | `skills/`、`agents/` 路徑 | Cursor plugin loader | 宣告 pstack 名稱、版本、授權及 skill/agent 匯入路徑 | M：JSON 可解析、欄位及路徑符合來源；移植時驗證 Codex discovery metadata |
| 2 | `.gitignore` | Git 忽略規則 | 無明示 | Git | 忽略 `node_modules`、macOS Finder 檔及 log | M：逐條核對來源；不得無依據擴大忽略範圍 |
| 3 | `LICENSE` | 授權文件 | README 授權說明 | 無 | 授予 MIT 授權並標記著作權人／年份 | D：與 manifest、README 的授權標記一致，保留來源文字與著作權 |
| 4 | `README.md` | 專案入口、安裝與功能索引 | `skills/poteto-mode/SKILL.md`、skills、agent | Cursor plugin 安裝、Cursor `/loop`、Task subagent、`cursor-team-kit` 的 `control-ui`、`control-cli`、`deslop`，Cursor built-in `babysit`、`create-skill`、MCP | 說明 pstack 的目的、安裝、用法、技能／原則、agent、外部依賴及規劃立場 | R/W：所有本地索引路徑有效；各安裝／路由／平台敘述與對應來源一致；平台差異登錄 |

## Agent 與工作流程 skills

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 5 | `agents/poteto-agent.md` | Agent 定義 | `skills/poteto-mode/SKILL.md`、其 inline principles index、`principle-*` skills | Cursor Task `subagent_type: poteto-agent` | 子代理完整讀取主 router 並套用該工作風格；避免以一般 agent 取代 | M/R/W：metadata、讀取前置條件、路由和恢復既有 agent 的行為均可驗證 |
| 6 | `skills/architect/SKILL.md` | 設計流程 skill | `references/runner-prompt.md`、`references/rationale-template.md`、arena | Task/subagents、`arena`、`how` | Ground → Sketch → 可選 Agree → Implement → 不合適時 Scrap；先由呼叫端用法推導型別與模組形狀，交付設計 rationale | R/W：階段、輸出和停止條件完整；樣例可按模板完成，必要時對照 arena |
| 7 | `skills/architect/references/rationale-template.md` | 設計產物範本 | `../SKILL.md` Phase A、`../../arena/SKILL.md` | Markdown 編輯 | 以 Problem、Usage、Shape、Synthesis、Tradeoffs、Alternatives、Risks、Next step 組成可審閱 rationale | R/T：錨點連結有效；產物欄位涵蓋 skill 與 arena 要求 |
| 8 | `skills/architect/references/runner-prompt.md` | 設計候選 prompt | `rationale-template.md`、architect skill | arena 候選 runner / subagent | 指定候選先讀 architect，再依範本輸出 type sketch、signatures、module map、rationale | R/W：模板引用可解析；候選輸出能供 arena 比較 |
| 9 | `skills/arena/SKILL.md` | 平行候選與整合 skill | architect grounding artifacts、候選輸出檔 | Cursor Task/subagents、多模型 judge、平行工作 | Frame → Fan out → Cross-judge → 選 base → graft → verify，產出基底選擇和整合結果 | W/P：依序驗證候選完成後才 judge；候選、評分、graft、驗證均有可檢查產物 |
| 10 | `skills/automate-me/SKILL.md` | 個人工作風格萃取 skill | `unslop`、`create-skill` 指引、workspace transcripts | Cursor built-in `AskQuestion`、`create-skill`、多 subagents、`agent-transcripts/` | 從限定 workspace 的近期對話抽取習慣、向使用者補問、產生／更新個人 `-mode` skill 並迭代 | R/W：路徑範圍、安全邊界、詢問及輸出可驗證；外部 Cursor 能力逐項映射 |
| 11 | `skills/figure-it-out/SKILL.md` | 大型任務工作流設計 skill | `show-me-your-work` | Hypothesis loop、Codex agents/subagents 能力待適配 | 為沒有合適窄流程的遷移／多階段工作設計可稽核 playbook，執行並回報 | R/W：從框定、設計、執行、決策記錄到驗收都有產物與退出條件 |
| 12 | `skills/how/SKILL.md` | 說明／架構評論 skill | 四份 `references/*prompt.md`／rubric | Task/subagents、可用程式檢索工具 | 簡單問題直接解釋；複雜問題分角度探索後合成；評論先說明現狀再評估 | R/W：複雜度分流、各角色輸入輸出及評論 rubric 均可驗證 |
| 13 | `skills/how/references/critic-prompt.md` | 架構評論 prompt | `critique-rubric.md` | how critic subagent | 令評論者基於已整理的架構說明找出結構性問題並依格式回報 findings | R：placeholder、rubric 引用與輸出 schema 可解析 |
| 14 | `skills/how/references/critique-rubric.md` | 架構評論 rubric | 無明示 | how critic | 評估抽象、資料模型、邊界、演進、複雜度／價值、一致性 | P：每項維度可依架構說明產生有證據的判斷 |
| 15 | `skills/how/references/explainer-prompt.md` | 解釋合成 prompt | explorer findings | how synthesizer subagent | 將多角度探索合成 overview、概念、流程、檔案位置、陷阱和問題 | R/T：輸入 placeholder 與輸出各節完整 |
| 16 | `skills/how/references/explorer-prompt.md` | 探索者 prompt | 無明示 | how explorer subagent、程式碼搜尋／讀取 | 從指定角度回報元件、流程、已讀檔案、邊界、非直觀資訊及問題 | R/T：角色範圍與結構化輸出可用 |
| 17 | `skills/interrogate/SKILL.md` | 對抗式程式碼審查 skill | 四份 `references/*` | Cursor Task `generalPurpose` subagents、多模型及其 model slugs | 形成互相獨立審查，合併為 Act On／Consider／Noted／Dismissed 和 agreement map | W/P：reviewer 各自按 rubric 提交可定位 finding；lead judgment 對 finding 作有據取捨 |
| 18 | `skills/interrogate/references/code-quality-review.md` | 程式碼品質檢查 prompt | 無明示 | interrogate reviewer | 檢視 correctness、可讀性等品質面向並限定可採納 finding | P：finding 有位置、問題、實際影響；依核准 bar 分級 |
| 19 | `skills/interrogate/references/lead-judgment.md` | 審查結果裁決指南 | reviewer findings | lead agent | 分辨有效缺陷與 nitpick、假設、個人偏好，校準 verdict | P：對 findings 逐項給出可追溯 disposition 及理由 |
| 20 | `skills/interrogate/references/reviewer-prompt.md` | reviewer prompt | `rubric.md`、`code-quality-review.md` | 多模型 reviewer subagent | 讓 reviewer 依意圖、範圍、rubric 和品質 lens 產生格式化 finding | R/T：模板可填入上下文且 findings 有固定格式 |
| 21 | `skills/interrogate/references/rubric.md` | 通用程式碼審查 rubric | 無明示 | interrogate reviewer | 從正確性、根因、結構、驗證、複雜度及安全評估變更 | P：逐維度核對變更及驗證證據 |

## Poteto mode router 與 playbooks

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 22 | `skills/poteto-mode/SKILL.md` | 主 router、原則索引 | 20 個 `principle-*` skills、16 個 playbooks、`show-me-your-work`、`unslop`、`tdd` 等 | Cursor `/loop`、Task/subagents、`cursor-team-kit` 的 `deslop`／`control-ui`／`control-cli`、`babysit`、MCP、`AskQuestion` | 將請求路由至適合 playbook；多步工作先列 todo；遵守自主性、委派、寫作、review、commit 與回覆規則 | R/W：每個明示路由都有目標；原則索引和 playbook 清單完整；代表任務能按條件路由 |
| 23 | `skills/poteto-mode/references/plan.md` | 多階段規劃參考流程 | `../SKILL.md`、principles、各 phase artifacts | Cursor Task/subagents、檔案系統、驗證工具 | Triage、重讀原則、範圍、探索、寫 overview/phase files、逐階段驗證與 handoff | R/W：各階段產物及驗證要求可對照；所有相對引用有效 |
| 24 | `skills/poteto-mode/playbooks/authoring-a-skill.md` | Skill 撰寫 playbook | 主 router、skill metadata／連結規則 | Cursor `create-skill`、skill 驗證工具、PR 流程 | 建立或修改 skill，驗證 frontmatter／連結／案例，保持輸出精簡 | W：範例 skill 通過結構、連結、觸發與代表案例檢查 |
| 25 | `skills/poteto-mode/playbooks/autonomous-run.md` | 長時間自主執行 playbook | principles、show-me-your-work | Cursor `/loop`、heartbeat/watcher、`babysit`、`show-me-your-work` | 設定退出條件，按小步迭代並驗證；無進展或成功時停下並提供 checkpoint | W：退出 predicate、進度記錄、停機條件與結果可重現 |
| 26 | `skills/poteto-mode/playbooks/bug-fix.md` | 缺陷修復 playbook | `how`、`architect`、principles、opening-a-pr | subagent、匹配問題 surface 的 control skill | 同 surface 重現、提出假設、定位根因、修復並在同 surface 驗證；提交前保留失敗重現證據 | W/P：先有失敗案例或重現，再證明修復讓它通過 |
| 27 | `skills/poteto-mode/playbooks/eval.md` | Agent／skill 評估 playbook | transcripts、候選與 judge 指引 | 平行 subagents、多模型 judge、prompt sanitization | 盲測候選行為、避免環境／prompt 洩漏，稽核完整 transcript | P：評估資料、盲化條件、評分及 transcript audit 可檢查 |
| 28 | `skills/poteto-mode/playbooks/feature.md` | 新功能 playbook | `how`、`architect`、`arena`、`interrogate`、opening-a-pr、principles | Cursor subagents、control skills、PR tooling | 理解需求與架構、適時委派、實際 surface 驗證、分段提交，處理爭議設計並開 PR | W/P：路由、checkpoint、實際驗證和交付證據符合流程 |
| 29 | `skills/poteto-mode/playbooks/investigation.md` | 唯讀調查 playbook | `how`、`why` | repo 搜尋；按 `why` 使用可用 MCP | 提供有引用證據的答案，不改碼、不開 PR | W：答案中的主張可回溯到來源；工作樹無非預期修改 |
| 30 | `skills/poteto-mode/playbooks/multi-phase-plan.md` | 多階段規劃路由 | `../references/plan.md` | 主 router 的計畫流程、subagents | 將多階段／多 PR 工作轉交完整 plan recipe | R/W：相對連結有效，呼叫能產生 recipe 要求的分階段產物 |
| 31 | `skills/poteto-mode/playbooks/opening-a-pr.md` | PR 交付 playbook | `deslop`、`babysit` | Cursor worktree、PR 平台、`cursor-team-kit` `/deslop` | 從 main 建 worktree、整理小型有序 commits、提交前清理、開 PR 並追蹤 | W/P：分支／commit／PR 狀態和後續處理可直接驗證 |
| 32 | `skills/poteto-mode/playbooks/pause-safely.md` | 安全暫停與交接 playbook | resumable checkpoint、principles | Git、workspace 記錄 | 停在安全點，避免不可逆操作；保留 WIP 與可接續狀態 | W：checkpoint 能指出已完成、未完成、證據及下一步 |
| 33 | `skills/poteto-mode/playbooks/perf-issue.md` | 效能問題 playbook | `how`、`architect`、sequence-verifiable-units、opening-a-pr | control skill、profile/trace 工具、subagent、PR | 取得同 surface baseline，從 trace 制定修復，取得 post-fix 數值並比較 | P：artifact、數字、差值及 surface 相符；inconclusive 不算通過 |
| 34 | `skills/poteto-mode/playbooks/prototype.md` | 丟棄式原型 playbook | exhaust-the-design-space、Feature／architect | scratch dir、最小 render/runtime 工具、matching control skill | 圍繞明確決策製作可切換方案，在對應 surface 觀察後提出建議；原型不當產品程式 | P：原型隔離；比較結果有實際截圖／輸出／量測和明確決策 |
| 35 | `skills/poteto-mode/playbooks/refactoring.md` | 行為不變重構 playbook | `how`、`architect`、多項 principles、opening-a-pr | characterization/equivalence harness、subagent、Git | 固定行為契約後小步改結構，逐步證明等價並交付有序 commits | P：變更前後對同一行為 pin／等價檢查；沒有未拆出的新行為 |
| 36 | `skills/poteto-mode/playbooks/runtime-forensics.md` | 線上執行期診斷 playbook | `how`、guard-the-context-window、Bug fix／Perf handoff | matching control skill、CDP/profile/heap工具、subagent | 從 live signal 證明機制，定位來源並交付有引用診斷；本流程唯讀不修正 | P：保留 artifact、注入／觀察證據、來源位置與明確限制 |
| 37 | `skills/poteto-mode/playbooks/session-pickup.md` | 對話／工作接續 playbook | prior transcript、工作分支、對應 playbook | workspace `agent-transcripts/`、cloud-agent URL 或 branch | 重建已完成與待辦狀態，避免重做，交由適當 playbook 接管 | P：checkpoint 對照實際 branch/diff/todo，驗證繼承主張且不重跑已完成工作 |
| 38 | `skills/poteto-mode/playbooks/trace-forensics.md` | 已捕捉 trace 診斷 playbook | `how`、guard-the-context-window、Bug fix／Perf handoff | trace/heap parser、sqlite、符號資訊、subagent | 將既有 artifact 轉成可查詢資料、歸因到來源，回報診斷而不修復 | P：格式辨識、查詢結果、source mapping 和 paired capture 限制可驗證 |
| 39 | `skills/poteto-mode/playbooks/visual-parity.md` | 視覺等價遷移 playbook | `separate-before-serializing-shared-state`、opening-a-pr | baseline screenshot harness、matching control skill、image diff、worktrees | 固定不可修改的 baseline，逐元件遷移並以 image diff 判定等價 | P：baseline 未被改動；每元件 diff 證據與未完成項目明確 |

## 原則 skills

以下 20 項由主 router 的原則索引觸發；各自的 description 是主要適用條件，正文提供操作原則。除表中列出的交叉引用外，未見明示的上游檔案依賴。

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 40 | `skills/principle-boundary-discipline/SKILL.md` | 原則 skill | 無明示 | 無明示 | 將驗證與錯誤處理放在 CLI/config/network/API 等邊界，內部保持純邏輯 | W：邊界案例符合原則，內部不重複驗證 |
| 41 | `skills/principle-build-the-lever/SKILL.md` | 原則 skill | `principle-encode-lessons-in-structure`、`principle-laziness-protocol`、`principle-prove-it-works` | script/codemod/generator 或委派 skill | 非平凡工作建最小可重跑工具或證明工具，降低手工漂移 | W/P：工具可實際重跑並驗證目的；可追溯所依賴的原則 |
| 42 | `skills/principle-encode-lessons-in-structure/SKILL.md` | 原則 skill | 無明示 | lint、metadata、runtime check 或 script | 將反覆出現的指令／修正編碼成可執行結構性護欄 | W：護欄能捕捉對應回歸，並有適當觸發條件 |
| 43 | `skills/principle-exhaust-the-design-space/SKILL.md` | 原則 skill | 無明示 | prototype/rendering 工具 | 新穎 UI／架構決策先做多個競品原型再比較 | P：至少比較多個能回答同一決策的方案與證據 |
| 44 | `skills/principle-experience-first/SKILL.md` | 原則 skill | 無明示 | 無明示 | 產品／UX／範圍取捨以使用者體驗決定，偏好較少但完整的功能 | W：決策明確說明體驗影響，而非只按實作方便性 |
| 45 | `skills/principle-fix-root-causes/SKILL.md` | 原則 skill | 無明示 | 重現／診斷工具按情境使用 | 除錯先重現並逐層追因，避免只用防禦性檢查掩蓋錯誤 | P：修正有重現、根因證據與相符驗證 |
| 46 | `skills/principle-foundational-thinking/SKILL.md` | 原則 skill | 無明示 | 無明示 | 寫邏輯前先決定核心型別、資料結構、併發共享狀態及施工順序 | W：設計產物先說明這些基礎選擇與約束 |
| 47 | `skills/principle-guard-the-context-window/SKILL.md` | 原則 skill | 無明示 | subagents、摘要／大型資料處理工具 | 大型輸出交由窄範圍工作者處理，主線只保留摘要和結論 | W：主線沒有重複載入原始大資料，摘要保留證據定位 |
| 48 | `skills/principle-laziness-protocol/SKILL.md` | 原則 skill | 無明示 | 無明示 | 以刪除和最小變更解決需求，避免無必要抽象／層級 | W：diff 每項變更都能對應問題或必要驗證 |
| 49 | `skills/principle-make-operations-idempotent/SKILL.md` | 原則 skill | 無明示 | 可重跑命令／workflow | 令命令、生命週期步驟和迴圈可在中斷、重啟、重試後收斂 | P：重複及部分完成後重跑能得到同一目標狀態 |
| 50 | `skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md` | 原則 skill | 無明示 | 程式碼搜尋與 API caller 檢查 | 同一波遷移所有 caller 並移除舊 API，不留相容層 | P：搜尋證明 caller 已遷移且 legacy API/reference 已刪除 |
| 51 | `skills/principle-minimize-reader-load/SKILL.md` | 原則 skill | `principle-guard-the-context-window` | 無明示 | 減少讀者理解所需層數、隱藏狀態與 mutable scope | W：變更前後可指出讀取路徑或隱藏狀態的具體減少 |
| 52 | `skills/principle-never-block-on-the-human/SKILL.md` | 原則 skill | 無明示 | 無明示 | 可逆工作先推進並呈現結果；把確認留給不可逆或真正需要偏好的決策 | W：按操作可逆性檢查是否有不必要的等待或跳過批准 |
| 53 | `skills/principle-outcome-oriented-execution/SKILL.md` | 原則 skill | 無明示 | 多階段工作與 Git | 重寫／遷移依明確階段收斂至目標，不維護短命相容狀態 | W：各階段邊界、目標與中間狀態移除策略一致 |
| 54 | `skills/principle-prove-it-works/SKILL.md` | 原則 skill | 無明示 | 實際產品／artifact 執行、檢查腳本 | 完工前對真實產物驗證而非自我回報、代理指標或只看編譯 | P：驗證直接操作需求涉及的 artifact 並保留可重跑證據 |
| 55 | `skills/principle-redesign-from-first-principles/SKILL.md` | 原則 skill | 無明示 | architect／設計產物按情境使用 | 把新要求當成初始條件重整既有設計，而非附加補丁 | W：新設計說明如何從整合後的基礎假設推導 |
| 56 | `skills/principle-separate-before-serializing-shared-state/SKILL.md` | 原則 skill | 無明示 | worktree、獨立分支／資源等按情境使用 | 併發工作可能寫同一狀態時先消除共享，必要時才序列化 | W/P：檔案、branch、key 等共享寫入風險已有結構性隔離或明確序列化 |
| 57 | `skills/principle-sequence-verifiable-units/SKILL.md` | 原則 skill | 無明示 | Git commits、局部驗證工具 | 多步工作切成可驗證單位，順序安排令交付序列本身可證明進度 | P：每單位有檢查結果，後續工作以通過的狀態為基礎 |
| 58 | `skills/principle-subtract-before-you-add/SKILL.md` | 原則 skill | 無明示 | 搜尋／刪除 dead code 工具按情境使用 | 先移除 dead weight、冗餘驗證和 stub，再建立新設計 | W：新增內容前有依據的清理，或證明沒有可先移除項 |
| 59 | `skills/principle-type-system-discipline/SKILL.md` | 原則 skill | `principle-boundary-discipline`、TypeScript patterns 可供 TS 案例參考 | 語言型別檢查器／schema tooling 按情境使用 | 建立可區分型別與邊界解析，拒絕錯誤型別聲明並處理 exhaustive variants | P：型別設計可阻止非法狀態；外部資料在邊界驗證 |

## Reflect、設定、decision log 與 TDD

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 60 | `skills/reflect/SKILL.md` | Transcript 反思 skill | 四份 reviewer/synthesizer references、已用 skills | active transcript、三個 parallel reviewer subagents、MCP（限查證） | 審核本次實際使用的 skills/tools，彙整建議並讓使用者逐項核准後才套用 | W/P：輸入 transcript 範圍正確；建議限於實際使用項目且未核准前不修改 |
| 61 | `skills/reflect/references/divergent-reviewer.md` | 反思 reviewer prompt | active transcript、skills 路徑 | 唯讀 subagent、MCP（只查 transcript 提及的上下文） | 從不同觀點找出流程偏離、改進點並給出可路由的建議 | R/T：只讀與抗 prompt-injection 約束有效，finding 符合 schema |
| 62 | `skills/reflect/references/judgment-reviewer.md` | 反思 reviewer prompt | active transcript、skills 路徑 | 唯讀 subagent、MCP 限定查詢 | 評估判斷品質並提出能落到既有 skill 的建議 | R/T：只評估實際用到的 skills/tools，輸出有證據和路由 |
| 63 | `skills/reflect/references/synthesizer.md` | 反思合成 prompt | 三份 reviewer outputs、active transcript | 唯讀／合成 subagent、MCP 限定查證、使用者核准 | 分列 Accepted、Rejected、Backlog；不直接修改檔案 | R/T：提案可追到 reviewer finding；未獲核准不套用 |
| 64 | `skills/reflect/references/tooling-reviewer.md` | 反思 reviewer prompt | active transcript、實際使用的 tools/skills | 唯讀 subagent、MCP | 找出可自行查取卻要求使用者提供的上下文，建議補足技能工具流程 | R/T：finding 限於實際 session 且遵守 transcript/MCP 範圍 |
| 65 | `skills/setup-pstack/SKILL.md` | 模型設定 skill | 寫出的 `pstack-models.mdc` schema | Cursor Task 可用 model slug、`AskQuestion`、`~/.cursor/rules/` | 偵測可用模型、設定 per-role 選擇並寫成 always-applied rule | W/P：角色值符合可用模型；rule 格式／路徑正確且刪除覆寫可回退預設 |
| 66 | `skills/show-me-your-work/SKILL.md` | 決策 trail skill | `references/decision-log-template.tsv`、`scripts/log.sh` | Bash、TSV/spreadsheet reader、transcript audit、reviewer | 對長期／無人值守工作保留 append-only TSV 決策證據，預設本地、必要時提交 | R/W：欄位、位置、追加方式及 transcript audit 對得上；不虛構決策 |
| 67 | `skills/show-me-your-work/references/decision-log-template.tsv` | TSV 範本 | 被 show-me-your-work skill 使用 | TSV/spreadsheet reader | 宣告決策紀錄欄位表頭 | T：欄位順序與 skill／script contract 一致，能解析為單列標頭 |
| 68 | `skills/show-me-your-work/scripts/log.sh` | TSV append script | 被 show-me-your-work skill 使用、決策 log TSV schema | POSIX shell、awk/sed 或標準 shell 工具 | 驗證參數、清除 tab/newline、對公式前綴加單引號，再 append 一列 | T/P：正常列、缺參數、tab/newline 及 `= + - @` 開頭資料輸出安全且欄位數固定 |
| 69 | `skills/tdd/SKILL.md` | 選擇性 TDD skill | Bug fix flow、regression test | 專案測試 runner | 僅明確要求 TDD／失敗測試／regression test，或 bug 有便宜明確測試目標時採 failing-test-first | W/P：符合觸發條件才啟用；展示先紅後綠及不適用時的停止規則 |

## TypeScript、文字清理與 Why 證據調查

| # | 上游檔案 | 類型 | 內部依賴 | 工具依賴 | 預期行為／產出 | 驗收 |
|---:|---|---|---|---|---|---|
| 70 | `skills/typescript-best-practices/SKILL.md` | 語言專屬 skill | `references/patterns.md`、兩個原則 skills | TypeScript compiler、專案 schema/codegen | 編輯 TS/TSX 時遵守 TS 型別策略並指向 pattern 詳例 | R/W：觸發描述與參考連結有效；規則與詳例一致 |
| 71 | `skills/typescript-best-practices/references/patterns.md` | TypeScript 實例參考 | skill、`principle-type-system-discipline`、`principle-boundary-discipline` | TypeScript compiler | 以 branded types、unions、unknown/narrowing、exhaustiveness、schemas、object args 示範型別規則 | R/P：案例可編譯或明確標出示意部分；與 skill 原則一致 |
| 72 | `skills/unslop/SKILL.md` | 文案校訂 skill | 無明示 | 可編輯文字的 agent | 移除 AI 文風，保留原意並使文字具體、自然；涵蓋內容、語言、格式、語氣和 filler 規則 | W/P：對代表文本前後比較，不改變事實／語意且可定位修改依據 |
| 73 | `skills/why/SKILL.md` | 歷史動機／證據調查 skill | `epistemics.md`、investigator/synthesizer prompts、source-playbook 及 sources | git/`gh`、每類可用 MCP（issue、docs、chat、observability、error tracking、analytics）、parallel subagents | 建立 code anchor，按證據類別查資料，由合成者標示直接證據、推論、矛盾與未知並附引用 | R/W：證據類別覆蓋和缺失清楚；引用可回查；不把程式行為冒充設計動機 |
| 74 | `skills/why/references/epistemics.md` | 證據校準指南 | why synthesizer prompt | 無明示 | 依 Direct／Supported／Inferred／Speculative／Unknown 分層表述，說明證據缺口與矛盾 | R/W：合成結果逐主張校準信心、提供引用或明示未知 |
| 75 | `skills/why/references/investigator-prompt.md` | 調查者 prompt | `source-playbook.md`、指定 `sources/*.md` | 對應證據來源 MCP／repo 工具 | 分配一個證據類別並回報查詢、直接／間接證據、矛盾、缺口和線索 | R/T：category playbook 正確附加，輸出欄位及唯讀界線明確 |
| 76 | `skills/why/references/source-playbook.md` | 證據來源索引 | 八份 `sources/*.md` | 各類 MCP／git/`gh` | 為 source control、ticket、docs、chat、infra、errors、analytics、incident 選擇相應查詢指南 | R：八個連結有效，類別與實際 playbook 一致 |
| 77 | `skills/why/references/sources/code-archaeology.md` | Git／repo 證據 playbook | why investigator | Git、`gh`、repo 文件／測試 | 以 blame、history、pickaxe、PR、ADR、TODO、tests 尋找變更脈絡 | P：查詢能定位目標程式的歷史證據並指出常見誤讀限制 |
| 78 | `skills/why/references/sources/databricks.md` | Analytics warehouse 證據 playbook | why investigator | Databricks SQL MCP、`execute_sql_read_only`、`poll_sql_result` | 查詢事件、實驗、使用量、billing、table history 等資料來支持產品／資料層面的動機 | P：只讀查詢、依 statement id polling；不可查 notebook 時回報缺口 |
| 79 | `skills/why/references/sources/datadog.md` | 基礎設施 telemetry playbook | why investigator | Datadog MCP | 以 metrics/logs/traces/deploy windows 評估效能與基礎設施動機 | P：查詢窗口對應變更時間，證據類型及缺口明確 |
| 80 | `skills/why/references/sources/incident-postmortem.md` | 事故上下文補充 playbook | why investigator、其他 source playbook | incident/postmortem docs 與對應 MCP | 對防禦性程式補查事故、時間線和既有修復，以定位動機 | P：只在適用情境附加；事故線索可回溯，無結果如實回報 |
| 81 | `skills/why/references/sources/linear.md` | Ticket 證據 playbook | why investigator | Linear MCP（或同類 issue tracker） | 查 ticket 內容、狀態與時間關係以找需求／動機證據 | P：引用 ticket id／直接文字及其與程式變更的關係 |
| 82 | `skills/why/references/sources/notion.md` | 長文檔證據 playbook | why investigator | Notion MCP（或文件系統替代來源） | 查設計文件、決策和時間線 | P：頁面及查詢詞可追溯；無法搜尋的來源列為 gap |
| 83 | `skills/why/references/sources/sentry.md` | 錯誤／例外證據 playbook | why investigator | Sentry MCP（或同類 error tracker） | 查 issue、event、stack、release 與程式防禦邏輯的關聯 | P：例外和版本時間證據可回查；未授權或無連線時報告缺口 |
| 84 | `skills/why/references/sources/slack.md` | 即時聊天證據 playbook | why investigator | Slack MCP（或同類聊天 MCP）、可能的 MCP auth | 查決策討論與部署／事故時序，不越過授權範圍 | P：先查工具 schema／認證；失敗就停並標示未搜尋，不推測內容 |
| 85 | `skills/why/references/synthesizer-prompt.md` | 證據合成 prompt | investigator findings、`epistemics.md` | synthesizer subagent、MCP citation spot-check | 產生問題／程式說明、直接發現、合理推論、競爭假說、未知、來源覆蓋及信心摘要 | R/T：模板欄位完整；引用 spot-check、明示未搜尋來源及信心校準符合 epistemics |

## 盤點結論與移植驗收邊界

- 85 個來源項目全部列入一次；各項驗收方式在上表以 M/R/W/P/T/D 指定，並應依該檔案的使用情境套用。
- 來源不是單一 skill 集合：包括主 router、agent、16 個 playbooks、20 個 principles、獨立技能、prompt/rubric、平台安裝 metadata、TSV 範本和 shell 實作。移植時要追蹤 consumer→reference 關係，不能只驗證 frontmatter。
- 明顯的平台依賴包括 Cursor plugin/skills/Task/`AskQuestion`/`/loop`/always-applied `.mdc` rule、`cursor-team-kit`、PR/worktree 流程、workspace transcript 位置，以及多個具體 MCP。Codex-native 替代是否等價，留待 Phase 2B–2D 依行為逐項證明，不在本盤點預先宣告可替代。
- `why` 的 source-specific playbooks 依外部 MCP 能力而定；缺少某一類工具時，上游要求明示資料缺口。未有等價連線／證據途徑不可記為功能已完整移植。
- `show-me-your-work` 的 shell script 有實際 TSV 注入防護語意；若移植或改寫，需針對欄位分隔、換行及公式前綴做行為驗證。
- 每項移植的差異、未決依賴和使用者決策，須在 `port-differences.md` 對應到本表編號與來源路徑。完成移植後按 Phase 2E 將 85 項逐項標記為移植、經審查不移植，或未決。
