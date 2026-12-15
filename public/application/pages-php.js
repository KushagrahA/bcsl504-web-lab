// GitHub Pages serves static files. Its copy runs the same PHP handler in WebAssembly.
if (location.pathname.startsWith('/bcsl504-web-lab/public/application/')) {
  const form = document.querySelector('form');
  const button = form.querySelector('button');
  const status = document.querySelector('#submission-status');
  let runtime;

  async function loadRuntime() {
    const [{ PhpWeb }, response] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/php-wasm@0.2.0/PhpWeb.mjs'),
      fetch('../../api/apply.php')
    ]);
    if (!response.ok) throw new Error('The PHP handler could not be loaded.');
    return { php: new PhpWeb({ autoTransaction: false }), source: await response.text() };
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Preparing the PHP confirmation…';
    try {
      runtime ??= loadRuntime();
      const { php, source } = await runtime;
      const formData = new FormData(form);
      const fields = Object.fromEntries(formData);
      delete fields['skills[]'];
      fields.skills = formData.getAll('skills[]');
      const json = JSON.stringify(fields);
      const hex = Array.from(new TextEncoder().encode(json), byte => byte.toString(16).padStart(2, '0')).join('');
      const opening = '<?php\ndeclare(strict_types=1);';
      if (!source.startsWith(opening)) throw new Error('Unexpected PHP handler format.');
      const request = "\n$_SERVER['REQUEST_METHOD'] = 'POST';\n$_POST = json_decode(hex2bin('" + hex + "'), true);\n";
      let html = '';
      const collect = event => { html += event.detail[0]; };
      php.addEventListener('output', collect);
      try {
        await php.run(opening + request + source.slice(opening.length));
      } finally {
        php.removeEventListener('output', collect);
      }
      if (!html.includes('<!doctype html>')) throw new Error('The PHP response was empty.');
      const result = document.querySelector('#php-result');
      result.srcdoc = html.replace('href="/application/workshop.css"', 'href="./workshop.css"')
        .replace('href="/application/"', 'href="./"');
      result.hidden = false;
      status.textContent = 'PHP confirmation ready.';
    } catch {
      runtime = undefined;
      status.textContent = 'The PHP runtime could not finish. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}
