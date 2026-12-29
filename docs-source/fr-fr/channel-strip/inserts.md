# Emplacements d’insert

Les emplacements d’insert accueillent des effets VST3, des instruments, des inserts matériels, MIDI Out et les processeurs intégrés de TayPE.

## Sélecteur de plug-ins

Le sélecteur d’inserts vous donne accès aux plug-ins VST3 détectés lors de l’analyse, aux plug-ins fournis avec TayPE, à l’insert matériel et à MIDI Out. Il possède son propre bouton de fermeture et des commandes pour vider l’emplacement.

Le sélecteur comporte un champ de recherche et trois boutons de type : `Stock`, `Effects` et `Instruments`. Tant que le champ Search reste vide, vous pouvez parcourir l’arborescence des dossiers de plug-ins. Une barre avec le bouton Back et le chemin d’accès actuel reste visible. Dès que vous saisissez du texte dans Search, le bouton de type actif se désélectionne et la recherche s’étend à tous les types autorisés à cet emplacement. Cliquez sur un bouton de type pour affiner les résultats. Modifiez le texte et la recherche porte à nouveau sur tous les types. TayPE mémorise le dernier bouton de type choisi jusqu’à ce que vous quittiez l’application.

Dans les résultats de recherche, Shift+clic sélectionne une série de lignes visibles. Cmd+clic ajoute ou retire des lignes d’effets audio ou d’inserts matériels une par une. Une zone au bas de la fenêtre indique alors ce qui est sélectionné et ce que vous pouvez ajouter. Cliquez sur **Add** pour charger les éléments sélectionnés dans l’ordre des résultats, à partir de l’emplacement où vous avez ouvert le sélecteur. Ils remplacent les inserts qui s’y trouvent déjà. TayPE s’arrête quand le rack est plein. Les instruments et MIDI Out s’ajoutent un par un. Seuls les effets audio et les inserts matériels peuvent s’ajouter en groupe, après le dernier instrument.

Faites un clic droit sur n’importe quel emplacement pour ouvrir son menu. Si l’emplacement est occupé, le menu propose des commandes propres à cet insert. Tous les emplacements proposent **Delete All**, qui supprime tous les plug-ins du bloc d’inserts. Si le bloc est vide, **Delete All** est visible mais grisé.

Le rack affiche quatre lignes au départ. Cliquez sur **MORE** en dessous pour afficher les huit lignes ou sur **LESS** pour revenir à quatre. Ce choix vaut pour toutes les tranches et TayPE le mémorise. **MORE** devient jaune lorsqu’une ligne masquée contient un plug-in.

Cliquez sur un insert pour ouvrir la fenêtre de son plug-in. Pour un plug-in désactivé, la possibilité d’ouvrir cette fenêtre dépend de l’option **Keep disabled plug-ins hot** du moniteur de performances. Si elle est activée, le plug-in désactivé reste chargé et vous pouvez toujours ouvrir sa fenêtre. Sinon, la désactivation ferme la fenêtre et un clic sur la ligne reste sans effet jusqu’à la réactivation du plug-in.
Les plug-ins des pistes archivées sont toujours déchargés.
Ouvrir l’éditeur ne réactive pas le traitement.
Si la fenêtre est ouverte derrière celle d’un autre plug-in, un clic la ramène au premier plan. Si elle est déjà devant les autres fenêtres de plug-ins, un clic la ferme.
Cmd+Option+clic supprime cet insert. Cmd+clic active ou désactive son bypass, tandis qu’Option+clic désactive ou réactive le plug-in.

Si vous maintenez Cmd en faisant glisser un insert vers un autre emplacement, ou si vous dupliquez une piste qui contient des plug-ins, vous obtenez des instances distinctes, avec les mêmes réglages au départ. Toute modification ultérieure de l’une reste sans effet sur l’autre.

Faites glisser un insert pour le déplacer. Dans la table de mixage, vous pouvez aussi le faire glisser vers une autre piste. Le résultat dépend de l’endroit où vous le déposez.

- **Sur une ligne**, votre plug-in remplace celui qui s’y trouvait. La ligne s’éclaire en blanc avant que vous ne relâchiez le bouton de la souris.
- **Entre deux lignes**, votre plug-in s’insère à cet endroit et les suivants descendent d’une ligne. Les deux lignes s’éclairent en jaune. Tout plug-in repoussé au-delà de la huitième ligne sort du rack.

Si la ligne visée est masquée, cliquez sur **MORE** ou faites défiler la tranche jusqu’à cette ligne avant de commencer à faire glisser l’insert.

La lecture continue quand vous supprimez un insert de la tranche, mais vous pouvez entendre une brève coupure. La fenêtre de l’insert se ferme et ne se rouvre pas quand vous réaffichez les autres fenêtres de plug-ins. Vous pouvez alors charger un autre insert. Quand vous changez de bobine, TayPE attend la fermeture complète des plug-ins de la bobine précédente. En cas d’échec du changement de bobine, TayPE interrompt la restauration et affiche un avertissement. La nouvelle bobine reste visible, mais TayPE ne la signale pas comme ouverte. Consultez **Tools → Session Log** pour en savoir plus.

Appuyez sur **Option+P** pour masquer toutes les fenêtres de plug-ins ouvertes, puis de nouveau sur ce raccourci pour les réafficher dans le même ordre, du premier plan à l’arrière-plan. Le raccourci fonctionne même si une boîte de dialogue de TayPE, un sélecteur de plug-ins, un champ de texte ou l’éditeur d’un plug-in hébergé reçoit les commandes du clavier. Les plug-ins ne sont ni fermés ni rechargés.
Si vous cliquez sur un insert quand les fenêtres sont masquées, elles réapparaissent toutes, avec le plug-in correspondant au premier plan.

Lorsque TayPE est actif, toute fenêtre de plug-in que vous ouvrez ou réaffichez passe devant la fenêtre principale et toutes les autres fenêtres de plug-ins ouvertes. Quand vous passez d’une application à l’autre, TayPE garde au premier plan la dernière fenêtre ouverte ou utilisée. Si l’environnement isolé des plug-ins (sandbox) a planté ou a été entièrement redémarré, ses anciennes fenêtres ont disparu. Cliquez une fois sur un insert pour rouvrir son éditeur.

