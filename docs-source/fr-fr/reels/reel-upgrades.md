# Mise à niveau des bobines

Lorsque le format des bobines évolue, TayPE peut mettre à niveau les anciennes bobines.

## Avant la mise à niveau

TayPE crée un point de contrôle de sécurité avant de mettre une bobine à niveau. Si la conversion échoue en cours de route, TayPE rétablit l’état précédent de la bobine.

## Ouvrir une bobine plus récente

Pour éviter toute perte de données à votre insu, les anciennes versions de TayPE refusent d’ouvrir les bobines qui nécessitent une version plus récente. Le message **Reel needs newer Taype** indique la version minimale requise.

Si la bobine contient un point de contrôle compatible avec votre version, vous avez le choix entre deux options :

* **Open Last Compatible Checkpoint** ouvre ce point de contrôle sur une nouvelle branche de l’historique. Les travaux plus récents restent dans l’historique. Même après la mise à jour de TayPE, la bobine s’ouvrira toujours sur cet état antérieur. Pour retrouver vos travaux plus récents, restaurez-les depuis l’historique dans le navigateur de bobines.
* **Cancel** laisse la bobine en l’état.

En l’absence de point de contrôle compatible, installez la version indiquée de TayPE pour ouvrir la bobine.

Si le point de contrôle créé lors de la mise à niveau est introuvable, TayPE recherche le point de contrôle compatible le plus récent qu’il puisse encore ouvrir. L’avertissement précise toujours la version de l’application requise pour ouvrir l’état plus récent.

## Égalisation mono dans le format de bobine 1.18

Les anciennes versions appliquaient deux fois l’égalisation de la tranche aux pistes mono. Lors de la mise à niveau, TayPE règle la pente des deux [filtres](../channel-strip/filters.md) de chaque tranche mono existante sur 24 dB par octave, même si les filtres sont désactivés. Les fréquences et l’état activé ou désactivé restent tels que vous les aviez enregistrés.

TayPE double aussi les valeurs de gain en dB des graves, des médiums et des aigus, et adapte leur automation dans tous les Cuts. Un réglage de +4,3 dB passe à +8,6 dB. Un réglage de −12 dB atteint la limite de −18 dB. Les réglages d’égalisation dynamique et les pistes stéréo restent inchangés.

Réécoutez le résultat avant d’exporter le mixage. La forme de la courbe d’accentuation ou d’atténuation peut changer, et les gains qui dépassaient ±9 dB atteignent la limite. Le journal de session répertorie les pistes concernées et les réglages qui ont atteint cette limite. Le point de contrôle antérieur à la mise à niveau conserve les réglages d’origine.

## Après la mise à niveau

Une fois la bobine mise à niveau, continuez à utiliser une version de TayPE qui peut l’ouvrir.

Si vous devez partager la bobine avec quelqu’un qui utilise une version antérieure, faites-en une copie avant la mise à niveau :

1. Choisissez **Cancel** lorsque TayPE propose de mettre la bobine à niveau.
2. Copiez la bobine dans le Finder ou ouvrez-la dans l’ancienne version de TayPE et créez-y un paquet.
3. Rouvrez la bobine d’origine et choisissez **Upgrade to Current Format**.
