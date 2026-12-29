# Clips

### `import_stems_folder`

Indiquez le chemin absolu d’un dossier (`path`) pour importer ses fichiers audio sur de nouvelles pistes au-dessus du master. TayPE donne à chaque piste le nom du fichier et place le début de tous les clips à la tête de lecture ou, si vous précisez `time`, à la position indiquée en secondes. Le résultat fournit les identifiants des nouvelles pistes et des nouveaux clips et signale les fichiers illisibles. Arrêtez d’abord le transport. Une seule annulation supprime tout le lot.

### `add_clip`

Place un fichier audio sur une piste. Pour le MIDI, utilisez `create_midi_clip` ou `import_midi_file`.

Pour ces trois outils, si le moteur refuse le nouveau clip, le clip n’est pas ajouté et l’erreur en indique la raison. Dans un lot ouvert avec `tx_begin`, les modifications éventuellement effectuées par l’appel avant son échec sont conservées. Appelez `tx_abort` pour annuler le lot.

### `create_midi_clip`

Crée un clip MIDI vide sur une piste d’instrument ou **External MIDI Out**, ou sur un bus de comping qui héberge l’un ou l’autre, comme un double-clic dans une zone vide de cette piste. Les bus ordinaires sont refusés, comme dans la timeline.

| Paramètre | Description |
|---|---|
| `track_id` | Piste d’instrument ou **External MIDI Out**, ou bus de comping qui héberge l’un ou l’autre |
| `time` | Facultatif. Début en secondes (0 par défaut) |
| `duration` | Facultatif. Durée en secondes. Par défaut, une mesure au tempo et à la signature rythmique du Cut courant |

Le clip est refusé s’il empiète sur un clip déjà présent sur la piste. Deux clips peuvent toutefois se toucher bord à bord. Si le chevauchement est inférieur à 1 ms, le bord du nouveau clip s’aligne sur celui du clip voisin, qui reste intact. Sur une piste de prise, le nouveau clip est retenu dans le montage sur toute sa durée, comme toute nouvelle prise de comping. Pour le remplir, utilisez `get_midi_draft`, `replace_midi_draft` et `commit_midi_draft`. Arrêtez d’abord le transport. Une seule annulation retire le clip.

### `import_midi_file`

Importe un fichier MIDI standard sur une piste d’instrument ou **External MIDI Out**, comme lorsque vous déposez un fichier `.mid` sur la timeline. Dans les deux cas, les clips recouverts sur cette piste sont supprimés, scindés ou raccordés par des fondus enchaînés.

| Paramètre | Description |
|---|---|
| `track_id` | Piste d’instrument ou **External MIDI Out** |
| `path` | Chemin absolu du fichier MIDI. Les liens symboliques sont refusés |
| `time` | Facultatif. Début en secondes (0 par défaut) |

Le clip reprend le nom et la durée du fichier, qui devient sa source MIDI d’origine. Sur une piste d’instrument, l’importation est refusée si le rendu d’un clip est en cours, comme pour un glisser-déposer ou la commande **Import MIDI**. Attendez la fin du rendu. Sur une piste avec retour audio (**Audio Return**), l’importation est refusée si une autre capture de retour audio est en cours. Arrêtez d’abord le transport.

Sur une piste d’instrument, TayPE effectue le rendu du MIDI à travers l’instrument avant de répondre. Cela peut prendre du temps pour un long fichier. Une seule annulation retire le clip. Sur une piste **External MIDI Out** avec retour audio, la capture audio a lieu ensuite et constitue une étape d’annulation distincte. Vous ne pouvez rien annuler avant la fin de la capture.

### `set_clip`

Déplace, étire, transpose ou désactive un clip, décale son contenu, règle son gain ou modifie ses fondus. Cet outil ne permet ni de rogner ni de renommer un clip. Arrêtez d’abord le transport.
`slip_offset` décale la forme d’onde à l’intérieur du clip sans en déplacer les bords. `clip_start` reste le point de coupe dans la source.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `id` | Identifiant du clip |

Paramètres facultatifs. Indiquez-en au moins un :

