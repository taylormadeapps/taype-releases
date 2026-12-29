# Moteur de console NAM

### `get_nam_amx` / `set_nam_amx`

Consultent ou modifient l’accélération AMX de NAM. Arrêtez le transport avant de modifier ce réglage, car TayPE reconstruit le graphe du moteur audio.

### `get_true_summing` / `set_true_summing`

Consultent ou modifient la préférence globale **True Summing** pour la sommation du master. Elle correspond au bouton **SUM** de la tranche master. Arrêtez le transport avant de la modifier.

### `set_preamp_nam`

Charge un profil NAM dans le préampli d’une piste. Si vous n’indiquez pas de nouveau gain de sortie, TayPE conserve les réglages NAM **Drive** et **Output** actuels de la piste.

### `clear_preamp_nam`

Retire le profil NAM sélectionné pour le préampli.

### `list_nam_profiles`

Énumère les packs de profils et les modèles disponibles en local.

### `set_mix_summing` / `get_mix_summing` / `clear_mix_summing`

Gèrent la sommation sur le bus master. `mode` peut prendre la valeur `clean`, `classic`, `totaype`, `nam` ou `md510`. `classic` correspond au mode **Modern** de l’application. Seul `nam` utilise un paramètre `profile`. Arrêtez le transport avant de régler ou de supprimer la sommation. `mix_band_mode` (`off`, `high` ou `low`) et `mix_split_hz` règlent la séparation en fréquence entre le signal traité et le signal direct (**Wet/Dry**).

### `search_tone3000`

Recherche des packs sur TONE3000.

### `download_tone3000`

Télécharge un pack TONE3000 dans la bibliothèque locale de profils.

### `list_local_profiles`

Énumère les profils locaux après la détection et le téléchargement des packs.
