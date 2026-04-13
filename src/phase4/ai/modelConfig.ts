export const ANTHROPIC_MODEL = "claude-sonnet-4-6";

export const ANTHROPIC_PARSE_PARAMS = {
  maxTokens: 800,
  temperature: 0,
  topP: 1
} as const;

export const ANTHROPIC_PARSE_SYSTEM_PROMPT = `You convert short building project briefs into a strict JSON object.
Return JSON only, no markdown.
Schema:
{
  "scenario": "mid-rise residential",
  "floors": number,
  "footprintArea": { "value": number, "unit": "m2" },
  "floorToFloorHeight": { "value": number, "unit": "m" },
  "facadeAssumption": "standard" | "high-performance",
  "materialProxy": "concrete" | "timber"
}
If unknown, omit the field.`;
