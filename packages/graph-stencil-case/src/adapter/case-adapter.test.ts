import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { toGraph } from './case-adapter.js';

const EXAMPLE_PATH = resolve(import.meta.dirname, '../test-fixtures/document-processing.yaml');
const EXAMPLE_YAML = readFileSync(EXAMPLE_PATH, 'utf-8');

describe('toGraph', () => {
  it('creates worker nodes from spec.workers', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const workers = model.nodes.filter(n => n.type === 'worker');
    expect(workers).toHaveLength(5);
    expect(workers.map(w => w.id)).toContain('worker:ocr-worker');
    expect(workers[0]!.properties['name']).toBe('ocr-worker');
    expect(workers[0]!.properties['capabilities']).toEqual(['ocr']);
  });

  it('creates binding nodes from spec.bindings', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const bindings = model.nodes.filter(n => n.type === 'binding');
    expect(bindings).toHaveLength(6);
    expect(bindings.map(b => b.id)).toContain('binding:extract-text');
  });

  it('creates milestone nodes', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const milestones = model.nodes.filter(n => n.type === 'milestone');
    expect(milestones).toHaveLength(3);
    expect(milestones[0]!.properties['name']).toBe('text-extracted');
    expect(milestones[0]!.properties['condition']).toContain('.ocrResult');
  });

  it('creates goal nodes', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const goals = model.nodes.filter(n => n.type === 'goal');
    expect(goals).toHaveLength(1);
    expect(goals[0]!.properties['kind']).toBe('success');
  });

  it('derives capability-dispatch edges from binding.capability → worker.capabilities[]', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const capEdges = model.edges.filter(e => e.type === 'capability-dispatch');
    expect(capEdges).toHaveLength(6);

    const ocrEdge = capEdges.find(e => e.source === 'binding:extract-text');
    expect(ocrEdge).toBeDefined();
    expect(ocrEdge!.target).toBe('worker:ocr-worker');
  });

  it('creates external nodes for unresolvable capabilities', () => {
    const yamlWithExternal = EXAMPLE_YAML.replace(
      'capabilities: [ "ocr" ]',
      'capabilities: [ "unused-cap" ]',
    );
    const { model } = toGraph(yamlWithExternal);
    const extNodes = model.nodes.filter(n => n.type === 'external');
    expect(extNodes.length).toBeGreaterThan(0);
    expect(extNodes.some(n => n.id === 'external:ocr')).toBe(true);
  });

  it('carries trigger info in binding properties', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const binding = model.nodes.find(n => n.id === 'binding:on-external-document');
    expect(binding).toBeDefined();
    const on = binding!.properties['on'] as Record<string, unknown>;
    expect(on['cloudEvent']).toBeDefined();
  });

  it('returns yamlPaths mapping node IDs to YAML document paths', () => {
    const { yamlPaths } = toGraph(EXAMPLE_YAML);
    expect(yamlPaths).toBeDefined();
    expect(yamlPaths.get('worker:ocr-worker')).toEqual(['spec', 'workers', 0]);
    expect(yamlPaths.get('binding:extract-text')).toEqual(['spec', 'bindings', 1]);
    expect(yamlPaths.get('milestone:text-extracted')).toEqual(['spec', 'milestones', 0]);
    expect(yamlPaths.get('goal:processingComplete')).toEqual(['spec', 'goals', 0]);
  });
});

describe('definitions block', () => {
  it('preserves definitions block in adapter result', () => {
    const yamlWithDefs = `dsl: "1.0.0"
namespace: test
name: test-case
version: "1.0.0"
spec:
  bindings:
    - name: b1
      capability: cap1
  workers:
    - name: w1
      capabilities: [cap1]
definitions:
  my-flow:
    do:
      - step1:
          set: { x: 1 }
`;
    const result = toGraph(yamlWithDefs);
    expect((result as any).definitions).toBeDefined();
    expect((result as any).definitions['my-flow']).toBeDefined();
    expect((result as any).definitions['my-flow'].do).toBeDefined();
  });

  it('returns undefined definitions when none present', () => {
    const yaml = `dsl: "1.0.0"
namespace: test
name: test-case
version: "1.0.0"
spec:
  bindings:
    - name: b1
      capability: cap1
  workers:
    - name: w1
      capabilities: [cap1]
`;
    const result = toGraph(yaml);
    expect((result as any).definitions).toBeUndefined();
  });
});

describe('data-flow edges', () => {
  it('creates data-flow edges from producedKeys to consuming bindings', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const dfEdges = model.edges.filter(e => e.type === 'data-flow');

    expect(dfEdges.length).toBeGreaterThanOrEqual(3);

    const docEdge = dfEdges.find(e =>
      e.source === 'binding:validate-on-upload' && e.target === 'binding:extract-text',
    );
    expect(docEdge).toBeDefined();
    expect(docEdge!.id).toBe('binding:validate-on-upload--data-flow--binding:extract-text');
  });

  it('does not create data-flow edges for bindings without producedKeys', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const dfEdges = model.edges.filter(e => e.type === 'data-flow');
    expect(dfEdges.every(e => e.source !== 'binding:archive-on-resolve')).toBe(true);
  });

  it('carries metadata in edge properties', () => {
    const { model } = toGraph(EXAMPLE_YAML);
    const dfEdge = model.edges.find(
      e => e.type === 'data-flow' && e.source === 'binding:extract-text',
    );
    expect(dfEdge).toBeDefined();
    const props = dfEdge!.properties!;
    expect(props['producedKeys']).toEqual(['ocrResult']);
    expect(props['triggerFilter']).toContain('.ocrResult');
    expect(props['producerCapability']).toBe('ocr');
    expect(props['consumerCapability']).toBe('document-classification');
  });

  it('handles multiple producedKeys with fan-out', () => {
    const yaml = `dsl: "1.0.0"
namespace: test
name: fan-out-test
version: "1.0.0"
spec:
  workers:
    - name: w1
      capabilities: [cap1]
    - name: w2
      capabilities: [cap2]
    - name: w3
      capabilities: [cap3]
  bindings:
    - name: producer
      capability: cap1
      producedKeys: ["keyA", "keyB"]
      on:
        contextChange:
          filter: '.start == true'
    - name: consumer-a
      capability: cap2
      on:
        contextChange:
          filter: '.keyA != null'
    - name: consumer-b
      capability: cap3
      on:
        contextChange:
          filter: '.keyB != null'
`;
    const { model } = toGraph(yaml);
    const dfEdges = model.edges.filter(e => e.type === 'data-flow');
    expect(dfEdges).toHaveLength(2);
    expect(dfEdges.some(e => e.target === 'binding:consumer-a')).toBe(true);
    expect(dfEdges.some(e => e.target === 'binding:consumer-b')).toBe(true);
  });

  it('does not create self-loop data-flow edges', () => {
    const yaml = `dsl: "1.0.0"
namespace: test
name: self-loop-test
version: "1.0.0"
spec:
  workers:
    - name: w1
      capabilities: [cap1]
  bindings:
    - name: self-ref
      capability: cap1
      producedKeys: ["myKey"]
      on:
        contextChange:
          filter: '.myKey != null'
`;
    const { model } = toGraph(yaml);
    const dfEdges = model.edges.filter(e => e.type === 'data-flow');
    expect(dfEdges).toHaveLength(0);
  });
});
