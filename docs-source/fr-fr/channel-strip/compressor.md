# Compresseur

Le compresseur agit sur la dynamique après l’égaliseur et avant les inserts.

## Commandes

Réglez la quantité de compression avec Threshold (seuil) et Ratio (taux), la façon dont elle suit le signal avec Attack (attaque) et Release (relâchement), puis compensez le niveau avec Makeup. La tranche compacte de la table de mixage présente les commandes essentielles. La tranche large donne accès à davantage de réglages.

**Knee** règle la progressivité de l’entrée en compression autour du seuil. Plus la valeur est élevée, plus la transition est douce. La valeur par défaut est de 6 dB. Le potentiomètre porte le nom **KNE** sur la tranche large et **KNEE** dans le visualiseur.

Sur la tranche large et dans le visualiseur, le bouton du détecteur détermine la façon dont le compresseur suit le signal. Cliquez dessus pour faire défiler les trois modes.

- **FET** maîtrise les transitoires rapides.
- **VCA** assure une compression douce sur les bus. C’est le mode par défaut.
- **OPTO** régularise le niveau par paliers.

**WET** permet de réintroduire le signal d’origine. Ce potentiomètre se trouve sous les indicateurs de niveau du visualiseur, à côté de **AG** et **PK/RMS**. À fond, vous n’entendez que le signal traité (100 % Wet).

Sur la tranche large, **AG** analyse le signal pendant 3 secondes et règle Makeup pour aligner le niveau de sortie du compresseur sur son niveau d’entrée. Utilisez le bouton **PK/RMS** voisin pour choisir la mesure de crête ou de niveau efficace (RMS). Comme Makeup règle déjà le gain de sortie, il n’y a pas de commande Trim distincte. La tranche compacte n’affiche pas ces boutons.

Le premier tiers de la course du potentiomètre Attack couvre la plage de 0,1 à 1 ms par pas de 0,1 ms. Le reste de la course va de 1 à 100 ms par pas d’une milliseconde. Les petits mouvements s’additionnent entre deux pas, y compris quand vous partez du minimum. Le potentiomètre se comporte de la même façon sur la tranche et dans la fenêtre du compresseur.

## Sidechain

Le bouton **SIDE-CHAIN** se trouve juste à gauche du bouton marche/arrêt du compresseur, dans la fenêtre du compresseur comme dans Taype Comp. Il ouvre un panneau et ne met pas le détecteur en bypass. Il s’affiche en jaune lorsqu’une source externe est sélectionnée.

Le panneau affiche le signal du détecteur après Low Cut, Tilt, High Cut et Gain, avec une ligne qui indique le seuil actuel (Threshold). Sur la tranche, dans la fenêtre et sur la façade de Taype Comp, **Bass Relief** active ou désactive le coupe-bas (Low Cut). Le panneau permet d’en régler la fréquence de coupure de 20 Hz à 10 kHz (80 Hz par défaut). Le coupe-haut (High Cut) descend à 30 Hz pour ne déclencher la compression qu’avec l’extrême grave. À 20 kHz, il est entièrement hors circuit. Tilt règle une pente de ±3 dB par octave autour de 600 Hz. En le montant, vous abaissez la ligne de seuil dans l’aigu, ce qui fait réagir le compresseur plus tôt aux hautes fréquences. Gain agit uniquement sur le détecteur, sur une plage de ±24 dB.

Sur le compresseur intégré, choisissez **Internal** (le signal de cette piste après l’égaliseur) ou une autre piste ordinaire. Les bus et le master ne sont pas proposés comme sources. Si vous choisissez une autre piste, c’est son entrée brute qui pilote le compresseur, avant le Trim, l’égaliseur, le compresseur, les inserts et le fader de cette piste. Le routage est enregistré dans la bobine, indépendamment des préréglages du compresseur.

Les pistes archivées ne sont jamais proposées comme sources. Si vous archivez la source après l’avoir choisie, elle reste sélectionnée et s’affiche par exemple sous le nom **Kick (archived)**, mais elle ne déclenche plus la compression. Le compresseur reçoit du silence et n’applique aucune réduction de gain tant que vous ne désarchivez pas la source. Une piste routée vers un bus archivé reste active et continue à piloter le compresseur.

