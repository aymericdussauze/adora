# Refonte adora-economie.fr : site complet (21 décembre 2026)

Cette archive remplace celle de la semaine 1 : elle contient tout le site refondu. Si tu as déjà déposé la semaine 1, copie simplement celle-ci par-dessus, sur la même branche « refonte ».

## Ce que contient l'archive

- **Pages offres** : accueil, Chiffrer, Vérifier, Contre-chiffrer, Entreprises, Contact.
- **Nouvelles pages** :
  - `/avocats-contentieux-construction`, avec la liste des pièces en PDF ;
  - `/economiste-sous-traitance`, pour les confrères, hors menu ;
  - `/references` (4 cas) ;
  - `/particuliers` (aiguillage).
- **Pages réécrites** :
  - À propos : parcours, méthode, terrain, et la carte d'Ingrid Marcille reprise de l'ancienne page partenaires ;
  - Ressources : articles pros en tête ;
  - CGV, mentions légales, confidentialité : sans Stripe, sans produits en ligne, sans « ADORA Digital », hébergeur Vercel.
- **Benchmark des honoraires** : gratuit contre email. Le formulaire envoie la demande par Formspree, et tu envoies le rapport à la main sous 24 heures ouvrées.
- **Estimateur** : la fourchette gratuite reste. Le rapport à 49 € et la séquence d'emails A sont retirés. L'ancienne page de présentation `/estimateur` redirige vers l'outil.
- **Pages pour particuliers** : un bandeau d'aiguillage, et plus aucune mention de l'analyse de devis à 39 € ni du rapport à 49 €. L'audit avant achat reste à 499 €, sa demande passe par la page Contact. Le prix au m² est signé « chiffres 2026 ».
- **Retirés avec redirection 301** :
  - le simulateur d'aides et l'article MaPrimeRénov' 2026, vers `/particuliers` ;
  - les pages de paiement réussi, `mon-rapport` et `audit-formulaire` ;
  - `partenaires`, vers la section partenaires de la page À propos ;
  - plus les 5 redirections de la semaine 1 ;
  - au total, 28 règles dans `vercel.json`.
- **Témoignages** : les 3 témoignages de l'ancienne page À propos sont retirés, faute d'accord écrit.
- **Sitemap** : 28 adresses, toutes sans .html.
- **Fichiers techniques** : page 404 aux couleurs du site, nouvelle image de partage par défaut (`og-default.jpg`, avec la nouvelle promesse), `llms.txt` réécrit pour les nouvelles offres.

## Déposer avec GitHub Desktop

1. Branche `refonte` : la créer à partir de main si ce n'est pas déjà fait.
2. Repository → Show in Finder, puis copier le contenu de l'archive à la racine en remplaçant les fichiers. Le dossier `assets` se fusionne.
3. Supprimer à la racine :
   - `blog.html` (remplacée par `ressources.html`) ;
   - `LISEZMOI_refonte_semaine1.md`, si tu l'avais déposé.
4. Commit to refonte, puis Publish branch (ou Push).

## Relier à Vercel (une seule fois)

Dans l'équipe Pro : Add New → Project → importer `aymericdussauze/adora`. Framework : Other, pas de commande de build, sortie à la racine. N'ajoute pas encore le domaine : chaque push sur `refonte` donne une adresse d'aperçu.

## À compléter avant la mise en ligne

Les textes entre crochets `[À COMPLÉTER …]` sont visibles sur le site tant qu'ils ne sont pas remplis.

