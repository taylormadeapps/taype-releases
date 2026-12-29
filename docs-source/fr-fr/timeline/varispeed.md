# Varispeed

Le varispeed permet de modifier la vitesse de lecture sans changer la hauteur du son, pour répéter ou enregistrer.

## Commandes

Le bouton marche/arrêt se trouve sur la barre de transport, immédiatement à gauche de la valeur de vitesse.

- **On** : la lecture utilise le facteur affiché, de `0.5x` à `2.0x`.
- **Off** : la lecture se fait à `1.0x`. Le facteur mémorisé est grisé, barré et non modifiable. Réactivez le varispeed pour le rétablir et pouvoir le modifier.
- Lorsque le réglage est actif, faites glisser la valeur verticalement. Maintenez Shift pour un réglage plus fin.
- Double-cliquez pour saisir une valeur, par exemple `1.5`, `1.5x` ou `150%`.
- Faites un Cmd+clic pour ramener le facteur à `1.0x` en laissant le varispeed activé.
- Faites un clic droit pour accéder à **Commit speed**.

Au départ, le varispeed est désactivé et réglé sur `1.0x`. Lorsqu’il est activé, le bouton prend un fond jaune. Le facteur de vitesse et le tempo s’affichent aussi dans la couleur active, même à `1.0x`. Le facteur et l’état marche/arrêt sont conservés à la sauvegarde et à la réouverture de la bobine. Ils ne changent pas lorsque vous passez d’un Cut à l’autre.

Appuyez sur Retour pour valider la valeur saisie. La touche Échap ou un clic ailleurs annule la saisie. Utilisez le point comme séparateur décimal, par exemple `0.75`. Si vous saisissez `75` sans le signe `%`, vous demandez un facteur de 75. Une saisie non valide laisse la valeur actuelle inchangée et déclenche un avertissement. Toute valeur en dehors de la plage `0.5x` à `2.0x` est ramenée à la limite la plus proche. Un avertissement indique la valeur appliquée. Si une autre modification dans la session annule une saisie en cours, TayPE vous en informe. Le journal **Tools → Session Log** consigne le résultat de chaque modification. Une confirmation de sauvegarde ordinaire ne remplace pas un avertissement encore visible. Celui-ci reste à l’écran pendant toute la durée prévue.

## Affichage du tempo

Le tempo affiché est celui que vous entendez. Avec le varispeed activé, un Cut à 120 BPM réglé sur `0.5x` se lit à 60 BPM et le métronome bat à cette cadence. À `2.0x`, la lecture passe à 240 BPM.

Lorsque le varispeed est **activé**, modifier le tempo en faisant glisser la valeur, en la saisissant ou en battant la pulsation agit sur le facteur de vitesse, même à `1.0x`. Le tempo mémorisé du Cut et ses clips restent inchangés. Par exemple, avec un tempo de base de 120 BPM et un facteur de `0.5x`, l’afficheur indique 60. Saisir 90 règle le facteur sur `0.75x`.

Pour battre le tempo à une vitesse différente de `1.0x`, utilisez la touche Tap Tempo (`'` dans le profil Default). La commande **Transport > Tap Tempo** reste indisponible tant que la vitesse n’est pas revenue à `1.0x`.

Lorsque le varispeed est **désactivé**, les modifications du tempo agissent sur la valeur en BPM mémorisée dans le Cut et conservent le facteur de vitesse. Réactivez le varispeed pour appliquer ce facteur au nouveau tempo. Par exemple, désactivez le varispeed à `0.75x`, réglez le tempo mémorisé sur 100, puis réactivez-le. La lecture se fait à 75 BPM.

Vous pouvez saisir le tempo avec ou sans `BPM`, par exemple `120` ou `120 BPM`. Avec le varispeed activé, la plage autorisée va de la moitié au double du tempo mémorisé dans le Cut. Pour un Cut à 180 BPM, elle va donc de 90 à 360 BPM. Si vous dépassez ces bornes, TayPE indique la limite appliquée et vous en explique la raison. Avec le varispeed désactivé, le tempo mémorisé peut aller de 20 à 999 BPM.

Changer de Cut, activer ou désactiver le varispeed ou modifier le tempo ou la vitesse par un autre moyen réinitialise la séquence de frappes du Tap Tempo. Si l’enregistrement commence pendant que vous faites glisser la valeur de tempo ou de vitesse, TayPE annule le geste en cours et enregistre avec les derniers réglages validés. L’enregistrement verrouille le facteur de vitesse et le bouton marche/arrêt. Vous pouvez modifier les deux pendant la lecture ordinaire.

