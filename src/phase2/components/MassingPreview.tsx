import { useEffect, useRef } from "react";
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer
} from "three";
import type { MassingDescriptor } from "../massing/types";

interface MassingPreviewProps {
  descriptor: MassingDescriptor;
}

const PREVIEW_WIDTH = 420;
const PREVIEW_HEIGHT = 280;

export const MassingPreview = ({ descriptor }: MassingPreviewProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const scene = new Scene();
    scene.background = new Color("#f1f5f9");

    const camera = new PerspectiveCamera(50, PREVIEW_WIDTH / PREVIEW_HEIGHT, 0.1, 1000);
    camera.position.set(
      descriptor.dimensions.widthM * 1.1,
      descriptor.dimensions.heightM * 1.4,
      descriptor.dimensions.depthM * 1.8
    );
    camera.lookAt(descriptor.position.xM, descriptor.position.yM, descriptor.position.zM);

    const ambientLight = new AmbientLight("#ffffff", 0.8);
    scene.add(ambientLight);

    const directionalLight = new DirectionalLight("#ffffff", 0.9);
    directionalLight.position.set(20, 30, 20);
    scene.add(directionalLight);

    const geometry = new BoxGeometry(
      descriptor.dimensions.widthM,
      descriptor.dimensions.heightM,
      descriptor.dimensions.depthM
    );
    const material = new MeshStandardMaterial({ color: "#0f172a" });
    const massMesh = new Mesh(geometry, material);
    massMesh.position.set(descriptor.position.xM, descriptor.position.yM, descriptor.position.zM);
    scene.add(massMesh);

    const renderer = new WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(PREVIEW_WIDTH, PREVIEW_HEIGHT, false);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.render(scene, camera);

    return () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      scene.remove(massMesh);
      container.innerHTML = "";
    };
  }, [descriptor]);

  return <div ref={containerRef} aria-label="Generated massing preview" />;
};
