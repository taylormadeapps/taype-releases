# Enregistrement

## Armer les pistes

Choisissez une entrée, activez l’écoute si nécessaire, puis armez la piste. Les pistes armées enregistrent dès que vous lancez une passe.

## Alerte en cas de risque de larsen

Si le niveau moyen de sortie atteint ou dépasse le niveau maximal numérique pendant environ une seconde alors que l’écoute d’une piste est activée, TayPE soupçonne une boucle de rétroaction. Il désactive **MON** sur toutes les pistes et tous les bus de comping et affiche « Possible feedback detected. Input monitoring was disabled on all tracks. » L’état de **MON** sur les bus ordinaires ne change pas. Une lecture à fort volume avec de brèves crêtes ne déclenche pas l’alerte.

Pour rétablir l’écoute :

1. Baissez le volume de vos enceintes ou passez au casque.
2. Vérifiez qu’aucun micro ne capte le son des enceintes et qu’aucune sortie n’est renvoyée vers une entrée que vous écoutez.
3. Réactivez **MON** sur une piste à la fois.

## Clip fantôme

Pendant l’enregistrement, un clip provisoire se dessine en temps réel. Le clip définitif ne le remplace qu’une fois la prise sauvegardée en toute sécurité.

## Prises audio et prises d’instrument

Les pistes audio enregistrent le signal de l’entrée audio. Selon leur configuration, les pistes d’instrument peuvent enregistrer du MIDI et en effectuer le rendu via l’instrument. Les bus de comping configurés à cet effet peuvent enregistrer la sortie d’un instrument partagé sur des pistes de prises distinctes, appelées pistes enfants.

TayPE enregistre votre jeu : notes, vélocité, pitch bend, contrôleurs et pédale de sustain. Il n’enregistre pas les messages SysEx. Les données propres à un appareil, comme le transfert des réglages d’un son de synthétiseur, ne sont donc ni enregistrées dans la prise ni transmises aux plug-ins d’instrument. Le moniteur MIDI affiche tout de même les messages SysEx reçus pour que vous puissiez vérifier qu’un appareil communique.

Les nouvelles pistes enfants d’un groupe de comping reprennent le nom du bus suivi d’un numéro croissant, par exemple `Lead Vocal - 1`, `Lead Vocal - 2` et `Lead Vocal - 3`.

## Déroulement et calage des prises

Choisissez la durée du décompte dans **Transport > Count-In** : **Off** (désactivé), **1 bar** (une mesure), **2 bars** ou **4 bars**. Vous pouvez également faire un clic droit sur le bouton du métronome dans le transport. Les mêmes durées sont proposées sous **Pre-roll**.

Le décompte, la prélecture (pre-roll), les points d’entrée et de sortie d’enregistrement (punch), la boucle et le mode d’enregistrement déterminent le début et la fin de la prise. Pendant une prise, TayPE bloque les modifications de la timeline qui changeraient la structure de la bobine.

En 4/4, un décompte de deux mesures fait entendre huit clics complets avant le début de l’enregistrement, premier temps compris, même si le décompte se situe avant le point zéro de la bobine. Lorsque le varispeed est activé, les clics suivent la vitesse de lecture.

Si le décompte précède le point zéro de la timeline ou du Cut sélectionné, la tête de lecture reste immobile jusqu’à la fin de cette partie du décompte. L’écoute en direct reste active avant le départ du transport et pendant toute la durée du décompte et de la prélecture. L’audio reçu pendant le décompte à l’arrêt n’entre pas dans la prise. Celle-ci démarre exactement au point d’entrée, sans perdre le premier temps. Si la durée du décompte dépasse le temps qui sépare le point zéro du début d’enregistrement choisi, le décompte commence avant zéro, la bande défile en prélecture à partir de zéro et la prise commence à la position initiale de la tête de lecture. Pendant une prélecture ordinaire où la bande défile, seul le son reçu à partir du point d’entrée exact est conservé, là aussi.

Pour les prises d’instrument, TayPE tient compte des 250 ms de MIDI qui précèdent le point d’entrée. Si vous jouez une note un peu en avance et qu’elle sonne encore au début de la prise, TayPE cale le début de cette note sur le début du clip MIDI associé. Les notes terminées avant le point d’entrée sont exclues.

Vous pouvez activer ou désactiver le métronome dans le transport. Sa pulsation suit le dénominateur de la signature rythmique : à la blanche en `2/2`, à la noire en `4/4`, à la croche en `8/8` et à la double croche pour les mesures en `/16`. Le niveau du clic se règle globalement dans **Audio Preferences**, de **-60 dB** à **0 dB**. Pour le rendre totalement silencieux, désactivez le métronome.

