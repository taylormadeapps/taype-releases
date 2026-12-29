# Navigation

## Défilement

Pour vous déplacer dans la bobine, utilisez la molette, le pavé tactile, les barres de défilement ou les touches fléchées lorsque la vue est active. La piste sélectionnée sert de point de repère pour le zoom vertical et reste visible.

## Zoom

Utilisez `=` et `-` pour le zoom horizontal, **Option+-** pour le réinitialiser, **Cmd+molette** pour zoomer à la souris et **Option+molette** pour le zoom vertical. Maintenez **Cmd+Option** pendant le défilement pour zoomer sur les deux axes à la fois. Par défaut, le zoom horizontal est centré sur la tête de lecture et le zoom vertical sur la piste sélectionnée. Activez **Preferences > General > Zoom at mouse position** pour centrer le zoom sur le pointeur avec Cmd+molette, Option+molette, Cmd+Option+molette ou un pincement sur le pavé tactile. Ce réglage n’affecte ni le zoom au clavier ni le zoom par glissement avec le bouton droit.

Dans l’éditeur MIDI, ce même réglage s’applique au zoom horizontal par Cmd+molette ou pincement dans la grille de notes (piano roll), sur le clavier latéral, dans l’en-tête de la timeline et dans le couloir de contrôle. Dans la grille, l’en-tête et le couloir de contrôle, le zoom reste centré sur l’instant situé sous le pointeur, même après un défilement horizontal. Le clavier latéral n’ayant pas de position temporelle propre, le zoom y prend comme point de départ le bord gauche de la partie visible de la grille. Dans l’éditeur, le zoom sur la hauteur des notes avec Option+molette suit toujours le pointeur. Ce réglage reste sans effet sur le zoom par glissement avec le bouton droit ou au clavier.

Par défaut, Zoom Link est activé. L’éditeur MIDI et l’arrangeur partagent donc la même échelle horizontale. Désactivez cette option pour donner à l’éditeur sa propre échelle, que TayPE mémorise. Vous pouvez alors zoomer dans l’une des vues sans modifier l’autre. Si vous réactivez Zoom Link, l’éditeur reprend l’échelle de l’arrangeur et conserve en mémoire son échelle MIDI. Tant que l’éditeur est ouvert, les raccourcis qui permettent de faire un zoom horizontal avant ou arrière, de réinitialiser le zoom ou de le pousser au maximum agissent sur l’éditeur. Lorsque Zoom Link est désactivé, ces raccourcis ne modifient pas l’arrangeur. **Cmd+Option+molette** ajuste simultanément l’échelle temporelle et la hauteur des rangées de notes dans la grille, sur le clavier latéral, dans l’en-tête fixe de la timeline et dans le couloir de contrôle.

## E-Zoom

E-Zoom permet d’agrandir rapidement la zone de travail d’une piste sans changer l’échelle de toute l’application. Sélectionnez un clip et appuyez sur `E` : le clip occupe toute la largeur de l’arrangeur et sa piste toute la hauteur. Appuyez à nouveau sur `E` pour retrouver la vue précédente. Dans l’arrangeur, `E` reste sans effet si aucun clip n’est sélectionné. E-Zoom est pratique pour le montage des clips et le comping.

Lorsque l’éditeur MIDI est ouvert, `E` ajuste le zoom pour afficher le clip MIDI entier sur toute la largeur de la grille de notes. Appuyez à nouveau sur `E` pour retrouver le zoom horizontal et la position de défilement précédents. Si Zoom Link est activé, le zoom s’applique à l’échelle commune avec l’arrangeur. Sinon, seul l’éditeur MIDI change de vue et E-Zoom préserve le réglage de zoom que TayPE a mémorisé pour cet éditeur.

## Déplacer la tête de lecture

