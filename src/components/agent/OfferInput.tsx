"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";

type AgentForm = {
  poste: string;
  entreprise: string;
  type_contrat: string;
  secteur: string;
  lien_offre: string;
  description_offre: string;
};

export default function OfferInput({
  form,
  setForm,
  erreur,
  onSubmit,
}: {
  form: AgentForm;
  setForm: React.Dispatch<React.SetStateAction<AgentForm>>;
  erreur: string;
  onSubmit: () => void;
}) {
  return (
    <Card className="space-y-3">
      <h1 className="text-2xl font-bold">Agent de candidature</h1>
      {(["poste", "entreprise", "secteur", "lien_offre"] as const).map((f) => (
        <Input
          key={f}
          placeholder={f === "lien_offre" ? "Lien de l'offre (optionnel)" : f[0].toUpperCase() + f.slice(1)}
          onChange={(e) => setForm((x) => ({ ...x, [f]: e.target.value }))}
        />
      ))}
      <Select
        value={form.type_contrat}
        onChange={(e) => setForm((x) => ({ ...x, type_contrat: e.target.value }))}
      >
        <option>Stage</option>
        <option>Alternance</option>
        <option>CDI</option>
        <option>CDD</option>
      </Select>
      <Textarea
        rows={8}
        placeholder="Colle ici le texte complet de l'offre"
        onChange={(e) =>
          setForm((x) => ({ ...x, description_offre: e.target.value }))
        }
      />
      {erreur && (
        <p className="text-red-600">
          {erreur}{" "}
          {erreur.includes("limite") && (
            <a className="underline" href="/premium">
              Aller à Premium
            </a>
          )}
        </p>
      )}
      <Button onClick={onSubmit}>🤖 Analyser et générer ma candidature</Button>
    </Card>
  );
}