Dans Taype Comp, le panneau propose **Internal** (le signal à compresser) ou **External** (l’entrée de sidechain), dans TayPE comme dans les autres stations audionumériques. Acheminez le signal externe à l’aide des commandes du cadre du plug-in dans TayPE ou, hors de TayPE, des commandes de sidechain du logiciel hôte. Une nouvelle instance de Taype Comp démarre sur Internal. Une instance enregistrée avant l’introduction de ce choix s’ouvre sur External, conformément à son ancien fonctionnement. Le bouton est jaune quand External est sélectionné et que l’hôte alimente l’entrée de sidechain.

## Écrêtage progressif

Pour maîtriser les brèves crêtes d’attaque après la compression et avant Makeup, utilisez **CLIP**, le dernier bouton de la colonne sous Release Mode dans la fenêtre du compresseur. Il affiche **OFF** ou **ON** et devient vert quand il est actif. Sur la tranche large, le même commutateur prend la forme d’une petite courbe sous l’indicateur GR, verte quand il est actif.

**HEADROOM** (Clip Headroom), le dernier potentiomètre de la rangée à côté de Clip, laisse plus de marge aux crêtes. Il relève le plafond de 24 dB au maximum, sans jamais dépasser 0 dBFS. À 0 dB, il ne change rien. Plus le plafond approche de 0 dBFS, plus le coude se durcit. Dès qu’il atteint 0 dBFS, l’afficheur indique **max** et Clip se contente de bloquer les crêtes à la pleine échelle. Le potentiomètre agit quand Clip est actif. Sinon, il est grisé et conserve son réglage. Les bobines, les préréglages du compresseur, l’automation et Taype Comp mémorisent ce réglage.

Voici comment réagit Clip.

- Un faible taux de compression arrondit les crêtes en douceur. Plus le taux est élevé, plus l’écrêtage intervient tôt et de façon marquée.
- Avec un taux de 1:1, ou dès que l’afficheur indique **max**, Clip laisse le son intact jusqu’à la pleine échelle, où il bloque les crêtes.
- Montez HEADROOM pour donner plus de marge aux crêtes avant l’écrêtage.

Lorsque Clip est actif, le graphique de la courbe de transfert affiche la courbe d’écrêtage en pointillé gris clair à partir du seuil (Threshold). Le trait continu représente toujours la compression seule. L’historique OUT et les indicateurs de niveau montrent le signal traité. Lorsque Clip arrondit ou bloque les crêtes, le pointillé devient plus lumineux et plus épais. Il s’estompe environ une demi-seconde après la fin de l’écrêtage.

Deux repères de crête se trouvent sur la diagonale 1:1 du graphique. Le cercle vert évidé **PRE** indique la crête d’échantillon la plus élevée à l’entrée du compresseur au cours de la dernière demi-seconde (0,5 s). Le losange rouge plein **POST** indique la crête immédiatement après la réduction de gain, avant Clip, Makeup et WET. L’écart entre les deux représente la réduction du niveau de crête due à la compression. Quand les repères se superposent, le losange reste visible à l’intérieur du cercle. Les deux repères restent affichés, que Clip soit actif ou non, et se figent avec l’historique quand le son s’arrête.

Le point jaune sur la courbe de compression suit le détecteur du compresseur. Dans la légende du titre, les deux repères de niveau **PRE** et **POST** figurent sous **PEAK** et le point jaune porte le nom **DETECT**.

Clip ajoute un très léger retard quand il est actif. TayPE le compense pour garder la piste synchronisée. Désactiver Clip supprime ce retard. Mettre le compresseur en bypass ou régler le mélange avec WET ne décale pas non plus le signal. Makeup peut relever le niveau de sortie après écrêtage et le fait de réintroduire du signal d’origine peut faire réapparaître des crêtes.

Clip est désactivé par défaut sur les nouvelles pistes et dans les bobines sans réglage Clip enregistré. Les bobines et les préréglages de la section compresseur mémorisent ce réglage. Taype Comp propose le même bouton Clip et la même courbe. Il signale son retard à l’hôte pour maintenir la synchronisation de la piste. Clip est aussi désactivé dans les nouvelles instances du plug-in et les anciens préréglages.
Le plug-in possède son propre potentiomètre **WET** sous les indicateurs de niveau, à côté de AG/PK. Baissez-le pour réintroduire le signal d’origine après Makeup. Un double-clic le ramène à 100 % Wet. Le signal d’origine reste synchronisé lorsque Clip est actif. Les nouvelles instances et les anciens préréglages démarrent avec le seul signal traité. Les préréglages du plug-in et l’automation mémorisent le mélange.
OUT indique le signal après ce mélange interne. Le réglage de mélange de l’insert dans l’hôte reste indépendant.

