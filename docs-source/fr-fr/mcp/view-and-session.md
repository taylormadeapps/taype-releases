# Affichage et session

## État de l’affichage

### `get_view_state`

Renvoie la vue actuelle, la piste sélectionnée, les états des modes Focus, Archive, Spill et E-Zoom, le mode de la règle, la largeur de la table de mixage et les réglages d’interface associés.

### `set_view_state`

Modifie les réglages d’affichage en un seul appel.

### `set_automation_view`

Active ou désactive la vue Automation et permet de choisir le paramètre affiché.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `enabled` | Indique si la vue Automation est affichée. Omettre ce champ la désactive. Envoyez donc `true` si vous modifiez `display` |
| `display` | `volume`, `pan` ou `width` |

### `set_focus`

Active ou désactive le mode Focus. Ce mode affiche les pistes qui contiennent des clips à la position de la tête de lecture ou, si la boucle est activée, dans la boucle. Il affiche aussi les bus qu’elles alimentent, les pistes armées et celles dont l’écoute d’entrée est activée. Si vous indiquez `tags`, il affiche à la place les pistes portant ces étiquettes.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `enabled` | Indique si le mode Focus est activé. Omettre ce champ désactive ce mode |
| `tags` | Liste des étiquettes à afficher |
| `filter_mode` | `or` affiche les pistes qui portent au moins une des étiquettes. `and` affiche uniquement celles qui les portent toutes |

### `set_archive_view`

Active ou désactive la vue Archive avec `enabled`. Lorsqu’elle est activée, seules les pistes archivées et la piste master sont visibles. Lorsqu’elle est désactivée, les pistes archivées sont masquées. Omettre `enabled` désactive cette vue.

### `set_spill`

Limite l’affichage au bus sélectionné et aux pistes qui l’alimentent par leur sortie ou un départ. Lorsque le mode Spill est activé, sélectionner un autre bus ou le master recentre l’affichage sur celui-ci. Sélectionner une piste qui n’est pas un bus conserve le dernier bus affiché en mode Spill.

### `set_e_zoom`

Active ou désactive E-Zoom.

### `set_ruler_mode`

Change le mode d’affichage de la règle.

### `select_track`

Sélectionne une piste par son identifiant. En mode Spill, sélectionner un bus ou le master recentre l’affichage sur celui-ci.

### `select_clip`

Sélectionne un clip par son identifiant. Sa piste est également sélectionnée.

### `tab_to_transient`

Déplace la tête de lecture dans le sens choisi jusqu’au premier transitoire, début ou fin de clip rencontré. TayPE cherche dans les clips sélectionnés. Si aucun clip n’est sélectionné, il cherche dans les clips des pistes sélectionnées. Si aucune piste n’est sélectionnée, il cherche dans les clips de toutes les pistes non archivées.

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `direction` | `next` ou `previous` |

## Données d’automation

### `list_automation_targets`

Énumère les cibles d’automation actuellement disponibles sur une piste pour la table de mixage et les plug-ins. Utilisez l’objet `target` renvoyé tel quel avec les outils d’automation. Les cibles de la table de mixage indiquent les plages de réglage propres aux commandes. Celles des plug-ins utilisent des valeurs normalisées de 0 à 1. Indiquez `include_unavailable: true` pour inclure les commandes de mixage répertoriées mais absentes dans la configuration actuelle des modules ou des modes de la piste.

Les appels d’automation de plug-ins nécessitent que le catalogue des paramètres de l’insert actif soit prêt afin que l’identifiant du paramètre puisse être vérifié. Dans le cas contraire, ils échouent sans lire ni modifier la bobine.

### `get_automation_points`

Renvoie les points d’automation d’une cible structurée dans le Cut sélectionné. Fonctionne aussi pendant l’enregistrement et la finalisation d’une prise.

### `set_automation_points`

Remplace les points d’automation d’une cible structurée dans le Cut sélectionné. Les points doivent être classés par ordre chronologique. Un point peut comporter le champ facultatif `stop_after: true`. Il clôt alors une section d’automation de la table de mixage ou d’un plug-in et ramène le paramètre à sa valeur statique mémorisée jusqu’à ce qu’un autre point ouvre une nouvelle section.

### `clear_automation`

Supprime tous les points d’automation d’une cible structurée dans le Cut sélectionné.

### `set_automation_enabled`

Active ou désactive le couloir d’automation d’une cible pour l’ensemble de la bobine. Un couloir désactivé conserve ses points, mais la lecture les ignore et utilise la valeur de mixage mémorisée. L’outil prend un paramètre booléen supplémentaire, `enabled`. `get_automation_points` indique l’état actuel dans son champ `enabled`.

`set_automation_points`, `clear_automation` et `set_automation_enabled` sont refusés pendant l’enregistrement audio ou l’écriture de l’automation, pendant l’arrêt ou la finalisation d’un enregistrement et tant qu’une prise dont la finalisation a échoué reste à récupérer ou à supprimer. Ils fonctionnent en lecture normale. Vous pouvez les regrouper dans une transaction MCP si aucun enregistrement n’est en cours.

Paramètres des outils d’automation :

| Paramètre | Description |
|---|---|
| `track_id` | Piste cible |
| `target` | Cible structurée renvoyée par `list_automation_targets` |

Une cible de la table de mixage comprend `kind: "mixer"` et `parameter_id`, ainsi que `object_id` lorsque la commande appartient à une destination de départ ou à une instance d’insert. Une cible de plug-in comprend `kind: "plugin"`, `parameter_id`, `plugin_instance_id` et `plugin_uid`. Les numéros d’emplacement indiquent uniquement la position des inserts et ne permettent pas d’identifier une cible d’automation.

Les valeurs des points de la table de mixage utilisent les unités propres à ses commandes. Par exemple, `send.level` accepte et renvoie des valeurs de 0 à 2. Toute valeur supérieure est ramenée à 2. Les valeurs des points de plug-ins utilisent la plage normalisée de l’hôte, de 0 à 1.

## Annuler et rétablir

### `undo` / `redo` / `get_undo_state`

Permettent de parcourir l’historique d’annulation et de vérifier si vous pouvez annuler ou rétablir une opération. Comme les autres modifications, `undo` et `redo` sont refusés tant que `get_reel_info` indique `graph_busy: true`, par exemple pendant le chargement des plug-ins d’une piste qui vient d’être désarchivée.

## Thème

### `set_theme` / `get_theme`

Modifient ou consultent les réglages de thème et de contraste.

## Session

### `status`

Renvoie un aperçu de l’état de l’application et de la session.

### `callsign_get` / `callsign_set`

Permettent de lire ou de définir le mot d’appel du studio utilisé par l’assistant. Par défaut, c’est `tape`. Au début de la session, appelez `callsign_get`. Si l’utilisateur commence une demande par ce mot, interprétez la suite comme une commande directe.
