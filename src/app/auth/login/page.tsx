"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const router = useRouter();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setErreur(error.message);
    const { data: profile } = await supabase.from("profiles").select("profil_complet").single();
    router.push(profile?.profil_complet ? "/dashboard" : "/onboarding");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F7FF] p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md">
        <Card elevated className="p-8">
        <Image
          src="/logo.svg"
          alt="Stepwise"
          width={150}
          height={44}
          loading="eager"
          style={{ height: "auto" }}
        />
        <h1 className="mt-4 text-2xl font-bold">Connexion</h1>
        <p className="mt-1 text-sm text-gray-600">Accède à ton tableau de bord candidature.</p>
        <div className="mt-5 space-y-3">
          <Input type="email" aria-label="Adresse email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
          <Input type="password" aria-label="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" required />
          {erreur && <p className="text-sm text-red-600">{erreur}</p>}
          <Button className="w-full py-3">Se connecter</Button>
          <p className="text-sm text-gray-600">Pas encore de compte ? <Link href="/auth/register" className="text-violet-700 underline">Créer mon compte</Link></p>
        </div>
        </Card>
      </form>
    </main>
  );
}