## Gate

La section compresseur dispose d’un gate en amont du compresseur pour atténuer la repisse et le bruit entre les notes. Ouvrez-le depuis la ligne **GATE** sous les commandes du compresseur dans le visualiseur, ou dans Taype Comp. Cliquez sur le titre pour afficher ou masquer les commandes. Seul l’affichage change, le gate continue de fonctionner. TayPE mémorise l’état d’affichage des commandes.

Le bouton marche/arrêt du gate est à droite de sa ligne. Vous voyez ainsi s’il est actif même lorsque ses commandes sont masquées. Les commandes se trouvent à droite du panneau. Les boutons **EXPANDER** et **FAST ATTACK** sont alignés sur ceux du compresseur, les potentiomètres juste à côté. Ces deux boutons affichent chacun **OFF** ou **ON**. Le gate fonctionne même quand le compresseur est désactivé.

- **Threshold** (-80 à 0 dBFS) règle le seuil d’ouverture du gate. Le seuil de fermeture est inférieur au seuil d’ouverture. Hysteresis détermine l’écart entre les deux. Le gate s’ouvre quand le signal atteint le seuil et reste ouvert au moins 20 ms.
- **Hysteresis** (0 à 12 dB, 4 par défaut) fixe de combien le signal doit descendre sous le seuil pour que le gate se ferme. Cela évite les ouvertures et fermetures à répétition lorsque le niveau oscille autour du seuil. L’expandeur ne se sert pas de ce réglage. Le potentiomètre est donc grisé lorsque EXPANDER est actif.
- **Range** (0 à 40 dB) règle l’atténuation du signal quand le gate est fermé. Baissez cette valeur pour réduire la repisse sans la supprimer entièrement.
- **Release** (100 ms à 4 s) règle la vitesse de fermeture du gate lorsque le signal descend sous le seuil.
- **EXPANDER** remplace le gate par une expansion vers le bas plus douce, au taux de 2:1. Chaque décibel sous le seuil entraîne un décibel d’atténuation supplémentaire, jusqu’à la limite fixée par Range.
- **FAST ATTACK** ouvre le gate en 0,1 ms au lieu de 1,5 ms pour préserver les attaques franches.

Le gate écoute sa propre entrée, c’est-à-dire le signal après égalisation. Les indicateurs IN du compresseur mesurent le niveau avant le gate. Vous pouvez donc régler son seuil en fonction du signal qu’il reçoit. Le compresseur, son détecteur et la composante non compressée du mélange WET se trouvent tous après le gate. Baisser WET ne réintroduit donc jamais la repisse. Sur une piste dont vous n’écoutez pas l’entrée, le gate repart fermé après un arrêt ou un déplacement de la tête de lecture. Cela évite de laisser passer la repisse au redémarrage de la lecture.

Sous le seuil du gate, le graphique de la courbe de transfert affiche son action en vert. Le tracé descend à la verticale pour le gate, ou suit une pente plus raide pour EXP, puis se poursuit parallèlement à la diagonale. Un petit carré marque le seuil du gate et une verticale verte indique son point d’ouverture. En mode gate uniquement, une bande ombrée sous ce seuil montre la plage d’hystérésis dans laquelle le gate reste ouvert avant de se fermer. Dans la légende, le repère vert **GATE** désigne l’ensemble de ces éléments. Quand le tracé passe sous le bas du graphique, une petite flèche indique qu’il se poursuit. L’indicateur **GATE** à côté de GR se lit comme sur une console SSL. Il est plein et vert quand le gate est ouvert, puis se vide par le haut à mesure que le gate atténue le signal. Il est vide à 40 dB d’atténuation. Un contour estompé indique que le gate est désactivé. La tranche large de la table de mixage présente la même barre verte à côté de la barre jaune GR. Quand le gate est actif, son seuil apparaît aussi dans l’historique du signal sous la forme d’une horizontale verte avec la même bande ombrée. La courbe, les lignes et le tracé GATE GR ne s’affichent que si le gate est actif.

