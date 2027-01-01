import type * as THREE from 'three';

/**
 * Safely checks whether WebGL is supported in the current browser context.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Returns a clamped DPR range tailored to device tier so mobile GPUs stay smooth.
 */
export function getOptimalDpr(isMobile: boolean): [number, number] {
  return isMobile ? [1, 1.5] : [1, 2];
}

/**
 * Recursively disposes Three.js geometries, materials, and textures on unmount.
 */
export function disposeThreeObject(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const materials = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value && typeof value === 'object' && 'isTexture' in value) {
            (value as THREE.Texture).dispose();
          }
        }
        material.dispose();
      }
    }
  });
}
