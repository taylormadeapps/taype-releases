# La timeline

C’est dans la timeline que vous enregistrez, montez et arrangez les morceaux de votre bobine et que vous vous déplacez d’un point à un autre.

![Vue d’ensemble de la timeline](../../../assets/img/docs/timeline-overview.png)

## Disposition

La règle du haut affiche le temps écoulé ou les mesures et les temps. La tête de lecture indique la position actuelle. Les pistes se succèdent de haut en bas à gauche, et leurs clips sont disposés dans des couloirs à droite.

La timeline n’a pas de fin prédéfinie. Au-delà du dernier clip, vous pouvez toujours déplacer la tête de lecture, faire défiler la vue, monter, enregistrer ou laisser tourner la bande. La lecture se poursuit dans le silence jusqu’à ce que vous appuyiez sur Stop ou Pause. La barre de défilement horizontale s’allonge à mesure que vous vous déplacez vers la droite. Son extrémité ne marque donc pas la fin de la bobine. La longueur de bande (Tape Length) choisie en mode Tape ne limite que la représentation graphique de la bobine et de la bande. Elle n’a aucune incidence sur la timeline ni sur la lecture.

Le compteur du transport reprend le format de la règle. La ligne du bas indique en gros caractères la position actuelle en temps écoulé ou en mesures et temps. Cliquez sur le compteur pour passer de l’affichage simple à deux lignes, avec l’autre format au-dessus, ou inversement. TayPE mémorise ce choix pour toutes les bobines. Pour aller à une position précise, double-cliquez sur la valeur affichée en grand, saisissez la nouvelle position dans le format indiqué et appuyez sur Retour. Échap ou un clic ailleurs annule la saisie.

La tranche de console ancrée à gauche, les commandes de votre surface de contrôle et de nombreux raccourcis clavier suivent la piste sélectionnée. TayPE garde cette piste visible quand vous changez de vue, d’échelle ou de largeur de tranche.

## Commandes de l’en-tête de la règle

L’en-tête de la règle se trouve au-dessus des en-têtes de piste, à gauche de la règle. Il comporte six boutons, de gauche à droite :

* **Channel Strip** : afficher ou masquer la tranche de la piste sélectionnée.
* **Add Track** : ajouter une piste audio.
* **Follow Playhead** : faire défiler la vue pour suivre la tête de lecture.
* **Automation** : afficher ou masquer les couloirs d’automation.
* **Snap** : activer ou désactiver le magnétisme.
* **Grid** : basculer entre la règle temporelle et la règle en mesures et temps.

À l’extrémité gauche de la barre de transport, en bas de la fenêtre, vous trouverez les boutons qui permettent d’afficher la table de mixage, de régler sa largeur et de passer en mode Tape, ainsi que **Focus**, **Tags**, **Spill** et **Archive**.

Pendant la lecture, Follow garde la tête de lecture à l’écran sans déplacer brusquement la zone où vous travaillez quand vous faites une sélection ou faites glisser un élément. À l’arrêt, la timeline ne revient jamais d’elle-même à la tête de lecture, que Follow soit activé ou non. Les commandes de déplacement comme Return to Zero, Home et End, la saisie d’une position et les sauts vers un marqueur affichent toujours la destination.

## États des pistes

Une piste peut être la piste courante, figurer dans la vue Focus, être coupée, en solo, armée pour l’enregistrement, en écoute ou archivée, ou encore faire partie d’un groupe de pistes réuni sur un bus de mixage ou de comping. Sur une bobine bien remplie, Focus permet de restreindre la vue, Archive de masquer ce qui est terminé et les commandes groupées de régler plusieurs pistes sélectionnées à la fois en préservant leur équilibre.

## Principes de montage

La plupart des opérations de montage sont non destructives. Déplacer, scinder, rogner, archiver ou désactiver des clips, ou leur appliquer des fondus, modifie la bobine sans toucher aux fichiers d’origine. Lorsque vous scindez un clip, TayPE applique le fondu par défaut en vigueur aux nouveaux bords de part et d’autre de la coupe. Avant une modification importante, créez un point de contrôle pour pouvoir revenir à une version que vous aurez nommée.

