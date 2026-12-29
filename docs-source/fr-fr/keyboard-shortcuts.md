# Raccourcis clavier

TayPE est fourni avec plusieurs profils de raccourcis. Les profils intégrés sont en lecture seule. Pour créer un profil personnalisé modifiable, dupliquez-en un dans les préférences.

Les raccourcis standard de macOS, comme Annuler, Copier, Coller et Préférences, sont gérés indépendamment du profil de raccourcis modifiable de TayPE.

Les tableaux présentent le profil **Default**. Pour modifier des raccourcis ou créer votre propre profil, voir [Personnaliser les raccourcis](#personnaliser-les-raccourcis).

## Raccourcis par défaut

### Transport

| Raccourci | Action |
|---|---|
| Space (espace) | Lecture / arrêt, ou lecture / pause si **Play/Stop Mode** est réglé sur **Pause** |
| P | Lecture / pause (bloqué pendant l’enregistrement) |
| Z | Arrêter le transport et terminer la passe en toute sécurité |
| Return (retour) | Enregistrer |
| Aucun dans Default, Return dans Industry Standard Bruh | **Return to Zero** : arrêter la lecture et placer la tête de lecture au point zéro du Cut sélectionné |
| Home / Fn+Left | Aller au début absolu de la timeline (0.0) dans l’arrangeur, à la tranche la plus à gauche de la table de mixage ou au début du clip MIDI actif (affiché dans la grille de notes) |
| End / Fn+Right | Aller à la dernière limite de clip dans l’arrangeur, à la tranche la plus à droite de la table de mixage ou à la fin du clip MIDI actif (affichée dans la grille de notes) |
| Page Up / Fn+Up | Aller à la première piste de l’arrangeur, remonter d’une page dans les panneaux de la table de mixage, revenir à zéro en mode Tape ou aller à la note MIDI utilisée la plus aiguë |
| Page Down / Fn+Down | Aller à la dernière piste de l’arrangeur, descendre d’une page dans les panneaux de la table de mixage, aller à la dernière limite de clip en mode Tape ou à la note MIDI utilisée la plus grave |
| Cmd+P | Exporter le mixage |
| Cmd+Option+P | Exporter la boucle |
| Option+P | Masquer ou réafficher toutes les fenêtres de plug-ins ouvertes, où que vous soyez dans TayPE |
| C | Activer ou désactiver le métronome |
| ' | Battre le tempo à la main |
| Cmd+/ | Fixer le point zéro du Cut à la position de la tête de lecture |

Lorsque l’éditeur MIDI est actif, Home, End, Page Up et Page Down agissent dans la grille de notes (piano roll), que sa fenêtre soit de taille normale, agrandie ou en plein écran. Si vous passez à une autre fenêtre, réduisez ou fermez l’éditeur, ces touches reviennent à la fenêtre principale.
`,` et `.` permettent toujours de passer d’un marqueur ou d’une borne de boucle à l’autre et s’arrêtent également au début et à la fin du clip ouvert. La règle de l’éditeur affiche les mêmes marqueurs et bornes de boucle que l’arrangeur, aux mêmes instants. Les traits verticaux s’arrêtent au bas de la règle. Lorsqu’une borne de boucle coïncide avec START ou END, son onglet se place à côté de ce repère. Cliquez sur l’onglet d’un marqueur ou d’une borne de boucle pour y amener la tête de lecture.
Les flèches gauche et droite utilisées seules décalent les notes MIDI sélectionnées d’un pas de quantification. Si aucune note n’est sélectionnée, elles déplacent la tête de lecture commune d’une graduation visible de la règle de l’arrangeur sans faire défiler la grille de notes.
Les flèches haut et bas utilisées seules transposent les notes MIDI sélectionnées d’un demi-ton. Cmd+Up et Cmd+Down les transposent d’une octave.
L seul applique **Legato** aux notes sélectionnées, ou à toutes les notes en l’absence de sélection. Sur chaque canal MIDI, chaque note ou accord concerné se prolonge jusqu’au début du suivant, quelle que soit sa hauteur. La note ou l’accord qui débute en dernier dans la sélection reste inchangé, même s’il existe ensuite des notes non sélectionnées.
Dans l’éditeur MIDI, L ne déclenche jamais la commande **Loop Selected** de l’arrangeur.
Escape (Échap) désélectionne d’abord les notes MIDI et laisse l’éditeur ouvert. Appuyez de nouveau sur Escape sans aucune note sélectionnée pour fermer l’éditeur.
Cmd+C copie les notes sélectionnées et Cmd+X les coupe. Cmd+V place la première note copiée à la position de la tête de lecture commune et préserve le placement relatif des notes de la phrase, leur hauteur, leur durée, leur vélocité et leur canal MIDI.
Le raccourci de scission configuré coupe toujours à la tête de lecture. Il scinde les notes sélectionnées qui la traversent ou, si aucune n’est sélectionnée, toutes les notes sous la tête. Les deux moitiés d’une note non sélectionnée restent non sélectionnées. Tant que l’éditeur MIDI est actif, cette commande ne scinde pas le clip de l’arrangeur.
Q seul applique les réglages de quantification actuels dans l’éditeur MIDI actif. Ctrl+Q sélectionne la division suivante et Ctrl+Shift+Q la précédente. Le défilement est cyclique dans les deux sens et rétablit la dernière option **Straight** ou de groove utilisée pour cette division. Option+Q sélectionne l’option **Straight** ou de groove suivante dans la division actuelle et Option+Shift+Q la précédente. Vous parcourez ces options en boucle dans les deux sens, sans changer de division. Dans l’éditeur MIDI, ces touches restent affectées à la quantification et ne commandent pas la vidéo. Sous macOS, Cmd+Q lance directement la procédure normale de fermeture sécurisée de TayPE.

### Édition

Sur un Mac portable, la touche marquée Delete correspond au retour arrière, Backspace (`⌫`). Utilisez `Fn+⌫` pour la suppression vers l’avant, Forward Delete. Les tableaux ci-dessous présentent le profil **Default**. Dans **Industry Standard Bruh**, Forward Delete sert à supprimer et Backspace à désactiver, à couper le son ou à archiver.

**Industry Standard Bruh** emploie aussi d’autres touches de scission : `B` à la tête de lecture, `Cmd+E` aux bornes de boucle, `Cmd+Shift+E` pour tous les clips à la tête de lecture et `Cmd+Option+E` pour tous les clips aux bornes de boucle. `Shift+\` scinde selon la grille dans les deux profils. Dans **Industry Standard Bruh**, appuyez sur `Option+Shift+B` pour consolider les clips sélectionnés en un stem.

La commande **Duplicate** du menu **Edit** agit dans la même fenêtre active que son raccourci. Elle duplique les notes sélectionnées dans l’éditeur MIDI ou les clips et points d’automation sélectionnés dans l’arrangeur. Elle n’est disponible que si la fenêtre active contient une sélection. La coche à côté de **E-Zoom** dans le menu **View** indique si ce zoom est actif dans cette fenêtre.

Les commandes **Cut**, **Copy**, **Paste**, **Split at Head**, **Delete Clip** et **Toggle Clip Disable** du menu **Edit** fonctionnent elles aussi partout où leurs raccourcis sont disponibles. Si l’éditeur MIDI est au premier plan, elles agissent sur ses notes. Sinon, elles agissent dans l’arrangeur. **Cut**, **Copy**, **Paste** et **Split at Head** s’appliquent aux notes même si vous avez cliqué en dernier dans le couloir de contrôle. Comme Cmd+A, **Select All** sélectionne les notes de l’éditeur MIDI ouvert ou, si votre dernier clic était dans le couloir de contrôle, les points de ce couloir. Dans l’éditeur MIDI, le profil **Default** utilise Backspace pour supprimer les notes sélectionnées et Forward Delete pour les rendre muettes ou leur rendre le son. Ces actions suivent les touches affectées dans votre profil à **Delete Clip** et **Toggle Clip Disable**.
Si votre dernier clic était dans le couloir de contrôle, les deux touches suppriment à la place les points sélectionnés dans ce couloir. Sans sélection dans l’éditeur MIDI, ces touches restent sans effet, les clips de l’arrangeur sont préservés et les deux commandes sont grisées. Quand l’arrangeur est au premier plan, les deux touches et les deux commandes s’y appliquent. Dans **Default**, Backspace supprime les points d’automation sélectionnés en vue Automation et les clips sélectionnés dans les autres vues. Forward Delete désactive ou réactive les clips sélectionnés. Si l’éditeur MIDI affiche un clip d’une piste archivée ou si TayPE enregistre, l’éditeur ignore les touches d’édition. Les commandes **Cut**, **Paste**, **Duplicate**, **Split at Head**, **Delete Clip** et **Toggle Clip Disable** y sont donc grisées. **Copy** et **Select All** restent disponibles. Tant qu’un éditeur MIDI est ouvert, **Undo** et **Redo** du menu **Edit** annulent et rétablissent les modifications effectuées dans cet éditeur, comme Cmd+Z et Cmd+Shift+Z.

| Action | Raccourci |
|---|---|
| Scinder à la tête de lecture les clips sélectionnés. Si aucun clip n’est sélectionné, scinder tous les clips des pistes sélectionnées ou, si aucune piste n’est sélectionnée, ceux de toutes les pistes non archivées. Les fragments obtenus restent non sélectionnés | `\` |
| Scinder les clips sélectionnés aux bornes de boucle | `Cmd+\` |
| Scinder les clips sélectionnés selon la grille visible | `Shift+\` |
| Scinder tous les clips à la tête de lecture (sauf sur les pistes archivées) | `Option+\` |
| Scinder tous les clips aux bornes de boucle (sauf sur les pistes archivées) | `Cmd+Option+\` |
| Activer ou désactiver le fondu | F |
| Décaler la forme d’onde sans déplacer les bords du clip | Cmd+Option+glisser le corps du clip |
| Copier un clip à un autre emplacement | Option+glisser le corps du clip |
| Désactiver ou activer un clip (sur une prise de comping, le rendre muet ou le retenir dans le montage) | Option+clic sur le clip |
| Transposer les clips sélectionnés d’un demi-ton vers le haut / bas | Option+Up / Option+Down |
| Transposer les clips sélectionnés d’une octave vers le haut / bas | Option+Shift+Up / Option+Shift+Down |
| Dupliquer les clips, points d’automation ou notes MIDI sélectionnés | D |
| Sélectionner les clips des pistes sélectionnées | Cmd+Shift+A |
| Joindre des clips | J |
| Consolider hors ligne les clips sélectionnés en un stem | B |
| Consolider les clips sélectionnés dans un fichier WAV externe | Option+B |
| Refaire le rendu des clips MIDI avec l’instrument actuel | H |
| Désactiver les clips sélectionnés | Forward Delete |
| Supprimer les clips sélectionnés | Backspace |
| Couper / copier / coller les clips ou points d’automation sélectionnés | Cmd+X / Cmd+C / Cmd+V |
| Désélectionner les points d’automation, puis les clips, puis les pistes, une étape par pression | Escape |

### Pistes

| Action | Raccourci |
|---|---|
| Ajouter une piste audio | T |
| Ajouter plusieurs pistes à la fois | Cmd+T |
| Dupliquer la piste sélectionnée sans ses clips | Cmd+D |
| Dupliquer la piste sélectionnée avec ses clips | Option+D |
| Refaire le rendu de tous les clips MIDI des pistes sélectionnées | Cmd+Shift+H |
| Consolider hors ligne les pistes sélectionnées en un stem | Cmd+B |
| Archiver la piste sélectionnée | Cmd+Forward Delete |
| Supprimer toutes les pistes sélectionnées (jamais le master) | Cmd+Backspace |
| Déplacer la piste sélectionnée vers le haut / bas | Cmd+Option+Up / Cmd+Option+Down |
| Activer ou désactiver les commandes groupées de pistes | Cmd+G |

**Industry Standard Bruh** utilise **Cmd+Shift+N** pour ouvrir **Bulk Add Tracks** et **Cmd+Ctrl+Shift+N** pour ajouter immédiatement une piste audio. Dans **Default**, les raccourcis respectifs sont **Cmd+T** et **T**.

**Industry Standard Bruh** utilise **Cmd+Option+B** pour **Print Mix** et **Cmd+Option+Shift+B** pour **Bounce Tracks to Stem**. Dans **Default**, les raccourcis respectifs sont **Cmd+P** et **Cmd+B**. La consolidation des pistes demande confirmation avant d’archiver les pistes sources sélectionnées. **Print Mix** ouvre la fenêtre d’export.

### Boucle, marqueurs et navigation

| Action | Raccourci |
|---|---|
| Placer la borne gauche de la boucle | [ |
| Placer la borne droite de la boucle | ] |
| Activer ou désactiver la boucle | Cmd+L |
| Définir la boucle à partir de la sélection | L |
| Ajouter un marqueur à la tête de lecture | / |
| À la tête de lecture, créer une plage **No Cut** propre au Cut ou convertir le marqueur existant | Shift+/ |
| Reculer jusqu’au marqueur ou à la borne de boucle qui précède, ou au début du clip dans l’éditeur MIDI | , |
| Avancer jusqu’au marqueur ou à la borne de boucle qui suit, ou à la fin du clip dans l’éditeur MIDI | . |
| Aller aux marqueurs 1 à 10 | 1-9, 0 |
| Aller aux marqueurs 11 à 20 | Cmd+1-9, Cmd+0 |
| Aller aux marqueurs 21 à 30 | Cmd+Shift+1-9, Cmd+Shift+0 |
| Avancer jusqu’au prochain transitoire ou bord de clip dans les clips sélectionnés, à défaut sur les pistes sélectionnées, sinon sur toutes les pistes non archivées | Tab |
| Reculer jusqu’au transitoire ou bord de clip précédent | Option+Tab |

### Affichage

| Action | Raccourci |
|---|---|
| Activer ou désactiver la vue Focus | V |
| Afficher ou masquer la vue Automation | A |
| Parcourir les paramètres d’automation affichés | Shift+A |
| Activer ou désactiver la vue Archive | X |
| Activer ou désactiver la vue Spill | G |
| Activer ou désactiver E-Zoom selon le contexte | E |
| Activer ou désactiver le magnétisme | S |
| Changer de mode de magnétisme | Option+S |
| Affiner / élargir le pas de la grille magnétique | Shift+. / Shift+, |
| Activer ou désactiver la grille automatique | Shift+R |
| Afficher le temps écoulé ou les mesures et temps sur la règle | R |
| Afficher ou masquer la table de mixage | M |
| Changer la largeur des tranches dans la vue active (table de mixage ou tranche ancrée) | W |
| Activer ou désactiver le mode Tape (**Tape Mode**) | Cmd+M |
| Afficher ou masquer l’indicateur de niveau de mastering LaForgé | Option+M |
| Afficher ou masquer la tranche de console | I |
| Ouvrir le clavier virtuel | K |
| Détacher la table de mixage | Cmd+Shift+M |
| Activer ou désactiver le contraste élevé | Cmd+K |
| Agrandir l’interface | Cmd+Option+= |
| Réduire l’interface | Cmd+Option+- |

### Zoom et défilement

Les commandes de zoom du menu **View** et leurs raccourcis agissent dans la fenêtre d’édition active. Dans l’éditeur MIDI, si les zooms horizontaux sont liés, le zoom modifie aussi l’affichage de l’arrangeur. Désactivez **Zoom Link** pour conserver des échelles indépendantes. Le zoom vertical de l’éditeur MIDI reste indépendant. **Reset** ajuste la vue à l’étendue des notes utilisées et **Maximum** donne aux rangées de notes leur hauteur maximale.

| Action | Raccourci |
|---|---|
| Zoom horizontal avant / arrière | = / - |
| Réinitialiser le zoom horizontal | Option+- |
| Zoom horizontal maximal | Option+= |
| Zoom vertical avant / arrière | Shift+= / Shift+- (hauteur des rangées de notes dans l’éditeur MIDI actif) |
| Réinitialiser le zoom vertical | Option+Shift+- (recadrer sur les notes utilisées dans l’éditeur MIDI) |
| Zoom vertical maximal | Option+Shift+= |
| Molette de la souris | Défilement vertical ou défilement du couloir actif |
| Cmd+molette | Zoom horizontal |
| Option+molette | Zoom vertical centré sur la piste sélectionnée, ou sur le pointeur si l’option est activée dans les préférences générales |
| Cmd+Option+molette | Zoom horizontal et vertical simultané |
| Clic droit dans la timeline | Placer la tête de lecture à cet endroit, même sur un clip |
| Glissement horizontal avec le bouton droit | Défilement horizontal de la timeline |
| Glissement vertical avec le bouton droit | Zoom dans la timeline |

### Fenêtres utilitaires et outils de session

| Action | Raccourci |
|---|---|
| Afficher le moniteur de performances | Touche accent grave (Backtick) |
| Couper le MIDI en direct et arrêter toutes les notes | Touche du signe de paragraphe (§) |
| Afficher ou masquer la fenêtre vidéo de référence | Q |
| Activer ou désactiver le son de la vidéo de référence | Shift+Q |
| Activer ou désactiver l’incrustation vidéo | Option+Q |
| Activer ou désactiver **Record Follows Select** | ; |
| Activer ou désactiver **Auto Monitor** | Shift+; |
| Tout sélectionner dans le contexte actuel | Cmd+A |
| Ouvrir les préférences | Cmd+, |
| Enregistrer un point de contrôle | Cmd+S |
| Ouvrir le navigateur de bobines | Cmd+R |
| Fermer la bobine courante | Cmd+W |

## Personnaliser les raccourcis

**Help → Keyboard Shortcuts** répertorie toutes les actions configurables du profil actif, y compris celles qui n’ont pas de raccourci, ainsi que tous les raccourcis fixes. La liste est la même que dans l’éditeur visuel. Les touches de modification apparaissent dans l’ordre de macOS, Control, Option, Shift, Command (⌃⌥⇧⌘), quel que soit l’ordre utilisé dans votre fichier JSON. Ainsi, `cmd+shift+z` s’affiche ⇧⌘Z. Les infobulles respectent le même ordre, par exemple Shift+⌘+M. Pour un profil intégré, le bas de la fenêtre d’aide rappelle que ces profils sont en lecture seule. Pour un profil personnalisé, il indique le fichier JSON à modifier.

### Aide-mémoire imprimable

Dans **Help → Keyboard Shortcuts**, choisissez **Save PDF...**, à côté de **Edit Bindings...**, pour enregistrer un aide-mémoire du profil actif. TayPE vous demande où l’enregistrer, puis écrit immédiatement le PDF sans ouvrir de boîte de dialogue d’impression. L’aide-mémoire reprend le format de papier de votre Mac (A4 au Royaume-Uni, US Letter aux États-Unis), en orientation portrait. En haut de chaque page, le titre **TayPE Cheat Sheet** figure entre les logos de Ruminant Audio Works et de TayPE. La mention « Profile: » et le nom du profil apparaissent juste en dessous. Les pages sont numérotées en bas. Les rubriques de l’aide sont organisées sur deux colonnes. On y retrouve, avec les mêmes noms et la même notation que dans l’aide, chaque action à laquelle le profil attribue un raccourci ainsi que tous les raccourcis fixes. Les actions sans raccourci et les rubriques vides sont omises. Vous pouvez rechercher et copier du texte dans ce PDF. Si TayPE ne peut pas enregistrer le PDF, par exemple faute de droits d’écriture dans le dossier, il vous en indique la raison. Le journal de session (**Session Log**) donne les détails et aucun fichier incomplet ne subsiste. Si le PDF est enregistré mais que le disque ne confirme pas l’écriture, TayPE conserve le fichier et vous avertit qu’une coupure de courant pourrait encore le faire perdre.

Ouvrez les réglages de raccourcis et de profils dans les préférences. Les profils intégrés proviennent toujours de l’application et suivent donc ses mises à jour. Les copies présentes dans votre dossier de raccourcis servent uniquement de référence. Les modifier n’a aucun effet. Vous gardez la main sur vos profils personnalisés.

Choisissez **Edit Bindings...** pour ouvrir l’éditeur visuel. Le même bouton dans la liste des raccourcis de l’aide ouvre le profil actif. Cherchez une action ou un raccourci, sélectionnez une action et choisissez **Record Shortcut**. Maintenez les éventuelles touches de modification et appuyez sur une touche. La première touche enfoncée devient le nouveau raccourci, même s’il s’agit d’Escape, de Tab ou de Return. Appuyez sur Return ou sur la barre d’espace, ou cliquez sur **Use Shortcut**, pour l’ajouter au brouillon. Appuyez sur Escape pour l’abandonner. **Clear Shortcut** supprime l’affectation. Les touches fixes sont indiquées à titre de référence et ne sont pas modifiables. Delete et Backspace ne sont pas fixes. Dans un profil personnalisé, vous pouvez réaffecter **Delete Clip** et **Toggle Clip Disable** à d’autres touches ou les intervertir. Le menu **Edit**, l’éditeur MIDI et les infobulles s’adaptent. Dans un champ de texte, Delete et Backspace servent toujours à modifier le texte.
**Where it works** indique où fonctionne le raccourci : **Main window** (fenêtre principale), **Main window + MIDI editor** (également dans l’éditeur MIDI actif) ou **Everywhere** (la commande figure dans la barre de menus et fonctionne depuis toute fenêtre de TayPE, même si la fenêtre principale est réduite). Cette dernière catégorie comprend les touches d’édition et tout raccourci associé à une commande de menu. Si une touche produit un caractère Latin-1 sur votre clavier, comme ö, é, £ ou §, TayPE enregistre et affiche ce caractère. Pour un caractère hors Latin-1, par exemple une lettre cyrillique, grecque, tchèque ou polonaise, TayPE enregistre la touche à la même position sur un clavier américain. Ainsi, й sur un clavier russe est enregistré comme Q.

L’éditeur classe les raccourcis par contexte, d’abord **Everywhere**, puis **Main window + MIDI editor**, puis **Main window**. Dans chaque groupe, il les trie par nom, de sorte que **Go to Marker 2** précède **Go to Marker 10**. Les touches fixes figurent parmi les autres actions avec la mention **Fixed** à côté du raccourci. La ligne sous chaque nom indique sa rubrique, par exemple **Editing** ou **Zoom & Navigation**. Le menu à côté du champ de recherche permet d’afficher toutes les actions, uniquement les actions sans raccourci, les conflits, les touches fixes ou les raccourcis d’un seul contexte : **Everywhere**, **Main window + MIDI editor** ou **Main window**.

Les touches du pavé numérique sont distinctes. Dans toutes les fenêtres de TayPE, chaque touche du pavé numérique n’exécute que le raccourci qui lui est propre. Une touche du clavier principal ne déclenche jamais un raccourci du pavé numérique. **Default** n’attribue aucun raccourci au pavé numérique. Ses touches ne permettent donc ni de rejoindre les marqueurs, ni d’enregistrer, ni de zoomer. Les chiffres, `-`, `=`, `.`, `,`, `/` et Return du clavier principal conservent leurs raccourcis. Dans **Industry Standard Bruh**, le 7 du pavé numérique active ou désactive le métronome et le 7 du clavier principal rejoint le marqueur 7. **Record Shortcut** enregistre les touches du pavé numérique en tant que telles et les affiche sous la forme Num 7, Num Enter, etc. La touche du pavé numérique ne crée jamais de conflit avec celle du clavier principal qui produit le même caractère. Cette distinction vaut aussi pour Command associé à la touche Enter du pavé numérique. Seul le raccourci propre à cette combinaison s’exécute, jamais celui de Command+Return. La combinaison est transmise directement à la fenêtre principale, même pendant la saisie dans un champ de texte ou lorsqu’une boîte de dialogue est ouverte. La maintenir enfoncée n’exécute l’action qu’une seule fois.

Les profils intégrés sont en lecture seule. **Duplicate to Edit** crée une copie personnalisée. **Apply** enregistre votre profil personnalisé et ferme l’éditeur. **Cancel** abandonne les modifications en attente. Si vous avez des modifications non appliquées et que vous appuyez sur Escape, fermez la fenêtre ou quittez TayPE, vous pouvez choisir de les appliquer (**Apply**), de les abandonner (**Discard**) ou de continuer à les modifier (**Keep Editing**). Dans le champ de recherche, Escape efface d’abord la recherche. Les raccourcis restent inchangés tant que vous n’avez pas cliqué sur **Apply**. Les conflits apparaissent à côté de l’action sélectionnée. Vous pouvez les conserver ou modifier les affectations en conflit. Si le fichier JSON a été modifié en dehors de cette fenêtre, **Apply** refuse de l’écraser. Si l’enregistrement échoue, le brouillon reste ouvert. **Edit JSON** reste disponible dans les préférences.

### Profils personnalisés

Un profil personnalisé contient uniquement les raccourcis que vous y avez enregistrés. Il ne reprend jamais les raccourcis manquants de **Default**. Une action absente du profil ou laissée vide n’a pas de raccourci. Si une mise à jour ajoute une action, celle-ci n’aura pas de raccourci dans votre profil personnalisé tant que vous ne lui en aurez pas attribué un.

Seules les commandes **Delete Clip** et **Toggle Clip Disable** font exception. Un profil créé avant que ces deux commandes soient modifiables ne les mentionne pas. Elles conservent alors leurs touches d’origine. Dans un tel profil, Forward Delete supprime les clips sélectionnés et Backspace (la touche marquée Delete sur un Mac portable) les désactive ou les réactive. C’est l’inverse de **Default**. Si votre profil laisse l’une ou l’autre de ces actions vide, elle n’a pas de raccourci.

Si vous modifiez le fichier d’un profil avec **Edit JSON**, choisissez ensuite **Reload** dans **Preferences > Keybindings**. Si le rechargement échoue, TayPE conserve les raccourcis qui fonctionnaient et affiche un avertissement.

Si TayPE ne peut pas charger votre profil au démarrage, il utilise **Default** et vous prévient. Votre fichier reste intact pour vous permettre de le réparer. Le journal de session fournit les détails. TayPE conserve votre choix de profil et réessaie au prochain démarrage. Une fois le fichier réparé, le profil se charge donc comme d’habitude.

En cas d’échec du chargement des raccourcis au démarrage, l’avertissement reste dans la barre de transport jusqu’à ce que vous modifiiez vos raccourcis ou qu’un autre avertissement apparaisse. Si le seul problème concernait la copie des profils intégrés dans votre dossier de raccourcis, une ouverture réussie de ce dossier avec **Open Folder** dans **Preferences > Keybindings** efface également l’avertissement. En cas de problèmes multiples, un seul avertissement en indique le nombre et le journal de session les détaille.

Un profil contenant des raccourcis en conflit se charge quand même. Par exemple, attribuer la touche B à la fois à **Split** et à **Bounce Clips** crée un conflit. Un avertissement précise le nombre de conflits détectés et le journal de session nomme les actions concernées. Les conflits avec les raccourcis fixes comptent également. TayPE ne modifie jamais votre fichier pour résoudre un conflit.

Si le fichier mentionne une action que TayPE ne connaît pas, par exemple à cause d’une faute de frappe, cette entrée reste sans effet et le reste du profil se charge normalement. Un avertissement indique le nom du profil et le nombre d’actions inconnues. Le journal de session les énumère. TayPE ne supprime jamais ces entrées. Corrigez-les ou supprimez-les avec **Edit JSON**, puis choisissez **Reload**.

Au démarrage de TayPE, l’avertissement concernant d’éventuels conflits ou actions inconnues s’affiche brièvement dès que la fenêtre de TayPE apparaît.

Certaines touches ont des fonctions différentes selon l’éditeur, sans que cela constitue un conflit. Q quantifie dans l’éditeur MIDI et affiche ou masque la vidéo dans l’arrangeur. L applique **Legato** dans l’éditeur MIDI et définit la boucle dans l’arrangeur. **Split**, **Duplicate** et le zoom agissent dans l’éditeur que vous utilisez, y compris dans un éditeur MIDI resté ouvert lorsque la fenêtre principale est réduite.

Si vous mettez à jour une ancienne version qui conservait tous vos raccourcis dans un seul fichier, TayPE importe ce fichier une fois et inscrit tous les raccourcis dans le nouveau profil. En dehors de cette importation, le chargement d’un profil ne modifie jamais votre fichier.

## Mode de lecture et d’arrêt

Faites un clic droit sur **Play** ou choisissez **Transport → Play/Stop Mode** pour définir l’effet de la barre d’espace (**Space**) pendant la lecture. **Return**, le réglage par défaut, arrête la lecture et revient au point de départ comme auparavant. **Pause** suspend la lecture à l’endroit où vous avez appuyé et la pression suivante reprend la lecture à cet endroit. Ce réglage s’applique à toutes les bobines et est conservé au redémarrage.

Seules la barre d’espace et la commande **Transport → Play / Stop** à laquelle elle est affectée changent de comportement. Les boutons **Play** et **Stop**, les surfaces de contrôle, **P** et **Z** fonctionnent comme auparavant. Pendant un enregistrement, un export ou l’utilisation de Sooper-Looper, la barre d’espace arrête toujours le transport selon le mode **Record Stop Mode** choisi.

## Modes d’enregistrement et d’arrêt

Faites un clic droit sur **Stop** pour choisir le mode d’arrêt de l’enregistrement (**Record Stop Mode**). **Return** valide la prise et revient au point de départ. Avec **Punch**, appuyer sur **Stop** valide la prise et laisse la tête de lecture à la fin de celle-ci. Pour sortir de l’enregistrement sans interrompre la lecture, appuyez plutôt de nouveau sur **Record**. Avec **Do-Over**, appuyer de nouveau sur **Record** supprime la passe que vous venez d’enregistrer et relance l’enregistrement. **Z** arrête toujours le transport en toute sécurité.

Faites un clic droit sur **Record** pour choisir le mode d’enregistrement (**Record Mode**). **Auto Punch** enregistre de façon linéaire et, si **Loop** est activé, délimite la zone de punch à l’aide des bornes de boucle. **Comp** crée un historique de prises pour le comping, avec ou sans boucle. **Dub** crée des prises superposées en mode **Don't Comp**, avec ou sans boucle. Si la boucle est activée, chaque tour enregistré est réécouté dès le tour suivant. **Sooper-Looper** enregistre les pistes armées et nécessite l’activation de la boucle.

## Mode clavier virtuel

Lorsque le clavier virtuel et une fenêtre de plug-in sont ouverts, les touches du clavier QWERTY qui déclenchent les notes fonctionnent toujours quand la fenêtre du plug-in est active. Relâcher la touche de l’ordinateur met fin à la note MIDI. Masquer ou fermer la fenêtre du plug-in met également fin aux notes maintenues.

Tant que le clavier virtuel est ouvert, les touches de notes QWERTY et les autres touches alphabétiques utilisées sans modificateur sont réservées au jeu, pour éviter de déclencher les raccourcis de la timeline par inadvertance. Seule exception, `P` continue de commander la lecture et la pause. Fermez le clavier virtuel pour rendre tous les raccourcis à l’interface principale.

## Fenêtres flottantes

Les raccourcis de transport et les raccourcis courants de session fonctionnent aussi dans les fenêtres flottantes : visualiseur d’égaliseur, moniteur de performances, rappel des réglages d’insert matériel, vidéo de référence, moniteur MIDI, Melodyne, éditeur MIDI et éditeurs de plug-ins. Ils n’interfèrent ni avec les champs de texte ni avec la saisie au clavier dans les plug-ins.

Option+P reste disponible lorsqu’une boîte de dialogue, un sélecteur ou un champ de texte de TayPE ou encore l’éditeur d’un plug-in hébergé est actif. Les fenêtres auxiliaires de TayPE passent devant les fenêtres des plug-ins lorsqu’elles sont actives. Dès que vous les quittez, les fenêtres des plug-ins reprennent leur ordre précédent sans s’imposer comme fenêtre active. Tant que la fenêtre d’export **Print Mix** est ouverte, les fenêtres des plug-ins restent masquées.

Quand une fenêtre de plug-in est au premier plan, son éditeur a la priorité sur les touches ordinaires, y compris dans les vues VST3 natives. Les boutons de sa barre d’outils ne retiennent pas la saisie clavier après un clic. Toute touche que le plug-in n’utilise pas est transmise en priorité à un éditeur MIDI visible et non réduit, y compris les répétitions et le relâchement de la touche. L’éditeur MIDI garde donc la main sur Return, la quantification, la navigation et l’édition des notes, le presse-papiers, la scission, la duplication et le zoom sur les rangées de notes. Les touches qu’il n’utilise pas sont ensuite transmises aux raccourcis globaux. Escape ferme toujours la fenêtre du plug-in en premier.

Un éditeur ARA2 comme Melodyne transmet les touches qu’il n’utilise pas à l’arrangeur. Fermez l’éditeur MIDI avant d’ouvrir un éditeur ARA2.

Quand la fenêtre d’un plug-in au premier plan se ferme, l’éditeur MIDI redevient actif s’il est visible et non réduit. Sinon, la fenêtre principale de TayPE redevient active. Fermer la fenêtre d’un plug-in en arrière-plan ne perturbe pas la saisie dans une autre application.
