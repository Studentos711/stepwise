import { anthropic } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { profil } = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 180,
      messages: [{
        role: "user",
        content: `Tu es coach carrière. Donne un conseil du jour court, concret et bienveillant pour cet étudiant: ${JSON.stringify(profil)}`,
      }],
    });
    const text = message.content[0]?.type === "text" ? message.content[0].text : "";
    return Response.json({ conseil: text });
  } catch {
    return Response.json({ erreur: "Le conseil du jour est indisponible." }, { status: 500 });
  }
}
