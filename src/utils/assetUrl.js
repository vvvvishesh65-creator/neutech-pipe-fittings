export function assetUrl(path) {
  if (!path || typeof path !== 'string') return path;
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('/')) {
    return `${base}${path.slice(1)}`;
  }
  return path;
}