Si vous déposez un clip sur la ligne Master ou dans l’espace vide en dessous, TayPE crée une piste juste au-dessus du Master et y place le clip. Maintenez Option pendant le glissement pour y copier le clip. Une seule annulation supprime la nouvelle piste et annule le déplacement ou la copie. Si la bobine a atteint sa limite de pistes, TayPE vous avertit et laisse les clips en place.

## Exporter Main au format AAF

Choisissez **File → Export → Export AAF...** et enregistrez le fichier. TayPE exporte le montage audio de Main, même si un autre Cut est ouvert. Un seul fichier AAF regroupe les sources audio mono et stéréo en PCM 24 bits à 48 kHz, avec les poignées disponibles de part et d’autre des points de montage. Pour les clips audio issus du MIDI, TayPE utilise les rendus WAV existants. Pro Tools et TayPE peuvent rétablir les clips désactivés en les laissant en sourdine. Logic Pro peut laisser des blancs à leur place. Si un clip désactivé en chevauche un autre sur la même piste d’export, TayPE l’omet et le signale dans **Tools → Session Log**. Il en va de même si le fichier source d’un clip en sourdine qui en chevauche un autre est introuvable. Le journal recense aussi les régions de Cut omises et les chevauchements qui ont fait l’objet d’un rendu. Les clips de part et d’autre d’un tel rendu restent modifiables. Un fondu enchaîné entre un clip mono et un clip stéréo conserve sa courbe d’origine sur les deux pistes d’export.

Le fichier AAF contient :

* le nom et l’ordre des pistes ;
* le nom, la position, les points de début et de fin, le gain et les fondus des clips ;
* le volume des pistes et son automation ;
* le panoramique des pistes mono et son automation.

Le fichier AAF ne contient pas :

* les plug-ins, les inserts matériels, les préamplis, la sommation NAM et les traitements des tranches de console ;
* les départs et le routage des pistes vers les bus et les sorties ;
* le panoramique des pistes stéréo, que le journal répertorie ;
* les états Mute et Solo des pistes ;
* les notes MIDI et les instruments ;
* les pistes archivées et le Master.

## Importer un fichier AAF dans une nouvelle bobine

Choisissez **File → Import → Import AAF...**, sélectionnez le fichier AAF, puis choisissez un nom et un emplacement pour la nouvelle bobine. TayPE importe l’arrangement audio dans Main et enregistre les sources mono et stéréo intégrées sous forme de fichiers WAV 24 bits à 48 kHz dans la bobine. TayPE rétablit les clips signalés comme désactivés au format AAF d’Avid. Vous pouvez les réactiver dans la timeline pour entendre l’audio d’origine. Si le fichier AAF contient le volume et le panoramique des pistes ainsi que leur automation, TayPE les importe aussi. Les plug-ins, départs, bus et routages de la table de mixage ne sont pas importés. Consultez **Tools → Session Log** pour connaître les médias externes ignorés, les pistes non prises en charge et les réglages déjà appliqués au rendu audio.

## Où trouver les stems exportés

Lorsque vous sélectionnez **Stems**, chaque export (print) dispose de son propre dossier numéroté dans le dossier des exports de la bobine. Print Marker Ranges en crée un par plage. Si vous sélectionnez aussi **Master**, le master se trouve à la racine de ce dossier. Le sous-dossier `stems` contient les stems et leurs copies converties, ainsi qu’un dossier `reports` contenant le rapport d’export. Vous pouvez ainsi faire glisser tous les stems en une seule fois depuis le Finder. Le nom de chaque fichier commence par celui du dossier d’export pour que vous puissiez retrouver son origine. Un numéro suit ce nom afin que le Finder affiche les stems dans l’ordre d’export, par exemple `My Reel-Stems-v01-01-Bass.wav`, puis `My Reel-Stems-v01-02-Keys.wav`. Dans chaque dossier d’export, la numérotation reprend à 01. Les stems exportés simultanément sont numérotés dans l’ordre des pistes. Avec JD's Law ou Seldon's Law, TayPE les exporte un par un et les numérote dans l’ordre d’export. Seldon's Law place également The Mule dans le dossier `stems`, à la suite du dernier stem, et conserve une copie de chaque stem avant ajustement dans le dossier `stems`, sous `raw`.

