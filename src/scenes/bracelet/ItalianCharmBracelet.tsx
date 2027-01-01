import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { BrushedMetalTextureSet } from './brushedMetalTextures';
import type { CharmTextureAtlas, CharmType } from './charmTextures';

export interface CharmSlot {
  /** Offset from the front-most link facing the camera (e.g. -2, 0, +2) */
  offsetFromFront: number;
  type: CharmType;
}

export interface ItalianCharmBraceletProps {
  /** Number of interlocking modular links (18 for Putra, 16 for Salva) */
  linkCount?: number;
  /** Semi-major axis (X) of the oval wrist band */
  radiusX?: number;
  /** Semi-minor axis (Z) of the oval wrist band */
  radiusZ?: number;
  /** Band height (Y) — classic 9mm Italian charm proportion */
  bandHeight?: number;
  textures: BrushedMetalTextureSet;
  charmAtlas: CharmTextureAtlas;
  /** Custom raised enamel charms placed on specific front links */
  charms?: CharmSlot[];
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Subtle idle floating phase offset */
  floatPhase?: number;
  reducedMotion?: boolean;
  /** Visual highlight when individually focused or hovered */
  isHighlighted?: boolean;
  onSelect?: () => void;
}

/**
 * Creates a domed rectangular outer face plate geometry for a single Italian
 * charm link with crisp beveled shoulders.
 */
function createOuterLinkFaceGeometry(
  linkWidth: number,
  bandHeight: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const hw = linkWidth * 0.485;
  const hh = bandHeight * 0.365;
  const r = Math.min(hw, hh) * 0.18;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.42,
    bevelSize: linkWidth * 0.032,
    bevelSegments: 3,
    curveSegments: 8,
  });

  geom.center();
  return geom;
}

/**
 * Procedural 3D model of Putra & Salva's real Polished Chrome Stainless Steel
 * Italian Charm Bracelets with raised circular enamel charms.
 */