| Paramètre | Description |
|---|---|
| `time` | Nouveau début en secondes |
| `duration` | Nouvelle durée en secondes. L’audio est étiré ou contracté pour tenir dans cette durée, sans rogner le clip |
| `pitch_semitones` / `pitch_cents` | Transposition en nombres entiers de demi-tons et de cents |
| `track_id` | Piste de destination du clip. Une transaction ouverte avec `tx_begin` est également nécessaire |
| `disabled` | `true` empêche la lecture du clip sans le supprimer |
| `slip_offset` | Décalage de la forme d’onde en secondes, dans un sens ou dans l’autre |
| `gain_db` | Gain du clip en dB |
| `fade_in` / `fade_out` | Durées des fondus d’entrée et de sortie en secondes |
| `fade_in_curve` / `fade_out_curve` | Courbes des fondus, de `-1` (exponentielle) à `1` (logarithmique) en passant par `0` (linéaire) |

Modifier la durée (`duration`) ou la hauteur nécessite d’abord un rendu. Si le même appel modifie également le début, la piste, l’état `disabled`, le gain, les fondus ou le décalage du contenu, toutes les modifications sont appliquées ensemble une fois le rendu réussi. `set_clip` répond avant la fin du rendu, avec `derived_pending` à `true`. Appelez `get_clips` jusqu’à ce que cette valeur passe à `false`, puis vérifiez les valeurs du clip. En cas d’échec du rendu, aucune modification n’est appliquée et TayPE affiche un avertissement.

### `remove_clip`

Retire un clip de la bobine à partir de son `id`. Arrêtez d’abord le transport et ouvrez une transaction avec `tx_begin`.

### `rerender_midi_clip`

Refait le rendu d’un clip MIDI à travers l’instrument de sa piste. Sur une piste VSTi, le rendu se fait hors ligne. Sur une piste **MIDI Out**, TayPE capture en temps réel le retour audio sélectionné. Si **Audio Return** est réglé sur **None**, TayPE laisse passer l’audio actuel du clip tel quel, hors ligne, sans envoyer de MIDI au matériel.

Sur une piste archivée, cet appel, `commit_midi_draft` et `restore_original_midi_clip` sont refusés avec le message « Please unarchive to edit MIDI. ». Vous devez d’abord désarchiver la piste, car une piste archivée ne fait tourner aucun instrument et ne pilote aucun synthétiseur.

Après avoir validé des données MIDI avec `keep_unrendered` ou changé d’instrument, arrêtez le transport et appelez `rerender_midi_clip` avec l’identifiant `id` du clip pour en refaire le rendu.

### `get_midi_draft`

Lit le brouillon MIDI actuel du clip. Si le clip n’en a pas, TayPE en crée un à partir des données MIDI validées. Cette opération n’ouvre pas la fenêtre de l’éditeur.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip issu de données MIDI |

Renvoie le numéro de révision du brouillon, un indicateur de modification, les chemins des fichiers MIDI validé et d’origine, l’indication `committed_base_changed`, les limites temporelles du clip et un tableau `events` (`note_on`, `note_off`, `muted_note`, `cc`, `pitch_bend`, `channel_pressure`, `poly_pressure`, `program_change` ou `raw`).

`view_only: true` signifie que le clip se trouve sur une piste archivée ou sur une prise d’un bus de comping archivé. Vous pouvez lire ou abandonner son brouillon et ouvrir l’éditeur MIDI pour le consulter. Jusqu’au désarchivage, `replace_midi_draft`, `quantise_midi_draft`, `undo_midi_draft`, `redo_midi_draft` et `commit_midi_draft` sont refusés avec le message « Please unarchive to edit MIDI. ».

### `replace_midi_draft`

Remplace l’intégralité du brouillon par un jeu complet d’événements. L’opération s’annule en une seule fois dans le brouillon, indépendamment de l’historique d’annulation de la bobine. Elle n’écrit aucun fichier MIDI, ne modifie pas les chemins MIDI du clip et ne relance pas le rendu.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip issu de données MIDI |
| `expected_revision` | Doit correspondre à `draft_revision` renvoyé par `get_midi_draft` |
| `events` | Document de remplacement complet |

Si la révision du brouillon n’est plus à jour, l’appel est refusé et rien ne change. Si le chemin du fichier MIDI validé a changé, `committed_base_changed` le signale, mais vous pouvez toujours modifier et valider le brouillon.

### `quantise_midi_draft`

Règle ou applique la même quantification que l’éditeur MIDI. Elle porte sur tout le brouillon ou sur les événements filtrés selon une plage temporelle, un canal ou une hauteur que vous indiquez. La sélection de l’éditeur n’intervient jamais. Pour appliquer la quantification, indiquez `expected_revision`.

