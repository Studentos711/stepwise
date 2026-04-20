"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import TagInput from "@/components/ui/TagInput";

type Entry = { titre: string; org: string; debut: string; fin: string; details: string };

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    telephone: "",
    ville: "",
    universite: "",
    niveau_etudes: "",
    filiere: "",
    annee_diplome: "",
    linkedin_url: "",
    objectif_pro: "",
  });
  const [competences, setCompetences] = useState<string[]>([]);
  const [logiciels, setLogiciels] = useState<string[]>([]);
  const [langues, setLangues] = useState<string[]>([]);
  const [typeContrat, setTypeContrat] = useState<string[]>([]);
  const [secteurs, setSecteurs] = useState<string[]>([]);
  const [experiences, setExperiences] = useState<Entry[]>([{ titre: "", org: "", debut: "", fin: "", details: "" }]);
  const [formations, setFormations] = useState<Entry[]>([{ titre: "", org: "", debut: "", fin: "", details: "" }]);
  const [projets, setProjets] = useState<Entry[]>([{ titre: "", org: "", debut: "", fin: "", details: "" }]);
  const [certifs, setCertifs] = useState<Entry[]>([{ titre: "", org: "", debut: "", fin: "", details: "" }]);
  const router = useRouter();

  async function finish() {
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return;
    await supabase.from("profiles").upsert({
      id: userData.user.id,
      email: userData.user.email,
      ...form,
      annee_diplome: form.annee_diplome ? Number(form.annee_diplome) : null,
      competences,
      logiciels,
      langues,
      experiences,
      formations,
      projets,
      certifications: certifs,
      type_contrat: typeContrat,
      secteurs_cibles: secteurs,
      profil_complet: true,
      updated_at: new Date().toISOString(),
    });
    router.push("/dashboard");
  }

  const updateEntry = (setter: React.Dispatch<React.SetStateAction<Entry[]>>, idx: number, key: keyof Entry, value: string) =>
    setter((prev) => prev.map((item, i) => (i === idx ? { ...item, [key]: value } : item)));

  const renderEntries = (title: string, entries: Entry[], setter: React.Dispatch<React.SetStateAction<Entry[]>>) => (
    <div className="space-y-3">
      <p className="font-semibold">{title}</p>
      {entries.map((entry, idx) => (
        <Card key={`${title}-${idx}`} className="space-y-2 border border-violet-100">
          <div className="grid gap-2 md:grid-cols-2">
            <Input placeholder="Titre" value={entry.titre} onChange={(e) => updateEntry(setter, idx, "titre", e.target.value)} />
            <Input placeholder="Organisation" value={entry.org} onChange={(e) => updateEntry(setter, idx, "org", e.target.value)} />
            <Input placeholder="Début (MM/AAAA)" value={entry.debut} onChange={(e) => updateEntry(setter, idx, "debut", e.target.value)} />
            <Input placeholder="Fin (MM/AAAA)" value={entry.fin} onChange={(e) => updateEntry(setter, idx, "fin", e.target.value)} />
          </div>
          <Textarea rows={3} placeholder="Détails / missions" value={entry.details} onChange={(e) => updateEntry(setter, idx, "details", e.target.value)} />
          {entries.length > 1 && <Button variant="danger" onClick={() => setter((prev) => prev.filter((_, i) => i !== idx))}>Supprimer</Button>}
        </Card>
      ))}
      <Button variant="ghost" onClick={() => setter((prev) => [...prev, { titre: "", org: "", debut: "", fin: "", details: "" }])}>+ Ajouter</Button>
    </div>
  );

  return (
    <main className="mx-auto min-h-screen max-w-3xl p-6">
      <div className="mb-6 h-2 rounded bg-violet-100">
        <div className="h-2 rounded bg-violet-600" style={{ width: `${(step / 4) * 100}%` }} />
      </div>
      <h1 className="text-3xl font-bold">Onboarding — Étape {step}/4</h1>
      <Card className="mt-6 space-y-3">
        {step === 1 && <>
          <div className="grid gap-3 md:grid-cols-2">
            <Input placeholder="Prénom" value={form.prenom} onChange={(e) => setForm((f) => ({ ...f, prenom: e.target.value }))} />
            <Input placeholder="Nom" value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} />
            <Input placeholder="Téléphone" value={form.telephone} onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))} />
            <Input placeholder="Ville" value={form.ville} onChange={(e) => setForm((f) => ({ ...f, ville: e.target.value }))} />
            <Input placeholder="Université" value={form.universite} onChange={(e) => setForm((f) => ({ ...f, universite: e.target.value }))} />
            <Select value={form.niveau_etudes} onChange={(e) => setForm((f) => ({ ...f, niveau_etudes: e.target.value }))}>
              <option value="">Niveau d'études</option><option>Bac+2</option><option>Bac+3</option><option>Bac+4</option><option>Bac+5</option>
            </Select>
            <Input placeholder="Filière" value={form.filiere} onChange={(e) => setForm((f) => ({ ...f, filiere: e.target.value }))} />
            <Input placeholder="Année de diplôme" value={form.annee_diplome} onChange={(e) => setForm((f) => ({ ...f, annee_diplome: e.target.value }))} />
          </div>
          <Input placeholder="LinkedIn (optionnel)" value={form.linkedin_url} onChange={(e) => setForm((f) => ({ ...f, linkedin_url: e.target.value }))} />
        </>}
        {step === 2 && <>
          <TagInput value={competences} onChange={setCompetences} placeholder="Ajouter une compétence" suggestions={["Communication", "Gestion de projet", "Analyse", "Marketing digital"]} />
          <TagInput value={logiciels} onChange={setLogiciels} placeholder="Ajouter un logiciel" suggestions={["Excel", "Python", "PowerPoint", "Canva", "Notion", "SQL"]} />
          <TagInput value={langues} onChange={setLangues} placeholder="Langue + niveau (ex: Anglais - B2)" suggestions={["Français - Natif", "Anglais - B2", "Espagnol - B1"]} />
        </>}
        {step === 3 && <div className="space-y-4">{renderEntries("Expériences", experiences, setExperiences)}{renderEntries("Formations", formations, setFormations)}{renderEntries("Projets", projets, setProjets)}{renderEntries("Certifications", certifs, setCertifs)}</div>}
        {step === 4 && <>
          <TagInput value={typeContrat} onChange={setTypeContrat} placeholder="Type de contrat (Stage, Alternance...)" suggestions={["Stage", "Alternance", "CDI", "CDD"]} />
          <TagInput value={secteurs} onChange={setSecteurs} placeholder="Secteurs cibles" suggestions={["Tech", "Finance", "Conseil", "Santé", "Luxe"]} />
          <Textarea maxLength={200} rows={4} placeholder="Objectif professionnel (200 caractères)" value={form.objectif_pro} onChange={(e) => setForm((f) => ({ ...f, objectif_pro: e.target.value }))} />
        </>}
        <div className="flex justify-between">
          <Button variant="ghost" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>Retour</Button>
          {step < 4 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Suivant</Button>
          ) : (
            <Button onClick={finish}>Terminer</Button>
          )}
        </div>
      </Card>
    </main>
  );
}
