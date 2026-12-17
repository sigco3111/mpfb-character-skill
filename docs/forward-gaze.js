// MPFB's visible eye surfaces are recessed, which makes fixed irises appear
// to follow the camera (the hollow-face effect). Turn each recessed center
// into a shallow convex dome in bind space. Keep the iris UVs and skinning.
export function fixForwardGaze(mesh) {
  const material = mesh.material;
  if (material?.name !== 'Eyes - sclera and brown iris') return;
  const geometry = mesh.geometry;
  const source = geometry.getAttribute('position');
  const index = geometry.getIndex();
  if (!source || !index || index.count === 0) return;

  // The primitive shares position buffers with the body; only use its indices.
  const vertices = new Set();
  for (let i = 0; i < index.count; i++) vertices.add(index.getX(i));
  let minX = Infinity, maxX = -Infinity;
  for (const i of vertices) {
    minX = Math.min(minX, source.getX(i));
    maxX = Math.max(maxX, source.getX(i));
  }
  const midX = (minX + maxX) / 2;
  const sideOf = (i) => source.getX(i) < midX ? 0 : 1;
  const depth = [[Infinity, -Infinity], [Infinity, -Infinity]];
  for (const i of vertices) {
    const bounds = depth[sideOf(i)];
    const z = source.getZ(i);
    bounds[0] = Math.min(bounds[0], z);
    bounds[1] = Math.max(bounds[1], z);
  }
  if (depth.some(([min, max]) => !(max > min))) return;

  const position = source.clone();
  const rim = depth.map(([min, max]) => min + 0.53 * (max - min));
  for (const i of vertices) {
    const z = source.getZ(i);
    const r = rim[sideOf(i)];
    if (z < r) position.setZ(i, 2 * r - z);
  }
  geometry.setAttribute('position', position);
  geometry.deleteAttribute('normal');
  geometry.computeVertexNormals();
  geometry.boundingBox = null;
  geometry.boundingSphere = null;
  material.roughness = 0.85;
}
