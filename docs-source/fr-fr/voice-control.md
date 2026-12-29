# Commande vocale

Si vous le souhaitez, vous pouvez piloter TayPE à la voix par l’intermédiaire d’un assistant IA connecté via MCP.

## Principe de fonctionnement

TayPE n’écoute pas lui-même votre voix. Vous parlez à votre assistant IA, qui commande TayPE.

Pour convertir vos paroles en texte, utilisez la fonction Dictée de macOS ou la saisie vocale de votre client d’IA s’il en propose une.

Dans **Preferences > MCP**, **Call Sign** définit le mot d’appel qui indique à l’assistant qu’une commande s’adresse à TayPE. Par défaut, c’est `tape`. Dites par exemple « tape, record on track 1 » (« tape, enregistre sur la piste 1 »).

## Matériel et logiciels nécessaires

* TayPE, ouvert et en cours d’exécution.
* Un client d’IA compatible avec MCP.
* La fonction Dictée de macOS ou la saisie vocale de votre client d’IA.

## Configuration

1. Ouvrez **Preferences > MCP** et activez **Enable MCP**. Cette option est désactivée par défaut.
2. Lisez le message **Enable MCP Access?**, puis choisissez **Proceed**. Seules les applications de ce Mac peuvent se connecter, mais elles peuvent avoir accès à votre session et la modifier.
3. Choisissez **Tools > LLM Integrations > Install Claude Connector** ou **Install Codex Connector**.
4. Redémarrez le client d’IA.
5. Laissez TayPE ouvert pendant que vous utilisez l’assistant.

La [page consacrée à MCP](mcp/README.md) explique comment connecter d’autres clients.

## Exemples de commandes

Essayez par exemple les commandes suivantes :

- « Add a track called Vocal. » (« Ajoute une piste appelée Vocal. »)
- « Turn the selected track down 2 dB. » (« Baisse la piste sélectionnée de 2 dB. »)
- « Open the first insert on the guitar. » (« Ouvre le premier insert de la guitare. »)
- « Create a checkpoint before I try this edit. » (« Crée un point de contrôle avant que j’essaie cette modification. »)

Pour de meilleurs résultats, soyez précis, faites référence à ce que vous voyez dans la session et demandez des modifications que vous pourrez annuler.

## Autorisations

Si vous utilisez vos propres scripts ou raccourcis pour simuler des frappes au clavier, macOS peut vous demander des autorisations d’accessibilité. N’accordez que les autorisations dont vous comprenez la portée et effectuez ces opérations sur votre propre Mac.
