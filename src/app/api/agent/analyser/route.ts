export async function POST(req: Request) {
  const body = await req.json();
  const response = await fetch(process.env.N8N_AGENT_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return Response.json(
      { erreur: "L'agent IA est temporairement indisponible. Réessaie dans quelques instants." },
      { status: 500 },
    );
  }

  const data = await response.json();
  return Response.json(data);
}
