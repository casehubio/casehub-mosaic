[**@casehubio/mosaic-graph-stencil-case**](../README.md)

***

[@casehubio/mosaic-graph-stencil-case](../README.md) / HumanTask

# Type Alias: HumanTask

> **HumanTask** = `object` & `HumanTask1`

Defined in: [claude/agents/fix-ci/clones/casehub-mosaic/packages/graph-stencil-case/src/types/generated/case-definition.ts:217](https://github.com/casehubio/casehub-mosaic/blob/1648e8165aa79f23ab18f59a7e6dc28d9fb67c8a/packages/graph-stencil-case/src/types/generated/case-definition.ts#L217)

A binding target that creates a WorkItem in casehub-work and resumes the case when the WorkItem reaches a terminal state. Inline mode requires title; template mode requires templateRef. The two modes are mutually exclusive.

## Type Declaration

### candidateGroups?

> `optional` **candidateGroups?**: `string`[] \| `string`

### candidateUsers?

> `optional` **candidateUsers?**: `string`[] \| `string`

### claimDeadlineHours?

> `optional` **claimDeadlineHours?**: `number`

Business hours allowed to claim this WorkItem before it escalates

### expiresAtExpression?

> `optional` **expiresAtExpression?**: `string`

JQ expression evaluated against the case context WORKING layer at scheduling time. Must produce an ISO-8601 Instant string (e.g. ".indReportingDeadline"). Validated at YAML load time. Used to enforce an absolute deadline derived from domain data (e.g. ae.reportedAt + window) rather than a relative duration from WorkItem creation.

### expiresIn?

> `optional` **expiresIn?**: `string`

ISO 8601 duration after which the WorkItem expires (e.g. PT24H)

### expiresInExpression?

> `optional` **expiresInExpression?**: `string`

JQ expression resolving to an ISO-8601 duration from case context (e.g. '.trial.regulatoryDeadlineDuration')

### inputMapping?

> `optional` **inputMapping?**: `string`

JQ expression: case context → WorkItem payload

### outcomes?

> `optional` **outcomes?**: `string`[]

Valid outcome names for this WorkItem (e.g. APPROVED, REJECTED). Enforced at completion by casehub-work.

### outputMapping?

> `optional` **outputMapping?**: `string`

JQ expression: WorkItem resolution → case context updates

### payloadType?

> `optional` **payloadType?**: `string`

Fully-qualified Java class name for typed payload validation via ContextBridge. Engine validates inputMapping output against this type at dispatch time.

### resolutionType?

> `optional` **resolutionType?**: `string`

Fully-qualified Java class name for typed resolution validation via ContextBridge. Engine validates WorkItem resolution against this type at completion time.

### scope?

> `optional` **scope?**: `string`

Hierarchical scope path for SLA preference resolution (e.g. "casehubio/devtown/pr-review"). Null resolves preferences at root scope. Follow the platform convention: org / app / case-type.

### scopeExpression?

> `optional` **scopeExpression?**: `string`

JQ expression resolving to the scope path from case context (e.g. '.trial.site.code')

### templateRef?

> `optional` **templateRef?**: `string`

WorkItemTemplate reference (UUID or name) — template mode

### title?

> `optional` **title?**: `string`

WorkItem title — inline mode

### titleExpression?

> `optional` **titleExpression?**: `string`

JQ expression resolving to the WorkItem title from case context (e.g. '"IRB Review — " + .protocol.id')
