"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { createClient } from "@/lib/supabase/client";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function PremiumPage() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState("");
  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Stepwise Premium — Bientôt disponible</h1>
      <p className="mt-2 text-gray-600">Rejoins la liste d&apos;attente et sois notifié en priorité.</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <ul className="list-disc space-y-2 pl-5 text-gray-700">
            <li>Candidatures IA illimitées</li>
            <li>Coach entretien avancé avec simulations sectorielles</li>
            <li>Insights analytics premium et recommandations actionnables</li>
            <li>Templates CV/LM premium et relances automatiques</li>
          </ul>
        </Card>
        <Card className="max-w-md">
        <Input placeholder="Ton email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button className="mt-3" onClick={async () => {
          const supabase = createClient();
          await supabase.from("waitlist").insert({ email });
          setOk("Inscription enregistrée.");
        }}>Rejoindre la liste d&apos;attente</Button>
        {ok && <p className="mt-2 text-sm text-green-700">{ok}</p>}
        <a href="/dashboard" className="mt-4 inline-block text-sm text-violet-700 underline">Retour dashboard</a>
        </Card>
      </div>
    </AppShell>
  );
}
