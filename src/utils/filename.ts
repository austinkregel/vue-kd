export function getExtensionIndex(name: string): number {
  const lastDot = name.lastIndexOf('.')
  if (lastDot <= 0) return -1
  return lastDot
}

export function trimUntitledFileName(name: string): string {
  return name.replace(/^Untitled\s*\d*\.?\w*$/, '').trim() || name
}
