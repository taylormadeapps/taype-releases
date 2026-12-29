# Les bobines

Une bobine regroupe tout ce qui constitue une session TayPE : la timeline, les pistes, les clips, le routage, l’état des plug-ins, les points de contrôle et les références aux médias nécessaires pour reprendre le travail.

## Sauvegarde automatique

Réglez l’intervalle entre les sauvegardes automatiques dans **Preferences > General > Reel Snapshot Interval**. Par défaut, il est de **1 minute**. La commande **Save** crée un point de contrôle auquel vous pourrez revenir.

Le décompte démarre à la première modification non sauvegardée. Le temps de lecture compte. Les modifications suivantes, le démarrage et l’arrêt de la lecture ne remettent pas le compteur à zéro.

Avec l’intervalle par défaut, modifiez quelque chose puis lancez la lecture.

* Arrêtez la lecture au bout de 45 secondes. Il reste 15 secondes. Si vous laissez le transport à l’arrêt, TayPE sauvegardera une fois ces 15 secondes écoulées.
* Poursuivez la lecture au-delà d’une minute. TayPE sauvegardera au prochain arrêt où il pourra le faire en toute sécurité. Les sauvegardes programmées restent en attente pendant la lecture et l’enregistrement.

La sauvegarde d’une prise est prioritaire. Si vous appuyez sur **Stop** pendant l’enregistrement, TayPE sauvegarde les nouvelles données audio, MIDI ou d’automation dès qu’elles sont prêtes, même si le délai n’est pas écoulé. Sortir de l’enregistrement en laissant la lecture se poursuivre (punch-out) ne déclenche pas de sauvegarde.

Si TayPE affiche **Saved, but the drive did not confirm it: a power cut could lose it**, le fichier qui vient d’être sauvegardé dans la bobine (un clip MIDI modifié, par exemple) est bien en place et TayPE l’utilise. Le disque n’a toutefois pas encore confirmé l’écriture. Une coupure de courant à ce stade pourrait entraîner la perte du fichier. Ouvrez **Tools > Session Log** pour savoir de quel fichier il s’agit et connaître la cause du problème.

Si vous avez déplacé ou supprimé un fichier multimédia en dehors de TayPE, la sauvegarde conserve la bobine et la référence au fichier. Remettez le fichier à son emplacement d’origine pour pouvoir réutiliser le clip.

La bobine conserve tous les réglages des plug-ins, y compris les kits de batterie complets. Si l’état sauvegardé d’un plug-in ne se charge pas, consultez **Restore Issues** pour identifier la piste et l’insert concernés. Cet état reste dans la bobine.

Sélectionner un Cut ou modifier l’écoute d’une piste via Auto Monitor lance le même décompte qu’une modification dans la table de mixage. Supprimer un point de contrôle n’interrompt pas le décompte en cours pour les modifications en attente.

Si vous quittez TayPE pendant la lecture ou en pause, le transport s’arrête avant la création du point de contrôle de fin de session.
Si TayPE signale un problème de sauvegarde, l’application reste ouverte et la session en cours reste accessible. Consultez **Tools > Session Log** pour en connaître la cause exacte. Cela ne signifie pas que la bobine est perdue.

## Points de contrôle

Créez un point de contrôle avant un montage délicat, une transformation importante du son ou une opération de nettoyage. La vue de l’historique permet d’examiner et de restaurer un point de contrôle.

Certains anciens points de contrôle font référence à des fichiers audio qu’ils n’ont pas sauvegardés. Si le retour à un tel point devait supprimer un fichier dont il a encore besoin, TayPE indique le nom du fichier et interrompt l’opération. Votre copie de travail reste en place. Enregistrez un nouveau point de contrôle pour conserver l’audio récupéré dans l’historique.

## Créer et ouvrir un paquet

La mise en paquet rassemble les éléments de la bobine en vue d’un transfert ou d’un archivage. Le dépaquetage permet de reconstituer la bobine pour travailler sur un autre ordinateur.

Pour créer un paquet à partir de la bobine ouverte :

1. Arrêtez la lecture et l’enregistrement.
2. Choisissez **File > Manage Reel > Pack Reel...**.
3. Choisissez **Full Pack** ou **Thin Pack**.
4. Indiquez où enregistrer le fichier `.tpak`.

* **Full Pack** inclut la bobine en cours, ses points de contrôle, son historique de sauvegarde et les médias utilisés par les Cuts actuels et les points de contrôle. Choisissez ce paquet complet pour l’archivage ou si une autre personne doit pouvoir revenir à vos points de contrôle.
* **Thin Pack** inclut la bobine en cours et uniquement les médias utilisés par les Cuts actuels. Les points de contrôle et l’historique de sauvegarde en sont exclus. Choisissez ce paquet allégé pour transmettre uniquement l’état actuel de votre travail.

