const field = id => document.getElementById(id).value;
const format = data => JSON.stringify(data, null, 2);
const actions = {
  parse: () => format(JSON.parse(field('source'))),
  iso: () => new Date(JSON.parse(field('date'))).toISOString(),
  export: () => Papa.unparse(JSON.parse(field('source')), { escapeFormulae: true }),
  import: () => {
    const parsed = Papa.parse(field('csv'), { header: true, skipEmptyLines: true });
    if (parsed.errors.length) throw new Error(parsed.errors[0].message);
    return format(parsed.data);
  },
  hash: async () => {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(field('text')));
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }
};
for (const [id, action] of Object.entries(actions)) {
  document.getElementById(id).addEventListener('click', async event => {
    const result = document.getElementById('result');
    try {
      result.textContent = event.target.textContent + '\n' + await action();
    } catch (error) {
      result.textContent = error.message;
    }
  });
}
