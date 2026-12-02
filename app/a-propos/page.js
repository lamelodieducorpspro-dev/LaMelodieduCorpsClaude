import APropos from "@/components/pages/APropos";
import StructuredData from "@/components/site/StructuredData";
import { buildMetadata, personJsonLd, buildBreadcrumb } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Apolline Maysounabe — praticienne",
  description:
    "Apolline Maysounabe, praticienne en nutrition holistique et santé féminine à Saint-Claude, Guadeloupe. Certifiée, passionnée par la santé féminine naturelle. Découvre son parcours.",
  path: "/a-propos",
  type: "profile",
  keywords: [
    "Apolline Maysounabe",
    "praticienne santé féminine",
    "professeure de yoga",
    "Kundalini Yoga",
    "Yin Yoga",
    "Saint-Claude Guadeloupe",
    "Guadeloupe",
    "santé hormonale féminine",
  ],
});

export default function Page() {
  return (
    <>
      <StructuredData id="jsonld-person-apropos" data={personJsonLd} />
      <StructuredData
        id="jsonld-bc-apropos"
        data={buildBreadcrumb([
          { name: "Accueil", path: "/" },
          { name: "À propos", path: "/a-propos" },
        ])}
      />
      <APropos />
    </>
  );
}
