"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { PRODUCT_BENEFITS, PRODUCT_INFO } from "@/data/product";
import { productAssets } from "@/data/productAssets";

type ViewPreset = "front" | "back";

interface BottleAssemblyProps {
  groupRef: React.RefObject<THREE.Group | null>;
  exploded: boolean;
  showHotspots: boolean;
  activeHotspot: string | null;
  onSelectHotspot: (id: string | null) => void;
}

function GloraBottleMesh({
  groupRef,
  exploded,
  showHotspots,
  activeHotspot,
  onSelectHotspot,
}: BottleAssemblyProps) {
  const pumpRef = useRef<THREE.Group | null>(null);
  const collarRef = useRef<THREE.Group | null>(null);
  const liquidRef = useRef<THREE.Mesh | null>(null);
  const [frontTex, setFrontTex] = useState<THREE.Texture | null>(null);
  const [backTex, setBackTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    let fTex: THREE.Texture | null = null;
    let bTex: THREE.Texture | null = null;

    // Crop inward cleanly to the inner label face (avoiding outer bottle rim artifacts on the cylinder)
    loader.load(productAssets.front, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.repeat.set(0.76, 0.65);
      tex.offset.set(0.12, 0.045);
      fTex = tex;
      setFrontTex(tex);
    });

    loader.load(productAssets.back, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.repeat.set(0.76, 0.65);
      tex.offset.set(0.12, 0.045);
      bTex = tex;
      setBackTex(tex);
    });

    return () => {
      mounted = false;
      fTex?.dispose();
      bTex?.dispose();
    };
  }, []);

  const bottleGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.15),
      new THREE.Vector2(0.58, -1.15),
      new THREE.Vector2(0.72, -1.07),
      new THREE.Vector2(0.76, -0.92),
      new THREE.Vector2(0.76, 0.42),
      new THREE.Vector2(0.72, 0.68),
      new THREE.Vector2(0.56, 0.88),
      new THREE.Vector2(0.32, 0.98),
      new THREE.Vector2(0.32, 1.12),
      new THREE.Vector2(0.36, 1.14),
      new THREE.Vector2(0.32, 1.16),
    ];
    return new THREE.LatheGeometry(points, 56);
  }, []);

  const liquidGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.08),
      new THREE.Vector2(0.65, -1.08),
      new THREE.Vector2(0.70, -0.92),
      new THREE.Vector2(0.70, 0.40),
      new THREE.Vector2(0.66, 0.64),
      new THREE.Vector2(0.46, 0.80),
      new THREE.Vector2(0.0, 0.80),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  useEffect(() => {
    return () => {
      bottleGeometry.dispose();
      liquidGeometry.dispose();
    };
  }, [bottleGeometry, liquidGeometry]);

  useFrame((_, delta) => {
    const step = Math.min(1, delta * 5.5);
    if (pumpRef.current) {
      const targetY = exploded ? 0.56 : 0;
      pumpRef.current.position.y = THREE.MathUtils.lerp(
        pumpRef.current.position.y,
        targetY,
        step
      );
    }
    if (collarRef.current) {
      const targetY = exploded ? 0.28 : 0;
      collarRef.current.position.y = THREE.MathUtils.lerp(
        collarRef.current.position.y,
        targetY,
        step
      );
    }
    if (liquidRef.current) {
      const targetY = exploded ? -0.15 : 0;
      liquidRef.current.position.y = THREE.MathUtils.lerp(
        liquidRef.current.position.y,
        targetY,
        step
      );
    }
  });

  // External hotspot coordinates positioned strictly OUTSIDE the bottle silhouette with leader lines
  const externalPins: Array<{
    benefit: (typeof PRODUCT_BENEFITS)[number];
    pos: [number, number, number];
    align: "left" | "right";
  }> = [
    { benefit: PRODUCT_BENEFITS[0], pos: [-1.18, -0.38, 0.15], align: "left" },
    { benefit: PRODUCT_BENEFITS[1], pos: [1.18, 0.45, 0.15], align: "right" },
    { benefit: PRODUCT_BENEFITS[2], pos: [1.18, -0.52, 0.15], align: "right" },
  ];

  return (
    <group ref={groupRef} position={[0, -0.28, 0]}>
      {/* Transparent PET Vessel */}
      <mesh geometry={bottleGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#fcf5f8"
          transmission={0.8}
          opacity={1}
          transparent
          roughness={0.14}
          ior={1.49}
          thickness={0.32}
          clearcoat={0.65}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Soft Pearlescent Gel Core */}
      <mesh ref={liquidRef} geometry={liquidGeometry}>
        <meshPhysicalMaterial
          color="#f7dce6"
          roughness={0.28}
          metalness={0.04}
          transmission={0.36}
          thickness={0.55}
          ior={1.36}
          sheen={0.75}
          sheenColor="#f4c9d8"
        />
      </mesh>

      {/* Front Label */}
      {frontTex && (
        <mesh position={[0, -0.21, 0]} rotation={[0, -Math.PI * 0.36, 0]}>
          <cylinderGeometry
            args={[0.768, 0.768, 1.38, 48, 1, true, 0, Math.PI * 0.72]}
          />
          <meshStandardMaterial
            map={frontTex}
            transparent
            roughness={0.42}
            metalness={0.02}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Back Label */}
      {backTex && (
        <mesh position={[0, -0.21, 0]} rotation={[0, Math.PI * 0.64, 0]}>
          <cylinderGeometry
            args={[0.768, 0.768, 1.38, 48, 1, true, 0, Math.PI * 0.72]}
          />
          <meshStandardMaterial
            map={backTex}
            transparent
            roughness={0.45}
            metalness={0.02}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* White Collar & Dip Tube */}
      <group ref={collarRef}>
        <mesh position={[0, 1.32, 0]} castShadow>
          <cylinderGeometry args={[0.37, 0.37, 0.36, 48]} />
          <meshStandardMaterial color="#f5f3f0" roughness={0.34} metalness={0.02} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 2.2, 20]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.68}
            roughness={0.18}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* White Dispensing Pump Head & Left-Pointing Nozzle */}
      <group ref={pumpRef}>
        <mesh position={[0, 1.56, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.21, 0.22, 36]} />
          <meshStandardMaterial color="#f7f5f2" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.72, 0]} castShadow>
          <cylinderGeometry args={[0.23, 0.21, 0.14, 36]} />
          <meshStandardMaterial color="#f9f7f4" roughness={0.28} />
        </mesh>
        <mesh position={[-0.36, 1.74, 0]} rotation={[0, 0, 0.12]} castShadow>
          <boxGeometry args={[0.68, 0.08, 0.14]} />
          <meshStandardMaterial color="#f9f7f4" roughness={0.28} />
        </mesh>
      </group>

      {/* External Leader-Line Hotspot Pins (Strictly Outside Bottle Silhouette) */}
      {showHotspots && !exploded && (
        <>
          {externalPins.map(({ benefit, pos, align }) => {
            const isSelected = activeHotspot === benefit.id;
            return (
              <Html key={benefit.id} position={pos} center distanceFactor={6}>
                <button
                  type="button"
                  onClick={() => onSelectHotspot(isSelected ? null : benefit.id)}
                  className={`flex items-center gap-2 whitespace-nowrap border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer rounded-[2px] ${
                    align === "left" ? "flex-row-reverse" : "flex-row"
                  } ${
                    isSelected
                      ? "border-glora-magenta bg-glora-magenta text-pearl-white"
                      : "border-champagne bg-pearl-white/95 text-deep-burgundy hover:border-glora-magenta"
                  }`}
                >
                  <span className="h-[1px] w-4 bg-champagne" aria-hidden="true" />
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  <span>{benefit.title}</span>
                </button>
              </Html>
            );
          })}
        </>
      )}
    </group>
  );
}

