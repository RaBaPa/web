# RaBaPa.com — návod

Tenhle soubor je tvoje mapa. Vysvětluje, co je co, jak si web prohlédnout
u sebe v počítači, jak ho zdarma nahrát na internet pod doménu rabapa.com,
a co udělat pro zabezpečení a SEO.

## 1. Co je v projektu

```
rabapa/
├── index.html          → domovská stránka (hub)
├── records.html         → RaBaPa Records
├── djs.html              → RaBaPa DJs
├── more.html             → šablona pro další témata (zkopíruj a uprav)
├── css/style.css         → veškerý vzhled webu
├── js/script.js          → přepínání jazyka, mobilní menu
├── js/i18n.js             → česko-anglický slovník textů
├── assets/favicon.svg    → ikonka webu
├── sitemap.xml            → mapa stránek pro Google
├── robots.txt              → pravidla pro vyhledávače
├── site.webmanifest        → info pro mobilní zařízení
└── _headers                 → bezpečnostní HTTP hlavičky
```

Žádný build nástroj, žádný framework, žádná databáze — jsou to čisté
soubory, které si otevře jakýkoliv prohlížeč. To je záměr: méně součástek
znamená méně věcí, které se dají pokazit nebo napadnout.

## 2. Jak si web prohlédnout u sebe (než ho nahraješ na internet)

Nejjednodušší: dvojklikem otevři `index.html` v prohlížeči. Odkazy mezi
stránkami budou fungovat, protože jsou napsané jako relativní cesty.

## 3. Jak přidat nové téma (podle tvého zadání "místo pro další témata")

1. Zkopíruj `more.html` a přejmenuj kopii, např. `fotografie.html`.
2. V hlavičce souboru uprav `<title>`, `meta description` a `canonical` odkaz.
3. Uprav text uvnitř `<main>`.
4. Přidej odkaz na novou stránku do menu (`<nav class="main-nav">`) ve
   všech ostatních HTML souborech, pokud ji chceš mít viditelnou v navigaci.
5. Přidej novou stránku do `sitemap.xml`, ať ji najde Google.

## 4. Nasazení zdarma — doporučený postup (Cloudflare Pages)

Cloudflare Pages je zdarma, dává automaticky HTTPS, CDN (rychlé načítání
po celém světě) a základní ochranu proti DDoS útokům — přesně to, co jsi
chtěl "maximální ochranu zdarma".

1. **Vytvoř si účet na GitHub.com** (zdarma) a nahraj tam tuhle složku
   jako nový repozitář (přes web rozhraní jde jednoduše přetáhnout soubory
   myší, není potřeba znát Git).
2. **Vytvoř si účet na Cloudflare.com** (zdarma).
3. V Cloudflare zvol *Workers & Pages → Create → Pages → Connect to Git*
   a vyber svůj GitHub repozitář. Build nastavení nech prázdné (žádný
   build krok není potřeba, je to čisté HTML).
4. Až se web nasadí, dostaneš dočasnou adresu typu `rabapa.pages.dev`.
5. Pokud ještě nemáš doménu `rabapa.com`, zaregistruj ji u registrátora
   (např. přímo v Cloudflare Registrar, nebo u jiného poskytovatele).
6. V Cloudflare Pages přidej doménu `rabapa.com` do projektu (*Custom
   domains*) — Cloudflare tě provede nastavením DNS záznamů. Jakmile
   doména přejde přes Cloudflare, automaticky získáš zdarma:
   - HTTPS certifikát (šifrované spojení)
   - Ochranu proti DDoS útokům
   - CDN (web se lidem načítá z nejbližšího serveru)
   - Soubor `_headers` z tohoto projektu se automaticky použije a nastaví
     bezpečnostní hlavičky (viz níže).

*Alternativa*: GitHub Pages nebo Netlify fungují podobně a jsou taky
zdarma, ale Cloudflare má ve výchozím stavu nejsilnější bezpečnostní
vrstvu zdarma.

## 5. Co dělá zabezpečení webu

- **Statický web bez backendu a databáze** = neexistuje přihlašovací
  formulář ani databáze, kterou by šlo napadnout (žádné SQL injection,
  žádný únik hesel).
- **`_headers`** nastavuje HTTP hlavičky, které říkají prohlížeči: odkud
  smí web načítat kód a styly (`Content-Security-Policy`), že se web
  nesmí zobrazit v cizím rámu (`X-Frame-Options` — ochrana proti
  clickjackingu), a vynucuje šifrované HTTPS spojení (`Strict-Transport-
  Security`).
- **Žádné externí JS knihovny** — čím méně cizího kódu web načítá, tím
  menší je plocha pro útok. Web používá jen vlastní `script.js` a fonty
  z Google Fonts.
- **Cloudflare** navíc přidává ochranu proti DDoS útokům a plošné
  filtrování škodlivého provozu zdarma.

Pokud v budoucnu přidáš formulář (kontaktní, přihlášení k odběru novinek
apod.), ozvi se mi znovu — formuláře už potřebují server nebo službu
třetí strany a mají jiná bezpečnostní pravidla.

## 6. Co dělá web pro SEO (viditelnost ve vyhledávačích)

Jedna důležitá poznámka předem: **nikdo nemůže zaručit "první příčky"
ve vyhledávání** — o to se u konkurenčních výrazů (jako "DJ" nebo
"hudební produkce") uchází tisíce stránek a Google bere v úvahu i stáří
domény, počet a kvalitu zpětných odkazů a pravidelnost obsahu, což nejde
vyřešit kódem. Co ale kód zvládne, je připravit **technicky bezchybný
základ**, aby web neměl žádnou překážku, která by ho ve vyhledávání
brzdila:

- Sémantické HTML, popisné `<title>` a `meta description` na každé
  stránce.
- `sitemap.xml` a `robots.txt`, aby Google věděl, co má procházet.
- Strukturovaná data (JSON-LD), která pomáhají Googlu pochopit, o co jde.
- Rychlé načítání (žádné zbytečné knihovny, optimalizovaný CSS).
- Plně responzivní design (mobilní verze rozhoduje o hodnocení ve
  vyhledávání stejně jako desktop).

### Co udělat po nasazení (mimo kód)
1. Zaregistruj web v **Google Search Console** (zdarma) a odešli tam
   `sitemap.xml` (najdeš na `https://rabapa.com/sitemap.xml`).
2. To samé udělej v **Bing Webmaster Tools**.
3. Postupně přidávej skutečný obsah — releasy, eventy, texty. Prázdné
   šablony (jako teď) Google nemá moc co indexovat.
4. Získávej zpětné odkazy — když o tobě napíše hudební blog, playlist
   kurátor nebo event pořadatel a odkáže na rabapa.com, pomáhá to
   hodnocení víc než cokoliv v samotném kódu.

## 7. Bilingvní obsah (CZ/EN)

Text se nepřekládá ručně v HTML — je v jednom slovníku `js/i18n.js`.
Přepínač CZ/EN v hlavičce webu podle toho dosadí správný text a zapamatuje
si volbu pro příští návštěvu. Když přidáš nový text na stránku, přidej mu
`data-i18n="nazev.klice"` a stejný klíč dopiš do `i18n.js` pro `cs` i `en`.
