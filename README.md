# Marché Frais — marketplace alimentaire de démonstration

Projet statique en **HTML, CSS et JavaScript**, prêt à déposer dans un dépôt GitHub. La démo peut être publiée sur GitHub Pages avec le workflow fourni. Elle n’utilise aucun compte Google, aucune base de données ni aucun service de paiement.

## Lancer la démo

Ouvre `site/index.html` dans un navigateur. Une connexion Internet est nécessaire pour afficher les photos Unsplash et la carte OpenStreetMap ; le reste du site reste utilisable sans elles grâce aux icônes de remplacement et à la liste des lieux.

## Déposer sur GitHub et publier avec Actions

1. Crée un dépôt GitHub et ajoute **le contenu de ce dossier** à la racine du dépôt.
2. Dans **Settings → Pages**, choisis **GitHub Actions** comme source de publication.
3. Pousse la branche `main`. Le workflow `.github/workflows/pages.yml` publiera le contenu de `site/`.
4. Dans l’onglet **Actions**, ouvre l’exécution pour voir le résultat et l’adresse du site.

GitHub Pages sert les fichiers statiques. Le panier démo fonctionne dans le navigateur ; il ne partage pas les produits, comptes ou commandes entre visiteurs.

## Ce qui fonctionne dans la démonstration

- Les six catégories de produits prévues dans le cahier des charges, avec prix en francs congolais (FC), vendeurs, unités et stocks d’exemple.
- Recherche et tri par prix, avec comparaison d’offres identiques proposées par plusieurs vendeurs.
- Panier commun multi-vendeurs qui s’ouvre dès qu’on ajoute un produit ; il affiche la commande générale et les sous-commandes par boutique.
- Choix livraison ou retrait. Une estimation en FC est affichée avant validation ; elle varie selon le véhicule, la distance saisie et le nombre de vendeurs (tarifs fictifs de démonstration).
- Choix de paiement : M-Pesa, Airtel Money, Orange Money, Afrimoney et paiement sur place. Les paiements Mobile Money affichent une confirmation fictive, sans connexion aux opérateurs ni débit.
- Carte interactive Leaflet / OpenStreetMap de marchés connus, de chambres froides citées publiquement et de vendeurs de démonstration. Les vendeurs/produits sont inventés ; certaines épingles de chambres froides sont des repères de quartier approximatifs.
- Espace client, historique local et suivi de bout en bout : paiement démo, préparation de chaque boutique, départ du livreur et livraison confirmée.
- Page des livreurs du jour avec simulation de tarifs par distance et commandes à livrer.
- Espace vendeur : ajout de produit avec photo, prix et unité, mise à jour du stock, suivi des commandes et calcul du revenu après commission.
- Vue administrateur de démonstration avec catalogue, vendeurs, commandes et commissions.
- Commission de 5 % calculée sur chaque sous-total vendeur : une vente de 30 000 FC donne 1 500 FC de commission et 28 500 FC au vendeur, hors autres frais éventuels.

Les comptes, commandes, panier, produits ajoutés et stocks sont gardés dans le stockage local du navigateur. Ils disparaissent si les données du site sont effacées ou si le visiteur change d’appareil.

## Limites à connaître

C’est un **prototype front-end** pour présenter le parcours et apprendre à le faire évoluer. L’inscription n’est pas une authentification sécurisée ; la vue vendeur et la vue administrateur sont accessibles depuis le menu ; les données ne sont pas partagées ni sauvegardées sur un serveur. Le paiement est une simulation sans débit. Les frais de livraison sont indicatifs ; vendeurs, livreurs, tarifs et produits de démonstration sont fictifs. Les lieux identifiés ne forment pas un inventaire exhaustif et les emplacements signalés comme approximatifs doivent être vérifiés avant tout déplacement.

Une marketplace de production demandera une API JavaScript côté serveur, une base de données, une authentification avec rôles, des contrôles serveur sur les stocks et commandes, un stockage sécurisé des photos, ainsi que des contrats et intégrations de paiement et livraison. **GitHub Actions et GitHub Pages ne font que publier le prototype statique ; ils ne remplacent pas cette infrastructure.**

## Dossiers

- `site/` : le site complet (HTML, styles, JavaScript et icône).
- `.github/workflows/pages.yml` : publication manuelle ou à chaque mise à jour de `main`.
- `docs/PLAN_PROJET.md` : périmètre de la démo et étapes pour passer à une vraie plateforme.

Le workflow suit le mécanisme officiel GitHub Pages avec `configure-pages`, `upload-pages-artifact` et `deploy-pages`.
