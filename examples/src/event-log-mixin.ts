import { html, nothing, type LitElement, type TemplateResult } from 'lit';
import { state } from 'lit/decorators.js';

type Constructor<T = {}> = new (...args: any[]) => T;

export function EventLogMixin<T extends Constructor<LitElement>>(Base: T) {
  class EventLogHost extends Base {
    @state() _eventLog: string[] = [];

    _logEvent(message: string): void {
      this._eventLog = [
        `[${new Date().toLocaleTimeString()}] ${message}`,
        ...this._eventLog.slice(0, 9),
      ];
    }

    renderEventLog(): TemplateResult | typeof nothing {
      if (this._eventLog.length === 0) return html``;
      return html`
        <div class="event-log">
          <h3>Event Log</h3>
          <pre>${this._eventLog.join('\n')}</pre>
        </div>
      `;
    }
  }
  return EventLogHost as Constructor<{
    _eventLog: string[];
    _logEvent(message: string): void;
    renderEventLog(): TemplateResult | typeof nothing;
  }> & T;
}
