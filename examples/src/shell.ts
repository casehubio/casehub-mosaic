import { LitElement, html, css } from 'lit';
import { html as staticHtml, unsafeStatic } from 'lit/static-html.js';
import { customElement, state } from 'lit/decorators.js';
import '@casehubio/pages-ui-tokens/dist/init.js';
import '@casehubio/pages-ui-tokens/dist/theme-picker.js';
import { applyTheme } from '@casehubio/pages-ui-tokens';

interface NavItem {
  id: string;
  label: string;
  hash: string;
  tag: string;
}

interface NavCategory {
  label: string;
  items: NavItem[];
}

function nav(id: string, label: string, category: string, tag: string): NavItem {
  return { id, label, hash: `#${category}/${id}`, tag };
}

const NAV: NavCategory[] = [
  {
    label: 'Work Items',
    items: [
      nav('row', 'Work Item Row', 'work', 'agency-example-row'),
      nav('inbox', 'Work Item Inbox', 'work', 'agency-example-inbox'),
      nav('detail', 'Work Item Detail', 'work', 'agency-example-detail'),
      nav('queue', 'Queue + Inbox', 'work', 'agency-example-queue-inbox'),
      nav('workbench', 'Full Workbench', 'work', 'agency-example-workbench'),
      nav('worker-task-pane', 'Worker Task Pane', 'work', 'agency-example-worker-task-pane'),
    ],
  },
  {
    label: 'Agent Config',
    items: [
      nav('avatar', 'Avatar', 'agent', 'agency-example-avatar'),
      nav('avatar-step', 'Personality Profiler', 'agent', 'agency-example-avatar-step'),
      nav('manifest-editor', 'Manifest Editor', 'agent', 'agency-example-manifest-editor'),
      nav('agent-catalog', 'Agent Catalog', 'agent', 'agency-example-agent-catalog'),
      nav('agent-personality-workbench', 'Personality Workbench', 'agent', 'agency-example-agent-personality-workbench'),
      nav('agent-profile', 'Agent Profile', 'agent', 'agency-example-agent-profile'),
      nav('agent-profile-panel', 'Profile Panel', 'agent', 'agency-example-agent-profile-panel'),
      nav('agent-relationship-editor', 'Relationship Editor', 'agent', 'agency-example-agent-relationship-editor'),
    ],
  },
  {
    label: 'Trust & Compliance',
    items: [
      nav('trust-score', 'Trust Score Panel', 'trust', 'agency-example-trust-score'),
      nav('trust-feedback', 'Trust Feedback', 'trust', 'agency-example-trust-feedback'),
      nav('trust-workbench', 'Trust Workbench', 'trust', 'agency-example-trust-workbench'),
      nav('compliance-summary', 'Compliance Summary', 'trust', 'agency-example-compliance-summary'),
      nav('similarity-panel', 'Similarity Panel', 'trust', 'agency-example-similarity-panel'),
      nav('approval-gate', 'Approval Gate', 'trust', 'agency-example-approval-gate'),
      nav('routing-rationale', 'Routing Rationale', 'trust', 'agency-example-routing-rationale'),
    ],
  },
  {
    label: 'SLA & GDPR',
    items: [
      nav('sla-indicator', 'SLA Indicator', 'sla', 'agency-example-sla-indicator'),
      nav('sla-breach-policy', 'SLA Breach Policy', 'sla', 'agency-example-sla-breach-policy'),
      nav('gdpr-erasure', 'GDPR Erasure', 'sla', 'agency-example-gdpr-erasure'),
    ],
  },
  {
    label: 'Case & Diagrams',
    items: [
      nav('case-explorer', 'Case Explorer', 'case', 'agency-example-case-explorer'),
      nav('case-dependency-graph', 'Case Dependency Graph', 'case', 'agency-example-case-dependency-graph'),
      nav('casehub-diagram', 'CaseHub Diagram', 'case', 'agency-example-casehub-diagram'),
      nav('casehub-diagram-with-source', 'Diagram + YAML Source', 'case', 'agency-example-casehub-diagram-with-source'),
      nav('swf-diagram', 'SWF Diagram', 'case', 'agency-example-swf-diagram'),
      nav('org-diagram', 'Org Diagram', 'case', 'agency-example-org-diagram'),
      nav('diagram-workbench', 'Diagram Workbench', 'case', 'agency-example-diagram-workbench'),
      nav('diagram-export', 'Diagram Export', 'case', 'agency-example-diagram-export'),
      nav('case-flow-viewer', 'Case Flow Viewer', 'case', 'agency-example-case-flow-viewer'),
      nav('desired-state-graph', 'Desired State Graph', 'case', 'agency-example-desired-state-graph'),
      nav('htn-diagram', 'HTN Diagram', 'case', 'agency-example-htn-diagram'),
    ],
  },
  {
    label: 'Agency & Orchestration',
    items: [
      nav('decomposition-tree', 'Decomposition Tree', 'orchestration', 'agency-example-decomposition-tree'),
      nav('plan-item-tree', 'Plan Item Tree', 'orchestration', 'agency-example-plan-item-tree'),
      nav('plan-model-dashboard', 'Plan Model Dashboard', 'orchestration', 'agency-example-plan-model-dashboard'),
      nav('dag-viewer', 'DAG Viewer', 'orchestration', 'agency-example-dag-viewer'),
      nav('execution-monitor', 'Execution Monitor', 'orchestration', 'agency-example-execution-monitor'),
      nav('orchestration-workbench', 'Orchestration Workbench', 'orchestration', 'agency-example-orchestration-workbench'),
      nav('summarisation-timeline', 'Summarisation Timeline', 'orchestration', 'agency-example-summarisation-timeline'),
    ],
  },
  {
    label: 'Channel & Conversation',
    items: [
      nav('channel-activity', 'Channel Activity', 'channel', 'agency-example-channel-activity'),
      nav('commitment-lifecycle', 'Commitment Lifecycle', 'channel', 'agency-example-commitment-lifecycle'),
      nav('commitment-viz', 'Commitment Viz', 'channel', 'agency-example-commitment-viz'),
      nav('conversation-viewer', 'Conversation Viewer', 'channel', 'agency-example-conversation-viewer'),
      nav('push-updates', 'Push Updates', 'channel', 'agency-example-push-updates'),
    ],
  },
  {
    label: 'Audit & Events',
    items: [
      nav('audit-trail', 'Audit Trail Viewer', 'audit', 'agency-example-audit-trail'),
      nav('timeline-events', 'Timeline (Events)', 'audit', 'agency-example-timeline-events'),
      nav('timeline-commitment', 'Timeline (Commitment)', 'audit', 'agency-example-timeline-commitment'),
      nav('timeline-custom', 'Timeline (Custom)', 'audit', 'agency-example-timeline-custom'),
      nav('event-trail', 'Event Trail', 'audit', 'agency-example-event-trail'),
      nav('narrative-timeline', 'Narrative Timeline', 'audit', 'agency-example-narrative-timeline'),
    ],
  },
  {
    label: 'Evolution',
    items: [
      nav('evolution-config', 'Evolution Config', 'evolution', 'agency-example-evolution-config'),
      nav('evolution-workbench', 'Evolution Workbench', 'evolution', 'agency-example-evolution-workbench'),
    ],
  },
  {
    label: 'Infra & Ops',
    items: [
      nav('service-card', 'Service Card', 'infra', 'agency-example-service-card'),
      nav('cluster-panel', 'Cluster Panel', 'infra', 'agency-example-cluster-panel'),
      nav('reconciliation-status', 'Reconciliation Status', 'infra', 'agency-example-reconciliation-status'),
      nav('dimension-dashboard', 'Dimension Dashboard', 'infra', 'agency-example-dimension-dashboard'),
      nav('topology-viewer', 'Topology Viewer', 'infra', 'agency-example-topology-viewer'),
      nav('project-dashboard', 'Project Dashboard', 'infra', 'agency-example-project-dashboard'),
      nav('completeness-matrix', 'Completeness Matrix', 'infra', 'agency-example-completeness-matrix'),
    ],
  },
  {
    label: 'Notifications',
    items: [
      nav('notifications', 'Notifications', 'notifications', 'agency-example-notification'),
      nav('kpi-metric-row', 'KPI Metric Row', 'notifications', 'agency-example-kpi-metric-row'),
    ],
  },
  {
    label: 'Sessions',
    items: [
      nav('session-workbench', 'Session Workbench', 'sessions', 'agency-example-session-workbench'),
      nav('preferences-editor', 'Preferences Editor', 'sessions', 'agency-example-preferences-editor'),
      nav('session-detail', 'Session Detail', 'sessions', 'agency-example-session-detail'),
      nav('login-page', 'Login Page', 'sessions', 'agency-example-login-page'),
      nav('connection-manager', 'Connection Manager', 'sessions', 'agency-example-connection-manager'),
    ],
  },
  {
    label: 'Documents',
    items: [
      nav('document-diff', 'Document Diff', 'docs', 'agency-example-document-diff'),
      nav('debate-feed', 'Debate Feed', 'docs', 'agency-example-debate-feed'),
      nav('review-tracker', 'Review Tracker', 'docs', 'agency-example-review-tracker'),
      nav('document-timeline', 'Document Timeline', 'docs', 'agency-example-document-timeline'),
      nav('context-gauge', 'Context Gauge', 'docs', 'agency-example-context-gauge'),
      nav('doc-picker', 'Doc Picker', 'docs', 'agency-example-doc-picker'),
      nav('brainstorm-options', 'Brainstorm Options', 'docs', 'agency-example-brainstorm-options'),
      nav('brainstorm-picker', 'Brainstorm Picker', 'docs', 'agency-example-brainstorm-picker'),
      nav('workspace-status', 'Workspace Status', 'docs', 'agency-example-workspace-status'),
      nav('contributor-workbench', 'Contributor Workbench', 'docs', 'agency-example-contributor-workbench'),
    ],
  },
  {
    label: 'Layout',
    items: [
      nav('grouped-data-view', 'Grouped Data View', 'layout', 'agency-example-grouped-data-view'),
      nav('rendering-primitives', 'Rendering Primitives', 'layout', 'agency-example-rendering-primitives'),
      nav('data-table', 'Data Table', 'layout', 'agency-example-data-table'),
      nav('confirm-dialog', 'Confirm Dialog', 'layout', 'agency-example-confirm-dialog'),
    ],
  },
];


