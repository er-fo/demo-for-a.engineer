import { useEffect, useRef } from "react";
import * as OBC from "@thatopen/components";
import * as OBF from "@thatopen/components-front";
import {
  BoxGeometry,
  Color,
  Mesh,
  MeshStandardMaterial,
  Vector2
} from "three";
import type { MassingDescriptor } from "../../phase2/massing/types";
import {
  computeFitCamera,
  createInitialViewerInteractionState,
  createSelectedMass,
  MASS_ID,
  setSelectedMass,
  type SelectedMass,
  type ViewerInteractionState
} from "./interactionState";

interface Phase3ViewerProps {
  descriptor: MassingDescriptor;
  measureEnabled?: boolean;
  projectionMode?: ViewerProjectionMode;
  onSelectionChange?: (selection: SelectedMass | null) => void;
  onSnapshotReady?: (capture: () => string) => void;
}

export type ViewerProjectionMode = "Perspective" | "Orthographic";

const toNormalizedPointer = (event: PointerEvent, canvas: HTMLCanvasElement): Vector2 => {
  const rect = canvas.getBoundingClientRect();
  return new Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1
  );
};

export const Phase3Viewer = ({
  descriptor,
  measureEnabled = false,
  projectionMode = "Perspective",
  onSelectionChange,
  onSnapshotReady
}: Phase3ViewerProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const interactionRef = useRef<ViewerInteractionState>(createInitialViewerInteractionState());
  const worldRef = useRef<
    OBC.SimpleWorld<OBC.SimpleScene, OBC.OrthoPerspectiveCamera, OBF.PostproductionRenderer> | null
  >(null);
  const measurementRef = useRef<OBF.LengthMeasurement | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const components = new OBC.Components();
    const worlds = components.get(OBC.Worlds);
    const world = worlds.create<OBC.SimpleScene, OBC.OrthoPerspectiveCamera, OBF.PostproductionRenderer>();
    world.scene = new OBC.SimpleScene(components);
    world.scene.setup();
    world.scene.three.background = new Color("#111827");
    world.renderer = new OBF.PostproductionRenderer(components, container);
    world.camera = new OBC.OrthoPerspectiveCamera(components);
    worldRef.current = world;

    if (!world.renderer) {
      throw new Error("Phase3 viewer renderer failed to initialize.");
    }

    const renderer = world.renderer;
    const outlineColor = new Color("#6d9fff");
    const updateSelectionOutline = (isSelected: boolean) => {
      const postproduction = renderer.postproduction;
      postproduction.enabled = true;
      postproduction.outlinesEnabled = isSelected;
      postproduction.outlinePass.outlineColor = outlineColor;
      postproduction.outlinePass.fillColor = outlineColor;
      postproduction.outlinePass.fillOpacity = isSelected ? 0.18 : 0;
      postproduction.outlinePass.thickness = 1.4;
    };

    components.onInit.add(() => {
      updateSelectionOutline(false);
    });
    components.init();

    const geometry = new BoxGeometry(
      descriptor.dimensions.widthM,
      descriptor.dimensions.heightM,
      descriptor.dimensions.depthM
    );
    const material = new MeshStandardMaterial({ color: "#334155" });
    const massMesh = new Mesh(geometry, material);
    massMesh.name = MASS_ID;
    massMesh.position.set(descriptor.position.xM, descriptor.position.yM, descriptor.position.zM);
    world.scene.three.add(massMesh);

    const fit = computeFitCamera(descriptor);
    void world.camera.controls.setLookAt(
      fit.position.x,
      fit.position.y,
      fit.position.z,
      fit.target.x,
      fit.target.y,
      fit.target.z
    );
    void world.camera.projection.set(projectionMode);

    const raycaster = components.get(OBC.Raycasters).get(world);

    const measurement = components.get(OBF.LengthMeasurement);
    measurement.world = world;
    measurement.mode = "edge";
    measurement.units = "m";
    measurement.rounding = 2;
    measurement.color = outlineColor;
    measurement.enabled = measureEnabled;
    measurementRef.current = measurement;

    const handlePointerDown = async (event: PointerEvent) => {
      const result = await raycaster.castRay({
        items: [massMesh],
        position: toNormalizedPointer(event, renderer.three.domElement)
      });
      const isSelected = result?.object === massMesh;

      if (isSelected) {
        interactionRef.current = setSelectedMass(interactionRef.current, MASS_ID);
        updateSelectionOutline(true);
        onSelectionChange?.(createSelectedMass(descriptor));
      } else {
        interactionRef.current = setSelectedMass(interactionRef.current, null);
        updateSelectionOutline(false);
        onSelectionChange?.(null);
      }
    };

    const handleDoubleClick = () => {
      if (measurement.enabled) {
        void measurement.create();
      }
    };

    renderer.three.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.three.domElement.addEventListener("dblclick", handleDoubleClick);

    onSnapshotReady?.(() => world.renderer.three.domElement.toDataURL("image/png"));

    return () => {
      renderer.three.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.three.domElement.removeEventListener("dblclick", handleDoubleClick);
      interactionRef.current = setSelectedMass(interactionRef.current, null);
      onSelectionChange?.(null);
      geometry.dispose();
      material.dispose();
      world.scene.three.remove(massMesh);
      try {
        components.dispose();
      } catch {
        // @thatopen's dispose order is fragile — measurement
        // internally accesses world during teardown.
      }
      measurementRef.current = null;
      worldRef.current = null;
      container.innerHTML = "";
    };
  }, [descriptor, onSelectionChange, onSnapshotReady]);

  useEffect(() => {
    const measurement = measurementRef.current;
    if (!measurement) {
      return;
    }
    measurement.enabled = measureEnabled;
  }, [measureEnabled]);

  useEffect(() => {
    const world = worldRef.current;
    if (!world) {
      return;
    }
    void world.camera.projection.set(projectionMode);
  }, [projectionMode]);

  return (
    <div
      ref={containerRef}
      aria-label="Phase 3 viewer"
      style={{ width: "100%", aspectRatio: "16 / 9", minHeight: 320 }}
    />
  );
};
