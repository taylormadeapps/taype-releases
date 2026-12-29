# Sommation NAM

La section **BUS** de la tranche master colore l’ensemble du mixage pour lui donner la cohésion d’un mixage sur console ou sur bande. Vous pouvez utiliser l’un des modes intégrés de TayPE ou un profil Neural Amp Modeler (NAM). Seule la tranche master possède une section BUS, à l’emplacement qu’occupe le préampli sur une piste.

## Commandes

Chaque clic sur le bouton de mode passe au mode suivant dans l’ordre **Clean → Modern → ToTaype → NAM → MD510 → Clean**. Faites un clic droit dessus pour choisir le mode dans un menu.

- **Clean** ne colore pas le son. Son potentiomètre **TRIM** règle le niveau.
- **Modern** et **MD510** apportent les mêmes couleurs que les modes correspondants du [préampli](preamp.md).
- **ToTaype** apporte la couleur de la bande magnétique. Cliquez sur le bouton de vitesse à côté du nom du mode pour passer de 7,5 à 15 puis à 30 pouces par seconde (IPS).
- **NAM** utilise un profil de sommation. Pour en choisir un, cliquez sur le nom du profil à côté du bouton de mode.

Tous les modes sauf Clean disposent d’un potentiomètre **DRIVE** pour attaquer l’étage plus fort et d’un potentiomètre **OUT** pour compenser le niveau en sortie. Choisir un mode autre que Clean active la section. Le bouton marche/arrêt de la barre de titre permet de la désactiver et de la réactiver. Ajustez la sortie pour retrouver le niveau d’entrée. Un réglage discret donne en général de meilleurs résultats d’un système d’écoute à l’autre.

Sur la tranche master large, **XTALK** injecte un peu de chaque canal dans l’autre avant la coloration du son. **AG** analyse le signal pendant 3 secondes en cours de lecture, puis aligne le niveau de sortie sur le niveau d’entrée. **PK/RMS** détermine si AG mesure le niveau de crête ou le niveau efficace (RMS). AG et PK/RMS ne s’affichent que lorsque SUM est désactivé.

## SUM

Le bouton **SUM** dans la barre de titre BUS détermine à quel stade intervient la coloration.

- Si SUM est désactivé, TayPE effectue d’abord le mixage, puis colore le résultat stéréo.
- Si SUM est activé, TayPE colore séparément chaque piste ou bus qui alimente le master, puis les mélange. On se rapproche ainsi de la sommation des voies d’une console.

SUM est indisponible en mode Clean. Vous ne pouvez pas changer son état pendant un enregistrement ou un export.

## Mélange Wet/Dry par bande de fréquences

Faites un clic droit sur le potentiomètre Wet/Dry pour ouvrir **MIX SPLIT**. Avec **ABOVE**, la coloration de la sommation n’agit qu’au-dessus de la fréquence de séparation. Avec **BELOW**, elle n’agit qu’en dessous. L’autre bande reste intacte, même à 100 % Wet. **OFF** rétablit le mélange sur tout le spectre. Un petit point de couleur indique que la séparation est active.

La séparation suit le réglage de **SUM**. Quand SUM est désactivé, elle s’applique au mixage stéréo. Quand SUM est activé, elle s’applique séparément à chaque source avant le mixage.

## Qualité des modèles

Dans Preferences > NAM, vous avez le choix entre **Efficient**, **Balanced** et **Quality** pour les modèles de sommation. Balanced est le réglage par défaut. Les packs à qualité variable utilisent le palier le plus proche de votre choix. Les modèles à qualité fixe conservent leur qualité native.

Arrêtez la lecture, l’enregistrement et l’export avant de modifier la qualité. TayPE n’enregistre le nouveau réglage que lorsque le nouveau modèle de sommation et tous les autres traitements NAM en service sont prêts. En cas d’échec, TayPE revient à la qualité précédente.

**Use Quality for Offline Print** est activé par défaut. Pour exporter hors ligne le master, une boucle, des stems ou une plage délimitée par des marqueurs, TayPE passe temporairement la sommation et les préamplis NAM en mode **Quality**, puis rétablit exactement vos réglages de temps réel. Cela ne change rien aux exports en direct ou avec du matériel externe. Si un modèle NAM ne peut pas se charger en mode Quality, l’export hors ligne se poursuit avec la qualité du temps réel et le rapport d’export (Print Report) le signale. Une consolidation (bounce), en revanche, s’interrompt. Si TayPE ne parvient pas ensuite à rétablir vos réglages de temps réel, il vous en indique la raison et refuse les exports hors ligne et les consolidations jusqu’à leur rétablissement.
Si cela arrive après la création des fichiers WAV d’un export hors ligne, TayPE les conserve, en tire les copies demandées par conversion et interrompt les passes restantes. Le rapport d’export précise quels réglages n’ont pas pu être rétablis.

## Stockage des profils

TayPE regroupe les profils de sommation et les profils de préampli NAM dans la même bibliothèque. Classez-les par pack et par source pour retrouver le son attendu à la réouverture de vos sessions.
