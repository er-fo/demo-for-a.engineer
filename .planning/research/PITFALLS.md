# Pitfalls Research

**Domain:** Browser-based AEC massing + engineering-summary prototype (IFC-adjacent, AI-assisted brief parsing)  
**Researched:** 2026-04-12  
**Confidence:** MEDIUM

## Critical Pitfalls

### Pitfall 1: Strategic misalignment (build looks like CAD toy or chatbot, not AEC engineering workflow)

**What goes wrong:**  
Reviewers see “cool 3D” or “AI chat” but not a credible extension of A.Engineer’s calculation/reporting core.

**Why it happens:**  
Prototype effort drifts toward visual novelty; engineering traceability and domain framing get deprioritized.

**How to avoid:**  
Lock a strict demo contract: every screen must connect **input → geometry → deterministic metric → inspectable assumption**. Reject features that do not strengthen that chain.

**Warning signs:**  
- Demo explanation starts with rendering stack, not engineering question  
- Output panel reads like generic analytics, not engineering summary  
- “Why this matters for A.Engineer” is hard to state in one sentence

**Phase to address:**  
Phase 0 — Product framing + success criteria

---

### Pitfall 2: Scope creep into “mini-BIM”

**What goes wrong:**  
Team starts adding editing, file management, collaboration, broad IFC coverage; MVP never stabilizes.

**Why it happens:**  
AEC tooling naturally invites “just one more BIM feature,” especially once IFC loading works.

**How to avoid:**  
Freeze v1 to one scenario, one geometry strategy, one engineering layer, one report view. Add a written “not building now” list in sprint planning and enforce it.

**Warning signs:**  
- Backlog items mention auth, versioning, multi-model management, discipline plugins  
- >30% of effort goes to infrastructure unrelated to demo narrative  
- Milestones shift from “showing value” to “building platform”

**Phase to address:**  
Phase 0 and Phase 1 — Scope lock + deterministic MVP

---

### Pitfall 3: Opaque engineering outputs (no trust path)

**What goes wrong:**  
Numbers are shown but cannot be audited. Prototype appears as black-box estimation, not engineering tooling.

**Why it happens:**  
Fast prototyping skips assumption registry, formula display, and provenance for each output.

**How to avoid:**  
Implement a traceability contract per metric: `input fields + defaults + formula + units + output + caveat`. Render this in UI and export.

**Warning signs:**  
- “Where did this number come from?” cannot be answered in <30s  
- Formula logic spread across UI components with hidden constants  
- Unit labels missing or inconsistent

**Phase to address:**  
Phase 1 — Computation core and assumptions panel

---

### Pitfall 4: AI parsing brittleness silently corrupts downstream calculations

**What goes wrong:**  
Natural-language brief parsing produces plausible but wrong structured fields; geometry/metrics become confidently wrong.

**Why it happens:**  
No strict schema enforcement, weak validation rules, and no abstain/needs-clarification path.

**How to avoid:**  
Use schema-constrained outputs for parsing, validate ranges/units, and fail closed (ask user to confirm) when confidence or validation fails. Keep manual structured input as first-class fallback.

**Warning signs:**  
- Frequent parse retries/manual fixes in internal test set  
- Parsed values violate simple sanity bounds (e.g., floor height 40m)  
- Same prompt yields materially different structured payloads

**Phase to address:**  
Phase 3 — AI parsing integration + E2E evaluation harness

---

### Pitfall 5: Unit and coordinate-reference mismatches (IFC/import path)

**What goes wrong:**  
Areas/volumes and facade estimates are wrong by large factors; geometry appears offset/scaled unexpectedly.

**Why it happens:**  
IFC projects can define global and local units; map conversions/CRS scaling can differ from engineering coordinates.

**How to avoid:**  
Normalize all geometric inputs to canonical internal units at ingest, explicitly record source units/CRS, and run invariant tests (known cube/building fixtures) before metric computation.

**Warning signs:**  
- Output jumps by ~10x/1000x after model swap  
- Bounding boxes are extreme relative to expected building size  
- Imported and generated massing disagree for equivalent dimensions

**Phase to address:**  
Phase 2 — Geometry ingestion + quantity verification tests

---

### Pitfall 6: Browser 3D performance collapse on realistic models

**What goes wrong:**  
Viewer stutters/freezes on mid-sized IFCs; demo fails live even though small samples looked fine.

**Why it happens:**  
Naive per-element meshes/high draw-call scenes; no performance budget; full-fidelity loading too early.

**How to avoid:**  
Set strict perf budgets (FPS, memory, load time), use fragment/optimized model path, simplify geometry for MVP, and test with worst-case fixture early.

**Warning signs:**  
- FPS < 30 on target laptop during camera movement  
- Initial model load exceeds demo tolerance (>5–8s)  
- Memory climbs without recovery across model reloads

**Phase to address:**  
Phase 2 — Viewer architecture + performance hardening

---

### Pitfall 7: External API reliability/cost makes demo unpredictable

**What goes wrong:**  
Parsing pipeline fails intermittently (429/529/timeouts) or becomes too expensive for repeated testing.

**Why it happens:**  
No retry/backoff/circuit-breaker logic; no cache/fixture mode; high-variance usage spikes.

**How to avoid:**  
Add resilient API client behavior (retry with backoff, timeout handling, fallback to local fixtures/manual form), and include offline demo mode.

**Warning signs:**  
- Spiky failure rates during test runs  
- Demo requires live API to proceed with no fallback  
- Costs rise quickly during prompt tuning loops

