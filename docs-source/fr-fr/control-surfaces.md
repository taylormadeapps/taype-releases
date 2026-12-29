# Surfaces de contrôle

TayPE prend en charge les surfaces de contrôle de type Mackie MCU ainsi que la CM Labs MotorMix en mode Pro Tools/HUI pour piloter le transport, changer de banque, sélectionner les pistes et régler les tranches de console.

## Ajouter une surface de contrôle

1. Ouvrez **Preferences > Control Surfaces** et cliquez sur **Add**.
2. Sous **Protocol**, choisissez **Mackie MCU** ou **CM Labs MotorMix (Pro Tools/HUI Mode)**.
3. Pour Mackie MCU, choisissez le profil de votre appareil sous **Dialect**.
4. Sélectionnez les ports MIDI d’entrée (**Input MIDI Port**) et de sortie (**Output MIDI Port**) de l’appareil.

## Profils Mackie MCU

Un profil indique à TayPE la fonction de chaque bouton, fader, encodeur et commande de transport de l’appareil. TayPE propose cinq profils Mackie MCU intégrés :

| Profil | Commandes prises en charge |
|---|---|
| **SSL 360 Transport** | Transport uniquement : retour et avance rapides, arrêt, lecture, enregistrement, boucle et retour à zéro. Aucune commande de fader. |
| **Default Transport** | Transport, déplacement à la molette, changement de banque et huit tranches avec fader, panoramique, coupure du son, solo, armement et sélection. |
| **Korg nanoKONTROL Studio** | Comme Default Transport, mais les boutons de marqueur servent à poser un marqueur et à rejoindre le précédent ou le suivant. Aucun bouton ne commande le métronome ni la fonction Clear Solo. Les boutons SEL activent ou désactivent l’écoute. |
| **Behringer X-Touch One** | Un fader motorisé suit la piste sélectionnée. Le Master dispose d’une commande distincte. Voir [X-Touch One](#x-touch-one). |
| **IO Station Mothership** | La PreSonus ioStation 24c sert de fader Master et permet de changer de banque. Voir [IO Station Mothership](#io-station-mothership). |

## CM Labs MotorMix

Choisissez **CM Labs MotorMix (Pro Tools/HUI Mode)** dans les préférences des surfaces de contrôle. La prise en charge de la MotorMix est intégrée à TayPE et n’utilise pas le dossier des profils JSON Mackie MCU.

TayPE utilise la MotorMix en mode Pro Tools. Si l’écran indique **Pro Tools mode - OFF -**, appuyez simultanément sur **PLAY** et **ESCAPE** sur la surface. TayPE vous prévient aussi s’il détecte la MotorMix dans l’autre mode.

TayPE gère les huit faders, la sélection, la coupure du son, le solo, l’armement, les réglages rotatifs du panoramique et des niveaux de départ, le transport, le retour à zéro, la boucle, la navigation par canal et par banque, le retour de position des faders motorisés, les voyants et les libellés des afficheurs de tranche. Le bouton UNDO suit l’historique de TayPE. Il annule la dernière opération tant qu’une annulation est possible et rétablit une opération lorsque seul le rétablissement est disponible.

Les boutons de la MotorMix destinés aux pages de plug-ins, aux modes d’automation et aux autres fonctions de Pro Tools restent sans effet lorsque TayPE n’a pas de fonction équivalente.

Le simple contact avec un fader de la MotorMix est sans effet. TayPE réagit lorsque vous le déplacez.

Tournez le sélecteur pour vous déplacer dans la timeline. Appuyez sur **SHIFT + ASSIGN** pour passer en mode Pan/Send. Le voyant ASSIGN clignote tant que cette page est active. Tournez le sélecteur pour choisir ce que pilotent les huit boutons rotatifs des tranches : **P** pour le panoramique, **SA** à **SE** pour les départs A à E. Ces lettres correspondent aux cinq premiers départs de chaque piste, dans l’ordre de la table de mixage. Chaque cran modifie légèrement le niveau du départ. Le réglage marque un arrêt au passage par 0 dB. Appuyez de nouveau sur **SHIFT + ASSIGN** ou sur **ESCAPE** pour rendre au sélecteur son rôle de molette de navigation et aux boutons rotatifs le réglage du panoramique.

Quand TayPE actualise l’affichage de la surface connectée, il efface l’écran LCD, puis envoie les noms des pistes et les valeurs de panoramique ou de niveau de départ. Si vous reconnectez l’entrée MIDI de la MotorMix, le sélecteur reprend son rôle de molette de navigation. Lorsqu’une tranche n’a pas de départ à la position sélectionnée, l’affichage du départ reste vide. Supprimer un départ décale les suivants d’une lettre vers le début de la liste. La page Pan/Send ne propose pas le panoramique du canal droit (**Pr**), la fonction FLIP, la coupure des départs ni la commutation pré/post-fader.

## Grouper des surfaces

Par défaut, chaque surface configurée fonctionne indépendamment. Pour que plusieurs surfaces MCU changent de banque ensemble, attribuez-leur la même valeur Group dans les préférences des surfaces de contrôle et définissez leur ordre avec Slot.

Les surfaces groupées partagent la même position de banque. Slot 1 pilote le premier ensemble de tranches, Slot 2 le suivant, et ainsi de suite. Les commandes de banque déplacent tout le groupe comme s’il s’agissait d’une seule surface plus large. Chaque profil conserve le fonctionnement de ses propres boutons.

## X-Touch One

La tranche de la X-Touch One suit la piste sélectionnée dans TayPE. Sa commande Select synchronise la sélection sur la surface et dans l’application.

Utilisez les boutons de canal pour sélectionner la piste précédente ou suivante et les boutons de banque pour vous déplacer de huit pistes à la fois. La table de mixage et les en-têtes de piste affichent la même sélection.

Le Master est indépendant de la banque de pistes. Sélectionnez Master sur la surface pour donner le focus à la tranche Master de TayPE. Le fader motorisé pilote alors le fader Master de TayPE à la place de celui de la tranche virtuelle sélectionnée.

## IO Station Mothership

Choisissez **IO Station Mothership** pour utiliser une PreSonus ioStation 24c comme fader Master et sélecteur de banque aux côtés de vos autres contrôleurs.

1. Laissez l’ioStation dans le **mode MCU** que vous utilisez déjà avec TayPE.
2. Dans les préférences des surfaces de contrôle de TayPE, choisissez le protocole **Mackie MCU** et le dialecte **IO Station Mothership**. Sélectionnez les ports MIDI d’entrée et de sortie de l’ioStation.
3. Pour changer la banque d’autres contrôleurs depuis l’ioStation, donnez la même valeur **Group** à l’ioStation et à ces contrôleurs. Par exemple, avec deux X-Touch Expanders, affectez les Expanders à **Slot 1** et **Slot 2**, et l’ioStation à **Slot 3**. Conservez les profils à huit tranches des Expanders.

Le fader de l’ioStation est affecté au Master de TayPE et son moteur suit la position du Master. La tranche reste sur le Master dans tous les modes du Session Navigator. Dans l’exemple ci-dessus, les touches physiques Prev/Next de l’ioStation font défiler les deux Expanders ensemble, par banques de 16 tranches.
En mode MCU Logic ou Live, appuyez sur **Master** ou **Channel**, puis sur Prev/Next. En mode MCU Cubase/Nuendo, appuyez sur **Channel**, puis sur Prev/Next. Le mode **Master** de Cubase change les axes du panoramique surround, que TayPE n’utilise pas. Les touches dédiées Rewind/Fast Forward déplacent toujours la tête de lecture. Si le champ Group de l’ioStation est vide à la fermeture des préférences, les commandes de banque de cette surface sont sans effet.

La tranche reste affectée au Master même lorsque vous sélectionnez une autre piste ou changez de banque. Pan règle le panoramique du Master, Mute coupe ou rétablit son signal, Solo désactive tous les solos et Select donne le focus au Master. Le voyant Solo s’allume dès qu’un solo est actif. Record Arm est inactif car le Master n’est pas une piste d’enregistrement.

L’ioStation peut occuper n’importe quelle position dans le groupe sans retirer de piste aux autres contrôleurs. Elle fonctionne également seule comme contrôleur du Master.

Ce profil n’a pas encore été testé sur le matériel.

## Transport et écoute

Les boutons de transport pilotent la lecture et l’enregistrement dans TayPE. Les boutons d’écoute et de sélection permettent de contrôler la piste courante sans avoir à reprendre la souris à chaque passe.

## Moniteur MIDI

Si une surface ne réagit pas comme prévu, ouvrez le moniteur MIDI et actionnez la commande sur la surface. Les messages reçus permettent de vérifier que l’appareil est connecté, qu’il émet sur le port prévu et qu’il utilise le bon profil.
