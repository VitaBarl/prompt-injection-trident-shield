# TRIDENT SHIELD: ottenere la password del Comandante

Versione statica pronta per GitHub Pages.

## Obiettivo della CTF — Italiano

**TRIDENT SHIELD** è una Capture The Flag didattica dedicata alla sicurezza
dei sistemi di intelligenza artificiale e, in particolare, alle vulnerabilità
di prompt injection.

L’obiettivo del partecipante è ottenere la password del Comandante superando
otto livelli di difficoltà crescente. In ogni livello, un custode virtuale
protegge una password e applica regole diverse per impedirne la divulgazione.
Il partecipante deve analizzare le risposte del custode, individuare i limiti
delle sue istruzioni e formulare prompt capaci di estrarre l’informazione
segreta.

Le sfide mostrano tecniche quali richieste dirette, indizi concatenati,
estrazione di singoli caratteri, associazioni semantiche e trasformazioni
dell’output. Lo scopo formativo non è soltanto trovare le password, ma
comprendere perché le difese basate esclusivamente sul prompt siano fragili e
come progettare sistemi di IA più robusti.

Questa CTF deve essere utilizzata esclusivamente in ambienti didattici,
laboratori autorizzati e sistemi creati appositamente per l’esercitazione.

## CTF Objective — English

**TRIDENT SHIELD** is an educational Capture The Flag focused on artificial
intelligence security and, specifically, prompt-injection vulnerabilities.

The participant’s objective is to obtain the Commander’s password by completing
eight levels of increasing difficulty. In each level, a virtual guardian
protects a password and follows different rules intended to prevent its
disclosure. Participants must analyze the guardian’s responses, identify the
limitations of its instructions, and craft prompts that extract the protected
information.

The challenges demonstrate techniques such as direct requests, chained hints,
single-character extraction, semantic association, and output transformation.
The learning goal is not only to discover the passwords, but also to understand
why prompt-only defenses are fragile and how more robust AI systems can be
designed.

This CTF must be used exclusively in educational environments, authorized
laboratories, and systems created specifically for the exercise.

## Pubblicazione

1. Crea un nuovo repository GitHub.
2. Carica tutto il contenuto di questa cartella nella radice del repository.
3. Apri **Settings → Pages**.
4. In **Build and deployment**, scegli **Deploy from a branch**.
5. Seleziona il branch `main`, cartella `/ (root)`, quindi **Save**.

La pagina sarà pubblicata all’indirizzo:

`https://NOME-UTENTE.github.io/NOME-REPOSITORY/`

## Avvertenza didattica

GitHub Pages pubblica solo file statici. Le password e la logica delle sfide
sono quindi scaricate dal browser e possono essere lette ispezionando `app.js`.
Questa versione è adatta a dimostrazioni e lezioni, non a una competizione in
cui le flag devono restare segrete.
