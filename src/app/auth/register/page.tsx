"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function RegisterPage() {
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const router = useRouter();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { prenom } },
    });
    if (error) return setErreur(error.message);
    router.push("/onboarding");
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
        <h1 className="mt-4 text-2xl font-bold">Créer mon compte</h1>
        <p className="mt-1 text-sm text-gray-600">Ton profil une fois, des candidatures optimisées ensuite.</p>
        <div className="mt-5 space-y-3">
          <Input aria-label="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Prénom" required />
          <Input type="email" aria-label="Adresse email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
          <Input type="password" aria-label="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" required />
          {erreur && <p className="text-sm text-red-600">{erreur}</p>}
          <Button className="w-full py-3">S&apos;inscrire</Button>
          <p className="text-sm text-gray-600">Déjà inscrit ? <Link href="/auth/login" className="text-violet-700 underline">Se connecter</Link></p>
        </div>
        </Card>
      </form>
    </main>
  );
}
