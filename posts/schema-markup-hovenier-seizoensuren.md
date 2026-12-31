---
title: "Schema markup hovenier: zo leg je seizoensuren vast"
slug: schema-markup-hovenier-seizoensuren
date: "2026-11-12"
excerpt: "Leg je seizoensuren als hovenier vast met schema markup. Bekijk hoe je winteruren, kerstsluiting en aparte uren voor snoeiwerk weergeeft."
image: "/images/blog/schema-markup-hovenier-seizoensuren.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Schema markup", "Website"]
cluster: "vindbaarheid"
updated: "2027-01-01"
---

In maart loopt je agenda vol en begint je ploeg vroeger. In december is de telefoon pas later bemand en tussendoor kan het bedrijf een paar dagen dicht zijn. Als hovenier kun je die verschillen vastleggen met schema markup. Dat is een blok code in het formaat JSON-LD waarmee je naam, adres en openingstijden in vaste velden op je website zet. Bij een seizoensrooster geef je per reeks dagen ook een begindatum en einddatum op.

Voorbeeld: je ploeg vertrekt om 07:30, maar je neemt pas vanaf 08:30 de telefoon op. Zet 08:30 in het rooster als je de telefonische bereikbaarheid beschrijft. Spreek eerst af welke uren je op de contactpagina bedoelt. Werktijd buiten en bereikbaarheid voor klanten kunnen op dezelfde dag verschillen.

Voorbeeld: in april ben je op zaterdag bereikbaar van 08:00 tot 12:00. In december is diezelfde zaterdag gesloten. Geef de zaterdag per seizoen een eigen regel, zodat je de weekdagen ongemoeid laat. Zet de kerstsluiting vervolgens apart in je overzicht. Die heeft eigen datums en kan midden in een winterperiode vallen.

Dit werk hoort bij [seo voor hoveniers](/seo). Leg de uren eerst in gewone taal vast en vertaal ze daarna naar code. Dan kan ook degene die de telefoon opneemt controleren of de datums kloppen voordat je webbouwer ze overneemt.

Voorbeeld: je ontvangt klanten op afspraak om 07:30 en bent vanaf 09:00 telefonisch bereikbaar. Een tweede contactpersoon neemt vanaf 08:00 alleen de storingslijn op. Gebruik op je contactpagina woorden die die afspraken uit elkaar houden. Kies voor het bedrijfsrooster de uren die bij de normale bereikbaarheid horen en bespreek eventuele afwijkende diensten apart op de pagina.

**In het kort**

- Kies het meest specifieke toepasselijke subtype van `LocalBusiness`. Google noemt `name` en `address` als verplichte velden.
- Geef elk seizoensblok een begindatum en een einddatum met `validFrom` en `validThrough`.
- Leg een volledige sluiting vast met `opens` en `closes` beide op 00:00. Knip het voorbeeldrooster rond de sluiting op.
- Zet de beschikbare periodes van een dienst bij die dienst op je site. Houd de bedrijfsuren bij je contactgegevens.
- Controleer de code in de Schema Markup Validator en de Rich Results Test. Gebruik URL-inspectie nadat de wijziging op je site staat.

## Wat schema markup voor een hovenier doet

Schema markup is een gestructureerde beschrijving van je bedrijf. Een bezoeker leest op je site wanneer je bereikbaar bent. In de code leg je diezelfde afspraak vast als een combinatie van dagen, tijden en datums. Google documenteert openingstijden als aanbevolen veld voor lokale bedrijfsgegevens.

Voorbeeld: op de contactpagina staat ‘op werkdagen bereikbaar van 08:30 tot 16:30’. Als die tekst alleen voor 1 november tot en met 23 december geldt, geef je die 2 grenzen ook aan de regel in je markup mee.

### Naast je Google Bedrijfsprofiel

Je Google Bedrijfsprofiel beheer je bij Google. Schema markup staat op je eigen site. Houd bij een roosterwijziging beide versies naast je contactpagina. Als je contactpagina een extra zaterdagochtend noemt, kun je dan meteen nagaan of de andere versies die zaterdag ook vermelden. Gebruik voor het profiel de uitleg over [je Google Bedrijfsprofiel goed invullen](/blog/google-bedrijfsprofiel-hovenier-invullen).

## Welk type kies je als hoveniersbedrijf?

Google documenteert `LocalBusiness` voor lokale bedrijven en vraagt om het meest specifieke toepasselijke subtype. Schema.org beschrijft `HomeAndConstructionBusiness` als subtype voor diensten rond woningen en gebouwen. Dat past bij het fictieve hoveniersbedrijf De Linde, dat tuinen bij woningen onderhoudt. In de typenlijst van Schema.org voor LocalBusiness vond ik geen LandscapingBusiness. Kies daarom voor dit bedrijf HomeAndConstructionBusiness en gebruik dat type ook in de code.

