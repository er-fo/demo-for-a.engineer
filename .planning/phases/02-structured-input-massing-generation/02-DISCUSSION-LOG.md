# Phase 2: Structured Input & Massing Generation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-12T17:46:05Z
**Phase:** 02-structured-input-massing-generation
**Areas discussed:** Input start flow

---

## Input start flow

| Option | Description | Selected |
|--------|-------------|----------|
| Sample scenario card preselected with quick-start CTA (Recommended) | Fastest deterministic start aligned with locked Phase 1 scenario. | ✓ |
| Choice screen: pick Sample or Manual before seeing inputs | Explicit mode decision first. | |
| Manual form first, sample as secondary shortcut | Optimizes for direct entry users. | |

**User's choice:** Sample scenario card preselected with quick-start CTA  
**Notes:** Sample-first UX chosen for Phase 2 entry.

| Option | Description | Selected |
|--------|-------------|----------|
| Prefill all canonical fields, allow edits before generation (Recommended) | Keeps speed plus user control. | ✓ |
| Prefill and auto-generate immediately | Fastest path, less control. | |
| Lock sample values read-only and generate | Highly constrained sample path. | |

**User's choice:** Prefill all canonical fields, allow edits before generation  
**Notes:** Prefill is editable; no locked sample form.

| Option | Description | Selected |
|--------|-------------|----------|
| Preserve current values unless user explicitly resets (Recommended) | Avoids accidental loss during mode toggles. | ✓ |
| Reset to mode defaults on every switch | Simpler logic, higher data-loss risk. | |
| Prompt user each time to keep or discard edits | Explicit but adds friction. | |

**User's choice:** Preserve current values unless user explicitly resets  
**Notes:** Reset should be explicit.

| Option | Description | Selected |
|--------|-------------|----------|
| Explicit “Generate Massing” button after validation passes (Recommended) | Keeps generation deliberate and deterministic. | ✓ |
| Auto-generate on every valid field change | Reactive but noisy/expensive behavior. | |
| Generate on blur once all required fields are valid | Less explicit trigger model. | |

**User's choice:** Explicit “Generate Massing” button after validation passes  
**Notes:** No auto-generation behavior.

---

## the agent's Discretion

- UI layout structure for forms and mode switch controls.
- Local state implementation details for active input retention.

## Deferred Ideas

- Detailed form validation UX behavior
- Schema-to-geometry mapping detail choices
- Persistence horizon for active project input state
