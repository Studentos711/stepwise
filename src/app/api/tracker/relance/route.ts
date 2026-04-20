import { anthropic } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { entreprise, poste, date_candidature } = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 350,
      messages: [{
        role: "user",
        content: `Rédige un email de relance professionnel en français pour une candidature.\nEntreprise: ${entreprise}\nPoste: ${poste}\nDate de candidature: ${date_candidature}`,
      }],
    });
    const text = message.content[0]?.type === "text" ? message.content[0].text : "";
    return Response.json({ email_relance: text });
  } catch {
    return Response.json({ erreur: "La relance n'a pas pu être générée." }, { status: 500 });
  }
}
