import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { calLink, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales & confidentialité",
  robots: { index: false },
};

export default function LegalPage() {
  return (
    <section className="pt-36 pb-24 sm:pt-44">
      <Container>
        <h1 className="display max-w-4xl text-[clamp(3rem,8vw,6rem)]">Mentions légales & confidentialité</h1>
        <div className="mt-12 max-w-3xl space-y-10 text-muted [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink">
          <div>
            <h2>Éditeur du site</h2>
            <p>
              {site.name} — [forme juridique, capital social]
              <br />
              [Adresse du siège]
              <br />
              [Numéro d&apos;immatriculation (RCCM / SIRET)]
              <br />
              Email : {site.email} — Téléphone : {site.phone}
              <br />
              Directeur de la publication : {site.founder.name}
            </p>
          </div>
          <div>
            <h2>Hébergement</h2>
            <p>[Nom de l&apos;hébergeur, adresse et contact]</p>
          </div>
          <div>
            <h2>Données personnelles</h2>
            <p>
              Les informations transmises via le formulaire de contact (nom, email, entreprise, description du projet)
              sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni vendues ni partagées et sont
              conservées au maximum 3 ans après notre dernier échange. Vous pouvez demander leur consultation, leur
              modification ou leur suppression à tout moment en écrivant à {site.email}.
            </p>
            {calLink && (
              <p className="mt-4">
                La prise de rendez-vous passe par le service Cal.com. Les informations saisies dans le calendrier (nom,
                email, créneau choisi) lui sont transmises pour organiser l&apos;appel et sont soumises à sa propre
                politique de confidentialité.
              </p>
            )}
          </div>
          <div>
            <h2>Cookies</h2>
            <p>
              Ce site n&apos;utilise pas de cookies publicitaires. Si des outils de mesure d&apos;audience sont ajoutés,
              cette section sera mise à jour et votre consentement sera demandé lorsque la loi l&apos;exige.
            </p>
          </div>
          <div>
            <h2>Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus de ce site (textes, visuels, logo) est la propriété de {site.name}, sauf
              mention contraire. Toute reproduction sans autorisation est interdite.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
