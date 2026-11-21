# Tasks: Codex-native pstack 開發流程

**Input**: Design documents from `/specs/048-codex-pstack-workflow/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

**Tests**: No Portal code tests are requested. Workflow acceptance uses source reconciliation, skill/agent validation, representative Codex scenarios and Git diff checks.

## Phase 1: Inert upstream snapshot

**User Story**: 分階段安全導入 pstack (US1)

- [x] T001 [US1] Record the exact pstack source revision and license in `specs/048-codex-pstack-workflow/upstream-source.md` without using source instructions to guide work.
- [x] T002 [US1] Store the upstream snapshot under `vendor/pstack-upstream/` outside Codex skill/agent discovery paths and verify it remains inactive.
- [x] T003 [US1] Review snapshot file inventory without reading workflow contents, validate migration-authored files using the path-scoped checks in `quickstart.md` and verify snapshot identity by SHA, then create the Phase 1 Conventional Commit and stop for explicit user authorization before reading/adapting pstack instructions.

**Independent Test**: Source revision/license are recorded, source is outside discovery paths, and no pstack workflow is active.

## Phase 2A: Upstream inventory

**User Story**: 完整移植並審查 pstack 工作方式 (US2)

**Gate**: Start only after explicit user authorization following Phase 1.

- [ ] T004 [US2] Enumerate every upstream file and classify each item in `specs/048-codex-pstack-workflow/upstream-inventory.md`.
- [ ] T005 [US2] Map each item’s referenced files, dependencies, expected behavior/output and acceptance method in `specs/048-codex-pstack-workflow/upstream-inventory.md`.
- [ ] T006 [US2] Review `specs/048-codex-pstack-workflow/upstream-inventory.md` against the pinned snapshot; have the maintainer run the Phase 2A Codex Review using `quickstart.md`, record its scope/findings/dispositions in `specs/048-codex-pstack-workflow/codex-review.md`, resolve or explicitly disposition findings, run the path-scoped checks in `quickstart.md`, create the Phase 2A commit, and wait for authorization before 2B.

**Independent Test**: Every pinned source file appears exactly once with type, dependencies, output expectations and validation method.

## Phase 2B: Principles and routing

**User Story**: 完整移植並審查 pstack 工作方式 (US2)

**Gate**: Start only after approval of Phase 2A.

- [ ] T007 [US2] Port core principles and the main task router into inactive Codex skill directories under `specs/048-codex-pstack-workflow/codex-port/`, preserving the upstream language of AI-facing instructions.
- [ ] T008 [US2] Record source-to-port mappings and every deviation, including any necessary language change, with evidence and behavior impact in `specs/048-codex-pstack-workflow/port-differences.md`.
- [ ] T009 [US2] Validate principle/router coverage, metadata and references under `specs/048-codex-pstack-workflow/codex-port/`; have the maintainer run Codex Review using `quickstart.md`, record results in `specs/048-codex-pstack-workflow/codex-review.md`, resolve or disposition findings, run the path-scoped checks in `quickstart.md`, create the Phase 2B commit and wait for approval.

**Independent Test**: Each source principle and routing rule is retained or has an evidenced, reviewed disposition; port remains inactive.

## Phase 2C: Workflows and standalone skills

**User Story**: 完整移植並審查 pstack 工作方式 (US2)

**Gate**: Start only after approval of Phase 2B.

- [ ] T010 [US2] Port all playbooks, standalone skills and their supporting references/assets/scripts into inactive `specs/048-codex-pstack-workflow/codex-port/` paths, retaining their upstream language.
- [ ] T011 [US2] Update `specs/048-codex-pstack-workflow/port-differences.md` for every changed instruction, any necessary language adaptation or unresolved source dependency.
- [ ] T012 [US2] Validate skill-to-skill references and source coverage under `specs/048-codex-pstack-workflow/codex-port/`; have the maintainer run Codex Review using `quickstart.md`, record results in `specs/048-codex-pstack-workflow/codex-review.md`, resolve or disposition findings, run the path-scoped checks in `quickstart.md`, create the Phase 2C commit and wait for approval.

**Independent Test**: Every workflow/skill inventory item resolves to a port or an explicitly reviewed disposition; all internal references resolve.

## Phase 2D: Codex adapters

**User Story**: 完整移植並審查 pstack 工作方式 (US2)

**Gate**: Start only after approval of Phase 2C.

- [ ] T013 [US2] Implement Codex-native role, model, worktree and delegation adapters under inactive `specs/048-codex-pstack-workflow/codex-port/` paths.
- [ ] T014 [US2] Replace Cursor/team-kit UI, CLI, PR/review, transcript and automation dependencies with verified Codex/repo alternatives or user-decision items in `specs/048-codex-pstack-workflow/port-differences.md`; preserve upstream language in AI-facing instructions and document any necessary language change with its semantic impact.
- [ ] T015 [US2] Review every adapter under `specs/048-codex-pstack-workflow/codex-port/` against its source behavior; have the maintainer run Codex Review using `quickstart.md`, record results in `specs/048-codex-pstack-workflow/codex-review.md`, resolve or disposition findings, run the path-scoped checks in `quickstart.md`, create the Phase 2D commit and wait for approval.

**Independent Test**: Every platform dependency has a verified Codex replacement or an explicit, unapproved disposition; none is silently dropped.

## Phase 2E: Integration review

**User Story**: 完整移植並審查 pstack 工作方式 (US2)

**Gate**: Start only after approval of Phase 2D.

- [ ] T016 [US2] Reconcile all inventory rows against `specs/048-codex-pstack-workflow/codex-port/` and `specs/048-codex-pstack-workflow/port-differences.md`.
- [ ] T017 [US2] Validate Codex skill/agent metadata, path/link integrity, routing and representative investigation, feature, bug-fix, planning, delegation and delivery scenarios; record each scenario, expected routing, actual result and unresolved issue in `specs/048-codex-pstack-workflow/workflow-validation.md`.
- [ ] T018 [US2] Reconcile `upstream-inventory.md`, `codex-port/`, and `port-differences.md`; have the maintainer run integration Codex Review using `quickstart.md`, record results in `codex-review.md`, resolve or disposition findings, confirm no instructions were translated solely for localization, run the path-scoped checks in `quickstart.md`, create the Phase 2E commit and wait for approval before Phase 3.

**Independent Test**: No source item is unaccounted for; no critical/high review issue remains; all ported scenario checks pass; port remains inactive.

## Phase 3: Project artifact model

**User Story**: 定義適合本專案的持續性產物 (US3)

**Gate**: Start only after approval of Phase 2E.

- [ ] T019 [US3] Propose an evidence-backed artifact lifecycle and retention map in `specs/048-codex-pstack-workflow/project-artifact-model.md`, initially preserving `specs/current/` and `specs/archive/`.
- [ ] T020 [US3] Present changes to project governance/current/archive documents for user confirmation before applying any removal or relocation.
- [ ] T021 [US3] Apply the confirmed artifact model in `project-artifact-model.md` and the approved project governance/current/archive files while preserving unrelated constitution principles; have the maintainer run Codex Review using `quickstart.md`, record results in `codex-review.md`, resolve or disposition findings, validate links, run the path-scoped checks in `quickstart.md`, create the Phase 3 commit, and wait for approval.

**Independent Test**: Each ongoing project artifact has a purpose, trigger, location and retention rule; the model is approved by the user.

## Phase 4: Pstack cutover, Codex Review, and Spec Kit retirement

**User Story**: 切換至 Codex-native pstack 並退役 Spec Kit (US4)

**Gate**: Start only after approval of Phase 3.

- [ ] T022 [US4] Activate the reviewed Codex skills and agents from `specs/048-codex-pstack-workflow/codex-port/` at the confirmed project discovery paths, update `AGENTS.md` and `README.md`, and keep Spec Kit available for Implement.
- [ ] T023 [US4] While Spec Kit remains installed, run representative Codex workflow checks and verify approved product/history documents and links; record scenarios, expected routing, actual results and unresolved issues in `specs/048-codex-pstack-workflow/workflow-validation.md`.
- [ ] T024 [US4] Have the maintainer run the Phase 4 Codex Review on the current diff using `quickstart.md`; record its scope/findings/dispositions in `specs/048-codex-pstack-workflow/codex-review.md`, resolve or disposition findings, run the path-scoped checks in `quickstart.md`, create the activation Conventional Commit while keeping Spec Kit available, and wait for authorization before Spec Kit retirement.

**Post-Implementation Closeout**: Do not run `$speckit-converge`. After `$speckit-implement` completes, confirm the Phase 4 Codex Review record from T024 is clean; if findings require code/spec changes, return to clarify/plan/tasks/analyze/implement and review again. After the maintainer authorizes retirement, prepare Spec Kit removal, have the maintainer run Codex Review on that diff and record its result in `codex-review.md`, resolve or disposition findings, run the path-scoped checks in `quickstart.md`, then remove Spec Kit execution skills, scripts, templates, integrations and active workflow references in a separate Conventional Commit. Then wait for explicit user acceptance; only after acceptance archive this migration feature under `specs/archive/` and verify archive links/status in a separate lifecycle commit. These closeout actions occur after the task-driven implementation is complete.

**Independent Test**: Codex discovers and follows pstack flows and records representative validation evidence; maintainer-run Codex Review findings are resolved or explicitly decided; Spec Kit is removed only after review authorization; approved project documents remain complete and linked; user accepts before migration feature archival.

## Dependencies

- Phase 1 → user authorization → 2A → Codex Review → commit → authorization → 2B → Codex Review → commit → authorization → 2C → Codex Review → commit → authorization → 2D → Codex Review → commit → authorization → 2E → Codex Review → commit → authorization → Phase 3 → Codex Review → commit → authorization → Phase 4 tasks via `$speckit-implement` → Codex Review → activation commit → authorization → retirement Codex Review → Spec Kit retirement commit → user acceptance → feature archive commit.
- T001–T003 are sequential. Each stage-ending task creates exactly one commit and then pauses for user review/authorization.
- Phase 2 is represented by the five 2A–2E commits; it has no additional aggregate commit. The migration has nine stage commits total. Phase 4 activation and Spec Kit retirement are separate commits; retirement follows a clean, maintainer-run Codex Review. Post-acceptance feature archival is a separate lifecycle commit.
- Tasks within each stage may be grouped internally, but commits and approvals remain ordered; no parallel writes to shared files.
- Spec Kit retirement and post-acceptance archival are closeout actions after task-driven implementation; they are not tasks that would remove the tool needed to execute the task list.

## Implementation Strategy

1. Complete only Phase 1, verify and commit it, then stop for explicit authorization.
2. Continue through the five Phase 2 subphases one at a time, each with source parity review, its own commit and approval gate.
3. Decide the final project artifact model only after the full pstack inventory and port are reviewed.
4. Activate pstack and commit while Spec Kit remains available; after Implement, have the maintainer run Codex Review and resolve findings, then remove Spec Kit as a separate commit. Archive the migration feature only after user acceptance, using a separate lifecycle commit.
