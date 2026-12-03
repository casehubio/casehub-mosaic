import { css } from 'lit';

export const examplePageStyles = css`
  :host { display: block; padding: 24px; font-family: var(--pages-font-family, system-ui, sans-serif); }

  h2 { margin-bottom: 8px; font-size: 20px; font-weight: 600; color: var(--pages-neutral-12, #111); }
  h3 { margin: 24px 0 12px; font-size: 16px; font-weight: 600; color: var(--pages-neutral-12, #111); }
  p { margin-bottom: 24px; color: var(--pages-neutral-11, #555); font-size: 14px; }

  .demo-section {
    margin-top: 24px;
    padding: 16px;
    border: 1px solid var(--pages-neutral-5, #d1d5db);
    border-radius: 8px;
  }

  .event-log {
    margin-top: 24px;
    padding: 16px;
    background: var(--pages-neutral-2, #f5f5f5);
    border-radius: 8px;
    max-height: 200px;
    overflow-y: auto;
  }
  .event-log h3 { margin: 0 0 8px 0; font-size: 16px; font-weight: 600; }
  .event-log pre { margin: 0; font-size: 14px; font-family: monospace; white-space: pre-wrap; }

  .controls {
    display: flex;
    gap: 16px;
    margin-bottom: 24px;
    padding: 16px;
    background: var(--pages-neutral-3, #f5f5f5);
    border-radius: 8px;
    align-items: flex-end;
    flex-wrap: wrap;
  }

  .control-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .control-group label {
    font-size: 14px;
    font-weight: 600;
    color: var(--pages-neutral-9, #666);
  }

  select, button {
    padding: 8px;
    border: 1px solid var(--pages-neutral-5, #d1d5db);
    border-radius: 4px;
    font-size: 16px;
    background: var(--pages-neutral-3, #fff);
    color: var(--pages-neutral-12, #111);
  }
  button { cursor: pointer; padding: 8px 16px; }
  button:hover { background: var(--pages-neutral-3, #f5f5f5); }

  .card {
    border: 1px solid var(--pages-neutral-5, #e0e0e0);
    border-radius: 6px;
    padding: 16px;
    background: var(--pages-neutral-1, #fff);
  }
  .card-label {
    font-size: 12px;
    color: var(--pages-neutral-9, #888);
    margin-bottom: 8px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    max-width: 900px;
  }

  .scenario {
    max-width: 700px;
    border: 1px solid var(--pages-neutral-5, #e0e0e0);
    border-radius: 6px;
    padding: 20px;
    margin-bottom: 24px;
    background: var(--pages-neutral-1, #fff);
  }
`;
