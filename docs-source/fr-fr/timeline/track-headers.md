# En-têtes de piste

![En-têtes de piste](../../../assets/img/docs/track-headers.png)

Les en-têtes de piste regroupent les commandes courantes pour que vous puissiez travailler sans ouvrir la table de mixage.

## Commandes

* **Name** : double-cliquez sur le nom pour renommer la piste.
* **Mute / Solo** : coupez le son d’une piste ou écoutez-la seule. Couper un bus rend aussi muets les départs de toutes les pistes qui l’alimentent directement ou par l’intermédiaire d’autres bus.
* **Tag** : attribuez des étiquettes aux pistes et filtrez les pistes à l’aide de ces étiquettes.
* **MON** : écoutez l’entrée ou la sortie de l’instrument. Lorsque la préécoute MIDI en direct passe par l’instrument, ce voyant devient orange. Il reste orange tant qu’une fenêtre VSTi est ouverte. Si seul l’éditeur MIDI est ouvert, il ne devient orange que lorsque la tête de lecture se trouve dans le clip. L’ouverture de ces fenêtres n’active pas l’écoute de l’entrée. Lorsque MON est désactivé, l’audio du clip continue de jouer. Sur un bus, désactiver MON coupe les signaux que les autres pistes lui adressent via leurs sorties ou leurs départs et rend leurs départs muets. Les clips du bus lui-même continuent de jouer. Un bus de comping laisse passer ses prises quel que soit l’état de MON. En vue Automation, si la hauteur de la piste ne permet pas d’afficher MON, utilisez le bouton MON de la table de mixage ou de la tranche ancrée.
* **Record** : armez la piste pour l’enregistrement audio. Ce bouton est masqué dans la vue Automation car l’enregistrement de l’automation ne nécessite pas d’armer la piste. Le bouton Record de la table de mixage reste visible.
* **Input / Output** : choisissez le routage. La dernière option de sortie est **Off**. La piste et ses départs ne s’entendent alors nulle part, mais la piste peut toujours piloter une entrée latérale (sidechain) et reste active. Vous pouvez l’armer, la mettre en solo et en exporter le signal comme d’habitude. Une piste qui alimente un bus dont la sortie est réglée sur Off est également inaudible.

Dans l’en-tête d’un bus, une icône apparaît à côté du nom. Elle est jaune pour un bus ordinaire et bleue pour un bus de comping. Cette icône indique simplement le type de piste. Pour le changer, utilisez le bouton Bus à côté du nom sur la tranche ancrée ou dans la table de mixage :

* Cliquez sur ce bouton pour transformer une piste en bus.
* Sur une piste ordinaire, faites un Cmd+clic sur ce bouton pour transformer la piste en bus de comping.

La commande de suivi de la tête de lecture se trouve dans l’en-tête de la règle et non dans chaque en-tête de piste. Elle garde la position de lecture à l’écran sans changer la piste sélectionnée.

## Instruments à sorties multiples

Lorsqu’un instrument possède des sorties auxiliaires mono ou stéréo, le menu Input des pistes audio ordinaires comporte une rubrique **Instrument Outputs**. Ouvrez le sous-menu de la piste source et choisissez une sortie. Le signal arrive sur la piste de destination en amont du trim, du préampli, de l’égaliseur, du compresseur, des inserts, du fader et des départs.
Activez **MON** pour l’écouter ou armez la piste de destination pour l’enregistrer. Les sorties mono envoient le même signal aux canaux gauche et droit de la destination.

Chaque sortie est désignée par ses numéros de canaux, le nom fourni par le plug-in et son format, par exemple **Output 3: Kick (Mono)** ou **Output 13/14: Overhead (Stereo)**. Ce nom est celui de la page de routage du plug-in. Il ne change pas si vous affectez d’autres sons à cette sortie dans le plug-in. Le libellé d’entrée de la piste indique la piste source et la sortie, par exemple **AD2 — Output 3: Kick (Mono)**. Si la sortie ne peut pas transmettre d’audio, la mention **Unavailable** s’accompagne du motif, par exemple si la piste source ne contient plus l’instrument.

La première sortie stéréo de l’instrument reste toujours sur sa propre piste. Une sortie auxiliaire reste silencieuse tant que vous ne l’avez pas affectée à une piste. Si une sortie mémorisée est indisponible, TayPE conserve l’affectation et vous en informe sans choisir une autre sortie.

Sur une piste qui comporte plusieurs instruments, seul le premier instrument du rack doté de sorties auxiliaires les met à disposition. Les autres ne contribuent à leur propre piste que par leur sortie principale. Si vous contournez cet instrument avec Bypass, ses sorties restent affectées. Le signal des pistes qu’il alimente disparaît en fondu en même temps que celui de l’instrument et revient lorsque vous désactivez Bypass. Si vous désactivez l’instrument lui-même, le suivant doté de sorties auxiliaires prend le relais.
Si une augmentation de la taille du tampon arrête le premier instrument de la piste source, tous les instruments de cette piste deviennent silencieux. Les sorties routées indiquent **Unavailable** et le motif « Reload the track's first instrument: it stopped when the buffer size changed ». Rechargez le premier instrument de la piste ou rétablissez la taille de tampon précédente pour résoudre le problème.

