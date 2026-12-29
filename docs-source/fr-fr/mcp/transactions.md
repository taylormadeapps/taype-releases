# Transactions

Les transactions regroupent plusieurs appels d’outils en une seule modification que vous pouvez annuler en bloc.

Utilisez une transaction pour une tâche en plusieurs étapes, par exemple créer des pistes, les router, charger les inserts et régler les niveaux de départ.

### `tx_begin`

Ouvre une transaction. Donnez-lui un libellé `label` court et explicite. Arrêtez d’abord le transport. La réponse fournit un `tx_id`.

### `tx_commit`

Valide la transaction. Indiquez son `tx_id`.

### `tx_abort`

Interrompt la transaction et annule toutes ses modifications. Indiquez son `tx_id`.

## Tant qu’une transaction est ouverte

`play`, `stop`, `seek`, `print_mix` et `record_start` sont refusés jusqu’à la validation ou à l’annulation de la transaction.

Si un assistant laisse une transaction ouverte, choisissez **Edit > Release MCP Lock...** dans TayPE et confirmez. TayPE annule les modifications de l’assistant et rétablit la bobine dans son état d’avant la transaction. Cette commande n’apparaît que lorsqu’une transaction est ouverte.

Si l’assistant se déconnecte alors qu’une transaction est ouverte, TayPE annule ses modifications de la même manière.
