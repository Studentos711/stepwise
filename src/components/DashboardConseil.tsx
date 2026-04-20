"use client";

import { useEffect, useState } from "react";
import Card from "@/components/ui/Card";
import SkeletonLoader from "@/components/ui/SkeletonLoader";

export default function DashboardConseil({ profil }: { profil: Record<string, unknown> }) {
  const [conseil, setConseil] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/dashboard/conseil", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profil }),
        });
        const json = await res.json();
        setConseil(json.conseil ?? "Prends 20 minutes pour personnaliser ton titre LinkedIn selon ton poste cible.");
      } finally {
        setLoading(false);
      }
    })();
  }, [profil]);

  return (
    <Card className="mt-6">
      <p className="text-sm font-medium text-violet-700">Conseil du jour</p>
      {loading ? <SkeletonLoader className="mt-3 h-5 w-4/5" /> : <p className="mt-2 text-sm text-gray-700">{conseil}</p>}
    </Card>
  );
}
