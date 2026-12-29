# Utilitaires

## Envoyer un commentaire

### `submit_feedback`

Envoie un commentaire ou un rapport de plantage concernant TayPE. L’assistant doit vous présenter le rapport complet et vous demander votre accord avant tout envoi. Dès que l’outil est appelé, TayPE envoie le rapport sans vous le présenter au préalable. En cas d’échec de l’envoi, l’outil renvoie une erreur.

Le rapport contient :

- votre description
- les versions de TayPE et de macOS ainsi que le type de processeur
- votre interface audio, la fréquence d’échantillonnage et la taille du tampon
- les noms des plug-ins de la bobine et le nombre de pistes
- l’état de TayPE (à l’arrêt, en lecture ou en enregistrement)
- votre niveau de licence
- la date et l’heure ainsi que les noms des fichiers journaux

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `description` | Ce qui s’est passé ou votre suggestion, dans la limite de 10 000 caractères |

Paramètres facultatifs :

| Paramètre | Description |
|---|---|
| `type` | `feedback` (par défaut) ou `crash` |

## Licence

### `get_license_status`

Renvoie l’état actuel de la licence.

### `show_license_dialog`

Ouvre la boîte de dialogue de licence dans TayPE.