Les deux types de paquets excluent les enregistrements et les fichiers audio importés qui ne sont utilisés ni par les Cuts actuels ni par les points de contrôle. Cela inclut les fichiers audio qui servent uniquement à une sauvegarde automatique. La bobine d’origine reste intacte. Conservez-la si vous risquez d’avoir besoin de ces fichiers plus tard.

Pour dépaqueter une bobine, choisissez **Open From File...** dans le navigateur de bobines, sélectionnez le fichier `.tpak`, puis indiquez où enregistrer la bobine.

Si TayPE ne peut pas sauvegarder le point de contrôle nécessaire avant la mise en paquet, l’opération s’arrête. Corrigez le problème signalé et relancez la commande Pack. Un paquet complet contient l’historique des mises à niveau de la bobine. Si l’index des points de contrôle d’un paquet est endommagé, TayPE laisse votre bobine actuelle ouverte.

Lorsqu’un ancien point de contrôle ne comporte aucune liste de médias, TayPE lit l’arrangement d’origine pour retrouver les fichiers nécessaires. Si un point de contrôle est illisible ou si sa liste de médias est endommagée, la mise en paquet s’arrête et TayPE indique de quel point il s’agit. Pour en savoir plus, ouvrez **Tools → Session Log**.

Si vous recevez un fichier `.tpak` dans un ancien format de bobine, ouvrez-le dans TayPE et choisissez **Upgrade to Current Format**. TayPE sauvegarde un [point de contrôle](reel-upgrades.md) avant de mettre à niveau la copie de travail. Le paquet reçu reste intact. Choisissez **Cancel** pour annuler l’opération sans créer de copie de travail.

## Alléger une bobine

**Thin Reel** crée une bobine qui contient les médias utilisés par vos Cuts actuels. La nouvelle bobine démarre sans points de contrôle ni historique de sauvegarde. La bobine d’origine conserve ses prises inutilisées, ses points de contrôle et son historique.

Ouvrez **File > Reel Browser...** et choisissez **Thin Reel...**, puis **Choose Destination...**. TayPE ouvre la nouvelle bobine dès qu’elle est prête. Si un fichier nécessaire manque ou ne peut pas être copié, TayPE indique le nom du fichier et interrompt l’opération sans ouvrir de nouvelle bobine.

## Navigateur de bobines

Choisissez **File > Reel Browser...** pour ouvrir le navigateur. Il répertorie les bobines récentes et celles que TayPE connaît, indique laquelle est ouverte et permet d’ouvrir, de dupliquer, de renommer et de supprimer des bobines, ainsi que de consulter et d’utiliser leur historique.

Cliquez sur un dossier pour en voir le contenu. Double-cliquez sur une bobine pour l’ouvrir. **Open From File...** permet d’ouvrir une bobine ou un paquet où qu’il se trouve sur votre Mac.

Pour afficher la bobine en cours dans le Finder, choisissez **File > Manage Reel > Reveal Reel in Finder**.

### Dupliquer, renommer ou supprimer une bobine

Faites un clic droit sur une bobine dans la liste et choisissez **Duplicate Reel**, **Rename** ou **Delete**. Si vous dupliquez la bobine ouverte, TayPE passe à la copie.

La commande **Delete** n’efface pas la bobine. Une fois la suppression confirmée, TayPE la déplace dans un dossier **Scrap Pile** situé dans votre dossier de bobines. Si la bobine est ouverte, TayPE la ferme au préalable.

Pour récupérer une bobine supprimée :

1. Choisissez **Show in Finder** dans le message **Moved to Scrap Pile**, ou repérez le dossier **Scrap Pile** dans le Finder.
2. Sortez la bobine de **Scrap Pile** et replacez-la dans votre dossier de bobines.
3. Choisissez **Refresh** dans le navigateur de bobines.

### Modèles

**Save Template...** enregistre la bobine actuelle comme modèle et la laisse ouverte. Enregistrez le modèle dans le dossier **Templates** proposé par TayPE. Aucun autre emplacement n’est accepté.

Pour partir d’un modèle, choisissez **From Template...**, sélectionnez un modèle et cliquez sur **Select Template**. Choisissez ensuite un nom et un emplacement. La nouvelle bobine est indépendante du modèle. Vous pouvez donc la modifier sans toucher à celui-ci. Vous trouverez les mêmes commandes dans le menu **File**, sous **Create from Template...** et **Manage Reel > Save Reel as Template...**.

### Bobines de démarrage

En temps normal, TayPE s’ouvre sur une nouvelle bobine prête à enregistrer. Le navigateur regroupe ces bobines sous **Starter Reels**. Dans le Finder, le dossier s’appelle **Starters**. Si vous ne touchez pas à la bobine de démarrage, TayPE la supprime quand vous ouvrez une autre bobine ou quittez l’application.

Pour reprendre le travail là où vous l’aviez laissé, activez **Open last reel on startup** dans le navigateur de bobines. Cette option est désactivée par défaut.
