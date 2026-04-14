# That Open Components Integration Plan

**Created:** 2026-04-13
**Status:** Ready for implementation
**Scope:** Replace raw Three.js viewer scaffolding with That Open Components for AEC-native viewer affordances

## Why

The current viewer (`src/phase3/viewer/Phase3Viewer.tsx`) is ~140 lines of raw Three.js: manual Scene, PerspectiveCamera, WebGLRenderer, OrbitControls, Raycaster, lighting, and cleanup. It works, but it's generic WebGL — nothing signals "this is AEC/BIM software."

That Open Components wraps Three.js with AEC-native primitives (Worlds, managed cameras, raycasters, measurements, postproduction) that:

1. Signal BIM domain fluency to A.Engineer reviewers (Kalle's explicit reference)
2. Unlock AEC viewer features (measurements, section planes, ortho/perspective toggle) without writing them from scratch
3. Keep full Three.js access via `.three` escape hatches — no lock-in

The architectural rule holds: **That Open is viewer-layer only. Deterministic core, metrics, and engineering quantities never touch it.**

---

## Packages to Install

| Package | Version | Role |
|---------|---------|------|
| `@thatopen/components` | `^3.4.0` | Core: Components manager, Worlds, SimpleScene, SimpleCamera/OrthoPerspectiveCamera, SimpleRenderer, Raycasters |
| `@thatopen/components-front` | latest matching | Frontend: PostproductionRenderer, LengthMeasurement |

**Not installing (deferred to v2+):**
- `web-ifc` — no IFC file loading in current scope
- `@thatopen/ui` / `@thatopen/ui-obc` — we have our own React UI; no need for their web-component UI layer

---

## What Changes

### Current (raw Three.js)

```
Phase3Viewer.tsx
├── new Scene()
├── new PerspectiveCamera(52, ...)
├── new AmbientLight() + new DirectionalLight()
├── new BoxGeometry() + new MeshStandardMaterial() + new Mesh()
├── new WebGLRenderer({ antialias: true })
├── new OrbitControls(camera, renderer.domElement)
├── new Raycaster() + pointer math + intersectObject()
├── manual draw loop (controls.update + renderer.render)
└── manual cleanup (6x .dispose() calls)
```

### Target (That Open Components)

```
Phase3Viewer.tsx
├── new OBC.Components()
├── worlds.create<SimpleScene, OrthoPerspectiveCamera, PostproductionRenderer>()
│   ├── world.scene = new OBC.SimpleScene(components)  → .setup() for lights
│   ├── world.renderer = new OBF.PostproductionRenderer(components, container)
│   └── world.camera = new OBC.OrthoPerspectiveCamera(components)
├── Add BoxGeometry mesh to world.scene.three  (unchanged — raw Three.js mesh)
├── Raycaster via components.get(OBC.Raycasters).get(world)
├── LengthMeasurement via components.get(OBF.LengthMeasurement)
├── components.init()  → managed render loop
└── components.dispose()  → single cleanup call
```

---

## Detailed Integration Map

### 1. World Setup (replaces Scene + Camera + Renderer + Lights)

**File:** `src/phase3/viewer/Phase3Viewer.tsx`

**Before:**
```typescript
const scene = new Scene();
scene.background = new Color("#f1f5f9");
const camera = new PerspectiveCamera(52, PREVIEW_WIDTH / PREVIEW_HEIGHT, 0.1, 1200);
const ambientLight = new AmbientLight("#ffffff", 0.75);
const directionalLight = new DirectionalLight("#ffffff", 0.95);
const renderer = new WebGLRenderer({ antialias: true });
const controls = new OrbitControls(camera, renderer.domElement);
```

**After:**
```typescript
import * as OBC from "@thatopen/components";
import * as OBF from "@thatopen/components-front";

const components = new OBC.Components();
const worlds = components.get(OBC.Worlds);
const world = worlds.create<OBC.SimpleScene, OBC.OrthoPerspectiveCamera, OBF.PostproductionRenderer>();

world.scene = new OBC.SimpleScene(components);
world.scene.setup();  // adds standard AEC lighting
world.scene.three.background = new Color("#f1f5f9");

world.renderer = new OBF.PostproductionRenderer(components, container);
world.renderer.postproduction.enabled = true;

world.camera = new OBC.OrthoPerspectiveCamera(components);
const fit = computeFitCamera(descriptor);
await world.camera.controls.setLookAt(
  fit.position.x, fit.position.y, fit.position.z,
  fit.target.x, fit.target.y, fit.target.z
);

components.init();
```

**What we gain:**
- Managed render loop (no manual `requestAnimationFrame`)
- Built-in orbit + damping (no manual OrbitControls import)
- Ortho/perspective toggle for free: `world.camera.projection.set("Orthographic")`
- PostproductionRenderer with outline, AO, and edge effects
- Single `components.dispose()` cleanup

### 2. Massing Geometry (unchanged — stays raw Three.js)

The massing mesh is our own deterministic geometry. It stays as raw Three.js added to the That Open scene:

```typescript
const geometry = new BoxGeometry(
  descriptor.dimensions.widthM,
  descriptor.dimensions.heightM,
  descriptor.dimensions.depthM
);
const material = new MeshStandardMaterial({ color: "#0f172a" });
const massMesh = new Mesh(geometry, material);
massMesh.name = MASS_ID;
massMesh.position.set(descriptor.position.xM, descriptor.position.yM, descriptor.position.zM);

world.scene.three.add(massMesh);  // <-- raw Three.js scene, accessed via .three
```

**No change to MassingDescriptor, no change to deterministic core.**

### 3. Raycasting / Selection (replaces manual Raycaster)

**Before:**
```typescript
const raycaster = new Raycaster();
const pointer = new Vector2();
// manual pointer math, setFromCamera, intersectObject
```

**After:**
```typescript
const casters = components.get(OBC.Raycasters);
const caster = casters.get(world);

container.addEventListener("pointerdown", () => {
  const result = caster.castRay([massMesh]);
  if (result) {
    // selected
  } else {
    // deselected
  }
});
```

**What we gain:**
- No manual pointer normalization
- Consistent picking behavior with That Open ecosystem
- Ready for future fragment-based picking if IFC models are added

### 4. LengthMeasurement (new feature — AEC affordance)

**File:** `src/phase3/viewer/Phase3Viewer.tsx` (or extracted to a tools module)

```typescript
const measurer = components.get(OBF.LengthMeasurement);
measurer.world = world;
measurer.color = new THREE.Color("#1d4ed8");
measurer.enabled = false;  // toggled by UI button

// User double-clicks to place measurement points
container.ondblclick = () => {
  if (measurer.enabled) measurer.create();
};
```

**UI integration:** Add a "Measure" toggle button in Phase3Workspace toolbar. When active, double-click places dimension points on the massing surface.

**Configuration:**
- `measurer.units` — match canonical metric units
- `measurer.rounding` — 2 decimal places
- `measurer.snappings` — snap to mesh vertices/edges

### 5. PostproductionRenderer Effects

Enable selectively for AEC visual quality:

```typescript
world.renderer.postproduction.enabled = true;
// Ambient occlusion for depth perception
// Edge detection for architectural line quality
// Outline on selected mesh for clear selection feedback
```

**Selection outline (replaces material swap):**
```typescript
// Instead of swapping material color on selection:
world.renderer.postproduction.customEffects.outlinedMeshes.add(massMesh);
// Remove on deselect:
world.renderer.postproduction.customEffects.outlinedMeshes.delete(massMesh);
```

### 6. Snapshot Capture (minor adaptation)

**Before:** `renderer.domElement.toDataURL("image/png")`

**After:** `world.renderer.three.domElement.toDataURL("image/png")`

The `.three` escape hatch gives access to the underlying WebGLRenderer for canvas export.

### 7. Cleanup (simplified)

**Before:** 6 individual `.dispose()` calls + event listener removal + DOM cleanup

**After:**
```typescript
return () => {
  geometry.dispose();
  material.dispose();
  components.dispose();  // disposes world, renderer, camera, controls, raycaster
  container.innerHTML = "";
};
```

---

## Files Changed

| File | Change |
|------|--------|
| `package.json` | Add `@thatopen/components`, `@thatopen/components-front` |
| `src/phase3/viewer/Phase3Viewer.tsx` | Replace raw Three.js setup with OBC World; add measurement toggle |
| `src/phase3/viewer/interactionState.ts` | Keep as-is (pure state logic, no Three.js dependency) |
| `src/phase3/viewer/captureCurrentView.ts` | Update renderer reference to `world.renderer.three` |
| `src/phase3/components/Phase3Workspace.tsx` | Add Measure toggle button to toolbar |

## Files NOT Changed

| File | Why |
|------|-----|
| `src/core/**/*` | Deterministic domain — never touches viewer layer |
| `src/phase2/massing/**/*` | MassingDescriptor and generation are domain logic |
| `src/phase2/components/MassingPreview.tsx` | Phase 2 static preview stays raw Three.js (lightweight, no interaction needed) |
| `tests/deterministic/**/*` | No viewer dependency |
| `tests/phase2/**/*` | No viewer dependency |

---

## Boundary Rules (non-negotiable)

1. **That Open only in `src/phase3/viewer/`** — no imports from `@thatopen/*` outside the viewer directory
2. **Never derive quantities from scene state** — all engineering metrics come from deterministic core via MassingDescriptor and canonical inputs
3. **Raw Three.js mesh creation stays** — our geometry is not IFC; we build BoxGeometry ourselves and add to `world.scene.three`
4. **Measurement values are display-only** — LengthMeasurement dimensions are viewer affordances, not engineering outputs
5. **Postproduction is visual polish** — outline/AO/edges improve presentation but don't affect exported metric values

---

## OrthoPerspectiveCamera: New UI Capability

The OrthoPerspectiveCamera gives us projection toggling for free:

```typescript
// Toggle button in Phase3Workspace toolbar
world.camera.projection.set("Orthographic");  // plan/elevation review
world.camera.projection.set("Perspective");   // 3D overview

// Navigation mode switching
world.camera.set("Orbit");      // default 3D navigation
world.camera.set("Plan");       // 2D plan view (blocks orbit)
```

**UI:** Add a small projection toggle (Perspective / Ortho) next to the Measure button.

---

## Implementation Order

1. **Install packages** and verify they resolve with `three@^0.183.2`
2. **Replace world setup** — Components + World + SimpleScene + OrthoPerspectiveCamera + PostproductionRenderer
3. **Re-add massing mesh** to `world.scene.three` (should work unchanged)
4. **Replace raycaster** with OBC.Raycasters
5. **Replace selection highlight** with postproduction outline
6. **Wire snapshot capture** through `.three` escape hatch
7. **Add LengthMeasurement** with toggle button
8. **Add projection toggle** (Perspective/Ortho)
9. **Verify existing tests** still pass (viewer tests are visual; deterministic tests are unaffected)
10. **Manual visual QA** — confirm massing renders correctly, selection works, measurement works

---

## Risk Assessment

| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Version mismatch with three@0.183 | Medium | Check That Open peer deps before installing; pin if needed |
| PostproductionRenderer perf on simple box | Low | Can disable postproduction and fall back to SimpleRenderer |
| API surface differs from docs | Medium | That Open API changes fast; pin exact versions, test immediately |
| Test suite breaks | Low | Viewer component is tested manually/visually; deterministic tests have zero viewer dependency |

---

## What This Unlocks for v2+

Once That Open Components are in the viewer layer:

- **IFC loading** becomes a natural addition (`web-ifc` + IfcLoader through That Open's fragment system)
- **Section planes** are one component away (EdgesClipper)
- **Floor plan navigation** is built into OrthoPerspectiveCamera Plan mode
- **Dimension/annotation tools** are already wired via LengthMeasurement
- **Multi-model scenes** work through That Open's World system

This positions the prototype to grow toward real BIM viewer capabilities without rearchitecting the viewer layer.
