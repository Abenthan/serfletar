import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stripRawHtml } from '../dist/services/markdown.js';

test('stripRawHtml conserva la sintaxis Markdown de imagenes con pie', () => {
  const input = 'Intro\n\n![Camion en ruta](/media/abc.webp "Pie de foto")\n\nCierre';
  const result = stripRawHtml(input);
  assert.match(result, /!\[Camion en ruta\]\(\/media\/abc\.webp "Pie de foto"\)/);
});

test('stripRawHtml elimina HTML crudo fuera de los bloques de codigo', () => {
  assert.equal(stripRawHtml('<img src="x">Texto'), 'Texto');
  assert.match(stripRawHtml('`<b>dentro</b>`'), /<b>dentro<\/b>/);
});
