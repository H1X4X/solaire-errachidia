# Solaire Errachidia — site de génération de leads (rank & rent)

Site vitrine local qui capte des demandes de devis solaires à Errachidia et dans la région
Drâa-Tafilalet (panneaux photovoltaïques, chauffe-eau solaire, pompage solaire agricole),
puis transmet les demandes à un installateur partenaire (pay-per-lead ou loyer mensuel).

- **En ligne :** https://h1x4x.github.io/solaire-errachidia/
- **Modèle :** service gratuit de mise en relation pour le visiteur ; l'installateur partenaire
  paie les leads qualifiés (ou un abonnement mensuel pour l'exclusivité).
- **Formulaire :** les demandes sont enregistrées dans la table Supabase `solaire_leads`
  (projet `qlenxfxczqawwhxugdtx`, insertion publique uniquement) ; en cas d'échec, un lien e-mail
  de secours vers `laazizhabib7@gmail.com` s'affiche.
- **Suivi des demandes :** ouvrir le tableau de bord local `prospection/solaire-leads.html`
  (non publié) qui lit les demandes via une fonction Supabase protégée par clé.
- **Pages :** accueil, panneaux solaires, chauffe-eau solaire, pompage solaire, prix & simulateur.

## Structure

```
index.html                              Accueil + formulaire
panneaux-solaires-errachidia.html       Photovoltaïque résidentiel & pro
chauffe-eau-solaire-errachidia.html     Chauffe-eau thermique
pompage-solaire-errachidia.html         Pompage solaire agricole + FDA 30 %
prix-solaire-errachidia.html            Guide des prix 2026 + simulateur
merci.html                              Page de remerciement
assets/style.css, assets/app.js         Styles + formulaire + simulateur
sitemap.xml, robots.txt
```

## Passer en production

1. Le site est publié sur GitHub Pages (`main`).
2. Le formulaire enregistre déjà les demandes dans Supabase ; ouvrir `prospection/solaire-leads.html`
   pour les consulter.
3. Ajouter un numéro de téléphone / WhatsApp sur le site dès qu'il est disponible (améliore
   fortement la conversion) et idéalement un nom de domaine (ex. solaire-errachidia.ma).
4. Contacter les installateurs locaux (voir `prospection/solaire-partenaires.md`) dès les premiers
   leads pour vendre la mise en relation.

> Site de mise en relation transparent : ne pas se présenter comme l'installateur. Les prix sont
> des fourchettes indicatives ; seul un devis écrit fait foi.