**Phase to address:**  
Phase 3 and Phase 4 — AI reliability + demo hardening

---

### Pitfall 8: API key exposure and unsafe file handling

**What goes wrong:**  
Secrets leak (frontend key usage/commits), or malformed uploads degrade app stability/security.

**Why it happens:**  
Speed pressure leads to direct client-side API calls and weak upload constraints.

**How to avoid:**  
Keep LLM calls server-side only, enforce `.env` hygiene + pre-commit secret checks, and gate uploads by size/type with defensive parsing.

**Warning signs:**  
- Keys visible in frontend bundle/network traffic  
- Repo history contains token-like strings  
- Large/invalid files crash parsing path

**Phase to address:**  
Phase 4 — Security and release hardening

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Hardcoding “reasonable defaults” without provenance | Faster demo assembly | Hidden assumptions and trust loss | Only if defaults are explicitly shown + editable |
| Parsing brief directly into compute inputs (no validation layer) | Fewer components | Silent bad outputs, hard debugging | Never |
| Loading raw IFC at full detail in viewer | Quick visual win | Performance cliffs, unstable demos | Only for tiny fixtures in dev |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Anthropic API | Treating 200 stream start as guaranteed success | Handle mid-stream errors + 429/529 with retries/fallback |
| That Open IfcLoader/web-ifc | Assuming all IFC classes are converted by default | Configure importer classes and validate expected element coverage |
| IFC sources | Ignoring project/unit/map conversion metadata | Normalize units/coordinates before quantity calculations |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| High draw-call scene graph | Camera lag, dropped FPS | Merge/fragment strategy, instancing, perf budget tests | Mid-sized building models on laptop GPUs |
| Recomputing all metrics on every UI change | Janky sliders/forms | Incremental recompute + memoization | As soon as model + metrics grow |
| Full properties extraction by default | Long load times/memory spikes | Progressive loading and on-demand details | Demo fixtures above “tiny sample” size |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing API keys in frontend | Key theft, billing abuse | Server-side proxy + secret scanning |
| Accepting unrestricted model uploads | Resource exhaustion/crash | Size/type limits, timeouts, defensive parsing |
| Treating prototype outputs as “engineering-grade” without disclaimers | Misuse/reputation risk | Explicit prototype disclaimer + assumption/caveat panel |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Hiding assumptions behind expandable debug panels | Users distrust outputs | Show assumptions/formula summary by default |
| No link between geometry and metric drivers | “Magic numbers” feeling | Highlight which dimensions/surfaces drive each metric |
| No confidence/validation status for AI-parsed fields | Users accept wrong inputs | Show per-field confidence + required confirmations |

## "Looks Done But Isn't" Checklist

- [ ] **Engineering summary:** Every metric has formula + unit + assumption source  
- [ ] **AI parsing:** Has abstain/fallback path when parsing is uncertain or invalid  
- [ ] **3D viewer:** Tested on realistic fixture set, not only tiny demo model  
- [ ] **Security:** No API keys in client bundle, logs, or git history  
- [ ] **Reliability:** Demo can run in offline/fixture mode without live API dependency

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Strategic misalignment | HIGH | Re-scope demo narrative, remove non-core features, rebuild story around traceable engineering outputs |
| Unit/CRS mismatch | MEDIUM | Add canonical unit conversion layer + golden fixture tests; re-baseline all computed outputs |
| API reliability failures | LOW/MEDIUM | Add cached fixtures, fallback input path, retry policy, and “AI unavailable” UX state |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Strategic misalignment | Phase 0 | One-sentence value proposition + demo script review passes |
| Scope creep to mini-BIM | Phase 0/1 | Backlog contains only MVP contract items |
| Opaque outputs | Phase 1 | Each metric passes traceability checklist |
| Unit/CRS mismatch | Phase 2 | Golden fixture tests pass within tolerance |
| 3D performance collapse | Phase 2 | FPS/load/memory budgets met on target hardware |
| AI parsing brittleness | Phase 3 | E2E fixtures hit target accuracy and stability |
| API reliability/cost | Phase 3/4 | Retry/fallback drills succeed; offline mode demoable |
| Secret exposure/security | Phase 4 | Secret scan + upload abuse tests pass |

## Sources

- Internal project context:  
  - `/private/tmp/demo-prototype-plan/.planning/PROJECT.md` (HIGH)  
  - `/private/tmp/demo-prototype-plan/PRODUCT_DECISION.md` (HIGH)  
  - `/private/tmp/demo-prototype-plan/task.md` (HIGH)
- That Open IfcLoader docs (IFC → Fragments conversion, class coverage, perf instrumentation):  
  - https://docs.thatopen.com/Tutorials/Components/Core/IfcLoader (MEDIUM)
- three.js performance guidance (mesh/draw-call optimization):  
  - https://threejs.org/manual/en/optimize-lots-of-objects.html (HIGH)
- buildingSMART IFC docs (units and map conversion semantics):  
  - https://ifc43-docs.standards.buildingsmart.org/IFC/RELEASE/IFC4x3/HTML/lexical/IfcUnitAssignment.htm (HIGH)  
  - https://ifc43-docs.standards.buildingsmart.org/IFC/RELEASE/IFC4x3/HTML/lexical/IfcMapConversion.htm (HIGH)
- Anthropic docs (structured output consistency + API error behavior 429/529/timeouts):  
  - https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/increase-consistency (MEDIUM)  
  - https://docs.anthropic.com/en/api/errors (HIGH)

---
*Pitfalls research for: browser-based AEC prototype (brief → massing → engineering summary)*
*Researched: 2026-04-12*
