# Préférences audio et affectation des entrées et sorties

Dans **Preferences → Audio**, choisissez l’interface et les canaux physiques que TayPE proposera pour l’enregistrement, l’écoute et le raccordement d’appareils externes.

## Périphériques audio

Choisissez d’abord le périphérique de sortie. Si l’interface utilise des périphériques distincts pour l’entrée et la sortie, un sélecteur **Input device** apparaît également. Le menu de taille du tampon propose les tailles en puissances de deux prises en charge par le matériel.

TayPE travaille toujours à 48 kHz. Le rééchantillonnage (**Resampling**) est désactivé par défaut. Tant qu’il est désactivé, TayPE demande à l’interface de fonctionner à 48 kHz et vous ne pouvez pas modifier la fréquence dans le menu **Sample rate**.

N’activez **Resampling** que si votre interface doit fonctionner à une autre fréquence. Le menu **Sample rate** affiche alors les fréquences proposées par l’interface et TayPE convertit le signal à l’entrée et à la sortie. Si TayPE détecte que l’interface fonctionne à une autre fréquence, il active lui-même **Resampling** et vous en informe. Dès que l’interface fonctionne à 48 kHz, TayPE désactive à nouveau **Resampling**.

Après avoir modifié le périphérique ou le routage, cliquez sur **Apply Audio Changes**. TayPE conserve la configuration actuelle tant que vous n’avez pas appliqué vos choix.

Si vous branchez ou débranchez d’autres périphériques, vos choix en attente sont conservés. Seules les listes de périphériques sont mises à jour. En revanche, si la configuration utilisée par TayPE change, ou si le branchement ou le débranchement concerne le périphérique actif, votre interface préférée ou un périphérique que vous venez de sélectionner, la page réaffiche la configuration en service et vos choix en attente sont effacés.

## Affectation des canaux

Une configuration d’affectation permet de donner des noms explicites aux canaux de l’interface et de choisir ceux qui apparaîtront dans les sélecteurs de routage de TayPE.

- Choisissez une configuration existante dans **Channel mapping**.
- Utilisez **Add** pour créer une configuration distincte pour un autre studio ou un autre routage.
- Utilisez **Edit** pour renommer les canaux ou les rendre disponibles ou indisponibles.

Les canaux conservent exactement l’ordre indiqué par le périphérique audio. Renommer un canal ne change que son libellé. Sa position reste la même. Les paires stéréo sont classées selon la position physique de leur premier canal.

La configuration sélectionnée détermine les choix proposés pour les réglages suivants :

- **Master output pair** : paire de sorties du Master
- **Metronome output** : sortie du métronome
- **Default stereo input** : entrée stéréo par défaut
- **Default mono input** : entrée mono par défaut

Le métronome peut suivre la sortie principale (**Master output**) ou utiliser une autre sortie de la configuration.

## Routages indisponibles

TayPE conserve tout routage enregistré dont le canal est désactivé, déconnecté ou absent. Le sélecteur indique que ce routage est indisponible. TayPE ne bascule pas de lui-même sur un autre canal. Si vous souhaitez en utiliser un autre, choisissez-le.

Lorsque les canaux de l’interface changent, les routages de la bobine, les entrées et sorties matérielles (Hardware I/O) et les sorties directes ne sont pas non plus redirigés à votre insu.

## En l’absence du périphérique préféré

Si l’interface préférée est débranchée ou indisponible, TayPE peut ouvrir un périphérique audio de remplacement afin que vous puissiez continuer à travailler. Tant qu’il l’utilise :

- les sélecteurs d’affectation et de routage restent liés à l’interface préférée ;
- les routages indisponibles de l’interface préférée restent visibles, mais grisés ;
- les noms des canaux du périphérique de remplacement ne se substituent pas aux libellés de l’interface préférée ;
- les routages explicitement définis pour l’enregistrement, l’écoute, Hardware I/O et les sorties directes ne sont pas reportés sur les canaux de même numéro du périphérique de remplacement ;
- appliquer les préférences ne peut pas écraser la configuration préférée avec les routages du périphérique de remplacement ;
- la dernière taille de tampon audio validée reste en vigueur si le périphérique de remplacement la prend en charge.

Rebranchez l’interface préférée pour rétablir ses affectations et ses routages. Pour la remplacer, sélectionnez un autre périphérique disponible dans les préférences audio et appliquez le changement.

## Compensation de la latence matérielle

Utilisez **Measure latency** si une boucle analogique ou numérique externe nécessite une correction manuelle de la latence aller-retour. Reliez la sortie indiquée à l’entrée demandée, lancez la mesure et ne conservez la compensation obtenue que si le test aboutit.
