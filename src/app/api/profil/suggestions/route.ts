import { anthropic, extractJson } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { profil } = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 320,
      messages: [{
        role: "user",
        content: `Propose des suggestions pour enrichir ce profil étudiant: ${JSON.stringify(profil)}. Retourne: {"suggestions":["..."]}`,
      }],
    });
    const content = message.content[0]?.type === "text" ? message.content[0].text : '{"suggestions":[]}';
    return Response.json(extractJson(content));
  } catch {
    return Response.json({ erreur: "Suggestions indisponibles." }, { status: 500 });
  }
}
