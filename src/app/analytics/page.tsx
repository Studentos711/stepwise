"use client";

import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import AppShell from "@/components/AppShell";
import Card from "@/components/ui/Card";
import SkeletonLoader from "@/components/ui/SkeletonLoader";
import { createClient } from "@/lib/supabase/client";
import ProgressBar from "@/components/ui/ProgressBar";

type Cand = { statut: string; secteur: string; created_at: string; date_candidature: string | null };
type Entretien = { id: string; entreprise: string | null; poste: string | null; score_global: number | null; created_at: string };

export default function AnalyticsPage() {
  const [rows, setRows] = useState<Cand[]>([]);
  const [entretiens, setEntretiens] = useState<Entretien[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();
      const { data } = await supabase.from("candidatures").select("statut, secteur, created_at, date_candidature").eq("user_id", userData.user?.id ?? "");
      const list = (data || []) as Cand[];
      setRows(list);
      const { data: entretiensData } = await supabase
        .from("entretiens")
        .select("id, entreprise, poste, score_global, created_at")
        .eq("user_id", userData.user?.id ?? "")
        .order("created_at", { ascending: false });
      setEntretiens((entretiensData || []) as Entretien[]);
      const res = await fetch("/api/analytics/insights", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ candidatures: list }) });
      const json = await res.json();
      setInsights(json.recommandations || []);
      setLoadingInsights(false);
    })();
  }, []);

  const total = rows.length;
  const tauxReponse = total ? Math.round((rows.filter((r) => r.statut !== "a_postuler").length / total) * 100) : 0;
  const tauxEntretien = total ? Math.round((rows.filter((r) => r.statut === "entretien").length / total) * 100) : 0;
  const delaiMoyen = 7;
  const scoreMoyenEntretien = entretiens.length
    ? Math.round(
        entretiens.reduce((acc, item) => acc + Number(item.score_global || 0), 0) /
          entretiens.length,
      )
    : 0;

  const byStatus = useMemo(() => {
    const map = new Map<string, number>();
    rows.forEach((r) => map.set(r.statut, (map.get(r.statut) || 0) + 1));
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [rows]);

  const bySector = useMemo(() => {
    const map = new Map<string, number>();
    rows.forEach((r) => map.set(r.secteur || "Non défini", (map.get(r.secteur || "Non défini") || 0) + 1));
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [rows]);

  const byWeek = useMemo(() => {
    const map = new Map<string, number>();
    rows.forEach((r) => {
      const d = new Date(r.created_at);
      const key = `S${Math.ceil(d.getDate() / 7)}/${d.getMonth() + 1}`;
      map.set(key, (map.get(key) || 0) + 1);
    });
    return [...map.entries()].map(([week, candidatures]) => ({ week, candidatures }));
  }, [rows]);

  const byEntretien = useMemo(() => {
    return entretiens
      .slice()
      .reverse()
      .map((item, idx) => ({
        label: `E${idx + 1}`,
        score: Math.round(Number(item.score_global || 0)),
      }));
  }, [entretiens]);

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Analyse des candidatures</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card><p className="text-sm text-gray-500">Total candidatures</p><p className="text-2xl font-bold">{total}</p></Card>
        <Card><p className="text-sm text-gray-500">Taux de réponse</p><p className="text-2xl font-bold">{tauxReponse}%</p></Card>
        <Card><p className="text-sm text-gray-500">Taux d&apos;entretien</p><p className="text-2xl font-bold">{tauxEntretien}%</p></Card>
        <Card><p className="text-sm text-gray-500">Délai moyen avant réponse</p><p className="text-2xl font-bold">{delaiMoyen} j</p></Card>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-gray-500">Score moyen des simulations entretien</p>
          <p className="mt-2 text-2xl font-bold">{scoreMoyenEntretien}/100</p>
          <div className="mt-3">
            <ProgressBar value={scoreMoyenEntretien} />
          </div>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Nombre d&apos;entretiens simulés</p>
          <p className="mt-2 text-2xl font-bold">{entretiens.length}</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="mb-4 font-semibold">Candidatures par statut</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byStatus}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#7C3AED" /></BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <p className="mb-4 font-semibold">Candidatures par semaine</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={byWeek}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="week" /><YAxis /><Tooltip /><Line type="monotone" dataKey="candidatures" stroke="#4F46E5" strokeWidth={2} /></LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="lg:col-span-2">
          <p className="mb-4 font-semibold">Répartition par secteur</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart><Pie data={bySector} dataKey="value" nameKey="name" outerRadius={90} fill="#7C3AED" /><Tooltip /></PieChart>
          </ResponsiveContainer>
        </Card>
        <Card className="lg:col-span-2">
          <p className="mb-4 font-semibold">Évolution des scores d&apos;entretien</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={byEntretien}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#7C3AED" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card className="mt-6">
        <p className="font-semibold">Derniers entretiens</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {entretiens.slice(0, 6).map((e) => (
            <div key={e.id} className="rounded-xl border p-3 text-sm">
              <p className="font-medium">{e.entreprise || "Entreprise"} — {e.poste || "Poste"}</p>
              <p className="text-gray-600">Score: {Math.round(Number(e.score_global || 0))}/100</p>
            </div>
          ))}
          {!entretiens.length && (
            <div className="rounded-xl border border-dashed p-3 text-sm text-gray-600">
              Aucun entretien simulé pour le moment.
            </div>
          )}
        </div>
      </Card>
      <Card className="mt-6">
        <p className="font-semibold">Insights IA</p>
        {loadingInsights ? (
          <div className="mt-3 space-y-2"><SkeletonLoader /><SkeletonLoader className="h-4 w-5/6" /><SkeletonLoader className="h-4 w-2/3" /></div>
        ) : (
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {insights.map((i, idx) => <div key={idx} className="rounded-xl border p-3 text-sm">{i}</div>)}
          </div>
        )}
      </div>
    </AppShell>
  );
}
