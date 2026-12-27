import app from '../server/app.js';

export default function handler(req, res) {
  try {
    const urlObj = new URL(req.url || '/', 'http://localhost');
    const originalPath = urlObj.searchParams.get('__path');
    if (originalPath) {
      urlObj.searchParams.delete('__path');
      const qs = urlObj.searchParams.toString();
      const normalized = originalPath.startsWith('/') ? originalPath : `/${originalPath}`;
      req.url = qs ? `${normalized}?${qs}` : normalized;
    }
  } catch {
    // Keep req.url as-is if URL parsing fails
  }
  return app(req, res);
}
