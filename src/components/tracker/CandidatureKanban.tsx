"use client";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { STATUS_LABELS } from "@/lib/utils";

const STATUTS = ["a_postuler", "envoye", "relance", "entretien", "accepte", "refuse"] as const;
type Item = { id: string; entreprise: string; poste: string; statut: string };

export default function CandidatureKanban({
  items,
  draggedId,
  setDraggedId,
  onDropStatus,
}: {
  items: Item[];
  draggedId: string | null;
  setDraggedId: (id: string | null) => void;
  onDropStatus: (id: string, statut: string) => void;
}) {
  return (
    <div className="mt-6 grid gap-3 lg:grid-cols-3 xl:grid-cols-6">
      {STATUTS.map((col) => (
        <Card key={col}>
          <p className="mb-2 text-sm font-semibold">{STATUS_LABELS[col]}</p>
          <div
            className="min-h-24 space-y-2 rounded-xl border border-dashed border-violet-100 p-2"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (!draggedId) return;
              onDropStatus(draggedId, col);
              setDraggedId(null);
            }}
          >
            {items.filter((i) => i.statut === col).map((i) => (
              <div
                key={i.id}
                className="cursor-grab rounded border bg-white p-2 text-sm active:cursor-grabbing"
                draggable
                onDragStart={() => setDraggedId(i.id)}
              >
                <p className="font-medium">{i.entreprise}</p>
                <p className="text-xs text-gray-600">{i.poste}</p>
                <Badge status={i.statut}>{STATUS_LABELS[i.statut] || i.statut}</Badge>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
