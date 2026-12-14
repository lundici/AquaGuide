# Audit du catalogue de faune AquaGuide

Date de l'audit : 14 décembre 2026  
Fichier examiné : `index.html` (catalogue `species`, filtres, fiches et affichage des images)  
Portée : inventaire des taxons présents et contrôle statique des données et parcours de fiches.  
Important : cet audit n'est pas une validation vétérinaire ni une expertise taxonomique formelle. Les noms signalés comme à contrôler ne doivent pas être remplacés sans confirmation dans une base taxonomique faisant autorité.

## 1. Inventaire constaté

Le tableau `species` contient 56 entrées :

- 35 entrées classées `Poissons` (toutes en eau douce dans les données examinées).
- 21 entrées classées `Invertébrés` (12 eau douce, 9 marines).

Il n'y a pas d'entrée de poisson marin ni de vertébré aquatique autre qu'un poisson dans le tableau actuel. Les pages de présentation qui parlent de poissons marins ou de vertébrés aquatiques doivent donc être comprises comme des guides généraux, pas comme la preuve que ces groupes sont déjà représentés dans le catalogue.

### Poissons (35 entrées)

| ID | Nom affiché | Nom scientifique enregistré |
|---|---|---|
| betta | Combattant du Siam | Betta splendens |
| guppy | Guppy | Poecilia reticulata |
| discus | Discus | Symphysodon spp. |
| aq-1 | Néon bleu | Paracheirodon innesi |
| aq-2 | Cardinalis | Paracheirodon axelrodi |
| aq-3 | Néon noir | Hyphessobrycon herbertaxelrodi |
| aq-4 | nez-rouge | Hemigrammus bleheri |
| aq-5 | Tétra amande | Hyphessobrycon amandae |
| aq-6 | Corydoras panda | Corydoras panda |
| aq-7 | Corydoras bronze | Corydoras aeneus |
| aq-8 | Corydoras pygmée | Corydoras pygmaeus |
| aq-9 | Ancistrus | Ancistrus sp. |
| aq-10 | Otocinclus | Otocinclus sp. |
| aq-11 | Platy | Xiphophorus maculatus |
| aq-12 | Molly | Poecilia sphenops |
| aq-13 | Porte-épée | Xiphophorus hellerii |
| aq-14 | Danio zébré | Danio rerio |
| aq-15 | Rasbora arlequin | Trigonostigma heteromorpha |
| aq-16 | Rasbora galaxy | Danio margaritatus |
| aq-17 | Barbus cerise | Puntius titteya |
| aq-18 | Gourami nain | Trichogaster lalius |
| aq-19 | Gourami miel | Trichogaster chuna |
| aq-20 | Colisa chuna | Trichogaster chuna |
| aq-21 | Ramirezi | Mikrogeophagus ramirezi |
| aq-22 | Apistogramma cacatuoides | Apistogramma cacatuoides |
| aq-23 | Scalaire | Pterophyllum scalare |
| aq-24 | Oscar | Astronotus ocellatus |
| aq-25 | Poisson rouge | Carassius auratus |
| aq-26 | Oranda | Carassius auratus |
| aq-27 | Télescope | Carassius auratus |
| aq-28 | Tanichthys | Tanichthys albonubes |
| aq-29 | Killi clown | Epiplatys annulatus |
| aq-30 | Poisson arc-en-ciel de Boeseman | Melanotaenia boesemani |
| aq-31 | Loche-clown | Chromobotia macracanthus |
| aq-32 | Kuhli | Pangio kuhlii |

### Invertébrés (21 entrées)

