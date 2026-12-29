# Premiers pas

La [rubrique de téléchargement de TayPE](https://taype.ruminantaudioworks.com/product/#download) indique la version actuelle de TayPE pour macOS sous **Download now**. Ouvrez **Release notes** pour découvrir les changements apportés par cette version.

Sur votre téléphone, choisissez **On your phone? Email yourself the download link.** sur la page d’accueil ou la page produit de TayPE. Saisissez votre adresse et appuyez sur **Send links**. Vous recevrez par e-mail le lien de téléchargement pour macOS et une explication du principe de l’essai fondé sur la confiance. Vous pouvez essayer TayPE sans carte bancaire ni inscription par e-mail. RAW ne conservera pas votre adresse et ne vous inscrira à aucune liste de diffusion. Vous pouvez demander deux envois par adresse et par produit. Il faut ensuite attendre 24 heures avant de renouveler la demande pour ce produit. L’option d’envoi par e-mail n’apparaît que dans la version mobile du site.

TayPE s’ouvre sur une bobine prête à l’emploi, avec une timeline, des commandes de transport, une piste sélectionnée et sa tranche de console. Enregistrez ou importez de l’audio ou du MIDI sur vos pistes, travaillez le son et gardez les prises qui vous plaisent.

L’écran de démarrage reste au premier plan dans TayPE jusqu’à la fin du lancement, sauf si vous passez à une autre application. Il indique la version complète du logiciel (par exemple `v1.2.0 · beta 1`).

Lorsque TayPE détecte des plug-ins nouveaux ou modifiés, il commence par les analyser. L’écran de démarrage affiche une barre de progression et le nom du plug-in en cours d’analyse. Il n’y a pas de limite de temps. La première analyse peut être longue, notamment pour les plug-ins qui vérifient une licence iLok. Au bout de 30 secondes sur un même plug-in, le bouton **Skip Plug-in** apparaît à côté de son nom. Cliquez dessus pour passer au suivant. Dans **Tools > Plugin Manager**, le plug-in ainsi ignoré porte la mention **Needs Attention**, mais vous pouvez quand même l’insérer. Son premier chargement termine l’analyse. Son nom réel apparaît alors dans son emplacement et dans le gestionnaire de plug-ins, qui lui attribue le statut **Validated**.

Sur l’écran d’accueil, choisissez **Let's Roll** ou cliquez sur l’icône de fermeture en haut à gauche pour continuer avec la bobine en cours.

## Votre dossier utilisateur

TayPE conserve vos bobines, vos exports (prints), vos préréglages, vos profils NAM et d’autres fichiers dans le dossier utilisateur indiqué sous **TayPE User Folder** dans **Preferences > General**. Si TayPE ne peut pas y écrire au démarrage, il utilise un dossier Taype dans votre dossier Musique et vous en avertit. S’il n’a pas pu enregistrer ce changement dans ses réglages, le message le précise. TayPE réessaie lorsque vous quittez l’application. En cas de nouvel échec, TayPE tente à nouveau d’utiliser le dossier d’origine au prochain démarrage.

Si TayPE ne peut écrire dans aucun des deux dossiers, le message **User Folder Unavailable** indique les emplacements essayés. Vérifiez que le disque est connecté et que vous pouvez y écrire, puis redémarrez TayPE. Vous pouvez aussi choisir un autre dossier avec **Change...** dans **Preferences > General**.

Lorsque vous choisissez un autre dossier avec **Change...**, TayPE vous demande quoi faire de vos fichiers existants :

- **Move Library** les déplace vers le nouveau dossier. Si celui-ci se trouve sur un autre disque, TayPE copie les fichiers et conserve l’ancien dossier en ajoutant **.moved-** suivi de la date et de l’heure à son nom. Vérifiez d’abord la nouvelle bibliothèque. Vous pourrez ensuite supprimer vous-même l’ancien dossier pour récupérer de l’espace.
- **Switch Only** laisse les fichiers dans l’ancien dossier. TayPE utilisera désormais le nouveau dossier.

Si le nouveau dossier contient déjà des fichiers, seule l’option **Switch Only** est disponible. Dans les deux cas, TayPE ferme la bobine en cours et doit redémarrer. Terminez au préalable tout enregistrement ou export en cours.

## Rechercher des mises à jour

Choisissez **Check for Updates** sur l’écran d’accueil ou dans **About Taype**. Si la recherche au démarrage est désactivée, la boîte de dialogue s’ouvre avec l’option **Check for updates on startup** cochée. Décochez-la pour effectuer une recherche ponctuelle. L’option **Don’t ask about startup again** apparaît alors, décochée. Cochez-la si vous ne souhaitez plus voir cette question lors des prochaines recherches manuelles. Cliquez sur **Check for Updates** pour lancer la recherche et enregistrer votre choix. L’icône de fermeture et la touche Échap ferment la boîte de dialogue sans enregistrer votre choix.

Lorsque la recherche au démarrage est activée, **Check for Updates** reste disponible dans **About Taype**. Pour rétablir le bouton de l’écran d’accueil et la boîte de dialogue, désactivez **Check for updates on startup** dans **Preferences > General**.

À chaque recherche, TayPE communique son numéro de version et votre type de licence au service de mise à jour. Pour compter les requêtes répétées au cours d’une même journée UTC, le service utilise un identifiant temporaire dérivé de l’adresse IP de connexion. Les décomptes quotidiens ne contiennent ni adresses IP ni identifiants. Consultez la [politique de confidentialité de TayPE](https://taype.ruminantaudioworks.com/privacy/).

## Les deux vues principales

TayPE propose deux vues de travail principales :

- **Timeline** : enregistrez, montez et arrangez vos morceaux, nommez les pistes et gérez les clips, les marqueurs et les états des pistes.
- **Mixer** : travaillez sur plusieurs tranches de console, leurs inserts et leurs faders, le routage, les entrées latérales (sidechains), les départs et les bus.

Utilisez les commandes du menu View ou les raccourcis pour passer d’une vue à l’autre. Le transport et la piste qui a le focus restent les mêmes.

## Les bobines

La bobine est le format de session de TayPE. Pour commencer, choisissez **File > New Reel...**, **File > Open Recent** ou passez par le navigateur de bobines. Ouvrez celui-ci avec **File > Reel Browser...** ou **Cmd+R**. Son bouton **Open From File...** permet d’ouvrir une bobine sur disque.

TayPE sauvegarde automatiquement lorsque le transport est à l’arrêt. Le [délai de sauvegarde automatique](reels/README.md#sauvegarde-automatique) court à partir de la première modification non sauvegardée et continue de s’écouler pendant la lecture. Avec **Save**, vous créez vous-même un point de contrôle auquel vous pourrez revenir. Choisissez **File > Save Checkpoint...** ou appuyez sur **Cmd+S**.

Le sous-menu **File > Manage Reel** permet de renommer ou de dupliquer la bobine en cours, de l’enregistrer comme modèle, de l’afficher dans le Finder ou de la mettre en paquet.

Consultez [Les bobines](reels/README.md) pour en savoir plus sur les points de contrôle, l’historique, la création et l’ouverture des paquets, l’allègement et la mise à niveau des bobines.

## Enregistrement

Choisissez une entrée dans l’en-tête de piste ou sur la tranche, armez la piste et appuyez sur **Record**. Les pistes audio enregistrent de l’audio. Les pistes d’instrument peuvent accueillir un VSTi en tête du rack d’inserts et, selon la méthode choisie, enregistrer du MIDI ou le rendu audio de l’instrument.

Configurez l’interface, les noms des canaux et le routage par défaut dans **Preferences → Audio**. Pour configurer une interface à plusieurs canaux ou savoir quoi faire si un périphérique est introuvable, voir [Préférences audio et affectation des entrées et sorties](audio-preferences.md).

Faites un clic droit sur **Stop** pour choisir le mode d’arrêt de l’enregistrement (**Record Stop Mode**). Ce mode détermine ce qui se passe pendant une prise si vous appuyez de nouveau sur Record ou si vous appuyez sur Stop :

| Mode | Nouvel appui sur Record | Appui sur Stop |
|---|---|---|
| **Return** | Conserve la prise et revient à son point de départ. | Conserve la prise et revient à son point de départ. |
| **Punch** | Conserve la prise et poursuit la lecture. | Conserve la prise et s’arrête à la fin de celle-ci. |
| **Do-Over** | Abandonne la prise et relance l’enregistrement au même endroit, avec le décompte si vous en utilisez un. | Conserve la prise et s’arrête à la fin de celle-ci. |

Avec le profil de clavier Default, la touche `Z` arrête le transport et vous permet de terminer la passe en toute sécurité. Avec le profil Industry Standard Bruh, utilisez **Cmd+.** (Commande et point).

Faites un clic droit sur **Record** pour choisir le mode d’enregistrement (**Record Mode**) :

- **Auto Punch** enregistre une prise linéaire ordinaire. Si Loop est activé, les bornes de boucle délimitent une seule zone d’enregistrement.
- **Comp** crée un historique de prises pour le montage (comping). Si Loop est activé, les tours de boucle s’y succèdent. Sinon, la passe donne une seule prise linéaire sur une piste enfant du bus de comping.
- **Dub** fonctionne de la même façon, mais superpose des prises marquées **Don't Comp**. En mode Loop, vous entendez les tours déjà enregistrés à mesure que vous jouez.
- **Sooper-Looper** enregistre les pistes armées l’une après l’autre. Il enregistre un tour de boucle sur une piste, relit la boucle une fois, puis passe à la piste armée suivante. Armez les pistes, placez les bornes de boucle et activez Loop avant d’appuyer sur Record.

## Lecture

La **barre d’espace** alterne entre lecture et arrêt, la touche **P** entre lecture et pause. Pour que la barre d’espace mette la lecture en pause au lieu de l’arrêter, faites un clic droit sur **Play** (Play/Stop Mode). Vous pouvez effectuer des montages pendant la lecture. Les opérations susceptibles de compromettre la prise sont bloquées jusqu’à l’arrêt. En cours d’enregistrement, TayPE vous demande de terminer la passe avant de modifier la structure de la timeline.

Au démarrage de la lecture, TayPE applique un très court fondu pour éviter les clics, à l’endroit précis où le transport démarre. Si vous lancez la lecture dans le silence qui précède une note ou un coup de batterie, le fondu reste dans ce silence et l’attaque reste intacte.

La règle peut afficher les mesures et les temps ou le temps écoulé. Les raccourcis des marqueurs donnent directement accès aux marqueurs numérotés. Les boutons de navigation entre marqueurs permettent également de rejoindre les bornes de boucle, même si la lecture en boucle est désactivée.

## Importer de l’audio

Faites glisser l’audio sur la timeline ou choisissez **File > Import > Import Audio...**. Pour ajouter des stems sur de nouvelles pistes, déposez au moins deux fichiers audio sur la ligne Master ou dans l’espace situé en dessous. TayPE crée une piste par fichier au-dessus du Master, lui donne le nom du fichier et aligne les clips au point de dépôt. L’audio importé est copié dans la bobine.

TayPE travaille à 48 kHz, quelle que soit la fréquence d’échantillonnage de votre interface. Si le fichier importé utilise une autre fréquence, TayPE convertit la copie dans la bobine à 48 kHz.

Si vos stems sont regroupés dans un dossier, choisissez **File > Import > Import Stems Folder...**. TayPE utilise les fichiers audio situés directement dans ce dossier, crée une piste par fichier au-dessus du Master et aligne les clips sur la tête de lecture.

Vous pouvez aussi faire glisser le dossier depuis le Finder sur la timeline. Les stems sont placés sur de nouvelles pistes au-dessus du Master et s’alignent à l’endroit où vous déposez le dossier.

Pour convertir un fichier MIDI en audio, il vous faut une piste avec un VSTi ou External MIDI Out. Placez la tête de lecture au début souhaité de la partie, puis choisissez **File > Import > Import MIDI to Audio...**. Sélectionnez la piste sous **MIDI render track:**, cliquez sur **OK**, puis choisissez le fichier. TayPE ajoute le clip à la position de la tête de lecture et en effectue le rendu via cette piste. Pour configurer les instruments et External MIDI Out, voir [Inserts](channel-strip/inserts.md).

## Montage

Sélectionnez des clips, scindez-les à la tête de lecture, rognez leurs bords, faites-les glisser entre pistes compatibles, réglez leur gain et ajoutez des fondus. Chaque scission applique le fondu de clip par défaut aux nouveaux bords de part et d’autre de la coupe. Pour créer un fondu enchaîné, faites se chevaucher les bords de deux clips qui peuvent partager le même couloir.

Les clips MIDI s’ouvrent dans l’éditeur MIDI. Les plug-ins exclusivement ARA s’ouvrent à partir d’un clip et ne s’utilisent pas comme des inserts ordinaires. Choisissez d’abord le fournisseur global dans le menu **ARA2**. Les effets ARA2 à double mode tels que Melodyne peuvent toujours servir d’inserts ordinaires en mode non-ARA.

## La tranche de console

Chaque piste possède une tranche intégrée avec les commandes Trim, Preamp, Filters, EQ, Compressor, Inserts, Fader, Pan, Meter et Output. La tranche ancrée à gauche suit la piste sélectionnée. Le nom de la piste, les entrées et sorties et les boutons se trouvent en haut de la tranche. Dans la table de mixage, ils sont placés sous le fader. La table affiche plusieurs tranches à la fois et dispose de son propre réglage de largeur.

Pour afficher ou masquer la tranche ancrée, appuyez sur **I**, cliquez sur le bouton de la tranche tout à gauche de l’en-tête de la règle ou choisissez **View > Channel Strip**.

Appuyez sur **W** pour changer la largeur des tranches. Dans la timeline, ce raccourci agit sur la tranche ancrée. Dans la table de mixage, intégrée ou détachée, il agit sur l’ensemble des tranches de la table. TayPE mémorise les deux largeurs séparément.

## Échelle de l’interface

Utilisez **View > UI Scale** ou **Cmd+Option+- / Cmd+Option+=** pour modifier l’échelle de toute l’application. Ce réglage est indépendant de la largeur des tranches. L’échelle modifie la taille physique de l’interface, tandis que le mode de largeur détermine la part de chaque tranche qui reste visible.

## Infobulles

Utilisez **Help > Popup Help** ou le bouton d’aide de la barre de transport pour activer ou désactiver les infobulles. Lorsque cette fonction est active, laissez brièvement le pointeur sur une commande pour obtenir une explication. Les infobulles reprennent les raccourcis du profil de clavier actif et l’aide du transport se met à jour lorsque vous changez de profil. Même si les infobulles sont désactivées, les sélecteurs de routage affichent toujours le chemin complet au survol.

## Langue de l’application

TayPE est fourni avec plusieurs packs linguistiques. Choisissez la langue dans le menu Help ou sur l’écran d’accueil. Le changement prendra effet au redémarrage. Le message qui vous invite à redémarrer s’affiche dans la nouvelle langue.

L’écran d’accueil présente uniquement les actions disponibles et l’état actuel de l’application. Il n’annonce pas les fonctions prévues ou à venir.

Le manuel en ligne est en anglais. Ouvrez-le dans votre navigateur avec **Help > Read the Fine Manual**. Sur macOS, vous pouvez aussi y lancer une recherche depuis le champ de recherche du menu Help.

## Moniteur MIDI

Le moniteur MIDI affiche les messages que TayPE reçoit des contrôleurs, des claviers et des périphériques MIDI virtuels. Il est utile pour configurer une surface Mackie MCU, diagnostiquer un problème d’instrument virtuel ou vérifier qu’un appareil envoie les messages attendus.

## Journal de session

Ouvrez **Tools > Session Log** pour consulter les diagnostics de la session en cours. Vous pouvez filtrer les messages par gravité ou par texte, copier les lignes affichées ou retrouver le fichier journal dans le Finder à la demande de l’assistance. Les lignes INFO décrivent le fonctionnement normal et les opérations réussies. À partir du niveau WARN, elles signalent un fonctionnement dégradé ou un échec. Les détails supplémentaires sont désactivés par défaut. Activez **Log debug messages** dans **Preferences > General** uniquement le temps de reproduire un problème.

Si la boîte de dialogue **Audio Engine Offline** s’ouvre, l’interface audio n’a pas démarré ou a cessé d’émettre ou de recevoir du son. La lecture, l’enregistrement et l’écoute des entrées en direct sont suspendus jusqu’à son rétablissement. Vos réglages MON sont conservés. L’écoute reprend donc automatiquement dès que l’interface est à nouveau disponible.

La fermeture du capot d’un ordinateur portable est une cause fréquente de ce problème. Si le même périphérique est toujours disponible à la réouverture du capot, TayPE essaie de le remettre en service sans modifier vos réglages audio. Si la boîte de dialogue reste affichée, ouvrez **Preferences** et cliquez sur **Apply Audio Changes**, même si vous n’avez rien modifié. Cette commande rouvre le périphérique actuel. **Submit Feedback** transmet les détails de la panne pour analyse.

Si vous débranchez votre périphérique préféré, TayPE continue de fonctionner avec le matériel encore disponible. Il signale le périphérique débranché et indique celui qu’il utilise en remplacement. L’affectation des canaux et le routage du Master restent verrouillés jusqu’au retour du périphérique préféré ou jusqu’à ce que vous sélectionniez un périphérique disponible et appliquiez ce choix. Vous pouvez choisir le périphérique de remplacement lui-même, sans avoir à rebrancher le périphérique manquant.

## Surfaces de contrôle

TayPE prend en charge les surfaces de type Mackie MCU, le pilotage de la piste sélectionnée avec la X-Touch One et la CM Labs MotorMix en mode Pro Tools/HUI. Voir [Surfaces de contrôle](control-surfaces.md) pour le changement de banque, le pilotage de la piste sélectionnée, la configuration de la MotorMix et le fonctionnement des commandes d’écoute et de sélection.

Le profil intégré **Korg nanoKONTROL Studio** conserve la disposition habituelle des commandes de transport MCU et utilise les boutons SEL pour activer ou désactiver l’écoute. Le profil **Behringer X-Touch One** privilégie le travail sur la piste sélectionnée. Son unique fader motorisé suit la tranche virtuelle qui a le focus, les boutons de canal sélectionnent la tranche précédente ou suivante et la commande Master de la surface sélectionne et pilote le fader Master de TayPE. **CM Labs MotorMix (Pro Tools/HUI Mode)** gère les huit faders, les boutons de tranche, le transport, les changements de banque, les voyants, la motorisation des faders et l’affichage des libellés de base, sans profil MCU personnalisé. Pour changer de banque simultanément sur plusieurs surfaces MCU, attribuez-leur la même valeur Group et réglez leur ordre avec Slot dans les préférences des surfaces de contrôle. **Clear Solo** désactive tous les solos.

Pour créer votre propre profil MCU, copiez **Default Transport Template** depuis le dossier Control Surfaces de TayPE, donnez à la copie un nom se terminant par `.json`, puis modifiez les affectations dans le fichier JSON.

## Séparation en stems

Stem Splitter décompose un clip audio en stems, c’est-à-dire en parties musicales distinctes. Un téléchargement initial est nécessaire. Choisissez **Tools > Stem Splitter Setup**, cliquez sur **Download Stem Splitter** et acceptez la licence du modèle. La séparation en stems nécessite un Mac équipé d’une puce Apple. Voir [Stem Splitter](stem-splitter.md) pour installer le modèle, effectuer le rendu et résoudre les problèmes éventuels.

## TONE3000

Le navigateur de profils NAM gère vos profils locaux et permet d’en rechercher et d’en télécharger sur TONE3000. Voir [TONE3000 et les profils NAM](tone3000.md) pour le stockage des profils, la connexion, le téléchargement des paquets et le chargement des profils dans le préampli.

## Licences

Le modèle de licence de TayPE repose sur la confiance. Si vous adoptez TayPE pour faire de la musique, achetez une licence perpétuelle. Voir [Licences](licensing.md).
