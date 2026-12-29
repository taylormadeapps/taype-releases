# Automation

L’automation permet d’enregistrer et de modifier au fil du temps les mouvements des commandes de mixage et des plug-ins. TayPE peut automatiser les commandes compatibles de la table de mixage et les paramètres que les plug-ins audio chargés déclarent automatisables.

## Vue Automation

Appuyez sur `A` pour afficher ou masquer la vue Automation. Le sélecteur du haut permet d’afficher le volume (Volume), le panoramique (Pan) ou la largeur stéréo (Width) sur toutes les pistes visibles. Chaque en-tête de piste possède aussi son propre sélecteur pour afficher un autre paramètre de la table de mixage ou d’un plug-in sur cette piste. La rubrique **Automated** répertorie les paramètres qui comportent déjà des points d’automation.

Utilisez le bouton `+` à côté du sélecteur d’une piste pour garder un autre paramètre visible dans un sous-couloir. Chaque sous-couloir dispose de son propre sélecteur de paramètre et d’un bouton `-`. Ce bouton masque le couloir sans supprimer l’automation. Ajoutez à nouveau le même paramètre pour retrouver ses points.

Chaque couloir possède aussi un bouton marche/arrêt semblable à ceux des sections de la tranche de console. Désactivez un couloir pour suspendre son automation sans rien supprimer. La commande revient à la valeur de mixage mémorisée, la courbe reste visible en grisé et vous pouvez toujours modifier ses points. L’état du bouton est propre à la bobine. Il s’applique à tous les Cuts et se retrouve à la réouverture de la bobine. Réactivez le couloir pour entendre à nouveau son automation telle que vous l’aviez laissée.

Pour réorganiser les pistes lorsque des sous-couloirs sont ouverts, commencez le glissement dans l’en-tête principal de la piste. Si vous déposez la piste sur l’un des sous-couloirs d’une autre piste, elle se place après cette dernière, quel que soit le nombre de sous-couloirs visibles.

La disposition des couloirs est propre à la bobine. Elle reste en place quand vous changez de Cut et quand vous rouvrez la bobine. Les points d’automation, eux, sont propres à chaque Cut. Un même couloir peut donc afficher des mouvements différents d’un Cut à l’autre.

L’échelle des valeurs des couloirs d’automation reste fixe pendant le défilement vertical. Si un couloir n’apparaît qu’en partie dans la fenêtre, le bord de la fenêtre en masque le reste sans comprimer l’affichage.

Si Grouped Track Controls est activé et que vous avez sélectionné plusieurs pistes, choisir un paramètre sur l’une d’elles affiche le paramètre équivalent sur toutes les autres qui en disposent. Les pistes dépourvues de cette commande de mixage, de cet insert ou du paramètre de plug-in correspondant conservent leur affichage. Seuls les couloirs visibles changent. Aucune automation n’est copiée ni modifiée. L’ajout, la modification ou la suppression d’un sous-couloir ne concerne que la piste en question.

Les couloirs d’un plug-in suivent l’instance du plug-in quand vous la déplacez vers un autre insert ou une autre piste. Si vous supprimez ou remplacez le plug-in, ses anciens couloirs restent intacts mais indisponibles. Ils ne se réaffectent pas au nouveau plug-in installé au même emplacement. Si TayPE ne parvient pas à obtenir une liste fiable des paramètres, le sélecteur indique que leur détection est indisponible.

Là où un effet dispose d’un couloir **Wet/Dry**, un instrument possède un couloir **Trim** qui règle son niveau de -144 dB à +12 dB, avec 0 dB au centre. Les instruments n’ont pas de couloir Wet/Dry. Un clip MIDI lit le signal audio issu de son dernier rendu. Le couloir Trim, comme le reste de l’automation de l’instrument, ne sera donc pris en compte qu’au prochain rendu. Pour refaire le rendu d’un clip, appuyez sur `A` pour quitter la vue Automation, sélectionnez le clip et appuyez sur `H`. Dans l’une ou l’autre vue, vous pouvez aussi sélectionner la piste par son en-tête et appuyer sur Command+Shift+H pour refaire le rendu de tous ses clips MIDI. Lors de la mise à niveau d’une bobine enregistrée avec TayPE 1.6.0b2 ou une version antérieure, le couloir Wet/Dry d’un instrument devient un couloir Trim qui restitue les mêmes niveaux.

Si un plug-in réorganise ses paramètres, TayPE les signale comme indisponibles et les détecte à nouveau une fois la lecture arrêtée. Il ne réutilise jamais un ancien numéro de paramètre dans la nouvelle configuration. Si le changement intervient pendant l’enregistrement de l’automation, TayPE rejette la passe.

