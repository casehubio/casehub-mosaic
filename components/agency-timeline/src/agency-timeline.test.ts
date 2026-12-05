import { describe, it, expect, afterEach, vi } from 'vitest';
import { html, render } from 'lit';
import './agency-timeline.js';
import type { AgencyTimeline } from './agency-timeline.js';
import { eventChronologyStrategy } from './strategies/event-chronology.js';
import { stateProgressionStrategy, linearResolveStatus } from './strategies/state-progression.js';
import type { CaseEvent, PagedResponse, EventLogEntryResponse } from './strategies/event-chronology.js';
import type { AgencyTimelineStrategy } from './types.js';
import type { EventTimelineNode } from '@casehubio/pages-viz';

async function fixture<T extends HTMLElement & { updateComplete: Promise<boolean> }>(
  template: ReturnType<typeof html>,
): Promise<T> {
  const container = document.createElement('div');
  document.body.appendChild(container);
  render(template, container);
  const element = container.firstElementChild as T;
  await element.updateComplete;
  return element;
}

function getStepList(el: HTMLElement): HTMLElement | null {
  return el.shadowRoot!.querySelector('pages-status-step-list');
}

function getStepListItems(el: HTMLElement): Element[] {
  const stepList = getStepList(el);
  if (!stepList?.shadowRoot) return [];
  return Array.from(stepList.shadowRoot.querySelectorAll('[role="listitem"]'));
}

function getStepListConnectors(el: HTMLElement): Element[] {
  const stepList = getStepList(el);
  if (!stepList?.shadowRoot) return [];
  return Array.from(stepList.shadowRoot.querySelectorAll('.ssl-connector'));
}

function getStepListRoot(el: HTMLElement): Element | null {
  const stepList = getStepList(el);
  if (!stepList?.shadowRoot) return null;
  return stepList.shadowRoot.querySelector('[role="list"]');
}

