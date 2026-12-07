# Cosa Nostra — Pass-and-Play Offline

Gioco locale da 6 a 15 giocatori su un solo smartphone. HTML, CSS e JavaScript, senza server e senza compilazione.

## Avvio
Apri `index.html` nel browser, mantenendo le cartelle accanto al file.

## Struttura
```
index.html              pagina principale (carica CSS e script nell'ordine corretto)
assets/                 icona e loghi della testata
css/                    stili, numerati nell'ordine di caricamento
js/
  vendor/react-bundle.js  librerie di terze parti compilate (non modificare)
  icone.js                icone
  dati.js                 ruoli, nomi, armi, difese
  stato.js                stato e salvataggio (localStorage)
  lingue/                 etichette, dizionario inglese, motore di traduzione
  componenti.js           componenti riutilizzabili
  gioco.js                logica e schermate
  avvio.js                avvio dell'app
  schermo-intero.js       icona schermo intero nella testata
manifest.webmanifest      avvio a schermo intero dalla schermata Home (se pubblicato online)
```

Gli script non sono moduli ES: condividono le variabili globali, quindi l'ordine in `index.html` va rispettato.

## Librerie di terze parti
React, ReactDOM, Scheduler, React Router (licenza MIT) e icone Lucide (licenza ISC).
