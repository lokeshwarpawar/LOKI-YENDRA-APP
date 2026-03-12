/**
 * Calculates visibility/blind spots for a camera on a grid.
 * @param {Array<Array<number>>} grid - 0: Empty, 1: Wall
 * @param {Object} camera - {x, y, angle, fov, range}
 * @returns {Array<Array<number>>} - 0: Blind, 1: Visible, 2: Wall
 */
function calculateVisibility(grid, camera) {
  const rows = grid.length;
  const cols = grid[0].length;
  const result = grid.map(row => row.map(cell => (cell === 1 ? 2 : 0)));

  const startAngle = camera.angle - camera.fov / 2;
  const endAngle = camera.angle + camera.fov / 2;

  // Precision of rays (number of rays to cast)
  const raySteps = camera.fov * 2; 

  for (let i = 0; i <= raySteps; i++) {
    const currentAngle = startAngle + (i / raySteps) * camera.fov;
    const rad = (currentAngle * Math.PI) / 180;

    // Cast a ray up to the camera's range
    for (let dist = 0; dist < camera.range; dist += 0.5) {
      const rx = Math.round(camera.x + Math.cos(rad) * dist);
      const ry = Math.round(camera.y + Math.sin(rad) * dist);

      if (rx < 0 || rx >= cols || ry < 0 || ry >= rows) break;
      
      // If ray hits a wall, stop this ray
      if (grid[ry][rx] === 1) break;

      // Mark as visible
      result[ry][rx] = 1;
    }
  }

  return result;
}
module.exports = { calculateVisibility };
