export function lureHitsDebris(item, previousY, currentY, pond, lure) {
  const horizontalRadius = (lure.width * 0.8 + pond.width * 0.1) / (2 * pond.width);
  const verticalRadius = (lure.height * 0.8 + pond.width * 0.1) / (2 * pond.height);
  const itemY = (10 + item.depth * 0.75) / 100;

  return Math.abs(item.x - 0.5) < horizontalRadius
    && itemY >= Math.min(previousY, currentY) - verticalRadius
    && itemY <= Math.max(previousY, currentY) + verticalRadius;
}
