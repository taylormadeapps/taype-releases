# Travailler avec les clips

Les clips sont les régions audio ou MIDI disposées sur la timeline.

## Sélectionner des clips

Cliquez sur un clip pour le sélectionner. Pour en sélectionner plusieurs :

- Faites Cmd+clic sur un clip pour l’ajouter à la sélection ou l’en retirer. TayPE applique le changement quand vous relâchez le bouton de la souris.
- Faites Shift+clic sur un clip pour sélectionner une plage. Sur chaque piste où un clip au moins est déjà sélectionné, TayPE sélectionne les clips à partir du premier clip sélectionné jusqu’au point où vous avez cliqué.
- Tracez un rectangle en partant d’un espace vide pour sélectionner tous les clips que le rectangle touche.

La sélection des clips est indépendante de celle des pistes. Un clip sélectionné peut se trouver sur une piste sélectionnée, mais les commandes de piste s’appliquent aux pistes sélectionnées.

Un clip sélectionné s’affiche au-dessus des clips qu’il chevauche. Celui que vous faites glisser s’affiche au-dessus de tous les autres. L’ordre d’affichage ne détermine pas quel clip vous sélectionnez en cliquant. Dans une zone de chevauchement, vous pouvez donc sélectionner un clip situé en dessous. Pour être sûr de sélectionner le bon clip, cliquez sur une partie qu’aucun autre clip ne recouvre. Près du bord d’un clip actif, un clic sur un clip désactivé sélectionne le clip actif. Un clip en sourdine ne vous empêche donc jamais de redimensionner la prise que vous entendez. Sur les pistes de prises d’un bus de comping, un clic dans la bande inférieure d’une prise désactivée agit bien sur cette prise. Dans un fondu enchaîné, un clic sélectionne le clip de gauche.

Échap désélectionne les clips et conserve la sélection de pistes. Appuyez à nouveau sur Échap pour désélectionner les pistes. Pour découper une plage de la timeline, maintenez Cmd et faites glisser la souris sur une ou plusieurs pistes. Quand vous relâchez la souris, TayPE scinde les clips qui franchissent les limites de la plage. Il sélectionne ensuite les clips et les fragments situés dans cette plage et désélectionne tout le reste. Sur les pistes ordinaires, si aucun clip ne franchit l’une des limites, TayPE ne découpe rien et aucun clip ne reste sélectionné. Si vous commencez le glissement avec Cmd dans un espace vide, restez sur une seule piste et ne rencontrez aucun clip dans la plage, TayPE crée et sélectionne un clip silencieux qui occupe exactement la plage délimitée après application du magnétisme. Sur une piste VSTi, ce clip silencieux repose sur des données MIDI. Sur les autres pistes, il s’agit d’un simple clip audio silencieux. Si la plage contient déjà un clip ou si vous traversez plusieurs pistes, c’est le découpage de plage qui s’applique. Lorsque le magnétisme est actif, les limites de la plage se calent en priorité sur les bords de clips et les marqueurs proches, puis sur la grille en vigueur. L’aperçu montre les limites après calage, sauf si les deux limites se calent sur le même point. Il montre alors votre geste réel.

Maintenez Cmd+Option et faites glisser le corps d’un clip pour décaler la forme d’onde à l’intérieur du clip sans déplacer celui-ci. Faites glisser vers la droite pour décaler la forme d’onde vers la droite, ou vers la gauche pour la décaler vers la gauche. Au-delà des limites de la source, TayPE complète le clip par du silence sans le déplacer ni le redimensionner.

Sur les pistes de prises d’un bus de comping, un glissement avec Cmd scinde tous les couloirs de prises du bus aux limites de la plage. Pour cette plage, les prises des couloirs que vous traversez sont retenues dans le montage et les autres prises du même bus sont mises en sourdine. Les clips enregistrés en mode Dub font exception. Les opérations automatiques de comping les laissent superposés, sans les scinder ni changer leur état de sourdine. La bande plus claire au bas d’un clip de prise permet de délimiter la même plage sans maintenir Cmd. Un clic sur la bande met en sourdine la portion de prise visée ou la retient dans le montage. La mise en sourdine laisse les autres prises en l’état. Si vous retenez une prise qui était en sourdine, les autres passent en sourdine sur cette plage. Option+clic sur le corps du clip produit le même effet. Shift+Option+clic active ou désactive simplement la prise, y compris une prise Dub que vous souhaitez couper explicitement.

Une prise de comping ordinaire présente en bas une bande pleine dont le bord supérieur est souligné. Sur une prise **Don't Comp**, la bande est sombre et hachurée en diagonale. Le clip et sa forme d’onde gardent leur aspect normal, car la prise reste superposée et audible. Vous pouvez toujours cliquer sur la bande et la faire glisser.
Sur les pistes de prises, le nom du clip s’affiche au-dessus de la bande. Le bus de comping affiche le nom de ses propres clips comme d’habitude.

Dans le couloir du bus de comping, des bandes discrètes à bouts droits montrent les formes d’onde des prises actives que vous entendrez sur les pistes rattachées au bus. Ces bandes ne sont pas des clips et ne se modifient pas à cet endroit. Modifiez les clips sur les pistes de prises elles-mêmes. Si ces pistes ne contiennent aucun clip, le couloir n’affiche aucune bande.

## Déplacer des clips

