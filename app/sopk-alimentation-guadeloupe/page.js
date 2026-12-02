import SOPK from "@/components/pages/SOPK";
import StructuredData from "@/components/site/StructuredData";
import { buildMetadata, buildFAQJsonLd, buildBreadcrumb } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "SMOP (anciennement SOPK) & alimentation hormonale",
  description:
    "Mieux vivre le SMOP par l'alimentation : cycle irrégulier, fatigue, glycémie, inflammation. Le SMOP — anciennement SOPK — se gère efficacement grâce à la nutrition holistique. Accompagnement naturel à Saint-Claude, Guadeloupe et en visio.",
  path: "/sopk-alimentation-guadeloupe",
  keywords: [
    "SMOP",
    "SOPK",
    "alimentation",
    "équilibre hormonal",
    "nutrition holistique",
    "Guadeloupe",
    "Saint-Claude Guadeloupe",
    "cycle irrégulier",
    "fatigue",
    "fringales",
    "inflammation",
  ],
});

const faqItems = [
  {
    q: "L'alimentation peut-elle vraiment changer les choses avec le SMOP ?",
    a: "Elle ne guérit pas le SMOP, mais elle peut soutenir l'équilibre hormonal, réduire l'inflammation et améliorer le confort au quotidien. Beaucoup de femmes constatent des améliorations sur la fatigue, les fringales et la régularité du cycle.",
  },
  {
    q: "Faut-il arrêter le gluten ou les produits laitiers ?",
    a: "Pas forcément. Ces questions se traitent au cas par cas selon ta situation. Il n'existe pas de liste universelle d'aliments à supprimer avec le SMOP.",
  },
  {
    q: "Cet accompagnement remplace-t-il mon suivi gynécologique ?",
    a: "Non. Mon accompagnement est complémentaire à ton suivi médical, jamais en remplacement.",
  },
  {
    q: "Puis-je être accompagnée si je suis en métropole ?",
    a: "Oui, les consultations en visio sont disponibles partout en France.",
  },
];

export default function Page() {
  return (
    <>
      <StructuredData id="jsonld-faq-sopk" data={buildFAQJsonLd(faqItems)} />
      <StructuredData
        id="jsonld-bc-sopk"
        data={buildBreadcrumb([
          { name: "Accueil", path: "/" },
          { name: "SMOP", path: "/sopk-alimentation-guadeloupe" },
        ])}
      />
      <SOPK />
    </>
  );
}