### Zet je diensten in gewone taal op de pagina

Schrijf op je site welk werk je doet en waar je het aanneemt. Voorbeeld: je biedt 2 diensten aan, tuinonderhoud en snoeiwerk, en neemt klussen aan in 3 plaatsen. Noem die diensten en plaatsen op je contactpagina en gebruik bij het adres de gegevens van je vestiging. Je openingstijden beschrijven de bereikbaarheid van je bedrijf. Staat bij snoeiwerk een aparte periode waarin je opdrachten aanneemt, zet die afspraak bij de dienst zelf.

### Voorbeeld met aparte uren voor snoeiwerk

Voorbeeld: bij het fictieve hoveniersbedrijf De Linde kun je in het hoogseizoen op werkdagen bellen van 07:30 tot 17:30. De ploeg neemt snoeiwerk voor hagen aan van 1 maart tot en met 30 april en van 1 september tot en met 31 oktober. In die 2 periodes zijn de afspraken op dinsdag en donderdag van 09:00 tot 15:00. Op maandag 12 juli kun je om 10:00 dus wel bellen. Het eerstvolgende snoeiseizoen begint op 1 september.

Zet elke afspraak op de pagina waar klanten die zoeken.

- **Contactpagina:** ‘Van 1 maart tot en met 31 oktober zijn we op werkdagen telefonisch bereikbaar van 07:30 tot 17:30 en op zaterdag van 08:00 tot 12:00.’
- **Pagina over snoeiwerk:** ‘Snoeiwerk voor hagen nemen we aan van 1 maart tot en met 30 april en van 1 september tot en met 31 oktober. Afspraken zijn op dinsdag en donderdag van 09:00 tot 15:00.’

Schema.org beschrijft `hoursAvailable` bij het type `Service`. Je webbouwer kan de afspraakuren voor snoeiwerk daar per periode vastleggen, met de dagen, uren en geldigheidsdatums van de dienst. Houd de telefonische uren in het bedrijfsblok. Google documenteert `openingHoursSpecification` voor bedrijfsopeningstijden in Search. De documentatie over lokale bedrijven beschrijft geen aparte zoekfunctie voor diensturen via `hoursAvailable`. Zet de snoeiperiodes en afspraakuren daarom zichtbaar op de dienstpagina, zodat klanten ze daar direct kunnen lezen.

## De velden die erin moeten

Google noemt voor een lokaal bedrijf 2 verplichte velden en een rij aanbevolen velden. Begin met de naam van je bedrijf en het adres dat bij de vestiging hoort. Leg de contactpagina ernaast om te zien welke gegevens je als basis gebruikt.

- `name` is verplicht. Vul je bedrijfsnaam in.
- `address` is verplicht. Vul het adres van je vestiging in.
- `telephone` is aanbevolen. Gebruik het nummer waarop klanten je bereiken.
- `url` is aanbevolen. Gebruik de pagina van je bedrijf.
- `geo` is aanbevolen. Dit veld bevat de coördinaten van je vestiging.
- `openingHoursSpecification` is aanbevolen. Hier staan de blokken met tijden.
- `priceRange` is aanbevolen. Dit veld beschrijft het prijsniveau en blijft buiten het roostervoorbeeld.

Voorbeeld: je contactpagina noemt 2 nummers, een algemeen nummer en een apart nummer voor lopende klussen. Gebruik voor het bedrijfsblok het algemene nummer en zet bij het tweede nummer op de pagina waarvoor iemand het kan bellen. Zo kan degene die de invoer nakijkt de keuze vergelijken met wat een klant leest.

## Seizoensuren vastleggen

![Seizoensuren vastleggen](/images/blog/schema-markup-hovenier-seizoensuren-2.jpg)


Met `openingHoursSpecification` leg je per dag vast hoe laat je opent en sluit. Met `validFrom` en `validThrough` geef je de begin- en einddatum op. Laat je beide datums weg, dan gelden de tijden volgens Google het hele jaar.

### Voorbeeld met winteruren en een kerstsluiting

Voorbeeld: Hoveniersbedrijf De Linde is van 1 november tot en met 28 februari op werkdagen bereikbaar van 08:30 tot 16:30 en op zaterdag dicht. Van 1 maart tot en met 31 oktober gelden op werkdagen 07:30 tot 17:30 en op zaterdag 08:00 tot 12:00. Van 24 december tot en met 1 januari is het bedrijf 9 dagen dicht. Naam, adres, telefoon en uren zijn verzonnen.

