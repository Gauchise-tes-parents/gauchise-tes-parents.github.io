#!/usr/bin/env bash
# Onglet « Votes » : télécharge les données ouvertes de l'Assemblée nationale et fabrique les fichiers du site.
# Usage : bash scripts/votes/telecharger.sh <dossier-de-travail> <sortie>   (ex. : … "$RUNNER_TEMP/an" dist/site/votes)
# Échec sans gravité : en cas de panne du site de l'Assemblée, le site est publié sans l'onglet Votes à jour.
set -euo pipefail
TRAVAIL="${1:?dossier de travail}"; SORTIE="${2:?sortie}"
B=https://data.assemblee-nationale.fr/static/openData/repository
mkdir -p "$TRAVAIL"
telecharger() { # $1 = chemin dans le dépôt de l'Assemblée, $2 = dossier décompressé
  if [ ! -d "$TRAVAIL/$2/json" ]; then
    curl -fsSL --retry 3 --max-time 600 -o "$TRAVAIL/$2.zip" "$B/$1"
    rm -rf "$TRAVAIL/$2" && mkdir -p "$TRAVAIL/$2" && unzip -q -o "$TRAVAIL/$2.zip" -d "$TRAVAIL/$2" && rm -f "$TRAVAIL/$2.zip"
  fi
}
telecharger 16/loi/scrutins/Scrutins.json.zip s16
telecharger 17/loi/scrutins/Scrutins.json.zip s17
telecharger 17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip amo
node "$(dirname "$0")/construire.mjs" "$TRAVAIL/s16" "$TRAVAIL/s17" "$TRAVAIL/amo" "$SORTIE"