Faites glisser les clips le long de la timeline ou d’une piste à une autre si elles sont compatibles. Les clips suivent les réglages de magnétisme et de grille en vigueur, sauf si vous les neutralisez. Sur les pistes de prises d’un bus de comping, vous pouvez déplacer et redimensionner même les prises en sourdine. Vous pouvez aussi les sélectionner et les retenir dans le montage à l’aide de la bande inférieure ou avec Option+clic.

L’option **Edit > Automation Follows Clips** est activée par défaut. Sur une même piste, le déplacement des clips entraîne tous les points d’automation qu’ils contiennent. Un glissement avec Option ou la touche `D` copie ces points avec les clips. Ils remplacent l’automation déjà présente dans la plage de destination. Une seule annulation rétablit à la fois les clips et l’automation. Les déplacements entre pistes et le collage depuis le presse-papiers ne transfèrent pas l’automation. Celle du bus de comping reste calée sur la timeline. Désactivez l’option dans le menu pour déplacer et copier les clips sans leur automation.

À l’arrêt, la timeline reste en place quand vous déplacez un clip, ajustez l’un de ses bords ou réglez un fondu, même si la tête de lecture est ailleurs. Follow Playhead ne fait défiler la vue page par page que pendant la lecture.

## Créer des clips vides

Maintenez Cmd et faites glisser la souris dans un espace vide d’une seule piste pour créer un clip silencieux de la durée ainsi délimitée. Sur une piste VSTi, vous obtenez un clip MIDI vide, prêt à être ouvert dans l’éditeur MIDI. Sur les autres pistes, vous obtenez un simple clip audio silencieux. Un double-clic dans une zone vide d’une piste VSTi crée un clip MIDI d’une mesure ou, si la boucle est activée, remplit l’espace libre autour du point où vous avez cliqué. Si le bord d’un nouveau clip MIDI empiète de moins de 1 ms sur un clip voisin, TayPE ramène ce bord au contact du clip voisin, qui conserve ainsi ses limites et ses fondus.

Si les instruments d’une piste comprennent un générateur, par exemple un lecteur de motifs ou un arpégiateur, tout nouveau clip MIDI vide reste silencieux jusqu’à ce que vous en refassiez le rendu (**H**). Le nouveau rendu fait fonctionner tous les instruments de la piste sur toute la durée du clip. Le motif du générateur remplit donc le clip, même si celui-ci ne contient aucune note.

## Refaire le rendu des clips MIDI

Les instruments de la piste produisent l’audio d’un clip MIDI à partir de ses données MIDI. Si vous modifiez ensuite ces données ou les instruments, le clip conserve son ancien son jusqu’au prochain rendu.

Refaites le rendu du clip après avoir :

- choisi **Keep Unrendered** à la fermeture de l’éditeur MIDI ;
- remplacé, ajouté, supprimé, déplacé, contourné, activé ou désactivé un instrument de la piste, ou modifié son niveau Trim, son automation ou le réglage **MIDI from** ;
- chargé un autre préréglage ou modifié les réglages de l’instrument.

Sélectionnez les clips et appuyez sur **H** pour en refaire le rendu. Vous pouvez aussi sélectionner les pistes et appuyer sur **Cmd+Shift+H** pour refaire le rendu de tous leurs clips MIDI. Si aucun clip n’est sélectionné, **H** refait le rendu du clip MIDI sous le pointeur. Si au moins un des clips comporte des modifications ARA2, TayPE vous demande d’abord si vous souhaitez les remplacer (**Replace ARA2 Edits?**). Choisissez **Re-render from MIDI** pour lancer le rendu ou **Cancel** pour laisser les clips en l’état.

Pour un seul clip, vous pouvez aussi utiliser **Re-render from MIDI** dans la fenêtre Clip Properties.

## Scinder des clips

