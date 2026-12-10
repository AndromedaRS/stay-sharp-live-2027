# Stay Sharp Live 2027 — statiska prototipa vietne

Divu lapu HTML/CSS/JS prototips pasākuma galvenajai lapai un checkout skatam. Nav backend, maksājumu apstrādes, datu nosūtīšanas, analītikas vai izsekošanas.

## Failu struktūra

```text
/
├── index.html
├── checkout.html
├── assets/
│   ├── css/styles.css
│   ├── js/script.js
│   ├── img/favicon.svg
│   └── fonts/
├── vercel.json
├── .gitignore
└── README.md
```

## Lokāla palaišana

Atver `index.html` pārlūkā vai palaid statisku serveri projekta saknes mapē:

```bash
npx serve .
```

## Vercel izvietošana

1. Ielādē repozitoriju GitHub.
2. Vercel izvēlies **Import Git Repository**.
3. Framework Preset: **Other**.
4. Build Command atstāj tukšu.
5. Output Directory: `.` (repozitorija sakne).
6. Deploy. `vercel.json` ieslēdz `cleanUrls`, tāpēc checkout pieejams adresē `/checkout`.

## Interaktivitāte un neaktīvie elementi

- Iekšējās CTA saites ved uz `/checkout`.
- Google Maps poga atver norādīto adresi jaunā cilnē.
- Darbojas sadaļu enkuri, FAQ `<details>`, mobilā navigācija un uzņēmuma rekvizītu lauku pārslēgšana.
- Checkout maksājuma poga tikai aptur formas submit un parāda demonstrācijas paziņojumu. Dati netiek sūtīti.
- Sharpify, BlackBox un Izaugsmes Klubs organizatoru joslā un kājenē ir vienkāršs teksts.
- E-pasts un tālrunis ir vienkāršs teksts. Nav `mailto:`, `tel:`, WhatsApp vai citu ārēju saziņas saišu.
- Nav ārējo saišu, izņemot Google Maps norādi un Google Fonts ielādi.

## Satura piezīme

Pievienotajos attēlos redzams checkout, bet pievienotajā teksta failā bija tikai publiskās vietnes URL. Publiskās vietnes pārbaudītā versija bija par 2026. gada pasākumu un ar citu datumu/cenām. Tāpēc 2027. gada datums, laiks, norises vieta, cenas un struktūra ņemti no uzdevuma apraksta; dažas 2027. gada sadaļu frāzes un FAQ atbildes ir prototipa redakcionāls saturs, nevis apstiprināts oriģinālais teksts. Pirms publicēšanas tās jāsalīdzina ar 2027. gada gala tekstiem.

Deployment update — Stay Sharp Live 2027
