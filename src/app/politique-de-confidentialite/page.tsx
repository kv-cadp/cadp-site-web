import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles du site cadp.pro. RGPD, droits des utilisateurs, cookies, hébergement.",
  path: "/politique-de-confidentialite",
});

export default function PolitiqueConfidentialitePage() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-navy-deep mb-4">Politique de confidentialité</h1>
        <p className="text-gray-mid text-sm mb-10">Dernière mise à jour : novembre 2026</p>

        <div className="space-y-10 text-sm leading-relaxed">
          {/* 1. Responsable de traitement */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">1. Responsable du traitement</h2>
            <div className="text-gray-mid space-y-1">
              <p>Le responsable du traitement des données collectées sur le site cadp.pro est :</p>
              <p className="mt-2"><strong className="text-gray-dark">SAS Campus Alternance Drôme Provence - CADP</strong></p>
              <p>2 Boulevard Frédéric Mistral, 26700 Pierrelatte</p>
              <p>SIRET : 932 985 922 00024</p>
              <p>Contact RGPD : <a href="mailto:contact@cadp.pro" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep">contact@cadp.pro</a></p>
              <p>Téléphone : <a href="tel:+33475003456" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep">04 75 00 34 56</a></p>
            </div>
          </div>

          {/* 2. Données collectées */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">2. Données personnelles collectées</h2>
            <div className="text-gray-mid space-y-4">
              <p>
                Nous collectons des données personnelles uniquement lorsque vous les transmettez volontairement via les formulaires du site. En dehors de la mesure d&apos;audience décrite à la section 8, aucune donnée n&apos;est collectée automatiquement.
              </p>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Formulaire de contact (/contact)</h3>
                <p>Données collectées : prénom, nom, adresse email, numéro de téléphone, objet de la demande, message.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Aide au choix (/orientation)</h3>
                <p>Réponses demandées : profil (collège, lycée, adulte, parent), diplôme, tranche d&apos;âge, permis, réactions aux situations de travail, date d&apos;entrée souhaitée, situation vis-à-vis d&apos;une entreprise. Ces réponses restent dans votre navigateur et ne sont pas enregistrées, sauf si vous demandez à être rappelé(e) : prénom, nom, email, téléphone, ville, commentaire ; un résumé de vos réponses et les formations retenues sont alors joints à votre demande.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Questionnaire entreprise (/entreprise-besoin)</h3>
                <p>Données collectées : secteur d&apos;activité, effectif, missions souhaitées, critères de recrutement. Si vous choisissez d&apos;être recontacté(e) : nom de l&apos;entreprise, commune, nom, prénom, fonction, email, téléphone, commentaire.</p>
                <p className="mt-2">Les informations que vous saisissez (entreprise, commune, effectif, secteur, vos nom, prénom, fonction, courriel et téléphone, missions et formations souhaitées, commentaire) sont transmises au campus pour vous recontacter et étudier votre besoin d&apos;alternant. Base légale : intérêt légitime du campus à répondre à votre demande. Conservation : 3 ans après le dernier contact si aucune collaboration ne s&apos;engage ; 5 ans après la fin de la relation sinon. Destinataire : l&apos;équipe de direction du campus. Vos droits : <a href="mailto:dpo@cadp.pro" className="underline">dpo@cadp.pro</a>.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Candidature ou demande d&apos;information (/candidater)</h3>
                <p>Données collectées : prénom, nom, email, téléphone, date de naissance (facultative), situation actuelle, formations souhaitées, question posée.</p>
                <p className="mt-2">La date de naissance sert à identifier un candidat mineur. Les coordonnées du représentant légal ne sont pas demandées sur les formulaires du site : elles le sont ensuite, dans l&apos;espace candidat. Aucun message ne lui est adressé avant qu&apos;elles soient indiquées ; il reçoit ensuite copie des messages du campus. L&apos;accord de présentation aux entreprises est donné par le jeune lui-même à partir de 15 ans, son représentant légal étant informé.</p>
              </div>

              <p>
                Les candidatures, les demandes d&apos;information (/candidater), les demandes de contact du questionnaire d&apos;orientation et celles du questionnaire entreprise sont enregistrées dans <strong className="text-gray-dark">CADP Connect</strong>, l&apos;outil de recrutement du CADP (app.cadp.pro). Pour une candidature, une case à cocher recueille en plus votre accord pour que votre profil soit présenté aux entreprises qui recrutent des alternants.
              </p>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Inscription candidat à un Alternance Dating (/dating-guilherand/candidat, /dating-pierrelatte/candidat)</h3>
                <p>Données collectées : prénom, nom, téléphone, commune de résidence, permis B, véhicule, email (facultatif).</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Confirmation de venue employeur à un Alternance Dating (/dating-guilherand/employeur, /dating-pierrelatte/employeur)</h3>
                <p>Données collectées : nom de la structure, SIRET (facultatif), prénom, nom, fonction, email, téléphone, nombre de postes, nombre de personnes présentes, commentaire (facultatif).</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Questionnaire des besoins des entreprises de Guilherand-Granges (/guilherand-granges)</h3>
                <p>Ce questionnaire, relayé par la mairie de Guilherand-Granges, est un formulaire Tally intégré à la page : les réponses sont enregistrées par Tally pour le compte du CADP ; le site cadp.pro ne les reçoit pas et ne les conserve pas. Réponses demandées : activité, effectif, difficultés rencontrées, compétences recherchées, mission à confier, formes d&apos;aide, niveau, échéance, durée et organisation de formation souhaitées, périodes de forte activité, expériences de formation passées. Si vous demandez la synthèse ou un échange : nom, prénom, fonction, entreprise, commune (facultative), courriel, téléphone.</p>
                <p className="mt-2">Finalité : préparer l&apos;ouverture du campus à Guilherand-Granges, vous envoyer la synthèse des réponses ou vous recontacter. La mairie reçoit seulement la synthèse anonyme, jamais vos coordonnées. Base légale : intérêt légitime du campus pour les réponses ; votre consentement, donné en cochant la case, pour vos coordonnées. Conservation : coordonnées supprimées au plus tard 12 mois après votre dernier échange avec nous ; réponses supprimées au plus tard 12 mois après la clôture du questionnaire, seule la synthèse anonyme étant gardée. Vos droits : <a href="mailto:dpo@cadp.pro" className="underline">dpo@cadp.pro</a>.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Questionnaire de suivi des diplômés (/questionnaires/poursuite)</h3>
                <p>Ce questionnaire est un formulaire Tally intégré à la page : les réponses sont enregistrées par Tally pour le compte du CADP ; le site cadp.pro ne les reçoit pas et ne les conserve pas. Réponses demandées : nom, prénom, formation suivie, situation actuelle (emploi, poursuite d&apos;études, recherche d&apos;emploi ou autre) et précisions, avis sur la formation, difficultés rencontrées ; courriel et téléphone si vous acceptez d&apos;être recontacté ou de recevoir l&apos;invitation à laisser un avis Google.</p>
                <p className="mt-2">Finalité : suivre le devenir des apprenants, mesurer leur satisfaction et améliorer les formations, dans le cadre des obligations de suivi des résultats de la certification Qualiopi. Base légale : intérêt légitime du campus pour les réponses ; votre consentement, donné en cochant la case, pour être recontacté ou recevoir l&apos;invitation à un avis Google. Conservation : 3 ans à compter de la fin de la formation. Vos droits : <a href="mailto:dpo@cadp.pro" className="underline">dpo@cadp.pro</a>.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-dark mb-1">Autorisation d&apos;utilisation de l&apos;image (/questionnaires/image)</h3>
                <p>Ce formulaire Tally, intégré à la page, enregistre votre nom, votre prénom et votre choix d&apos;autoriser ou non le CADP à utiliser les photographies et vidéos de la cérémonie de remise des diplômes sur son site, sa fiche Google, ses réseaux sociaux et ses supports imprimés. Le site cadp.pro ne reçoit pas ces données.</p>
                <p className="mt-2">Base légale : votre consentement, libre et facultatif ; refuser n&apos;a aucune conséquence. Durée de l&apos;autorisation : 5 ans, avec retrait possible à tout moment. Conservation de la preuve de votre choix : pendant la durée de l&apos;autorisation. Vos droits : <a href="mailto:dpo@cadp.pro" className="underline">dpo@cadp.pro</a>.</p>
              </div>
            </div>
          </div>

          {/* 3. Finalités */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">3. Finalités du traitement</h2>
            <div className="text-gray-mid">
              <p>Vos données sont collectées et traitées pour les finalités suivantes :</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Répondre à vos demandes d&apos;information (formulaire de contact)</li>
                <li>Vous fournir des recommandations d&apos;orientation personnalisées (questionnaire candidat)</li>
                <li>Vous recommander un profil d&apos;alternant adapté à vos besoins (questionnaire entreprise)</li>
                <li>Vous recontacter si vous en avez fait la demande</li>
                <li>Enregistrer votre candidature ou votre demande dans CADP Connect et, pour une candidature, vous donner accès à votre espace candidat</li>
                <li>Assurer la mise en relation entre candidats et entreprises partenaires</li>
                <li>Organiser les Alternance Dating : préparer l&apos;accueil des participants et présenter les candidatures des candidats inscrits aux employeurs présents</li>
              </ul>
            </div>
          </div>

          {/* 4. Base légale */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">4. Base légale du traitement</h2>
            <div className="text-gray-mid space-y-2">
              <p>
                <strong className="text-gray-dark">Mesures précontractuelles</strong>{" "}(article 6.1.b du RGPD) : répondre à vos demandes (contact, information, test d&apos;orientation), examiner votre candidature, organiser votre venue à un Alternance Dating, préparer le contrat d&apos;apprentissage.
              </p>
              <p>
                <strong className="text-gray-dark">Consentement</strong>{" "}(article 6.1.a du RGPD), recueilli par une case à cocher : présentation de votre candidature aux entreprises (candidature sur le site, inscription à un Alternance Dating). Vous pouvez le retirer à tout moment en nous écrivant (voir « Vos droits » ci-dessous).
              </p>
            </div>
          </div>

          {/* 5. Durée de conservation */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">5. Durée de conservation</h2>
            <p className="text-gray-mid">
              Candidatures et demandes enregistrées dans CADP Connect : <strong className="text-gray-dark">2 ans après le dernier contact</strong> pour un dossier non admis, puis anonymisation. Autres données (contact, Alternance Dating, informations de contrat) : <strong className="text-gray-dark">3 ans au plus après le dernier contact</strong>. Passé ces délais, elles sont supprimées ou anonymisées.
            </p>
          </div>

          {/* 6. Destinataires */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">6. Destinataires des données</h2>
            <div className="text-gray-mid space-y-2">
              <p>
                Vos données sont destinées à l&apos;équipe pédagogique et administrative du CADP, et aux seuls destinataires indiqués ci-dessous.
              </p>
              <p>
                <strong className="text-gray-dark">Aucune donnée n&apos;est vendue ou louée, ni transmise à des tiers à des fins commerciales ou publicitaires.</strong>
              </p>
              <p>
                Alternance Dating : la candidature des candidats inscrits est présentée aux employeurs présents le jour de l&apos;événement, pour organiser les entretiens, avec l&apos;accord donné lors de l&apos;inscription.
              </p>
              <p>
                Candidature (/candidater) : avec l&apos;accord donné en cochant la case du formulaire, votre profil est présenté aux entreprises qui recrutent des alternants.
              </p>
              <p>
                Informations de contrat (/entreprises/infos-contrat) : elles sont transmises au CFA IFIR, partenaire du CADP, pour l&apos;établissement du contrat d&apos;apprentissage.
              </p>
              <p>
                Questionnaires de Guilherand-Granges et des diplômés, autorisation d&apos;image : Tally, société établie en Belgique, enregistre les réponses en tant que sous-traitant du CADP.
              </p>
              <p>
                Sous-traitants techniques d&apos;acheminement des messages par email : Web3Forms pour le formulaire de contact (/contact) et, en secours seulement, pour les formulaires de candidature et d&apos;orientation lorsque CADP Connect ne répond pas ; Resend pour les formulaires des Alternance Dating et des informations de contrat, ainsi que pour les e-mails envoyés par CADP Connect.
              </p>
            </div>
          </div>

          {/* 7. Droits des personnes */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">7. Vos droits</h2>
            <div className="text-gray-mid space-y-2">
              <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong className="text-gray-dark">Droit d&apos;accès :</strong> obtenir une copie de vos données personnelles</li>
                <li><strong className="text-gray-dark">Droit de rectification :</strong> corriger des données inexactes ou incomplètes</li>
                <li><strong className="text-gray-dark">Droit d&apos;effacement :</strong> demander la suppression de vos données</li>
                <li><strong className="text-gray-dark">Droit d&apos;opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong className="text-gray-dark">Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                <li><strong className="text-gray-dark">Droit à la limitation :</strong> demander la restriction du traitement</li>
              </ul>
              <p className="mt-3">
                Pour exercer ces droits, contactez-nous à : <a href="mailto:contact@cadp.pro" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep">contact@cadp.pro</a>
              </p>
              <p>
                Vous disposez également du droit d&apos;introduire une réclamation auprès de la CNIL (Commission Nationale de l&apos;Informatique et des Libertés) : <span className="text-gray-dark">www.cnil.fr</span>.
              </p>
            </div>
          </div>

          {/* 8. Cookies */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">8. Cookies</h2>
            <div className="text-gray-mid space-y-2">
              <p>
                <strong className="text-gray-dark">Ce site ne dépose pas de cookies de suivi, de publicité ni de mesure d&apos;audience.</strong>
              </p>
              <p>
                Seuls des cookies strictement nécessaires au fonctionnement technique du site peuvent être déposés par l&apos;hébergeur (Vercel). Ces cookies ne nécessitent pas votre consentement conformément à la réglementation en vigueur.
              </p>
              <p>
                <strong className="text-gray-dark">Mesure d&apos;audience.</strong>{" "}Pour améliorer le site, nous comptons les
                pages vues avec Vercel Web Analytics, l&apos;outil de notre hébergeur. Aucun cookie ni autre traceur n&apos;est
                déposé sur votre appareil : votre visite n&apos;est reconnue que pour la journée, par une empreinte technique
                renouvelée chaque jour. Les adresses des pages sont transmises sans paramètres, et rien de ce que vous saisissez
                dans les formulaires n&apos;est collecté. Les statistiques produites sont anonymes et réservées au campus. Base
                légale : intérêt légitime du campus à améliorer son site. Vercel est établi aux États-Unis ; les transferts sont
                encadrés par le cadre de protection des données UE-États-Unis auquel Vercel adhère. Vos droits :{" "}
                <a href="mailto:dpo@cadp.pro" className="underline">dpo@cadp.pro</a>.
              </p>
              <p>
                Sur la page Contact, la carte Google Maps n&apos;est chargée que si vous cliquez sur « Afficher la carte ». Google peut alors déposer ses propres cookies, régis par sa politique de confidentialité.
              </p>
            </div>
          </div>

          {/* 9. Hébergement */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">9. Hébergement des données</h2>
            <div className="text-gray-mid space-y-2">
              <p>
                Ce site est hébergé par <strong className="text-gray-dark">Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
              </p>
              <p>
                Les données sont susceptibles d&apos;être hébergées aux États-Unis. Le transfert de données hors de l&apos;Union européenne est encadré par les clauses contractuelles types (CCT) de la Commission européenne, conformément aux articles 46 et 47 du RGPD.
              </p>
              <p>
                CADP Connect, où sont enregistrées les candidatures et les demandes, est hébergé par <strong className="text-gray-dark">Railway Corporation</strong>{" "}dans l&apos;Union européenne (région EU West, Amsterdam). Railway et Resend (envoi des e-mails, données stockées aux États-Unis) sont des sociétés américaines : un accès depuis les États-Unis reste possible, encadré par le cadre de protection des données UE-États-Unis et les clauses contractuelles types.
              </p>
              <p>
                Les réponses aux questionnaires de Guilherand-Granges et des diplômés, et les autorisations d&apos;image, sont hébergées par Tally dans l&apos;Union européenne. À l&apos;affichage de la page, le formulaire est chargé depuis tally.so, qui reçoit alors les données techniques de connexion (adresse IP, navigateur).
              </p>
            </div>
          </div>

          {/* 10. Modifications */}
          <div>
            <h2 className="font-serif text-xl text-navy-deep mb-3">10. Modifications de cette politique</h2>
            <p className="text-gray-mid">
              Le CADP se réserve le droit de modifier cette politique de confidentialité à tout moment. La date de dernière mise à jour est indiquée en haut de cette page. Nous vous invitons à la consulter régulièrement.
            </p>
          </div>

          {/* Retour */}
          <div className="pt-6 border-t border-gray-200">
            <Link href="/mentions-legales" className="text-navy-deep font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:decoration-navy-deep text-sm">
              ← Retour aux mentions légales
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
