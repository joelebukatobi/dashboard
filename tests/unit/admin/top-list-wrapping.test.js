import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getTopPosts } from '../../../src/admin/templates/pages/dashboard.js';

const scss = readFileSync(
  path.resolve(import.meta.dirname, '../../../scss/admin/components/organisms/_widgets.scss'),
  'utf8',
);

// A long post title or slug must wrap inside the Top Posts widget instead of
// pushing the views and trend columns out, and the slug gets the full row
// under the title and stats so it takes as few lines as possible.
describe('top posts widget layout', () => {
  const block = scss.slice(scss.indexOf('.top-list {'), scss.indexOf('// MEDIA LIST'));

  it('wraps the title and the slug instead of overflowing', () => {
    expect(block).toMatch(/&__title \{[^}]*overflow-wrap:anywhere/);
    expect(block).toMatch(/&__slug \{[^}]*overflow-wrap:anywhere/);
    expect(block).not.toMatch(/&__(title|slug) \{[^}]*\btruncate\b/);
  });

  it('lays rows out as rank | title | stats with the slug spanning title and stats', () => {
    expect(block).toMatch(/&__item \{[^}]*lg:grid-cols-\[auto_minmax\(0,1fr\)_auto\]/);
    expect(block).toMatch(/&__slug \{[^}]*col-\[2\/-1\]/);
    expect(block).not.toMatch(/&__slug \{[^}]*col-span/);
    expect(block).toMatch(/&__stats \{[^}]*lg:col-start-3 lg:row-start-1/);
  });

  it('renders the title, slug and stats as direct grid children', () => {
    const html = getTopPosts([{ title: 'A post', slug: 'a-post', views: 3, trend: 'up', change: 5 }]);
    expect(html).toMatch(
      /top-list__item">\s*<span class="top-list__rank">1<\/span>\s*<h6 class="top-list__title">A post<\/h6>\s*<span class="top-list__slug">\/blog\/a-post<\/span>\s*<div class="top-list__stats">/,
    );
  });
});
