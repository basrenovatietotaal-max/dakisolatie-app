# Renovatie Calculator App

_Started 2026-05-23 05:06 UTC_

---

## User

<system-info comment="Only acknowledge these if relevant">
Project title is now "Test website"
Project is currently empty (no files)
Current date is now May 23, 2026
</system-info>

<default aesthetic>
If no references, art direction or design systems were provided, use this default professional modern, minimal aesthetic as a base. Declare your choice out loud so you stick to it. Guidance:
- Choose a type pairing from web-safe set or Google Fonts. Helvetica is a good choice. Avoid hard-to-read or overly stylized fonts. Use 1-3 fonts only.
- Foreground and background: choose a color tone (warm, cool, neutral, something in-between). Use subtly-toned whites and blacks; avoid saturations above 0.02 for whites.
- Accents: choose 0-2 additional accent colors using oklch. All accents should share same chroma and lightness; vary hue.
- NEVER write out an SVG yourself that's more complicated than a square, circle, diamond, etc.
- For imagery, never hand-draw SVGs; use subtly-striped SVG placeholders instead with monospace explainers for what should be dropped there (e.g. “product shot”)

CRITICAL: ignore default aesthetic entirely if given other aesthetic instructions like reference images, design systems or guidance, or if there are files in the project already.
</default aesthetic>

<pasted_text name="Pasted text (152 lines)">
Ontwerp een volledige, meertalige (NL/EN) DIY-app voor het zelf plaatsen van binnenzijde dakisolatie. De app is gratis, gebouwd voor zowel mobiel als desktop, en is een initiatief van Renovatie Totaal B.V. (isolatiebedrijf uit Utrecht). De app heeft een bio-based, natuurlijk karakter in uitstraling. Toegankelijk voor iedereen, geen vakkennis vereist.

Identiteit & Stijl

Bio-based esthetiek: warme natuurtinten (gebroken wit, zandbeige, mosgroen, houtbruin) gecombineerd met de huisstijlkleuren oranje #F68619, blauw #0096C2 en bijna-zwart #292929.
Organische vormen, geen harde hoeken. Ronde knoppen, zachte schaduwen.
Typografie: leesbaar en warm, niet technisch of koud.
Mobiel-first. Grote knoppen, grote tekst, makkelijk te bedienen met vuile handen.
Sfeer: alsof een vakman naast je staat en rustig uitlegt wat je moet doen.


Structuur van de app
1. Startscherm

Logo Renovatie Totaal + tagline "Zelf isoleren, goed gedaan."
Taalknop NL / EN rechtsboven.
Keuzemenu daktype:

Hellend dak (binnenzijde)
Plat dak
Dakkapel
Knieschot


Elke optie heeft een herkenbaar icoon en korte omschrijving van één zin.


2. Materiaalkeuze
Na selectie van daktype verschijnt een overzicht van ondersteunde isolatiematerialen, onderverdeeld in twee categorieën:
Losse isolatieplaten (plaatsen tussen/onder spanten):

Houtvezelplaat
Isovlas
Gramitherm
PIF Biobased

Geïntegreerde systemen (isolatie + directe afwerkplaat in één):

PIF ISOFAST
Isovlas Reno TG

Voor elk materiaal: een kaartje met foto/illustratie, Rc-waarde per dikte, en een korte omschrijving van de eigenschappen (duurzaam, dampdoorlatend, etc.).
Gebruiker selecteert materiaal. App onthoudt keuze voor de rest van de sessie.

3. Afmetingen invoeren
Eenvoudig invoerscherm:

Breedte dakvlak (m)
Lengte dakvlak (m)
Aantal lagen gewenst (of: gewenste Rc-waarde invoeren, app berekent lagen)

App toont direct:

Benodigde m² materiaal (inclusief 10% snijverlies)
Aantal platen/pakken nodig
Totale Rc-waarde van de gekozen opbouw
Of de opbouw voldoet aan bouwbesluit 2021 (Rc minimaal 4,5 voor daken)
Subsidiemogelijkheden op basis van het gekozen materiaal en Rc-waarde (ISDE, gemeentelijke regelingen)