### `undo_midi_draft` / `redo_midi_draft`

Annule ou rétablit une modification du brouillon, indépendamment de l’historique d’annulation de la bobine.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `expected_revision` | Doit correspondre à `draft_revision` renvoyé par `get_midi_draft` |

### `commit_midi_draft`

Enregistre le brouillon dans le clip. `keep_unrendered` enregistre les nouvelles données MIDI en conservant l’audio tel quel. `render_now` enregistre les données MIDI puis relance le rendu. Dans ce cas, arrêtez d’abord le transport. Les données MIDI d’origine ne sont jamais écrasées.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip issu de données MIDI |
| `expected_revision` | Doit correspondre à `draft_revision` renvoyé par `get_midi_draft` |
| `action` | `keep_unrendered` ou `render_now` |

### `discard_midi_draft`

Abandonne le brouillon sans modifier les données MIDI ni l’audio du clip.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `expected_revision` | Doit correspondre à `draft_revision` renvoyé par `get_midi_draft` |

### `midi_editor`

Consulte l’état de la fenêtre de l’éditeur MIDI (`get`), l’ouvre (`open`) ou la ferme (`close`). Vous n’avez pas besoin de l’ouvrir pour lire, remplacer ou quantifier un brouillon. Si le brouillon contient des modifications non validées, la fermeture est refusée tant que vous n’avez pas choisi **Render Now**, **Keep Unrendered** ou **Discard Edits**. Si un rendu remplace les données MIDI validées, un brouillon sans modifications est mis à jour en conséquence. Un brouillon modifié s’ouvre tel quel avec un avertissement. Vous pouvez continuer à le modifier. À la fermeture, vous choisissez de conserver les nouvelles données MIDI sans refaire le rendu ou de lancer le rendu immédiatement.

### `restore_original_midi_clip`

Rétablit les données MIDI d’origine du clip. Arrêtez d’abord le transport. Vous pouvez annuler cette opération avec la commande d’annulation de la bobine. Le fichier MIDI d’origine n’est pas écrasé.

### `get_clip_audio`

Indique quel fichier audio le moteur lira pour un clip, en amont des inserts, du fader, des bus et du master. Cet outil en lecture seule ne renvoie pas les échantillons eux-mêmes.

Pour cela, ne vous fiez pas aux chemins renvoyés par `get_clips`. Un fichier en cours de rendu peut sembler présent alors que le moteur ne le lit pas. Cet outil détermine `asset_state` et `in_engine_graph` selon la même règle que le moteur.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip |

### `get_clips`

Dresse la liste des clips avec leurs positions et durées, leurs pistes, leurs médias et leur état.
Chaque objet clip comprend `clip_start` et `slip_offset`. Le début audible dans la source correspond à `clip_start + slip_offset`.

### `select_clip`

Sélectionne un clip par son identifiant. Sélectionner un clip sélectionne aussi la piste qui le contient.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip |

## ARA2

Les outils de traitement ARA2 s’ouvrent depuis les clips. Choisissez le fournisseur global dans le menu **ARA2** de TayPE. Melodyne est utilisé par défaut tant que vous n’en choisissez pas un autre. Les plug-ins réservés à ARA ne s’utilisent pas comme des inserts ordinaires. Les effets ARA2 à double mode peuvent aussi se charger comme des inserts classiques, sans ARA. Ces outils ne sont disponibles que si votre version de TayPE intègre ARA2.

### `ara2_transfer`

Transfère au fournisseur sélectionné l’audio du clip tel qu’il s’entend actuellement. La lecture peut se poursuivre, mais l’enregistrement doit être arrêté.

### `ara2_commit`

Effectue le rendu des modifications du fournisseur et fait du résultat le nouvel audio lu par le clip. La lecture peut se poursuivre, mais l’enregistrement doit être arrêté.

### `ara2_revert`

Rétablit l’audio d’origine du clip et refait si nécessaire le rendu de l’étirement temporel ou de la transposition. La lecture peut se poursuivre, mais l’enregistrement doit être arrêté.

### `ara2_status`

Renvoie l’état ARA2 actuel d’un clip : `none`, `editing` ou `melodyned`.

Paramètre des outils ARA :

| Paramètre | Description |
|---|---|
| `clip_id` | Identifiant du clip |