Les bobines, les préréglages du compresseur et l’automation (couloirs **Gate · Threshold**, etc.) mémorisent les réglages du gate. Les anciennes bobines et les anciens préréglages s’ouvrent avec le gate désactivé pour préserver leur son. Taype Comp dispose du même gate, automatisable par l’hôte. Les anciens préréglages du plug-in se chargent avec le gate désactivé.

## Visualiseur et indicateurs de niveau

Ouvrez le visualiseur du compresseur depuis l’en-tête de la section compresseur. Faites glisser un bord de la fenêtre pour redimensionner tout le panneau en conservant ses proportions. Le zoom de la fenêtre se combine avec le réglage **View > UI Scale**. L’historique du signal compare les enveloppes d’entrée et de sortie sous forme de surfaces pleines, sur une même échelle en dB.
Utilisez les cinq cases à cocher sous le graphique pour choisir les tracés à afficher.

- **IN** représente le signal d’entrée avant compression, en blanc lorsqu’il est affiché seul.
- **OUT** représente en bleu le signal de sortie après Makeup et le mélange Wet/Dry. Un fin trait bleu en dessine le bord supérieur. Quand IN est visible, seule la partie de la sortie qui dépasse l’entrée est translucide. La zone de superposition est d’un bleu plus dense. La partie de l’entrée qui dépasse la sortie reste grise.
- **DETECTOR** indique en vert le niveau qui pilote la compression après Bass Relief. Il suit le mode choisi : crête en FET, niveau efficace en VCA, ou niveau efficace plus lent et par paliers en OPTO.
- **GR** indique en rouge la réduction de gain réellement appliquée par le compresseur. Elle se lit sur l’échelle de droite.
- **GATE GR** indique par un trait vert discontinu l’atténuation appliquée par le gate, avec sa propre échelle de 0 à 40 dB à côté de celle de GR.

Quand IN et OUT sont tous deux activés, la sortie bleue se superpose à l’entrée grise. Affiché seul, chaque tracé montre toute sa surface. Le fin trait bleu de sortie, DETECTOR et GR restent visibles par-dessus les surfaces pleines.

Une bande horizontale ombrée indique la zone de transition progressive autour du seuil (soft knee). Elle correspond à la zone mise en évidence sur la courbe de transfert. Elle suit les réglages Threshold et Knee et disparaît quand Knee est à zéro. Le graphique défile au rythme du rafraîchissement de l’écran et conserve les crêtes captées. DETECTOR n’ajoute pas de temps de décroissance aux crêtes.
Afficher ou masquer un tracé ne modifie pas le son.
Après un changement de mode du préampli ou d’autres réglages, il est inutile de rouvrir le visualiseur. L’historique du signal continue de défiler.

Le choix des tracés vaut pour toutes les pistes. Il est enregistré dans les réglages généraux de TayPE, indépendamment de la bobine. Les cinq tracés sont visibles au départ. La version VST3 de Taype Comp propose les mêmes cinq tracés avec ses propres réglages généraux. Toutes ses instances partagent ces réglages, qui ne sont enregistrés ni dans les bobines ni dans les préréglages du plug-in.
Le niveau OUT de Comp est mesuré après Makeup et le mélange WET interne, avant le mélange de l’insert dans l’hôte.
Les cases sont synchronisées dans tous les éditeurs ouverts, avant même le début de la lecture.
Si Comp ne peut pas lire les réglages du graphique, il vous avertit, affiche tous les tracés, désactive les cases à cocher et laisse le fichier de réglages intact. Réparez le fichier indiqué dans l’avertissement, puis fermez et rouvrez tous les éditeurs de Comp. Un échec d’enregistrement déclenche aussi un avertissement. Vos choix restent actifs, mais risquent d’être perdus à la fermeture des éditeurs.

## Mode de relâchement

Le sélecteur de mode de relâchement démarre sur **OFF**. Seul le potentiomètre Release détermine alors le retour au gain normal. **LAZY** prolonge les fortes réductions de gain, ce qui convient aux bus et aux passages denses. **KEEN** rétablit plus vite le gain après une forte réduction, puis ralentit en fin de relâchement.

## État par défaut

Dans une bobine neuve créée avec les réglages par défaut, le compresseur du bus master est activé. Ceux des pistes ordinaires démarrent en bypass.