## Appliquer la vitesse au Cut

Pour conserver une vitesse après l’avoir essayée à l’écoute, arrêtez la lecture, faites un clic droit sur la valeur du varispeed et choisissez **Commit speed**. Vérifiez le nom du Cut et le nouveau tempo dans la demande de confirmation. Les touches Retour et Échap annulent l’opération. Cliquez sur **Commit speed** pour la confirmer.

TayPE multiplie le tempo de ce Cut par le facteur de vitesse et recale ensemble les clips, les fondus, l’automation, les marqueurs et le point zéro. Il ramène ensuite le varispeed à `1.0x` et le désactive. Les modifications de tempo ultérieures agissent donc sur le tempo mémorisé du Cut. La hauteur du son est préservée. Annuler rétablit l’état antérieur du Cut, le facteur et l’état marche/arrêt. Rétablir réapplique le résultat avec le varispeed désactivé.
TayPE effectue le rendu audio avant d’appliquer la modification. Une barre de progression s’affiche et les commandes ainsi que MCP sont verrouillés pendant le rendu. L’audio d’origine des clips reste intact. Les clips qui se chevauchent et les fondus enchaînés conservent toute leur durée à l’échelle du nouveau tempo et gardent leurs proportions. Chaque clip est étiré ou compressé comme si vous le redimensionniez à la main.

Si le son a déjà fait l’objet d’un rendu, TayPE modifie la durée de ce rendu tel quel, en conservant les passages inversés et recadrés. Ramener le facteur d’étirement du clip à `1.0` et la transposition à `0` conserve ce rendu. Pour retrouver le son et les réglages antérieurs, utilisez la commande Annuler.

La commande Commit speed est indisponible pendant la lecture et l’enregistrement.

Vous pouvez appliquer une vitesse à Main et à chaque autre Cut séparément. Les Cuts référencés conservent la vitesse qui leur a été appliquée. Modifier ainsi un Cut source ne déplace pas les limites de sa référence dans Main. Le contenu qui dépasse est tronqué et un contenu plus court se termine avant la fin de la plage. Le réglage du varispeed en temps réel agit sur l’ensemble du mixage en lecture et conserve sa valeur lorsque vous changez de Cut. Pendant la lecture d’un Cut référencé, la grille visible et le métronome suivent son tempo et sa signature rythmique. La plage référencée commence sur un premier temps du Cut enfant. Une nouvelle mesure de Main commence exactement à la fin de cette plage.

Chaque Cut possède son propre tempo et sa propre signature rythmique. Si l’un de ces réglages manque dans un ancien Cut, TayPE utilise le réglage correspondant de Main.

## Enregistrement

Vous pouvez enregistrer avec le varispeed. TayPE verrouille sa valeur pour la durée de la prise, puis recale l’enregistrement sur la timeline du projet après l’arrêt.

Sooper-Looper fait exception. Il ne démarre pas tant que le varispeed modifie la vitesse de lecture. Réglez le facteur sur `1.0x` ou désactivez le varispeed avant de commencer.

Les entrées en direct et les instruments que vous jouez en direct restent en temps réel. Les clips audio et MIDI existants suivent la vitesse de lecture du varispeed.

Les bornes de boucle restent calées sur la timeline à toutes les vitesses. Les boucles restent donc en rythme et la tête de lecture correspond à ce que vous entendez.

## Quand utiliser le varispeed ?

Utilisez le varispeed pour répéter plus lentement un passage difficile, juger du groove à une vitesse plus élevée ou enregistrer une prise sur un accompagnement ralenti sans modifier le tempo du projet.

Lorsque vous étirez des clips à la main, ils conservent à l’écran leur position et leur durée d’origine pendant le rendu audio, puis changent tous ensemble. Si le rendu échoue, ces clips et leurs voisins restent en l’état et TayPE affiche un avertissement. Les fichiers audio d’origine restent intacts.

Les modifications ultérieures de hauteur et de durée préservent les bords du clip et le décalage de son contenu (slip) après application de la vitesse. Scinder un chevauchement préserve le son du rendu et le fondu extérieur de chacun des deux fragments restants. Si TayPE ne peut pas déterminer où commence et où finit l’audio d’un clip, il refuse le rognage, le décalage du contenu et la modification de la position temporelle des marqueurs. Il affiche un avertissement et laisse l’arrangement en l’état.
