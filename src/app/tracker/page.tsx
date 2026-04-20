"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import CandidatureTable from "@/components/tracker/CandidatureTable";
import CandidatureKanban from "@/components/tracker/CandidatureKanban";

type Candidature = { id: string; entreprise: string; poste: string; type_contrat: string; statut: string; date_candidature: string };

export default function TrackerPage() {
  const [items, setItems] = useState<Candidature[]>([]);
  const [relance, setRelance] = useState("");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"table" | "kanban">("table");
  const [draggedId, setDraggedId] = useState<string | null>(null);

  async function updateStatus(id: string, statut: string) {
    const supabase = createClient();
    await supabase.from("candidatures").update({ statut }).eq("id", id);
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, statut } : x)));
  }

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();
      const { data } = await supabase.from("candidatures").select("*").eq("user_id", userData.user?.id ?? "");
      setItems((data || []) as Candidature[]);
    })();
  }, []);

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Tracker de candidatures</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <Input
          className="max-w-sm"
          placeholder="Rechercher une candidature..."
          aria-label="Rechercher une candidature"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant={view === "table" ? "primary" : "ghost"} onClick={() => setView("table")}>Vue tableau</Button>
        <Button variant={view === "kanban" ? "primary" : "ghost"} onClick={() => setView("kanban")}>Vue Kanban</Button>
      </div>
      {view === "table" ? (
      <Card className="mt-6 overflow-x-auto">
        <CandidatureTable
          items={items.filter((i) => `${i.entreprise} ${i.poste}`.toLowerCase().includes(search.toLowerCase()))}
          onUpdateStatus={updateStatus}
          onRelance={async (i) => {
            const res = await fetch("/api/tracker/relance", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entreprise: i.entreprise, poste: i.poste, date_candidature: i.date_candidature }) });
            const json = await res.json();
            setRelance(json.email_relance || "");
          }}
        />
      </Card>
      ) : (
        <CandidatureKanban items={items} draggedId={draggedId} setDraggedId={setDraggedId} onDropStatus={updateStatus} />
      )}
      {relance && <div className="mt-4 rounded-xl bg-violet-50 p-4 whitespace-pre-wrap">{relance}</div>}
    </AppShell>
  );
}