4. Gereedschapslijst & voorbereiding
Checklist die gebruiker kan afvinken:

Meetlint
Handmes / cirkelzaag
Stofmasker (P2)
Werkhandschoenen
Klemmen of spouwankers (afhankelijk van gekozen systeem)
Ladder / steiger
Dampremmende folie (indien van toepassing, app geeft aan of het nodig is)

Veiligheidswaarschuwing prominent aanwezig: vochtbeheersing, ventilatiespouw, werken op hoogte.

5. Stap-voor-stap plaatsing
Per stap een scherm met:

Staptitel + stepindicator (bijv. "Stap 3 van 8")
Videoplaceholder (rechthoekig kader met afspeelknop, tekst "Video volgt")
Illustratie of diagram van de handeling
Korte instructietekst in begrijpelijk Nederlands/Engels
"Veelgemaakte fout" blok (oranje rand, waarschuwingsicoon)
Afvinkknop "Stap voltooid" voordat je naar de volgende gaat

Stappen voor geïntegreerde systemen (PIF ISOFAST / Isovlas Reno TG) wijken af van losse platen. App toont automatisch de juiste stappen op basis van materiaalkeuze in stap 2.
Globale stappenreeks hellend dak, losse platen:

Dakoppervlak inspecteren en reinigen
Ventilatiespouw controleren of aanbrengen
Dampremmende folie aanbrengen (indien nodig)
Eerste isolatielaag inpassen tussen spanten
Tweede laag aanbrengen dwars op de eerste (indien meerlaags)
Controleren op naden en kieren
Afwerklaag aanbrengen (gipsplaat, OSB, etc.)
Eindcontrole

Globale stappenreeks hellend dak, geïntegreerd systeem:

Dakoppervlak inspecteren en reinigen
Ventilatiespouw controleren
Startprofiel bevestigen
Eerste paneel plaatsen en uitlijnen
Volgende panelen tong-en-groef aansluiten
Randafwerking en naden dichten
Eindcontrole


6. Materiaallijst (boodschappenlijst)
Automatisch gegenereerd op basis van daktype, materiaal en afmetingen:

Aantal platen/pakken per product
Benodigde folie (m²)
Bevestigingsmaterialen
Afwerkmateriaal

Exporteerbaar als PDF of deelbaar via WhatsApp.

7. Rc-waarde & subsidie-informatie
Apart scherm bereikbaar via menu:

Uitleg wat Rc-waarde is (één alinea, simpele taal)
Tabel: materiaal + dikte = Rc per laag
Subsidieoverzicht:

ISDE (landelijk)
Gemeentelijke regelingen (tekst: "Controleer uw gemeente")
Duurzame Monumenten-Lening (voor monumenten)


Disclaimer: "Subsidieregelingen wijzigen. Controleer altijd de actuele voorwaarden via de website van uw gemeente of RVO.nl."


8. Contact & hulp
Vaste knop onderaan elk scherm (of in hamburger menu):

"Lukt het niet? Wij helpen." met link naar Renovatie Totaal contactpagina
Telefoonnummer
Optie: "Laat ons het voor u doen" met korte uitleg over de professionele dienstverlening van Renovatie Totaal


Navigatie

Bottom navigation bar op mobiel: Start / Stappen / Berekening / Contact
Horizontale topnav op desktop
Voortgangsbalk bovenaan tijdens het plaatsingsproces
Gebruiker kan altijd terug zonder gegevens te verliezen


Wat de app niet doet

Geen diagnose van bestaande vocht- of constructieschade
Geen vervanging van professionele beoordeling bij monumenten of complexe constructies
Geen webshop of directe materiaalverkoop
</pasted_text>

<!-- The user explicitly selected the following skills for this project, as attachments to their message. These are not optional context — they define how you work. Use them. -->
<attached-skill name="Hi-fi design">
Create a high-fidelity, polished design. Follow the instructions about design in your system prompt, particularly the 'How to do design work' section. Use the design_canvas starter component, or make a full-bleed prototype and offer options via Tweaks.
</attached-skill>

