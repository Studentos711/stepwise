import { anthropic, extractJson } from "@/lib/anthropic";

export async function POST(req: Request) {
  const payload = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 700,
      messages: [{
        role: "user",
        content: `Analyse ces données de candidatures et propose 3 recommandations en français.\n${JSON.stringify(payload)}\nJSON attendu: {"recommandations":["","",""]}`,
      }],
    });
    const content = message.content[0]?.type === "text" ? message.content[0].text : '{"recommandations":[]}';
    return Response.json(extractJson(content));
  } catch {
    return Response.json({ erreur: "Les insights sont indisponibles." }, { status: 500 });
  }
}