- [ ] **Adresse postale** : CGV (article 1) et mentions légales.
- [ ] **Assurance RC Pro** : assureur, numéro de contrat et couverture géographique, à trois endroits : FAQ de l'accueil, page À propos (« Statut et assurance ») et CGV (article 1).
- [ ] **Médiateur de la consommation** (CGV, article 10) : son nom et ses coordonnées sont obligatoires dès qu'un particulier peut te commander une mission.
- [ ] **Formulaire Tally** : le créer (champs ci-dessous) et m'envoyer son identifiant pour que je régénère la page Contact. En attendant, cette page propose l'envoi par email.
- [ ] **Accords clients** pour les 4 références (badges « Accord client à obtenir ») : AOLED, Izadi, J.-C. Cohen, Art Bati & Concept. Sans accord, retirer la carte.
- [ ] **Cas Vérifier (Izadi)** : la fiche Notion indique encore la relecture « En cours ». Ne publie ce cas qu'une fois la relecture livrée.
- [ ] **Phrases à valider**, car ce sont des engagements :
  - À propos, « Indépendance » : sur le même dossier, tu ne chiffres pas pour une entreprise et ne conseilles pas son client ;
  - Confrères : tu signes leur accord de confidentialité ;
  - Confidentialité : les durées de conservation (3 ans pour une demande sans suite, 5 ans pour les pièces d'une mission).

## Recette sur l'adresse d'aperçu

- [ ] Parcourir les pages du menu et du pied de page, sur ordinateur et sur téléphone.
- [ ] Envoyer une vraie demande de benchmark et une inscription à la lettre, puis vérifier leur arrivée dans Formspree.
- [ ] Tester quelques redirections : `/blog`, `/analyse-devis`, `/simulateur`, `/estimateur`, `/partenaires`, `/professionnels.html`.
- [ ] Ouvrir la console du navigateur : la CSP est en mode « Report-Only ». Note les blocages signalés, puis passe l'en-tête en `Content-Security-Policy`.

## Bascule du domaine

Au 21/12/2026, le DNS est géré par Cloudflare. Le domaine principal passe par le proxy Cloudflare (nuage orange), il n'existe pas d'enregistrement www et les emails passent par Cloudflare Email Routing (enregistrements MX).

1. **Avant de toucher au DNS**, exporter la zone Cloudflare : DNS → Records → Export. C'est la sauvegarde pour revenir en arrière.
2. **Fusionner `refonte` dans `main`** : Vercel met la production à jour. GitHub Pages republie aussi le nouveau site, sans conséquence.
3. **Dans Vercel**, Settings → Domains : ajouter `adora-economie.fr`, puis `www.adora-economie.fr` en redirection vers le domaine principal. Noter les valeurs affichées sur la carte du domaine.
4. **Chez Cloudflare** :
   - supprimer les enregistrements A ou AAAA actuels du domaine principal (ceux de GitHub Pages) ;
   - créer l'enregistrement A indiqué par Vercel (en général 76.76.21.21) et le CNAME `www` indiqué par Vercel, tous deux en « DNS only » (nuage gris) ;
   - ajouter le TXT `_vercel` si Vercel le demande.
5. **Ne rien toucher d'autre** : ni les MX, ni les TXT (SPF, DKIM de Resend, vérifications Google).
6. **Attendre** que Vercel affiche « Valid Configuration » et un certificat actif : de quelques minutes à une heure.
7. **Tester** :
   - `https://adora-economie.fr` ;
   - `http://` qui doit basculer en `https://` ;
   - `www` qui doit renvoyer vers le domaine principal ;
   - les redirections `/blog`, `/analyse-devis`, `/simulateur` ;
   - un envoi d'email vers contact@adora-economie.fr.
8. **Retour arrière** : réimporter l'export Cloudflare. GitHub Pages reste actif une semaine pour cela.

## Après la bascule

- [ ] **Search Console** :
  - soumettre `https://adora-economie.fr/sitemap.xml` ;
  - vérifier que la propriété reste validée. Le fichier de validation est redirigé vers son adresse sans .html : si la validation saute, passe par un enregistrement DNS TXT.
- [ ] **À éteindre** :
  - Stripe : produits et liens de paiement (49 €, 39 €, 499 €, 79 €) ;
  - les Workers `adora-pdf`, `adora-stripe-qonto` et `adora-resend-sequence-a`, ainsi que les séquences Resend A à D ;
  - PDFShift ;
  - GitHub Pages, au bout d'une semaine sans incident (Settings → Pages), puis les fichiers `CNAME` et `_config.yml`.
- [ ] **Formspree reste en service** pour la lettre, le benchmark et l'estimateur. Chaque demande de benchmark arrive par email : réponds avec le lien du rapport sous 24 heures ouvrées.
- [ ] **Fichiers à supprimer du dépôt**, déjà redirigés, donc jamais servis :
  - `professionnels.html`, `analyse-devis.html`, `sur-mesure.html` ;
  - `simulateur.html`, `maprimerenov-2026-bareme.html`, `estimateur.html`, `audit-formulaire.html` ;
  - `paiement-reussi.html`, `paiement-reussi-devis.html`, `paiement-reussi-benchmark.html` ;
  - `mon-rapport.html`, `partenaires.html` ;
  - le dossier `_backup_dates_20260902_164331`.

## Formulaire Tally « Envoyer votre dossier »

1. Vous êtes : architecte ou maître d'œuvre / entreprise du bâtiment / avocat / économiste ou bureau d'études / partie à un litige (particulier ou société) / particulier qui achète un bien / autre
2. Votre besoin : chiffrer / vérifier / contre-chiffrer / audit avant achat / je ne sais pas
3. Date butoir éventuelle (date)
4. Montant des travaux concernés : moins de 50 k€ / 50 à 200 k€ / 200 k€ à 1 M€ / plus de 1 M€ / je ne sais pas
5. Si maître d'œuvre : le poste économiste est-il prévu dans vos honoraires ? oui / non / je ne sais pas
6. Si entreprise : nombre de dossiers à chiffrer et date de remise souhaitée
7. Pièces jointes (plusieurs fichiers)
8. Votre message
9. Nom, société, email, téléphone
10. Comment avez-vous connu ADORA ?
11. Case de consentement : « J'accepte que mes informations et mes pièces soient utilisées pour établir un devis. », avec un lien vers la politique de confidentialité