La vue Automation modifie l’affichage de la timeline et la fonction de Record. Elle ne commande pas la lecture de l’automation. L’automation existante est lue pendant la lecture normale et pendant l’enregistrement audio ordinaire. Le bouton Record de l’en-tête de piste est masqué en vue Automation, car l’enregistrement de l’automation ne nécessite pas d’armer la piste. Celui de la table de mixage reste visible.

Les commandes de la table de mixage et de la tranche de console suivent leurs valeurs automatisées pendant la lecture et lorsque vous déplacez la tête de lecture à l’arrêt. Leur position correspond donc au son et à la courbe.

## Enregistrer l’automation

Quand la vue Automation est fermée, Record lance une prise audio. Quand elle est ouverte, Record lance l’enregistrement de l’automation.

Pendant une passe d’automation, TayPE n’enregistre que les commandes automatisables que vous manipulez réellement. Il s’agit des commandes de mixage que vous pouvez modifier sans risque en direct et des paramètres que les plug-ins audio chargés déclarent automatisables. Vous ne pouvez pas automatiser Monitor, le routage, la structure des pistes, les modifications du rack de plug-ins ni les commandes qui obligent à reconstruire le circuit audio. Les paramètres auxquels vous ne touchez pas conservent leur automation ou leur valeur fixe.

Les gestes effectués durant le décompte s’entendent en direct mais ne sont pas enregistrés. Si vous déplacez une commande pendant le décompte, elle cesse de suivre son automation existante. L’écriture ne commence qu’au point d’entrée en enregistrement (punch-in). Si vous avez touché la commande pendant le décompte, TayPE inscrit au point d’entrée la dernière valeur sur laquelle vous l’avez laissée. Si vous arrêtez avant ce point, rien n’est enregistré.

TayPE n’enregistre jamais d’automation dans un couloir désactivé. Si vous déplacez sa commande pendant une passe, vous modifiez le mixage comme d’habitude : la valeur mémorisée change et aucun point n’est écrit. Si vous manipulez des commandes groupées et qu’un seul couloir est désactivé, tout le groupe se comporte ainsi.

TayPE enregistre les changements d’état du bypass d’un insert, où que vous les fassiez : bouton marche/arrêt de l’emplacement d’insert, Command+clic ou menu, bouton Bypass en haut de la fenêtre du plug-in ou bouton Bypass d’une fenêtre Hardware Insert. Les points s’inscrivent dans le couloir **Bypass** de cet insert, sous le rack d’inserts dans le sélecteur de couloir de la piste. En vue Automation, le clic affiche ce couloir sur la piste. Certains plug-ins proposent aussi leur propre paramètre Bypass sous leur nom. Il s’agit d’un couloir distinct dans lequel ces boutons n’écrivent rien.

Les faders, commandes de panoramique et boutons Mute des surfaces de contrôle matérielles obéissent aux mêmes règles d’enregistrement que la table de mixage à l’écran. Les mouvements relatifs partent de la valeur que vous entendez. Les commandes groupées ne s’appliquent que si toutes les pistes sélectionnées acceptent l’automation du paramètre visé. TayPE écrit les mouvements de tout le groupe à la même position du transport avant de modifier le mixage en direct. Vous évitez ainsi qu’une partie seulement du groupe soit enregistrée ou qu’une modification audible ne soit pas enregistrée.

Si TayPE ne peut pas enregistrer tous les mouvements de plug-ins d’une passe, il rejette la passe entière et affiche un avertissement pour éviter de conserver une automation incomplète.

Le bouton d’enregistrement du transport affiche un pictogramme d’automation lorsque Record sert à enregistrer l’automation.

Pour chaque commande, une passe d’enregistrement forme normalement une section Touch distincte. Son dernier point enregistré rend la main à la valeur fixe mémorisée du paramètre. Si une automation existante commence dans les 100 ms qui suivent, TayPE la rejoint directement pour éviter un bref passage par la valeur fixe. Si vous enregistrez une autre section plus loin, l’intervalle entre les deux reste à la valeur fixe, sans rampe diagonale reliant les deux sections.

## Modifier les points d’automation

Pour modifier les points d’automation, ouvrez la vue Automation et arrêtez le transport.

