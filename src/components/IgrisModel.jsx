import React, { useRef, useEffect, useLayoutEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function IgrisModel() {
  const group = useRef();
  const { scene, animations } = useGLTF('/models/igris.glb');
  const { actions } = useAnimations(animations, group);
  const scrollOffset = useRef(0);

  useLayoutEffect(() => {
    if (scene) {
      console.log('--- RESTORING ORIGINAL MODEL ---');
      
      // 1. Force Visibility & Shadows (Keeping Original Materials)
      scene.traverse((child) => {
        if (child.isMesh || child.type === 'SkinnedMesh') {
          child.visible = true;
          child.castShadow = true;
          child.receiveShadow = true;
          child.frustumCulled = false;
          
          if (child.material) {
            child.material.transparent = false;
            child.material.opacity = 1;
            child.material.side = THREE.DoubleSide;
            // Ensure we can see the "actual color" even if lighting is low
            if (child.material.emissiveIntensity !== undefined) {
              child.material.emissiveIntensity = 0.1; 
            }
          }
        }
      });

      // 2. Absolute Manual Centering (No-Fail Version)
      const box = new THREE.Box3().setFromObject(scene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      
      console.log('Bounds:', { center, size });

      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 3.5 / (maxDim || 1);
      
      scene.scale.set(scale, scale, scale);
      // This math forces the model's center to local 0,0,0
      scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    }
  }, [scene]);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstAction = actions[Object.keys(actions)[0]];
      if (firstAction) firstAction.play();
    }
  }, [actions]);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      scrollOffset.current = current || 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    if (group.current) {
      const targetRotation = scrollOffset.current * Math.PI * 2;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotation, 0.05);
    }
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* 
        DEBUG MARKER: If you see this tiny white cube but not Igris, 
        then the model is either 100% transparent or has a scale of 0.
      */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.05]} />
        <meshBasicMaterial color="white" />
      </mesh>
      
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/models/igris.glb');
