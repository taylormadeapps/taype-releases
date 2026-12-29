# Préampli

La section de préamplification colore le son avant les principaux traitements du timbre.

Chaque clic sur le bouton de mode passe au mode suivant dans l’ordre **Clean → Modern → ToTaype → NAM → MD510 → Clean**. Faites un clic droit dessus pour choisir le mode dans un menu.

## Gain transparent (Clean)

Clean est le mode par défaut. Utilisez-le pour égaliser les niveaux sans colorer le son.

## Modern

Modern apporte la couleur d’une console poussée dans ses retranchements. Donnez du corps au son avec Drive, puis ajustez Output pour retrouver le niveau de départ.

## ToTaype

ToTaype apporte la couleur de la bande magnétique. Cliquez sur le bouton de vitesse à côté du nom du mode pour passer de 7,5 à 15 puis à 30 pouces par seconde (IPS). La vitesse par défaut est de 15 IPS.

Dans ce mode, la position centrale de Drive et d’Output correspond à 0,00. Montez Drive pour accentuer la coloration de la bande et ajustez Output pour retrouver le niveau de départ.

## MD510

Choisissez MD510 pour donner du mordant, de la densité ou un grain plus rugueux à une source.

## Profil NAM

Le mode NAM charge des captures d’amplis, de pédales ou de préamplis depuis le navigateur de profils. Vous y trouverez vos profils locaux et les packs téléchargés depuis TONE3000.

Quand vous changez de profil NAM, les réglages Drive et Output de la section NAM restent en place. Vous pouvez ainsi comparer les modèles sans perdre vos réglages de gain.

## Mélange Wet/Dry par bande de fréquences

Faites un clic droit sur le potentiomètre Wet/Dry pour ouvrir **MIX SPLIT**. Choisissez **ABOVE** pour ne colorer que les fréquences au-dessus de la fréquence de séparation, ou **BELOW** pour ne colorer que celles en dessous. L’autre bande reste intacte, même avec Wet/Dry à 100 %.

Choisissez **OFF** pour que le réglage Wet/Dry s’applique de nouveau à tout le spectre. Un petit point de couleur sur le potentiomètre indique que la séparation est active.

### Qualité des modèles

Dans Preferences > NAM, vous avez le choix entre trois niveaux de qualité pour l’ensemble des préamplis : **Efficient**, **Balanced** et **Quality**. Balanced est le réglage par défaut.

Les modèles à qualité variable utilisent le niveau le plus proche de votre choix. Ce niveau dépend du modèle, car chaque pack peut définir ses propres paliers. Les modèles à qualité fixe fonctionnent toujours à leur qualité native. Le réglage s’applique aux préamplis NAM des pistes et des bus. Taype Drive gère ses modèles séparément. Il reprend le même réglage de qualité, mais seulement au prochain chargement d’un modèle.

Arrêtez la lecture, l’enregistrement et l’export avant de modifier la qualité. TayPE recharge chaque modèle actif au niveau de qualité choisi et n’enregistre la modification que lorsque tous sont prêts. En cas d’échec du chargement, la qualité précédente reste en vigueur.

**Use Quality for Offline Print** est activé par défaut. Pour exporter hors ligne le master, une boucle, des stems ou une plage délimitée par des marqueurs, TayPE passe temporairement les préamplis et la sommation NAM en mode **Quality**, puis rétablit exactement vos réglages de temps réel. Cela ne change rien aux exports en direct ou avec du matériel externe. Si un modèle NAM ne peut pas se charger en mode Quality, l’export hors ligne se poursuit avec la qualité du temps réel et le rapport d’export (Print Report) le signale. Une consolidation (bounce), en revanche, s’interrompt. Si TayPE ne parvient pas ensuite à rétablir vos réglages de temps réel, il vous en indique la raison et refuse les exports hors ligne et les consolidations jusqu’à leur rétablissement.
Si cela arrive après la création des fichiers WAV d’un export hors ligne, TayPE les conserve, en tire les copies demandées par conversion et interrompt les passes restantes. Le rapport d’export précise quels réglages n’ont pas pu être rétablis.

## Réglage des gains

Les indicateurs d’entrée et de sortie du préampli vous aident à juger la couleur du son sans vous laisser tromper par une hausse de volume. Alignez les niveaux avant de comparer.

Sur la tranche large, tous les modes sauf Clean proposent aussi les commandes suivantes.

- **AG** analyse le signal pendant 3 secondes en cours de lecture, puis aligne le niveau de sortie sur le niveau d’entrée.
- **PK/RMS** détermine si AG mesure le niveau de crête ou le niveau efficace (RMS).
- **XTALK** injecte un peu de chaque canal dans l’autre avant la coloration du son. Double-cliquez pour revenir à 0. Cette commande est absente des tranches mono.
