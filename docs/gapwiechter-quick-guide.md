# Gapwiechter (Web App / Cloudflare Pages)

## English

Practical, didactic summary with direct analogies and the essential commands to run it.

**Gapwiechter (Web App / Cloudflare Pages)**

Web app to find gaps and shortfalls.

Quick analogy: Puzzle detective.

Live site: https://gapwiechter.pages.dev
Repository: https://github.com/lucianodias-eng-suncode/gapwiechter

### What it does / Purpose

The name suggests "gap guardian" (Gap + Wächter/Wiechter). It is a web app hosted on Cloudflare Pages for self-assessing readiness with the EU AI Act, DORA, NIS2 and GDPR: you pick your scope, answer the controls that apply, and get a weighted score, a prioritised action plan and a report whose changes can be detected with SHA-256. It runs entirely in the browser, so it helps you find the gaps before a failure becomes a problem, and nothing is uploaded.

### Simple analogy

It is like a detective with a giant magnifying glass looking at a puzzle on the table. He whistles the moment he sees a piece missing in the middle, or two pieces that do not fit together properly.

### How to run / Where and commands

- **Where:** In the browser (already live at https://gapwiechter.pages.dev) or locally for development. Static files only: Node.js is not needed.
- **Commands:**

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter
cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # run the tests
python3 tools/serve.py 8080                  # open the app locally (http://localhost:8080)
# Publishing is automatic on every push to main (Cloudflare Pages is connected to GitHub).
# Manual publish, only if you do not use the automatic Git deploy:
npx wrangler pages deploy public
```

---

## Français

Résumé pratique et didactique, avec des analogies directes et les commandes essentielles pour le lancer.

**Gapwiechter (Web App / Cloudflare Pages)**

Application web pour trouver les failles et les lacunes.

Analogie rapide : Le détective de puzzle.

Site en ligne: https://gapwiechter.pages.dev
Dépôt: https://github.com/lucianodias-eng-suncode/gapwiechter

### Ce que ça fait / Objectif

Le nom évoque un « gardien des lacunes » (Gap + Wächter/Wiechter). C'est une application web hébergée sur Cloudflare Pages pour s'auto-évaluer face à l'AI Act de l'UE, DORA, NIS2 et le RGPD : on choisit son périmètre, on répond aux contrôles applicables et on obtient un score pondéré, un plan d'action priorisé et un rapport dont les modifications sont détectables avec SHA-256. Tout se passe dans le navigateur : elle aide à repérer les lacunes avant qu'une défaillance ne devienne un problème, et rien n'est envoyé.

### Analogie simple

C'est comme un détective avec une loupe géante qui examine un puzzle sur la table. Il siffle dès qu'il voit qu'il manque une pièce au milieu ou que deux pièces ne s'emboîtent pas bien.

### Comment l'exécuter / Où et commandes

- **Où :** Dans le navigateur (déjà en ligne sur https://gapwiechter.pages.dev) ou en local pour le développement. Fichiers statiques uniquement : Node.js n'est pas nécessaire.
- **Commandes :**

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter
cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # lancer les tests
python3 tools/serve.py 8080                  # ouvrir l'app en local (http://localhost:8080)
# La publication est automatique à chaque push sur main (Cloudflare Pages est connecté à GitHub).
# Publication manuelle, seulement si vous n'utilisez pas le déploiement Git automatique :
npx wrangler pages deploy public
```

---

## Português (Brasil)

Resumo prático e didático, com analogias diretas e os comandos essenciais para colocar para rodar.

**Gapwiechter (Web App / Cloudflare Pages)**

App web para achar falhas e lacunas.

Analogia didática rápida: Detetive de quebra-cabeça.

Site no ar: https://gapwiechter.pages.dev
Repositório: https://github.com/lucianodias-eng-suncode/gapwiechter

### O que faz / Propósito

O nome remete a "guardião de lacunas" (Gap + Wächter/Wiechter). É um app web hospedado no Cloudflare Pages para autoavaliar a prontidão frente ao AI Act da UE, DORA, NIS2 e GDPR: você escolhe o escopo, responde aos controles que se aplicam e recebe uma nota ponderada, um plano de ação priorizado e um relatório cujas alterações podem ser detectadas com SHA-256. Roda inteiro no navegador, ajudando a achar as lacunas antes que uma falha vire problema, e nada é enviado.

### Analogia simples

É como um detetive com uma lupa gigante olhando um quebra-cabeça na mesa. Ele apita na hora quando percebe que está faltando uma peça no meio ou que duas peças não encaixam direito.

### Como rodar / Onde e comandos

- **Onde:** No navegador (já publicado em https://gapwiechter.pages.dev) ou localmente para desenvolvimento. Só arquivos estáticos: não precisa de Node.js.
- **Comandos:**

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter
cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # roda os testes
python3 tools/serve.py 8080                  # abre o app localmente (http://localhost:8080)
# A publicação é automática a cada push na main (o Cloudflare Pages está conectado ao GitHub).
# Publicação manual, só se você não usar o deploy automático via Git:
npx wrangler pages deploy public
```

---

## Lëtzebuergesch

Praktesch an didaktesch Zesummefaassung, mat direkten Analogien an de wichtegste Befehler fir et ze starten.

**Gapwiechter (Web App / Cloudflare Pages)**

Web-App fir Lächer a Lücken ze fannen.

Séier didaktesch Analogie: Puzzle-Detektiv.

Site am Netz: https://gapwiechter.pages.dev
Repository: https://github.com/lucianodias-eng-suncode/gapwiechter

### Wat et mécht / Zweck

Den Numm erënnert un e „Lückewiechter“ (Gap + Wächter/Wiechter). Et ass eng Web-App, gehost op Cloudflare Pages, fir sech selwer ze bewäerten fir den EU AI Act, DORA, NIS2 an d'DSGVO: Dir wielt Äre Perimeter, beäntwert d'Kontrollen, déi gëllen, a kritt eng gewichte Note, e priorisréierten Aktiounsplang an e Rapport, deem seng Ännerunge mat SHA-256 erkannt ginn. Alles leeft am Browser, esou fannt Dir d'Lücken, éier e Feeler zu engem Problem gëtt, an näischt gëtt eropgelueden.

### Einfach Analogie

Et ass wéi e Detektiv mat enger risegerer Lupp, deen op e Puzzle um Dësch kuckt. Hie pëfft direkt, wann hien gesäit, datt e Stéck an der Mëtt feelt oder datt zwee Stécker net richteg openee passen.

### Wéi et leeft / Wou a Befehler

- **Wou:** Am Browser (schonn online op https://gapwiechter.pages.dev) oder lokal fir d'Entwécklung. Nëmme statesch Fichieren: Node.js ass net néideg.
- **Befehler:**

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter
cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # d'Tester lafe loossen
python3 tools/serve.py 8080                  # d'App lokal opmaachen (http://localhost:8080)
# D'Publikatioun ass automatesch bei all Push op main (Cloudflare Pages ass mat GitHub verbonnen).
# Manuell Publikatioun, nëmmen ouni automatesche Git-Deploy:
npx wrangler pages deploy public
```