La touche `\` scinde les clips sélectionnés à la tête de lecture. Si aucun clip n’est sélectionné, `\` scinde à cet endroit tous les clips des pistes sélectionnées. Si aucune piste n’est sélectionnée non plus, la commande s’applique à toutes les pistes non archivées. Les fragments obtenus sans sélection de clips restent désélectionnés. Après toute autre commande de découpage, TayPE sélectionne les fragments situés après la première coupe de chaque clip et désélectionne tout le reste. Les commandes qui scindent toutes les pistes épargnent elles aussi les pistes archivées. Utilisez `Shift+\` pour scinder la sélection à chaque graduation principale et intermédiaire visible au niveau de zoom actuel. La même grille s’applique à toute la durée de chaque clip sélectionné, y compris hors de l’écran. Le menu Edit propose également ces commandes, ainsi que celles qui scindent aux bornes de la boucle ou sur toutes les pistes.

## Dupliquer, joindre et mettre en sourdine

Ces commandes figurent dans le menu Edit. Les raccourcis indiqués sont ceux du profil Default.

- **Duplicate Clip** (`D`) place une copie des clips sélectionnés juste après la sélection, sur les mêmes pistes, puis sélectionne les copies.
- **Join Clips** (`J`) réunit en un seul clip deux clips ou plus sélectionnés sur une piste. Si vous avez sélectionné des clips sur plusieurs pistes, la jonction se fait séparément sur chacune. Elle ne s’effectue pas sur une piste si un clip non sélectionné se trouve dans la plage couverte par la sélection.
- **Toggle Clip Disable** (suppression avant, ou `Fn+⌫` sur un Mac portable) met les clips sélectionnés en sourdine. Les clips désactivés restent visibles, mais ne sont pas lus. Si tous les clips sélectionnés sont déjà désactivés, la commande les réactive tous.

Si la jonction associe des clips MIDI et de simples clips audio, TayPE demande d’abord confirmation. En effet, si vous refaites ensuite le rendu du clip obtenu, seule la partie MIDI sera reconstruite.

## Conversion mono et stéréo

Utilisez **Edit > Conversion** pour convertir les clips sélectionnés de mono en stéréo ou inversement. **Tracks > Conversion** applique la même conversion à tous les clips des pistes sélectionnées.

La conversion crée pour le clip un nouveau fichier audio dans la bobine. Si vous avez déjà modifié la durée ou la hauteur du clip, inversé son sens de lecture ou effectué un montage avec ARA2, TayPE convertit le son que vous entendez actuellement, sans repartir de l’original. Si le clip est déjà au format mono ou stéréo demandé, rien ne change.

## Ajuster les bords

Faites glisser les bords d’un clip pour en ajuster les limites. Le fichier d’origine reste intact. Le clip en lit simplement une autre partie. Sur un clip issu du MIDI, vous pouvez aussi tirer sur le bord inférieur droit pour prolonger le clip au-delà de l’audio déjà rendu, sans étirer les notes. La durée ajoutée est silencieuse, comme lorsque vous prolongez un clip dans l’éditeur MIDI. Un clip audio ordinaire s’arrête à la fin de son fichier source. Vous pouvez toutefois rallonger un clip enregistré ou découpé pour retrouver le reste de l’audio disponible dans ce fichier. Sur les pistes de prises d’un bus de comping, saisissez le bord au-dessus de la bande de comping inférieure. Vous pouvez aussi redimensionner les prises en sourdine. Les autres prises en sourdine du même bus n’empêchent pas de redimensionner une prise active. En tirant le bord droit d’une prise active déjà scindée, vous pouvez prolonger le fragment jusqu’à la fin réelle du fichier source. Si vous prolongez un clip actif sur une autre prise du même bus, TayPE scinde cette prise à la nouvelle limite et ne met en sourdine que la partie recouverte.

À mesure que vous réduisez le zoom, un clip peut devenir très étroit. Les zones de saisie de ses bords rétrécissent alors pour que vous puissiez encore déplacer le clip en le saisissant au centre. Au niveau de zoom le plus éloigné, saisissez le clip juste à l’extérieur de son bord pour en ajuster les limites ou l’étirer.

## Étirement temporel et hauteur

Les réglages d’étirement temporel et de hauteur s’appliquent au son actuel du clip, y compris aux inversions du sens de lecture et aux autres modifications déjà intégrées au rendu. Si vous changez à nouveau ces réglages, TayPE n’applique que la différence nécessaire pour atteindre les nouvelles valeurs. Ramener l’étirement à `1.0` et la hauteur à `0` conserve l’audio rendu et la portion audible. La commande Annuler rétablit le son et les réglages précédents. Vos fichiers audio d’origine restent intacts.

## Décaler le contenu d’un clip

Maintenez Cmd+Option et faites glisser le corps du clip pour déplacer l’audio à l’intérieur du clip sans modifier sa position dans la timeline ni sa durée. Si vous saisissez une poignée de fondu, de gain, de rognage ou d’étirement, c’est cette poignée que vous déplacez. Vous ne pouvez pas décaler le contenu d’un clip pendant l’enregistrement ou lorsque ce clip est ouvert dans un éditeur ARA2.

Si vous dépassez le début ou la fin de l’audio source, la partie correspondante du clip reste vide et se lit en silence.

## Propriétés du clip

Double-cliquez sur un clip issu du MIDI pour ouvrir son éditeur MIDI. Double-cliquez sur tout autre clip ou faites Cmd+double-clic sur n’importe quel clip pour ouvrir Clip Properties. Vous y trouverez, de haut en bas, la section Identity, puis Appearance au-dessus de Behaviour à gauche et Timing/Pitch à droite, les actions MIDI, Audio ou Selection applicables, la section Media Paths et enfin **Done**. Media Paths est repliée à l’ouverture. La fenêtre s’agrandit en hauteur lorsque vous dépliez cette section. **Done** applique le nom saisi s’il est valide. Échap ou la fermeture de la fenêtre abandonne la saisie.

Sur une piste archivée ou sur une prise d’un bus de comping archivé, l’éditeur MIDI s’ouvre en consultation seule. Ses outils de modification et **Commit** sont désactivés et le message « Please unarchive to edit MIDI. » vous invite à désarchiver la piste pour modifier le MIDI. Tant que vous ne l’avez pas désarchivée, TayPE refuse également de refaire le rendu du clip ou d’exécuter **Restore OG MIDI**. Les modifications non validées avant l’archivage sont conservées et vous pouvez encore les abandonner.

Après une modification de hauteur, les commandes correspondantes restent indisponibles jusqu’à la fin du rendu. Elles indiquent ensuite la nouvelle hauteur si un seul clip est sélectionné, ou reviennent à zéro si plusieurs clips sont sélectionnés. Si vous changez le nom du clip pendant le rendu, le nom saisi reste en place pour que vous puissiez le valider avec **Done**.

**Reverse** crée une copie de l’audio du clip lue à l’envers et l’enregistre dans la bobine. Vous pouvez annuler et rétablir cette opération comme toute autre modification de clip. Si plusieurs clips sont sélectionnés, les actions proposées sont **Reverse Selection**, **Split Selected Stems** et **Join**.

Après une modification du MIDI d’un clip, **Restore OG MIDI** retrouve l’interprétation d’origine, telle que vous l’aviez initialement enregistrée, importée, assemblée ou écrite. TayPE en refait le rendu avec les instruments actuels de la piste, sans rétablir les anciens préréglages des plug-ins. Le clip conserve sa position dans la timeline, sa portion audible, sa durée, ses fondus, son étirement et sa hauteur. L’opération est réversible. TayPE demande d’abord confirmation si elle risque d’effacer des modifications ARA2.

TayPE préserve la précision temporelle du MIDI pendant l’édition et la quantification. À la validation, il enregistre les données MIDI avec une résolution suffisante pour préserver toutes les grilles binaires et de triolets intégrées jusqu’au 1/64T, même après fermeture et réouverture de la bobine. Les données MIDI déjà enregistrées à une résolution inférieure restent intactes au chargement, à la préécoute, lors d’un nouveau rendu ou à l’enregistrement de la bobine. TayPE ne les remplace qu’une fois une modification du MIDI validée.

Le panneau Behaviour propose l’option **Disabled**. Pour les clips des pistes de prises d’un bus de comping, il affiche aussi **Don't Comp**. Activez cette option pour que la prise reste superposée aux autres et intacte lorsque vous retenez une autre prise dans le montage ou que vous effectuez un montage de prises qui la chevauche. Vous pouvez toujours mettre le clip en sourdine manuellement. Si plusieurs clips sont sélectionnés, **Don't Comp** s’applique à tous, mais l’option n’apparaît que si chacun se trouve sur une piste de prises d’un bus de comping.

Le bouton vert de la fenêtre de l’éditeur MIDI permet d’activer et de quitter le plein écran. L’éditeur reste en plein écran si vous sélectionnez un autre clip MIDI. À la réouverture, il retrouve la taille et la position de sa dernière fenêtre normale, même si vous l’aviez fermé en plein écran. Les rangées de notes et la grille temporelle du piano roll occupent toute la largeur de la fenêtre, y compris au-delà de la fin d’un clip court.

En haut à gauche, à côté du clavier, se trouvent quatre boutons. **Flip** inverse l’ordre d’affichage des hauteurs. **Zoom Link**, activé par défaut, lie le zoom horizontal à celui de l’arrangeur. Désactivez-le pour donner à l’éditeur MIDI son propre zoom, que TayPE mémorise. **Follow Link**, activé par défaut, reprend le réglage Follow de l’arrangeur. Désactivez-le pour que l’éditeur MIDI reste fixe même si l’arrangeur continue de suivre la lecture. **Quantise Grid**, activé par défaut, affiche une icône discrète de grille à cases. Elle indique que l’édition des notes utilise la grille de quantification propre à l’éditeur. Cliquez sur ce bouton pour suivre la grille de l’arrangeur. L’icône devient alors une règle et prend la même couleur jaune que les boutons de liaison Zoom et Follow. Ces préférences d’affichage ne comptent pas comme des modifications du MIDI.

Appuyez sur une touche du piano pour écouter la note correspondante. La touche reste éclairée tant que vous la maintenez enfoncée. Faites un clic droit sur une touche pour sélectionner uniquement les notes de cette hauteur. Cmd+clic droit ajoute toutes les notes de cette hauteur à la sélection ou les en retire si elles sont déjà toutes sélectionnées. La sélection des notes des autres hauteurs reste inchangée. Pour ne sélectionner que les notes comprises dans un registre donné, faites un clic droit sur la première touche, puis Shift+clic droit sur la touche à l’autre extrémité du registre. Les deux hauteurs extrêmes sont incluses.

Tant que l’éditeur MIDI est ouvert, vous entendez les notes telles qu’elles figurent dans la grille. Si vous lancez la lecture ou déplacez la tête de lecture au milieu d’une note tenue, elle sonne immédiatement pour le reste de sa durée. À une limite de boucle ou de clip, TayPE ne coupe que les notes et le maintien de la pédale de sustain qui franchissent cette limite, puis déclenche les notes du tour suivant. Fermer l’éditeur MIDI arrête les notes qui sonnent encore et rétablit la lecture du rendu audio du clip.

Cliquez sur une note non sélectionnée pour ne sélectionner qu’elle. Un clic sur une note déjà sélectionnée conserve la sélection. Cmd+clic ajoute la note visée à la sélection ou l’en retire. Tracez un rectangle depuis un espace vide pour sélectionner toutes les notes qu’il touche.

Cliquez dans un espace vide de la grille de notes pour effacer la sélection et ajouter une note non sélectionnée sur la ligne de grille située sous le pointeur ou juste avant lui. Par défaut, il s’agit de la grille binaire, de triolets ou issue d’une machine choisie pour Quantise. Si Quantise Grid est désactivé, c’est la grille de l’arrangeur qui s’applique. Un double-clic dans un espace vide ajoute une seule note et ne déplace pas la tête de lecture. Un double-clic sur une note existante la supprime. Un clic droit dans un espace vide déplace la tête de lecture sans modifier la sélection de notes.

Faites glisser une note sélectionnée pour déplacer toute la sélection. Faites glisser son bord pour modifier la durée des notes sélectionnées qui le permettent, ou faites glisser la souris vers le haut ou le bas avec le bouton droit pour modifier la vélocité de la sélection. Si vous commencez sur une note non sélectionnée, seule cette note est sélectionnée et modifiée. Faites défiler avec Cmd pour zoomer sur l’axe du temps et avec Option pour zoomer sur l’axe des hauteurs.

Dans le profil Default, la touche de suppression avant coupe ou rétablit le son des notes sélectionnées. Si la sélection contient au moins une note audible, cette touche met toute la sélection en sourdine. Si toutes les notes sont déjà en sourdine, elle les rend toutes audibles. Les notes en sourdine apparaissent en grisé. Vous pouvez toujours les sélectionner et les modifier, mais elles sont exclues de la préécoute, de la lecture et du rendu. Elles restent en sourdine après validation, réouverture de l’éditeur, copie, collage ou duplication.

Retour arrière supprime les notes sélectionnées. Dans le profil Default, `\` scinde à la tête de lecture les notes sélectionnées qui la traversent ou, sans sélection, toutes les notes qui la traversent. Ce raccourci ne scinde jamais le clip de l’arrangeur derrière l’éditeur. L’aide de la grille de notes indique les touches de votre profil pour Delete, Mute et Split. Elles correspondent aux touches affectées à Delete Clip, Toggle Clip Disable et Split at Head. Elle indique aussi `L` pour Legato, qui s’applique à la sélection ou, sans sélection, à toutes les notes. Si aucune note n’est sélectionnée, les touches de suppression avant et de retour arrière n’ont aucun effet dans la grille et n’agissent jamais sur les clips de l’arrangeur.

Une première pression sur Échap désélectionne les notes et laisse l’éditeur ouvert. Appuyez de nouveau sur Échap, sans note sélectionnée, pour fermer l’éditeur. Retour valide vos modifications au lieu de déclencher l’enregistrement dans l’arrangeur. Vous pouvez quantifier et modifier les notes pendant la lecture, mais Commit arrête la lecture avant de refaire le rendu du MIDI modifié avec l’instrument. Arrêtez l’enregistrement et Print Mix avant de valider. Cancel, Échap et le bouton de fermeture de la fenêtre vous avertissent tous avant d’abandonner des modifications non validées.

Utilisez le bouton **CTRL** en bas à gauche pour afficher l’éditeur de contrôleurs MIDI. Le sélecteur de gauche propose d’abord Pitch Bend, Mod Wheel, CC11 Expression et CC64 Sustain, puis les autres numéros de CC. Les contrôleurs qui contiennent déjà des événements apparaissent en jaune. Cochez **With data** à côté du sélecteur pour masquer ceux qui n’ont aucun événement dans le clip ouvert. Si le clip ne contient aucune donnée de contrôleur, le sélecteur reste désactivé jusqu’à ce que vous décochiez **With data**. Ce filtre ne change que l’affichage de l’éditeur et n’est pas enregistré avec la bobine.

Cliquez sur un point de contrôleur pour le sélectionner ou dans un espace vide du couloir pour en ajouter un. Faites glisser la souris depuis un espace vide du couloir pour sélectionner les points d’un intervalle de temps, puis faites glisser l’un des points sélectionnés pour les déplacer tous. Cmd+A sélectionne tous les points du contrôleur actuel. Les touches de suppression avant ou de retour arrière (ou celles de votre profil pour Delete Clip et Toggle Clip Disable) suppriment les points sélectionnés. Échap les désélectionne. Double-cliquez sur un point pour le supprimer.

Maintenez Cmd et faites glisser la souris pour dessiner les valeurs du contrôleur à main levée. Si Snap est activé dans l’arrangeur, les points se calent sur la grille d’édition. Sinon, ils suivent le pointeur et s’ajustent à la forme que vous dessinez. À la lecture, lors d’un nouveau rendu et en sortie MIDI, les valeurs des contrôleurs continus et du pitch bend évoluent progressivement entre les points. Les contrôleurs à paliers comme le sustain conservent leurs paliers. Les points eux-mêmes apparaissent au survol ou à la sélection. Le pointeur prend la forme d’un crayon quand vous maintenez Cmd au-dessus du couloir et la conserve pendant le tracé.

Dans la grille de notes, maintenez Cmd et faites glisser la souris pour dessiner une note sur chaque ligne de la grille d’édition, à la hauteur indiquée par le pointeur. Ajoutez Shift pour maintenir tout le tracé à la hauteur de départ. Si Quantise Grid est activé, chaque note dessinée va d’une ligne de la grille de quantification à la suivante, quelle que soit la durée de note mémorisée. Sinon, les notes commencent sur les lignes de la grille de l’arrangeur et prennent la durée mémorisée. Si vous partez d’une note existante, le tracé commence sur la première ligne de grille qui coïncide avec la fin de cette note ou qui la suit, puis continue ligne par ligne même si vous changez de hauteur. Si vous avez choisi un groove issu d’une machine, le tracé en suit les lignes. Toute nouvelle note dessinée supprime intégralement les notes qu’elle chevauche à la même hauteur et sur le même canal MIDI. Les autres hauteurs et canaux restent intacts. Ici aussi, le pointeur prend la forme d’un crayon.

Maintenez Option et faites glisser une note pour copier les notes sélectionnées et déplacer leurs copies. Option+clic sans glissement ne change aucune note. Maintenez Cmd+Option et cliquez ou faites glisser la souris pour effacer toutes les notes que vous touchez, que vous partiez d’une note ou d’un espace vide. Ajoutez Shift pour effacer seulement les notes de la rangée de départ.

Cmd+C, Cmd+X et Cmd+V permettent de copier, couper et coller les notes sélectionnées. Le collage place la première note à la tête de lecture. Les autres conservent leur position par rapport à elle. La touche affectée à Duplicate Clip dans votre profil (`D` dans le profil Default) duplique les notes sélectionnées. À partir de la fin de la sélection, les copies se placent sur la première ligne de la grille d’édition où tout le groupe tient sans recouvrir une note de même hauteur sur le même canal. Elles conservent leur placement rythmique et leurs propriétés et deviennent la nouvelle sélection.

Au départ, les nouvelles notes ont une vélocité de 90 et une durée égale à la valeur de quantification actuelle. Sélectionnez une seule note pour attribuer sa durée et sa vélocité aux prochaines notes que vous ajouterez. Modifier sa durée ou sa vélocité actualise aussi ces valeurs. Sélectionner une note ne change pas la valeur de Quantise. Choisir une valeur de quantification règle la durée des nouvelles notes sans changer leur vélocité ni modifier les notes sélectionnées. Choisir à nouveau la valeur actuelle réinitialise la durée de la même manière.

Lorsque Snap est activé, la grille choisie avec Quantise Grid s’applique à l’ajout, au déplacement, au redimensionnement, au décalage par pas et à la duplication des notes, ainsi qu’au déplacement de la tête de lecture dans l’éditeur. Désactiver Quantise Grid ne change pas la grille utilisée par la commande Quantise.

Le bouton de durée de note, juste avant le menu de quantification, représente une note lorsqu’il est désactivé et une grosse caisse lorsqu’il est activé. Activez-le pour que les nouvelles notes remplissent la cellule de quantification située sous le pointeur au lieu de prendre la durée mémorisée. Il est désactivé au démarrage et conserve ensuite son réglage jusqu’à ce que vous quittiez TayPE, même si vous fermez puis rouvrez l’éditeur MIDI. Si ce bouton et Snap sont tous deux activés, une nouvelle note s’étend de la ligne de quantification qui précède le pointeur à celle qui le suit, même lorsque les cellules d’un groove issu d’une machine sont irrégulières. Si Snap est désactivé, la note commence exactement à l’endroit du clic et prend la valeur de note binaire sélectionnée.
Choisir une valeur de quantification actualise toujours la durée mémorisée, quel que soit l’état du bouton. Si Quantise Grid est désactivé, le bouton est indisponible et n’a aucun effet. Il retrouve son réglage lorsque vous réactivez Quantise Grid.

Avec le magnétisme relatif, le bord d’une note que vous déplacez ou redimensionnez conserve son décalage initial par rapport à la grille. Avec le magnétisme absolu, il se cale sur la grille. Faites glisser le bord gauche ou droit d’une note pour la raccourcir, jusqu’à une durée minimale de 1 ms. Si vous tirez sur le bord gauche, la fin reste en place. Si vous tirez sur le bord droit, le début reste en place. Ce minimum de 1 ms s’applique quels que soient la valeur de quantification, la durée mémorisée et le réglage de Snap.

La barre du bas propose le bouton de durée de note, la division, les réglages Strength (intensité) et Capture (zone de capture), puis la commande Quantise. La zone de capture se mesure jusqu’à mi-distance entre deux lignes temporelles adjacentes. À 100 %, elle atteint donc toutes les notes, même dans un groove de machine irrégulier. Le menu des divisions propose aussi des triolets réguliers et des grooves capturés sur des machines. Les divisions disposant de grooves ouvrent un sous-menu qui propose Straight et les motifs identifiés par machine. La liste en 1/16 est plus longue et comporte donc un sous-menu supplémentaire par machine. Le groove sélectionné se répète par cycles de quatre mesures à partir du point zéro du Cut.

Lorsque l’éditeur MIDI est actif, Q applique les réglages actuels de Quantise. Ctrl+Q passe à la division suivante et Ctrl+Shift+Q à la précédente. La liste défile en boucle dans les deux sens et mémorise pour chaque division la dernière option utilisée, Straight ou un groove. Option+Q passe à l’option suivante de la division actuelle et Option+Shift+Q à la précédente, en parcourant aussi tous les grooves de machines. Ces raccourcis parcourent la liste en boucle sans changer de division. Sur macOS, Cmd+Q lance directement la procédure normale de fermeture sécurisée de TayPE.

Si Quantise Grid est activé, les lignes temporelles de Quantise traversent les rangées de notes. Sinon, les rangées affichent la grille actuelle de l’arrangeur, automatique ou fixe, à partir du point zéro du Cut. La règle indique toujours la division de l’arrangeur.

Si deux notes de même hauteur se chevauchent après quantification, leurs débuts restent sur leurs lignes de grille respectives et TayPE raccourcit la première pour qu’elle s’achève au début de la seconde. Si plusieurs notes tombent sur la même ligne, TayPE conserve la plus longue ou, à durée égale, celle dont la vélocité est la plus élevée. Déplacer un clip ou en ajuster les bords ne relance pas la quantification. Appuyez à nouveau sur Quantise pour recaler les notes sur le groove à la nouvelle position du clip.

À chaque démarrage, TayPE actualise ses motifs d’usine dans le dossier **Grooves** de votre dossier utilisateur TayPE. Vous pouvez y ajouter vos propres fichiers de groove de quatre mesures au même format que les motifs d’usine. TayPE les chargera au prochain démarrage sans les modifier.

Chaque nouvelle note joue brièvement sur l’instrument de l’éditeur. Si Snap est activé, elle commence sur la grille d’édition, quels que soient le zoom et la durée de note mémorisée. Sinon, elle commence exactement sous le pointeur.

Quand les notes déplacées chevauchent des notes non sélectionnées de même hauteur sur le même canal MIDI, elles ont priorité. Les notes entièrement recouvertes sont supprimées, celles qui ne sont recouvertes qu’à une extrémité sont raccourcies et une note plus longue qui dépasse des deux côtés est scindée de part et d’autre de la note déposée.
L’éditeur MIDI ne laisse jamais deux notes de même hauteur se chevaucher sur le même canal MIDI. Lors d’une quantification ou d’un autre déplacement, la première note est raccourcie pour finir au début de la seconde. Si deux notes devaient commencer exactement au même instant, celle qui commençait le plus tard avant la modification est conservée. Les accords et les notes sur d’autres canaux MIDI ne sont pas affectés.

Lorsque Follow Link est activé, la grille de notes défile page par page pendant la lecture comme l’arrangeur, même si la lecture commence avant le clip ouvert. Home et End amènent la tête de lecture au début ou à la fin du clip ouvert et font défiler la grille pour l’afficher. Les touches `,` et `.` permettent de passer d’un marqueur ou d’une borne de boucle à l’autre et marquent aussi un arrêt au début et à la fin du clip.

La règle de l’éditeur affiche les marqueurs et les bornes de boucle de l’arrangeur aux mêmes positions dans la timeline. Leurs lignes verticales restent à l’intérieur de la règle. Vous pouvez faire défiler la vue jusqu’aux bornes de boucle même si elles se trouvent hors du clip. Leurs onglets se placent à côté de START ou END si leurs positions coïncident. Cliquez sur l’onglet d’un marqueur ou d’une borne de boucle pour y placer la tête de lecture. À l’arrêt, faites glisser l’onglet **START** ou **END** dans la règle de l’éditeur pour modifier le début ou la fin du clip. Le changement prend effet lorsque vous validez la modification.

Lorsque l’éditeur MIDI est actif, Shift+Plus et Shift+Minus modifient le zoom vertical de la grille de notes autour du centre du registre visible. Sans sélection de notes, les flèches gauche et droite déplacent la tête de lecture d’une graduation visible sur la règle de l’arrangeur. Si des notes sont sélectionnées, elles les décalent d’un pas de la grille d’édition. Les flèches haut et bas transposent les notes sélectionnées d’un demi-ton. Cmd+flèche haut et Cmd+flèche bas les transposent d’une octave.

Un clip transposé indique le décalage de hauteur à côté d’un dièse. Les demi-tons et les cents sont additionnés et le résultat est arrondi au demi-ton le plus proche. Une fois les clips sélectionnés, utilisez Option+flèche haut/bas pour les transposer d’un demi-ton ou Option+Shift+flèche haut/bas pour les transposer d’une octave. Si plusieurs clips sont sélectionnés, la transposition part de la hauteur actuelle de chacun, dans la limite de deux octaves, et conserve son réglage en cents. Une seule annulation rétablit la hauteur de tous les clips.

### Chemins des médias

Clip Properties indique les fichiers associés au clip. Dans la mesure du possible, les chemins des fichiers stockés dans la bobine sont affichés par rapport au dossier de la bobine.

- **Clip Audio Actual** désigne le fichier que vous entendez actuellement.
- **Reel Store Audio** désigne l’audio du clip stocké dans la bobine avant les modifications ultérieures d’étirement, de hauteur, de sens de lecture ou les retouches ARA2.
- **Clip MIDI Actual** désigne les données MIDI actuelles du clip, que vous pouvez modifier.
- **Reel Store MIDI** désigne les données MIDI d’origine rétablies par **Restore OG MIDI**. Modifier le MIDI du clip ne change pas ces données d’origine.
- **Import Source** désigne le fichier importé lorsque TayPE le connaît. Il ne sert pas à la restauration.

Les chemins du fichier actuel et du fichier stocké restent affichés même s’ils sont identiques. La mention `n/a` signifie qu’il n’y a pas de fichier à afficher.

## Gain, fondus et fondus enchaînés

### Gain

Le gain du clip règle son niveau de −144 dB à +12 dB avant la tranche de console. Le cinquième inférieur de la course de la ligne de gain couvre la plage de −36 dB à −144 dB. Lorsque la poignée de gain et le titre du clip se chevauchent, la poignée passe au premier plan.

### Fondus

Lorsque des clips sont sélectionnés, **Fade** (`F`) active ou désactive les fondus à leurs extrémités avec la durée par défaut. Initialement réglée sur 2 ms, cette durée se modifie dans **Preferences > General**.

Si aucun clip n’est sélectionné, placez le pointeur sur la première moitié d’un clip et appuyez sur le raccourci de Fade pour créer un fondu d’entrée depuis le début du clip jusqu’à la position exacte du pointeur. Placez-le sur la seconde moitié pour créer un fondu de sortie du pointeur à la fin du clip. L’autre extrémité reste inchangée.

Un bord qui fait partie d’un fondu enchaîné est protégé. **Fade** ne le modifie pas.

### Fondus enchaînés

Lorsque des clips compatibles se chevauchent, un fondu enchaîné peut se former à la jonction de leurs bords.

Si vous déposez un clip entièrement à l’intérieur d’un autre, TayPE raccourcit ou scinde le clip existant sans créer de fondu enchaîné, même si l’un de leurs bords coïncide. Si le clip déposé en recouvre entièrement un autre, il le remplace.

### Calage sur les clips voisins

Maintenez **Shift** pendant le déplacement d’un clip ou l’ajustement de son bord, ou **Option+Shift** pendant une copie par glissement, pour le caler sur les bords des clips voisins. Les deux clips se rejoignent alors sans blanc ni chevauchement. Lors d’un rognage ou d’un étirement, le bord gauche se cale sur la fin du clip précédent et le bord droit sur le début du clip suivant.

Continuez à faire glisser au-delà de ce point pour franchir le bord du clip voisin sans créer de fondu enchaîné automatique. Sur les pistes ordinaires, le clip que vous placez raccourcit, scinde ou remplace alors ce qu’il recouvre.

### Prises Comp et Dub

Les pistes de prises d’un bus de comping ne créent pas de fondu enchaîné automatique. Les bords découpés conservent leurs fondus de durée par défaut et les règles suivantes s’appliquent aux autres prises du même bus, avec ou sans **Shift**.

Si une prise de comping active empiète sur une autre prise du même bus à la suite d’un déplacement, d’une copie, d’un dépôt, d’un import ou d’un ajustement de bord, TayPE scinde cette autre prise à la limite du clip modifié et ne met en sourdine que le segment nouvellement recouvert. Les parties déjà en sourdine le restent et ne bloquent pas la modification.

Les prises Dub échappent à cette mise en sourdine automatique. Elles restent en l’état tant que vous ne les mettez pas vous-même en sourdine ou que vous ne les modifiez pas.

## Presse-papiers

Vous pouvez copier et coller des clips en groupe. Un collage ordinaire remet chaque clip sur sa piste d’origine en conservant les écarts temporels entre les clips. Les pistes sélectionnées avant la copie ne changent pas la destination du collage.

Pour coller sur un autre ensemble de pistes compatibles, copiez les clips puis cliquez sur l’en-tête de la piste de destination avant de coller. Les clips de la piste copiée la plus haute y sont placés. Pour les suivantes, TayPE conserve les mêmes espacements entre les pistes copiées. Si le nombre de pistes de destination est insuffisant, TayPE vous avertit et laisse la bobine intacte.

## ARA2

Choisissez un éditeur dans le menu principal **ARA2**, puis ouvrez-le à partir d’un clip. Le menu reprend les dossiers par éditeur de logiciels et par catégorie du Plugin Manager. Les outils compagnons de Waves et de Steinberg disposent donc de leurs propres dossiers. Par défaut, TayPE utilise Melodyne tant que vous n’avez pas choisi un autre plug-in ARA2 disponible. Vous travaillez dans ARA2 clip par clip. Les outils exclusivement ARA comme SpectraLayers et WaveLab ne figurent jamais parmi les inserts. Les effets à double mode comme Melodyne peuvent toujours être chargés comme des inserts ordinaires en mode non ARA et vous pouvez leur attribuer une catégorie dans le Plugin Manager.

Sur un seul clip sélectionné, maintenez Option et double-cliquez. Vous pouvez aussi utiliser l’icône ARA2 d’un clip déjà préparé ou passer par Clip Properties. Dans cette fenêtre, les boutons **Transfer to** et **Edit in** indiquent le nom du plug-in sélectionné. Jusqu’à la fermeture de l’éditeur, le clip en cours de modification est protégé contre les opérations de montage destructives. La fenêtre du plug-in s’ouvre dès que le clip est prêt. Vous pouvez ainsi suivre l’analyse du plug-in et la relancer dans cette fenêtre. L’éditeur utilise une fenêtre macOS standard. Les touches que le plug-in n’utilise pas sont transmises à TayPE. Les raccourcis de transport et de session restent donc accessibles sans avoir à recliquer dans la fenêtre principale.

Chaque plug-in ARA2 mémorise ses derniers réglages. Ils s’appliquent à tous les clips et à toutes les bobines et sont conservés même après avoir quitté TayPE. Lorsque vous validez vos modifications, elles sont intégrées à l’audio du clip. Sélectionner un plug-in dans le menu ARA2 le charge pour qu’il soit prêt à l’emploi. Chaque clip s’ouvre dans une nouvelle session ARA2. Si vous changez de clip, TayPE termine le rendu en cours, ferme l’éditeur et en ouvre un autre sur le clip choisi. Si le rendu échoue, vous retrouvez le même éditeur avec votre travail non validé intact. Les commandes de transport du plug-in permettent de lancer ou de suspendre la lecture, de vous déplacer et de définir une boucle dans TayPE, à la position du clip dans la timeline principale. Tant que la fenêtre est ouverte, le transport principal de TayPE restitue vos modifications en direct. Chaque nouvelle passe ARA2 part de l’audio actuel du clip. Vous pouvez donc valider votre travail dans un plug-in, puis traiter le résultat dans un autre. **Restore OG Audio** supprime les modifications ARA2 en conservant les réglages d’étirement ou de hauteur du clip.
