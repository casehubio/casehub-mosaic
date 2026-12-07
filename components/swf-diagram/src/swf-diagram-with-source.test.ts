import { describe, it, expect } from 'vitest';
import './swf-diagram-with-source.js';

describe('swf-diagram-with-source', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('swf-diagram-with-source')).toBeDefined();
  });

  it('has ARIA role and label', async () => {
    const el = document.createElement('swf-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('SWF diagram with YAML source editor');

    el.remove();
  });

  it('renders a pages-diagram-source-shell', async () => {
    const el = document.createElement('swf-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell');
    expect(shell).toBeTruthy();

    el.remove();
  });

  it('renders a swf-diagram inside the shell', async () => {
    const el = document.createElement('swf-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const diagram = el.shadowRoot?.querySelector('swf-diagram');
    expect(diagram).toBeTruthy();

    el.remove();
  });

  it('defaults showEditor to true', async () => {
    const el = document.createElement('swf-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell') as any;
    expect(shell?.showEditor).toBe(true);

    el.remove();
  });
});