| ID | Nom affiché | Nom scientifique enregistré | Milieu |
|---|---|---|---|
| neritina-zebree | Néritine zébrée | Neritina natalensis | Eau douce |
| planorbe | Planorbe | Planorbarius corneus | Eau douce |
| clithon-corona | Clithon à cornes | Clithon corona | Eau douce |
| ampullaire-diffusa | Ampullaire | Pomacea diffusa | Eau douce |
| tylomelania | Escargot lapin | Tylomelania sp. | Eau douce |
| neocaridina | Crevette Red Cherry | Neocaridina davidi | Eau douce |
| amano | Crevette Amano | Caridina multidentata | Eau douce |
| crevette-bambou | Crevette bambou | Atyopsis moluccensis | Eau douce |
| lysmata-amboinensis | Crevette nettoyeuse | Lysmata amboinensis | Marin |
| lysmata-debelius | Crevette cardinal | Lysmata debelius | Marin |
| crabe-vampire | Crabe vampire | Geosesarma dennerle | Eau douce |
| micro-crabe-thai | Micro-crabe de Thaïlande | Limnopilos naiyanetri | Eau douce |
| crabe-porcelaine | Crabe porcelaine | Neopetrolisthes maculatus | Marin |
| crabe-emerald | Crabe émeraude | Mithraculus sculptus | Marin |
| ecrevisse-orange | Écrevisse naine orange | Cambarellus patzcuarensis | Eau douce |
| ecrevisse-naine | Écrevisse naine | Cambarellus diminutus | Eau douce |
| benitier-maxima | Bénitier maxima | Tridacna maxima | Marin |
| etoile-linckia | Étoile de mer bleue | Linckia laevigata | Marin |
| oursin-boule | Oursin-boule | Mespilia globulus | Marin |
| anemone-bulle | Anémone bulle | Entacmaea quadricolor | Marin |
| corail-marteau | Corail marteau | Euphyllia glabrescens | Marin |

## 2. Problèmes certains relevés dans le code

### P0 — Les 21 fiches d'invertébrés sont volontairement incomplètes

Chaque entrée d'invertébré porte `complete:false`. La fonction `showDetail()` interrompt alors l'affichage normal et montre uniquement le nom, le nom scientifique, le résumé et un avis « Informations en attente de vérification ».

Conséquence : les 21 fiches n'exposent actuellement ni origine structurée, ni taille adulte, ni longévité, ni paramètres de maintenance, ni alimentation, ni comportement, ni reproduction, ni compatibilité, ni bibliographie. Elles ne peuvent pas encore être présentées comme des fiches de soin complètes.

### P0 — Le mécanisme de recherche d'images est spécialisé « poisson »

La fonction `resolveFishImage()` construit la recherche Wikimedia avec le nom scientifique suivi du mot `fish`. Elle est également appelée pour les cartes et fiches d'invertébrés. Cela peut produire des images sans rapport, ou ne rien trouver pour les mollusques, crustacés, échinodermes, cnidaires et coraux.

Correction à prévoir : construire une requête selon le groupe et le sous-groupe (snail, shrimp, crab, crayfish, sea star, sea urchin, anemone, coral, etc.), afficher le crédit de l'image réellement retenue et vérifier la licence avant réutilisation. Une image de recherche n'est pas une identification taxonomique.

### P1 — Doublon taxonomique dans les poissons

Les entrées `aq-19` (« Gourami miel ») et `aq-20` (« Colisa chuna ») ont le même nom scientifique enregistré, `Trichogaster chuna`. Il faut fusionner les fiches ou traiter « Colisa chuna » comme un ancien nom / synonyme, après contrôle taxonomique. Deux cartes ne doivent pas laisser croire qu'il s'agit de deux espèces.

### P1 — Des entrées ne sont pas au rang espèce

Les noms `Symphysodon spp.`, `Ancistrus sp.`, `Otocinclus sp.` et `Tylomelania sp.` désignent respectivement un ensemble d'espèces ou un genre non déterminé, pas une espèce précise. Le catalogue doit enregistrer le rang taxonomique et éviter de présenter des données d'espèce comme si elles s'appliquaient uniformément à tous les membres du groupe.

### P1 — Les formes d'élevage sont mélangées aux espèces

« Oranda » et « Télescope » sont des formes ornementales de `Carassius auratus`, pas deux espèces scientifiques supplémentaires. Elles peuvent rester comme variétés / formes d'élevage reliées à une seule fiche d'espèce, avec des besoins ou vulnérabilités propres documentés séparément.

