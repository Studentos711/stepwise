"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";

export default function ProfilPage() {
  const [prenom, setPrenom] = useState("");
  const [objectif, setObjectif] = useState("");
  const [competences, setCompetences] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [msg, setMsg] = useState("");
  const fields = [prenom, objectif, competences, linkedin];
  const completion = Math.round((fields.filter(Boolean).length / fields.length) * 100);

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Mon profil</h1>
      <div className="mt-4 rounded-2xl bg-white p-5 shadow">
        <p className="text-sm text-gray-600">Complétude du profil: {completion}%</p>
        <ProgressBar value={completion} />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input className="rounded-xl border p-3" placeholder="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
          <input className="rounded-xl border p-3" placeholder="Lien LinkedIn" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />
        </div>
        <input className="mt-3 w-full rounded-xl border p-3" placeholder="Compétences (séparées par virgules)" value={competences} onChange={(e) => setCompetences(e.target.value)} />
        <textarea className="w-full rounded-xl border p-3" rows={6} placeholder="Objectif professionnel" value={objectif} onChange={(e) => setObjectif(e.target.value)} />
        <Button className="mt-3" onClick={async () => {
          const supabase = createClient();
          const { data: userData } = await supabase.auth.getUser();
          await supabase.from("profiles").update({
            prenom,
            linkedin_url: linkedin,
            objectif_pro: objectif,
            competences: competences.split(",").map((x) => x.trim()).filter(Boolean),
            updated_at: new Date().toISOString(),
          }).eq("id", userData.user?.id ?? "");
          setMsg("Profil mis à jour.");
        }}>Enregistrer</Button>
        {msg && <p className="mt-2 text-sm text-green-700">{msg}</p>}
      </div>
    </AppShell>
  );
}
