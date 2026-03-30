import "./PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <section className="privacy-policy-page">
      <h1>Politique de Confidentialité</h1>

      <p>
        Nous attachons une grande importance à la protection de vos données
        personnelles. Cette politique de confidentialité explique quelles
        informations nous collectons, comment nous les utilisons et vos droits
        concernant vos données.
      </p>

      <h2>1. Données collectées</h2>
      <p>
        Lorsque vous remplissez notre formulaire de contact, nous pouvons
        collecter les informations suivantes :
      </p>
      <ul>
        <li>Nom et prénom</li>
        <li>Adresse e-mail</li>
        <li>Numéro de téléphone</li>
        <li>
          Informations sur votre logement (type de bien, localisation,
          superficie, etc.)
        </li>
        <li>Préférences et contraintes concernant votre projet</li>
        <li>Documents joints (PDF)</li>
        <li>Autorisation pour publication sur les réseaux sociaux</li>
      </ul>

      <h2>2. Utilisation des données</h2>
      <p>Les informations collectées sont utilisées uniquement pour :</p>
      <ul>
        <li>Répondre à votre demande</li>
        <li>Préparer et gérer votre projet</li>
        <li>Communiquer avec vous concernant votre demande</li>
      </ul>
      <p>
        Nous ne vendons, ne louons ni ne partageons vos informations
        personnelles avec des tiers à des fins commerciales.
      </p>

      <h2>3. Base légale du traitement</h2>
      <p>
        Le traitement de vos données personnelles est fondé sur votre
        consentement, que vous nous donnez en soumettant le formulaire et en
        cochant la case d’acceptation de la politique de confidentialité.
      </p>

      <h2>4. Durée de conservation</h2>
      <p>
        Vos données seront conservées uniquement le temps nécessaire pour
        traiter votre demande et gérer votre projet, sauf si la loi exige une
        conservation plus longue.
      </p>

      <h2>5. Sécurité des données</h2>
      <p>
        Nous mettons en place des mesures techniques et organisationnelles pour
        protéger vos données contre toute perte, altération ou accès non
        autorisé.
      </p>

      <h2>6. Vos droits</h2>
      <p>
        Vous disposez des droits suivants concernant vos données personnelles :
      </p>
      <ul>
        <li>Droit d’accès et de rectification</li>
        <li>Droit à l’effacement (droit à l’oubli)</li>
        <li>Droit à la limitation du traitement</li>
        <li>Droit d’opposition</li>
        <li>Droit à la portabilité de vos données</li>
      </ul>
      <p>
        Pour exercer vos droits, vous pouvez nous contacter à :{" "}
        <strong>contact@votre-site.com</strong>
      </p>

      <h2>7. Modifications de la politique</h2>
      <p>
        Nous pouvons mettre à jour cette politique de confidentialité à tout
        moment. La version la plus récente sera toujours disponible sur cette
        page.
      </p>
    </section>
  );
}

export default PrivacyPolicy;