## Sélection

Cliquez sur un en-tête pour sélectionner la piste. Un Cmd+clic ajoute la piste à la sélection ou l’en retire. Un Shift+clic étend la sélection à une plage de pistes. La première piste sélectionnée reste la piste principale pour la tranche ancrée et les commandes matérielles qui suivent la sélection.

## Changer l’ordre des pistes

Faites glisser verticalement une zone libre de l’en-tête pour déplacer la piste. Une ligne d’insertion indique sa position d’arrivée.

Un groupe de comping reste intact pendant un déplacement. En faisant glisser le bus de comping, vous déplacez aussi toutes les pistes de prises qui en dépendent, dans l’ordre existant. Si le groupe est replié, faites glisser son unique ligne visible pour déplacer tout le groupe. Vous pouvez réordonner les pistes enfants à l’intérieur de leur groupe de comping, mais vous ne pouvez ni les en sortir par glissement ni franchir les limites d’un autre groupe.

Si votre sélection se limite à un bus ordinaire ou à un bus de comping, **Add Track** crée la piste dans ce bus. S’il s’agit d’un bus ordinaire, la sortie de la nouvelle piste est dirigée vers lui. Dans un bus de comping, vous obtenez une nouvelle piste enfant pour vos prises. Elle reprend l’entrée du bus et porte un nom numéroté, par exemple `Lead Vocal - 1`. Si vous sélectionnez une piste enfant, la nouvelle piste rejoint le même groupe, juste après elle. Si plusieurs pistes sont sélectionnées, **Add Track** place la nouvelle piste en dehors des bus.

Sur un bus de comping, **Duplicate Track** (Option+D) copie l’ensemble du groupe, avec le bus, toutes les pistes enfants et leurs clips, dans un nouveau groupe juste après l’original. **Duplicate Track Without Content** (Cmd+D) copie uniquement le bus de comping et place cette copie vide après le groupe d’origine. Les prises d’origine restent associées au bus d’origine. Si vous dupliquez une prise sur une piste enfant, seule cette prise est copiée, dans le même groupe.

Pour quitter le mode de comping d’un bus qui contient des prises, faites un Cmd+clic sur son bouton Bus bleu dans la tranche ancrée ou dans la table de mixage. L’icône de bus de l’en-tête de piste n’a pas cet effet. TayPE vous prévient d’abord que le montage va être aplati dans tous les Cuts et que les pistes enfants communes aux différents Cuts vont être supprimées. Si vous poursuivez, TayPE effectue un rendu hors temps réel du montage audible dans chaque Cut, place un clip distinct issu du rendu dans chaque Cut contenant des éléments du montage, puis transforme l’ancien bus en piste audio ordinaire. Les bornes de boucle actives ne provoquent ni répétition ni raccourcissement du rendu.
Une seule annulation suffit pour revenir sur toute l’opération. Si le rendu échoue dans un seul Cut, le groupe de comping et tous les Cuts restent inchangés.

Comme les pistes enfants alimentent le bus de comping, le rendu intègre les réglages de leurs tranches. Le signal est capté en amont de la tranche du bus lui-même. Cette tranche reste active sur l’ancien bus. Ainsi, son trim, ses traitements, ses inserts, sa largeur stéréo, son panoramique et son fader restent réglables sans être incorporés au clip ni appliqués deux fois.

Pour piloter plusieurs pistes ensemble, activez **Grouped Track Controls** dans le menu Tracks, avec **Cmd+G** ou via l’indicateur **GRP** du transport. Si vous cliquez ensuite sur Mute, Solo, MON ou Record dans l’en-tête d’une piste sélectionnée de l’arrangement, le nouvel état de cette piste s’applique à toutes les pistes sélectionnées compatibles. Désactivez les commandes groupées pour n’agir que sur la piste cliquée. Le routage d’entrée reste limité à la piste principale.

## Nuage d’étiquettes

Le menu local Tag permet d’ajouter des étiquettes telles que `Vocal`, `Guitar`, `Print` ou vos propres catégories. Ces étiquettes facilitent le filtrage, la sélection et l’organisation des bobines chargées. Lorsque l’en-tête de piste est assez haut, chaque étiquette attribuée s’affiche dans une pastille qui reprend sa couleur si vous lui en avez donné une.

Pour filtrer ou sélectionner des pistes par étiquette, cliquez sur **Tags** dans la barre de transport. Cliquez sur une étiquette pour la choisir ou faites des Cmd+clics pour en choisir plusieurs. Trois boutons déterminent le résultat :

