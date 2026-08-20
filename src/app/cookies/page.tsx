import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Politique cookies",
  description: "Politique de gestion des cookies d’Olumerium Finance.",
};

export default function CookiesPage() {
  return (
    <section className="bg-white py-32">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-navy">
          Politique cookies
        </h1>
        <div className="mt-10 space-y-6 font-body text-sm leading-relaxed text-slate">
          <p>
            Ce site peut utiliser des cookies techniques nécessaires à son bon
            fonctionnement.
          </p>
          <p>
            Le détail de notre politique de gestion des cookies sera publié ici
            dès sa validation officielle par la direction d’OLUMERIUM FINANCE.
          </p>
        </div>
      </Container>
    </section>
  );
}
