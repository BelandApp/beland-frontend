import type { Plugin } from "@opencode/plugin"

const reminder =
  "After compaction, before continuing, consult the company-rules MCP. Use search_rules with keywords from the current task, use list_rules to browse when useful, then use get_rule only for rules that apply. Respect severity: mandatory rules cannot be violated; recommended rules require an explicit deviation reason; optional rules are guidance. Cite applied rule IDs. Rules are read-only; never invent or modify them. If the MCP returns 401, report the token issue and do not retry in a loop."

export const CompanyRulesReminderPlugin: Plugin = async (ctx) => {
  await ctx.session.hook("compaction", (event) => {
    event.system.push({ type: "text", text: reminder })
  })

  await ctx.session.hook("context", (event) => {
    event.system.push({ type: "text", text: reminder })
  })
}