Les boîtes de dialogue, les sélecteurs et les fenêtres similaires de TayPE restent devant les fenêtres de plug-ins pendant que vous les utilisez. Print Mix, Print Loop et Print Marker Ranges masquent toutes les fenêtres de plug-ins visibles avant d’ouvrir leur fenêtre d’export. Fermer cette dernière les réaffiche dans le même ordre, sans recharger les plug-ins ni leur donner la main au clavier. Les fenêtres déjà masquées avec Option+P le restent.

La commande **One** de la barre d’outils des plug-ins limite l’affichage à une seule fenêtre de plug-in à la fois. Chaque nouvel éditeur remplace le précédent, si possible au même endroit. Pour retrouver l’éditeur précédent, cliquez une fois sur son insert.

Un plug-in signalé comme **Needs Attention** dans le gestionnaire de plug-ins (Plugin Manager) reste disponible dans le sélecteur si vous avez ignoré son analyse. Quand vous l’insérez, l’environnement isolé le charge et commence par lire son vrai nom et ses caractéristiques. Ainsi, TayPE lui-même n’exécute jamais le plug-in. L’emplacement affiche alors ce nom et le gestionnaire lui attribue l’état **Validated**. Si la lecture du plug-in se bloque, par exemple en attendant une licence, seul l’environnement isolé reste en attente. L’emplacement indique que le chargement est en cours et vous pouvez cliquer dessus pour l’annuler. Si TayPE ne parvient pas à garder un plug-in chargé après son insertion ou son activation, un seul message vous en avertit et le journal de session en donne la raison. Le plug-in reste affecté à son emplacement, qui le signale comme indisponible.

Dans **Tools > Plugin Manager**, l’option **Show plugins before folders** est activée par défaut. Chaque dossier du sélecteur présente alors ses plug-ins avant ses sous-dossiers.

Dans la colonne **Menu Path** du gestionnaire de plug-ins, `*` place un plug-in à la racine du sélecteur, même si l’ordre du menu est Vendor, Category ou Flat. Vous pouvez combiner cet astérisque avec d’autres chemins en les séparant par des virgules, par exemple `*, Dynamics/Compressors`.

Les plug-ins exclusivement ARA, comme **SpectraLayers** et **WaveLab**, acceptent eux aussi un chemin dans Menu Path. Comme ils n’apparaissent jamais dans les emplacements d’insert, ce chemin les classe dans le menu principal **ARA2** plutôt que dans le sélecteur d’inserts. Laissez la colonne vide pour conserver les dossiers par éditeur et par catégorie créés par TayPE.

Le gestionnaire de plug-ins vous permet aussi de tenir la liste de vos plug-ins à jour.

- TayPE recherche de nouveaux plug-ins à chaque démarrage. Après en avoir installé un, quittez puis rouvrez TayPE.
- **Rescan**, sur la ligne d’un plug-in, programme une nouvelle analyse de ce plug-in au prochain démarrage de TayPE.
- **Invalidate Cache** programme une nouvelle analyse de tous les plug-ins au prochain démarrage de TayPE.
- **Delete Missing Plugins** supprime de la liste les plug-ins qui ne se trouvent plus sur votre Mac.
- **Menu Order** détermine le classement des plug-ins dans les dossiers du sélecteur. Les choix sont **Vendor → Category** (par défaut), **Category → Vendor**, **Vendor**, **Category** et **Flat**.

Les plug-ins fournis avec TayPE comprennent **Taype Rooms**, **Ache-Delay**, **T-Clipper**, **Taype Drive**, **Taype EQ**, **Taype Comp** et **Vintage Vocoder FX**. L’option **Plug-ins for other DAWs** de l’installateur PKG pour macOS installe des copies aux formats VST3, Audio Unit et AAX Native. Elle est cochée par défaut. Décochez-la pour n’installer que TayPE. Si vous utilisez ensuite un autre installateur avec cette option cochée, il remplace les trois formats par les versions qu’il contient. L’installation par glisser-déposer depuis le DMG ne met à jour que TayPE.

Chaque format s’installe à l’emplacement prévu par macOS. TayPE utilise les effets intégrés à l’application et masque les copies VST3 en double détectées lors de l’analyse.

Si l’hôte permet de redimensionner la fenêtre d’un plug-in fourni avec TayPE, faites glisser son bord pour agrandir ou réduire ensemble les commandes et les affichages. Chaque éditeur dispose de son propre zoom, indépendant du réglage **View > UI Scale** de TayPE.

Gardez TayPE installé et son dossier **TayPE User Folder** accessible pour que les plug-ins fournis puissent partager ses préréglages, ses profils NAM, ses réponses impulsionnelles (IR), sa licence et sa période d’essai de 30 jours. À la fin de l’essai, si vous ouvrez un éditeur dans une autre station audionumérique, un rappel **Buy TayPE** s’affiche. Vous pouvez le fermer. Les commandes, l’audio, l’automation et le rappel des sessions restent disponibles. Une licence TayPE valide fait disparaître le rappel. Si la page des tarifs ne s’ouvre pas, le bandeau affiche une erreur et le bouton **Buy TayPE** reste accessible pour réessayer. Vintage Vocoder est gratuit.

Dans une autre station audionumérique, choisissez **Init** en haut du menu des préréglages de Taype Rooms, Ache-Delay, T-Clipper, Taype Drive, Taype EQ ou Taype Comp pour rétablir les réglages d’usine de l’effet. Cette commande rétablit aussi les profils et les réglages de mode de Drive, ainsi que la réponse impulsionnelle initiale de Rooms. Init est indépendant de votre préréglage **Default**. Le champ de préréglage affiche **Init**, suivi d’un `*` dès que vous modifiez le son. Vintage Vocoder possède sa propre commande Init.

