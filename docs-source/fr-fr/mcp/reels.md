# Gestion des bobines

### `save_reel`

Enregistre immédiatement l’état actuel de la bobine sur disque. Pour créer un point de contrôle auquel vous pourrez revenir, utilisez plutôt `create_checkpoint`.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `name` | Si vous indiquez un nouveau nom, TayPE duplique la bobine et passe à la copie. Si aucune bobine n’est ouverte, `name` est obligatoire et TayPE crée une bobine |

TayPE refuse tout appel à `save_reel` pendant l’enregistrement audio ou l’écriture de l’automation, pendant l’arrêt ou la finalisation d’un enregistrement et tant qu’une prise dont la finalisation a échoué reste à récupérer ou à supprimer. Commencez par arrêter la prise ou régler le problème. L’enregistrement sur disque reste possible en lecture normale.

### `open_reel`

Ouvre une bobine par son nom (`name`). Arrêtez d’abord le transport. TayPE recherche la bobine parmi les bobines récentes, puis dans le dossier **Reels**.

Si une mise à niveau est nécessaire, la bobine ne s’ouvre pas et la réponse indique `schema_migration_required`. Appelez `migrate_reel` avec le même `name`, puis appelez à nouveau `open_reel`.

### `import_aaf` / `export_aaf`

Sous macOS, indiquez à `import_aaf` le chemin absolu du fichier AAF (`path`) et celui de la bobine à créer (`destination`). L’outil crée et ouvre une nouvelle bobine dont le Cut **Main** contient l’audio importé. Arrêtez le transport avant l’importation.

`export_aaf` prend un chemin absolu (`destination`) et exporte la timeline **Main** de la bobine ouverte dans un fichier AAF avec l’audio incorporé, quel que soit le Cut sélectionné. Les deux outils exigent une nouvelle destination et renvoient le chemin obtenu ainsi que les éventuels avertissements liés à l’échange de données.

### `list_reels`

Dresse la liste des bobines du dossier **Reels**.

### `get_reel_info`

Lit les métadonnées, l’état et les informations de version de la bobine courante.

### `close_reel`

Ferme la bobine courante en toute sécurité. Arrêtez d’abord le transport.

### `duplicate_reel`

Duplique la bobine courante sous un nouveau nom (`name`) et passe à la copie. Arrêtez d’abord le transport.

### `rename_reel`

Attribue à la bobine courante le nom indiqué dans `name`. Arrêtez d’abord le transport.

## Points de contrôle

### `create_checkpoint`

Crée un point de contrôle de la bobine courante. Vous pouvez lui donner un nom (`name`). Arrêtez d’abord le transport.

### `list_checkpoints`

Dresse la liste des points de contrôle de la bobine.

### `list_reel_history`

Dresse la liste détaillée des entrées de l’historique. Réglez `include_timed_saves` sur `true` pour inclure les sauvegardes périodiques.

### `revert_to_checkpoint`

Restaure un point de contrôle. Indiquez son `id` ou son `name`. Arrêtez d’abord le transport.

### `restore_reel_history`

Restaure une entrée de l’historique. Indiquez sa `revision` telle que la renvoie `list_reel_history`. Arrêtez d’abord le transport.

### `delete_checkpoint`

Supprime un point de contrôle. Indiquez son `id` ou son `name`. Arrêtez d’abord le transport.

## Mise en paquet et allègement

### `pack_reel` / `unpack_reel`

Crée un paquet pour transférer la bobine courante ou dépaquette une bobine et l’ouvre. Arrêtez d’abord le transport.

Paramètres facultatifs de `pack_reel` :

| Paramètre | Description |
|---|---|
| `destination` | Chemin absolu du paquet. Par défaut, le fichier est créé à côté de la bobine. Aucun fichier existant n’est remplacé |
| `thin` | Avec `true`, seuls les médias actuellement utilisés par la bobine sont inclus, sans l’historique |

Paramètres de `unpack_reel` :

| Paramètre | Description |
|---|---|
| `path` | Obligatoire. Chemin absolu du paquet de la bobine |
| `destination` | Facultatif. Chemin absolu de la bobine dépaquetée |

### `preview_thin_reel` / `thin_reel`

`preview_thin_reel` indique quels médias seraient conservés et lesquels seraient exclus.

`thin_reel` crée une copie allégée de la bobine courante et l’ouvre. La copie ne contient que les médias utilisés actuellement, sans l’historique. La bobine d’origine reste intacte. Arrêtez d’abord le transport. Le paramètre facultatif `destination` définit le chemin absolu de la copie.

### `reveal_reel`

Affiche la bobine dans le Finder.

## Compatibilité et mises à niveau

### `find_last_compatible_checkpoint`

Recherche dans la bobine courante le point de contrôle le plus récent que cette version de TayPE peut ouvrir sans risque.

### `branch_from_last_compatible`

Crée une branche de la bobine courante à partir de son dernier point de contrôle compatible. Utilisez cette commande si la bobine nécessite une version plus récente de TayPE que la vôtre et que vous souhaitez travailler sans risque sur une branche distincte.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `branch_name` | Nom de branche suggéré. TayPE détermine le nom définitif à partir du libellé du point de contrôle. |

### `migrate_reel`

Convertit la bobine au format actuel. TayPE crée un point de contrôle avant la mise à niveau, puis met à niveau la bobine. Ces deux étapes forment une seule opération dans l’historique. Arrêtez d’abord le transport. Si la bobine est ouverte, TayPE la ferme. Appelez ensuite `open_reel` pour ouvrir la bobine mise à niveau.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `name` | Nom de la bobine sur disque |
