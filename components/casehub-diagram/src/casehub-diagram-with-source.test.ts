import { describe, it, expect } from 'vitest';
import './casehub-diagram-with-source.js';

describe('casehub-diagram-with-source', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('casehub-diagram-with-source')).toBeDefined();
  });

  it('has ARIA role and label', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-label')).toBe('Case diagram with YAML source editor');

    el.remove();
  });

  it('renders a pages-diagram-source-shell', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell');
    expect(shell).toBeTruthy();

    el.remove();
  });

  it('renders a casehub-diagram inside the shell', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const diagram = el.shadowRoot?.querySelector('casehub-diagram');
    expect(diagram).toBeTruthy();

    el.remove();
  });

  it('passes yaml property to diagram', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    el.yaml = 'name: test';
    document.body.appendChild(el);
    await el.updateComplete;

    const diagram = el.shadowRoot?.querySelector('casehub-diagram') as any;
    expect(diagram?.yaml).toBe('name: test');

    el.remove();
  });

  it('defaults showEditor to true', async () => {
    const el = document.createElement('casehub-diagram-with-source') as any;
    document.body.appendChild(el);
    await el.updateComplete;

    const shell = el.shadowRoot?.querySelector('pages-diagram-source-shell') as any;
    expect(shell?.showEditor).toBe(true);

    el.remove();
  });
});