Les bobines identifient les plug-ins fournis avec TayPE par leur nom dans l’application. Ces inserts se chargent donc même si vous avez déplacé ou renommé l’application. Une ancienne bobine peut encore pointer vers un plug-in intégré à un exemplaire précédent de l’application. TayPE charge alors le plug-in correspondant depuis l’application actuelle, même si la bobine vient d’un autre compte macOS, et met à jour la bobine au prochain enregistrement. Les emplacements des plug-ins tiers restent inchangés.

Dans Taype Rooms, les commandes Previous et Next parcourent les réponses impulsionnelles du dossier courant du navigateur dans l’ordre naturel des noms de fichiers. À chaque extrémité de la liste, on repart à l’autre bout. Pour changer de dossier ou de bibliothèque, utilisez le sélecteur d’IR.
**NOT SUBTLE** relève de 18 dB le seul signal réverbéré, après normalisation de l’IR. Cette option est désactivée par défaut et le reste au chargement des anciennes bobines et des anciens préréglages. Leur équilibre est ainsi préservé tant que vous ne l’activez pas.

Dans Ache-Delay, **NOT SUBTLE** donne à Tape Drive toute la plage d’entrée native de ToTape et la même courbe Dubly fixe que dans Taype Drive et le préampli ToTaype de la tranche de console. Cette option est désactivée par défaut et le reste au chargement des anciennes bobines et des anciens préréglages. Ils gardent ainsi la réponse d’origine de Drive, plus discrète, jusqu’à ce que vous activiez l’option. La plage affichée par Tape Drive et vos automations existantes restent inchangées. Placez le sélecteur Tape Mode sur **OFF** pour mettre uniquement l’étage d’entrée ToTape en bypass. Le délai et sa boucle de réinjection continuent de fonctionner. Les sessions existantes gardent ToTape activé à la vitesse enregistrée.

Taype Drive fonctionne en mono et en stéréo. Son sélecteur de canaux propose **Mono**, **Stereo** et **T-bone**. Disponible quand l’hôte fournit un signal stéréo, T-bone permet de régler Drive séparément pour les canaux gauche et droit. Utilisez **L/R** pour traiter séparément la gauche et la droite, ou **M/S** pour traiter séparément le centre et les côtés. XTALK est indisponible en M/S puisque le signal est déjà décomposé en composantes Mid et Side.

Chaque voie de T-bone dispose de sa propre commande **MIX**. Faites un clic droit sur MIX pour ouvrir **MIX SPLIT**. Avec **ABOVE**, Drive et MIX n’agissent qu’au-dessus de la fréquence de séparation choisie et laissent les graves intacts. Avec **BELOW**, ils n’agissent qu’en dessous et laissent les aigus intacts. La bande opposée reste sans traitement, même avec MIX à fond. Vous pouvez ainsi garder des graves solides sous une forte saturation ou préserver la netteté des transitoires et l’air dans l’aigu. **OFF** rétablit le mélange sur tout le spectre.
MIX applique une loi de mélange linéaire entre signal d’origine et signal traité. Le niveau ne monte donc pas vers le milieu de la course quand le signal saturé est très proche du signal d’origine.
Taype Drive applique le niveau de qualité du préampli NAM choisi dans Preferences au prochain chargement d’un modèle.

La fenêtre de Taype Drive se redimensionne en conservant ses proportions. Son navigateur de profils NAM s’ouvre devant la fenêtre de Drive et reste associé à celle-ci quand vous passez de TayPE à d’autres applications.

S’il existe pour ce plug-in un préréglage nommé `Default`, TayPE le charge automatiquement à l’ajout du plug-in. La commande **Save as Default** du menu des préréglages de la fenêtre du plug-in permet de mettre à jour ce préréglage par défaut à partir de l’état actuel du plug-in.

Si l’insert utilise un préréglage de plug-in enregistré dans TayPE autre que `Default`, la ligne de l’insert n’affiche que le nom du préréglage, par exemple `Vocal Tame`. L’aide contextuelle indique toujours le nom complet du plug-in et du préréglage, par exemple `Pro-Q 3 · Vocal Tame`. Avec `Default`, la ligne garde le nom du plug-in. Un `*` après le nom du préréglage indique que les réglages diffèrent du préréglage enregistré. Le champ de préréglage de la fenêtre du plug-in affiche le même `*`, y compris après fermeture et réouverture de la fenêtre. Charger ou enregistrer le préréglage le fait disparaître. Changer de préréglage ne ferme pas la fenêtre du plug-in. Cliquer hors du menu des préréglages le referme, même dans les commandes du plug-in lui-même ou dans la fenêtre d’un autre plug-in. Pour les anciennes bobines qui ne conservent pas le nom du préréglage TayPE, seul le nom du plug-in apparaît.

## Vintage Vocoder

Le générateur de sons de Vintage Vocoder comporte huit colonnes d’oscillateurs. Faites glisser le pointeur le long de la rangée **VOLUME** pour dessiner une courbe de niveau sur l’ensemble des colonnes.

Maintenez **Shift** (Maj) en faisant glisser **VOLUME**, **PITCH**, **TUNING** ou **WAVE** pour régler ensemble l’oscillateur choisi et tous ceux à sa droite. Partez de l’oscillateur 1 pour régler les huit, du 3 pour régler les oscillateurs 3 à 8 sans toucher au 1 ni au 2, ou du 8 pour ne régler que celui-ci. Le volume conserve les écarts en dB et la hauteur les intervalles musicaux. L’accord varie du même nombre de points de pourcentage et les formes d’onde avancent du même nombre de pas. Dès qu’un oscillateur du groupe atteint une limite, tout le groupe s’arrête. Les oscillateurs situés à gauche n’imposent aucune limite au groupe. Pendant ce réglage relatif, les oscillateurs muets restent muets et les fréquences à 0 Hz restent à zéro.

Maintenez **Option** pour un réglage fin et fluide, avec une sensibilité divisée par dix. Maintenez **Shift+Option** pour régler finement cet oscillateur et ceux à sa droite. Si vous maintenez l’une ou l’autre touche, les réglages de volume partent des niveaux actuels sans sauter à la position du pointeur.