- Cliquez dans un espace vide du couloir pour ajouter un point et le sélectionner.
- Cliquez sur un point existant pour le sélectionner sans le réécrire.
- Comme pour les contrôleurs MIDI, les points restent masqués tant que vous ne les survolez pas ou ne les sélectionnez pas. La courbe d’automation reste visible.
- Lorsque les points sont visibles, les points d’arrêt sont rouges et les points ordinaires gardent la couleur du couloir.
- Faites Option+clic dans un espace vide du couloir pour ajouter un point d’arrêt. Sur un point existant, Option+clic le transforme en point d’arrêt ou le ramène à l’état de point ordinaire, sans modifier sa position temporelle ni sa valeur.
- Double-cliquez sur un point pour le supprimer. Si vous supprimez un point d’arrêt, les points situés de part et d’autre sont à nouveau reliés.
- Faites glisser un point pour le déplacer.
- Survolez un point pour afficher sa valeur dans le couloir, même si Popup Help est désactivé.
- Lorsque vous déplacez un ou plusieurs points, la valeur affichée est celle du point que vous avez saisi. Les commandes de TayPE utilisent leurs unités habituelles. Les paramètres des plug-ins s’affichent sous forme de pourcentages normalisés.
- Lorsque vous déplacez un point, deux lignes se croisent à sa position. Une horizontale indique la valeur sur toute la largeur visible du couloir et une verticale indique le temps depuis la règle jusqu’au bas de la partie visible de la timeline. Ces repères sont purement visuels, sans effet sur le magnétisme ni sur le point.
- Maintenez Shift et faites glisser un point pour déplacer le point saisi ou la sélection actuelle sur le seul axe du temps. Les valeurs et les couloirs restent les mêmes.
- Maintenez Option et faites glisser un point pour copier à un autre instant le point saisi ou la sélection actuelle. Le pointeur de copie apparaît pendant le glissement. Les originaux restent en place. Les copies conservent leurs valeurs, leurs écarts temporels et leurs couloirs, même si la sélection comprend plusieurs couloirs.
- Les glissements avec Shift ou Option respectent le réglage de magnétisme de l’automation. À l’arrivée, dans chaque couloir, les points remplacent l’automation existante entre le premier et le dernier point de la sélection dans ce couloir. Un point isolé ne remplace donc qu’un point situé exactement au même instant. Une seule annulation suffit pour tout le déplacement ou toute la copie.
- Appuyez sur `D` pour dupliquer les points sélectionnés. Le premier point copié se place un pas de grille après le dernier point sélectionné. Un point isolé est donc copié un pas plus loin. Les copies conservent leurs valeurs, leurs écarts temporels et leurs couloirs, remplacent les points existants et deviennent la sélection active. La duplication s’annule en une seule fois.
- Appuyez sur Command+C ou Command+X pour copier ou couper les points sélectionnés, puis sur Command+V pour placer le premier point copié à la tête de lecture. Les points collés remplacent l’automation entre le premier et le dernier d’entre eux et deviennent la sélection active. La coupe et le collage s’annulent chacun en une seule fois.
- Une sélection copiée depuis plusieurs couloirs revient toujours sur ses pistes et dans ses couloirs d’origine. Une sélection copiée depuis un seul couloir y revient aussi, sauf si le pointeur se trouve sur un autre couloir visible du même type, par exemple Volume sur une autre piste. Pour les départs, les inserts et les commandes de plug-ins, la destination, l’emplacement et le paramètre doivent respectivement correspondre.
- Si les commandes de pistes sont groupées, modifier l’automation d’une piste sélectionnée modifie aussi la même commande sur les autres pistes sélectionnées qui en disposent. Les points ajoutés, dessinés, dupliqués, copiés et collés prennent les mêmes valeurs. Le déplacement de points existants préserve les écarts de niveau entre les pistes tout en maintenant leur synchronisation. Les pistes sans cette commande restent intactes. Une sélection copiée qui s’étend déjà sur plusieurs couloirs conserve ses affectations d’origine.
- Tracez un rectangle de sélection à travers les couloirs pour sélectionner les points d’une plage temporelle.
- Appuyez sur Command+A pour sélectionner tous les points de tous les couloirs des pistes sélectionnées par leur en-tête. Si aucune piste n’est sélectionnée, ce raccourci sélectionne tous les points de la piste sous le pointeur sans sélectionner la piste elle-même. Hors de la vue Automation, Command+A conserve sa fonction habituelle dans l’arrangeur (Select All).
- Appuyez une fois sur Échap pour désélectionner les points d’automation tout en gardant les couloirs de piste sélectionnés. Si aucun point d’automation n’est sélectionné, Échap désélectionne les clips. Une nouvelle pression désélectionne les pistes.
- La touche affectée à Delete Clip (Retour arrière dans la configuration Default) supprime les points sélectionnés.
- Maintenez Option et double-cliquez sur un point pour effacer tous les points de son couloir. Dans un espace vide du couloir, le même geste ajoute un point d’arrêt.
- Maintenez Command au-dessus d’un couloir pour afficher le crayon, puis faites glisser la souris en maintenant Command pour tracer une courbe d’automation que vous pourrez annuler en une fois. Le tracé remplace les points existants sur toute la durée qu’il couvre.

