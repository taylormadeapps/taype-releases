# La tranche de console

Chaque piste dispose de sa propre tranche de console. Voici le trajet du signal dans la tranche.

**Entrée → Trim → Préampli → Filtres → Égaliseur → Compresseur → Inserts → Fader → Panoramique → Sortie**

Le réglage Trim n’agit que si la section de préamplification est activée et réglée sur **Clean**. Les autres modes du préampli utilisent leurs propres commandes Drive et Output.

![Vue d’ensemble de la tranche de console](../../../assets/img/docs/timeline-with-strip.png)

## Commandes de la tranche

Faites glisser les potentiomètres verticalement ou survolez-les et tournez la molette de la souris. Les potentiomètres dont la position centrale est neutre marquent un cran au passage par zéro. Les faders passent le point de gain unitaire sans s’y arrêter, pour que vos mouvements restent fluides.

Si la molette modifie les réglages quand vous voulez faire défiler les tranches, activez **Preferences > General > Disable scroll on mixer knobs**. Cette option, désactivée par défaut, concerne les potentiomètres de la tranche de l’arrangeur et ceux de la table de mixage. Vous pouvez toujours ajuster les faders à la molette.

Double-cliquez sur les potentiomètres de gain et de balance pour les remettre à zéro. Double-cliquez sur le fader pour le ramener au gain unitaire. Pour saisir une valeur exacte, double-cliquez sur un afficheur modifiable, par exemple celui du niveau du fader en dB ou celui du panoramique, s’il est présent.

Double-cliquez n’importe où sur la barre de titre d’une section pour la replier ou la déplier. Un simple clic sur le chevron suffit. L’activation et l’affichage sont indépendants. Une section en bypass peut rester dépliée, avec ses commandes grisées.

## Sélecteur d’inserts

Cliquez sur un emplacement d’insert vide pour ouvrir le sélecteur. La rubrique [Emplacements d’insert](inserts.md) en détaille le fonctionnement. Quand le champ de recherche est vide, vous pouvez parcourir vos dossiers de plug-ins. La barre qui affiche le chemin d’accès et le bouton de retour reste fixe.
Dès que vous saisissez du texte dans Search, le filtre de type Stock/Effects/Instruments s’efface et la recherche porte sur tous les types de plug-ins autorisés à cet emplacement. Cliquez sur un bouton de type pour affiner à nouveau les résultats. Les instruments n’apparaissent jamais après un effet, sur les bus ordinaires ni sur le Listen Bus (bus d’écoute). Les effets n’apparaissent jamais avant le dernier instrument.
Dans les résultats, utilisez Shift+clic ou Cmd+clic sur une ligne d’effet audio ou d’insert matériel pour passer en sélection multiple. Le bas de la fenêtre indique ce qui peut tenir dans les emplacements disponibles. **Add** charge autant d’éléments sélectionnés que possible, à partir de l’emplacement où vous avez ouvert le sélecteur.

## Visualiseur de l’égaliseur

Le bouton de spectre dans l’en-tête EQ ouvre une fenêtre flottante unique, **EQ Visualiser**, pour la piste courante. La fenêtre suit la sélection de piste. Elle réunit les boutons d’affichage des spectres d’entrée et de sortie, la courbe de réponse de l’égaliseur en temps réel, les commandes des filtres et de l’égaliseur, ainsi qu’une colonne d’indicateurs de niveau d’entrée et de sortie.

Sur la rangée EQ de la tranche, les boutons des bandes grave et aiguë restent sombres en mode plateau. Quand vous les activez, un symbole en forme de cloche s’allume. Le libellé `HI-Q` a désormais la même taille que les autres inscriptions du panneau.

Lorsque le tracé de l’analyseur en temps réel (RTA) descend sous la plage visible, il disparaît au lieu de longer le bas du graphique.

## Départs

La section des départs (Sends) se trouve à côté des inserts. Le niveau de chaque départ va de la coupure totale à +6 dB, dans la table de mixage comme dans la vue Automation. Le bouton **POST / PRE** de la piste place les départs après ou avant le fader. Avant d’atteindre le bus de destination, le signal du départ peut passer par un coupe-bas, un coupe-haut et un pré-retard. Un bus de comping ne peut pas servir de destination à un départ ou à une sortie. Il ne reçoit que ses propres pistes de prise.

Lorsque **Grouped Track Controls** est activé, le potentiomètre d’un départ règle le départ de même rang sur toutes les pistes sélectionnées. S’il manque un départ à cet emplacement sur l’une d’elles, rien ne change. TayPE vous en avertit et le journal de session donne le nom des pistes concernées.