En mode **MIDI**, les réglages ordinaires de volume, d’accord et de forme d’onde agissent sur les huit colonnes à la fois. Faites glisser avec Shift pour conserver les écarts entre la colonne choisie et celles à sa droite. En MIDI, **PITCH** reste une transposition commune par demi-tons. Double-cliquez sur un fader de volume pour revenir à **0 dB**, ou sur un potentiomètre d’accord pour **annuler le désaccordage**. En mode MIDI, ces remises à zéro s’appliquent aux huit colonnes.

## Bypass et désactivation

Le bypass garde l’insert dans la chaîne et laisse passer le signal d’origine sans le désynchroniser. La désactivation (Disable) retire l’insert du circuit de traitement tout en conservant son affectation et son état enregistré dans la bobine.

Le bouton Bypass en haut de la fenêtre d’un plug-in commute le bypass propre à ce plug-in sur sa piste, comme le bouton marche/arrêt de son emplacement d’insert. Quand toute la section Inserts est en bypass, ce bouton reste allumé. Cliquer dessus dans cet état désactive le bypass propre au plug-in s’il était actif, et ne change rien sinon. Si vous enregistrez en vue Automation, la commande écrit sur le couloir Bypass de l’insert au lieu de changer son réglage mémorisé. Pour mettre un plug-in désactivé en bypass, réactivez-le d’abord.

Par défaut, désactiver le plug-in le retire aussi de la mémoire. Le réactiver le recharge avec ses réglages. Si votre Mac dispose de beaucoup de mémoire vive, activez **Keep disabled plug-ins hot** dans le moniteur de performances pour garder le plug-in en mémoire et le réactiver instantanément. Dans les deux cas, vous pouvez le désactiver pendant la lecture. Le décharger en cours de lecture coupe la fin de la réverbération ou des répétitions du délai. Un plug-in déchargé n’a plus de fenêtre. Vous devez le réactiver pour rouvrir son éditeur.
Ce même réglage s’applique à l’ouverture d’une bobine. S’il est désactivé, les plug-ins désactivés au moment de la sauvegarde ne se chargent pas à l’ouverture. Une grosse session s’ouvre ainsi en utilisant moins de mémoire. Chaque plug-in se charge au moment où vous le réactivez.

Certains plug-ins introduisent un retard appelé latence. TayPE les garde synchronisés avec le reste de la bobine, y compris les répétitions de boucle et l’automation, même si la latence est élevée. Lorsque vous appuyez sur Play ou changez de position, les fins de délai et de réverbération du passage précédent ne se prolongent pas sur le suivant.

Le bouton marche/arrêt de la section Inserts met le rack en bypass ou le remet en service sans modifier l’état de bypass propre à chaque emplacement. Un Option+clic sur ce même bouton active ou désactive un mode prioritaire signalé en rouge qui met hors ligne tous les plug-ins du rack sans modifier les états d’activation et de bypass mémorisés pour chaque emplacement.

Dans la vue Archive, les lignes des inserts actifs ou en bypass s’affichent en rouge pour indiquer qu’ils sont hors ligne. Vous pouvez y retirer ou désactiver un plug-in. Pour toute autre modification, désarchivez d’abord la piste.

## Instruments et MIDI Out

L’insert appelé **External MIDI Out** dans certains menus et certaines pages est désigné ici par **MIDI Out**.

Les instruments se placent au début du rack d’inserts. Vous pouvez placer un instrument dans n’importe quel emplacement si tous ceux qui le précèdent sont vides ou contiennent des instruments. Les effets et les inserts matériels se placent après le dernier instrument. MIDI Out ne peut occuper que le premier emplacement d’une piste sans instrument. Le sélecteur ne propose que les inserts compatibles avec l’emplacement ouvert. Si aucun choix n’est possible pour un type donné, son bouton est grisé et le sélecteur en indique la raison. Tant qu’un plug-in est en cours de chargement, TayPE vous demande d’attendre avant de modifier son emplacement. Cela vaut pour le remplacer, le retirer, l’activer ou le désactiver, le déplacer, déposer un autre insert à sa place ou appliquer un préréglage qui le modifierait. Sur les bus ordinaires et le bus d’écoute (Listen Bus), aucun instrument ne figure dans les résultats de recherche ni dans les dossiers du sélecteur. MIDI Out peut transmettre les données à une destination Core MIDI, conserver le canal MIDI ou en imposer un autre, compenser un retard en anticipant l’envoi et, si vous le souhaitez, recevoir un retour audio matériel mono ou stéréo (**Audio Return**).

Les instruments en tête du rack forment le bloc d’instruments de la piste. Le MIDI les traverse dans l’ordre du rack. Un plug-in qui dispose de sa propre sortie MIDI, comme un générateur de motifs ou un arpégiateur, remplace le flux MIDI transmis aux plug-ins suivants par celui qu’il produit. Un plug-in sans sortie MIDI propre retransmet les données reçues. Si un générateur n’émet aucune note, les instruments qui en reçoivent le MIDI restent silencieux. TayPE ne comble jamais les vides avec les notes que vous jouez. Même s’il ne reçoit aucune note, le générateur reste synchronisé avec la lecture. Les sons des instruments se superposent avant le reste de la tranche. Le son d’un instrument n’en alimente jamais un autre. La bobine conserve les réglages propres à chaque plug-in.

Quand vous mettez un instrument en bypass, le son s’estompe en quelques échantillons et il retransmet tel quel le MIDI reçu. Le reste du bloc joue donc comme si l’instrument était absent. Lorsque vous retirez le bypass, le son revient aussitôt par un court fondu. Un instrument désactivé est écarté de la même façon. Un instrument en bypass compte toujours dans la latence de la piste, si bien que le bypass n’entraîne jamais de décalage. Un instrument désactivé ne compte plus dans cette latence.

Dans le bloc d’instruments, le premier instrument doté de sorties auxiliaires les met à la disposition des autres pistes, comme l’explique la rubrique **Instruments à sorties multiples** du chapitre En-têtes de piste. Les autres instruments n’ajoutent à la piste que leur sortie principale.