La commande Lecture/Pause est bloquée pendant l’enregistrement. Terminez la prise avec **Record** ou **Stop**.

À la fin d’une passe, TayPE cesse d’accepter les nouvelles données en entrée, termine le traitement du son déjà reçu, puis sauvegarde la prise. L’audio et le MIDI se terminent ensemble. Rien de ce qui suit l’arrêt n’est inclus.

TayPE finit de sauvegarder la prise en cours avant de revenir au point de départ, de sortir de l’enregistrement, de lancer une nouvelle passe Do-Over, de faire passer Sooper-Looper à la piste suivante ou d’exécuter une commande de synchronisation externe. Si vous appuyez à nouveau sur **Record** ou **Stop** pendant la sauvegarde, votre premier choix reste valable. Si vous abandonnez la prise en mode Do-Over, le transport revient au début de la passe et s’y arrête. Il ne supprime aucun clip et ne lance pas de nouvelle passe.

Si TayPE ne peut pas terminer la sauvegarde en toute sécurité, il affiche **Recording Recovery** et conserve ce que vous avez enregistré. **Retry** permet de reprendre la sauvegarde de cette même prise lorsqu’une nouvelle tentative est possible sans risque. **Keep Retained** ferme la boîte de dialogue sans rien modifier ni supprimer. Un avertissement reste affiché. Appuyez sur Record ou Stop pour retrouver les options. **Discard Take…** n’apparaît que si l’abandon de la prise est possible sans risque pour le reste de la session. Cette commande vous demande confirmation avant de supprimer définitivement l’enregistrement.

Tant que la prise n’est pas sauvegardée ou que vous ne l’avez pas abandonnée, TayPE n’exécute pas l’action en attente, qu’il s’agisse de Return, Punch, Do-Over, Sooper-Looper ou d’une commande de synchronisation externe. Vous ne pouvez pas non plus lancer un nouvel enregistrement ni fermer la bobine. Lorsque vous abandonnez une prise, TayPE le confirme par le message « The retained recording was discarded. »

Si vous quittez TayPE pendant un enregistrement, il sauvegarde d’abord la prise. S’il ne peut pas la sauvegarder, il reste ouvert, conserve votre enregistrement et affiche un avertissement ou, si vous devez prendre une décision, **Recording Recovery**. Si le rendu de la prise est encore en cours, TayPE reste ouvert et vous demande de patienter. Quittez à nouveau l’application une fois le rendu terminé.

Si TayPE plante pendant une prise, rouvrez la même bobine. TayPE déplace l’audio qu’il avait déjà écrit dans le dossier **Recovered Takes** de la bobine et affiche un message. La prise n’est pas placée sur la timeline. Pour l’utiliser, choisissez **File > Manage Reel > Reveal Reel in Finder**. Faites un clic droit sur la bobine, choisissez **Show Package Contents** (Afficher le contenu du paquet), ouvrez **media**, puis **Recovered Takes** et faites glisser le fichier sur une piste.

Faites un clic droit sur **Stop** pour choisir le mode d’arrêt (**Record Stop Mode**) : Return, Punch ou Do-Over. Faites un clic droit sur **Record** pour choisir le mode d’enregistrement (**Record Mode**) : Auto Punch, Comp, Dub ou Sooper-Looper. La boucle (Loop) s’active séparément. **Transport > Discard Incomplete Takes** est une préférence globale, activée par défaut.

**Auto Punch** enregistre de façon linéaire. Si Loop est activé, les bornes de boucle définissent une seule plage d’enregistrement.

**Comp** crée toujours un historique de prises sur les pistes audio ou d’instrument ordinaires qui le permettent. Sans boucle, la prise linéaire rejoint une piste enfant à l’arrêt de l’enregistrement. Avec Loop activé, chaque tour terminé apparaît dans l’historique de comping et TayPE active le dernier tour complet. Si **Discard Incomplete Takes** est activé et que vous vous arrêtez en cours de tour suivant, ce tour incomplet est écarté. Désactivez l’option pour le conserver en sourdine dans l’historique. Si vous vous arrêtez dès le premier tour, avant le premier retour en début de boucle, TayPE conserve toujours cette prise partielle et la laisse active.

