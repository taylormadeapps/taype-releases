# Égaliseur

L’égaliseur de chaque tranche de TayPE possède trois bandes. Il partage son visualiseur avec les filtres passe-haut et passe-bas.

Sur une tranche mono, une accentuation de +6 dB dans les médiums donne bien +6 dB à la fréquence centrale, comme sur chacun des deux canaux d’une tranche stéréo. Chaque [filtre](filters.md) possède son propre commutateur 24 dB. Si votre mixage a été enregistré dans une ancienne version, consultez la rubrique [Mise à niveau des bobines](../reels/reel-upgrades.md) avant de toucher à l’égaliseur.

## Bandes

- **LOW** règle les graves, avec une courbe au choix en plateau ou en cloche.
- **MID** règle les médiums et propose un mode `HI-Q` à bande plus étroite.
- **HIGH** règle les aigus, avec une courbe au choix en plateau ou en cloche.

Chaque bande a ses propres réglages de gain et de fréquence. Les commandes de la tranche sont compactes. La fenêtre flottante EQ Visualiser offre plus d’espace et affiche la courbe de réponse en temps réel.

Faites glisser un bord du visualiseur pour redimensionner l’ensemble du panneau en conservant ses proportions. Le zoom de la fenêtre se combine avec le réglage **View > UI Scale**.

## Analyse en temps réel (RTA) et courbe de réponse

Le visualiseur peut afficher les spectres d’entrée et de sortie ainsi que la courbe de réponse de l’égaliseur. Les tracés disparaissent lorsqu’ils passent sous la plage visible du graphique.

Utilisez les boutons **+** et **−** du graphique pour modifier son échelle verticale. TayPE conserve cette échelle d’une piste et d’une bobine à l’autre, même après redémarrage de l’application.

La fenêtre flottante EQ Visualiser regroupe aussi les commandes de l’égaliseur dynamique. Comme pour FILTER et EQ, le bouton marche/arrêt de la barre de titre **DYNAMICS** active ou désactive toute la section, soit les trois bandes dynamiques à la fois. La désactivation conserve les réglages et masque les courbes dynamiques et les lignes vertes de seuil jusqu’à la réactivation. Taype EQ possède le même bouton.

Commencez par régler la plage d’action de chaque bande. Le potentiomètre va de -18 à +18 dB. Sa valeur initiale de 0 dB désactive le traitement dynamique de cette bande. Avec une plage négative, le gain de la bande diminue à mesure que le niveau du signal augmente. Avec une plage positive, il augmente.

Chaque bande possède aussi un bouton de détection. Cliquez dessus pour faire défiler les temps de réaction de type **FET**, **VCA** et **OPTO**. Le réglage par défaut est **FET**.

Les trois bandes partagent les commandes `THR` et `TILT`. Elles n’ont d’effet que si la plage d’au moins une bande diffère de 0 dB. `THR` fixe le seuil de base du détecteur à 600 Hz. Il se règle de -60 à 0 dB et vaut -20 dB par défaut. `TILT` incline le seuil autour de ce même pivot. Une valeur positive fait réagir les bandes aiguës plus tôt et les bandes graves plus tard. La ligne verte du graphique montre l’inclinaison du seuil, tandis que le repère de seuil sur l’indicateur de niveau reste à la valeur de base `THR`. Si le seuil incliné sort de la plage visible, la ligne verte s’arrête au bord du graphique.

## Réglage du niveau de sortie

Le potentiomètre **OUT** sous les indicateurs de niveau du visualiseur règle le niveau après l’égaliseur, de -24 à +12 dB. Servez-vous-en pour compenser les variations de niveau dues à l’égalisation. Survolez-le pour afficher sa valeur. Double-cliquez dessus pour revenir à 0 dB.

Le bouton **AG** juste à côté fait ce réglage pour vous. Cliquez dessus pendant la lecture. TayPE mesure le signal pendant quelques secondes, puis aligne le niveau de sortie de l’égaliseur sur son niveau d’entrée. **PK/RMS** détermine si AG compare les niveaux de crête ou les niveaux efficaces (RMS).

## En pratique

Commencez par les filtres, puis travaillez sur de larges bandes à l’égaliseur. Ne resserrez la bande des médiums que si vous avez identifié le problème à corriger. Pour juger de l’effet d’une accentuation, veillez à comparer à niveau de sortie égal.
