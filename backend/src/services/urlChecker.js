// Is the service up, and how fast does it answer? A GET (some apps refuse
// HEAD), the body is not read.
const checkUrl = async (url, timeout) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  const started = Date.now();

  try {
    const response = await fetch(url, { signal: controller.signal, redirect: 'follow' });
    response.body?.cancel().catch(() => {});
    return { status: response.ok ? 'online' : 'offline', ms: Date.now() - started };
  } catch {
    return { status: 'offline', ms: null };
  } finally {
    clearTimeout(timeoutId);
  }
};

module.exports = { checkUrl };
