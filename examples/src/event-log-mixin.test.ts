import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { EventLogMixin } from './event-log-mixin.js';

@customElement('test-event-log-host')
class TestHost extends EventLogMixin(LitElement) {
  override render() {
    return html`<div>${this.renderEventLog()}</div>`;
  }
}

describe('EventLogMixin', () => {
  let el: TestHost;

  beforeEach(async () => {
    el = document.createElement('test-event-log-host') as TestHost;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => { document.body.innerHTML = ''; });

  it('starts with empty log', () => {
    expect(el._eventLog).toEqual([]);
  });

  it('logs events with timestamp', () => {
    el._logEvent('test message');
    expect(el._eventLog).toHaveLength(1);
    expect(el._eventLog[0]).toContain('test message');
  });

  it('keeps only last 10 entries', () => {
    for (let i = 0; i < 15; i++) el._logEvent(`msg-${i}`);
    expect(el._eventLog).toHaveLength(10);
    expect(el._eventLog[0]).toContain('msg-14');
  });

  it('renders nothing when empty', async () => {
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.event-log')).toBeNull();
  });

  it('renders log when populated', async () => {
    el._logEvent('visible');
    await el.updateComplete;
    const log = el.shadowRoot!.querySelector('.event-log');
    expect(log).toBeTruthy();
    expect(log!.textContent).toContain('visible');
  });
});
