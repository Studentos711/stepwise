"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { createClient } from "@/lib/supabase/client";
import Toast from "@/components/ui/Toast";
import OfferInput from "@/components/agent/OfferInput";
import AnalysisResult from "@/components/agent/AnalysisResult";

type AgentResult = {
  analyse: { score_compatibilite: number; competences_cles: string[]; mots_cles_ats: string[]; ton_entreprise: string; points_forts: string[]; points_ameliorer: string[] };
  cv: string;
  lettre_motivation: string;
  message_linkedin: string;
};

export default function AgentPage() {
  const [form, setForm] = useState({ poste: "", entreprise: "", type_contrat: "Stage", secteur: "", lien_offre: "", description_offre: "" });
  const [profile, setProfile] = useState<any>(null);
  const [data, setData] = useState<AgentResult | null>(null);
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"cv" | "lettre" | "linkedin">("cv");
  const [toast, setToast] = useState("");
  const [tone, setTone] = useState("formel");

  async function analyser() {
    setLoading(true);
    setErreur("");
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) return;
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
    setProfile(profile);
    if ((profile?.nb_candidatures_ia_mois ?? 0) >= 5) {
      setErreur("Tu as atteint ta limite de 5 candidatures IA ce mois-ci. Rejoins la liste d'attente Premium pour continuer.");
      setLoading(false);
      return;
    }
    const res = await fetch("/api/agent/analyser", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, profil: profile }) });
    const json = await res.json();
    if (!res.ok) setErreur(json.erreur || "Erreur inattendue.");
    else setData(json);
    setLoading(false);
  }

  async function saveToTracker() {
    if (!data || !profile) return;
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) return;
    await supabase.from("candidatures").insert({
      user_id: userId,
      entreprise: form.entreprise,
      poste: form.poste,
      type_contrat: form.type_contrat,
      secteur: form.secteur,
      lien_offre: form.lien_offre,
      description_offre: form.description_offre,
      statut: "envoye",
      date_candidature: new Date().toISOString().slice(0, 10),
      cv_genere: data.cv,
      lettre_generee: data.lettre_motivation,
      message_linkedin_genere: data.message_linkedin,
      analyse_offre: data.analyse,
    });
    await supabase
      .from("profiles")
      .update({ nb_candidatures_ia_mois: (profile.nb_candidatures_ia_mois ?? 0) + 1 })
      .eq("id", userId);
    window.location.href = "/tracker";
  }

  function downloadAsPdf(title: string, content: string) {
    const html = `
      <html><head><title>${title}</title><style>
      body{font-family:Inter,Arial,sans-serif;padding:24px;line-height:1.5}
      @media print { @page { size: A4; margin: 18mm; } }
      </style></head><body><h1>${title}</h1><pre style="white-space:pre-wrap">${content}</pre></body></html>`;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.focus();
    win.print();
  }

  async function regenerateLettre() {
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) return;
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
    const res = await fetch("/api/agent/analyser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, profil: profile, ton: tone }),
    });
    if (!res.ok) return setToast("Impossible de régénérer pour le moment.");
    setData(await res.json());
    setToast("Lettre régénérée.");
  }

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-2">
        <OfferInput form={form} setForm={setForm} erreur={erreur} onSubmit={analyser} />
        <AnalysisResult
          loading={loading}
          data={data}
          tab={tab}
          setTab={setTab}
          tone={tone}
          setTone={setTone}
          onRegenerate={regenerateLettre}
          onCopy={() => {
            if (!data) return;
            navigator.clipboard.writeText(tab === "cv" ? data.cv : tab === "lettre" ? data.lettre_motivation : data.message_linkedin);
            setToast("Contenu copié.");
          }}
          onDownload={() => {
            if (!data) return;
            downloadAsPdf(tab === "cv" ? "CV adapté" : "Lettre de motivation", tab === "cv" ? data.cv : data.lettre_motivation);
          }}
          onSave={saveToTracker}
        />
      </div>
      <Toast message={toast} open={Boolean(toast)} onClose={() => setToast("")} />
    </AppShell>
  );
}
