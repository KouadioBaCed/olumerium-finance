import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité d’Olumerium Finance.",
};

export default function ConfidentialitePage() {
  return (
    <section className="bg-white py-32">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-navy">
          Politique de confidentialité
        </h1>
        <div className="mt-10 space-y-6 font-body text-sm leading-relaxed text-slate">
          <p>
            OLUMERIUM FINANCE accorde une attention particulière à la
            confidentialité et à la protection des informations transmises par
            les visiteurs de ce site, notamment via le formulaire de contact.
          </p>
          <p>
            Le détail de notre politique de traitement des données
            personnelles (finalités, durées de conservation, droits des
            personnes concernées) sera publié ici dès sa validation officielle
            par la direction d’OLUMERIUM FINANCE.
          </p>
          <p>
            Pour toute question relative à la confidentialité de vos données,
            vous pouvez nous contacter à l’adresse{" "}
            <a href={`mailto:${COMPANY.email}`} className="text-gold hover:underline">
              {COMPANY.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
