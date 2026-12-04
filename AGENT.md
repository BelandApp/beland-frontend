## Company rules (MCP: `company-rules`)

This project is governed by the company engineering rules exposed by the `company-rules` MCP server.

Before planning, implementing, or reviewing any change:

1. Discover the rules relevant to the user's request with `search_rules`, using keywords from the task. Use `list_rules` to browse the catalog, optionally filtered by `category` or `tag`.
2. Fetch full content with `get_rule` only for the rules you will actually apply.
3. Apply rules according to their severity:
   - `mandatory`: hard requirements. Do not violate them. If the request conflicts with one, stop and explain the conflict instead of proceeding.
   - `recommended`: follow by default. If you deviate, state the reason explicitly.
   - `optional`: guidance to consider when relevant.
4. Cite the rule IDs you applied (e.g. "per `SEC-001`") in your response or PR description.

Rules are read-only. Never invent, edit, or attempt to create rules; if a rule is missing, ask a human to add it. If the MCP returns `401`, report the token issue instead of retrying in a loop.