@customElement('agency-example-shell')
export class ExampleShell extends LitElement {
  @state() private currentPage = '';
  @state() private theme: 'light' | 'dark' = 'dark';
  @state() private density: 'comfortable' | 'compact' = 'comfortable';

  static override styles = css`
    :host { display: flex; height: 100vh; font-family: var(--pages-font-family, system-ui); }

    .sidebar {
      width: 240px;
      background: var(--pages-neutral-2, #f5f5f5);
      border-right: 1px solid var(--pages-neutral-5, #e0e0e0);
      overflow-y: auto;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
    }

    .sidebar-header {
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      color: var(--pages-neutral-12, #111);
      border-bottom: 1px solid var(--pages-neutral-5, #e0e0e0);
    }

    .category { padding: 12px 0 4px 16px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--pages-neutral-9, #888); }

    .nav-item {
      display: block;
      padding: 8px 16px 8px 24px;
      font-size: 14px;
      color: var(--pages-neutral-11, #555);
      text-decoration: none;
      cursor: pointer;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      outline: none;
    }
    .nav-item:hover { background: var(--pages-neutral-3, #eee); color: var(--pages-neutral-12, #111); }
    .nav-item:focus-visible { outline: 2px solid var(--pages-accent-9, #2563eb); outline-offset: -2px; }
    .nav-item.active { background: var(--pages-accent-3, #e0e7ff); color: var(--pages-accent-11, #1e40af); font-weight: 500; }

    .controls { margin-top: auto; padding: 12px 16px; border-top: 1px solid var(--pages-neutral-5, #e0e0e0); display: flex; gap: 8px; }
    .toggle { padding: 4px 10px; border-radius: 4px; border: 1px solid var(--pages-neutral-6, #ccc); background: var(--pages-neutral-1, #fff); cursor: pointer; font-size: 12px; color: var(--pages-neutral-11, #555); }
    .toggle.active { background: var(--pages-accent-9, #2563eb); color: white; border-color: var(--pages-accent-9, #2563eb); }

    .content { flex: 1; overflow: auto; background: var(--pages-neutral-1, #fafafa); }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.applyCurrentTheme();
    this.currentPage = location.hash || '#work/workbench';
    window.addEventListener('hashchange', this.onHashChange);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('hashchange', this.onHashChange);
  }

  private onHashChange = (): void => {
    this.currentPage = location.hash;
  };

  private get _allItems(): NavItem[] {
    return NAV.flatMap(cat => cat.items);
  }

  private _handleNavKeydown = (e: KeyboardEvent): void => {
    const items = this._allItems;
    const currentIndex = items.findIndex(i => i.hash === this.currentPage);
    let nextIndex = -1;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (currentIndex >= 0) {
        location.hash = items[currentIndex].hash;
      }
      return;
    } else {
      return;
    }

    if (nextIndex >= 0) {
      location.hash = items[nextIndex].hash;
      this.updateComplete.then(() => {
        const buttons = this.shadowRoot?.querySelectorAll('.nav-item');
        (buttons?.[nextIndex] as HTMLElement)?.focus();
      });
    }
  };

  private applyCurrentTheme(): void {
    const name = this.theme === 'dark' ? 'casehub-dark' : 'casehub-light';
    applyTheme(name);
    if (this.density === 'compact') {
      document.documentElement.classList.add('pages-density-compact');
    } else {
      document.documentElement.classList.remove('pages-density-compact');
    }
  }

  private toggleTheme(): void {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    this.applyCurrentTheme();
  }

  private toggleDensity(): void {
    this.density = this.density === 'comfortable' ? 'compact' : 'comfortable';
    this.applyCurrentTheme();
  }

  override render() {
    return html`
      <nav class="sidebar">
        <div class="sidebar-header">mosaic Examples</div>
        <div role="listbox" aria-label="Example pages" @keydown=${this._handleNavKeydown}>
        ${NAV.map(cat => html`
          <div class="category">${cat.label}</div>
          ${cat.items.map(item => html`
            <button class="nav-item ${this.currentPage === item.hash ? 'active' : ''}"
              role="option"
              aria-selected=${this.currentPage === item.hash}
              tabindex=${this.currentPage === item.hash ? 0 : -1}
              @click=${() => { location.hash = item.hash; }}>
              ${item.label}
            </button>
          `)}
        `)}
        </div>
        <div class="controls">
          <pages-theme-picker></pages-theme-picker>
          <button class="toggle ${this.density === 'compact' ? 'active' : ''}" @click=${() => this.toggleDensity()}>
            ${this.density === 'compact' ? 'Compact' : 'Comfortable'}
          </button>
        </div>
      </nav>
      <main class="content">
        <slot name="${this.currentPage}"></slot>
        ${this.renderPage()}
      </main>
    `;
  }

  private renderPage() {
    const item = this._allItems.find(i => i.hash === this.currentPage);
    const tag = item?.tag ?? 'agency-example-workbench';
    return staticHtml`<${unsafeStatic(tag)}></${unsafeStatic(tag)}>`;
  }
}
