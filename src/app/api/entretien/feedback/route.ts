import { anthropic, extractJson } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { question, reponse, poste, secteur } = await req.json();
  try {
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 600,
      messages: [{
        role: "user",
        content: `Poste visé: ${poste}. Secteur: ${secteur}. Question: ${question}. Réponse: ${reponse}. Retourne uniquement ce JSON: {"score":0,"points_positifs":[""],"points_ameliorer":[""],"reponse_modele":""}`,
      }],
    });
    const content = message.content[0]?.type === "text" ? message.content[0].text : "{}";
    return Response.json(extractJson(content));
  } catch {
    return Response.json({ erreur: "Le feedback n'a pas pu être généré." }, { status: 500 });
  }
}
