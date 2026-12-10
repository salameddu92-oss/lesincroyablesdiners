# Project memory

## Product intent & audience

- Site web statique (pages HTML + CSS + JS), déjà existant ; l'utilisateur collabore via demandes de modifications directes.
- Déployé sur la plateforme Bolt ; audience exacte non encore précisée.

## Brand personality & voice

- Non encore défini (contenu/ton du site non observés à ce stade).

## Visual design & UX direction

- Rien d'inféré encore sur l'esthétique, les couleurs ou la typographie.

## Decisions, constraints & rationale

- Aucune étape de build nécessaire : ajout d'un `package.json` avec un script de build vide pour contourner l'échec de déploiement (la plateforme cherchait ce fichier absent).
- Possible réglage du dossier de publication à ajuster si la page déployée reste vide (config d'ancienne version) — à surveiller au prochain déploiement.

## Open questions & assumptions

- Hypothèse : le site ne nécessite aucun pré-traitement au build (structure entièrement statique confirmée par le code observé).
- Le déploiement a-t-il réussi après ajout du `package.json` ? La page publiée s'affiche-t-elle correctement (dossier de publication correct) ?
- Objectif et public du site, identité visuelle souhaitée : à découvrir au fil des demandes de modification.