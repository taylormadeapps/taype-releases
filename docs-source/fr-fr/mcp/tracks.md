# Pistes

### `get_tracks`

Renvoie les identifiants, les noms, les étiquettes, l’état d’archivage, le routage et les réglages de tranche des pistes. Utilisez `get_view_state` pour les pistes sélectionnées et le mode Focus.

Les prises de comping indiquent `is_comp_take` et l’identifiant `parent_id` du bus de comping auquel elles appartiennent. Les pistes qui reçoivent les sorties d’un instrument indiquent `instrument_owner_track_id`. Pour chaque ligne, `fader_owner_track_id` identifie la tranche qui commande le fader et le panoramique.

### `add_track`

Crée une piste audio. Arrêtez d’abord le transport. Définissez ensuite son entrée, sa sortie et ses autres réglages avec `set_track`.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `name` | Nom de la piste |
| `color` | Couleur de la piste |
| `parent_bus_id` | Bus auquel rattacher la nouvelle piste |
| `insert_after_track_id` | Piste après laquelle placer la nouvelle piste |

Vous ne pouvez pas créer de piste sous un bus archivé.

### `set_track`

Modifie une piste. Cet outil principal d’édition des pistes permet de régler le nom, la couleur, les états Mute et Solo, l’archivage, l’écoute d’entrée, le trim, le préampli, les filtres, l’égaliseur, le compresseur, le fader, le panoramique, la largeur stéréo, le routage, les départs et les réglages associés de la tranche. Aucun outil n’arme de piste pour l’enregistrement. Indiquez à `record_start` les pistes à enregistrer.

`archived: true` retire entièrement la piste du mixage en conservant toutes ses données pour sa réactivation avec `archived: false`. Une piste archivée ne joue pas, ne pilote aucune entrée latérale (sidechain), n’agit pas sur les états Solo ou Mute des autres pistes, n’ajoute aucune latence et ne fait tourner aucun plug-in. Elle ne compte pas dans la limite de 256 pistes. Si la bobine contient déjà 256 pistes actives, la réactivation est refusée. TayPE refuse toute nouvelle sortie, tout nouveau départ et toute nouvelle source `comp_sidechain_source` désignant une piste archivée, ainsi que toute modification des réglages `is_bus` ou `comp_bus` de cette piste. Les liaisons existantes restent en place, sans transmettre de son. Si la réactivation désactive des inserts matériels parce qu’une autre piste utilise désormais leurs entrées ou sorties, la réponse contient `hardware_inserts_switched_off`. Si elle règle la sortie matérielle de la piste sur `"off"` parce qu’une autre piste l’utilise désormais, la réponse contient `output_set_off: true`. Une piste archivée ne bloque jamais la sortie `output_id` ni les inserts matériels d’une autre piste. Lors d’une réactivation, les plug-ins se chargent en arrière-plan. Jusqu’à la fin du chargement, `get_reel_info` indique `graph_busy: true` et la commande **Undo** de TayPE attend.

Avec `output_id: "off"`, la piste n’a plus de sortie principale. Ni la piste ni ses départs ne sont audibles, mais elle continue de piloter les sidechains. Elle ne constitue pas un stem et les opérations de consolidation (bounce) la refusent. `get_tracks` renvoie `output_id: "off"`. Vous ne pouvez pas régler la piste master ni les prises de comping sur **Off**. Une piste envoyée vers un bus réglé sur **Off** est elle aussi inaudible.

Sur un bus, `mute: true` ou `monitor: false` coupe également les départs de toutes les pistes dont la sortie aboutit à ce bus, directement ou via d’autres bus. Ces pistes continuent d’alimenter le bus. Avec `monitor: false`, le bus continue de lire ses propres clips sur sa sortie et ses départs. Un bus de comping laisse toujours passer ses prises, quel que soit son réglage `monitor`.

Pour router une sortie d’un instrument à sorties multiples, réglez `input_id` sur `plugin-out:<source-track-id>:<output-bus-index>`. L’indice de bus `0` est réservé à la sortie principale permanente de la piste qui héberge l’instrument. Vous ne pouvez pas l’affecter. `get_tracks` renvoie la valeur canonique de `input_id` et les métadonnées `plugin_output_input` : identifiant de la piste source, indice du bus, nom, nombre réel de canaux, numéro du premier canal (à partir de 1), disponibilité et, le cas échéant, motif de l’indisponibilité. `instrument_outputs` donne les mêmes informations pour chaque sortie auxiliaire déclarée, même si elle ne peut pas être routée pour le moment.

Sur une piste comportant plusieurs instruments, les sorties sont celles du premier instrument du rack qui possède des sorties auxiliaires. Si une augmentation de la taille du tampon a arrêté le premier instrument de la piste source, toutes les sorties qui pourraient normalement transmettre du son indiquent `available: false` et en donnent la raison : « The track's first instrument stopped when the buffer size changed, which silences every instrument on the track; reload the first instrument ». L’arrêt du premier instrument rend donc tous les instruments de la piste muets. L’avertissement disparaît dès que vous rechargez cet instrument ou rétablissez la taille précédente du tampon.

### `remove_track`

Supprime une piste en fonction de son `id`. Arrêtez d’abord le transport et ouvrez une transaction avec `tx_begin`. La piste master ne peut pas être supprimée. Si vous souhaitez masquer une piste tout en conservant son contenu, archivez-la.