Si une piste est inaudible parce que sa sortie est sur **Off** ou qu’elle est dirigée vers un bus archivé ou réglé sur Off, elle ne figure pas dans **Choose Stems**. Si vous l’aviez retenue pour un export précédent, TayPE la conserve dans votre sélection, mais l’exclut de l’export. Le rapport d’export la nomme, le statut de l’export passe donc à **Completed with issues** et **Tools → Session Log** en précise la raison. Si aucun des stems choisis n’est audible, l’export ne démarre pas et TayPE vous explique pourquoi.

## Le rapport d’export

À la fin de chaque export, TayPE enregistre un rapport, que l’export ait abouti, échoué ou été annulé, ou que vous ayez quitté TayPE en cours d’export. Seul un export qui n’a pas pu démarrer du tout ne produit aucun rapport. Un message en indique la raison. Le rapport consacre une ligne à chacun des fichiers demandés, avec le nom qui figure dans le dossier d’export (par exemple `stems/My Reel-Stems-v01-01-Bass.wav`), et précise si le fichier est complet. Chaque problème rencontré est décrit en clair sur une ligne distincte. Pour un export de stems, ouvrez le dossier `stems`, puis le sous-dossier `reports` pour trouver le rapport. Pour les autres exports, le rapport se trouve à côté du fichier et porte le même nom, avec la terminaison `.print-report.txt`. Un export lancé par MCP enregistre lui aussi un rapport, sans ouvrir de fenêtre.

À la fin de l’export, le Finder affiche les fichiers créés, que l’export ait abouti, échoué ou été annulé.

Le rapport commence par le statut de l’export :

