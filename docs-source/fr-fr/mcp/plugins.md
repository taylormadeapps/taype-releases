# Plug-ins

Les outils dédiés aux plug-ins gèrent les inserts VST3, les processeurs intégrés à TayPE, les inserts matériels, les sorties MIDI Out, les sidechains, les préréglages et les fenêtres d’édition des plug-ins.

### `list_plugins`

Renvoie le catalogue des plug-ins analysés et les processeurs fournis avec TayPE, notamment **Taype Rooms**, **Ache-Delay**, **T-Clipper**, **Taype Drive**, **Taype EQ**, **Taype Comp** et **Vintage Vocoder FX**. Les plug-ins réservés à ARA (SpectraLayers, WaveLab et les autres plug-ins marqués OnlyARA) ne figurent pas parmi les inserts ordinaires. Ils s’ouvrent depuis les clips via le fournisseur ARA2 sélectionné dans TayPE. Les effets ARA2 à double mode, comme Melodyne, restent dans cette liste et se chargent comme des inserts ordinaires sans ARA.

Une entrée portant l’indicateur `timedOutOnScan` porte la mention **Needs Attention** : son analyse a été ignorée. Si TayPE n’a jamais pu lire le plug-in, son `uid` vaut 0 et le nom affiché est celui du fichier du paquet. Si TayPE l’a déjà lu, il conserve son `uid` et son nom. Vous pouvez toujours l’insérer. À son premier chargement dans le bac à sable des plug-ins, TayPE enregistre son vrai nom, son éditeur, sa catégorie et son `uid`, puis retire `timedOutOnScan`.

### `list_midi_outputs`

Dresse la liste des destinations de sortie Core MIDI disponibles pour l’insert **MIDI Out**. Le champ `plugins` recense les plug-ins d’effet audio dotés d’une entrée MIDI qu’un insert **MIDI Out** peut piloter (`track_id`, `track_name`, `slot`, `plugin_name`).

### `add_insert`

Charge un plug-in dans un emplacement d’insert. Arrêtez d’abord le transport.

Principaux paramètres :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |
| `plugin_id` | Identifiant ou chemin du plug-in, nom d’un processeur intégré, URI d’insert matériel ou URI de MIDI Out |
| `slot` | Indice de l’emplacement d’insert, de 0 à 7 |
| `device_id` | Destination de MIDI Out |
| `channel` | Canal de MIDI Out, ou 0 pour conserver le canal source |
| `advance_ms` | Avance à l’envoi de MIDI Out |
| `audio_input_route_id` | Retour audio de MIDI Out : entrée mono ou stéréo affectée ou par défaut, ou champ vide pour **None** |
| `feedback_protection` | Protection contre les boucles MIDI en direct : `off`, `playing_synth` ou `playing_controller` |
| `output_route_id` / `input_route_id` | Routage du départ et du retour de l’insert matériel |
| `latency_offset_samples` | Compensation supplémentaire pour le matériel |
| `hardware_input_trim_db` / `hardware_output_trim_db` | Réglages de gain du départ et du retour matériels |
| `hardware_low_cut_hz` / `hardware_high_cut_hz` | Filtres de l’insert matériel |
| `hardware_filter_position` | Position des filtres de l’insert matériel, avant le départ ou après le retour |

Les instruments se placent en tête du rack. Un instrument peut occuper tout emplacement précédé uniquement d’instruments ou d’emplacements vides. Les effets et les inserts matériels se placent après le dernier instrument. **MIDI Out** ne peut occuper que l’emplacement 0 d’une piste sans instrument. Tout chargement qui enfreindrait ces règles est refusé, par exemple avec le message `"Instruments go before any effect in the insert rack."`. Le chargement est également refusé si un plug-in est déjà en cours de chargement dans cet emplacement.

### `remove_insert`

Décharge l’insert de son emplacement. Arrêtez d’abord le transport.

### `bypass_insert`

Court-circuite l’insert en maintenant la compensation de latence du signal direct. Un instrument en bypass ne produit aucun son et transmet sans modification le MIDI qu’il reçoit.