<attached-skill name="Interactive prototype">
Create a fully interactive prototype with realistic state management and transitions. Use React useState/useEffect for dynamic behavior. Include hover states, click interactions, form validation, animated transitions, and multi-step navigation flows. It should feel like a real working app, not a static mockup.
</attached-skill>


<system-reminder>Auto-injected reminder (ignore if not relevant): do not recreate copyrighted or branded UI unless the user's email domain matches that company. Create original designs instead.</system-reminder>

## Assistant

_[tool: questions_v2]_

## User

Questions answered:
- scope: Decide for me
- device: Alleen desktop
- variations: Decide for me
- vibe: 3
- imagery: Mix: placeholders voor foto's, simpele SVG-iconen voor handelingen
- language: NL (standaard, met werkende NL/EN toggle)
- interactivity: Volledig klikbaar door de hele flow met state
- calculations: Voorgevulde voorbeeldcijfers
- tweaks: Kleurpalet (warmer/cooler), Typografie, Hoekradius (organischer/strakker)
- extra: renovatie-totaal.nl, Ik wil de materialen ook gaan verkopen aan de hand van deze app/website

## Assistant

_[tool: update_todos]_

_[tool: copy_files]_

_[tool: set_project_title]_

_[tool: copy_starter_component]_

_[tool: image_metadata]_

_[tool: write_file]_

_[tool: write_file]_

Now I'll build the design system and main HTML shell. Going with a **dark cozy** direction: deep warm-brown surfaces with cream content cards, brand orange/blue accents, soft organic radii, "warm vakman" tone of voice.

_[tool: write_file]_

_[tool: write_file]_

Now the screens. I'll split them across 3 files to keep each focused.

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: done]_

_[tool: grep]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: update_todos]_

_[tool: fork_verifier_agent]_

De DIY-app staat klaar. Volledig klikbare desktopflow van **Start → Materiaal → Afmetingen → Gereedschap → Stappen → Materiaallijst**, plus losse schermen voor Rc/subsidie en Contact, met NL/EN toggle in de topnav.

**Designsysteem (dark cozy bio-based):**
- Diepe warme bruin als basis (#1C1812) met crème content-kaarten (#F4EBD4), brand-oranje (#F68619), brand-blauw (#0096C2), mosgroen accent
- Newsreader (warm display serif) + Manrope (lichaam), organische pill-radii
- Striped placeholders + monospace labels voor te plaatsen foto's; SVG-iconen en step-diagrammen voor de handelingen

**Wat werkt al echt:**
- Materiaalkeuze stuurt of er een geïntegreerd (PIF ISOFAST / Isovlas Reno TG) of los plaatsensysteem-pad gevolgd wordt — andere stappenreeks, andere materiaallijst
- Afmetingen live: m² + 10% snijverlies, aantal platen/pakken, Rc-waarde, bouwbesluit-check, ISDE-indicatie
- Materiaallijst genereert ook automatisch folie/bevestiging/afwerking, met "Toevoegen aan winkelmand" CTA voor jullie verkoop-uitbreiding

**Tweaks** (toolbar rechtsboven): kleurpalet (warm/koel/neutraal), typografie (Newsreader/Instrument/Bricolage), hoekradius (organisch/medium/strak).

**Caveats / open punten:**
- Video's, foto's en materiaalafbeeldingen staan nu als placeholders — kun je later vullen
- Subsidiebedragen zijn voorgevulde voorbeelden (ISDE €4/m²/laag is wel realistisch); voor productie moet dit nog gevalideerd
- "Plat dak / dakkapel / knieschot" delen nu dezelfde stappenreeks als hellend dak — kan ik per daktype apart uitwerken zodra je de inhoud aanlevert
- Order-CTA is een UX-demo; echte webshop/checkout-flow staat nog niet

Wil je dat ik volgende ronde duik in: (a) een mobiele variant naast deze desktop, (b) variaties van de bio-based stijl op een design canvas, of (c) de overige daktypes met eigen stappen?