Lorsque vous sauvegardez votre première prise Comp sur une piste ordinaire, cette piste devient la piste parente du groupe de comping. Si la piste contient déjà des clips dans la plage enregistrée, TayPE les scinde aux limites de la plage et déplace les parties comprises dans cette plage vers la première piste enfant. Le contenu situé hors de la plage reste sur la piste parente et le nouvel enregistrement va sur la piste enfant suivante. Avec Loop activé, la plage correspond aux bornes de boucle. Sans boucle, elle correspond à la durée de la prise. TayPE applique ses courts fondus anticlic habituels aux points de coupe.

Un nouveau tour d’enregistrement ne commence que lorsque le transport passe de la borne droite de la boucle à la borne gauche. Ni le décompte, ni la prélecture, ni un tour d’écoute, ni un déplacement manuel du transport ne déclenchent un nouveau tour.

L’audio s’enregistre toujours en temps réel. Les points de punch, les tours de boucle et le MIDI enregistré suivent la timeline de la bobine. TayPE verrouille le réglage du varispeed au début de la passe et l’applique à tout ce que vous enregistrez pendant cette passe.

En mode Dub, les éléments déjà actifs restent audibles pendant l’enregistrement, que Loop soit activé ou non. MON ne commande que l’écoute de l’entrée en direct. Les couches existantes et les tours Dub terminés restent audibles même si MON est désactivé. Le mode Comp sert à enregistrer plusieurs interprétations possibles et rend muettes les prises existantes du groupe pendant l’enregistrement. Le mode Dub sert à ajouter des parties en gardant les couches précédentes à l’écoute. Les autres pistes d’accompagnement continuent de jouer dans les deux modes.

Choisissez **Dub** pour superposer des prises. Sans boucle, la prise linéaire rejoint une piste enfant et porte la mention **Don't Comp**. Le contenu d’origine déplacé depuis la piste parente sur la plage du Dub reçoit aussi la mention Don't Comp. Le contenu qui reste sur la piste parente en dehors de la plage garde son statut ordinaire. Avec Loop activé, chaque tour terminé est immédiatement relu pendant que vous enregistrez le suivant. À l’arrêt, les tours terminés restent actifs sous le bus de comping, chacun sous forme de prise Don't Comp distincte. Si **Discard Incomplete Takes** est activé, le dernier tour incomplet est écarté dès lors qu’il y a eu au moins un tour complet. Désactivez cette option pour conserver la prise partielle comme couche active supplémentaire. Si vous vous arrêtez avant la fin du premier tour, la prise partielle est toujours conservée. Les clips déjà activés ou désactivés conservent leur état. Lors des montages ultérieurs, les prises Dub restent superposées. Retenir une autre prise pour le montage, la déplacer, la copier, la déposer, l’importer ou la redimensionner ne coupe pas automatiquement le son d’une prise Dub et ne la scinde pas. Coupez vous-même le son d’une prise Dub si vous ne souhaitez plus l’entendre.

Avec Loop activé, Dub garde la boucle en mémoire, dans la limite de 512 Mio pour l’ensemble des pistes armées. Une boucle plus longue, une vitesse de lecture plus lente ou un plus grand nombre de pistes armées nécessitent davantage de mémoire. Si la passe nécessite plus de 512 Mio, TayPE ne la lance pas et indique la quantité nécessaire. Raccourcissez la boucle ou armez moins de pistes. Enregistrer davantage de tours n’augmente pas la mémoire utilisée, même si l’enregistrement et l’historique des prises continuent de prendre de la place sur le disque.

Sur une piste d’instrument, chaque prise Comp ou Dub enregistrée en boucle ne contient que le MIDI joué pendant le tour correspondant. Dans les deux modes, ce MIDI reste calé sur l’audio du même tour, même si l’enregistrement démarre depuis une autre position du transport ou après un décompte. Modifier une prise ne révèle ni ne modifie les données MIDI d’une autre prise.

Le premier tour d’une passe Comp ou Dub en boucle bénéficie des 250 ms d’anticipation MIDI décrites plus haut. Aux retours en début de boucle suivants, cette durée passe à 50 ms dans les deux modes. Si une note commence moins de 50 ms avant le retour et se termine après celui-ci, TayPE place la note au début du clip MIDI du tour suivant. Une note qui finit au moment du retour ou avant celui-ci, ou qui commence au moins 50 ms avant le retour, reste uniquement dans le tour précédent.

Sooper-Looper exige que Loop soit activé, qu’au moins une piste soit armée, que la vue Automation soit fermée et que le varispeed soit désactivé ou réglé sur `1.0x`. Si l’une de ces conditions manque, TayPE affiche un avertissement et ne lance pas l’enregistrement.