/**
 * Automatically computes full bounding box (pump + base) and fits the camera
 * so the bottle fills ~74% of viewer height with ~13% padding on resize.
 */
function AutoFitCamera({
  targetGroupRef,
  preset,
  exploded,
  resetTick,
  zoomEnabled,
}: {
  targetGroupRef: React.RefObject<THREE.Group | null>;
  preset: ViewPreset;
  exploded: boolean;
  resetTick: number;
  zoomEnabled: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 0.15, 6.2));
  const targetLook = useRef(new THREE.Vector3(0, 0.08, 0));
  const animating = useRef(true);

  useEffect(() => {
    const group = targetGroupRef.current;
    if (!group) return;

    const box = new THREE.Box3().setFromObject(group);
    const boxSize = new THREE.Vector3();
    const boxCenter = new THREE.Vector3();
    box.getSize(boxSize);
    box.getCenter(boxCenter);

    const persp = camera as THREE.PerspectiveCamera;
    const fovRad = THREE.MathUtils.degToRad(persp.fov || 36);
    const aspect = size.width / Math.max(1, size.height);

    // Reserve extra vertical headroom when Exploded View lifts the white pump
    const effectiveHeight = boxSize.y + (exploded ? 0.56 : 0);
    const fitH = (effectiveHeight / 0.72) / (2 * Math.tan(fovRad / 2));
    const fitW = (boxSize.x / 0.55) / (2 * Math.tan(fovRad / 2) * aspect);
    const dist = Math.max(fitH, fitW, 5.4);

    if (controlsRef.current) {
      controlsRef.current.minDistance = dist * 0.72;
      controlsRef.current.maxDistance = dist * 1.45;
    }

    targetLook.current.set(
      boxCenter.x,
      boxCenter.y + (exploded ? 0.16 : 0.08),
      boxCenter.z
    );
    desiredPos.current.set(
      boxCenter.x,
      boxCenter.y + (exploded ? 0.22 : 0.1),
      preset === "front" ? dist : -dist
    );
    animating.current = true;
  }, [camera, exploded, preset, resetTick, size.height, size.width, targetGroupRef]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    camera.position.lerp(desiredPos.current, Math.min(1, delta * 5.5));
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, Math.min(1, delta * 5.5));
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.04) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={zoomEnabled}
      minDistance={4.2}
      maxDistance={9.0}
      minPolarAngle={Math.PI / 3}
      maxPolarAngle={Math.PI / 1.85}
      rotateSpeed={0.72}
      zoomSpeed={0.65}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

