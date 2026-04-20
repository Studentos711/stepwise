import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export function extractJson(content: string) {
  const clean = content.replace(/^```json|```$/gim, "").trim();
  return JSON.parse(clean);
}
