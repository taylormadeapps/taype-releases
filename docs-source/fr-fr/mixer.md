# La table de mixage

La table de mixage présente les tranches de console côte à côte. D’un coup d’œil, vous voyez les faders, les indicateurs de niveau, les inserts, le routage, les bus et la piste sur laquelle vous travaillez.

![Vue d’ensemble de la table de mixage](../../assets/img/docs/mixer-overview.png)

## Largeur des tranches

La table de mixage propose deux largeurs de tranche.

* **Narrow desk mode** affiche des tranches compactes pour faire tenir davantage de pistes à l’écran.
* **Full strip mode** donne à chaque piste toute la largeur d’une tranche de console.

Appuyez sur **W** lorsque la table de mixage a le focus clavier, ou utilisez le bouton de largeur de la table dans la barre de transport. La tranche ancrée dans la timeline garde son propre réglage de largeur, même si vous changez celui de la table de mixage.

Si le pointeur se trouve sur une tranche de piste ou de bus quand vous changez de largeur, TayPE centre la tranche sous le pointeur, dans les limites du défilement. Sinon, la première tranche sélectionnée reste visible. La tranche master est fixe. Si le pointeur se trouve dessus, le changement de largeur ne fait pas défiler les tranches.

## Sélection des pistes

Cliquez sur le titre d’une tranche ou sur une partie libre du fond de son panneau PAN/FADER pour la sélectionner. **Cmd+clic** ajoute ou retire une piste visible de la sélection. **Shift+clic** étend la sélection à une série de pistes visibles. Le fader, les potentiomètres, les indicateurs de niveau, les afficheurs, les boutons utilitaires et les commandes de redimensionnement et de préréglage des panneaux conservent leur fonction sans modifier la sélection.

Lorsque **Grouped Track Controls** est activé, les réglages de fader, de panoramique et de largeur, ainsi que l’activation et la désactivation des sections et des inserts, s’appliquent aux tranches visibles sélectionnées. Les écarts relatifs sont préservés lorsqu’ils ont un sens. Cette option est désactivée par défaut. Activez-la dans le menu **Tracks**, avec **Cmd+G** ou à l’aide du témoin **GRP** de la barre de transport. Voir [En-têtes de piste](timeline/track-headers.md).

La première piste sélectionnée reste la piste principale pour la tranche ancrée et les opérations qui ciblent une seule piste.

## Ordre des tranches

Les tranches suivent l’ordre des pistes de la bobine. Les pistes ordinaires sont côte à côte. Un espace plus marqué distingue les tranches de bus et la tranche master, même entre deux bus voisins. Les bus de comping ont le même espacement que les pistes ordinaires, y compris à côté de leurs prises ou d’autres bus de comping, sauf si la tranche voisine est un bus de routage. Un cadre bleu délimite chaque groupe de comping.

Faites glisser le titre d’une tranche à l’horizontale pour la déplacer. Les groupes de comping suivent les mêmes règles que dans la timeline. En déplaçant le bus de comping, vous déplacez toutes les prises qui en dépendent. Une tranche de prise ne peut se déplacer qu’au sein de son groupe. Le trait d’insertion disparaît aux endroits où le dépôt scinderait un groupe de comping.

## Bus, Mute et MON

Couper le son d’un bus ou désactiver son bouton MON rend muettes les pistes qui l’alimentent, départs compris. Les départs d’une piste ne sont audibles que si sa sortie l’est aussi, tout au long du trajet jusqu’au master. Si la caisse claire est routée vers le bus de batterie, couper le son de ce bus coupe aussi son départ vers la réverbération. Quand MON est désactivé, le bus continue à lire ses propres clips et à les transmettre à sa sortie et à ses départs. Un bus de comping laisse passer ses prises quel que soit l’état de MON. Cette règle vaut pour la lecture et pour tous les exports.

## LaForgé

LaForgé réunit un outil de mesure de la sonie et un limiteur sur le master. Appuyez sur **Option+M**, choisissez **View > Mixer > LaForgé** ou cliquez sur le bouton LaForgé de la tranche master. LaForgé s’ouvre en haut de la table de mixage.

* **LaForgé Limiter** augmente le niveau de l’ensemble du mixage tout en maintenant les crêtes sous un plafond.
* **Loudness Stats** affiche les valeurs de crête, de sonie (LUFS) et de plage dynamique (DR).
* **Loudness Graph** retrace l’évolution de la sonie et de la dynamique dans le temps. Choisissez les courbes à afficher avec **Show Loudness** et **Show Dynamics**.
* **Stereo** affiche la largeur stéréo (**Width**) ou la phase (**Phase**) du mixage, du grave à l’aigu.

Le limiteur est désactivé au départ. Cliquez sur **Off** dans le panneau **LaForgé Limiter** pour passer sur **On**. **Drive** augmente le niveau à l’entrée du limiteur de 24 dB au maximum. **Lift** fait ressortir les détails de faible niveau. **Release** règle la vitesse à laquelle le limiteur relâche son action. Activé par défaut, **Auto** adapte le temps de relâchement à la musique.

Cliquez sur **LOW LATENCY** pour passer à **HIGH QUALITY**, qui introduit davantage de retard. Cliquez sur **SAFE PEAK** (plafond de -1,0 dB) pour passer à **HOT PEAK** (plafond de -0,5 dB).

Les réglages du limiteur sont enregistrés dans la bobine. Le limiteur reste actif après la fermeture de LaForgé. Son effet est inclus dans l’export du master. Pour les stems, il ne l’est que si vous utilisez **JD's Law** ou **Seldon's Law**.

Les mesures ne s’effectuent que lorsque LaForgé est ouvert. Une pause ou un arrêt fige les valeurs. Après une pause, la mesure reprend là où elle en était. Relancer la lecture après un arrêt remet à zéro la sonie intégrée et les valeurs de crête maximales.

La sonie cible (**Target Loudness** dans **Preferences > General**) est fixée par défaut à -14 LUFS. Les indicateurs de niveau d’entrée et de sortie du limiteur passent au jaune au-dessus de cette valeur et au rouge 6 LUFS plus haut.

## Défilement

Dans les sessions de grande taille, parcourez les tranches par défilement horizontal, à l’aide des flèches du clavier quand la table de mixage est active ou avec les commandes de défilement visibles à l’écran.

Pour parcourir les sections de traitement d’une tranche, placez le pointeur dans sa partie supérieure et faites défiler verticalement avec le pavé tactile ou la molette de la souris. Le panneau du fader reste fixe.

## Table de mixage détachée

Appuyez sur **Cmd+Shift+M** pour ouvrir la table de mixage dans une fenêtre séparée. Cette fenêtre gère séparément le focus clavier pour les raccourcis. Lorsqu’elle est active, **W** modifie la largeur de ses tranches sans toucher à celle de la tranche ancrée dans l’arrangeur.