* **USED** / **ALL** : afficher uniquement les étiquettes utilisées sur les pistes de cette bobine ou toutes vos étiquettes.
* **OR** / **AND** : retenir les pistes portant au moins une des étiquettes choisies ou seulement celles qui les portent toutes.
* **Select** : si cette option est désactivée, TayPE affiche les pistes correspondantes et masque les autres. Si elle est activée, TayPE sélectionne les pistes correspondantes sans en masquer aucune.

**Clear** efface la sélection d’étiquettes et ferme le menu local.

## Vue Archive

Pour archiver la piste sélectionnée, choisissez **Tracks > Archive Track**, appuyez sur **Cmd+Forward Delete** avec le profil de raccourcis Default ou cliquez sur le bouton Archive de sa tranche de console. Pour désarchiver une piste, appuyez sur `X` pour ouvrir la vue Archive, sélectionnez la piste et utilisez la même commande, le même raccourci ou le même bouton. L’en-tête de piste ne comporte pas de bouton Archive.

Les pistes archivées restent dans la bobine mais disparaissent de la vue principale. Appuyez sur `X` ou cliquez sur **Archive** dans la barre de transport pour ouvrir la vue Archive. Elle affiche uniquement les pistes archivées et le Master. Appuyez de nouveau sur `X` pour retrouver les autres pistes. Archivez les stems déjà exportés, les pistes de sécurité, les anciennes prises et tout ce que vous voulez conserver sans encombrer la session en cours.

Une piste archivée est entièrement retirée du mixage. Elle ne s’entend ni à la lecture ni dans les exports, les stems, les consolidations (bounces) ou les rendus de comping aplatis. Elle ne pilote aucune entrée latérale de compresseur ou de plug-in. Ses états solo et muet n’affectent jamais les autres pistes, elle n’ajoute aucune latence et ses plug-ins sont déchargés. Les pistes archivées ne comptent pas dans la limite de 256 pistes. Leurs clips n’allongent ni la bobine, ni un export, ni une nouvelle plage de marqueurs.

L’archivage conserve tout ce qui concerne la piste. Au désarchivage, vous retrouvez à l’identique le fader, les états muet et solo, le routage, les départs, les plug-ins et leurs réglages, les liaisons de sidechain et les clips. Les plug-ins se rechargent en arrière-plan. Les commandes Annuler et Rétablir vous demandent d’attendre la fin de leur chargement.

Tant qu’une piste est archivée, si vous tentez de l’enregistrer ou de l’armer, de modifier son MIDI ou d’en refaire le rendu, de consolider ses clips, d’aplatir un bus de comping archivé, de séparer ses stems, d’ouvrir ses clips dans Melodyne, de changer son mode de bus ou de comping ou d’ajouter une piste sous un bus archivé, le message « Please unarchive to ... » vous demande de la désarchiver. Vous pouvez tout de même faire du rangement dans la vue Archive en supprimant ou en désactivant des plug-ins et en déplaçant ou en modifiant les clips.

Archiver un bus n’archive pas les pistes qui l’alimentent. Ces pistes restent dans la vue principale mais deviennent silencieuses. Aucun signal n’atteint le bus archivé, rien n’est redirigé vers le Master et leurs départs sont également muets. Elles peuvent toujours piloter une entrée latérale. Une piste ainsi rendue inaudible, ou dont la sortie est réglée sur Off, n’est pas proposée comme stem et ne peut pas être consolidée. Si vous essayez, TayPE indique la piste concernée. Les pistes et bus archivés ne sont jamais proposés comme sources de sidechain, sorties ou destinations de départ. Si une liaison de départ ou de sidechain existait déjà, le sélecteur l’affiche toujours avec la mention d’archivage, par exemple « Kick (archived) ». Elle reste silencieuse jusqu’au désarchivage.

Lorsque vous aplatissez un bus de comping, les prises archivées sont exclues du rendu audio et conservées.

Un double-clic sur un clip MIDI d’une piste archivée ouvre l’éditeur MIDI en lecture seule. Ses outils de modification et la commande **Commit** sont désactivés. L’éditeur affiche « Please unarchive to edit MIDI. » jusqu’au désarchivage de la piste. Les modifications que vous n’aviez pas validées avant l’archivage sont conservées et vous pouvez toujours les abandonner.

Le désarchivage peut être refusé si la bobine compte déjà 256 pistes actives. Une piste archivée n’empêche jamais une autre piste d’utiliser une sortie matérielle ou les entrées et sorties d’un insert matériel. Si une autre piste a repris les entrées ou les sorties d’un insert matériel pendant l’archivage, TayPE désactive cet insert au désarchivage et vous en informe. Si une autre piste a repris la sortie matérielle de la piste archivée, TayPE règle la sortie de cette dernière sur **Off** au désarchivage et vous en avertit. Choisissez alors une nouvelle sortie. Dans les deux cas, l’autre piste conserve les connexions. Les fichiers audio et modèles NAM manquants sur les pistes archivées sont toujours signalés à l’ouverture de la bobine.