export function ProductStudio() {
  const bottleGroupRef = useRef<THREE.Group | null>(null);
  const [preset, setPreset] = useState<ViewPreset>("front");
  const [exploded, setExploded] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [resetTick, setResetTick] = useState(0);
  const [zoomEnabled, setZoomEnabled] = useState(false);

  const selectedBenefit = PRODUCT_BENEFITS.find((b) => b.id === activeHotspot);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Interactive 3D Stage */}
      <div className="lg:col-span-7 relative">
        <div
          onPointerDown={() => setZoomEnabled(true)}
          onPointerLeave={() => setZoomEnabled(false)}
          className="relative h-[46svh] min-h-[280px] max-h-[460px] sm:h-[580px] sm:max-h-none w-full overflow-hidden rounded-[2px] border border-deep-burgundy/12 bg-gradient-to-b from-pearl-white via-[#FAF3ED] to-warm-ivory"
        >
          <Canvas
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.15, 6.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.85} />
            <directionalLight
              position={[3.5, 5, 4]}
              intensity={1.1}
              color="#fff6ec"
              castShadow
            />
            <directionalLight
              position={[-3.5, 2.5, -2.5]}
              intensity={0.55}
              color="#f4c9d8"
            />
            <Suspense fallback={null}>
              <Environment resolution={128}>
                <Lightformer
                  form="rect"
                  intensity={1.5}
                  color="#fff8f0"
                  scale={[5, 8, 1]}
                  position={[4, 2, 3]}
                  target={[0, 0, 0]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.1}
                  color="#f4c9d8"
                  scale={[5, 6, 1]}
                  position={[-4, 1, -2]}
                  target={[0, 0, 0]}
                />
              </Environment>

              <GloraBottleMesh
                groupRef={bottleGroupRef}
                exploded={exploded}
                showHotspots={showHotspots}
                activeHotspot={activeHotspot}
                onSelectHotspot={setActiveHotspot}
              />

              <ContactShadows
                position={[0, -1.46, 0]}
                opacity={0.32}
                scale={5.2}
                blur={2.4}
                far={3.5}
                color="#290B16"
              />
            </Suspense>

            <AutoFitCamera
              targetGroupRef={bottleGroupRef}
              preset={preset}
              exploded={exploded}
              resetTick={resetTick}
              zoomEnabled={zoomEnabled}
            />
          </Canvas>

          <div className="pointer-events-none absolute top-4 left-4 text-xs uppercase tracking-[0.18em] text-deep-burgundy/65">
            Drag to rotate · {zoomEnabled ? "Scroll to zoom" : "Click viewer to enable zoom"}
          </div>
        </div>
      </div>

      {/* Studio Controls Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <p className="text-eyebrow text-glora-magenta mb-3">
            Interactive 3D Studio
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-deep-burgundy">
            {PRODUCT_INFO.name}
          </h3>
          <p className="text-editorial-body text-deep-burgundy/80 mt-3">
            Inspect the transparent rounded-shoulder vessel, white dispensing
            pump, and label geometry under soft studio lighting.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setPreset("front")}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border rounded-[2px] transition-colors cursor-pointer ${
                preset === "front"
                  ? "border-deep-burgundy bg-deep-burgundy text-pearl-white"
                  : "border-deep-burgundy/25 text-deep-burgundy hover:border-deep-burgundy"
              }`}
            >
              Front View
            </button>
            <button
              type="button"
              onClick={() => setPreset("back")}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border rounded-[2px] transition-colors cursor-pointer ${
                preset === "back"
                  ? "border-deep-burgundy bg-deep-burgundy text-pearl-white"
                  : "border-deep-burgundy/25 text-deep-burgundy hover:border-deep-burgundy"
              }`}
            >
              Back View
            </button>
            <button
              type="button"
              onClick={() => setExploded((e) => !e)}
              aria-pressed={exploded}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border rounded-[2px] transition-colors cursor-pointer ${
                exploded
                  ? "border-glora-magenta bg-glora-magenta text-pearl-white"
                  : "border-deep-burgundy/25 text-deep-burgundy hover:border-glora-magenta"
              }`}
            >
              {exploded ? "Reassemble" : "Exploded View"}
            </button>
            <button
              type="button"
              onClick={() => setShowHotspots((s) => !s)}
              aria-pressed={showHotspots}
              className="px-4 py-2.5 text-xs uppercase tracking-[0.18em] border border-deep-burgundy/25 text-deep-burgundy hover:border-deep-burgundy rounded-[2px] transition-colors cursor-pointer"
            >
              {showHotspots ? "Hide Pins" : "Show Pins"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPreset("front");
                setExploded(false);
                setActiveHotspot(null);
                setZoomEnabled(false);
                setResetTick((t) => t + 1);
              }}
              className="px-4 py-2.5 text-xs uppercase tracking-[0.18em] border border-champagne text-deep-burgundy hover:bg-champagne/25 rounded-[2px] transition-colors cursor-pointer"
            >
              Reset View
            </button>
          </div>

          <div className="mt-7 min-h-[96px] border-t border-deep-burgundy/12 pt-5">
            {selectedBenefit ? (
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-glora-magenta">
                  {selectedBenefit.subtitle}
                </p>
                <p className="font-serif text-2xl text-deep-burgundy mt-0.5">
                  {selectedBenefit.title}
                </p>
                <p className="text-base text-deep-burgundy/80 mt-1.5 leading-relaxed">
                  {selectedBenefit.description}
                </p>
              </div>
            ) : (
              <p className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/65">
                {PRODUCT_INFO.tagline} · {PRODUCT_INFO.volumeLabel}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
