# Intégration MCP

TayPE prend en charge le protocole MCP (Model Context Protocol). Les clients d’IA et les outils locaux peuvent ainsi piloter une session TayPE en cours.

## Principe de fonctionnement

La passerelle MCP relie votre client à l’application ouverte. Les outils permettent de consulter la session, de commander le transport, de créer des pistes, de modifier des clips, de gérer les inserts, de travailler sur les bobines et de changer de vue.

## Connexion

MCP est désactivé par défaut. Pour connecter un assistant :

1. Ouvrez **Preferences > MCP** et activez **Enable MCP**.
2. Lisez le message qui s’affiche, puis cliquez sur **Proceed**. Seules les applications de ce Mac peuvent se connecter. Une application connectée peut lire et modifier votre session. Consultez d’abord sa politique de confidentialité.
3. Ouvrez **Tools > LLM Integrations** et choisissez le programme d’installation du connecteur de votre assistant : **Install Claude Connector** ou **Install Codex Connector**.
4. Redémarrez Claude Desktop ou Codex.
5. Laissez TayPE ouvert pendant que vous utilisez l’assistant.

Vous pouvez configurer manuellement les clients MCP qui acceptent les commandes de passerelle stdio. Sauf si vous avez besoin d’une configuration manuelle, commencez par le programme d’installation du connecteur.

Si l’assistant signale une incompatibilité avec TayPE, redémarrez TayPE, relancez le programme d’installation du connecteur, puis redémarrez l’assistant.

## Notions essentielles

### Quand arrêter le transport pour modifier la session

Certaines modifications sont possibles sans risque pendant la lecture. D’autres nécessitent l’arrêt du transport. Pendant l’enregistrement, TayPE impose davantage de restrictions pour protéger la prise.

### Transactions

Utilisez une transaction lorsqu’un outil ou un assistant effectue plusieurs modifications que vous souhaitez pouvoir annuler en une seule fois.

### Envoyer un commentaire

MCP comprend un outil qui permet à un assistant de signaler un problème ou d’envoyer une suggestion en votre nom. L’assistant doit vous présenter le rapport complet et vous demander votre accord avant tout envoi. Voir [Utilitaires](utilities.md).

## Outils par catégorie

- [Transport](transport.md)
- [Cuts](cuts.md)
- [Gestion des bobines](reels.md)
- [Pistes](tracks.md)
- [Clips](clips.md)
- [Enregistrement](recording.md)
- [Plug-ins](plugins.md)
- [Affichage et session](view-and-session.md)
- [Moteur de console NAM](nam.md)
- [Transactions](transactions.md)
- [Utilitaires](utilities.md)
- [Personnalités](personalities.md)
