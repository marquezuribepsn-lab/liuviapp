import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'index.html'), 'utf8');

// Un cuadro (dialog) dentro de una pestaña oculta no se ve aunque se abra con showModal(): la pantalla queda trabada sin que se vea nada.
// Por eso los que se abren desde otra pestaña tienen que estar fuera de las secciones.
test('el cuadro de cliente nuevo está fuera de las pestañas (se abre también desde Ventas)', () => {
  const sections = [...html.matchAll(/<section id="(\w+)"[\s\S]*?<\/section>/g)].map((m) => ({ id: m[1], from: m.index, to: m.index + m[0].length }));
  const at = html.indexOf('<dialog id="cliDialog"');
  assert.ok(at > 0, 'existe el cuadro');
  assert.equal(sections.find((s) => at > s.from && at < s.to), undefined, 'cliDialog no puede estar dentro de una pestaña');
});