Les bus archivés ne sont pas non plus proposés comme destinations de départ ou de sortie. Un départ ou une sortie affecté avant l’archivage reste affiché avec la mention correspondante, par exemple **Reverb (archived)**, et reste muet jusqu’au désarchivage du bus. Une piste dont la sortie aboutit à un bus archivé ne transmet plus aucun signal, même par ses autres départs.

Le dernier choix du sélecteur de sortie est **Off**. Une piste dont la sortie est sur Off n’est audible nulle part et ses départs sont muets. Elle continue toutefois à piloter les entrées de sidechain qui l’utilisent, et un instrument continue d’alimenter les pistes qui reçoivent ses autres sorties. Une piste qui alimente un bus dont la sortie est sur Off est elle aussi inaudible. Ces pistes ne figurent pas parmi les stems proposés et ne peuvent pas être consolidées (bounce).

Les départs d’une piste ne sont audibles que si sa propre sortie l’est aussi. Si vous coupez le son du bus qu’elle alimente ou désactivez son bouton MON, les départs se taisent, même en pré-fader, et leurs indicateurs de niveau ne reçoivent plus de signal. Il en va de même pour tout autre bus en aval. Un bus de comping laisse passer ses prises quel que soit l’état de MON. Leurs départs restent donc audibles tant que vous ne coupez pas le son du bus. Quand MON est désactivé, un bus continue à lire ses propres clips et à les transmettre à sa sortie et à ses départs.

## En-tête de la tranche

La barre de titre colorée permet de repérer, de sélectionner et de renommer la piste. Dans la table de mixage, cliquez sur le titre pour sélectionner une tranche. Utilisez Cmd+clic et Shift+clic pour sélectionner plusieurs pistes visibles. Les réglages groupés s’appliquent aux tranches visibles sélectionnées et préservent autant que possible les écarts relatifs.

Le témoin MON d’un bus de comping suit désormais le même code couleur que celui d’une piste ordinaire. Pendant la préécoute MIDI en direct, le témoin MON passe à l’orange. Il le reste tant qu’une fenêtre de VSTi est ouverte. Si seul l’éditeur MIDI est ouvert, il ne devient orange que lorsque la tête de lecture se trouve dans le clip en cours d’édition.

## Préréglages

Vous pouvez enregistrer les réglages d’une tranche entière ou d’une seule de ses sections et les charger sur une autre piste.

Pour enregistrer un préréglage de tranche de console, procédez ainsi.

1. Faites un clic droit sur le nom ou la couleur de la tranche.
2. Choisissez **Save Strip As...**.
3. Saisissez un nom et cliquez sur **Save**.

Pour charger un préréglage, faites un clic droit au même endroit et choisissez-le dans la liste sous **Save Strip As...**.

Pour enregistrer une seule section, faites un clic droit sur son en-tête, par exemple **EQ** ou **COMP**, puis choisissez **Save Section As...**. Vous trouverez les préréglages de la section dans ce même menu. Chaque section de la tranche possède ses propres préréglages.

Ces menus sont aussi accessibles depuis les barres de titre FILTER et EQ du visualiseur de l’égaliseur et depuis la barre de titre située au-dessus des commandes dans le visualiseur du compresseur.

Pour regrouper des préréglages dans un sous-menu, insérez une barre oblique `/` dans le nom. Par exemple, `Drums/Kick` place **Kick** dans un sous-menu **Drums**.

Quelques restrictions s’appliquent.

- Pendant l’enregistrement, vous ne pouvez charger aucun préréglage de tranche ou de section.
- Un préréglage enregistré sur le master ne se charge que sur le master. Un préréglage enregistré sur une piste ou un bus ne se charge pas sur le master.
- Désarchivez une piste avant d’y charger un préréglage d’inserts ou de tranche de console.
- Un préréglage de la section Fader rappelle le niveau, le panoramique, le mode mono/stéréo et la polarité. Il ne modifie pas la sortie de la piste.

## Aide contextuelle

Activez **Help > Popup Help** pour afficher une explication au survol des commandes. Les sélecteurs de routage indiquent toujours le chemin complet sélectionné au survol.

Pour chaque emplacement d’insert occupé, l’aide contextuelle détaille tous les gestes disponibles. Un clic ouvre ou ferme la fenêtre du plug-in. Cmd+clic active ou désactive le bypass. Option+clic active ou désactive le plug-in lui-même. Cmd+Option+clic le supprime. Faites-le glisser pour le déplacer, ou maintenez Cmd pendant le glissement pour le copier. Si les fenêtres de plug-ins sont masquées, un clic sur un insert les réaffiche et place le plug-in correspondant au premier plan. Option+P masque ou réaffiche toutes les fenêtres de plug-ins ouvertes.
