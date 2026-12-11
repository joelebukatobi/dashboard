import { describe, it, expect } from 'vitest';
import { sanitizeHtml } from '../../../src/utils/validators.js';

describe('sanitizeHtml', () => {
  it('strips script tags and event handlers', () => {
    const dirty = '<p onclick="alert(1)">Hi</p><script>alert(2)</script>';
    const clean = sanitizeHtml(dirty);
    expect(clean).toContain('<p');
    expect(clean).toContain('Hi');
    expect(clean).not.toContain('script');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('alert');
  });

  it('neutralizes javascript: URLs', () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).not.toMatch(/javascript:/i);
  });

  it('strips iframes', () => {
    expect(sanitizeHtml('<iframe src="https://evil.test"></iframe><p>ok</p>')).toBe('<p>ok</p>');
  });
});