Cliquez dans la règle pour déplacer la tête de lecture. Un clic droit dans la timeline l’amène à l’endroit du clic, même sur un clip. Un clic avec Option sur un clip laisse la tête de lecture en place et désactive ou réactive le clip.
En mode de magnétisme absolu, la tête de lecture se cale sur la ligne de grille visible la plus proche. Un clic sur une ligne visible sélectionne cette ligne, même si le bord d’un clip est tout près. Entre deux lignes, un bord de clip ou un marqueur voisin n’a la priorité que s’il est plus proche que la ligne de grille. Si vous faites un zoom arrière et que la grille fixe affiche moins de lignes, seules les lignes visibles servent de repères à la tête de lecture. Les subdivisions masquées sont ignorées. Le magnétisme reste actif quand vous faites glisser des clips ou des notes. Pendant la lecture, des pressions successives sur les flèches gauche ou droite déplacent la tête de lecture par pas à partir d’un point fixe de la règle. Vous pouvez ainsi prévoir où elle se posera.

Avec Loop activé, si vous lancez la lecture sur la borne droite de la boucle ou au-delà, elle démarre à la borne gauche. Si vous la lancez dans la boucle, elle démarre à la position actuelle de la tête de lecture.

## Arrêter le MIDI proprement

L’arrêt et la pause relâchent les notes de préécoute de l’éditeur MIDI et annulent celles qui attendent encore d’être envoyées à External MIDI Out. Aucune commande All Notes Off n’est envoyée aux instruments hébergés, y compris au démarrage de la lecture. Les instruments synchronisés avec l’hôte conservent ainsi leur premier temps. Si une note reste bloquée pendant l’écoute en direct alors que le transport est déjà à l’arrêt, utilisez **Tools > Kill MIDI**.

## Marqueurs

Utilisez `/` pour ajouter ou retirer un marqueur à la position de la tête de lecture. Les touches `,` et `.` vous amènent au marqueur ou à la borne de boucle qui précède ou qui suit, même lorsque la lecture en boucle est désactivée. Les touches numériques permettent de rejoindre les marqueurs par numéro. Lorsque l’éditeur MIDI est actif, `,` et `.` s’arrêtent aussi au début et à la fin du clip ouvert. La règle de l’éditeur affiche les mêmes marqueurs et bornes de boucle que l’arrangeur aux mêmes instants. Leurs lignes verticales s’arrêtent au bas de la règle. Si les bornes de boucle coïncident avec START ou END, leurs onglets se placent à côté de ces repères. Cliquez sur l’onglet d’un marqueur ou d’une borne de boucle pour y amener la tête de lecture.

Cliquez sur l’onglet d’un marqueur en haut de la règle pour y placer la tête de lecture. Pour déplacer le marqueur, faites glisser cet onglet ou le petit trait qui le jouxte dans la même bande supérieure de la règle. La ligne colorée qui traverse les pistes sert uniquement de repère visuel. Faire glisser un marqueur ne déplace que ce marqueur, sans toucher à la tête de lecture ni perturber le transport en marche. Dans un espace vide de la règle, un clic ou un glissement déplace toujours immédiatement la tête de lecture.

Pour modifier un marqueur, faites un clic droit sur son onglet et choisissez **Rename Marker** pour le renommer, **Delete Marker** pour le supprimer ou **Marker Colour** pour changer sa couleur.

Un clic droit dans un espace vide de la moitié supérieure de la règle donne accès à trois autres commandes :

* **Add Marker at Playhead** ajoute un marqueur à la position de la tête de lecture.
* **Set 0 at Playhead** définit la position de la tête de lecture comme point zéro du Cut sélectionné.
* **Reset 0 to Start** replace le point zéro au début de la timeline.

Arrêtez la lecture ou l’enregistrement avant d’utiliser les deux commandes de réglage du zéro.

