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

## Dépôt GitHub

Fait le 21/12 : la branche `refonte` est poussée sur `aymericdussauze/adora`. Pour récupérer les fichiers sur ton ordinateur, dans GitHub Desktop : Fetch origin, puis Current branch → refonte. Après la bascule, supprimer `blog.html` n'est plus nécessaire : il a déjà été renommé en `ressources.html` dans la branche.

## Vercel

Fait le 21/12 : projet `adora` dans l'équipe Chemin d'Hôtes (formule Pro en essai), relié au dépôt. Production = branche main (encore l'ancien site), aperçu de la refonte : https://adora-git-refonte-chemins-dhotes.vercel.app (connexion Vercel requise).

## À compléter avant la mise en ligne

Les textes entre crochets `[À COMPLÉTER …]` sont visibles sur le site tant qu'ils ne sont pas remplis.

- [ ] **Adresse postale** : CGV (article 1) et mentions légales.
- [x] **Formulaire Tally** : créé et publié le 21/12 (identifiant `gbARKN`), intégré à la page Contact. Pièces jointes limitées à 10 Mo par fichier sur la formule gratuite de Tally.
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

**Faite le 21/12/2026.** `refonte` fusionnée dans `main` ; chez Cloudflare, les 4 A de GitHub Pages sont remplacés par un CNAME `@` et un CNAME `www` vers `a13093e029dd4f87.vercel-dns-017.com` (DNS only) ; `www` renvoie en 308 vers le domaine principal ; protection Vercel passée en « Standard Protection » pour ouvrir le site public. MX et TXT inchangés. Le relevé de l'ancienne zone est dans la page Notion du plan de redirection. Les étapes ci-dessous restent pour mémoire.

Avant la bascule, le DNS était géré par Cloudflare. Le domaine principal passait par le proxy Cloudflare (nuage orange) vers GitHub Pages, le CNAME `www` pointait vers `aymericdussauze.github.io` et les emails passent par Cloudflare Email Routing (enregistrements MX).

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
8. **Retour arrière** : sur décision du 21/12, GitHub Pages et les anciennes pages sont supprimés le jour même. Pour revenir en arrière, il faudrait recréer les 4 A GitHub Pages (185.199.108.153 à 185.199.111.153), réactiver Pages et restaurer les fichiers depuis l'historique Git (commit e96021a).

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
- [x] **Fichiers supprimés du dépôt le 21/12/2026** (avec `audit-avant-achat-immobilier.html`, `CNAME` et `_config.yml`), déjà redirigés, donc jamais servis :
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
