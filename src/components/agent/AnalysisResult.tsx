"use client";

import ReactMarkdown from "react-markdown";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

type AgentResult = {
  analyse: {
    score_compatibilite: number;
    competences_cles: string[];
    mots_cles_ats: string[];
  };
  cv: string;
  lettre_motivation: string;
  message_linkedin: string;
};

export default function AnalysisResult({
  loading,
  data,
  tab,
  setTab,
  tone,
  setTone,
  onRegenerate,
  onCopy,
  onDownload,
  onSave,
}: {
  loading: boolean;
  data: AgentResult | null;
  tab: "cv" | "lettre" | "linkedin";
  setTab: (v: "cv" | "lettre" | "linkedin") => void;
  tone: string;
  setTone: (v: string) => void;
  onRegenerate: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onSave: () => void;
}) {
  return (
    <Card>
      {loading && <div className="h-80 animate-pulse rounded-xl bg-violet-100" />}
      {!loading && data && (
        <div className="space-y-5">
          <h2 className="text-xl font-bold">
            Score de compatibilité: {data.analyse.score_compatibilite}%
          </h2>
          <ProgressBar value={data.analyse.score_compatibilite} />
          <div className="grid gap-3 text-sm md:grid-cols-2">
            <div>
              <p className="font-semibold">Compétences clés</p>
              <p>{data.analyse.competences_cles.join(", ")}</p>
            </div>
            <div>
              <p className="font-semibold">Mots-clés ATS</p>
              <p>{data.analyse.mots_cles_ats.join(", ")}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant={tab === "cv" ? "primary" : "ghost"} onClick={() => setTab("cv")}>CV adapté</Button>
            <Button variant={tab === "lettre" ? "primary" : "ghost"} onClick={() => setTab("lettre")}>Lettre</Button>
            <Button variant={tab === "linkedin" ? "primary" : "ghost"} onClick={() => setTab("linkedin")}>Message LinkedIn</Button>
          </div>
          <div className="rounded-xl border p-4">
            {tab === "cv" && <ReactMarkdown>{data.cv}</ReactMarkdown>}
            {tab === "lettre" && (
              <div className="space-y-3">
                <ReactMarkdown>{data.lettre_motivation}</ReactMarkdown>
                <div className="flex flex-wrap items-center gap-2 border-t pt-3">
                  <Select className="max-w-48" value={tone} onChange={(e) => setTone(e.target.value)}>
                    <option value="formel">Formel</option>
                    <option value="dynamique">Dynamique</option>
                    <option value="concis">Concis</option>
                  </Select>
                  <Button variant="ghost" onClick={onRegenerate}>Régénérer avec un ton différent</Button>
                </div>
              </div>
            )}
            {tab === "linkedin" && <p>{data.message_linkedin}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={onCopy}>Copier</Button>
            {tab !== "linkedin" && <Button variant="ghost" onClick={onDownload}>Télécharger en PDF</Button>}
            <Button variant="ghost" onClick={onSave}>✅ Enregistrer dans mon tracker</Button>
          </div>
        </div>
      )}
    </Card>
  );
}