Voorbeeld: het winterrooster loopt eerst van 1 november tot en met 23 december en daarna van 2 januari tot en met 28 februari. Elk winterdeel heeft 2 regels, voor werkdagen en voor zaterdag. Samen met 2 regels voor het hoogseizoen en 1 blok voor de kerstsluiting kom je op 7 blokken. Voor elk winterdeel staan dezelfde tijden in de code. Alleen de datums verschillen.

```json
{
"@context":
"https://schema.org",
"@type":
"HomeAndConstructionBusiness"
,
"name":
"Hoveniersbedrijf De Linde",
"telephone":
"+31-33-0000000",
"address": {
"@type": "PostalAddress",
"streetAddress":
"Voorbeeldweg 1",
"postalCode": "3800 AA",
"addressLocality":
"Amersfoort",
"addressCountry": "NL"
},
"openingHoursSpecification"
: [
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday"
],
"opens": "08:30",
"closes": "16:30",
"validFrom": "2026-11-01",
"validThrough": "2026-12-23"
},
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": "Saturday",
"opens": "00:00",
"closes": "00:00",
"validFrom": "2026-11-01",
"validThrough": "2026-12-23"
},
{
"@type":
"OpeningHoursSpecification",
"opens": "00:00",
"closes": "00:00",
"validFrom": "2026-12-24",
"validThrough": "2027-01-01"
},
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday"
],
"opens": "08:30",
"closes": "16:30",
"validFrom": "2027-01-02",
"validThrough": "2027-02-28"
},
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": "Saturday",
"opens": "00:00",
"closes": "00:00",
"validFrom": "2027-01-02",
"validThrough": "2027-02-28"
},
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday"
],
"opens": "07:30",
"closes": "17:30",
"validFrom": "2027-03-01",
"validThrough": "2027-10-31"
},
{
"@type":
"OpeningHoursSpecification",
"dayOfWeek": "Saturday",
"opens": "08:00",
"closes": "12:00",
"validFrom": "2027-03-01",
"validThrough": "2027-10-31"
}
]
}
```

### Dagen dicht en de kerstsluiting

Een dag dicht schrijf je volgens Google met `opens` en `closes` allebei op 00:00. Voor een sluiting over een datumbereik kun je het blok zonder `dayOfWeek` invullen. De combinatie van 00:00 tot 23:59 betekent dat je de hele dag open bent.

Voorbeeld: op zaterdag 19 december geldt het eerste winterdeel en staat er 00:00 bij openen én sluiten. Op zaterdag 26 december geldt het blok voor de kerstsluiting. Op zaterdag 2 januari staat de gewone wintersluiting weer in het rooster. Zo kun je met drie zaterdagen nagaan of je de juiste datumgrenzen hebt gezet.

### 5 regels voor datums en tijden

1. Schrijf datums in de volgorde jaar, maand, dag. Gebruik bijvoorbeeld `2027-03-01`.
2. Schrijf tijden in 24 uursnotatie. Gebruik bijvoorbeeld 17:30 voor half zes.
3. Laat periodes aansluiten. In het voorbeeld volgt 24 december direct op de laatste dag van het eerste winterdeel.
4. Controleer bij het overnemen van de planning de laatste dag van februari. Voorbeeld: als je winterperiode in februari 2028 eindigt en je hoogseizoen op 1 maart start, neem dan ook 29 februari op in je winterrooster.
5. Gebruik Engelse dagnamen zoals `Monday` en `Saturday`. Controleer de lijst met werkdagen naast de afzonderlijke zaterdagregel.

## Waar de code op je site komt

Kies met je webbouwer een vaste plek voor je bedrijfsgegevens, zoals de homepage of contactpagina. Vraag of je website al bedrijfsgegevens in code toevoegt. Als je een [professionele website voor hoveniers](/gratis-website) laat maken, bespreek dan wie het rooster invoert en wie de volgende seizoenswisseling bijwerkt.

### Kijk welke invoer de code voedt

Voorbeeld: de websitebouwer vindt 2 bedrijfsblokken. Het ene noemt 08:30 als openingstijd, het andere 07:30, en geen van beide heeft datums. Vraag welke invoer bij elk blok hoort en kies welke je voortaan beheert. Laat de webbouwer daarna controleren welke tijden de pagina werkelijk bevat. Gebruik de contactpagina om vast te stellen welke tekst een bezoeker bij elk seizoen ziet.

### Meer plaatsen, één adres

Voorbeeld: je onderhoudt tuinen in 6 plaatsen vanuit 1 vestiging. Neem het vestigingsadres op in het bedrijfsblok en zet de 6 plaatsen in een leesbare beschrijving van je werkgebied op de pagina. Zo blijven de locatie van je bedrijf en de plaatsen waar je werkt herkenbaar voor wie de gegevens beheert.

