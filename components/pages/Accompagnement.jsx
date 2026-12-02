import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, MapPin, Laptop, Sparkles, Heart, Moon, Brain, Leaf, Wind } from "lucide-react";
import { IMG } from "@/lib/constants";

const pourQui = [
  "Souffre de SMOP (anciennement SOPK), d'endométriose ou de troubles du cycle",
  "A un SPM marqué ou des règles douloureuses",
  "Traverse la ménopause ou la périménopause",
  "Ressent une fatigue chronique inexpliquée",
  "A des troubles digestifs persistants",
  "Veut soutenir son équilibre hormonal par son alimentation et son mode de vie",
  "Cherche à comprendre son corps, pas juste à perdre du poids",
];

const leviers = [
  { icon: Sparkles, t: "Nutrition", d: "Ajustements concrets, adaptés à ta vie en Guadeloupe. Pas de suppression brutale, pas de frustration." },
  { icon: Heart, t: "Cycle féminin & hormones", d: "Comprendre les phases du cycle et adapter l'alimentation en conséquence." },
  { icon: Moon, t: "Sommeil & récupération", d: "Le sommeil est un pilier hormonal fondamental." },
  { icon: Brain, t: "Gestion du stress", d: "Un des facteurs qui influencent l'équilibre hormonal. On identifie tes tensions et on met en place des outils concrets." },
  { icon: Leaf, t: "Plantes & compléments", d: "Quand c'est adapté, pour soutenir naturellement." },
  { icon: Wind, t: "Mouvement & respiration", d: "J'intègre le yoga et la respiration quand c'est pertinent." },
];

export default function Accompagnement() {
  return (
    <>
      <section className="pt-4 pb-16 md:pt-44 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <p className="overline mb-5">Mon accompagnement</p>
            <h1 className="font-serif text-4xl md:text-6xl text-forest leading-[1.1] tracking-tight mb-6">
              Accompagnement en <em className="text-terracotta">Nutrition</em> et <em className="text-terracotta">Santé hormonale féminine</em> à Saint-Claude
            </h1>
            <p className="text-lg text-[#4A5D54] leading-relaxed mb-6">
              Un suivi global, personnalisé et progressif — spécialisé en santé hormonale féminine.
              SMOP · Endométriose · SPM · Ménopause · Fatigue chronique · Digestion.
            </p>
            <div className="flex flex-wrap gap-6 mb-8 text-sm text-[#4A5D54]">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-sage" /> Saint-Claude</span>
              <span className="inline-flex items-center gap-2"><Laptop className="w-4 h-4 text-sage" /> Visio France</span>
            </div>
            <Link href="/tarifs" data-testid="accomp-hero-cta" className="btn-primary">
              Réserver mon appel découverte gratuit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <Image src={IMG.life1} alt="" width={560} height={560} className="w-full rounded-[2rem] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream-2">
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-6">Tu en as assez des solutions qui ne durent pas ?</h2>
          <p className="text-[#4A5D54] leading-relaxed max-w-3xl mx-auto">
            Prendre soin de sa santé, ce n'est pas chercher une solution miracle ni appliquer des règles toutes faites.
            C'est apprendre à comprendre son corps, ses besoins et les déséquilibres qui s'expriment au quotidien.
            Mon accompagnement t'aide à faire le lien entre tes symptômes, ton alimentation, ton mode de vie,
            ton stress, ta digestion et ton équilibre hormonal.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <p className="overline mb-5">Pour qui</p>
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-10">Cet accompagnement s'adresse à toi si tu es une femme qui...</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {pourQui.map((b, i) => (
              <li key={i} className="bg-white rounded-2xl p-5 border border-[#E2DCD0] flex gap-3 items-start">
                <Check className="w-5 h-5 text-terracotta mt-0.5 flex-shrink-0" />
                <span className="text-[#1A2421]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-cream-2">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="overline mb-5">Mon approche</p>
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-10 max-w-2xl">Je regarde tout, pas juste ton assiette</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {leviers.map((l) => {
              const Icon = l.icon;
              return (
                <div key={l.t} className="bg-white rounded-[1.5rem] p-7 border border-[#E2DCD0]">
                  <div className="w-12 h-12 rounded-full bg-cream-2 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-terracotta" />
                  </div>
                  <h3 className="font-serif text-2xl text-forest mb-2 font-medium">{l.t}</h3>
                  <p className="text-[0.9375rem] text-[#4A5D54] leading-relaxed">{l.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <p className="overline mb-5">Déroulement</p>
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-10">Comment se déroule concrètement un accompagnement ?</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "L'appel découverte", p: "Gratuit · 15 min · Sans engagement",
                d: "Tu me décris ta situation, tes symptômes, tes attentes. Je t'explique comment je travaille. Repars avec de la clarté." },
              { n: "02", t: "Les 2 séances bilan", p: "2 × 2h · 110€ la séance",
                d: "Deux temps pour tout poser : histoire de santé, alimentation, cycle, énergie, sommeil, stress, digestion, objectifs. Repars avec un plan d'action personnalisé et co-construit." },
              { n: "03", t: "Les 3 séances de suivi", p: "3 × 1h30 · 80€ la séance",
                d: "Sur 3 à 4 mois. On ajuste, on approfondit, on consolide. Disponibilité par message entre les séances, et possibilité d'ajouter des séances de suivi si besoin." },
            ].map((s) => (
              <div key={s.n} className="grid md:grid-cols-12 gap-6 bg-cream-2 rounded-[2rem] p-8 md:p-12">
                <div className="md:col-span-2 font-serif text-6xl text-terracotta">{s.n}</div>
                <div className="md:col-span-7">
                  <h3 className="font-serif text-2xl text-forest mb-2">{s.t}</h3>
                  <p className="text-[#4A5D54] leading-relaxed">{s.d}</p>
                </div>
                <div className="md:col-span-3 flex md:items-center md:justify-end">
                  <span className="inline-block bg-white text-forest text-sm px-4 py-2 rounded-full font-medium border border-[#E2DCD0]">{s.p}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[#4A5D54] leading-relaxed mt-8 max-w-3xl">
            L'accompagnement se construit sur une base de <strong className="text-forest font-medium">5 séances</strong> —
            2 séances bilan puis 3 séances de suivi, soit 460€ au total. Si ta situation le demande,
            on peut ajouter des séances de suivi à ton rythme (1h30 · 80€).
            Séances en cabinet à Saint-Claude ou en visio partout en France.
          </p>
        </div>
      </section>

      <section className="py-20 bg-cream-2">
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-forest mb-6">Le premier pas ne coûte rien</h2>
          <p className="text-[#4A5D54] leading-relaxed mb-8 max-w-2xl mx-auto">
            Un appel de 15 minutes. Gratuit. Sans engagement. Tu me parles de toi, je t'explique comment je peux t'aider.
          </p>
          <Link href="/tarifs" className="btn-primary" data-testid="accomp-final-cta">
            Réserver mon appel découverte gratuit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