* **Completed** : tous les fichiers sont complets et aucun problème n’est survenu. TayPE se contente d’afficher les fichiers dans le Finder.
* **Completed with issues** : tous les fichiers sont complets, mais un problème a affecté l’audio. Par exemple, l’export s’est fait sans un plug-in à l’arrêt, un plug-in ou un préampli NAM a pris du retard, un export hors ligne n’a pas pu utiliser NAM Quality ou lire un couloir d’automation, le disque n’a pas suivi la cadence d’un export en temps réel ou TayPE n’a pas pu rétablir le traitement en temps réel après un export hors ligne. Ce statut s’applique aussi si, avec Seldon's Law, la somme des stems et de The Mule ne reproduit pas le master avec la précision visée, ou si TayPE n’a pas pu supprimer les fichiers de travail.
* **Failed** : il manque un fichier ou une copie convertie que vous aviez demandée, un fichier ou une copie n’a pas été écrit en entier, ou une partie d’un lot n’a jamais été exportée. Avec Seldon's Law, l’export échoue aussi si TayPE n’a pas pu ajuster un ensemble de stems au master. Le rapport en donne la raison.
* **Cancelled** : vous avez annulé l’export, vous avez appuyé sur Stop au cours d’un export hors ligne (y compris pendant l’ajustement des stems par Seldon's Law) ou d’un export en temps réel avec Print Marker Ranges ou JD's Law, ou vous avez quitté TayPE en cours d’export.

Avec Print Mix ou Print Loop en temps réel et sans JD's Law, Stop n’annule pas l’export. Celui-ci se termine à cet instant et TayPE conserve ce qu’il a déjà enregistré.

Chaque WAV complet est converti aux formats demandés (FLAC, AAC ou MP3), même en cas d’échec ou d’annulation de l’export. Chaque copie figure sous son WAV dans le rapport. Un WAV interrompu avant la fin n’est pas converti. Si TayPE ne peut pas créer une copie, il conserve le WAV à son emplacement et le signale dans le rapport. Si vous quittez TayPE en cours d’export, aucune conversion n’a lieu. Si vous le quittez pendant les conversions, TayPE supprime la copie en cours, conserve le WAV et indique dans le rapport quelles copies n’ont pas été réalisées.

Quelle que soit la façon dont l’export se termine, les fichiers déjà écrits sont conservés. Un WAV interrompu avant la fin reste à son emplacement et figure comme incomplet dans le rapport. Un fichier qui n’a reçu aucune donnée audio est supprimé et le rapport le signale comme non créé. Un export en temps réel interrompu avant de recevoir la moindre donnée audio ne crée aucun fichier et signale un échec. En revanche, un fichier qui ne contient que du silence sur toute la durée prévue est complet. TayPE se fonde sur la durée et jamais sur le contenu. Si la création d’une copie MP3, M4A ou FLAC ne peut pas aller à son terme, la copie inachevée est supprimée et le WAV conservé.

Si l’export ne se termine pas par **Completed**, la fenêtre **Print Report** affiche le rapport une fois les éventuelles conversions terminées. En cas d’échec d’un export en temps réel, un message remplace cette fenêtre, précise quel export a échoué et vous renvoie à **Tools → Session Log**. Si vous avez quitté TayPE en cours d’export, rien ne s’ouvre. **Copy** copie le rapport et **Reveal File** affiche le fichier du rapport dans le Finder. Une fois le rapport lu, appuyez sur Échap ou fermez la fenêtre. **Tools → Session Log** donne le détail de chaque ligne. Si le rapport lui-même n’a pas pu être enregistré, la fenêtre vous en avertit.

## Exporter les stems avec leurs effets grâce à JD's Law

Dans la fenêtre d’export de Print Mix, Print Loop ou Print Marker Ranges, sélectionnez **Stems**, choisissez les pistes ou les bus voulus, puis activez **JD's Law**. TayPE exporte chaque stem sélectionné séparément en faisant passer son signal par les bus en aval et par le master. Vous obtenez ainsi le résultat des traitements de mixage en aval, au-delà du simple signal post-fader. Quand vous sélectionnez un bus, le stem comprend les pistes qui l’alimentent ainsi que leurs départs vers les retours d’effets partagés. Pendant cette passe, ces retours ne traitent que le son provenant des pistes de ce bus. Les autres pistes qui alimentent le même retour n’y contribuent pas. Une piste qui pilote l’entrée latérale (sidechain) d’un plug-in continue de le faire même si elle ne fait pas partie du stem, si elle est coupée ou si elle alimente un bus coupé ou dont le bouton MON est désactivé. Son propre signal reste absent du stem.

Dans **Choose Stems**, **Select All Shown** sélectionne toutes les pistes et tous les bus affichés par le filtre actif. Une fois tous ces éléments sélectionnés, le bouton devient **Deselect All Shown**. Le changement de filtre conserve les sélections que le nouveau filtre masque.

Avant de s’ouvrir, la fenêtre d’export masque les fenêtres de plug-ins visibles. À sa fermeture, TayPE réaffiche ces fenêtres dans le même ordre. Les plug-ins déjà masqués avec Option+P le restent.

Les pistes et les bus coupés le restent. Si vous avez aussi sélectionné **Master**, TayPE exporte d’abord une fois le mixage complet habituel, puis les stems avec leurs effets. En mode Live, chaque passe est lue en temps réel. En mode Offline, les mêmes passes s’effectuent sans envoyer de son aux enceintes. Quand l’export se termine ou que vous l’annulez, TayPE rétablit les solos tels qu’ils étaient au départ. Si un export avec JD's Law échoue, est annulé ou arrêté, ou si vous quittez TayPE en cours de route, les fichiers déjà écrits au fil des passes restent dans le dossier d’export.
En mode Live, chaque passe attend l’arrêt complet de la précédente pour démarrer. Si une passe ne peut pas démarrer, par exemple parce que la lecture est refusée, que le fichier ne peut pas être ouvert ou que JD's Law n’arrive pas à isoler le stem, TayPE indique dans le rapport d’export la passe concernée et la raison, puis passe à la suivante. Avec Print Marker Ranges, si TayPE ne peut pas créer le dossier d’une plage, il nomme cette plage, la saute et exporte les autres. Comme une passe manque, l’export porte le statut **Failed**. En cas d’échec en mode Live, un message remplace la fenêtre du rapport. Ouvrez le rapport enregistré pour connaître les noms des éléments concernés. Si vous appuyez sur Stop pendant un export avec JD's Law en mode Live, TayPE conserve la passe interrompue et termine l’export avec le statut **Cancelled**.
Si une passe hors ligne se termine mais que TayPE ne parvient pas à rétablir le traitement en temps réel, il conserve et convertit les fichiers terminés, puis renonce aux passes restantes. Le rapport d’export précise ce qui n’a pas pu être rétabli.

## Retrouver le son du master en additionnant les stems avec Seldon's Law

Avec JD's Law, chaque stem passe seul par le master. Il ne subit donc que le traitement qu’il déclenche à lui seul. Or, dans le mixage complet, le compresseur et le limiteur du master réagissent à tous les signaux à la fois. Seldon's Law mesure l’effet du mixage complet sur chaque stem au niveau du master et l’intègre à ce stem. Les stems conservent ainsi le son du master et, lus ensemble avec The Mule, le reconstituent.

Dans la fenêtre d’export de Print Mix, Print Loop ou Print Marker Ranges, choisissez **Offline** et **Stems**, puis activez **Seldon's Law**. Cette option est désactivée à chaque ouverture de la fenêtre et se désactive si vous passez en mode **Live**. JD's Law et Seldon's Law s’utilisent séparément. Activer l’une de ces options désactive l’autre.

Seldon's Law détermine les stems à partir de votre routage. Chaque piste ou bus qui alimente le master et par lequel passent des clips en lecture constitue un stem. Les pistes dirigées vers un bus font partie du stem de ce bus. Un bus qui ne reçoit que des départs, par exemple un retour de réverbération ou de délai, ne constitue pas un stem distinct. Chaque stem en intègre sa part. Un bus coupé et les pistes qui l’alimentent sont exclus. Un bus dont MON est désactivé ne contribue que par ses propres clips. **Choose Stems** affiche les stems que Seldon's Law va exporter, mais vous ne pouvez pas modifier cette sélection tant que l’option est active. Désactivez-la pour retrouver votre propre sélection et la modifier à votre guise.

Certains routages ne permettent pas de séparer les stems de cette façon. La fenêtre d’export indique alors la raison et les pistes ou bus concernés, et **Export** reste indisponible :

* un bus dirigé vers le master reçoit à la fois des départs et le signal de pistes routées vers lui, ou reçoit des départs et contient ses propres clips ;
* un bus situé dans un bus de groupe reçoit des départs provenant de pistes extérieures à ce groupe ;
* le master est coupé ou ne reçoit aucun signal ;
* une piste dont le signal parvient au master n’appartient à aucun stem.

TayPE exporte d’abord le master, puis chaque stem, et ajuste ensuite les stems au master. Pendant l’ajustement, le bandeau affiche « Seldon's Law: matching the stems to the master » et la progression de l’opération. La lecture et l’enregistrement restent indisponibles jusqu’à la fin. Appuyez sur Stop pour annuler l’export. Les stems déjà ajustés sont tout de même enregistrés, de même que le master si vous avez sélectionné **Master**, et l’export porte le statut **Cancelled**. Si une passe ne peut pas être exportée, TayPE la signale dans le rapport et effectue les autres passes. Les stems de l’ensemble auquel appartient la passe manquante ne peuvent pas être ajustés et l’export porte donc le statut **Failed**.

Le dossier `stems` contient :

* les stems ajustés et **The Mule**, numéroté à la suite du dernier stem (par exemple `…-03-themule.wav` après deux stems). The Mule contient ce qui ne peut être attribué à aucun stem et ne contient normalement que du silence. Gardez-le avec les stems : c’est seulement en l’ajoutant à leur somme que vous retrouvez le master. Ces fichiers sont enregistrés en WAV 24 bits et convertis dans les formats choisis.
* un dossier `raw` contenant chaque stem brut, tel qu’il était avant ajustement. Son nom reprend celui du stem avec le suffixe `-raw` (par exemple `…-01-Bass-raw.wav`). Ces fichiers WAV 32 bits à virgule flottante sont toujours conservés au format WAV et ne sont jamais convertis. Ils figurent dans le rapport d’export sous « Raw stems before Seldon's Law (kept as WAV) ».

TayPE exporte toujours le master, car il en a besoin pour l’ajustement, mais ne le conserve que si **Master** est sélectionné. Il place ses fichiers de travail dans un dossier masqué `.seldon-work` à l’intérieur du dossier d’export et le supprime à la fin. Si la suppression échoue, le rapport d’export indique le nom du dossier, que vous pouvez supprimer vous-même, et l’export porte le statut **Completed with issues**. Le rapport indique aussi si l’écart entre le master et la somme des stems et de The Mule dépasse le seuil visé de -100 dBFS.

## Conserver les fins d’effets à l’export

L’option **Print tails** est activée par défaut dans la fenêtre d’export. TayPE mémorise votre choix pour toutes les bobines, même si vous annulez. Il s’applique à Print Mix, Print Loop et Print Marker Ranges en mode Live et Offline, y compris aux fichiers master, aux stems et aux exports avec JD’s Law.

Lorsque cette option est activée, TayPE poursuit l’export après le point de fin jusqu’à ce que le niveau sonore descende sous -80 dB, pendant 30 secondes au maximum. Vous conservez ainsi la fin d’une réverbération ou les dernières répétitions d’un délai. Pour Loop, le point de fin correspond à la borne droite de la boucle. Pour Marker Ranges, il correspond à la fin de la plage. Pour Mix, il se situe une seconde après la fin du dernier clip audible, ou à la borne droite de la boucle si vous l’avez placée plus loin.

Désactivez cette option pour obtenir une fin précise, sans fondu ni prolongement. Mix s’arrête à la fin du dernier clip, en excluant les pistes archivées et celles qui restent coupées pendant tout l’export (une piste coupée dont l’automation Mute rétablit le son est prise en compte). Loop s’arrête à la borne droite et Marker Ranges à la fin de chaque plage. Mix n’ajoute alors aucune seconde supplémentaire et ne se prolonge pas jusqu’à une éventuelle borne de boucle plus éloignée.

## Suréchantillonnage des plug-ins hors ligne

Choisissez **Offline** dans la fenêtre d’export de Print Mix, Print Loop ou Print Marker Ranges pour afficher **use 4x plugin oversampling**. Si vous cochez cette option, TayPE traite chaque série continue de plug-ins d’effets audio à 192 kHz, puis ramène l’audio aux 48 kHz de son moteur. Ce réglage s’applique aussi aux stems hors ligne et aux passes de JD’s Law. Les effets audio compatibles MIDI sont inclus. Les instruments, la gestion du matériel et les traitements intégrés de ToTaype restent inchangés. La fréquence d’échantillonnage du fichier de sortie ne change pas.

TayPE mémorise ce choix pour toutes les bobines, même si vous annulez dans la boîte de dialogue. La case est masquée en mode Live. Elle n’a aucun effet sur les exports en temps réel, la lecture ou les prises de son. Le suréchantillonnage peut atténuer le repliement de spectre produit par les plug-ins non linéaires. Il ne sollicite davantage le processeur que pendant l’export hors ligne.

## Suréchantillonnage des plug-ins lors de la consolidation

L’option **Preferences → General → use 4x plugin oversampling for bounce** traite chaque série continue de plug-ins d’effets audio à 192 kHz lors des opérations **Bounce Clips to Stem** et **Bounce Tracks to Stem**. Elle utilise le même suréchantillonnage 4x que l’export hors ligne. Le fichier obtenu par consolidation (bounce) reste à 48 kHz.

Ce réglage est mémorisé pour toutes les bobines, indépendamment de celui de la fenêtre Print. Il est désactivé par défaut. Il n’a aucun effet sur le rendu des synthés, l’aplatissement d’un montage de prises, Bounce External, la lecture ou les prises de son.

## Si un export en temps réel ne peut pas démarrer

Si un export en mode Live ne peut pas démarrer, aucun fichier n’est produit et TayPE affiche un seul message qui en explique la raison : création du dossier d’export impossible, échec du démarrage de la lecture ou de la passe d’export. Si une passe d’un export en mode Live avec Print Marker Ranges ou JD's Law ne peut pas démarrer, TayPE indique dans le rapport d’export la passe concernée et la raison, puis passe à la suivante. Pour un export de stems en temps réel, TayPE ouvre tous les fichiers des stems avant de lancer la lecture. Il suffit que l’ouverture d’un seul de ces fichiers échoue pour que rien ne soit exporté. **Tools → Session Log** en donne la raison. Le journal précise le nom du fichier du stem et sa piste, ou indique quel dossier n’a pas pu être créé et pourquoi.

## Pendant un export hors ligne

De la première passe à la fin d’un export hors ligne, y compris pendant l’ajustement des stems par Seldon's Law, la lecture et l’enregistrement sont indisponibles. Si vous actionnez Play ou Record depuis le transport, le clavier ou MCP, le transport vous en avertit et l’export se poursuit. Appuyez sur Stop pour annuler l’export. Pendant une passe, le transport indique qu’une lecture est en cours. La barre d’espace arrête donc la passe et annule l’export, tout comme Stop. Seul un export en mode Live donne lieu à une lecture audible.

## Si l’écriture d’un fichier échoue pendant un export hors ligne

Lors d’un export hors ligne, TayPE écrit chaque fichier indépendamment des autres. S’il ne peut pas ouvrir un fichier ou si le disque n’accepte aucune donnée audio pour ce fichier pendant 30 secondes, TayPE abandonne l’écriture du fichier concerné et termine l’export des autres. Le rapport d’export signale le fichier comme non créé ou incomplet. L’export porte donc le statut **Failed**. **Tools → Session Log** indique le fichier concerné et la raison. L’export ne s’interrompt avant la fin que si l’écriture est impossible pour tous les fichiers. Quelle que soit l’issue de l’export hors ligne, les fichiers déjà écrits restent à leur emplacement, y compris les fichiers incomplets. En revanche, **Bounce Clips to Stem**, **Bounce Tracks to Stem** et l’aplatissement d’un bus de comping échouent toujours si leur fichier ne peut pas être écrit. La bobine reste alors inchangée.

## Plug-ins à l’arrêt lors d’un export ou d’une consolidation

Un plug-in à l’arrêt qui doit être rechargé apparaît en rouge dans son emplacement d’insert. La section [Emplacements d’insert](../channel-strip/inserts.md) explique pourquoi et comment y remédier. Print Mix, Print Loop et Print Marker Ranges poursuivent l’export en mode Live comme en mode Offline, y compris pour les stems et avec JD's Law. Un effet à l’arrêt laisse passer son signal d’entrée tel quel et l’automation qui lui est destinée n’est pas appliquée. À la fin de l’export, le statut est **Completed with issues**. Le rapport d’export nomme chaque plug-in à l’arrêt et sa piste, tout comme **Tools → Session Log**. En mode Offline, TayPE consigne aussi, une fois par passe, chaque couloir d’automation qui n’a pas pu atteindre un plug-in à l’arrêt, puis poursuit l’export.

**Bounce Clips to Stem**, **Bounce Tracks to Stem** et l’aplatissement d’un bus de comping remplacent de l’audio dans la bobine. Ces opérations échouent donc si un plug-in à l’arrêt sur le trajet du signal devait être ignoré dans le rendu. TayPE identifie le plug-in ou indique combien sont concernés, laisse la bobine inchangée et vous invite à recharger ou supprimer le plug-in avant de réessayer. Seuls les plug-ins traversés par le signal à consolider entrent en ligne de compte. Un plug-in à l’arrêt sur le Master n’empêche pas la consolidation en stem. De même, un plug-in à l’arrêt sur le bus de comping lui-même n’empêche pas son aplatissement. Dans les deux cas, le signal est prélevé avant ces plug-ins.

**Bounce External** laisse la bobine intacte et se poursuit donc comme un export. TayPE écrit le fichier en remplaçant le signal traité par le signal d’entrée de l’effet à l’arrêt. Un avertissement unique précise le nom du plug-in ou le nombre de plug-ins concernés, et **Tools → Session Log** les nomme tous.

## Consolider des pistes inaudibles

Une piste est inaudible si sa sortie est sur **Off** ou si elle est dirigée vers un bus archivé ou réglé sur Off. **Bounce Clips to Stem** et **Bounce External** refusent de consolider les clips d’une telle piste. TayPE nomme la piste ou indique combien sont concernées, avec la liste dans **Tools → Session Log**, et ne change rien. **Bounce Tracks to Stem** refuse de la même façon si aucune des pistes choisies n’est audible. Si vous n’entendez rien parce que les pistes sont coupées ou vides, TayPE affiche « Nothing in the chosen tracks is heard, so there is nothing to bounce. » (Aucun son ne provient des pistes choisies, il n’y a donc rien à consolider.)

## Quand les plug-ins ou NAM prennent du retard à l’export

L’export hors ligne se poursuit même si un plug-in ou NAM prend du retard. Si un plug-in ne termine pas à temps le traitement d’un passage, TayPE utilise son signal d’entrée pour ce passage. Si un plug-in ne répond plus, TayPE attend 30 secondes, puis exporte le reste sans lui ni les autres plug-ins qui partagent sa file de traitement. Le rapport d’export indique quel plug-in a cessé de répondre et nomme tous ceux qui ont été écartés uniquement parce qu’ils partagent cette file. Si un plug-in est indisponible, par exemple parce que son processus isolé s’est arrêté, TayPE utilise son signal d’entrée et indique le nom du plug-in dans le rapport. TayPE procède de même si un préampli ou un étage de sommation (NAM, Modern, ToTaype ou MD510) cesse de répondre. À partir de cet instant, les pistes concernées sont exportées sans ce préampli ou cette sommation. L’export se poursuit jusqu’au bout avec le statut **Completed with issues**. Le rapport d’export indique chaque plug-in et sa piste, ainsi que chaque piste exportée sans son préampli ou sa sommation, en précisant le mode. Vous trouverez les détails dans **Tools → Session Log**.

Si un préampli ou un étage de sommation que TayPE a écarté travaille encore à la fin de l’export, TayPE lui accorde jusqu’à 30 secondes supplémentaires avant la reprise de la lecture. Si le traitement ne se termine pas, TayPE affiche **Audio Engine Offline**. La lecture, l’enregistrement, l’écoute, l’export, la consolidation, le montage et la modification des réglages audio restent indisponibles jusqu’à la fin du traitement. Chaque commande vous en indique la raison. Une fois le traitement terminé, la première de ces commandes que vous utilisez rétablit la lecture.

**Bounce Clips to Stem**, **Bounce Tracks to Stem** et l’aplatissement d’un bus de comping échouent toujours lorsqu’un plug-in prend du retard et laissent la bobine intacte.

Les instruments ne jouent jamais pendant un export, en mode Live ou Offline, ni pendant une consolidation ou l’aplatissement d’un montage de prises. Les clips enregistrés sur une piste d’instrument s’exportent et se consolident normalement.

## Autres opérations dans la timeline

* [Automation](automation.md) : afficher, modifier et enregistrer les mouvements de volume, de panoramique ou de largeur stéréo.
* [Varispeed](varispeed.md) : répéter ou enregistrer à une vitesse de lecture différente sans modifier la hauteur des sons.
* [Vidéo de référence](video-reference.md) : synchroniser une vidéo de référence avec la bobine pour composer à l’image.
