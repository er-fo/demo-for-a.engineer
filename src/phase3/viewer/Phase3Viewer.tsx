import { useEffect, useMemo, useRef } from "react";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  WebGLRenderer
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
  onSelectionChange?: (selection: SelectedMass | null) => void;
  onSnapshotReady?: (capture: () => string) => void;
}

const PREVIEW_WIDTH = 640;
const PREVIEW_HEIGHT = 360;

export const Phase3Viewer = ({
  descriptor,
  onSelectionChange,
  onSnapshotReady
}: Phase3ViewerProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const interactionRef = useRef<ViewerInteractionState>(createInitialViewerInteractionState());
  const raycaster = useMemo(() => new Raycaster(), []);
  const pointer = useMemo(() => new Vector2(), []);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const scene = new Scene();
    scene.background = new Color("#f1f5f9");

    const camera = new PerspectiveCamera(52, PREVIEW_WIDTH / PREVIEW_HEIGHT, 0.1, 1200);
    const fit = computeFitCamera(descriptor);
    camera.position.set(fit.position.x, fit.position.y, fit.position.z);
    camera.lookAt(fit.target.x, fit.target.y, fit.target.z);

    const ambientLight = new AmbientLight("#ffffff", 0.75);
    scene.add(ambientLight);

    const directionalLight = new DirectionalLight("#ffffff", 0.95);
    directionalLight.position.set(24, 30, 20);
    scene.add(directionalLight);

    const geometry = new BoxGeometry(
      descriptor.dimensions.widthM,
      descriptor.dimensions.heightM,
      descriptor.dimensions.depthM
    );
    const material = new MeshStandardMaterial({ color: "#0f172a" });
    const massMesh = new Mesh(geometry, material);
    massMesh.name = MASS_ID;
    massMesh.position.set(descriptor.position.xM, descriptor.position.yM, descriptor.position.zM);
    scene.add(massMesh);

    const renderer = new WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(PREVIEW_WIDTH, PREVIEW_HEIGHT, false);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(fit.target.x, fit.target.y, fit.target.z);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.update();

    const selectedMaterial = new MeshStandardMaterial({ color: "#1d4ed8" });
    const setMeshSelected = (isSelected: boolean) => {
      massMesh.material = isSelected ? selectedMaterial : material;
    };

    const draw = () => {
      controls.update();
      renderer.render(scene, camera);
    };

    const handlePointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersections = raycaster.intersectObject(massMesh, false);

      if (intersections.length > 0) {
        interactionRef.current = setSelectedMass(interactionRef.current, MASS_ID);
        setMeshSelected(true);
        onSelectionChange?.(createSelectedMass(descriptor));
      } else {
        interactionRef.current = setSelectedMass(interactionRef.current, null);
        setMeshSelected(false);
        onSelectionChange?.(null);
      }

      draw();
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    draw();

    onSnapshotReady?.(() => renderer.domElement.toDataURL("image/png"));

    return () => {
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      selectedMaterial.dispose();
      renderer.dispose();
      scene.remove(massMesh);
      container.innerHTML = "";
    };
  }, [descriptor, onSelectionChange, onSnapshotReady, pointer, raycaster]);

  return <div ref={containerRef} aria-label="Phase 3 viewer" />;
};
