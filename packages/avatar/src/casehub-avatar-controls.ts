import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { AvatarStreamController, AvatarSessionConfig } from './avatar-stream-controller.js';

@customElement('casehub-avatar-controls')
export class CasehubAvatarControls extends LitElement {
  @property({ attribute: false }) controller: AvatarStreamController | null = null;

  @state() private _config: AvatarSessionConfig | null = null;
  @state() private _voice = '';
  @state() private _llm = '';
  @state() private _speed = 0.9;

  static override readonly styles = css`
    :host { display: flex; gap: 1rem; padding: 0.5rem 1rem; align-items: center; justify-content: center; flex-wrap: wrap; }
    label { font-size: 0.8rem; color: var(--pages-on-surface-variant); }
    select { padding: 0.3rem 0.5rem; border-radius: 6px; border: 1px solid var(--pages-neutral-5, #585b70); background: var(--pages-surface); color: var(--pages-on-surface); font-size: 0.85rem; }
    input[type="range"] { width: 80px; vertical-align: middle; }
  `;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'group');
    this.setAttribute('aria-label', 'Avatar controls');
    this._syncFromController();
  }

  protected override updated(changed: Map<string, unknown>) {
    if (changed.has('controller')) {
      this._syncFromController();
    }
  }

  private _syncFromController() {
    if (!this.controller) return;
    this._config = this.controller.config;
    this._voice = this.controller.currentVoice;
    this._llm = this.controller.currentLlm;
    this._speed = this.controller.speed;
  }

  private _onVoiceChange(e: Event) { this.controller?.setVoice((e.target as HTMLSelectElement).value); }
  private _onLlmChange(e: Event) { this.controller?.setLlm((e.target as HTMLSelectElement).value); }
  private _onSpeedChange(e: Event) { this.controller?.setSpeed(parseFloat((e.target as HTMLInputElement).value)); }

  private _groupVoicesByEngine() {
    if (!this._config?.voices) return [];
    const groups = new Map<string, Array<{ id: string; label: string }>>();
    for (const v of this._config.voices) {
      if (!groups.has(v.engine)) groups.set(v.engine, []);
      groups.get(v.engine)!.push(v);
    }
    return [...groups.entries()].map(([engine, voices]) => ({ engine, voices }));
  }

  protected override render() {
    if (!this._config) return html``;
    const voiceGroups = this._groupVoicesByEngine();
    return html`
      ${this._config.llms?.length ? html`
        <label>LLM: <select data-control="llm" @change=${this._onLlmChange}>
          ${this._config.llms.map(l => html`<option value=${l.id} ?selected=${this._llm === l.id}>${l.label}</option>`)}
        </select></label>
      ` : ''}
      <label>Voice: <select data-control="voice" @change=${this._onVoiceChange}>
        ${voiceGroups.map(g => html`
          <optgroup label=${g.engine}>
            ${g.voices.map(v => html`<option value=${v.id} ?selected=${this._voice === v.id}>${v.label}</option>`)}
          </optgroup>
        `)}
      </select></label>
      <label>Speed: <input type="range"
        min=${this._config.minPlaybackRate ?? 0.6} max="1.4" step="0.05"
        .value=${String(this._speed)}
        @input=${this._onSpeedChange}>
        <span>${this._speed}x</span></label>
    `;
  }
}