### `set_insert_wet_dry_mix`

Règle le mélange du signal traité et du signal direct d’un effet ou d’un insert matériel, ou le gain et la source MIDI d’un instrument. Indiquez au moins un des paramètres `wet_dry_mix`, `instrument_trim_db` et `midi_from`. Les trois sont réglables pendant la lecture. TayPE applique progressivement les variations de mélange et de gain. Un changement de source MIDI met fin aux notes que l’instrument jouait depuis l’ancienne source.

Pour `wet_dry_mix`, `0.0` correspond au signal direct seul et `1.0` au signal traité seul. `instrument_trim_db` règle le niveau de l’instrument dans le mélange des instruments de la piste, de -144 à +12 dB. Toute valeur hors plage est ramenée à la limite la plus proche. La réponse indique la valeur mémorisée. `midi_from` accepte `previous_plugin` (par défaut, le MIDI tel que le transmet le plug-in précédent) ou `track_input` (le MIDI tel qu’il est arrivé à l’entrée de la piste).

Chaque champ est refusé si l’emplacement ne le prend pas en charge. Les instruments n’ont pas de réglage de mélange direct/traité puisque leur niveau se règle avec le trim. **MIDI Out** n’a aucun des trois réglages. Seuls les instruments disposent du trim et du choix de la source MIDI. TayPE vérifie tous les champs avant d’appliquer les modifications. Si un seul champ est refusé, l’appel ne change rien. Le réglage du trim est également refusé si l’instrument est en cours d’utilisation pour le rendu d’un clip MIDI. Un instrument désactivé mémorise les valeurs et les applique à sa réactivation.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `slot` | Indice de l’emplacement d’insert, de 0 à 7 |
| `wet_dry_mix` | Mélange de `0.0` à `1.0`. Effets et inserts matériels |
| `instrument_trim_db` | Gain en dB, de -144 à +12. Instruments |
| `midi_from` | `previous_plugin` ou `track_input`. Instruments |

### `disable_insert` / `enable_insert`

Désactiver un insert le retire du trajet du signal et du calcul de la compensation de latence. L’insert reste à sa place et conserve ses réglages.

Par défaut, TayPE décharge aussi le plug-in désactivé et le recharge avec ses réglages à la réactivation. Si **Keep disabled plug-ins hot** est activé dans le moniteur de performances, le plug-in désactivé reste chargé et la réactivation est immédiate.

Les deux commandes fonctionnent pendant la lecture. Toutes deux sont refusées pendant un enregistrement ou un export.

### `get_insert_info`

Lit l’affectation d’un emplacement d’insert, ses états de bypass et d’activation, sa latence, l’état de son éditeur, ses réglages matériels et MIDI Out ainsi que les informations de sidechain. **MIDI Out** indique l’identifiant et le nom du retour audio, son affectation et sa disponibilité actuelle, `feedback_protection` (`off`, `playing_synth` ou `playing_controller`) et `midi_render_mode` (`realtime_audio_return_capture` ou `offline_audio_passthrough`). **MIDI Out** fournit aussi les champs du plug-in de destination tels que les renvoie `set_insert_midi_output`, ainsi que `plugin_destination_held_notes`, les notes envoyées à ce plug-in et pas encore relâchées. Tout plug-in indique `has_midi_input`, qui vaut `true` s’il dispose de sa propre entrée MIDI, et `has_midi_output`, qui vaut `true` s’il produit lui-même du MIDI, comme un générateur de motifs. `is_instrument` vaut `true` pour un emplacement d’instrument. Un instrument indique également `instrument_trim_db` et `midi_from`.
Le champ `editor_open` passe à false lorsque la fenêtre se ferme, que le mode à fenêtre unique la remplace ou que le bac à sable des plug-ins se ferme.
`stopped_until_reload` vaut true tant que le plug-in est à l’arrêt en attente d’un rechargement ou d’un retrait. `stop_cause` en indique la cause : `buffer_size_change` (impossible d’appliquer un changement de taille du tampon ou de fréquence d’échantillonnage), `sidechain_change` (impossible d’annuler une modification du sidechain) ou `midi_render_restore_failed` (un instrument n’a pas pu repasser en jeu direct après le rendu d’un clip MIDI et tous les instruments de sa piste restent muets jusqu’à son rechargement). Dans les autres cas, `stop_cause` est vide. Pour **MIDI Out** et les inserts matériels, l’indicateur d’arrêt vaut toujours `false`.
`insert_loading` vaut true pendant le chargement d’un plug-in dans l’emplacement, y compris lorsqu’il remplace un insert **MIDI Out** ou un insert matériel. Les autres champs décrivent encore l’ancien insert jusqu’à la fin du chargement. Toute modification de cet emplacement est refusée entre-temps.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `include_state` | Inclure le bloc de données décrivant l’état actuel du plug-in |
| `include_parameters` | Énumérer les paramètres automatisables avec leurs différents champs de valeur |
| `evaluate_at` | Position en secondes utilisée pour `evaluated_value`. Par défaut, position de la tête de lecture |

