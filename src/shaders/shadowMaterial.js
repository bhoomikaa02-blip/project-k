import * as THREE from 'three';

export function createShadowMaterial() {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1a1a1a), // Dark steel/onyx base
    emissive: new THREE.Color(0xff0000), // Lethal Red emissive
    emissiveIntensity: 0.5, // Subtle red glow for eyes/accents
    roughness: 0.15, // Polished armor reflection
    metalness: 0.95, // High metallic feel
    side: THREE.DoubleSide
  });
}
