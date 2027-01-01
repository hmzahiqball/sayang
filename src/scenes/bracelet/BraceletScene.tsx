import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { getOptimalDpr } from '@/lib/webgl';
import { createBrushedMetalTextures } from './brushedMetalTextures';
import { createCharmTextureAtlas } from './charmTextures';
import {
  ItalianCharmBracelet,
  type CharmSlot,
} from './ItalianCharmBracelet';

export type BraceletViewMode = 'together' | 'putra' | 'salva';

const PUTRA_CHARMS: CharmSlot[] = [
  { offsetFromFront: -2, type: 'gemini' },
  { offsetFromFront: 0, type: 'letter-S' },
  { offsetFromFront: 2, type: 'miles-morales' },
];

const SALVA_CHARMS: CharmSlot[] = [
  { offsetFromFront: -2, type: 'gemini' },
  { offsetFromFront: 0, type: 'letter-P' },
  { offsetFromFront: 2, type: 'spider-gwen' },
];

export interface BraceletSceneProps {
  viewMode: BraceletViewMode;
  autoRotate: boolean;
  resetCounter: number;
  zoomStep: number;
  isMobile: boolean;
  reducedMotion: boolean;
  onSelectView: (mode: BraceletViewMode) => void;
  onUserInteract?: () => void;
}

function CameraController({
  viewMode,
  resetCounter,
  zoomStep,
  autoRotate,
  isMobile,
  reducedMotion,
  onUserInteract,
}: {
  viewMode: BraceletViewMode;
  resetCounter: number;
  zoomStep: number;
  autoRotate: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onUserInteract?: () => void;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    const baseDist =
      viewMode === 'together'
        ? isMobile
          ? 8.8
          : 7.2
        : isMobile
          ? 4.6
          : 4.0;
    const dist = Math.max(2.7, Math.min(9.6, baseDist - zoomStep * 0.55));
    camera.position.set(0, dist * 0.28, dist);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [viewMode, resetCounter, zoomStep, isMobile, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom={!isMobile}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.72}
      minDistance={2.6}
      maxDistance={9.8}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI - 0.22}
      autoRotate={autoRotate && !reducedMotion}
      autoRotateSpeed={0.65}
      onStart={() => onUserInteract?.()}
    />
  );
}

function BraceletStageContent({
  viewMode,
  autoRotate,
  resetCounter,
  zoomStep,
  isMobile,
  reducedMotion,
  onSelectView,
  onUserInteract,
}: BraceletSceneProps) {
  const textures = useMemo(() => createBrushedMetalTextures(), []);
  const charmAtlas = useMemo(() => createCharmTextureAtlas(), []);

  useEffect(() => {
    return () => {
      textures.dispose();
      charmAtlas.dispose();
    };
  }, [textures, charmAtlas]);

  return (
    <>
      <color attach="background" args={['#ebe6dc']} />

      {/* Studio key & fill lights */}
      <ambientLight intensity={0.35} color="#faf7f0" />
      <directionalLight
        position={[4, 6, 6]}
        intensity={1.35}
        color="#ffffff"
        castShadow
      />
      <directionalLight
        position={[-5, 2, 4]}
        intensity={0.75}
        color="#e4e8ef"
      />

      {/* High-contrast luxury chrome studio environment (alternating bright softboxes & dark reflection bands) */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#d2d4d8']} />

        {/* Bright overhead & horizon chrome reflection strips */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#ffffff"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[16, 4.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ffffff"
          position={[-6, 1.5, 5]}
          rotation={[0, Math.PI / 3.5, 0]}
          scale={[6, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#f4f7fb"
          position={[6, 1.5, 5]}
          rotation={[0, -Math.PI / 3.5, 0]}
          scale={[6, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[0, 0.8, 7.5]}
          rotation={[0, Math.PI, 0]}
          scale={[10, 2.2, 1]}
        />

        {/* Crisp dark studio negative-fill stripes that give chrome its authentic liquid-mirror contrast */}
        <Lightformer
          form="rect"
          intensity={0.08}
          color="#0e0e10"
          position={[-2.6, 1.2, 6.2]}
          rotation={[0, Math.PI / 8, 0]}
          scale={[1.05, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.08}
          color="#0e0e10"
          position={[2.8, 1.0, 6.0]}
          rotation={[0, -Math.PI / 8, 0]}
          scale={[1.05, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.12}
          color="#161618"
          position={[0, -3.5, 4]}
          rotation={[-Math.PI / 2.4, 0, 0]}
          scale={[14, 3.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#ffffff"
          position={[0, 2, -6]}
          scale={[9, 9, 1]}
        />
      </Environment>

      {/* Exhibition Bracelets */}
      {viewMode === 'together' && (
        <group>
          {/* Putra's 18-link Chrome Italian Charm Bracelet (Gemini · S · Miles Morales) */}
          <ItalianCharmBracelet
            linkCount={18}
            radiusX={1.48}
            radiusZ={1.24}
            bandHeight={0.45}
            textures={textures}
            charmAtlas={charmAtlas}
            charms={PUTRA_CHARMS}
            position={[-1.68, 0.08, 0.16]}
            rotation={[0.34, 0.14, -0.08]}
            floatPhase={0}
            reducedMotion={reducedMotion}
            onSelect={() => onSelectView('putra')}
          />

          {/* Salva's 16-link Chrome Italian Charm Bracelet (Gemini · P · Spider-Gwen) */}
          <ItalianCharmBracelet
            linkCount={16}
            radiusX={1.34}
            radiusZ={1.12}
            bandHeight={0.42}
            textures={textures}
            charmAtlas={charmAtlas}
            charms={SALVA_CHARMS}
            position={[1.64, -0.06, -0.14]}
            rotation={[0.36, -0.14, 0.08]}
            floatPhase={Math.PI * 0.85}
            reducedMotion={reducedMotion}
            onSelect={() => onSelectView('salva')}
          />
        </group>
      )}

      {viewMode === 'putra' && (
        <ItalianCharmBracelet
          linkCount={18}
          radiusX={1.52}
          radiusZ={1.28}
          bandHeight={0.47}
          textures={textures}
          charmAtlas={charmAtlas}
          charms={PUTRA_CHARMS}
          position={[0, 0.02, 0]}
          rotation={[0.26, 0.08, -0.04]}
          floatPhase={0}
          reducedMotion={reducedMotion}
          isHighlighted
        />
      )}

      {viewMode === 'salva' && (
        <ItalianCharmBracelet
          linkCount={16}
          radiusX={1.38}
          radiusZ={1.16}
          bandHeight={0.44}
          textures={textures}
          charmAtlas={charmAtlas}
          charms={SALVA_CHARMS}
          position={[0, 0.02, 0]}
          rotation={[0.26, -0.08, 0.04]}
          floatPhase={Math.PI * 0.5}
          reducedMotion={reducedMotion}
          isHighlighted
        />
      )}

      {/* Soft grounded museum plinth shadow */}
      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.34}
        scale={10.5}
        blur={2.4}
        far={4}
        resolution={256}
        color="#1a1917"
      />

      <CameraController
        viewMode={viewMode}
        resetCounter={resetCounter}
        zoomStep={zoomStep}
        autoRotate={autoRotate}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        onUserInteract={onUserInteract}
      />
    </>
  );
}

export default function BraceletScene(props: BraceletSceneProps) {
  return (
    <Canvas
      dpr={getOptimalDpr(props.isMobile)}
      camera={{ fov: 35, near: 0.1, far: 40, position: [0, 2.0, 7.2] }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
    >
      <BraceletStageContent {...props} />
    </Canvas>
  );
}
