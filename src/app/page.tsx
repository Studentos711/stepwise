import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F7FF] text-[#0F172A]">
      <header className="sticky top-0 z-10 border-b border-violet-100 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <Image
            src="/logo.svg"
            alt="Stepwise"
            width={170}
            height={50}
            loading="eager"
            style={{ height: "auto" }}
          />
          <div className="hidden gap-6 md:flex">
            <a href="#fonctionnalites">Fonctionnalités</a>
            <a href="#comment">Comment ça marche</a>
          </div>
          <div className="flex gap-2">
            <Link href="/auth/login" className="rounded-xl border border-violet-600 px-4 py-2 text-violet-700">
              Se connecter
            </Link>
            <Link href="/auth/register" className="stepwise-gradient rounded-xl px-4 py-2 text-white">
              Commencer gratuitement
            </Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-6">
        <section className="grid items-center gap-8 py-16 lg:grid-cols-2">
          <AnimateIn><h1 className="text-5xl font-bold lg:text-6xl">Trouve ton stage. L&apos;IA fait le reste.</h1></AnimateIn>
          <AnimateIn delay={0.1}><p className="text-lg text-gray-600">Stepwise analyse les offres, génère ton CV et ta lettre adaptés, prépare tes entretiens et suit tes candidatures automatiquement.</p></AnimateIn>
          <AnimateIn delay={0.2}><div className="flex gap-3"><Link href="/auth/register" className="stepwise-gradient rounded-xl px-5 py-3 text-white">Créer mon compte gratuitement</Link><button className="rounded-xl border px-5 py-3">Voir une démo</button></div></AnimateIn>
          <AnimateIn delay={0.3}><div className="rounded-2xl bg-white p-6 shadow"><p className="text-sm text-gray-500">Chargé de marketing digital — Startup X</p><p className="mt-2 text-3xl font-bold text-violet-700">Score de compatibilité: 84%</p></div></AnimateIn>
        </section>
        <section id="comment" className="py-16">
          <AnimateIn><h2 className="text-3xl font-bold">Comment ça marche</h2></AnimateIn>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["1", "Tu colles l'offre", "Copie l'intitulé et la description depuis LinkedIn, Indeed ou n'importe quelle plateforme."],
              ["2", "L'agent prépare tout", "CV adapté, lettre personnalisée, message LinkedIn et score de compatibilité."],
              ["3", "Tu postules en 1 clic", "Tu valides, Stepwise enregistre et planifie les relances automatiquement."],
            ].map(([idx, title, text], i) => (
              <AnimateIn delay={0.1 * i} key={idx}>
                <div className="hover-lift rounded-2xl bg-white p-5 shadow">
                  <p className="text-sm font-semibold text-violet-700">Étape {idx}</p>
                  <h3 className="mt-2 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{text}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>
        <section id="fonctionnalites" className="py-16">
          <h2 className="text-3xl font-bold">Fonctionnalités</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Agent de candidature IA", "Tracker intelligent", "Coach entretien", "Analyse de performance", "Profil évolutif"].map((f) => (
              <div key={f} className="hover-lift rounded-2xl bg-white p-5 shadow"><p className="font-semibold">{f}</p></div>
            ))}
          </div>
        </section>
        <section className="py-16">
          <h2 className="text-3xl font-bold">Plans Stepwise</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-5 shadow">
              <h3 className="text-xl font-bold">Gratuit</h3>
              <p className="mt-2 text-sm text-gray-600">Profil + 5 candidatures IA/mois + tracker</p>
            </div>
            <div className="rounded-2xl border-2 border-violet-200 bg-white p-5 shadow">
              <h3 className="text-xl font-bold">Premium</h3>
              <p className="mt-2 text-sm text-gray-600">Illimité + coach avancé + analytics — bientôt disponible</p>
              <Link href="/premium" className="mt-4 inline-block rounded-xl border border-violet-600 px-4 py-2 text-violet-700">Rejoindre la liste d&apos;attente</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-6 text-sm text-gray-600">
          <Image
            src="/logo.svg"
            alt="Stepwise"
            width={130}
            height={36}
            style={{ height: "auto" }}
          />
          <p>contact@stepwise.fr</p>
        </div>
      </footer>
    </div>
  );
}