Lorsque `include_parameters` vaut true et que le catalogue est prêt, chaque paramètre indique `default_value`, `base_value` (valeur statique enregistrée à laquelle on revient quand l’automation relâche le paramètre), `evaluated_value` (valeur du couloir d’automation à la position `evaluate_at`) et `host_applied_value` (dernière valeur transmise par TayPE au moteur d’exécution). `current_value` est un ancien alias de `base_value` dont l’utilisation est déconseillée.

### `set_insert_parameter`

Règle la valeur statique mémorisée d’un paramètre de plug-in en insert à partir de son identifiant stable. L’outil écrit la valeur de base sans créer ni réécrire de couloir d’automation. Pour cela, utilisez la cible structurée du plug-in renvoyée par `list_automation_targets` avec `set_automation_points`.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |
| `parameter` | Identifiant stable du paramètre fourni par `get_insert_info` avec `include_parameters` |
| `value` | Valeur normalisée de 0.0 à 1.0 |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `slot` | Indice de l’emplacement d’insert, de 0 à 7 |

Cette opération est possible sans risque pendant la lecture.

Le plug-in reçoit la valeur au prochain cycle de traitement. Dès lors, TayPE considère le plug-in comme modifié, comme après une modification dans sa propre fenêtre : `get_insert_info` indique `state_dirty: true`, la prochaine sauvegarde périodique enregistre la valeur et **Restart Plugin Sandbox** la conserve. Une valeur que le plug-in n’a pas encore traitée n’est pas enregistrée et se perd au redémarrage.

### `list_insert_presets` / `load_insert_preset`

Énumèrent et chargent les préréglages de l’insert. `load_insert_preset` nécessite l’arrêt du transport.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |
| `preset_name` | Nom du préréglage à charger, tel que le donne `list_insert_presets`. Pour `load_insert_preset` uniquement |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `slot` | Indice de l’emplacement d’insert, de 0 à 7 |

### `open_insert_editor` / `close_insert_editor`

Ouvrent ou ferment la fenêtre d’édition du plug-in. `open_insert_editor` lance l’ouverture et renvoie immédiatement `editor_open` et `editor_opening`, sans attendre l’apparition de la fenêtre native. Interrogez `get_insert_info` jusqu’à l’ouverture de la fenêtre. Un plug-in à l’arrêt en attente de rechargement n’a pas d’éditeur disponible. `open_insert_editor` échoue alors avec `plugin_stopped_until_reload`.

### `restart_sandbox`

Redémarre le bac à sable des plug-ins. Arrêtez d’abord le transport. TayPE lance toujours un nouveau processus auxiliaire et recharge les plug-ins qui étaient chargés, même si l’ancien processus tournait encore. Un plug-in désactivé que TayPE avait déchargé reste déchargé jusqu’à sa réactivation.

Renvoie `result` : `complete`, `complete_with_exclusions`, `failed` ou `refused`. `success` vaut true uniquement pour `complete`.

### `set_insert_hardware_io`

