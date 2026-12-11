[**@casehubio/mosaic-core**](../README.md)

***

[@casehubio/mosaic-core](../README.md) / RoutingSpec

# Type Alias: RoutingSpec

> **RoutingSpec** = \{ `guard?`: `string`; `type`: `"first-match"`; \} \| \{ `type`: `"round-robin"`; \} \| \{ `type`: `"sequential"`; \} \| \{ `model?`: `string`; `prompt?`: `string`; `type`: `"llm-selected"`; \} \| \{ `type`: `"select-all"`; \} \| \{ `similarityThreshold?`: `number`; `type`: `"cbr-agent"`; \} \| \{ `axes?`: [`DispositionAxisWeight`](../interfaces/DispositionAxisWeight.md)[]; `type`: `"disposition-aware"`; \}

Defined in: [packages/mosaic-core/src/types/orchestration.ts:56](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/mosaic-core/src/types/orchestration.ts#L56)
