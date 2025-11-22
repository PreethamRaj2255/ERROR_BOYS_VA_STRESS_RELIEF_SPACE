import { useEffect, useRef, useState } from "react";
import { Scene } from "../App";
import { Move, MousePointer2 } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { AmbientSound } from "./AmbientSound";

interface SceneViewerProps {
  scene: Scene;
  audioEnabled: boolean;
}

export function SceneViewer({ scene, audioEnabled }: SceneViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    // Hide hint after 3 sec
    const t = setTimeout(() => setShowHint(false), 3000);
    return () => clearTimeout(t);
  }, [scene.id]);

  useEffect(() => {
    if (!mountRef.current) return;

    // -----------------------
    // THREE.JS SETUP
    // -----------------------
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight,
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const scene3D = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth /
        mountRef.current.clientHeight,
      0.1,
      2000,
    );
    camera.position.set(0, 0, 0.1);

    // OrbitControls (real 3D view)
    const controls = new OrbitControls(
      camera,
      renderer.domElement,
    );
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.rotateSpeed = 0.5;
    controls.zoomSpeed = 1.0;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;

    controls.addEventListener("start", () =>
      setIsDragging(true),
    );
    controls.addEventListener("end", () =>
      setIsDragging(false),
    );

    // -----------------------
    // LOAD PANORAMA TEXTURE
    // -----------------------
    const loader = new THREE.TextureLoader();
    loader.load(scene.image, (texture) => {
      const geometry = new THREE.SphereGeometry(500, 64, 64);
      geometry.scale(-1, 1, 1); // invert so camera is inside the sphere

      const material = new THREE.MeshBasicMaterial({
        map: texture,
      });
      const sphere = new THREE.Mesh(geometry, material);
      scene3D.add(sphere);
    });

    // -----------------------
    // RENDER LOOP
    // -----------------------
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene3D, camera);
    };
    animate();

    // -----------------------
    // HANDLE RESIZE
    // -----------------------
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect =
        mountRef.current.clientWidth /
        mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        mountRef.current.clientWidth,
        mountRef.current.clientHeight,
      );
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, [scene.id]);

  return (
    <div className="absolute inset-0">
      {/* 3D View */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Floating Particles (unchanged) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatUp ${5 + Math.random() * 5}s ease-in-out ${Math.random() * 5}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Drag Hint */}
      {showHint && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/60 backdrop-blur-md rounded-full border border-white/30 text-white flex gap-2 items-center animate-pulse pointer-events-none">
          <Move className="size-5" />
          Drag or scroll to explore the 3D world
        </div>
      )}

      {/* Drag Indicator */}
      {isDragging && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
          <MousePointer2 className="size-8" />
        </div>
      )}

      {/* Ambient Sound */}
      <AmbientSound soundType={scene.ambientSound} enabled={audioEnabled} />
    </div>
  );
}