Dans Sooper-Looper, le tour d’écoute entre deux passes d’instrument ne fait pas partie de la prise suivante. Le MIDI enregistré pendant chaque passe reste calé sur les bornes de boucle de cette passe. Sooper-Looper attend la sauvegarde de la prise en cours avant de passer à la suite, d’annuler ou de lancer la passe suivante.

Si un plug-in prend momentanément du retard pendant que vous écoutez un instrument en direct, TayPE lui transmet tout de même, dans l’ordre, chaque message de note, de contrôleur, d’expression et de relâchement. Un message retardé peut se faire entendre dès que le traitement redevient possible.

Lorsqu’une prise empiète sur le début ou la fin d’un clip existant, TayPE rogne l’ancien clip jusqu’au bord de la nouvelle prise et n’applique qu’un très court fondu anticlic, sans créer de long fondu enchaîné automatique. Un enregistrement à l’intérieur d’un clip scinde l’ancien clip de part et d’autre de la nouvelle prise. Si une prise recouvre entièrement un ancien clip, TayPE retire ce clip de la piste. Utilisez Annuler pour le retrouver. Pour conserver les deux interprétations, choisissez **Comp** ou **Dub** avant d’enregistrer.

## Enregistrer en synchronisation externe

TayPE peut suivre une autre station audionumérique ou un appareil qui transmet des messages MTC/MMC via MIDI. Pour configurer la synchronisation :

1. Ouvrez **Preferences > Sync**.
2. Sous **Sync Input**, choisissez l’entrée MIDI qui reçoit les messages MTC/MMC de l’appareil maître.
3. Activez **MTC/MMC Sync**. Cette option ne reste activée que si vous avez choisi une entrée.
4. Réglez **SMPTE Zero** sur le timecode du maître qui doit correspondre au point zéro du Cut sélectionné. La valeur par défaut est `01:00:00:00`.
5. Cliquez sur **SYNC** dans le transport. Cliquez à nouveau dessus pour cesser de suivre le maître.

Si **SYNC** n’apparaît pas, vérifiez que **MTC/MMC Sync** est activé et que **Transport > Sync Control** est coché.

Lorsque TayPE est asservi au MTC/MMC, une commande MMC Locate suivie d’un timecode qui défile peut déclencher la lecture ou l’enregistrement à la position correspondante. Pendant la lecture, MMC Pause arrête le transport. Une nouvelle commande de pause correspondante le relance à la dernière position synchronisée du timecode. À l’arrêt en mode asservi, la tête de lecture reste à la position d’arrêt synchronisée.

En synchronisation externe, TayPE enregistre sur les pistes que vous avez déjà armées. Il ne modifie pas leur armement et ignore les modes locaux Return, Punch et Do-Over.

Si le maître externe envoie une nouvelle commande Play, Stop ou Locate pendant que TayPE sauvegarde une prise, la commande la plus récente remplace toute commande précédente, y compris votre propre choix Record ou Stop. TayPE l’exécute une fois la prise sauvegardée ou abandonnée. Le point de fin de la prise enregistrée ne change pas.

Réglez **SMPTE Zero** dans les préférences de synchronisation si le système externe utilise une autre origine de timecode. Une courte prélecture avant le timecode choisi reste correctement calée sur la bobine.

En lecture locale comme en lecture asservie, le transport peut dépasser la fin du contenu connu et continuer sur de la bande vierge. En synchronisation externe, le maître décide des arrêts et des déplacements du transport.

Pendant la lecture, TayPE suit le MTC. En cas de dérive significative, il se recale immédiatement à la position correspondant au timecode.

## Routage des entrées et des sorties

Choisissez les entrées et les sorties depuis les en-têtes de piste ou les tranches. TayPE mémorise séparément les choix mono et stéréo pour que le routage reste adapté lorsque vous changez de format de canal.

Sur les pistes de bus, la mention **Sender** est purement indicative. Le routage vers le bus se règle au moyen des départs et des sorties.

## Armement et écoute automatiques

Record Follows Select arme la piste sélectionnée au fil de vos déplacements dans la bobine. Cela s’applique aux bus de comping, mais pas aux bus ordinaires. Sélectionner une piste enfant de comping ou l’un de ses clips arme le bus de comping dont elle dépend, sans désélectionner le clip que vous souhaitez monter. Auto Monitor s’applique aux mêmes pistes et maintient l’écoute des bus de comping armés comme celle des pistes d’enregistrement ordinaires. Armer un bus de comping doté d’un instrument active toujours l’écoute afin que vous puissiez jouer immédiatement, même si les deux préférences sont désactivées.

Aucune de ces deux fonctions ne modifie les médias enregistrés tant que vous n’avez pas lancé de prise.