Quand vous importez un fichier MIDI sur une piste d’instrument, TayPE en effectue le rendu à travers les instruments de cette piste. Il vous demande donc de patienter si le rendu d’un autre clip est en cours.

Chaque ligne d’instrument activé comporte un petit potentiomètre de Trim à la place du potentiomètre Wet/Dry d’une ligne d’effet, même si la piste ne comporte qu’un seul instrument. Il apparaît grisé pour un instrument en bypass et disparaît pour un instrument désactivé ou situé sur une piste archivée. Il règle le niveau de l’instrument dans le mélange des instruments de la piste, avant le reste de la tranche. Sa plage va de -144 à +12 dB, avec 0 dB à midi. Faites-le glisser ou utilisez la molette pour le régler. Double-cliquez pour revenir à 0 dB. Vous pouvez annuler ce réglage. Pendant l’enregistrement d’automation, si le couloir **Trim** de l’instrument est activé, vos mouvements y inscrivent des points. Comme un clip MIDI reproduit l’audio de son dernier rendu, il ne prend le nouveau réglage de Trim en compte qu’au rendu suivant. Pendant le rendu d’un clip MIDI par cet instrument, TayPE vous demande de patienter avant de modifier son Trim.

Faites un clic droit sur une ligne d’instrument et choisissez **MIDI from** pour définir la provenance de son MIDI. **Previous plug-in** (par défaut) reçoit les données MIDI telles que le plug-in précédent du rack les transmet. **Track input** les reçoit telles qu’elles sont entrées sur la piste, avant toute modification par un plug-in. Choisissez **Track input** si, par exemple, vous voulez qu’un effet MIDI ne pilote que le synthé qui le suit et qu’un autre synthé joue vos notes exactement comme vous les jouez. Le choix actuel est coché dans le menu, mais n’apparaît pas sur la ligne de l’instrument. Vous pouvez le modifier en cours de lecture et annuler la modification. Comme un clip MIDI reproduit l’audio de son dernier rendu, il ne tient compte d’un changement de **MIDI from** qu’au rendu suivant.

Lorsque les commandes de pistes sont groupées, toute modification de Trim, Wet/Dry ou **MIDI from** s’applique à toutes les pistes sélectionnées ou à aucune. À cet emplacement, chaque piste doit avoir un instrument activé pour le Trim, un instrument pour **MIDI from**, ou un effet ou un insert matériel activé pour Wet/Dry. Si l’une des pistes ne remplit pas la condition, rien ne change. TayPE vous en avertit et **Tools → Session Log** indique la piste en cause.

À l’ouverture d’une bobine enregistrée avec TayPE 1.6.0b2 ou une version antérieure, TayPE demande une seule fois de la mettre à niveau. Une fois mise à niveau, la bobine ne pourra plus s’ouvrir dans ces versions. La mise à niveau reporte le niveau Wet/Dry de chaque instrument sur son Trim (50 % devient environ -6 dB et 0 % devient -144 dB), convertit son couloir d’automation Wet/Dry en couloir Trim et remet son réglage Wet/Dry à 100 % pour préserver le son. Les préréglages enregistrés avant cette mise à niveau subissent la même conversion du Wet/Dry des instruments lorsque vous les appliquez. La mise à niveau remet aussi dans l’ordre les racks qu’une ancienne version de TayPE pouvait laisser en désordre après un glisser-déposer. Les instruments reviennent en tête du rack en conservant leur ordre relatif. Comme les anciennes versions les jouaient déjà à cet endroit, le son reste le même. Tout instrument supplémentaire que l’ancienne version ne jouait jamais est désactivé. Si le rack contient un MIDI Out et un instrument, ou deux MIDI Out, il reste tel qu’il a été enregistré et les deux continuent de jouer. Toutefois, sur une piste qui contient un instrument, vous n’entendrez pas le retour audio de MIDI Out tant que vous n’aurez pas retiré l’instrument. TayPE refuse les autres modifications d’inserts sur une telle piste jusqu’à ce que le rack soit de nouveau en ordre. Vous pouvez toujours retirer un insert. **Tools → Session Log** répertorie chaque modification effectuée lors de la mise à niveau.

L’ajout de MIDI Out sélectionne **All MIDI** et active **MON**. Dans le sélecteur d’entrée de la piste, choisissez un périphérique MIDI activé, **Virtual Keyboard** ou **None**. Si une entrée MIDI ou l’option None était déjà sélectionnée, TayPE conserve ce choix.
MON commande la transmission en direct du MIDI et vous permet d’entendre le retour audio choisi. Lorsque Audio Return est sur None, les clips MIDI continuent à jouer par la sortie MIDI en lecture normale. Dès que vous sélectionnez un retour, la lecture normale utilise l’audio enregistré dans le clip. TayPE ne renvoie donc pas en plus le MIDI du clip au synthé.
Pour préécouter le clip sur le matériel, laissez MON activé et ouvrez l’éditeur MIDI ou la fenêtre de MIDI Out. L’éditeur MIDI permet de préécouter son clip. La fenêtre de MIDI Out permet de préécouter la piste entière ou, si MIDI Out se trouve sur un bus de comping, tous les clips des pistes de prise du groupe. Le témoin MON devient orange pendant la préécoute sur le matériel. Ouvrir l’une ou l’autre fenêtre n’active pas MON.

Pour enregistrer votre jeu en MIDI, choisissez votre entrée MIDI, laissez MON activé, armez la piste MIDI Out et appuyez sur Record. Avec ARM, le retour audio s’enregistre même si MON est désactivé. Le MIDI entrant, lui, ne s’enregistre que si MON est activé et si la protection contre les boucles MIDI (Feedback Protection) l’autorise. La prise forme un seul clip qui contient l’audio brut du retour et les notes MIDI modifiables. Avec Audio Return sur None, l’audio de la prise est silencieux.
Vous pouvez aussi double-cliquer dans une partie vide de la piste pour créer un clip MIDI vierge, ou faire glisser le pointeur avec Cmd sur une plage vide pour choisir sa durée.

