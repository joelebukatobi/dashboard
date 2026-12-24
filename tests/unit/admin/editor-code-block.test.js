import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');

// The inline Code button only wraps a selection in <code> inside its paragraph,
// so a pasted function ends up as several stacked blocks. CodeBlock gives one
// <pre><code> with real newlines. It has to be exported by the bundle entry
// (anything missing there is undefined at runtime), registered, and on the toolbar.
describe('editor code block', () => {
  it('is exported by the bundle entry', () => {
    expect(read('assets/js/entries/ckeditor.js')).toMatch(/^\s*CodeBlock,$/m);
  });

  for (const form of ['new', 'edit']) {
    describe(`posts/${form}.js`, () => {
      const src = read(`src/admin/templates/pages/posts/${form}.js`);

      it('takes CodeBlock from the bundle and registers it as a plugin', () => {
        expect(src).toMatch(/Code, CodeBlock, Plugin, ButtonView \} = CKEDITOR/);
        expect(src).toMatch(/plugins: \[[^\]]*\bCodeBlock\b/);
      });

      it('has a codeBlock toolbar button next to the inline code button', () => {
        expect(src).toContain("'code', 'codeBlock'");
      });

      it('configures the language list', () => {
        expect(src).toMatch(/codeBlock: \{\s*languages: \[/);
        expect(src).toContain("language: 'plaintext'");
      });
    });
  }
});