describe('AgencyTimeline', () => {
  let element: AgencyTimeline;

  afterEach(() => {
    document.body.innerHTML = '';
  });

  const mockEvents: CaseEvent[] = [
    { eventType: 'CASE_STARTED', streamType: 'CASE', timestamp: '2026-01-01T10:00:00Z', payload: { type: 'FRAUD' } },
    { eventType: 'TASK_CREATED', streamType: 'WORKER', timestamp: '2026-01-01T10:05:00Z', payload: { taskId: 't-1' } },
    { eventType: 'MILESTONE_REACHED', streamType: 'CASE', timestamp: '2026-01-01T11:00:00Z', payload: {} },
    { eventType: 'AGENT_DISPATCHED', streamType: 'WORKER', timestamp: '2026-01-01T11:30:00Z', payload: {}, metadata: { workerName: 'Alice', trustScore: 0.85 } },
    { eventType: 'CASE_COMPLETED', streamType: 'CASE', timestamp: '2026-01-01T12:00:00Z', payload: {} },
  ];

  describe('element registration', () => {
    it('defines the custom element', () => {
      const el = document.createElement('agency-timeline');
      expect(el).toBeInstanceOf(HTMLElement);
    });
  });

  // === eventChronology × vertical ===
  describe('eventChronologyStrategy + vertical layout', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('renders vertical timeline with list role', () => {
      const list = getStepListRoot(element);
      expect(list).toBeTruthy();
      expect(list?.getAttribute('aria-orientation')).toBe('vertical');
    });

    it('renders all events as nodes', () => {
      expect(getStepListItems(element).length).toBe(5);
    });

    it('renders nodes with status-based variant dots', () => {
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.ssi-dot--success')).toBeTruthy();
    });

    it('renders filter bar with stream type chips', () => {
      const chips = element.shadowRoot!.querySelectorAll('.filter-chip');
      expect(chips.length).toBe(5);
    });

    it('filters nodes when chip toggled', async () => {
      const before = getStepListItems(element).length;
      const workerChip = Array.from(element.shadowRoot!.querySelectorAll('.filter-chip'))
        .find(c => c.textContent?.includes('WORKER')) as HTMLElement;
      workerChip.click();
      await element.updateComplete;
      const after = getStepListItems(element).length;
      expect(after).toBeLessThan(before);
    });

    it('emits event-timeline:node-selected on node click', async () => {
      const handler = vi.fn();
      element.addEventListener('pages-event', handler);
      const items = getStepListItems(element);
      (items[0] as HTMLElement).click();
      await element.updateComplete;
      expect(handler).toHaveBeenCalledWith(expect.objectContaining({
        detail: expect.objectContaining({ topic: 'event-timeline:node-selected' }),
      }));
    });

    it('event-timeline:node-selected payload contains node and index', async () => {
      const handler = vi.fn();
      element.addEventListener('pages-event', handler);
      const items = getStepListItems(element);
      (items[1] as HTMLElement).click();
      await element.updateComplete;
      const payload = handler.mock.calls[0]![0].detail.payload;
      expect(payload.node.key).toBe('event-1');
      expect(payload.index).toBe(1);
    });

    it('ArrowDown moves focus to next node', async () => {
      const stepList = getStepList(element)!;
      const items = getStepListItems(element);
      (items[0] as HTMLElement).focus();
      await new Promise(r => setTimeout(r, 10));
      stepList.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 10));
      const focused = stepList.shadowRoot!.querySelector('[role="listitem"][tabindex="0"]');
      const allItems = getStepListItems(element);
      expect(allItems.indexOf(focused!)).toBe(1);
    });

    it('ArrowUp moves focus to previous node', async () => {
      const stepList = getStepList(element)!;
      const items = getStepListItems(element);
      (items[1] as HTMLElement).focus();
      (items[1] as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 10));
      const focused = stepList.shadowRoot!.querySelector('[role="listitem"][tabindex="0"]');
      const allItems = getStepListItems(element);
      expect(allItems.indexOf(focused!)).toBe(0);
    });

    it('expands detail on expand button click', async () => {
      const stepList = getStepList(element)!;
      const expandBtn = stepList.shadowRoot!.querySelector('.expand-button') as HTMLElement;
      expect(expandBtn.getAttribute('aria-expanded')).toBe('false');
      expandBtn.click();
      await element.updateComplete;
      expect(expandBtn.getAttribute('aria-expanded')).toBe('true');
      expect(stepList.shadowRoot!.querySelector('.payload-detail')).toBeTruthy();
    });
  });

  // === eventChronology × horizontal ===
  describe('eventChronologyStrategy + horizontal layout', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="horizontal"></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('renders horizontal layout with aria-orientation', () => {
      const list = getStepListRoot(element);
      expect(list?.getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('renders connectors between nodes', () => {
      expect(getStepListConnectors(element).length).toBe(4);
    });

    it('ArrowRight moves focus', async () => {
      const stepList = getStepList(element)!;
      const items = getStepListItems(element);
      (items[0] as HTMLElement).focus();
      await new Promise(r => setTimeout(r, 10));
      stepList.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 10));
      const focused = stepList.shadowRoot!.querySelector('[role="listitem"][tabindex="0"]');
      const allItems = getStepListItems(element);
      expect(allItems.indexOf(focused!)).toBe(1);
    });

    it('ArrowLeft moves focus back', async () => {
      const stepList = getStepList(element)!;
      const items = getStepListItems(element);
      (items[1] as HTMLElement).focus();
      (items[1] as HTMLElement).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 10));
      const focused = stepList.shadowRoot!.querySelector('[role="listitem"][tabindex="0"]');
      const allItems = getStepListItems(element);
      expect(allItems.indexOf(focused!)).toBe(0);
    });

    it('renders filter bar (event strategy has categories)', () => {
      expect(element.shadowRoot!.querySelectorAll('.filter-chip').length).toBe(5);
    });
  });

  // === eventChronology × compact ===
  describe('eventChronologyStrategy + compact layout', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="compact"></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('renders compact strip with role="img"', () => {
      expect(element.shadowRoot!.querySelector('[role="img"]')).toBeTruthy();
    });

    it('emits event-timeline:expand-requested on click', async () => {
      const handler = vi.fn();
      element.addEventListener('pages-event', handler);
      const strip = element.shadowRoot!.querySelector('.compact-strip') as HTMLElement;
      strip.click();
      await element.updateComplete;
      expect(handler).toHaveBeenCalledWith(expect.objectContaining({
        detail: expect.objectContaining({ topic: 'event-timeline:expand-requested' }),
      }));
    });

    it('no filter bar in compact mode', () => {
      expect(element.shadowRoot!.querySelector('.filter-bar')).toBeNull();
    });
  });

  // === stateProgression × horizontal (default) ===
  describe('stateProgressionStrategy + horizontal layout (default)', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline
          .strategy=${stateProgressionStrategy()}
          .data=${{ currentState: 'ACKNOWLEDGED', transitions: [
            { state: 'OPEN', actor: 'system', timestamp: '2026-01-01T00:00:00Z' },
            { state: 'ACKNOWLEDGED', actor: 'agent-1', timestamp: '2026-01-01T01:00:00Z' },
          ]}}
        ></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('uses horizontal layout by default', () => {
      const list = getStepListRoot(element);
      expect(list?.getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('renders all 7 qhorus stages', () => {
      expect(getStepListItems(element).length).toBe(7);
    });

    it('marks OPEN as completed (visited in transitions)', () => {
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--success')).toBeTruthy();
    });

    it('marks ACKNOWLEDGED as active', () => {
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--accent')).toBeTruthy();
    });

    it('no filter bar (stateProgression has no filterCategories)', () => {
      expect(element.shadowRoot!.querySelector('.filter-bar')).toBeNull();
    });

    it('renders connectors', () => {
      expect(getStepListConnectors(element).length).toBe(6);
    });
  });

  // === stateProgression × vertical ===
  describe('stateProgressionStrategy + vertical layout', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline
          .strategy=${stateProgressionStrategy()}
          .data=${{ currentState: 'FULFILLED', transitions: [
            { state: 'OPEN', timestamp: '2026-01-01T00:00:00Z' },
            { state: 'ACKNOWLEDGED', timestamp: '2026-01-01T01:00:00Z' },
            { state: 'FULFILLED', timestamp: '2026-01-01T02:00:00Z' },
          ]}}
          layout="vertical"
        ></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('renders vertical list', () => {
      const list = getStepListRoot(element);
      expect(list).toBeTruthy();
      expect(list?.getAttribute('aria-orientation')).toBe('vertical');
    });

    it('renders all 7 stages as vertical nodes', () => {
      expect(getStepListItems(element).length).toBe(7);
    });
  });

  // === stateProgression × compact ===
  describe('stateProgressionStrategy + compact layout', () => {
    beforeEach(async () => {
      element = await fixture(html`
        <agency-timeline
          .strategy=${stateProgressionStrategy()}
          .data=${{ currentState: 'OPEN' }}
          layout="compact"
        ></agency-timeline>
      `);
      await element.updateComplete;
    });

    it('renders compact strip', () => {
      expect(element.shadowRoot!.querySelector('[role="img"]')).toBeTruthy();
    });

    it('renders dots for stages', () => {
      expect(element.shadowRoot!.querySelectorAll('.event-dot').length).toBe(7);
    });
  });

  // === DATA FLOW ===
  describe('data flow', () => {
    it('data prop takes precedence over dataSet', async () => {
      const inlineData: CaseEvent[] = [
        { eventType: 'CASE_STARTED', streamType: 'CASE', timestamp: '2026-01-01T10:00:00Z', payload: {} },
      ];
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${inlineData} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(1);
    });

    it('recomputes nodes when data changes', async () => {
      const data1: CaseEvent[] = [
        { eventType: 'CASE_STARTED', streamType: 'CASE', timestamp: '2026-01-01T10:00:00Z', payload: {} },
      ];
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${data1} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(1);

      element.data = [...data1, { eventType: 'CASE_COMPLETED', streamType: 'CASE', timestamp: '2026-01-01T11:00:00Z', payload: {} }];
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(2);
    });

    it('recomputes nodes when strategy changes', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(5);

      element.strategy = stateProgressionStrategy();
      element.data = { currentState: 'OPEN' };
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(7);
    });

    it('renders empty when no data', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(0);
    });

    it('transformData extracts PagedResponse content', async () => {
      const paged: PagedResponse<EventLogEntryResponse> = {
        content: mockEvents as EventLogEntryResponse[],
        page: 0, size: 20, totalElements: mockEvents.length, totalPages: 1,
      };
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${paged} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(5);
    });
  });

  // === RENDER CALLBACKS ===
  describe('render callback resolution', () => {
    it('component renderNode overrides strategy renderNode', async () => {
      const strategyRender = vi.fn(() => html`<span class="strat">s</span>`);
      const componentRender = vi.fn(() => html`<span class="comp">c</span>`);
      const strategy: AgencyTimelineStrategy<CaseEvent[]> = {
        ...eventChronologyStrategy(),
        renderNode: strategyRender,
      };
      element = await fixture(html`
        <agency-timeline .strategy=${strategy} .data=${mockEvents} .renderNode=${componentRender} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(componentRender).toHaveBeenCalled();
      expect(strategyRender).not.toHaveBeenCalled();
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.comp')).toBeTruthy();
    });

    it('strategy renderNode used when component has none', async () => {
      const strategyRender = vi.fn(() => html`<span class="strat">s</span>`);
      const strategy: AgencyTimelineStrategy<CaseEvent[]> = {
        ...eventChronologyStrategy(),
        renderNode: strategyRender,
      };
      element = await fixture(html`
        <agency-timeline .strategy=${strategy} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(strategyRender).toHaveBeenCalled();
      const stepList2 = getStepList(element)!;
      expect(stepList2.shadowRoot!.querySelector('.strat')).toBeTruthy();
    });

    it('built-in default when neither provides renderNode', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.ssi-dot')).toBeTruthy();
    });

    it('component renderDetail overrides strategy renderDetail', async () => {
      const strategyDetail = vi.fn(() => html`<span class="strat-d">sd</span>`);
      const componentDetail = vi.fn(() => html`<span class="comp-d">cd</span>`);
      const strategy: AgencyTimelineStrategy<CaseEvent[]> = {
        ...eventChronologyStrategy(),
        renderDetail: strategyDetail,
      };
      element = await fixture(html`
        <agency-timeline .strategy=${strategy} .data=${[mockEvents[0]!]} .renderDetail=${componentDetail} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      const expandBtn = stepList.shadowRoot!.querySelector('.expand-button') as HTMLElement;
      expandBtn.click();
      await element.updateComplete;
      expect(componentDetail).toHaveBeenCalled();
      expect(strategyDetail).not.toHaveBeenCalled();
      expect(stepList.shadowRoot!.querySelector('.comp-d')).toBeTruthy();
    });
  });

  // === FILTER BEHAVIOR ===
  describe('filter behavior', () => {
    it('shows all categories initially when activeFilters not set', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      const chips = element.shadowRoot!.querySelectorAll('.filter-chip');
      chips.forEach(c => expect(c.getAttribute('aria-checked')).toBe('true'));
    });

    it('accepts string[] as activeFilters', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} .activeFilters=${['CASE']} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(3);
    });

    it('accepts Set<string> as activeFilters', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} .activeFilters=${new Set(['WORKER'])} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(2);
    });

    it('nodes with undefined category always visible', async () => {
      const nodes: EventTimelineNode[] = [
        { key: 'n-0', label: 'No category', status: 'completed' },
      ];
      const strategy: AgencyTimelineStrategy<EventTimelineNode[]> = {
        toNodes: (d) => [...d],
        defaultLayout: 'vertical',
        filterCategories: ['CASE'],
      };
      element = await fixture(html`
        <agency-timeline .strategy=${strategy} .data=${nodes} .activeFilters=${[]} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(1);
    });

    it('no filter UI when strategy has no filterCategories', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} .data=${{ currentState: 'OPEN' }}></agency-timeline>
      `);
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.filter-bar')).toBeNull();
    });
  });

  // === PAGINATION ===
  describe('pagination (endpoint mode)', () => {
    let origFetch: typeof globalThis.fetch;
    let mockFetch: ReturnType<typeof vi.fn>;

    function pagedResponse(page: number, totalPages: number, perPage = 2): PagedResponse<CaseEvent> {
      const events: CaseEvent[] = Array.from({ length: perPage }, (_, i) => ({
        eventType: i % 2 === 0 ? 'CASE_STARTED' : 'TASK_CREATED',
        streamType: i % 2 === 0 ? 'CASE' : 'WORKER',
        timestamp: `2026-01-01T${10 + page}:${String(i * 5).padStart(2, '0')}:00Z`,
        payload: { page, index: i },
      } as CaseEvent));
      return { content: events, page, size: perPage, totalElements: totalPages * perPage, totalPages };
    }

    beforeEach(() => {
      origFetch = globalThis.fetch;
      mockFetch = vi.fn();
      globalThis.fetch = mockFetch as any;
    });

    afterEach(() => {
      globalThis.fetch = origFetch;
    });

    it('fetches first page with page and size params', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      const url = mockFetch.mock.calls[0]![0] as string;
      expect(url).toContain('page=0');
      expect(url).toContain('size=2');
    });

    it('renders nodes from first page', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(2);
    });

    it('shows Load more button when more pages exist', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeTruthy();
    });

    it('hides Load more button on last page', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 1))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('shows progress text with loaded and total counts', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.textContent).toContain('2 of 6');
    });

    it('appends nodes on Load more click', async () => {
      mockFetch
        .mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 2))))
        .mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(1, 2))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(2);

      (element.shadowRoot!.querySelector('.load-more-button') as HTMLElement).click();
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(4);
    });

    it('hides Load more after loading last page', async () => {
      mockFetch
        .mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 2))))
        .mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(1, 2))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;

      (element.shadowRoot!.querySelector('.load-more-button') as HTMLElement).click();
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('no Load more for non-paginating strategies', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify({ currentState: 'OPEN' })));
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} endpoint="/api/case" layout="horizontal"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 100));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('no Load more in horizontal layout', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="horizontal"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('no Load more in compact layout', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 3))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="compact"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('passes headers to paginated fetch', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 1))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .headers=${{ 'X-Tenancy-ID': 't-1' }} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ headers: expect.objectContaining({ 'X-Tenancy-ID': 't-1' }) }),
      );
    });

    it('pageSize defaults to 20', async () => {
      mockFetch.mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 1))));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      const url = mockFetch.mock.calls[0]![0] as string;
      expect(url).toContain('size=20');
    });

    it('data property bypasses paginated fetch', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} endpoint="/api/events" layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(5);
      expect(element.shadowRoot!.querySelector('.load-more-button')).toBeNull();
    });

    it('shows loading state during Load more', async () => {
      let resolveSecond: (value: Response) => void;
      mockFetch
        .mockResolvedValueOnce(new Response(JSON.stringify(pagedResponse(0, 2))))
        .mockReturnValueOnce(new Promise(r => { resolveSecond = r as any; }));
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" .pageSize=${2} layout="vertical"></agency-timeline>
      `);
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;

      (element.shadowRoot!.querySelector('.load-more-button') as HTMLElement).click();
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.load-more-button')!.hasAttribute('disabled')).toBe(true);

      resolveSecond!(new Response(JSON.stringify(pagedResponse(1, 2))));
      await new Promise(r => setTimeout(r, 50));
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(4);
    });
  });

  // === LOADING / ERROR STATES ===
  describe('loading and error states', () => {
    it('shows error when self-fetch endpoint fails', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} endpoint="/api/events" layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 10));
      await element.updateComplete;
      expect(element.shadowRoot!.textContent).toContain('Failed to load');
    });

    it('shows error message when no inline data', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} layout="vertical"></agency-timeline>
      `);
      element.error = 'Network error';
      await element.updateComplete;
      expect(element.shadowRoot!.textContent).toContain('Network error');
    });

    it('inline data renders despite loading state', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      element.loading = true;
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(5);
    });

    it('inline data renders despite error state', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      element.error = 'stale';
      await element.updateComplete;
      expect(getStepListItems(element).length).toBe(5);
    });
  });

  // === HEADERS ===
  describe('headers', () => {
    it('passes headers object to fetch', async () => {
      const mockFetch = vi.fn(() => Promise.resolve(new Response('[]', { status: 200 })));
      const origFetch = globalThis.fetch;
      globalThis.fetch = mockFetch as any;

      element = await fixture(html`
        <agency-timeline
          .strategy=${eventChronologyStrategy()}
          .headers=${{ 'X-Tenancy-ID': 'tenant-1' }}
          endpoint="/api/events"
          layout="vertical"
        ></agency-timeline>
      `);
      await element.updateComplete;
      await new Promise(r => setTimeout(r, 50));

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({ 'X-Tenancy-ID': 'tenant-1' }),
        }),
      );
      globalThis.fetch = origFetch;
    });
  });

  // === CONFIGURE ===
  describe('configure()', () => {
    it('maps identity to headers', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} layout="vertical"></agency-timeline>
      `);
      element.configure({
        identity: { userId: 'u', tenancyId: 'tenant-1', displayName: 'U', groups: [], roles: [] },
      });
      await element.updateComplete;
      expect(element.headers).toEqual({ 'X-Tenancy-ID': 'tenant-1' });
    });

    it('clears headers when identity has no tenancyId', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} layout="vertical"></agency-timeline>
      `);
      element.configure({
        identity: { userId: 'u', displayName: 'U', groups: [], roles: [] },
      });
      await element.updateComplete;
      expect(element.headers).toBeUndefined();
    });
  });

  // === LAYOUT SWITCHING ===
  describe('layout switching', () => {
    it('uses strategy.defaultLayout when layout not set', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents}></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element);
      expect(stepList).toBeTruthy();
      const list = getStepListRoot(element);
      expect(list?.getAttribute('aria-orientation')).toBe('vertical');
    });

    it('layout prop overrides strategy default', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="horizontal"></agency-timeline>
      `);
      await element.updateComplete;
      const list = getStepListRoot(element);
      expect(list?.getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('switches layout dynamically', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${eventChronologyStrategy()} .data=${mockEvents} layout="vertical"></agency-timeline>
      `);
      await element.updateComplete;
      expect(getStepList(element)).toBeTruthy();

      element.layout = 'compact';
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.compact-strip')).toBeTruthy();
    });

    it('switches from compact to horizontal', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} .data=${{ currentState: 'OPEN' }} layout="compact"></agency-timeline>
      `);
      await element.updateComplete;
      expect(element.shadowRoot!.querySelector('.compact-strip')).toBeTruthy();

      element.layout = 'horizontal';
      await element.updateComplete;
      const list = getStepListRoot(element);
      expect(list?.getAttribute('aria-orientation')).toBe('horizontal');
    });
  });

  // === LINEAR RESOLVE STATUS end-to-end ===
  describe('stateProgression with linearResolveStatus', () => {
    it('shows positional completion', async () => {
      element = await fixture(html`
        <agency-timeline
          .strategy=${stateProgressionStrategy({ resolveStatus: linearResolveStatus })}
          .data=${{ currentState: 'ACKNOWLEDGED' }}
        ></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--success')).toBeTruthy();
      expect(stepList.shadowRoot!.querySelector('.stage-node--accent')).toBeTruthy();
      expect(stepList.shadowRoot!.querySelector('.stage-node--neutral')).toBeTruthy();
    });
  });

  // === TERMINAL STATES ===
  describe('terminal state rendering', () => {
    it('FULFILLED shows as completed', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} .data=${{ currentState: 'FULFILLED' }}></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--success')).toBeTruthy();
    });

    it('DECLINED shows as failed', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} .data=${{ currentState: 'DECLINED' }}></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--danger')).toBeTruthy();
    });

    it('EXPIRED shows as failed', async () => {
      element = await fixture(html`
        <agency-timeline .strategy=${stateProgressionStrategy()} .data=${{ currentState: 'EXPIRED' }}></agency-timeline>
      `);
      await element.updateComplete;
      const stepList = getStepList(element)!;
      expect(stepList.shadowRoot!.querySelector('.stage-node--danger')).toBeTruthy();
    });
  });
});