Si un retour audio est sélectionné, l’importation ou le nouveau rendu d’un clip MIDI envoie les données au matériel en temps réel et enregistre le retour dans le clip pendant la durée exacte de celui-ci. Le signal du retour est capté en amont de la tranche, des inserts et du fader. Quand vous refaites le rendu d’un clip scindé ou dont vous avez raccourci les bords, ses données MIDI modifiables restent limitées au passage concerné et synchronisées avec lui, y compris sur les pistes de prise d’un groupe de comping.
Avec Audio Return sur None, toute nouvelle importation crée un clip dont l’audio est silencieux. Les rendus suivants, y compris **Render Now** et **Restore OG MIDI**, copient hors ligne l’audio existant du clip sans envoyer de données MIDI au matériel.

Une bobine existante s’ouvre avec l’entrée de piste enregistrée. Dans une ancienne bobine, Audio Return reste sur None jusqu’à ce que vous choisissiez un retour. L’ancienne entrée audio n’est pas réutilisée comme retour.

Cliquez sur l’emplacement de MIDI Out pour ouvrir sa fenêtre de réglages. À gauche se trouvent **MIDI Output**, **Channel**, **Audio Return**, **Feedback Protection** et **Advance (ms)**. À droite, l’indicateur stéréo **Audio Return Level** affiche le niveau du retour brut tant que la fenêtre est ouverte, même avec MON désactivé et une piste non armée ou muette. Si un retour est sélectionné et que MON est déjà activé, laisser cette fenêtre ouverte permet de préécouter le MIDI des clips sur le synthé à la place de l’audio enregistré. La fermeture de la fenêtre rétablit l’audio enregistré et relâche les notes de préécoute.

Audio Return propose **None**, **Default Mono**, **Default Stereo** et les entrées physiques mono ou stéréo affectées dans les réglages d’E/S. Si vous débranchez l’entrée utilisée par le routage enregistré, elle reste sélectionnée et apparaît comme indisponible. TayPE ne bascule pas vers une autre entrée. Si MON est activé, le retour manquant reste silencieux et TayPE affiche un avertissement.

Dans les bobines existantes, Feedback Protection est sur **Off** par défaut. **Playing Synth** enregistre le MIDI du synthé associé à la sortie sélectionnée sans lui renvoyer ce MIDI en direct. **Playing Controller** ignore le MIDI renvoyé par le synthé associé. Les autres entrées sélectionnées, y compris un clavier distinct via **All MIDI**, restent transmises et enregistrées normalement. La fenêtre indique le nom de l’entrée MIDI protégée. **Not found** signifie que TayPE n’a pas pu associer les périphériques avec certitude et s’abstient de choisir à votre place. La protection s’applique uniquement à l’entrée en direct. Elle ne filtre jamais le MIDI issu de la lecture d’un clip ou d’un nouveau rendu. Les clips avec retour parviennent donc toujours au synthé pendant une préécoute dans l’éditeur ou dans la fenêtre de MIDI Out, ainsi que pendant un nouveau rendu en temps réel.

Le curseur de réglage manuel Advance va de **0 à 10 ms** et affiche la valeur en millisecondes et en échantillons à la fréquence d’échantillonnage actuelle du périphérique. Les nouveaux inserts démarrent à **0 ms**, sans avance manuelle. Les valeurs supérieures anticipent l’envoi du MIDI des clips pendant la lecture, la préécoute et les nouveaux rendus en temps réel.
Cochez **Auto** pour utiliser l’estimation actuelle du temps d’aller-retour de l’interface audio et désactiver le curseur. Décochez la case pour régler l’avance à la main. La valeur Auto s’affiche en entier même si elle dépasse 10 ms. Quand vous rouvrez la fenêtre, Auto est coché si l’avance enregistrée correspond à l’estimation actuelle de l’interface.
Tant que le rendu d’un clip MIDI est en attente, TayPE refuse les modifications de Device, Channel, Audio Return, Feedback Protection et Timing, et affiche un avertissement.
Quand le curseur est actif, double-cliquez dessus pour le remettre à zéro. Chaque modification est enregistrée aussitôt et peut s’annuler séparément. L’avance manuelle est limitée à la plage de **0 à 10 ms**. Les anciennes valeurs enregistrées au-delà de cette limite sont ramenées au maximum autorisé. En mode Auto, la valeur estimée pour l’interface peut être utilisée en totalité.

### Piloter un plug-in d’effet avec MIDI Out

MIDI Out peut aussi piloter un plug-in d’effet audio qui accepte du MIDI sur une autre piste ou un autre bus, par exemple **Vintage Vocoder** en mode **MIDI** ou un vocodeur qui suit les notes. Dans **MIDI Output**, ces effets apparaissent après les sorties matérielles sous la forme **Track › Plug-in**. La liste exclut les instruments, les plug-ins sans entrée MIDI et tout ce qui se trouve sur la piste de MIDI Out. Une fois l’effet choisi, la fenêtre n’affiche plus que **MIDI Output** et **Channel**. Les réglages Audio Return, Feedback Protection et Advance, réservés au matériel, sont effacés. Choisir **Not set** ou une sortie matérielle retire le plug-in de la sélection.

Le plug-in reçoit les clips de la piste MIDI Out à l’échantillon près, synchronisés avec l’audio qui lui parvient après les éventuels plug-ins placés avant lui. Il reçoit aussi le MIDI en direct quand le bouton **MON** de cette piste est activé. Il reçoit les clips même si la piste MIDI Out est muette, écartée par le solo d’une autre piste ou exclue des stems. En revanche, un clip muet ou une prise que le montage de comping n’utilise pas n’envoie rien. Les exports Offline et Live, les exports de stems et les consolidations envoient aussi les clips, mais jamais le MIDI en direct. **Stop** et **Pause** relâchent les notes tenues par le plug-in. **Kill MIDI** le réduit au silence.