Les interrupteurs et autres commandes à crans ne prennent que leurs valeurs réelles. Ils ne s’arrêtent jamais entre deux positions. Pour une commande à crans, chaque point fixe la valeur du segment horizontal qui le suit. Vous pouvez le faire glisser latéralement au-delà d’un point non sélectionné. TayPE remet les points dans l’ordre chronologique lorsque vous relâchez la souris.

La vue Automation a son propre mode de magnétisme. Vous pouvez garder le magnétisme pour les clips et modifier librement l’automation, ou inversement. Lorsque le magnétisme de l’automation est actif, le crayon inscrit un point à chaque pas de la grille sélectionnée que vous franchissez, même si vous vous déplacez rapidement. Lorsqu’il est désactivé, le crayon suit librement votre geste, puis TayPE simplifie le tracé au plus près de sa forme pour qu’il reste facile à modifier, sans caler les instants sur la grille. Si vous repassez sur le même intervalle, c’est le dernier tracé qui l’emporte.

Lorsque vous enregistrez sur une automation existante, TayPE conserve tout ce qui précède le premier geste sur la commande et ne remplace que la portion que vous écrivez. Il réduit le nombre de points de la courbe enregistrée en préservant au mieux sa forme, sans la caler sur la grille.

## Automation et clips

L’option **Edit > Automation Follows Clips** est activée par défaut et son réglage est mémorisé. Quand elle est activée, le déplacement de clips sur une même piste entraîne tous les points d’automation qui se trouvent à l’intérieur de ces clips. Un glissement avec Option ou la touche `D` copie ces points avec les clips. Un point placé exactement au début d’un clip est inclus. Un point placé exactement à sa fin est exclu.

À l’arrivée, l’automation qui accompagne les clips remplace les points existants sur toute la plage concernée. Cela s’applique à tous les couloirs d’automation de la piste, même masqués. Une seule annulation rétablit à la fois les clips et l’automation.

Les clips déplacés vers une autre piste n’emportent pas leur automation. L’automation écrite directement sur un bus de comping reste calée sur la timeline quand vous déplacez les clips des pistes qui l’alimentent. Désactivez **Automation Follows Clips** pour que toute l’automation reste en place.

## Valeurs en lecture

Avant le premier point d’automation d’une commande de mixage ou d’un plug-in, TayPE utilise la valeur fixe de mixage de la piste. À l’intérieur de chaque section automatisée, il interpole les valeurs. Juste après un point d’arrêt rouge, la commande revient à sa valeur fixe. Un point situé plus loin ouvre la section suivante sans rampe diagonale entre les deux. Si le dernier point est un point ordinaire, sa valeur est maintenue. L’automation des contrôleurs MIDI et du pitch bend conserve elle aussi sa dernière valeur.

Un couloir désactivé utilise toujours la valeur de mixage mémorisée sur la piste, quels que soient les points qu’il contient.

En mode hors ligne, Print Mix, Print Loop, les exports de plages de marqueurs et de stems ainsi que les consolidations utilisent les mêmes automations actives de mixage et de plug-ins que la lecture. Les notes MIDI conservent leur position temporelle exacte dans les exports hors ligne et lorsque vous refaites le rendu d’un clip.

Si un export hors ligne ne peut pas restituer un couloir actif tel qu’il a été écrit, il se poursuit. TayPE omet un couloir dont il ne peut pas lire la valeur avant le premier point. Si deux couloirs d’une même piste automatisent la même commande, il les omet tous les deux. Si TayPE ne peut pas transmettre une valeur, par exemple à un plug-in dont le processus isolé s’est arrêté, il réessaie pendant la suite de l’export. Le [rapport d’export](README.md#le-rapport-dexport) nomme chaque couloir concerné comme dans la timeline et précise s’il a été omis ou si son automation n’a pas été appliquée entre deux instants. **Tools → Session Log** en indique la raison. Si la commande d’un couloir est inactive pendant l’export, TayPE ignore simplement ce couloir et le rapport ne le mentionne pas. C’est le cas d’un insert désactivé, d’un mode de préampli que la piste n’utilise pas ou de tout couloir d’une piste archivée. La consolidation et l’aplatissement d’un montage de prises échouent toujours lorsqu’ils ne peuvent pas lire un couloir et ne modifient alors rien dans la bobine.
