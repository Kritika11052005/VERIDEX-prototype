import * as THREE from "three";

export const createNode = (data: any) => {
  const radius = Math.max(0.8, Math.min(3, data.volume / 300000));
  const geometry = new THREE.SphereGeometry(radius, 16, 16);
  
  let color = "#4a6a8a"; // Default vendor
  if (data.type === "flagged") color = "#ff3b5c";
  if (data.type === "offshore") color = "#ff9500";
  if (data.type === "subsidiary") color = "#1a3a5c";

  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    metalness: 0.1,
    roughness: 0.5,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.2
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(data.position[0], data.position[1], data.position[2]);
  mesh.userData = data;

  // Add light to flagged nodes
  if (data.type === "flagged") {
    const light = new THREE.PointLight(0xff3b5c, 1, 10);
    mesh.add(light);
  }

  return mesh;
};

export const createEdge = (v1: THREE.Vector3, v2: THREE.Vector3, isFlagged = false) => {
  const geometry = new THREE.BufferGeometry().setFromPoints([v1, v2]);
  const material = new THREE.LineBasicMaterial({
    color: isFlagged ? 0x00c8ff : 0xe8f4ff, // White/Bright for normal, Cyan for flagged
    opacity: isFlagged ? 0.8 : 0.2,
    transparent: true,
  });
  return new THREE.Line(geometry, material);
};

export const createFlowParticle = (isFlagged = false) => {
  const geometry = new THREE.SphereGeometry(0.2, 8, 8);
  const material = new THREE.MeshBasicMaterial({
    color: isFlagged ? 0x00c8ff : 0xffffff,
    transparent: true,
    opacity: 0.8
  });
  return new THREE.Mesh(geometry, material);
};
