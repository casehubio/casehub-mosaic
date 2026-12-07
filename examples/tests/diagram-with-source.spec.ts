import { test, expect } from '@playwright/test';

test.describe('casehub-diagram-with-source gallery page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/#case/casehub-diagram-with-source');
    await page.waitForTimeout(4000);
  });

  test('renders fully with correct ARIA and structure', async ({ page }) => {
    const result = await page.evaluate(() => {
      const shell = document.querySelector('agency-example-shell');
      if (!shell?.shadowRoot) return { step: 'no-shell' };

      const pageEl = shell.shadowRoot.querySelector('agency-example-casehub-diagram-with-source');
      if (!pageEl?.shadowRoot) return { step: 'no-page-element' };

      const withSource = pageEl.shadowRoot.querySelector('casehub-diagram-with-source');
      if (!withSource?.shadowRoot) return { step: 'no-with-source' };

      const diagramShell = withSource.shadowRoot.querySelector('pages-diagram-source-shell');
      if (!diagramShell?.shadowRoot) return { step: 'no-diagram-shell' };

      const editorPane = diagramShell.shadowRoot.querySelector('.editor-pane');
      const divider = diagramShell.shadowRoot.querySelector('[role="separator"]');
      const toggle = diagramShell.shadowRoot.querySelector('.editor-toolbar button');
      const slot = diagramShell.shadowRoot.querySelector('slot');
      const assigned = slot?.assignedElements?.() ?? [];
      const hasCasehubDiagram = assigned.some((el: Element) => el.tagName.toLowerCase() === 'casehub-diagram');

      return {
        step: 'ok',
        ariaLabel: withSource.getAttribute('aria-label'),
        ariaRole: withSource.getAttribute('role'),
        hasEditorPane: !!editorPane,
        editorHidden: editorPane?.hasAttribute('hidden') ?? true,
        hasDivider: !!divider,
        dividerOrientation: divider?.getAttribute('aria-orientation'),
        toggleAriaPressed: toggle?.getAttribute('aria-pressed'),
        toggleText: toggle?.textContent?.trim(),
        hasCasehubDiagram,
      };
    });

    expect(result.step).toBe('ok');
    expect(result.ariaLabel).toBe('Case diagram with YAML source editor');
    expect(result.ariaRole).toBe('region');
    expect(result.hasEditorPane).toBe(true);
    expect(result.editorHidden).toBe(false);
    expect(result.hasDivider).toBe(true);
    expect(result.dividerOrientation).toBe('vertical');
    expect(result.toggleAriaPressed).toBe('false');
    expect(result.toggleText).toContain('Read-only');
    expect(result.hasCasehubDiagram).toBe(true);
  });
});