### P1 — Le nom vernaculaire et la casse sont irréguliers

L'entrée `aq-4` est affichée « nez-rouge » en minuscules. Uniformiser les noms communs et préciser les noms français ambigus (par exemple « néon rouge / tétra nez-rouge » selon l'espèce et l'usage retenu).

## 3. Contrôles taxonomiques à faire avant toute correction de nom

Les noms ci-dessous méritent une vérification explicite dans une source taxonomique actuelle, avec conservation du nom saisi comme synonyme si nécessaire :

- `Corydoras panda`, `Corydoras aeneus` et `Corydoras pygmaeus` : vérifier les combinaisons génériques actuellement acceptées et les éventuels changements de genre.
- `Neritina natalensis` : vérifier le genre accepté et le statut du nom employé dans le commerce aquariophile.
- `Pomacea diffusa` : vérifier le nom accepté et le distinguer strictement des espèces de Pomacea invasives qui lui ressemblent.
- `Geosesarma dennerle` : vérifier l'identification précise de l'espèce et ne pas extrapoler à tout le genre Geosesarma.
- `Euphyllia glabrescens` : vérifier la combinaison générique acceptée actuellement et conserver l'ancien nom comme synonyme si la base retenue le demande.
- `Puntius titteya` : vérifier l'usage taxonomique actuel du genre.
- `Symphysodon spp.`, `Ancistrus sp.`, `Otocinclus sp.`, `Tylomelania sp.` : ajouter le rang « genre / groupe d'espèces » tant qu'une espèce n'est pas déterminée.

Ces éléments sont des points de contrôle, pas des corrections affirmées sans résultat de base taxonomique.

## 4. Points de biologie et de maintenance à rendre visibles

Les fiches ne doivent pas seulement fournir des plages de pH ou de température. Elles doivent préciser le contexte, les limites et les risques propres au taxon. Exemples de sujets à traiter lors de l'enrichissement :

- `Caridina multidentata` et `Atyopsis moluccensis` : distinguer les besoins des adultes d'eau douce et les particularités du développement larvaire, qui ne se déroulent pas comme une reproduction simple en eau douce.
- `Neritina natalensis` et `Clithon corona` : expliquer la ponte et les besoins des larves, sans promettre une reproduction complète en aquarium d'eau douce.
- `Geosesarma dennerle` : préciser le caractère semi-terrestre et l'aménagement de type paludarium ; ne pas le recommander comme animal vivant immergé en permanence.
- `Neopetrolisthes maculatus` : documenter l'association avec les anémones hôtes et les conditions récifales.
- `Tridacna maxima` : ajouter les obligations de traçabilité / réglementation applicables et les besoins lumineux et de stabilité, après vérification des textes à jour.
- `Linckia laevigata` : signaler sa sensibilité à l'acclimatation et l'importance d'un aquarium marin mature et riche en ressources alimentaires naturelles.
- `Entacmaea quadricolor` : documenter les déplacements possibles, le risque de contact avec les autres animaux et les besoins d'un bac marin stable.
- `Euphyllia glabrescens` : préciser les besoins de brassage et d'éclairage et la distance à maintenir vis-à-vis des autres coraux.

Ne pas publier de volume minimum, de température, de salinité, de pH, de GH ou de KH sans référence précise adaptée à l'espèce et au stade de vie. Une fourchette issue d'un guide de maintenance ne doit pas être présentée comme une limite physiologique absolue.

## 5. Contrôles de cohérence du catalogue et de l'interface

