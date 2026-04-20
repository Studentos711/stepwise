import AppShell from "@/components/AppShell";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import DashboardConseil from "@/components/DashboardConseil";
import { createClient } from "@/lib/supabase/server";
import { STATUS_LABELS } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;

  const [{ data: profile }, { data: candidatures }, { data: entretiensData }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user?.id ?? "").single(),
    supabase
      .from("candidatures")
      .select("id, entreprise, poste, statut, date_candidature, updated_at")
      .eq("user_id", user?.id ?? "")
      .order("created_at", { ascending: false })
      .limit(20),
    supabase
      .from("entretiens")
      .select("id, entreprise, poste, score_global, created_at")
      .eq("user_id", user?.id ?? "")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const thisMonth = new Date().getMonth();
  const candidaturesMois = (candidatures ?? []).filter((c) => c.date_candidature && new Date(c.date_candidature).getMonth() === thisMonth).length;
  const entretiens = (candidatures ?? []).filter((c) => c.statut === "entretien").length;
  const reponses = (candidatures ?? []).filter((c) => !["a_postuler", "sans_suite"].includes(c.statut)).length;
  const tauxReponse = candidatures?.length ? Math.round((reponses / candidatures.length) * 100) : 0;
  const relancesUrgentes = (candidatures ?? []).filter((c) => {
    if (!c.updated_at || c.statut !== "envoye") return false;
    const diff = (Date.now() - new Date(c.updated_at).getTime()) / (1000 * 3600 * 24);
    return diff > 7;
  }).length;
  const scoreMoyenEntretien = entretiensData?.length
    ? Math.round(
        entretiensData.reduce((acc, item) => acc + Number(item.score_global || 0), 0) /
          entretiensData.length,
      )
    : 0;

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Bonjour {profile?.prenom || "👋"}</h1>
      <p className="mt-2 text-gray-600">{candidatures?.length || 0} candidatures en cours</p>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card><p className="text-sm text-gray-500">Candidatures ce mois</p><p className="mt-2 text-2xl font-bold">{candidaturesMois}</p></Card>
        <Card><p className="text-sm text-gray-500">Entretiens obtenus</p><p className="mt-2 text-2xl font-bold">{entretiens}</p></Card>
        <Card><p className="text-sm text-gray-500">Taux de réponse</p><p className="mt-2 text-2xl font-bold">{tauxReponse}%</p></Card>
        <Card><p className="text-sm text-gray-500">Relances urgentes</p><p className={`mt-2 text-2xl font-bold ${relancesUrgentes > 0 ? "text-red-600" : ""}`}>{relancesUrgentes}</p></Card>
      </div>
      <a href="/agent" className="mt-6 inline-block"><Button>🤖 Nouvelle candidature avec l&apos;agent</Button></a>
      <Card className="mt-6">
        <h2 className="font-bold">Dernières candidatures</h2>
        <ul className="mt-3 space-y-2">
          {candidatures?.slice(0, 5).map((c) => (
            <li key={c.id} className="flex items-center justify-between rounded border p-3">
              <span>{c.entreprise} — {c.poste}</span>
              <Badge status={c.statut}>{STATUS_LABELS[c.statut] || c.statut}</Badge>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Historique des entretiens</h2>
          <p className="text-sm text-gray-600">Score moyen: {scoreMoyenEntretien}/100</p>
        </div>
        <ul className="mt-3 space-y-2">
          {entretiensData?.length ? (
            entretiensData.map((e) => (
              <li key={e.id} className="flex items-center justify-between rounded border p-3">
                <span>{e.entreprise || "Entreprise"} — {e.poste || "Poste"}</span>
                <Badge>{Math.round(Number(e.score_global || 0))}/100</Badge>
              </li>
            ))
          ) : (
            <li className="rounded border border-dashed p-3 text-sm text-gray-600">
              Aucun entretien enregistré pour le moment.
            </li>
          )}
        </ul>
      </Card>
      <DashboardConseil profil={profile || {}} />
    </AppShell>
  );
}
