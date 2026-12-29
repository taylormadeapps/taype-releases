# Cuts

Les Cuts sont des sections nommées de la timeline d’une bobine.

### `get_project`

Renvoie le modèle complet du projet pour la bobine courante, notamment le Cut sélectionné, les pistes, l’état du transport, les Cuts et la disposition des clips.

### `list_cuts`

Donne les noms des Cuts de la bobine courante et indique lequel est sélectionné.

### `select_cut`

Sélectionne un Cut par son nom (`name`). Arrêtez d’abord le transport.

### `add_cut`

Crée un Cut. Arrêtez d’abord le transport.

### `duplicate_cut`

Duplique le Cut sélectionné. Arrêtez d’abord le transport. Dans la copie, qui est distincte de **Main**, les plages des marqueurs qui renvoyaient à un Cut conservent leurs limites mais passent à **No Cut**.

### `rename_cut`

Renomme un Cut. Arrêtez d’abord le transport. Le Cut **Main** ne peut pas être renommé.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `name` | Nom actuel du Cut |
| `new_name` | Nouveau nom. Aucun autre Cut ne doit déjà porter ce nom |

### `delete_cut`

Supprime un Cut par son nom (`name`). Arrêtez d’abord le transport et ouvrez une transaction avec `tx_begin`. Le Cut **Main** ne peut pas être supprimé.

## Marqueurs

Chaque Cut possède ses propres marqueurs.

### `add_marker`

Ajoute un marqueur à l’emplacement de la tête de lecture ou à la position indiquée. Cette opération est possible pendant la lecture et l’enregistrement.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `position` | Position du marqueur en secondes |
| `name` | Nom du marqueur |
| `color` | Valeur de couleur du marqueur |

### `set_marker`

Modifie la position, le nom, la couleur ou la plage **No Cut** d’un marqueur ou, sur **Main**, le Cut qui lui est affecté. Cette opération est possible en lecture, mais pas pendant l’enregistrement.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `id` | Identifiant du marqueur |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `position` | Nouvelle position du marqueur |
| `name` | Nouveau nom du marqueur |
| `color` | Nouvelle valeur de couleur du marqueur |
| `cut_region` | `disable`, `no_cut` ou `cut` |
| `assigned_cut_id` | Identifiant du Cut à affecter au marqueur, autre que **Main** |
| `range_end_seconds` | Position de fin explicite de la plage du marqueur, en secondes |

### `set_marker_cut_assignment`

Sur n’importe quel Cut, règle un marqueur sur `disable` ou `no_cut`. Lorsque **Main** est sélectionné, permet aussi d’affecter un autre Cut au marqueur. Le marqueur prend alors le nom de ce Cut, suivi au besoin d’un numéro pour éviter les doublons. Sur tous les Cuts, `range_end_seconds` permet de redimensionner la plage explicite. Sa fin peut dépasser les marqueurs ponctuels ordinaires, mais elle est limitée au début du prochain marqueur de plage.

### `populate_marker_from_cut`

Copie le Cut affecté dans la plage du marqueur, écrase les clips de cette plage et fait passer le marqueur à **No Cut**.

### `delete_marker_time` / `insert_marker_time`

Supprime ou insère une durée correspondant à la plage du marqueur. La suppression retire le marqueur de début et décale la suite vers la gauche. L’insertion laisse le marqueur de début en place et décale la suite vers la droite.

### `remove_marker`

Retire un marqueur du Cut sélectionné. Cette opération est possible en lecture, mais pas pendant l’enregistrement.

### `goto_previous_marker` / `goto_next_marker`

Place la tête de lecture sur le marqueur précédent ou suivant du Cut sélectionné. La navigation par marqueurs est bloquée pendant l’enregistrement.

### `goto_marker`

Place la tête de lecture sur le marqueur dont vous indiquez le numéro, à partir de 1.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `index` | Numéro du marqueur |