Dans n’importe quel Cut, appuyez sur **Shift+/** pour créer une plage **No Cut** à la position de la tête de lecture ou convertir le marqueur ponctuel qui s’y trouve déjà. Le raccourci suit les mêmes règles que le menu des marqueurs. La plage s’achève au marqueur suivant ou, à défaut, huit mesures plus loin selon la grille temporelle du Cut sélectionné. Elle ne peut pas en chevaucher une autre. Vous pouvez également faire un clic droit sur un marqueur et ouvrir **Range**. Choisissez **No Cut** pour une plage sans Cut affecté ou **Disable** pour revenir à un marqueur ordinaire.

Dans Main, choisissez **Cut: _nom_** dans ce même menu pour lire un autre Cut à partir de son propre point zéro pendant la plage du marqueur. Ces choix sont désactivés dans les autres Cuts. Un Cut affecté à une plage ne peut donc pas contenir de plages qui déclenchent à leur tour d’autres Cuts. La grille de mesures et le métronome de la plage adoptent le tempo et la signature rythmique du Cut affecté. La plage commence sur un premier temps de mesure de ce Cut et Main entame une nouvelle mesure à l’instant précis où la plage s’achève. Quand vous affectez un Cut, le marqueur prend son nom, suivi si nécessaire d’un numéro pour que chaque marqueur ait un nom distinct.

Faites glisser le bord droit de la plage pour la redimensionner. Vous pouvez y placer des marqueurs ponctuels sans la modifier. Si vous attribuez à l’un de ces marqueurs sa propre plage, la plage précédente s’arrête à cet endroit. **Populate from Cut** copie le contenu du Cut affecté dans la plage et remet le marqueur sur No Cut. Pour un marqueur de plage, **Delete Time** et **Insert Time** prennent comme limite la fin de sa plage. Pour un marqueur ordinaire, ces commandes prennent comme limite le marqueur suivant.

Utilisez **File > Export > Print Marker Ranges** pour exporter dans l’ordre toutes les plages explicitement définies comme Cut ou No Cut dans le Cut sélectionné. Les marqueurs ordinaires compris dans une plage ne la divisent pas et ne déclenchent jamais d’export. Pour les marqueurs de plage sans nom, TayPE génère un libellé qui figure dans le nom du fichier de sortie. Si une plage ne peut pas être exportée, par exemple parce que la création de son fichier ou de son dossier échoue ou que la lecture est refusée, TayPE indique dans le rapport d’export enregistré la plage concernée et la raison, puis passe à la suivante. Si vous appuyez sur Stop pendant un export Print Marker Ranges en mode Live, TayPE conserve la partie déjà enregistrée de la plage interrompue et termine l’export avec le statut **Cancelled**.

Un export en temps réel n’attend pas que le support de stockage rattrape son retard. Si le support ne suit pas la cadence, TayPE conserve l’export et signale dans le rapport que des passages audio risquent de manquer. Dans ce cas, recommencez en réglant **Render Mode** sur **Offline** dans la fenêtre d’export. Un export hors ligne laisse au support de stockage le temps de rattraper son retard.

## Magnétisme et transitoires

La touche `S` active ou désactive le magnétisme de la timeline. Utilisez **Option+S** pour passer du magnétisme absolu au magnétisme relatif et inversement. **Shift+.** resserre le pas de la grille fixe, **Shift+,** l’élargit et **Shift+R** active ou désactive la grille automatique.

Les lignes de la grille apparaissent entre les clips lorsque la règle affiche les mesures et les temps. Appuyez sur `R` pour changer le mode d’affichage de la règle.

Utilisez **Tab** pour rejoindre le transitoire suivant dans les clips sélectionnés. Si aucun clip n’est sélectionné, Tab parcourt les pistes sélectionnées. Si aucune piste n’est sélectionnée, la recherche porte sur toutes les pistes non archivées. Comme dans Pro Tools, le début et la fin des clips servent aussi de points d’arrêt. Après le dernier transitoire d’un clip, Tab vous amène donc à la fin de ce clip. **Option+Tab** vous ramène au transitoire ou au bord de clip précédent. Le son entretenu d’une nappe, d’un orgue ou d’un synthé ne compte pas comme transitoire. En revanche, une nouvelle frappe ou l’attaque d’une nouvelle note en constitue un.
