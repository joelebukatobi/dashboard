import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const scss = readFileSync(
  path.resolve(import.meta.dirname, '../../../scss/admin/components/organisms/_widgets.scss'),
  'utf8',
);

// A long post title or slug must wrap inside the Top Posts widget instead of
// pushing the views and trend columns out of their space.
describe('top posts widget wrapping', () => {
  const block = scss.slice(scss.indexOf('.top-list {'));

  it('wraps the title and the slug instead of overflowing', () => {
    expect(block).toMatch(/& h6 \{[^}]*overflow-wrap:anywhere/);
    expect(block).toMatch(/& span \{[^}]*overflow-wrap:anywhere/);
    expect(block).not.toMatch(/& (h6|span) \{[^}]*\btruncate\b/);
  });

  it('lets the title group shrink and keeps the stats group fixed', () => {
    expect(block).toMatch(/& > div:first-child \{\s*@apply[^;]*\bmin-w-0\b/);
    expect(block).toMatch(/& > div:last-child \{\s*@apply[^;]*\bshrink-0\b/);
  });
});
