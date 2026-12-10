import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

test('every template links its requested action to the training site', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: templates } = await server.ssrLoadModule('/src/pages/GenerateEmail/emailTemplates.jsx');
    for (const template of templates) {
      const fields = Object.fromEntries(template.fields.map(({ name, value }) => [name, value]));
      const html = renderToStaticMarkup(createElement(() => template.body(fields)));
      const action = fields.action ?? fields.task;
      assert.ok(
        html.includes(`<a href="https://seanlepage.github.io/phishy-business/?from=email"><strong>${action}</strong></a>`),
        `${template.id} should link its action`,
      );
    }
  } finally {
    await server.close();
  }
});
