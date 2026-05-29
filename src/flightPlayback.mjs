export function getFlightPlaybackDirection(direction) {
  const isReverse = direction < 0;

  return {
    isReverse,
    planeRotation: isReverse ? 180 : 0,
    gradientStart: isReverse ? '100%' : '0%',
    gradientEnd: isReverse ? '0%' : '100%',
    directionClass: isReverse ? 'is-reversing' : 'is-forward'
  };
}