Si vous supprimez la piste du plug-in ou retirez le plug-in, MIDI Out revient à **Not set**. Annuler cette opération rétablit à la fois l’élément supprimé et son affectation. Si vous faites glisser le plug-in vers une autre piste, MIDI Out le suit. Un plug-in sur une piste archivée reste sélectionné, porte la mention **(archived)** et ne reçoit rien. Un plug-in qui ne peut pas se charger ou n’accepte plus le MIDI reste sélectionné, porte la mention **(unavailable)** et ne reçoit rien. TayPE vous en avertit une seule fois. Si le MIDI ne peut pas lui être transmis pendant un export, l’export se poursuit et le rapport donne le nom du plug-in. Dans le cas d’une consolidation, TayPE refuse l’opération et laisse la bobine intacte.

## Inserts matériels

Hardware Insert envoie l’audio vers un appareil externe et le ramène dans la tranche. Choisissez les routages de sortie et d’entrée, ajustez le gain et le décalage de latence et ajoutez, si besoin, des filtres et des photos pour retrouver les réglages du matériel. TayPE refuse les routages qui empiètent sur la sortie du master. Si aucune affectation d’E/S n’est active, la fenêtre s’ouvre malgré tout et vous invite à ouvrir les préférences audio (Audio Preferences), même si celles-ci attendent la reconnexion d’un périphérique débranché. La commande Ping, l’activation de l’insert et les modifications du routage exigent une affectation d’E/S active. Si elle manque, ces commandes ne vous demandent pas de définir les routages de départ et de retour.

Vous pouvez placer plusieurs inserts matériels sur une même piste. Chacun possède sa propre fenêtre, avec le numéro d’emplacement dans le titre pour les distinguer. Comme pour un plug-in, un clic sur l’emplacement ferme la fenêtre si elle est au premier plan et la fait passer devant si une autre fenêtre la recouvre. Ouvrir la fenêtre d’un insert matériel ne masque pas les autres éditeurs de plug-ins. Option+P masque et réaffiche les fenêtres des inserts matériels avec les autres fenêtres. Elles retrouvent leur place dans l’ordre précédent et ne passent pas devant un éditeur de plug-in sans que vous cliquiez sur leur emplacement. Si un autre insert matériel utilise déjà le départ ou le retour choisi, TayPE conserve le routage précédent et le menu revient à ce réglage.

Si vous ne choisissez aucun retour, le signal sort toujours par le départ, mais rien ne revient. À 100 % Wet, la tranche devient donc muette. C’est voulu. Laisser passer le signal d’origine masquerait l’absence de connexion et pourrait vous faire croire qu’une prise est passée par un appareil dont la sortie n’a jamais été raccordée. Baissez le potentiomètre Wet/Dry pour entendre le signal d’origine pendant le câblage.

Si vous *avez* choisi un retour, mais que l’interface correspondante est introuvable (débranchement ou modification de l’affectation des E/S), TayPE fait l’inverse. La tranche continue de lire le signal d’origine pour que la prise reste utilisable, et TayPE consigne le problème dans le journal de session (**Tools → Session Log**). Consultez-le si vous avez l’impression qu’un insert matériel n’agit plus sur le son.

Les préréglages des inserts matériels sont dans `[TAPE_HOME]/Presets/Hardware Inserts`, sous le dossier Presets de votre **TayPE User Folder**. Pour le retrouver, voir [Premiers pas](../getting-started.md).

## Sidechains

Si un plug-in possède une entrée de sidechain, vous pouvez choisir la source qui l’alimentera parmi les sources compatibles. Les affectations de sidechain font partie de l’état de l’insert et sont conservées avec la bobine.

Les pistes archivées ne sont jamais proposées comme sources de sidechain. Si vous archivez une source après l’avoir choisie, le sélecteur **Sidechain** conserve cette source et affiche par exemple **Kick (archived)**. Le plug-in reçoit du silence sur son entrée de sidechain jusqu’à ce que vous désarchiviez la source. Une piste routée vers un bus archivé reste active et continue à piloter le sidechain.

Si le plug-in refuse le sidechain choisi, TayPE conserve votre choix et le sélecteur **Sidechain** de la fenêtre du plug-in signale le refus, par exemple **Kick — Unavailable: The plug-in refused its sidechain input**. Le sélecteur est étroit. Survolez-le pour lire le message complet, que l’aide contextuelle (**Popup Help**) soit activée ou non. Le plug-in continue de fonctionner sans son sidechain et TayPE consigne le refus dans le journal de session (**Tools → Session Log**). TayPE ne réessaie pas de lui-même. Pour refaire un essai, choisissez **None** puis sélectionnez à nouveau la source, ou rechargez le plug-in.

Sur les tranches de bus, la mention **Sender** sur la ligne d’entrée sert uniquement de repère. Il n’y a pas de sélecteur d’entrée. Le routage vers un bus se fait avec les départs et les sorties.

## Bus d’écoute (Listen Bus)

Le bouton en forme d’oreille de la tranche master donne accès au bus d’écoute global. Ce rack d’inserts réservé à l’écoute se situe après le fader du master et le traitement LaForgé. Comme la section d’inserts d’une tranche, il dispose de petits indicateurs de niveau pour les inserts, de réglages Wet/Dry, d’un réglage de niveau de sortie et de commandes de compensation de gain.

Par défaut, le bus d’écoute traite le circuit d’écoute principal du master. Si vous choisissez une sortie matérielle stéréo libre, TayPE y envoie le signal du master à travers le bus d’écoute et maintient la sortie normale du master synchronisée avec cette sortie.

TayPE enregistre les réglages du bus d’écoute dans ses préférences globales, indépendamment de la bobine. Ces réglages n’interviennent ni dans les exports ordinaires ni dans les exports de type Print.

Dans la fenêtre d’un plug-in du bus d’écoute, les commandes Bypass, Disable et de préréglage mettent à jour ce même rack global, tout comme les commandes du panneau Listen Bus.

## Isolation des plug-ins

Les plug-ins tiers s’exécutent dans un processus auxiliaire isolé (sandbox). Ainsi, si un plug-in plante, il risque moins de faire tomber toute l’application. L’audio continue. Si un plug-in provoque le plantage du processus auxiliaire, choisissez **Tools > Restart Plugin Sandbox** ou cliquez sur le grand bouton **Restart Plugin Sandbox** du rapport de plantage.