Modifie le routage, le gain, la latence, les filtres, la couleur et les réglages de l’image de rappel d’un insert matériel.

### `set_insert_sidechain`

Définit ou efface la source de sidechain d’un emplacement d’insert. Utilisez `self` pour un déclenchement par le signal lui-même, l’identifiant d’une piste pour un déclenchement externe ou une chaîne vide pour effacer la source. Le transport doit être arrêté. Vous ne pouvez pas choisir une piste archivée. Une piste archivée après sa sélection reste affectée mais envoie du silence au sidechain jusqu’à son désarchivage.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `slot` | Indice de l’emplacement d’insert, de 0 à 7 |
| `sidechain_source` | `self`, identifiant de la piste source ou chaîne vide |

Même si le plug-in refuse la source, le choix est enregistré. L’appel réussit et renvoie `sidechain_available: false` avec le motif dans `sidechain_unavailable_reason`.

### `set_insert_midi_output`

Configure le périphérique, le canal, le décalage temporel, le retour audio et la protection contre les boucles MIDI en direct d’un insert **MIDI Out**.
Le transport doit être arrêté et aucun rendu de clip MIDI ne doit être en attente. Une modification refusée laisse le routage enregistré intact.

À chaque appel, indiquez la destination et le paramètre `channel`. Utilisez `device_id` pour un périphérique ou, si l’insert pilote un plug-in, `plugin_track_id` et `plugin_slot`.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `slot` | Indice de l’emplacement d’insert |
| `device_id` | Destination de sortie Core MIDI. Si vous omettez ce champ, la destination est effacée |
| `channel` | Canal MIDI, ou `0` pour conserver les canaux sources. Si vous omettez ce champ, la valeur passe à `0` |
| `advance_ms` | Compensation par anticipation de l’envoi. Valeur conservée si le champ est omis |
| `audio_input_route_id` | Routage du retour audio. Une valeur vide rétablit **None**. Routage conservé si le champ est omis |
| `feedback_protection` | `off`, `playing_synth` ou `playing_controller`. Valeur conservée si le champ est omis |
| `plugin_track_id` | À la place d’un périphérique, la piste qui héberge un plug-in d’effet audio doté d’une entrée MIDI. Cette piste doit être différente de la piste source |
| `plugin_slot` | Emplacement d’insert de ce plug-in, à fournir avec `plugin_track_id` |

Il n’est pas possible de définir à la fois un périphérique et un plug-in. Le choix d’un plug-in efface le périphérique, le retour audio, la protection contre les boucles et le décalage temporel. Ces réglages sont refusés si vous les envoyez avec la destination plug-in. Le résultat indique `plugin_destination_track_id`, `plugin_destination_slot`, `plugin_destination_name` et `plugin_destination_state` (`none`, `available`, `disabled`, `archived` ou `unavailable`).

## Bus d’écoute

### `set_listen_bus_enabled`

Active ou désactive le bus d’écoute (**Listen Bus**).

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `enabled` | `true` pour activer, `false` pour désactiver |

### `get_listen_bus`

Indique si le bus d’écoute est activé, sa sortie, sa latence et le plug-in de chaque emplacement.

Le bus d’écoute est distinct des pistes. Pour ajouter, examiner, court-circuiter ou retirer ses plug-ins, utilisez les outils d’insert avec `track_id` réglé sur `__taype_listen_bus`.

## Sidechains

Pour un plug-in qui prend en charge le sidechain, utilisez `get_insert_info` pour consulter son réglage et `set_insert_sidechain` pour le modifier. TayPE vérifie la source afin qu’aucune source non valide ou présentant un risque ne puisse alimenter le plug-in.

`sidechain_available` vaut `false` si la source choisie ne parvient pas au plug-in. `sidechain_unavailable_reason` en indique la raison : le plug-in a refusé son entrée de sidechain, la connexion n’a pas pu être établie, le plug-in n’est pas chargé ou il n’a pas d’entrée de sidechain. Le choix reste enregistré et le sélecteur **Sidechain** de la fenêtre du plug-in indique le même motif.
