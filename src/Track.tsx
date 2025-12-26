import * as THREE from 'three'

// Create a more dramatic serpentine S-curve path
const basePoints = [
  { x: -8, y: -2, z: 0 },    // Start (bottom)
  { x: -4, y: -2, z: 0 },   // Bottom corridor
  { x: -1, y: 0, z: 0 },    // Transition up
  { x: 2, y: 2, z: 0 },     // Top corridor
  { x: 5, y: 2, z: 0 },     // Top corridor
  { x: 8, y: 0, z: 0 },     // Transition down
  { x: 11, y: -2, z: 0 }    // End (bottom)
]

export function getCurve(scale = 1) {
  const sx = scale * 1.2
  const sy = scale * 0.8
  const pts = basePoints.map((p) => new THREE.Vector3(p.x * sx, p.y * sy, p.z))
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4)
}

export const getTubeGeometry = (curve: THREE.CatmullRomCurve3, scale = 1) => {
  const radius = 0.08 * scale
  const segments = Math.max(100, Math.round(200 * scale))
  return new THREE.TubeGeometry(curve, segments, radius, 8, false)
}

export default function Track() {
  return null
}
