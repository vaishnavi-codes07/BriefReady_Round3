const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
export const icon = name => `<svg class="icon" aria-hidden="true"><use href="/icons.svg#${name}"/></svg>`;
export const bee = (classes = '') => `<img class="${classes}" src="/bee.svg" alt="" width="65" height="56">`;
export const chip = (name, label = name) => `<span class="chip ${escape(name)}">${escape(label)}</span>`;
export const list = items => `<ul class="compact-list">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;

export async function api(action, { query, data } = {}) {
  const url = new URL(`/api/briefready/${action}`, location.origin);
  if (query) url.search = new URLSearchParams(query).toString();
  const response = await fetch(url, {
    cache: 'no-store', credentials: 'same-origin', signal: AbortSignal.timeout(48_000),
    ...(data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !Object.keys(result).length) {
    const error = new Error(result.error || 'The service couldn’t be reached. Please try again.');
    error.status = response.status;
    throw error;
  }
  return result;
}

export async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const input = document.createElement('textarea');
    input.value = value;
    input.className = 'sr-only';
    const previous = document.activeElement;
    document.body.append(input);
    input.select();
    const copied = document.execCommand('copy');
    input.remove();
    previous?.focus({ preventScroll: true });
    if (!copied) throw new Error('Couldn’t copy automatically. Select the text and copy it manually.');
  }
}

export const readableError = error => error.name === 'TimeoutError'
  ? 'That took longer than expected. Please try again or open the demo.'
  : error instanceof TypeError ? 'BriefReady couldn’t reach the service. Check your connection and retry.' : error.message;
