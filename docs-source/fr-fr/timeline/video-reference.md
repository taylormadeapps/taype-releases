# Vidéo de référence

Pour composer à l’image, vous pouvez synchroniser un fichier vidéo avec le transport de TayPE.

La vidéo sert uniquement de référence. Elle ne fait pas partie du mixage, ne se monte pas sur la timeline et n’est pas incluse dans les exports audio.

## Associer une vidéo à la bobine

Déposez un fichier vidéo compatible n’importe où sur la timeline ou choisissez **File > Import > Import Video...**. TayPE accepte les formats vidéo pris en charge par macOS, notamment les fichiers courants `.mov`, `.mp4` et `.m4v`.

TayPE conserve une seule vidéo de référence par bobine. Si vous en ajoutez une deuxième, elle remplace la première, quel que soit l’endroit où vous la déposez.

TayPE copie la vidéo dans la bobine. La taille de la bobine augmente donc de celle du fichier vidéo.

## Caler l’image

Une vidéo déposée sur la timeline démarre au point de dépôt ou, si le magnétisme est activé, sur la ligne de grille la plus proche. Avec **Import Video...**, la vidéo commence à la position de la tête de lecture.

Pour décaler l’image :

1. Placez la tête de lecture à l’endroit où la première image doit apparaître.
2. Choisissez **View > Video > Set Video First Frame at Playhead**.

**View > Video > Reset Video Offset** ramène la première image au début de la timeline.

## Fenêtre de référence

La vidéo s’ouvre dans une fenêtre flottante. Fermez la fenêtre si vous n’avez plus besoin de voir l’image. La vidéo reste dans la bobine.

Une fois la vidéo associée à la bobine, utilisez **View > Video > Show Video Reference** ou `Q` pour afficher ou masquer la fenêtre.

## Synchronisation et affichage des positions

La vidéo suit la tête de lecture, les changements de position, les boucles et le varispeed. Les indications de temps (**Time Readouts**) s’affichent en incrustation sur l’image. La position dans la bobine suit le mode d’affichage de la règle. Vous pouvez donc travailler en timecode ou en mesures et temps.

Utilisez **View > Video > Video Audio** ou `Shift+Q` pour activer ou couper le son de la vidéo. Utilisez **View > Video > Time Readouts** ou `Option+Q` pour afficher ou masquer les indications de temps.

## Retirer ou remplacer la vidéo

Déposez ou importez une autre vidéo pour remplacer la référence. Pour la retirer de la bobine, choisissez **View > Video > Remove Video Reference**.

Le remplacement ou le retrait de la vidéo supprime la copie contenue dans la bobine. Le fichier vidéo d’origine reste sur le disque. Conservez-le si vous pensez en avoir de nouveau besoin.
