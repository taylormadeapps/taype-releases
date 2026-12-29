# Enregistrement

### `get_record_mode` / `set_record_mode`

Consulte ou modifie le comportement à l’arrêt de l’enregistrement. `set_record_mode` accepte le paramètre `record_mode` avec les valeurs `return`, `punch` ou `do_over`. Toute autre valeur est interprétée comme `return`. Vérifiez donc la réponse.

### `get_loop_record_mode` / `set_loop_record_mode`

Consulte ou modifie le comportement de l’enregistrement en boucle.

Les valeurs acceptées sont `auto_punch`, `loop`, `dub` et `sooper_looper`. `loop` correspond au mode d’enregistrement appelé **Comp** dans l’application. Avec `dub`, chaque tour terminé est immédiatement relu pendant le tour suivant. Tous les nouveaux tours sont validés comme autant de prises de comping distinctes et actives.

### `record_start`

Lance l’enregistrement des pistes indiquées.

Indiquez `track_id` pour une seule piste ou `track_ids` pour un enregistrement multipiste. Une piste archivée ou une prise dont le bus de comping est archivé est refusée avec le message « Please unarchive to record. » (désarchivez la piste pour enregistrer). Si la vue Automation est active, `record_start` lance à la place l’enregistrement de l’automation et les identifiants des pistes sont facultatifs.

### `record_stop`

Finalise la passe d’enregistrement en cours. Cette commande agit directement sur la prise. Son effet diffère de celui du bouton d’enregistrement du transport.

Si aucun enregistrement n’est en cours et qu’aucune prise inachevée n’est en attente, le premier appel renvoie `Not recording` sans créer de `generation` en échec. Une `generation` valide permet encore d’obtenir le résultat final une fois l’enregistrement terminé.

Pour l’audio, le premier appel ne prend aucun paramètre. La réponse comprend :

- `recording_kind` : `audio` ou `automation`
- `status` : `pending`, `failed`, `recovery_required`, `completed` ou `discarded`
- `generation` : identifiant positif à utiliser pour poursuivre le traitement de la prise audio
- `retryable` : indique si la poursuite automatique est autorisée
- `recovery_can_retry` : indique si une nouvelle tentative explicite de récupération est possible sans risque
- `recovery_can_discard` : indique si les conditions permettent une suppression explicite et définitive
- `transport_disposition` : `not_owned`, `pending`, `applied` ou `failed`
- `error` : nom stable de l’erreur de finalisation
- `clips` : détails des clips validés une fois l’opération terminée
- `trailing_partial_omitted` : `true` si **Discard Incomplete Takes** a écarté un dernier tour incomplet après au moins un tour complet. Il ne s’agit pas d’un défaut d’enregistrement

`transport_disposition` indique ce que fait le transport une fois le sort de la prise réglé, indépendamment de l’état de la prise. `not_owned` signifie qu’une fonction de rappel de fin de traitement ou un observateur intervenu plus tard se charge de l’action. `pending` signifie que l’enregistrement ou une action du gestionnaire sur le transport n’est pas encore terminé. `applied` signifie que le gestionnaire a bien appliqué le comportement demandé. `failed` signifie que la prise a atteint l’état final `completed` ou `discarded`, mais que l’action demandée sur le transport n’a pas pu aboutir. Cet échec ne réactive pas la prise et ne change pas son état final.

Si la réponse pour l’audio indique `pending` ou `failed` avec `retryable: true`, rappelez `record_stop` en donnant à `generation` la valeur reçue.

Avec `status: "failed"`, la prise est toujours conservée, une nouvelle tentative est possible et l’état reste provisoire. Seuls `completed` et `discarded` sont définitifs.

Si la réponse indique `recovery_required`, cessez d’interroger l’outil même si la prise est toujours active. La réponse indique toujours `retryable: false` pour éviter qu’un client automatisé ne boucle ou ne détruise des médias par inadvertance. Présentez à l’utilisateur les options de récupération disponibles, puis appelez `record_stop` avec la même `generation` et donnez à `recovery_action` la valeur choisie, `retry` ou `discard`.

Ne proposez une action que si le champ `recovery_can_*` correspondant vaut true. La suppression est définitive et doit être choisie explicitement par l’utilisateur. Si elle réussit, l’outil renvoie l’état final `status: "discarded"`. La prise n’est pas signalée comme achevée. Le champ `recording` ne passe à `false` que dans les états finaux `completed` et `discarded`.

Une fois la prise terminée, un nouvel appel avec la même `generation` renvoie le même résultat. Il ne relance ni la tentative ni la suppression. Seul `transport_disposition` peut encore passer de `pending` à `applied` ou `failed`. Les anciens résultats expirent. Interrogez donc l’outil sans tarder.

Une prise à l’état `recovery_required` bloque tout nouvel enregistrement jusqu’à ce que vous relanciez la récupération ou supprimiez la prise. Tant qu’une transaction est ouverte, `record_stop` peut uniquement renvoyer le résultat d’une prise déjà terminée.

Si l’enregistrement de l’automation est en cours, `record_stop` valide de façon synchrone l’automation des paramètres manipulés et renvoie `status: "completed"`, `generation: 0` et le nombre de paramètres manipulés à la place des clips.

### `inject_midi`

Envoie une note MIDI dans le circuit de jeu en direct pour effectuer un test, utiliser une commande virtuelle ou travailler avec un assistant.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `note` | Numéro de note MIDI, de 0 à 127 |
| `velocity` | Vélocité, de 0 à 127. Une vélocité de `0` envoie un message de fin de note |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `type` | `note_on` (par défaut) ou `note_off` |
| `channel` | Canal MIDI, de 1 à 16. Valeur par défaut : `1` |