Voorbeeld: je webbouwer voert voor maandag tot en met vrijdag 08:30 in, terwijl de contactpagina voor maandag 09:00 vermeldt. Een tweede regel voor maandag maakt het verschil zichtbaar zodra je het rooster per dag naast de code legt. Splits in zo'n geval maandag af in je invoer. Kijk daarna ook naar dinsdag, zodat je kunt zien of de overige 4 werkdagen hun gewone begintijd hebben gehouden.

## Controleren in 4 stappen

1. **Schema Markup Validator.** Plak de code of het paginaadres in de validator. Kijk welke bedrijfsgegevens de tool uitleest en vergelijk de blokken met je rooster.
2. **Rich Results Test van Google.** Google adviseert je markup hiermee te testen. Herstel kritieke fouten en bekijk welke aanbevolen velden ontbreken.
3. **Vergelijk je uren.** Leg de code, contactpagina en het Google Bedrijfsprofiel naast elkaar en loop de begindag en einddag van elke periode langs.
4. **URL-inspectie in Search Console.** Inspecteer de gewijzigde pagina zodra die online staat. Google beschrijft URL-inspectie ook als manier om een nieuwe crawl aan te vragen.

Voorbeeld: je sluit op 24 december, maar de contactpagina zegt dat je tot 24 december bereikbaar bent. Schrijf ‘laatste werkdag 23 december’ op de pagina en controleer of de sluiting in de code op 24 december begint. Daarmee kan een collega de overgang nakijken zonder zelf te hoeven invullen wat ‘tot’ betekent.

## Je jaarritme: 2 vaste momenten

Koppel de controle aan je jaarplanning. Bewaar bij het rooster wie de contactpagina aanpast, wie de code bijwerkt en wie de definitieve uren nakijkt.

- **Begin februari:** leg de startdatum van het hoogseizoen en de zaterdaguren vast.
- **Begin oktober:** zet de winteruren en eventuele sluitingsdagen op papier.
- **Na elke wijziging:** vergelijk de ingevoerde datums met het rooster en doorloop de 4 controles.

Voorbeeld: je wilt het hoogseizoen met 2 weken verlengen. Verzet zowel de laatste dag van het hoogseizoen als de eerste dag van het winterrooster. Controleer daarna de eerste zaterdag die door de wijziging andere uren krijgt.

Voorbeeld: een zomerrooster heeft 2 regels, één voor werkdagen en één voor zaterdag, en alleen de eerste regel is bij de jaarlijkse controle bijgewerkt. Bij de eerste zaterdag in maart zou het zaterdagblok dan nog de oude datums bevatten. Loop bij elk seizoen daarom beide regels langs. Houd het overzicht van werkdagen en zaterdagen naast elkaar zodat je per regel de geldigheidsdatums kunt afvinken.

## Veelgestelde vragen

### Kan ik hiermee mijn positie in Google sturen?

Nee. Je kunt Google de bedrijfsuren doorgeven via openingHoursSpecification. Google belooft geen weergave van de uren van een afzonderlijke dienst of een hogere positie. Zet de snoeiuren daarom ook in de tekst op je site. Beoordeel je wijziging op de juistheid van die gegevens. Voor het bredere werk aan je zichtbaarheid is er de uitleg over [lokaal gevonden worden voor tuinklussen](/blog/lokale-seo-hovenier-tuinklussen).

### Ik werk vanuit huis en toon mijn adres liever niet. Wat dan?

Google noemt `address` als verplicht veld voor dit bedrijfsblok. Bespreek met je webbouwer wat je op je site wilt vermelden voordat je dat veld invult. Vul geen adres in van een plek waar je bedrijf geen vestiging heeft.

### Moet ik elk jaar nieuwe code maken?

Je kunt dezelfde opbouw gebruiken en de datums en tijden aanpassen. Voorbeeld: verschuift je kerstsluiting van 24 naar 23 december, pas dan ook de einddatum van het winterblok vóór de sluiting aan naar 22 december.

### Kan mijn websitebouwer dit voor me doen?

Geef je webbouwer de contactpagina en het rooster. Vraag bij de oplevering welk onderdeel van je website de code maakt en loop samen één gewone werkdag en één afwijkende dag na. Dan weet je waar je de volgende wijziging moet laten invoeren.

## Aan de slag met je uren

Pak je contactpagina en schrijf op wanneer je bereikbaar bent op werkdagen, op zaterdag en tijdens de eerstvolgende sluiting. Noteer bij een seizoensdienst ook wanneer je die aanneemt en op welke dagen je afspraken maakt. Markeer de begindatum en einddatum van elk rooster en geef dat overzicht aan degene die je code beheert. Begin de controle bij de eerste dag waarop je uren afwijken.

Wil je je vindbaarheid breder bekijken? Vraag de [gratis ai scan voor hoveniers](/gratis-scan) aan.