export function ItalianCharmBracelet({
  linkCount = 18,
  radiusX = 1.48,
  radiusZ = 1.24,
  bandHeight = 0.44,
  textures,
  charmAtlas,
  charms = [],
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  floatPhase = 0,
  reducedMotion = false,
  isHighlighted = false,
  onSelect,
}: ItalianCharmBraceletProps) {
  const groupRef = useRef<THREE.Group | null>(null);

  // Compute exact link chord length & arc-length transforms around the elliptical band
  const linkData = useMemo(() => {
    const h = Math.pow(radiusX - radiusZ, 2) / Math.pow(radiusX + radiusZ, 2);
    const perimeter =
      Math.PI *
      (radiusX + radiusZ) *
      (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));

    const linkWidth = (perimeter / linkCount) * 0.92;

    const samples = 360;
    const cumLengths: number[] = [0];
    const pts: Array<{ x: number; z: number; tx: number; tz: number }> = [];

    for (let i = 0; i <= samples; i++) {
      // Start parameterization at +Z (front facing camera) so index 0 is front-center
      const t = Math.PI / 2 - (i / samples) * Math.PI * 2;
      const x = Math.cos(t) * radiusX;
      const z = Math.sin(t) * radiusZ;
      const tx = -Math.sin(t) * radiusX;
      const tz = Math.cos(t) * radiusZ;
      pts.push({ x, z, tx, tz });
      if (i > 0) {
        const dx = x - pts[i - 1].x;
        const dz = z - pts[i - 1].z;
        cumLengths.push(cumLengths[i - 1] + Math.hypot(dx, dz));
      }
    }

    const totalLen = cumLengths[cumLengths.length - 1];
    const transforms: Array<{
      pos: [number, number, number];
      rotY: number;
    }> = [];

    for (let i = 0; i < linkCount; i++) {
      const targetDist = (i / linkCount) * totalLen;
      let idx = 0;
      while (idx < cumLengths.length - 2 && cumLengths[idx + 1] < targetDist) {
        idx++;
      }
      const segLen = Math.max(0.0001, cumLengths[idx + 1] - cumLengths[idx]);
      const frac = (targetDist - cumLengths[idx]) / segLen;
      const p0 = pts[idx];
      const p1 = pts[idx + 1];

      const x = p0.x + (p1.x - p0.x) * frac;
      const z = p0.z + (p1.z - p0.z) * frac;
      const tx = p0.tx + (p1.tx - p0.tx) * frac;
      const tz = p0.tz + (p1.tz - p0.tz) * frac;

      // Outward normal facing away from bracelet center (+Z for front link)
      const rotY = Math.atan2(tx, tz) + Math.PI / 2;
      transforms.push({ pos: [x, 0, z], rotY });
    }

    return { linkWidth, transforms };
  }, [linkCount, radiusX, radiusZ]);

  // Map link indices to custom charms (index 0 = front-center link facing camera)
  const charmByLinkIndex = useMemo(() => {
    const map = new Map<number, CharmType>();
    for (const slot of charms) {
      const idx =
        ((slot.offsetFromFront % linkCount) + linkCount) % linkCount;
      map.set(idx, slot.type);
    }
    return map;
  }, [charms, linkCount]);

  // Shared geometries for modular links + circular raised charm medallions
  const geometries = useMemo(() => {
    const lw = linkData.linkWidth;
    const outerFace = createOuterLinkFaceGeometry(lw, bandHeight, 0.048);
    const sideRail = new THREE.BoxGeometry(lw * 0.98, bandHeight * 0.145, 0.115);
    const innerPlate = new THREE.BoxGeometry(lw * 0.94, bandHeight * 0.86, 0.036);
    const hingePin = new THREE.BoxGeometry(lw * 1.07, bandHeight * 0.56, 0.044);

    // Raised circular charm bezel + glossy enamel cap matching Putra's photo
    const charmRadius = Math.min(lw * 0.38, bandHeight * 0.39);
    const charmBezel = new THREE.CylinderGeometry(
      charmRadius,
      charmRadius * 1.04,
      0.042,
      36
    );
    charmBezel.rotateX(Math.PI / 2);

    const charmDisc = new THREE.CircleGeometry(charmRadius * 0.94, 36);

    return { outerFace, sideRail, innerPlate, hingePin, charmBezel, charmDisc };
  }, [linkData.linkWidth, bandHeight]);

  // Mirror-polished chrome stainless steel + glossy enamel charm materials
  const materials = useMemo(() => {
    const chromeFace = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef1f4'),
      metalness: 1.0,
      roughness: 0.13,
      roughnessMap: textures.roughnessMap,
      bumpMap: textures.bumpMap,
      bumpScale: 0.0016,
      clearcoat: 0.92,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.65,
    });

    const mirrorChromeRail = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7f9fb'),
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.9,
    });

    const innerStampedSteel = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d8dce0'),
      metalness: 0.94,
      roughness: 0.24,
      bumpMap: textures.innerStampBumpMap,
      bumpScale: 0.006,
      envMapIntensity: 1.25,
    });

    const recessedHinge = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#7f848c'),
      metalness: 0.92,
      roughness: 0.32,
      envMapIntensity: 0.95,
    });

    const charmMaterials: Record<CharmType, THREE.MeshPhysicalMaterial> = {
      gemini: new THREE.MeshPhysicalMaterial({
        map: charmAtlas.map.gemini,
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
      }),
      'letter-S': new THREE.MeshPhysicalMaterial({
        map: charmAtlas.map['letter-S'],
        roughness: 0.14,
        metalness: 0.1,
        clearcoat: 0.92,
        clearcoatRoughness: 0.06,
      }),
      'letter-P': new THREE.MeshPhysicalMaterial({
        map: charmAtlas.map['letter-P'],
        roughness: 0.14,
        metalness: 0.1,
        clearcoat: 0.92,
        clearcoatRoughness: 0.06,
      }),
      'miles-morales': new THREE.MeshPhysicalMaterial({
        map: charmAtlas.map['miles-morales'],
        roughness: 0.1,
        metalness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      }),
      'spider-gwen': new THREE.MeshPhysicalMaterial({
        map: charmAtlas.map['spider-gwen'],
        roughness: 0.12,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      }),
    };

    return {
      chromeFace,
      mirrorChromeRail,
      innerStampedSteel,
      recessedHinge,
      charmMaterials,
    };
  }, [textures, charmAtlas]);

  // Dispose geometries & materials cleanly on unmount
  useEffect(() => {
    return () => {
      geometries.outerFace.dispose();
      geometries.sideRail.dispose();
      geometries.innerPlate.dispose();
      geometries.hingePin.dispose();
      geometries.charmBezel.dispose();
      geometries.charmDisc.dispose();
      materials.chromeFace.dispose();
      materials.mirrorChromeRail.dispose();
      materials.innerStampedSteel.dispose();
      materials.recessedHinge.dispose();
      Object.values(materials.charmMaterials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  // Subtle floating poise
  useFrame((state) => {
    const g = groupRef.current;
    if (!g || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    g.position.y = position[1] + Math.sin(t * 0.85 + floatPhase) * 0.035;
  });

  const railOffsetY = bandHeight * 0.425;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={isHighlighted ? 1.03 : 1}
      onClick={(e) => {
        if (onSelect) {
          e.stopPropagation();
          onSelect();
        }
      }}
    >
      {linkData.transforms.map((t, index) => {
        const charmType = charmByLinkIndex.get(index);
        return (
          <group key={index} position={t.pos} rotation={[0, t.rotY, 0]}>
            {/* Outer domed mirror-chrome stainless steel link face */}
            <mesh
              geometry={geometries.outerFace}
              material={materials.chromeFace}
              position={[0, 0, 0.044]}
              castShadow
              receiveShadow
            />

            {/* Top & bottom mirror-polished chamfered side rails */}
            <mesh
              geometry={geometries.sideRail}
              material={materials.mirrorChromeRail}
              position={[0, railOffsetY, 0.015]}
              castShadow
            />
            <mesh
              geometry={geometries.sideRail}
              material={materials.mirrorChromeRail}
              position={[0, -railOffsetY, 0.015]}
              castShadow
            />

            {/* Inner brushed backing plate with debossed "STAINLESS STEEL" hallmark */}
            <mesh
              geometry={geometries.innerPlate}
              material={materials.innerStampedSteel}
              position={[0, 0, -0.042]}
              receiveShadow
            />

            {/* Recessed spring-loaded interlocking connector bar */}
            <mesh
              geometry={geometries.hingePin}
              material={materials.recessedHinge}
              position={[0, 0, -0.008]}
            />

            {/* Optional raised circular enamel charm medallion */}
            {charmType && (
              <group position={[0, 0, 0.086]}>
                <mesh
                  geometry={geometries.charmBezel}
                  material={materials.mirrorChromeRail}
                  castShadow
                />
                <mesh
                  geometry={geometries.charmDisc}
                  material={materials.charmMaterials[charmType]}
                  position={[0, 0, 0.022]}
                />
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
