import { describe, it, expect, vi } from 'vitest';
import { PatternClient } from './pattern-client.js';

describe('PatternClient', () => {
  const supervisorPattern = {
    category: 'orchestration' as const,
    type: 'supervisor',
    name: 'kyc-supervisor',
    agents: [{ type: 'worker' as const, name: 'verifier' }],
  };

  const STATUS_TEXT: Record<number, string> = { 200: 'OK', 404: 'Not Found', 500: 'Internal Server Error' };

  function mockFetch(body: unknown, status = 200): typeof globalThis.fetch {
    return vi.fn().mockResolvedValue({
      ok: status >= 200 && status < 300,
      status,
      statusText: STATUS_TEXT[status] ?? `Status ${status}`,
      json: () => Promise.resolve(body),
    });
  }

  it('fetchPattern builds correct URL and returns data', async () => {
    const fetch = mockFetch(supervisorPattern);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080', fetch });

    const result = await client.fetchPattern('case-1', 'kyc-supervisor');

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:8080/api/case-definitions/case-1/patterns/kyc-supervisor',
      { headers: { 'Accept': 'application/json' } },
    );
    expect(result).toEqual(supervisorPattern);
  });

  it('fetchPatterns builds correct URL and returns array', async () => {
    const fetch = mockFetch([supervisorPattern]);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080/', fetch });

    const result = await client.fetchPatterns('case-1');

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:8080/api/case-definitions/case-1/patterns',
      { headers: { 'Accept': 'application/json' } },
    );
    expect(result).toEqual([supervisorPattern]);
  });

  it('strips trailing slash from baseUrl', async () => {
    const fetch = mockFetch(supervisorPattern);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080/', fetch });

    await client.fetchPattern('case-1', 'sup');

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:8080/api/case-definitions/case-1/patterns/sup',
      expect.any(Object),
    );
  });

  it('URL-encodes path segments', async () => {
    const fetch = mockFetch(supervisorPattern);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080', fetch });

    await client.fetchPattern('case/1', 'pattern/name');

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:8080/api/case-definitions/case%2F1/patterns/pattern%2Fname',
      expect.any(Object),
    );
  });

  it('throws on non-ok response from fetchPattern', async () => {
    const fetch = mockFetch(null, 404);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080', fetch });

    await expect(client.fetchPattern('case-1', 'missing'))
      .rejects.toThrow('PatternClient: 404 Not Found');
  });

  it('throws on non-ok response from fetchPatterns', async () => {
    const fetch = mockFetch(null, 500);
    const client = new PatternClient({ baseUrl: 'http://localhost:8080', fetch });

    await expect(client.fetchPatterns('case-1'))
      .rejects.toThrow('PatternClient: 500 Internal Server Error');
  });
});
