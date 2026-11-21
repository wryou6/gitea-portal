# Data Model: Codex-native pstack 開發流程

本 feature 不新增 Portal runtime data。以下是遷移追蹤文件中的記錄模型。

## Upstream Item

- `source_path`: 固定上游中的相對路徑。
- `kind`: skill、principle、playbook、agent、configuration、reference、script、asset 或 dependency。
- `references`: 其他上游項目的路徑/名稱。
- `expected_behavior`: 原始項目要求的行為或交付物。
- `disposition`: ported、adapted、replaced、not-applicable、deferred。
- `port_path`: Codex port 對應位置，若有。

## Port Difference

- `upstream_item`: 對應的 Upstream Item。
- `original_behavior`: 上游原始做法。
- `codex_behavior`: Codex 版本做法。
- `difference`: 具體差異。
- `necessity_evidence`: 為何差異必要及所依據的 Codex/專案證據。
- `behavior_impact`: 使用者或維護者會觀察到的差異。
- `review_status`: pending、accepted、rework 或 user-decision-required。

## Migration Phase

- `phase_id`: 四階段/2A-2E 子階段識別。
- `prerequisites`: 授權與前置階段。
- `deliverables`: 本階段完成時可檢查的文件/skills/config。
- `acceptance`: review、integrity、workflow checks。
- `commit`: 單一 Conventional Commit reference。
- `approval`: awaiting、approved 或 changes-requested。
