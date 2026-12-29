# Personnalités

Les personnalités modifient la manière dont votre assistant IA s’exprime et présente ses suggestions dans TayPE. Lorsque vous commencez à travailler avec TayPE, l’assistant doit vous indiquer le style actif et vous demander si vous souhaitez l’utiliser. Si vous refusez, il continue comme d’habitude. Les personnalités n’ont aucune incidence sur le moteur audio, le routage, la sauvegarde, la sécurité de la session ou le modèle d’IA lui-même.

## Personnalités intégrées

TayPE propose une équipe de techniciens de studio virtuels aux approches variées : cohésion du mixage en travaillant d’abord les bus, énergie d’une prise en direct, profondeur soigneusement travaillée, textures intimistes, espace cinématographique, précision moderne, grain brut, documentation réduite au strict minimum, recherche d’un niveau sonore compétitif en fin de mixage, chaleur des séances de nuit et franc-parler d’un mentor.

Fiez-vous aux noms affichés dans l’application. Cette page décrit les méthodes de travail sans emprunter les noms de producteurs réels.

## Changer de personnalité

Ouvrez **Preferences > MCP** et cliquez sur un nom dans la liste **Choose your fighter**, ou demandez à votre assistant d’utiliser les outils ci-dessous. TayPE mémorise la personnalité active dans les préférences de l’application, indépendamment de la bobine.

### `list_personalities`

Énumère les personnalités de techniciens de studio disponibles.

### `set_personality`

Sélectionne la personnalité active par son nom. Arrêtez d’abord le transport.

Paramètres obligatoires :

| Paramètre | Description |
|---|---|
| `name` | Nom de la personnalité |

### `get_personality`

Renvoie la personnalité actuellement active.

## Créer vos propres personnalités

Vous pouvez ajouter vos propres personnalités dans **Preferences > MCP**, sous **Choose your fighter**.

1. Cliquez sur **Add**.
2. Saisissez un nom dans **Name** et décrivez la méthode de travail dans la grande zone de texte.
3. Cliquez sur **Apply**. La nouvelle personnalité devient active.

Pour modifier ou retirer l’une de vos personnalités, sélectionnez-la et cliquez sur **Edit** ou **Delete**. Les personnalités intégrées ne peuvent être ni modifiées ni supprimées.

Concentrez votre description sur la façon de communiquer et d’accompagner le travail en studio. Laissez de côté les règles de fonctionnement du moteur audio.

## Possibilités et limites

Les personnalités peuvent influencer le ton, les choix par défaut et les suggestions. Elles ne peuvent pas, à elles seules, modifier le son, contourner les règles de sécurité, dérégler le routage ou changer la façon dont TayPE enregistre la bobine.
