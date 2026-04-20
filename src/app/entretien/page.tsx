"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { createClient } from "@/lib/supabase/client";

export default function EntretienPage() {
  const searchParams = useSearchParams();
  const candidatureId = searchParams.get("candidature_id");
  const supabase = useMemo(() => createClient(), []);
  const [entreprise, setEntreprise] = useState("");
  const [poste, setPoste] = useState("");
  const [secteur, setSecteur] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<any>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [reponse, setReponse] = useState("");
  const [entretienId, setEntretienId] = useState<string | null>(null);
  const [answeredIndexes, setAnsweredIndexes] = useState<number[]>([]);
  const [finalSaved, setFinalSaved] = useState(false);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    (async () => {
      if (!candidatureId) return;
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData.user?.id;
      if (!userId) return;
      const { data } = await supabase
        .from("candidatures")
        .select("id, entreprise, poste, secteur")
        .eq("id", candidatureId)
        .eq("user_id", userId)
        .single();
      if (!data) return;
      setEntreprise(data.entreprise || "");
      setPoste(data.poste || "");
      setSecteur(data.secteur || "");
    })();
  }, [candidatureId, supabase]);

  useEffect(() => {
    (async () => {
      if (!questions.length || scores.length !== questions.length || finalSaved || !entretienId) return;
      const scoreGlobal = Math.round(
        (scores.reduce((a, b) => a + b, 0) / (scores.length * 10)) * 100,
      );
      await supabase
        .from("entretiens")
        .update({
          score_global: scoreGlobal,
          feedback_global:
            scoreGlobal >= 70
              ? "Bonne préparation globale, continue à structurer tes réponses avec des exemples concrets."
              : "Travaille la clarté de tes réponses et ajoute des résultats chiffrés.",
        })
        .eq("id", entretienId);
      setFinalSaved(true);
    })();
  }, [questions.length, scores, finalSaved, entretienId, supabase]);

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Coach entretien</h1>
      <Card className="mt-4 space-y-2">
        <Input
          placeholder="Entreprise"
          aria-label="Entreprise"
          value={entreprise}
          onChange={(e) => setEntreprise(e.target.value)}
        />
        <Input
          placeholder="Poste"
          aria-label="Poste"
          value={poste}
          onChange={(e) => setPoste(e.target.value)}
        />
        <Input
          placeholder="Secteur"
          aria-label="Secteur"
          value={secteur}
          onChange={(e) => setSecteur(e.target.value)}
        />
        <Button onClick={async () => {
          setErreur("");
          const { data: userData } = await supabase.auth.getUser();
          const userId = userData.user?.id;
          if (!userId) return;
          const r = await fetch("/api/entretien/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ poste, secteur }) });
          const j = await r.json();
          if (!r.ok) {
            setErreur(j.erreur || "Impossible de générer les questions pour le moment.");
            return;
          }
          const generatedQuestions = j.questions || [];
          setQuestions(generatedQuestions);
          setIndex(0);
          setScores([]);
          setAnsweredIndexes([]);
          setFinalSaved(false);
          const { data: created } = await supabase
            .from("entretiens")
            .insert({
              user_id: userId,
              candidature_id: candidatureId,
              entreprise,
              poste,
              secteur,
              questions_generees: generatedQuestions,
            })
            .select("id")
            .single();
          setEntretienId(created?.id ?? null);
        }}>Générer les questions</Button>
        {erreur && <p className="text-sm text-red-600">{erreur}</p>}
      </Card>
      {questions[index] && <Card className="mt-6">
        <p className="mb-2 text-sm text-gray-600">Question {index + 1}/{questions.length}</p>
        <ProgressBar value={((index + 1) / questions.length) * 100} />
        <p className="mt-3 font-semibold">{questions[index]}</p>
        <Textarea
          className="mt-3"
          rows={4}
          value={reponse}
          aria-label="Ta réponse à la question d'entretien"
          onChange={(e) => setReponse(e.target.value)}
        />
        <Button className="mt-3" variant="ghost" onClick={async () => {
          setErreur("");
          const r = await fetch("/api/entretien/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: questions[index], reponse, poste, secteur }) });
          const f = await r.json();
          if (!r.ok) {
            setErreur(f.erreur || "Le feedback n'a pas pu être généré.");
            return;
          }
          setFeedback(f);
          if (typeof f.score === "number" && !answeredIndexes.includes(index)) {
            setScores((s) => [...s, f.score]);
            setAnsweredIndexes((s) => [...s, index]);
            if (entretienId) {
              await supabase.from("reponses_entretien").insert({
                entretien_id: entretienId,
                question: questions[index],
                reponse_etudiant: reponse,
                feedback_ia: JSON.stringify({
                  points_positifs: f.points_positifs || [],
                  points_ameliorer: f.points_ameliorer || [],
                  reponse_modele: f.reponse_modele || "",
                }),
                score: f.score,
              });
            }
          }
        }}>Valider</Button>
        {feedback && <div className="mt-3 rounded bg-violet-50 p-3 text-sm">
          <p className="font-semibold">Score: {feedback.score}/10</p>
          <p className="mt-1">Points positifs: {(feedback.points_positifs || []).join(", ")}</p>
          <p className="mt-1">À améliorer: {(feedback.points_ameliorer || []).join(", ")}</p>
          <Button className="mt-3" onClick={() => { setReponse(""); setFeedback(null); setIndex((i) => Math.min(i + 1, questions.length - 1)); }}>
            Question suivante
          </Button>
        </div>}
        {erreur && <p className="mt-3 text-sm text-red-600">{erreur}</p>}
      </Card>}
      {scores.length === questions.length && questions.length > 0 && (
        <Card className="mt-6">
          <h2 className="text-xl font-bold">Résumé final</h2>
          <p className="mt-2">Score global: {Math.round((scores.reduce((a, b) => a + b, 0) / (scores.length * 10)) * 100)}/100</p>
          <a href="/tracker" className="mt-3 inline-block rounded-xl border px-4 py-2">Retourner au tracker</a>
        </Card>
      )}
    </AppShell>
  );
}
