/* ==========================================================================
   RABAPA — i18n.js
   Jednoduchý dvojjazyčný slovník (čeština / angličtina).
   Jak to funguje:
   1) V HTML dáš prvku atribut data-i18n="klic" (např. data-i18n="hero.lead").
   2) Sem do objektu TRANSLATIONS doplníš stejný klíč pro "cs" i "en".
   3) script.js si při přepnutí jazyka projde všechny prvky s data-i18n
      a dosadí správný text.
   Přidávání nové stránky = přidat novou sekci klíčů sem, žádné jiné změny
   v logice nejsou potřeba.
   ========================================================================== */

const TRANSLATIONS = {
  cs: {
    "nav.records": "Records",
    "nav.djs": "DJs",
    "nav.more": "More",

    "meta.home.title": "RaBaPa — hudba, eventy a vše mezi tím",
    "meta.home.description":
      "RaBaPa je domovská stránka hudební produkce RaBaPa Records, DJ eventů RaBaPa DJs a dalších témat, kterým se věnuji.",

    "hero.eyebrow": "Vítej na RaBaPa.com",
    "hero.lead":
      "Tady najdeš vše, co se točí kolem hudby, kterou dělám a hraju — a časem i další věci, které v životě řeším.",

    "tracklist.heading": "Vyber si sekci",
    "track.records.title": "RaBaPa Records",
    "track.records.desc": "Hudební produkce, vydání a tvorba pod značkou RaBaPa.",
    "track.djs.title": "RaBaPa DJs",
    "track.djs.desc": "Eventy, DJ sety a booking informace.",
    "track.more.title": "More",
    "track.more.desc": "Prostor pro další témata, která postupně přibudou.",

    "footer.rights": "Všechna práva vyhrazena.",
    "footer.contact": "Kontakt",
    "footer.instagram": "Instagram",

    /* --- Records --- */
    "records.kicker": "RaBaPa Records",
    "records.title": "Hudba, kterou tvoříme",
    "records.lead":
      "Hudební produkce a vydávání pod hlavičkou RaBaPa. Tady časem najdeš přehled releasů, ukázky tvorby a odkazy na streamovací platformy.",
    "records.releases.heading": "Poslední vydání",
    "records.placeholder":
      "Sem doplň své první releasy — název skladby, rok, odkaz na Spotify/SoundCloud apod. Tato karta je jen ukázka struktury.",
    "records.demo.heading": "Chceš poslat demo?",
    "records.demo.text": "Napiš na e-mail níže — rádi si poslechneme tvoji tvorbu.",
    "records.cta": "Napsat e-mail",

    /* --- DJs --- */
    "djs.kicker": "RaBaPa DJs",
    "djs.title": "Eventy a DJ sety",
    "djs.lead":
      "Přehled nadcházejících akcí a informace o bookingu. Sekce se bude průběžně plnit podle aktuálního kalendáře.",
    "djs.events.heading": "Nejbližší akce",
    "djs.placeholder":
      "Sem doplň nadcházející eventy — datum, místo, odkaz na vstupenky. Tato karta je jen ukázka struktury.",
    "djs.booking.heading": "Booking",
    "djs.booking.text": "Zájem o vystoupení na vaší akci? Ozvěte se.",
    "djs.cta": "Napsat e-mail",

    /* --- More / šablona --- */
    "more.kicker": "More",
    "more.title": "Další témata",
    "more.lead":
      "Tahle sekce je připravená jako šablona pro cokoliv dalšího, čemu se chceš na webu věnovat — ať už je to jiný koníček, projekt, nebo osobní psaní.",
    "more.placeholder":
      "Toto je prázdná šablona stránky (more.html). Zkopíruj ji, přejmenuj a uprav obsah, kdykoliv budeš chtít přidat nové téma.",
  },

  en: {
    "nav.records": "Records",
    "nav.djs": "DJs",
    "nav.more": "More",

    "meta.home.title": "RaBaPa — music, events and everything in between",
    "meta.home.description":
      "RaBaPa is the home for music production label RaBaPa Records, DJ events RaBaPa DJs, and other things I'm into.",

    "hero.eyebrow": "Welcome to RaBaPa.com",
    "hero.lead":
      "This is home to everything around the music I make and play — and over time, other things I care about too.",

    "tracklist.heading": "Pick a section",
    "track.records.title": "RaBaPa Records",
    "track.records.desc": "Music production, releases and work under the RaBaPa name.",
    "track.djs.title": "RaBaPa DJs",
    "track.djs.desc": "Events, DJ sets and booking info.",
    "track.more.title": "More",
    "track.more.desc": "Space for other topics, coming over time.",

    "footer.rights": "All rights reserved.",
    "footer.contact": "Contact",
    "footer.instagram": "Instagram",

    /* --- Records --- */
    "records.kicker": "RaBaPa Records",
    "records.title": "Music we make",
    "records.lead":
      "Music production and releases under the RaBaPa name. This is where a track list, demos and streaming links will live.",
    "records.releases.heading": "Latest releases",
    "records.placeholder":
      "Add your first releases here — track title, year, Spotify/SoundCloud link, etc. This card is just a structural example.",
    "records.demo.heading": "Got a demo?",
    "records.demo.text": "Send it to the email below — we'd love to hear it.",
    "records.cta": "Send an email",

    /* --- DJs --- */
    "djs.kicker": "RaBaPa DJs",
    "djs.title": "Events & DJ sets",
    "djs.lead":
      "Upcoming shows and booking info. This section will fill up as the calendar does.",
    "djs.events.heading": "Upcoming events",
    "djs.placeholder":
      "Add upcoming events here — date, venue, ticket link. This card is just a structural example.",
    "djs.booking.heading": "Booking",
    "djs.booking.text": "Interested in booking a set for your event? Get in touch.",
    "djs.cta": "Send an email",

    /* --- More / template --- */
    "more.kicker": "More",
    "more.title": "Other topics",
    "more.lead":
      "This section is set up as a template for anything else you want to cover on the site — another hobby, a project, or personal writing.",
    "more.placeholder":
      "This is an empty page template (more.html). Copy it, rename it, and edit the content whenever you want to add a new topic.",
  },
};
