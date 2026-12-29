# Moniteur de performances

Le moniteur de performances montre comment se répartit le temps de calcul. Pour l’ouvrir, choisissez **Tools > DSP Monitor** ou appuyez sur la touche d’accent grave (&#96;). Le menu l’appelle **DSP Monitor** et la fenêtre porte le titre **Performance Monitor**.

## Arborescence du routage

L’arborescence détaille le traitement des pistes, des bus, des inserts et de l’environnement isolé des plug-ins (sandbox). Vous pouvez ainsi distinguer un plug-in gourmand d’un problème de routage ou d’écoute.

Une piste dont la sortie est sur **Off** ou aboutit à un bus archivé n’alimente aucune sortie. Elle ne figure donc pas sous Master. Vous la trouverez à la suite de l’arborescence du master, avec les pistes qui l’alimentent.

Lorsqu’il est actif, le bus d’écoute (Listen Bus) vient après le master dans le trajet du signal et dispose de sa propre ligne `L0`. Celle-ci indique le nombre de plug-ins, la charge de calcul, les compteurs de pertes et la latence de la chaîne. Le master passe à `L1` et tout ce qui l’alimente descend d’un niveau. La latence du bus d’écoute entre aussi dans la latence de sortie de chaque piste et dans le total de la session. Si le bus d’écoute utilise une sortie matérielle distincte, la ligne Master indique le retard appliqué en sortie pour aligner les deux sorties à l’échantillon près. Ces chiffres décrivent le signal à son arrivée sur l’interface audio. Ils n’entraînent aucune compensation supplémentaire sur les pistes en lecture.

## Garder les plug-ins désactivés en mémoire

**Keep disabled plug-ins hot** détermine ce qui se passe quand vous désactivez un plug-in. Cette option est désactivée par défaut et vaut pour toutes les bobines de cet ordinateur.

Lorsque l’option est désactivée, TayPE décharge le plug-in que vous désactivez et rend sa mémoire au système. À la réactivation, TayPE recharge le plug-in avec ses réglages précédents. Vous limitez ainsi la mémoire utilisée par une grosse session, surtout avec des banques d’échantillons ou des réverbérations à convolution.

Lorsque l’option est activée, le plug-in désactivé reste chargé. Sa réactivation est instantanée, mais il occupe de la mémoire tant que la bobine reste ouverte. Si la mémoire vient à manquer, macOS commence à comprimer les données et à en transférer une partie sur disque. Le son peut alors se couper même si la charge de calcul semble normale.

Désactiver cette option décharge aussi les plug-ins désactivés qui sont encore en mémoire. L’activer recharge ceux qui en avaient été retirés. Ils sont alors prêts à servir sans intervenir dans le mixage. Si plusieurs plug-ins doivent être chargés ou déchargés, TayPE affiche une fenêtre de progression.

## Ordre de traitement des bus (ALAP)

L’option **ALAP bus ordering** (« as late as possible », soit « le plus tard possible ») est désactivée par défaut. Laissez-la ainsi, sauf si vous entendez des coupures dans un gros mixage où de nombreux bus alimentent d’autres bus.

Dans ce cas, activez-la et relisez le même passage. TayPE traite alors certains bus plus tard que d’ordinaire, ce qui peut aider. Si les coupures persistent au même rythme, désactivez de nouveau l’option.

Ce réglage ne change ni le routage, ni les plug-ins, ni le son. Il s’applique aussitôt et reste valable pour toutes les bobines. Vous pouvez le modifier pendant la lecture, sauf si vous enregistrez ou exportez.

## Interprétation des mesures

En haut de la fenêtre, vous trouverez deux indicateurs.

- **DSP** représente la part du temps disponible dont TayPE a besoin pour traiter l’audio. Plus la valeur approche de 100 %, plus le risque de coupure augmente. Le témoin voisin passe au rouge si l’audio n’est pas prêt à temps. Le compteur **deadline misses** indique combien de fois cela s’est produit.
- **CPU** représente la part de la puissance de calcul totale du Mac utilisée par TayPE. Le vert correspond à TayPE lui-même et le bleu à l’environnement isolé qui exécute vos plug-ins.

Dans le tableau des pistes, les colonnes se lisent ainsi.

- **Lvl** indique le nombre d’étapes entre la piste et la sortie finale. `L0` correspond au master ou au bus d’écoute si celui-ci est actif.
- **Track** indique le nom de la piste, en retrait sous le bus qu’elle alimente.
- **Preamp/Summing** indique la charge de calcul du préampli de la piste ou de la sommation du bus.
- **Plugin** indique la charge de calcul des inserts de la piste.
- **P/I Drops** et **MIDI Drops** comptent les résultats arrivés trop tard. Voir [Compteurs de pertes](#compteurs-de-pertes).
- **Plugs** indique le nombre de plug-ins actifs sur la piste.
- **Chain** indique le retard total entre la piste et votre interface audio.
- **Live** indique le retard d’une piste dont vous écoutez l’entrée.
- **PDC** indique le retard ajouté par TayPE pour synchroniser la piste avec les autres.
- **Mon** montre comment les pistes en écoute sont alignées. **Ref** désigne la piste sur laquelle les autres s’alignent.

Les pistes sont traitées en parallèle. La somme de leurs valeurs ne correspond donc pas au chiffre DSP. Survolez un en-tête de la fenêtre pour en savoir plus.

## Code couleur

Le vert indique un fonctionnement normal, le jaune une charge élevée et le rouge un risque de coupure. Ces couleurs vous aident à repérer l’origine d’un problème.

## Compteurs de pertes

Deux colonnes comptent les résultats qui ne sont pas arrivés à temps. Les deux compteurs reviennent à zéro au début de la lecture et lors de la préparation du périphérique audio. Ils sont verts à zéro et rouges au-delà.

`P/I Drops` compte les résultats du préampli et des plug-ins arrivés trop tard pour leur bloc audio. Les deux chiffres se lisent dans l’ordre `preamp/plugin` (préampli/plug-in).

`MIDI Drops` compte les notes MIDI jouées en direct qui sont arrivées trop tard pour sonner au bon moment. TayPE accorde un bloc supplémentaire à une note en retard. Passé ce délai, il l’écarte pour éviter un décalage audible par rapport au temps. Les messages de fin de note ne sont jamais écartés. Une note en retard ne risque donc pas de rester bloquée. Un compteur supérieur à zéro signifie que l’ordinateur n’a pas pu transmettre votre jeu à l’instrument à temps. Il ne s’agit pas d’erreurs de votre part.

## Bilan de la session

Le bilan vous aide à juger si la bobine est assez légère pour jouer en direct ou s’il vaut mieux exporter, archiver ou simplifier certaines pistes avant une prise importante.

## Répartition des préamplis et de la sommation

**Preamp / SUM Grouping** ouvre un tableau qui montre comment TayPE répartit le travail des préamplis de piste, des préamplis de bus et de la sommation du master. C’est un outil en lecture seule destiné à l’assistance technique. Vous n’en avez pas besoin au quotidien et rien dans ce tableau ne modifie le son.
