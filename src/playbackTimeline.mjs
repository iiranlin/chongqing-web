export function getPlaybackFrameIndex(progress, frameCount) {
  if (frameCount <= 1) {
    return 0;
  }

  const safeProgress = Math.min(1, Math.max(0, progress));
  return Math.min(frameCount - 1, Math.floor(safeProgress * frameCount));
}