Un redémarrage lance toujours un nouveau processus auxiliaire et recharge les plug-ins qui étaient en mémoire. Un plug-in désactivé que TayPE avait déchargé reste hors mémoire jusqu’à sa réactivation. Si **Keep disabled plug-ins hot** est activé, les plug-ins désactivés qui étaient encore en mémoire sont eux aussi rechargés. Après un plantage, vous devez redémarrer l’environnement isolé avant de pouvoir ajouter ou activer un plug-in. Vous pouvez toujours en retirer ou en désactiver.

Si vous fermez le rapport de plantage alors que le processus auxiliaire est toujours à l’arrêt, toutes les lignes de plug-ins activés de la table de mixage s’allument en rouge, y compris celles des plug-ins en bypass. Le plug-in responsable du plantage garde un fond rouge vif et un contour jaune. Les autres lignes concernées s’affichent dans un rouge plus discret, sans contour, et signalent l’arrêt de l’environnement isolé. Les plug-ins désactivés restent grisés. Le redémarrage rétablit les plug-ins récupérables.

Lorsque TayPE identifie avec certitude le plug-in responsable du plantage, celui-ci reste à son emplacement avec l’état Failed (échec). L’affectation, l’état d’activation, le bypass et le dernier son enregistré restent intacts. L’état Failed se distingue de Disable et n’est pas enregistré dans la bobine. La ligne signale l’échec. Un clic dessus en indique la raison au lieu d’ouvrir la fenêtre du plug-in. Les autres plug-ins récupérables sont rétablis.

TayPE peut aussi arrêter un plug-in jusqu’à ce que vous le rechargiez. Tant que ce plug-in à l’arrêt reste activé, sa ligne sur la tranche de piste, dans la table de mixage et sur le bus d’écoute présente le même fond rouge vif et le même contour jaune qu’un plug-in responsable d’un plantage. TayPE affiche un avertissement et le journal de session (**Tools → Session Log**) donne le nom du plug-in. Cliquez sur la ligne pour savoir quelle modification a entraîné l’arrêt. La fenêtre du plug-in lui-même ne s’ouvre pas.

Pour remettre le plug-in en service, rechargez-le, par exemple avec **Tools > Restart Plugin Sandbox**. Il reste à l’arrêt jusqu’à ce que vous le rechargiez ou le retiriez. Comme l’état Failed, cet arrêt n’est pas enregistré dans la bobine.

TayPE arrête un plug-in dans les cas suivants.

- Le plug-in ne peut pas prendre en compte un changement de taille de tampon ou de fréquence d’échantillonnage.
- Une modification de son sidechain ne peut pas être annulée.
- Un instrument ne peut pas revenir au jeu en direct après le rendu d’un clip MIDI.

TayPE n’envoie ni audio ni MIDI à un plug-in à l’arrêt. Ce que vous entendez dépend du type de plug-in.

- **Un effet** laisse passer son signal d’entrée sans le décaler et les autres plug-ins de la piste continuent de jouer.
- **Un instrument** reste muet et TayPE refuse tout rendu de clip MIDI qui passe par lui.
- **Un instrument parmi plusieurs sur la même piste** se tait et les autres continuent à jouer en restant synchronisés. Les instruments alimentés en MIDI par un générateur à l’arrêt se taisent aussi. Ils ne se rabattent jamais sur les notes que vous jouez.

Dans deux cas, tous les instruments de la piste se taisent jusqu’à ce que vous rechargiez celui qui s’est arrêté.

- Une augmentation de la taille du tampon entraîne l’arrêt du premier instrument de la piste. Le journal de session le signale une seule fois. Toutes les sorties d’instrument routées depuis cette piste affichent **Unavailable**.
- Un instrument ne peut pas revenir au jeu en direct après le rendu d’un clip MIDI. Le bandeau donne son nom. TayPE termine tout de même le rendu, ce qui permet à toutes les autres pistes de continuer à jouer.

Si TayPE ne peut pas reconstituer immédiatement la chaîne autour du plug-in à l’arrêt, par exemple pendant un enregistrement ou un export, les autres plug-ins de la chaîne laissent passer leur signal d’entrée en attendant. Si TayPE reconstitue la chaîne en cours de lecture, vous pouvez entendre une brève coupure.

Si un plug-in n’a toujours pas fini de se fermer au bout de 60 secondes, par exemple quand vous ouvrez une autre bobine, TayPE arrête le processus auxiliaire comme lorsque vous quittez l’application. Un seul avertissement indique le nom du plug-in. Si vous êtes en train d’ouvrir une bobine, TayPE lance un nouveau processus auxiliaire et termine l’ouverture. Sinon, les lignes des plug-ins signalent l’arrêt de l’environnement isolé jusqu’à ce que vous choisissiez **Tools > Restart Plugin Sandbox**. Le journal de session (**Tools → Session Log**) donne le nom du plug-in et indique ce que faisait TayPE à ce moment-là.

Certains plug-ins peuvent rester indisponibles après le redémarrage. La fenêtre **Plugin Restore Warnings** en donne la liste. Si des modifications non enregistrées ont été perdues dans le plantage de l’environnement isolé, la liste précise également que les derniers réglages du plug-in n’ont peut-être pas été rétablis. Choisissez **OK** pour retrouver le rapport initial, que vous pouvez toujours envoyer ou enregistrer. Redémarrer l’environnement isolé n’envoie pas le rapport.
Vous pouvez redémarrer cet environnement pendant la lecture. Si vous enregistrez, arrêtez d’abord l’enregistrement.

Quand TayPE peut la récupérer, le rapport de plantage contient la trace de la pile d’appels de l’environnement isolé. Rien n’est transmis tant que vous ne choisissez pas Send, Copy ou Save dans la fenêtre du rapport. Vous pouvez fermer un rapport même si l’envoi (Send) est encore en cours.

TayPE ne ramène une fenêtre de plug-in au premier plan que si vous êtes en train d’utiliser TayPE. Il ne vous fait pas quitter l’application dans laquelle vous travaillez.
