"use client";

import Button from "@/components/ui/Button";
import { STATUS_LABELS } from "@/lib/utils";

const STATUTS = ["a_postuler", "envoye", "relance", "entretien", "accepte", "refuse"] as const;

type Item = { id: string; entreprise: string; poste: string; type_contrat: string; statut: string; date_candidature: string };

export default function CandidatureTable({
  items,
  onUpdateStatus,
  onRelance,
}: {
  items: Item[];
  onUpdateStatus: (id: string, s: string) => void;
  onRelance: (i: Item) => void;
}) {
  return (
    <>
      <table className="hidden w-full text-left text-sm md:table">
        <thead><tr><th>Entreprise</th><th>Poste</th><th>Type</th><th>Statut</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} className="border-t">
              <td>{i.entreprise}</td><td>{i.poste}</td><td>{i.type_contrat}</td><td>{i.statut}</td>
              <td className="space-x-2">
                <select className="rounded border px-2 py-1" value={i.statut} onChange={(e) => onUpdateStatus(i.id, e.target.value)}>
                  {STATUTS.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                </select>
                <Button variant="ghost" className="px-3 py-1" onClick={() => onRelance(i)}>Préparer la relance</Button>
                <a className="rounded border px-3 py-1 text-sm" href={`/entretien?candidature_id=${i.id}`}>Préparer l&apos;entretien</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="grid gap-3 md:hidden">
        {items.map((i) => (
          <div key={i.id} className="rounded-xl border p-3">
            <p className="font-semibold">{i.entreprise}</p>
            <p className="text-sm text-gray-600">{i.poste}</p>
            <div className="mt-2 flex gap-2">
              <select className="rounded border px-2 py-1 text-sm" value={i.statut} onChange={(e) => onUpdateStatus(i.id, e.target.value)}>
                {STATUTS.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
              </select>
              <Button variant="ghost" className="px-3 py-1 text-xs" onClick={() => onRelance(i)}>Relance</Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
