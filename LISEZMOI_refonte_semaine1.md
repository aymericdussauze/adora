# Refonte adora-economie.fr : lot de la semaine 1 (21 décembre 2026)

À déposer sur une branche **refonte**, jamais directement sur main. La branche donne une adresse d'aperçu Vercel ; la mise en production attend le lot de la semaine 2.

## Ce que contient le lot

- **Nouvelles pages** : accueil, `chiffrage-dce-economiste` (Chiffrer), `relecture-dpgf-estimation` (Vérifier), `contre-chiffrage-travaux-litige` (Contre-chiffrer, avec la partie avocats), `chiffrage-devis-entreprise` (entreprises), `contact` (formulaire unique).
- **Prix décidés le 21/12** : 420 € par jour ; relecture de DPGF dès 750 € ; contre-chiffrage 630 € et 1 050 € ; entreprises sur devis.
- **Nouveau menu et nouveau pied de page** sur les 32 pages existantes (colonne « Vous êtes »).
- **Adresses sans .html** : canonical, og:url, données structurées et liens internes mis à jour sur toutes les pages ; `sitemap.xml` régénéré (28 adresses).
- **blog.html devient ressources.html** (redirection 301).
- `vercel.json` : adresses sans .html, redirections 301 (professionnels, analyse-devis, sur-mesure, blog, index), en-têtes de sécurité.
- `.vercelignore` : README, scripts et dossiers de sauvegarde ne sont pas mis en ligne.
- `assets/css/adora-refonte.css` (nouveau) et `assets/css/adora-layout.css` (complété).

## Déposer le lot avec GitHub Desktop

1. Dans GitHub Desktop, dépôt **adora** : Current branch → New branch → nom `refonte`, à partir de main.
2. Repository → Show in Finder. Copier le contenu de l'archive **à la racine** du dossier, en remplaçant les fichiers existants (le dossier `assets` se fusionne).
3. **Supprimer `blog.html`** à la racine : la page s'appelle désormais `ressources.html`.
4. Vérifier l'onglet Changes, puis Commit to refonte, puis **Publish branch**.

## Relier le dépôt à Vercel (une seule fois)

1. Vercel, équipe Pro : Add New → Project → importer `aymericdussauze/adora`.
2. Framework : Other. Pas de commande de build. Dossier de sortie : la racine.
3. Ne pas ajouter le domaine pour l'instant. Chaque push sur `refonte` donne une adresse d'aperçu.

## À compléter avant la mise en production

- [ ] FAQ de l'accueil : assureur et garanties RC Pro (texte entre crochets).
- [ ] Accords clients pour les 4 références (badges « Accord client à obtenir »), sinon retirer les cartes.
- [ ] Formulaire Tally : le créer (voir ci-dessous) et m'envoyer son identifiant, je régénère la page contact. En attendant, la page propose l'envoi par email.
- [ ] Lot de la semaine 2 : pages avocats, références, confrères, à propos réécrite, ressources réordonnée, CGV et mentions légales sans Stripe ni « ADORA Digital ». Liens provisoires jusque-là : Références → accueil#references, Avocat → contre-chiffrage#avocats, Économiste ou BET → chiffrage#confreres, Vous êtes particulier → estimateur.
- [ ] Sécurité : la politique CSP est en mode « Report-Only ». Ouvrir la console du navigateur sur l'aperçu, noter les blocages signalés, puis la passer en `Content-Security-Policy`.
- [ ] Search Console : le fichier `google84dac8f8b657366a.html` sera redirigé vers l'adresse sans .html. Vérifier que la propriété reste validée, sinon passer par un enregistrement DNS TXT.
- [ ] Semaine 3 : supprimer `professionnels.html`, `analyse-devis.html` et `sur-mesure.html` (déjà redirigées) et le dossier `_backup_dates_20260902_164331`.

## Formulaire Tally « Envoyer votre dossier »

1. Vous êtes : architecte ou maître d'œuvre / entreprise du bâtiment / avocat / économiste ou bureau d'études / partie à un litige (particulier ou société) / autre
2. Votre besoin : chiffrer / vérifier / contre-chiffrer / je ne sais pas
3. Date butoir éventuelle (date)
4. Montant des travaux concernés : moins de 50 k€ / 50 à 200 k€ / 200 k€ à 1 M€ / plus de 1 M€ / je ne sais pas
5. Si maître d'œuvre : le poste économiste est-il prévu dans vos honoraires ? oui / non / je ne sais pas
6. Si entreprise : nombre de dossiers à chiffrer et date de remise souhaitée
7. Pièces jointes (plusieurs fichiers)
8. Votre message
9. Nom, société, email, téléphone
10. Comment avez-vous connu ADORA ?
11. Case de consentement : « J'accepte que mes informations et mes pièces soient utilisées pour établir un devis. » avec un lien vers la politique de confidentialité
