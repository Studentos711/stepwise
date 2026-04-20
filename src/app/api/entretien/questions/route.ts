import { anthropic, extractJson } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { poste, secteur } = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 900,
      messages: [{
        role: "user",
        content: `Tu es coach RH. Génère 10 questions d'entretien en JSON pour un étudiant.\nPoste: ${poste}\nSecteur: ${secteur}\nFormat:\n{"questions":["..."]}\nRéponds uniquement en JSON.`,
      }],
    });
    const content = message.content[0]?.type === "text" ? message.content[0].text : '{"questions":[]}';
    return Response.json(extractJson(content));
  } catch {
    return Response.json({ erreur: "Impossible de générer les questions pour le moment." }, { status: 500 });
  }
}
