export function buildClassifyBusinessPrompt(url: string, websiteText: string): string {
  return `Classify business for URL ${url}.\\n\\n${websiteText}`;
}
