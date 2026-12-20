# Reprendre new-learning-platform sur un autre Mac

Cette branche indépendante contient une copie des sources locales de la branche testgemeni, y compris les travaux en cours sur le web, les API et l’application mobile. Elle ne contient aucun historique antérieur. Elle n’a pas été validée pour un déploiement.

## Récupérer cette version

```sh
git clone --single-branch --no-tags --branch codex/sauvegarde-mac-testgemeni https://github.com/devahmid/new-learning-platform.git
cd new-learning-platform
```

## Préparer le démarrage

1. Lire le README et choisir le serveur correspondant à l’installation. Le dossier `app/` contient le serveur NestJS, `php-api/` l’API PHP, `frontend/` le client Angular et `arabickids-mobile/ArabicKids/` le projet React Native.
2. Recréer localement les fichiers `.env` et les paramètres des services à partir du gestionnaire de secrets. Utiliser de nouveaux secrets. Prévoir notamment `POSTGRES_PASSWORD`, `JWT_SECRET`, les réglages de messagerie et les clés de paiement. Le jeu initial de cours NestJS utilise `SEED_TEACHER_PASSWORD`.
3. Dans une copie de travail privée, configurer les valeurs factices des fichiers `php-api/config/` et les paramètres publics des clients. Rechercher les marqueurs `REPLACE_`, `YOUR_` et `example.invalid`. Garder toutes les valeurs confidentielles hors du dépôt. Les utilisateurs de démonstration du schéma SQL sont anonymisés et leurs mots de passe sont désactivés.
4. Réinstaller les dépendances dans chaque application utilisée. Pour Android, recréer une clé de débogage locale si nécessaire. Vérifier les réglages iOS sur le nouveau Mac.
5. Tester en local avec une base de test et les moyens de paiement de test. Vérifier la connexion, les inscriptions et la navigation avant de déployer.

Les bases de données, les exports d’élèves, les certificats, les clés de signature et les projets indépendants sont exclus de cette copie. Une sauvegarde privée séparée est nécessaire pour les restaurer.
