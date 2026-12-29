# Transport

Les outils de transport commandent la lecture, l’export du mixage (print), le déplacement de la tête de lecture, le tempo, le métronome et le point zéro du Cut.

### `play`

Lance la lecture.

### `stop`

Arrête la lecture. Pendant l’enregistrement, TayPE refuse `stop` et l’enregistrement se poursuit. Utilisez `record_stop` pour terminer la prise. Si un export hors ligne (**Offline**) est en cours, cette commande l’annule comme le bouton **Stop**. La partie déjà écrite est conservée et le rapport indique **Cancelled**.

### `get_state`

Indique si TayPE est en lecture, en enregistrement ou en cours d’export. Renvoie aussi la position, les modes d’enregistrement, la boucle, le point zéro du Cut sélectionné, la compensation de latence et les informations SSL 360. Utilisez `status` pour la bobine, le tempo, la signature rythmique et les marqueurs, et `get_view_state` pour la sélection.

`content_extent_seconds` indique la fin du contenu connu ou le dernier point d’ancrage explicite de la timeline. Cette valeur ne limite pas la course du transport et peut être inférieure à `position`. `unbounded_timeline` vaut toujours true. Pour assurer la compatibilité, `duration` reste un alias de `content_extent_seconds`. **Tape Length** agit uniquement sur la représentation graphique des bobines dans la table de mixage.

### `print_mix`

Enregistre le mixage actuel dans un fichier audio. Pour arrêter l’export, appelez cet outil avec `enabled: false`. La réponse arrive une fois les fichiers fermés et la lecture arrêtée. Un échec de l’export est signalé par une erreur. Il en va de même si vous arrêtez l’export avant que le moindre signal audio ait été écrit dans le fichier. Dans ce cas, le fichier est supprimé. Sinon, l’appel renvoie `stopped_plugins_passed_through`. Cette liste contient une entrée `{track, plugin}` par plug-in à l’arrêt en attente de rechargement dont le signal d’entrée a été transmis tel quel lors de l’export. Elle peut être vide. À ce stade, comme pour un export lancé depuis le menu, le rapport est enregistré à côté du fichier, même en cas d’échec. Le Finder affiche ce qui a été écrit, sans qu’aucune fenêtre ne s’ouvre dans TayPE. Si le rapport n’a pas pu être enregistré, le champ `warning` de la réponse le signale. Si vous quittez TayPE pendant un export lancé via MCP, l’export est annulé et le rapport l’indique.

Si l’export ne peut pas démarrer, une erreur en anglais en précise la raison : impossible de créer le dossier de destination, de lancer la lecture ou de démarrer la passe d’export. Aucun export n’a lieu. Le journal de session (**Session Log**) en indique la raison.

### `seek`

Place la tête de lecture à n’importe quelle position positive ou nulle sur la timeline, même au-delà du contenu connu ou de la longueur de bande représentée en mode **Tape Mode**.

### `set_cut_zero` / `reset_cut_zero`

Définit ou efface le point zéro du Cut sélectionné.

### `set_transport`

Règle le tempo, la signature rythmique ou la boucle. Arrêtez d’abord le transport. Pour le décompte, utilisez `set_metronome`. Pour la règle, utilisez `set_ruler_mode`.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `tempo` | Tempo en BPM. Si le varispeed est activé, ce réglage modifie la vitesse de lecture sans toucher au tempo propre au Cut |
| `numerator` / `denominator` | Signature rythmique |
| `loop_enabled` | Indique si la boucle est activée |
| `loop_start_seconds` / `loop_end_seconds` | Début et fin de la boucle en secondes. Durée minimale : 0,5 seconde |

### `set_metronome`

Active ou désactive le métronome, ou règle le décompte.

Paramètres facultatifs. Indiquez-en au moins un :

| Paramètre | Description |
|---|---|
| `enabled` | Indique si le métronome est activé |
| `pre_roll_bars` | Durée du décompte en mesures : `0`, `1`, `2` ou `4` |

## Varispeed

### `set_varispeed`

Permet de régler la vitesse de lecture, d’activer le varispeed ou de le désactiver. La hauteur des sons est préservée. Vous pouvez enregistrer avec le varispeed activé, mais vous ne pouvez pas en modifier le réglage pendant une prise.

Paramètres facultatifs. Indiquez-en au moins un :

| Paramètre | Description |
|---|---|
| `multiplier` | Facteur de vitesse de lecture, de `0.5` à `2.0` |
| `enabled` | Indique si le varispeed est activé. Avec `false`, la lecture reprend à vitesse normale et le facteur choisi est mémorisé |

Si vous envoyez uniquement `multiplier`, la valeur `1.0` désactive le varispeed et toute autre valeur l’active.

### `get_varispeed`

Renvoie le facteur actuel et le tempo effectif.

## Performances et diagnostic

Le compteur des dépassements de délai repart de zéro à chaque lancement de la lecture, y compris après une pause. Les totaux restent disponibles après l’arrêt. Le moniteur DSP et `get_performance` comptabilisent tous deux les dépassements au démarrage. Si vous appuyez sur **Play** pendant la lecture, les compteurs ne sont pas remis à zéro. Les pics de charge liés au traitement des plug-ins sont mesurés sur la même période.

### `get_performance`

Renvoie les mesures de performances : charge DSP, temps de rendu, dépassements de délai, latence, nombre de pistes et de plug-ins et, sur demande, détail par piste. Si le bus d’écoute (**Listen Bus**) est activé, sa latence est prise en compte et il dispose de sa propre ligne.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `include_track_rows` | Inclure les lignes de données brutes par piste |

### `set_detailed_performance_telemetry`

Active ou désactive la collecte détaillée des données de performance pour la durée d’une mesure de diagnostic.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `enabled` | Indique si la collecte détaillée est activée |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `reset` | Effacer les données détaillées déjà recueillies lors du changement d’état |

### `get_thread_scheduling`

Capture des instantanés de l’ordonnancement des threads du processus TayPE et, éventuellement, du bac à sable connecté.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `include_sandbox` | Inclure le processus du bac à sable connecté, s’il est disponible |
| `sample_duration_ms` | Effectuer un bref échantillonnage et renvoyer une synthèse du temps processeur et de la durée de vie des threads. Maximum absolu : 1000. Les valeurs hors de la plage 0 à 1000 sont refusées |
