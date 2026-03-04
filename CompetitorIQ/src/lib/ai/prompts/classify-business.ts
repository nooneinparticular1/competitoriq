export function buildClassifyBusinessPrompt(url: string, websiteText: string, taxonomyJson: string): string {
  return `You are classifying a local business into a fixed taxonomy.

Website URL: ${url}
Website Text (truncated):
${websiteText}

Taxonomy JSON:
${taxonomyJson}

Return strict JSON only:
{
  "code": "<taxonomy_type_code>",
  "confidence": 0.0,
  "reasoning": "one concise sentence"
}`;
}
