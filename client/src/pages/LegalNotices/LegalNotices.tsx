import "./LegalNotices.css";

function LegalNotices() {
  return (
    <section className="legal-page">
      <h1>Mentions légales</h1>

      <h2>Éditeur du site</h2>
      <p>
        MS Intérieur
        <br />
        Nom / Prénom : [TON NOM]
        <br />
        Statut : Auto-entrepreneur
        <br />
        Email : ms.interieurdeco@gmail.com
        <br />
        Téléphone : 06 25 27 16 99
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par :
        <br />
        [Nom de l’hébergeur - ex : OVH, Vercel, Netlify]
        <br />
        Adresse : [adresse de l’hébergeur]
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble du contenu du site (textes, images, logos) est la propriété
        de MS Intérieur-Décoration sauf mention contraire. Toute reproduction
        est interdite sans autorisation.
      </p>

      <h2>Responsabilité</h2>
      <p>
        MS Intérieur ne saurait être tenue responsable des erreurs ou omissions
        dans les informations diffusées sur le site.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Les informations collectées via le formulaire sont utilisées uniquement
        pour traiter les demandes et ne sont jamais partagées.
      </p>
    </section>
  );
}

export default LegalNotices;
