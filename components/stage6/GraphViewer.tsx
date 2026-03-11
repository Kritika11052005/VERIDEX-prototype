/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MOCK_DATA } from "@/lib/mockData";
import { createNode, createEdge, createFlowParticle } from "@/lib/graphHelpers";
import { gsap } from "gsap";

interface GraphViewerProps {
  highlightedPatternId: number | null;
}

export default function GraphViewer({ highlightedPatternId }: GraphViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameIdRef = useRef<number | null>(null);
  const nodesGroup = useRef<THREE.Group>(new THREE.Group());
  const edgesGroup = useRef<THREE.Group>(new THREE.Group());
  const flowsGroup = useRef<THREE.Group>(new THREE.Group());
  const flowData = useRef<{ mesh: THREE.Mesh, v1: THREE.Vector3, v2: THREE.Vector3, progress: number, speed: number }[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // WAIT FOR DIMENSIONS
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02060d);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 80);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;

    // LIGHTING
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const pointLight = new THREE.PointLight(0x00c8ff, 2);
    pointLight.position.set(50, 50, 50);
    scene.add(pointLight);

    // CLEAR GROUPS
    nodesGroup.current.clear();
    edgesGroup.current.clear();
    flowsGroup.current.clear();
    flowData.current = [];

    // ADD NODES
    MOCK_DATA.graphNodes.forEach((nodeData) => {
      const nodeMesh = createNode(nodeData);
      nodesGroup.current.add(nodeMesh);

      // Animate entry
      gsap.from(nodeMesh.scale, {
        x: 0, y: 0, z: 0,
        duration: 0.8,
        ease: "back.out(2)",
        delay: Math.random() * 0.5
      });
    });
    scene.add(nodesGroup.current);

    // ADD EDGES & FLOWS
    MOCK_DATA.graphNodes.forEach((nodeData) => {
      nodeData.connections.forEach((targetId) => {
        const targetNode = MOCK_DATA.graphNodes.find(n => n.id === targetId);
        if (targetNode) {
          const v1 = new THREE.Vector3(...nodeData.position);
          const v2 = new THREE.Vector3(...targetNode.position);
          const isFlagged = nodeData.type === 'flagged' && targetNode.type === 'flagged';
          const edge = createEdge(v1, v2, isFlagged);
          edgesGroup.current.add(edge);

          // Add flowing particles (2 per edge for more life)
          for (let i = 0; i < 2; i++) {
            const particle = createFlowParticle(isFlagged);
            flowsGroup.current.add(particle);
            flowData.current.push({
              mesh: particle,
              v1,
              v2,
              progress: Math.random(),
              speed: 0.002 + Math.random() * 0.005
            });
          }
        }
      });
    });
    scene.add(edgesGroup.current);
    scene.add(flowsGroup.current);

    // ANIMATION LOOP
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      controls.update();

      // Update flow particles
      flowData.current.forEach(f => {
        f.progress += f.speed;
        if (f.progress > 1) f.progress = 0;
        f.mesh.position.lerpVectors(f.v1, f.v2, f.progress);
        
        // Pulse effect
        const s = 1 + Math.sin(Date.now() * 0.01) * 0.2;
        f.mesh.scale.set(s, s, s);
      });

      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      const { width, height } = entries[0].contentRect;
      if (width === 0 || height === 0) return;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update highlights when pattern changes
  useEffect(() => {
    const pattern = MOCK_DATA.patterns.find(p => p.id === highlightedPatternId);

    nodesGroup.current.children.forEach((child: any) => {
      const isPartOfPattern = pattern?.accounts.includes(child.userData.id);
      if (highlightedPatternId && isPartOfPattern) {
        gsap.to(child.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.3, repeat: -1, yoyo: true });
        child.material.emissive = new THREE.Color(child.userData.type === 'flagged' ? 0xff3b5c : 0x00c8ff);
        child.material.emissiveIntensity = 0.5;
      } else {
        gsap.killTweensOf(child.scale);
        gsap.to(child.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
        if (child.material) {
          child.material.emissive = new THREE.Color(0x000000);
        }
      }
    });
  }, [highlightedPatternId]);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
