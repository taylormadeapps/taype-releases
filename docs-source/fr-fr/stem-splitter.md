# Stem Splitter

Stem Splitter sépare une source audio en plusieurs parties musicales, les stems, à l’aide d’un modèle compatible avec votre Mac.

## Principe

Sélectionnez un ou plusieurs clips audio et choisissez **Split Stems** dans les propriétés du clip (Clip Properties). TayPE crée des pistes distinctes pour les voix, la batterie, la basse et le reste de l’accompagnement.

Stem Splitter nécessite un Mac équipé d’une puce Apple.

## Installation du modèle

Le modèle de séparation n’est pas fourni avec TayPE. Téléchargez-le une seule fois avant la première séparation :

1. Choisissez **Tools > Stem Splitter Setup**.
2. Choisissez le niveau de qualité (**Quality**) parmi les options ci-dessous.
3. Cliquez sur **Download Stem Splitter**.
4. Cliquez sur **View Licence** pour lire la licence du modèle, puis sur **Accept and Download**.

| Qualité | Utilisation |
|---------|------------|
| **Fast** | Pour essayer une idée. C’est l’option la plus rapide. |
| **Balanced** | Pour les séparations courantes. C’est le réglage par défaut. |
| **High Quality** | Pour une séparation plus fine. Le traitement prend davantage de temps. |

Un seul téléchargement suffit pour les trois niveaux de qualité. Pour en changer par la suite, rouvrez **Tools > Stem Splitter Setup** et faites votre choix.

Si le paquet contenant le modèle est absent ou incompatible avec votre Mac, TayPE vous indique ce qui est indisponible.

## Séparer un clip en stems

1. Arrêtez la lecture et l’enregistrement.
2. Maintenez Cmd et double-cliquez sur un clip audio pour ouvrir ses propriétés. Pour séparer plusieurs clips, sélectionnez-les au préalable. Ils doivent tous se trouver sur la même piste.
3. Choisissez **Split Stems**. Si plusieurs clips sont sélectionnés, le bouton s’appelle **Split Selected Stems**.

Si la piste est archivée, désarchivez-la d’abord. Si le rendu d’un clip est en cours, attendez qu’il se termine.

## Rendu

La séparation s’effectue par rendu hors temps réel. TayPE applique le gain et les fondus du clip source avant la séparation, puis crée de nouvelles pistes pour le résultat. TayPE affiche la progression du traitement. Vous pouvez annuler l’opération lorsque l’état de la bobine le permet.

Les quatre nouvelles pistes apparaissent immédiatement sous la piste source :

* **Stem - Vocals**
* **Stem - Drums**
* **Stem - Bass**
* **Stem - Other**

TayPE conserve le clip source mais le désactive pour éviter qu’il se superpose aux stems à l’écoute. Pour comparer les deux versions, ouvrez les propriétés du clip source, décochez **Disabled**, puis coupez le son des pistes de stems.

## En pratique

Les stems permettent d’essayer des arrangements, de restaurer un enregistrement, d’ébaucher un remix ou d’isoler une partie que vous souhaitez traiter. Ne vous attendez pas à une séparation parfaite.
