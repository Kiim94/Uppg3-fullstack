# Uppgift 3 - Skapa webbapplikation med Vue.js
Du hittar uppg3-vue webbplatsen via denna länk: https://uppg3-vue.netlify.app/

Uppgiften har gått ut på att skapa en Single-Page-Application med Vue.js. Webbplatsen i fråga ska använda det api som skapades i tidigare uppgift för att skriva ut och hanterar data från det.

Det ska finnas tre undersidor: 
- en startsida med huvudmeny, en banner och kort information om mitt fritidsintresse.
- en sida som konsumerar API:et och skriver ut det i exempelvis tabellformat. Det ska gå att radera data och lägga till nytt via ett formulär.
- en informations sida som man får reflektera kring användandet av Vue.js: vad har gått bra/dåligt, något som var särskilt svårt, hur var det att komma igång.

> [!NOTE]
> Utöver kravet lade jag till ytterligare en sida som heter "Övning". Från början var den inte tänkt att följa med uppgiften utan enbart som en privat övningssida som sedan skulle tas bort. Men jag tyckte att det kunde vara värt att behålla för framtiden som en lathund.

## Tekniker
- Vue.js
- Vue Router
- Fetch API
- CSS (både global och scoped)
- Vite
- JavaScript

## Funktionalitet
Det går att:
- navigera mellan de olika sidorna med hjälp av Vue Router
- hämta speldata från externt API
- lägga till nya spel och radera befintliga
- visa spelen i tabellformat

Nedan har automatiskt genererats genom installation av Vue.js:

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
