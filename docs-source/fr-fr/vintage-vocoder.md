# Vintage Vocoder

Sonicism Vintage Vocoder est un effet audio remis au goût du jour pour macOS, Windows et Linux. Son programme d’installation gratuit pour macOS, disponible séparément, comprend les formats AAX Native, AU Music Effect, VST2 et VST3 pour les Mac à puce Apple ou à processeur Intel sous macOS 12 ou version ultérieure. Les archives VST3 Linux pour ARM64 et x86-64 sont destinées à Ubuntu 22.04 avec glibc 2.35 ou version ultérieure et à un hôte 64 bits de même architecture. Le programme d’installation Windows x86-64 fournit les formats AAX Native, VST2 et VST3 pour les hôtes Windows 64 bits compatibles.

Vintage Vocoder est gratuit pour un usage personnel comme commercial. Vous n’avez besoin ni d’acheter TayPE ni de posséder une licence TayPE. Il n’y a aucune période d’essai à activer et le logiciel n’expire pas.

Rendez-vous sur la [page de Vintage Vocoder](https://www.ruminantaudioworks.com/vintage-vocoder/) pour télécharger le logiciel, vérifier sa compatibilité et consulter le guide d’installation.

D’anciens liens vers Vintage Vocoder, Harmonculus ou la page d’accueil de la société peuvent vous rediriger de TayPE vers Ruminant Audio Works. Si votre navigateur vous ramène sur le site de TayPE, les liens vers les produits et les téléchargements y restent accessibles. Sur la page d’Harmonculus, choisissez **EUR** ou **USD** à côté de **Buy** pour afficher les prix dans la devise correspondante. Si le prix ne s’affiche pas, suivez le lien de votre devise pour vérifier le montant sur Moonbase avant de payer.

Sur votre téléphone, choisissez **On your phone? Email yourself the download links.** sur la page de la version pour ordinateur ou de la version MPC. Saisissez votre adresse et appuyez sur **Send links**. L’e-mail contient les liens vers les pages de téléchargement et de configuration des deux versions. RAW ne conservera pas votre adresse et ne vous inscrira à aucune liste de diffusion. Vous pouvez demander deux envois par adresse et par produit. Il faut ensuite attendre 24 heures avant de renouveler la demande pour ce produit.

Vous pouvez aussi accéder à la page du produit via le bouton Vintage Vocoder, à côté d’Explore TayPE, sur la [page de Ruminant Audio Works](https://www.ruminantaudioworks.com/).

Cliquez sur **Take a listen** sous la capture d’écran de l’interface pour écouter la démo audio de 45 secondes. Elle se termine par un fondu d’une seconde.
Crédits : © [FAAFOE](https://faafoe.bandcamp.com/track/shanti) et [Picky the Producer](https://www.instagram.com/pickyproducer/), Brighton, Royaume-Uni, 2026.

La vidéo de présentation se trouve vers le bas de la page du produit, au-dessus de **Community & Support**. Cliquez sur **Load introduction** pour charger le lecteur YouTube, puis lancez la lecture. **Watch on YouTube** ouvre directement la vidéo sur YouTube.

Les pages de Vintage Vocoder, d’Harmonculus et de Ruminant Audio Works comportent une rubrique commune **Community & Support** qui donne accès à la newsletter, à Instagram, YouTube, Reddit et Discord. Cliquez sur **Newsletter** pour ouvrir le formulaire d’inscription de Ruminant Audio Works sur la même page. Fermez-le pour retrouver les liens.
Utilisez **Get in Touch** pour signaler un bug, poser une question ou faire une suggestion. Pour toute demande concernant Vintage Vocoder, choisissez **Vintage Vocoder** dans la liste obligatoire **Product**. Les liens du site présélectionnent **N/A**. L’adresse e-mail est facultative. Indiquez-la si vous souhaitez une réponse.

## Choix des formats

Le programme d’installation macOS propose **VST2**, **VST3**, **Audio Unit (AU)** et **AAX (Pro Tools)**. Les quatre formats sont présélectionnés. Décochez ceux dont vous n’avez pas besoin. Décocher un format lors d’une mise à jour laisse en place toute installation existante de ce format. La version AAX s’installe dans `/Library/Application Support/Avid/Audio/Plug-Ins/`.

La version AAX Native est signée par PACE. Votre version de Pro Tools peut exiger une version de macOS plus récente que le minimum requis par le plug-in (macOS 12). Vintage Vocoder ne nécessite aucune licence iLok distincte.

Le programme d’installation Windows propose **AAX (Pro Tools)**, **VST2** et **VST3**. Les trois formats sont présélectionnés. Décochez ceux dont vous n’avez pas besoin. Décocher un format déjà installé laisse l’installation existante en place. La version AAX pour Windows est signée par PACE et ne nécessite ni licence Vintage Vocoder distincte ni activation iLok.

Emplacements sous Windows :

- AAX : `C:\Program Files\Common Files\Avid\Audio\Plug-Ins\`
- VST2 : `C:\Program Files\Common Files\VST2\`. Ajoutez ce dossier aux chemins d’analyse de votre logiciel hôte.
- VST3 : `C:\Program Files\Common Files\VST3\`

Les téléchargements Linux sont des VST3 pour ordinateur. Ils ne sont pas destinés au MPC.

## Obtenir un premier son

TayPE intègre déjà Vintage Vocoder FX. Vous n’avez donc rien à installer. Ajoutez-le depuis le sélecteur d’inserts et passez à l’étape 2.

1. Si vous utilisez une autre station audionumérique, quittez-la d’abord. Sous macOS ou Windows, lancez le programme d’installation. Sous Windows, l’installation nécessite l’autorisation d’un administrateur. Choisissez les formats voulus sur la page Components. Les fichiers sont installés dans les dossiers système indiqués ci-dessus.
   Sous Linux, décompressez l’archive correspondant à votre système et copiez le paquet **Vintage Vocoder FX.vst3** en entier dans `~/.vst3/`. Rouvrez votre station et relancez l’analyse des plug-ins si nécessaire. Sous Linux, ce dossier doit figurer dans les chemins d’analyse VST3 de l’hôte.
2. Insérez **Vintage Vocoder FX** sur une piste audio contenant une voix ou un autre son. Commencez en mode **NORM**, avec le réglage **MIX** plutôt du côté du signal traité (wet).
3. Lancez la lecture. Le signal audio façonne le son des oscillateurs internes.
4. Pour jouer la porteuse, sélectionnez **MIDI** et routez une piste ou un clavier MIDI vers l’effet. Laissez l’audio en lecture pendant que vous jouez les notes. La manière d’envoyer du MIDI à un effet audio dépend de votre station.

Le signal audio entrant est le **modulateur** : il imprime à la porteuse son articulation et ses variations de timbre. La **porteuse** est le son ainsi transformé. En mode NORM, elle provient des oscillateurs internes à hauteur fixe. En mode MIDI, vous jouez ces oscillateurs avec des notes.

## Utiliser le MIDI dans Pro Tools

1. Insérez **Vintage Vocoder FX** sur la piste audio de voix et réglez **MODE** sur **MIDI**.
2. Créez une **piste MIDI** distincte. Choisissez votre clavier (ou **All**) comme entrée et dirigez la sortie MIDI vers **cette instance de Vintage Vocoder FX**, sur le **canal 1**.
3. Activez **Options > MIDI Thru** et armez la piste MIDI pour jouer en direct.
4. Lancez la lecture de la voix et jouez des notes ou des accords. Pour chanter en direct au micro, activez aussi l’écoute de la piste de voix. Des notes MIDI enregistrées ou dessinées dans l’éditeur peuvent également piloter l’effet à la lecture.

La voix fournit l’articulation et le MIDI la hauteur. Les deux doivent parvenir ensemble au plug-in. Le mode MIDI n’utilise pas l’entrée latérale (sidechain).

## Choisir un mode

| MODE | Fonctionnement |
|------|--------------|
| TEST | Permet d’écouter la porteuse interne à hauteur fixe. |
| NORM | Le signal audio principal module les oscillateurs internes à hauteur fixe. |
| MIDI | Le signal audio principal module la porteuse interne jouée en MIDI. |
| EXT | Le signal principal sert de modulateur et le signal de l’entrée latérale de porteuse. Les deux entrées doivent recevoir de l’audio. |
| MOD L | L’entrée gauche fournit le modulateur, l’entrée droite la porteuse. |
| MOD R | L’entrée droite fournit le modulateur, l’entrée gauche la porteuse. |

Si le mode MIDI ne produit aucun son, vérifiez que l’effet reçoit à la fois l’audio et le MIDI. En mode EXT, vérifiez la présence de la porteuse sur l’entrée latérale ainsi que celle du signal principal. Le mode EXT ne bascule pas sur la porteuse interne en l’absence de signal.

Le bouton **PRESETS** donne accès à 30 sons d’usine. **SAVE AS** permet de nommer et d’enregistrer vos propres préréglages. Survolez une commande pour voir son rôle et les gestes possibles avec la souris. Le bouton **?** à côté du logo Sonicism active ou désactive cette aide.

Cliquez sur le titre ou le logo Sonicism pour ouvrir **About**. Cette fenêtre présente l’histoire et les crédits d’origine, le logo et le nom de Ruminant Audio Works, ainsi qu’un lien **www.ruminantaudioworks.com** vers la page d’accueil de la société qui présente TayPE et Vintage Vocoder.

## Vérifier le téléchargement pour Linux

La [page de publication sur GitHub](https://github.com/taylormadeapps/taype-releases/releases/tag/vintage-vocoder-v1.6.0#linux-vst3-downloads) fournit les deux archives Linux, leurs sommes de contrôle SHA-256, les signatures OpenPGP détachées et la clé publique de Sonicism. Suivez les instructions de vérification avant l’installation. Une fois décompressée, l’archive contient les sommes de contrôle des fichiers et les instructions d’installation.

## Vérifier le téléchargement pour Windows

La [page de publication sur GitHub](https://github.com/taylormadeapps/taype-releases/releases/tag/vintage-vocoder-v1.6.0#windows-download) fournit le programme d’installation Windows, sa somme de contrôle SHA-256, sa signature OpenPGP détachée et la clé publique de Sonicism. Windows identifie l’éditeur Authenticode sous le nom **ENCIRCLE SOLUTIONS LIMITED**. L’installation nécessite l’autorisation d’un administrateur. Le programme de désinstallation préserve les préréglages de l’utilisateur.