- Tous les poissons du tableau sont marqués `freshwater`. Le filtre « marin » ne trouvera donc aucun poisson tant que des poissons marins ne seront pas ajoutés.
- Les guides de présentation parlent de poissons marins, saumâtres et de vertébrés aquatiques, mais le tableau de faune actuel n'inclut ni poisson marin, ni espèce saumâtre, ni autre classe de vertébrés aquatiques.
- Le bouton « Ajouter à mon aquarium » est proposé à toutes les espèces quand un aquarium existe. L'interface doit différencier aquarium d'eau douce, aquarium marin et paludarium, puis prévenir les associations incompatibles.
- Les paramètres d'eau doivent être distingués selon leur pertinence : GH/KH ne sont pas des champs universels pertinents pour les invertébrés marins ; salinité / densité et alcalinité doivent être prévues pour les fiches marines.
- Les données de taille et de durée de vie doivent préciser si elles décrivent une moyenne, une plage documentée ou un maximum exceptionnel.
- Les cartes et fiches doivent afficher la date de révision, le rang taxonomique, les sources et un indicateur de confiance / statut de vérification.
- Les sources doivent être propres à chaque fiche et soutenir les affirmations affichées ; une page d'accueil de base de données ne suffit pas comme référence pour une valeur de maintenance.
- Les photographies doivent être associées au taxon exact, avec auteur, licence, source et lien vers le fichier original. Ne pas traiter une URL de recherche Wikimedia comme une attribution de licence.

## 6. Référentiels conseillés

- Catalogue of Life — noms et classification des organismes : https://www.catalogueoflife.org/
- WoRMS — noms et taxonomie des organismes marins : https://www.marinespecies.org/
- Documentation de l'API WoRMS : https://www.marinespecies.org/rest/
- FishBase — taxonomie, écologie et références pour les poissons : https://www.fishbase.org/
- SeaLifeBase — informations biologiques sur les organismes marins : https://www.sealifebase.org/
- OATA — fiches de maintenance pour poissons, invertébrés d'eau douce, invertébrés marins et coraux : https://ornamentalfish.org/what-we-do/advice-information/care-sheets/
- freshwaterecology.info — préférences écologiques d'organismes d'eau douce : https://www.freshwaterecology.info/

Les données et textes de ces ressources ne doivent pas être copiés en bloc. Les informations doivent être reformulées, sourcées au niveau de chaque fiche et utilisées conformément aux licences et conditions de chaque base.

## 7. Ordre de correction recommandé

1. Ajouter un modèle de données explicite : rang taxonomique, nom accepté, synonymes, famille, milieu, origine, paramètres pertinents, alimentation, comportement, reproduction, compatibilité, précautions, références et date de vérification.
2. Corriger le doublon `Trichogaster chuna` et séparer espèces / variétés / groupes taxonomiques.
3. Vérifier les 56 noms scientifiques dans les référentiels taxonomiques ; ne remplacer un nom qu'avec une preuve de correspondance.
4. Compléter les 21 fiches d'invertébrés à partir de références spécifiques, sans inventer les paramètres manquants.
5. Adapter les champs et les conseils au milieu (eau douce, saumâtre, marin, semi-terrestre).
6. Corriger la recherche d'images pour qu'elle ne cherche pas systématiquement des poissons.
7. Vérifier le rendu, les filtres, les favoris et l'ajout aux aquariums pour chaque type de milieu.
8. Ajouter des tests automatisés : IDs uniques, noms scientifiques/rangs cohérents, sources non vides, champs requis par milieu, absence de doublons d'espèces et absence de fiche marquée complète sans références.

## 8. État de cette livraison

Après l'audit initial, les 21 fiches d'invertébrés ont été enrichies dans `index.html` : habitat et origine, taille lorsque documentée, alimentation, comportement, reproduction, aménagement, compatibilités, précautions et liens de référence. Les champs chiffrés insuffisamment documentés sont explicitement signalés comme variables ou à confirmer plutôt que complétés par des valeurs inventées. Les 21 fiches utilisent désormais le parcours de détail normal du site.

Le résolveur d'images a également été adapté aux sous-groupes d'invertébrés (escargots, crevettes, crabes, écrevisses et invertébrés récifaux) au lieu d'ajouter systématiquement le mot « fish » à chaque recherche. L'affichage du crédit photo est masqué lorsqu'aucun crédit vérifié n'est fourni.

Cette mise à jour est un enrichissement documentaire, pas une certification taxonomique ou vétérinaire. Les identifications signalées dans les sections précédentes restent à contrôler, et les images proposées automatiquement doivent être vérifiées individuellement avant d'être considérées comme des illustrations exactes.
