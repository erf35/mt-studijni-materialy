# MT 12 — Optická vlákna a přenos dat

> **Zdroje:** 12. Optická vlákna.pdf  
> **Klíčová slova:** optická vlákna, úplný odraz, numerická apertura, útlum a disperze, přenosová okna, vlnový multiplex WDM, útlumová bilance, optické konektory

Modul pokrývá fyzikální základy vedení světla v optickém vlákně pomocí úplného odrazu, stavbu a výrobu křemenných vláken a rozdělení na mnohovidová a jednovidová vlákna včetně norem OM a ITU-T. Podrobně rozebírá klíčové přenosové parametry (měrný útlum, módovou, chromatickou a polarizační disperzi, šířku pásma), vnitřní i vnější zdroje ztrát a výpočet útlumové bilance optické trasy. Závěr vysvětluje tři klasická přenosová okna (850, 1310 a 1550 nm), vlnový multiplex CWDM/DWDM, optické zdroje a detektory a pravidla bezpečnosti práce s neviditelným laserovým zářením.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Světlo jako nosič informace a optický přenosový řetězec
  - 2. 2. Princip vedení světla, stavba a výroba vlákna
  - 3. 3. Typy optických vláken a normované kategorie
  - 4. 4. Parametry vlákna: útlum, disperze, šířka pásma a mechanika
  - 5. 5. Ztráty v optických vláknech, spoje, konektory a útlumová bilance
  - 6. 6. Přenosová okna a vlnový multiplex WDM
  - 7. 7. Optické komponenty (zdroje, detektory) a bezpečnost práce
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Světlo jako nosič informace a optický přenosový řetězec

- **Historické milníky**: A. G. Bell (1880, Fotofon), T. Maiman (1960, první laser), C. Kao a G. Hockham (1966, teoretický důkaz, že útlum skla způsobují nečistoty – Nobelova cena 2009; praktická hranice 20 dB/km), firma Corning (1970, první vlákno pod 20 dB/km) a první transatlantický kabel TAT-8 (1988). Dnešní vlákna dosahují 0,2 dB/km a nesou přes 99 % mezikontinentálních dat.

- **Optický přenosový řetězec**: Zdroj dat (elektrické bity 0/1) → Vysílač E/O (LED nebo laser + budič) → Optické vlákno (útlum a disperze) → Přijímač O/E (fotodioda + zesilovač + rozhodovací obvod) → Obnovený elektrický signál. Kvalitu určuje celý řetězec.

- **Spektrum a základní vztah**: Optické sítě pracují v neviditelné infračervené oblasti přibližně 800–1700 nm (typicky 850, 1310 a 1550 nm). Pro λ = 1550 nm vychází z vztahu λ = c/f frekvence f ≈ 194 THz (~2milionkrát více než FM rádio kolem 100 MHz). Vlnová délka λ se udává ve vakuu, ve skle je kratší (λ/n).

- **Srovnání optiky a mědi**: Optické vlákno nabízí obrovskou šířku pásma (desítky THz), nízký útlum (0,2 dB/km při 1550 nm), dosah desítky až stovky km bez zesílení, úplnou odolnost vůči EMI, galvanické oddělení a obtížný odposlech. Měď (např. Cat 6A: 10 Gb/s na 100 m) zůstává na krátké vzdálenosti a tam, kde je třeba napájení PoE.

- **Modulace a optické zpracování signálu**: OOK/NRZ (1 bit/symbol, do 25 Gb/s), PAM4 (4 úrovně jasu, 2 bity/symbol, 50–200 Gb/s) a koherentní QAM (amplituda, fáze i polarizace, ≥ 400 Gb/s, dálkové trasy až 1,6 Tb/s na λ). Dříve se na dlouhých trasách používaly regenerátory O/E/O, dnes optické uzly se zesilovačem EDFA (zesílí všechny kanály najednou bez převodu na elektřinu) a přepínačem ROADM (softwarově přidá/vyjme vlnovou délku).

- **Oblasti použití**: Páteřní sítě (G.652.D, DWDM pásmo C, EDFA po ~80 km), podmořské kabely (G.654 s velkým efektivním průřezem jádra, trasy přes 10 000 km), FTTH/PON (GPON/XGS-PON, dělení 1:32 až 1:128, do 20 km), datacentra (OM4/OM5 850 nm do 100 m, SMF 1310 nm do 2–10 km), průmysl (POF/PCF) a senzory s Braggovými mřížkami FBG (1550 nm).

**Srovnání metalického kabelu (mědi) a optického vlákna (str. 7)**

| Vlastnost | Metalický kabel (měď) | Optické vlákno |
| --- | --- | --- |
| Šířka pásma | stovky MHz | desítky THz (teoreticky) |
| Útlum | desítky dB na 100 m (při vysokých f) | 0,2 dB/km při 1550 nm |
| Dosah bez zesílení | desítky až stovky metrů | desítky až stovky km |
| Elektromagnetické rušení | citlivý, sám vyzařuje | necitlivý, nevyzařuje |
| Galvanické oddělení | ne | ano, sklo je izolant |
| Napájení zařízení (PoE) | možné (PoE) | nelze |
| Instalace | jednoduchá | náročnější (svářečka, čistota) |

> [!TIP] **EDFA a ROADM v moderních sítích**
> Čím déle zůstane signál ve formě světla, tím je síť rychlejší, levnější a úspornější. Zesilovač EDFA zesílí všechny vlnové délky v pásmu C současně bez konverze O/E/O a ROADM umožňuje softwarově vyjmout či přidat konkrétní λ.

### 1.2 2. Princip vedení světla, stavba a výroba vlákna

- **Index lomu n = c / v**: Udává, kolikrát pomaleji se světlo šíří látkou než ve vakuu (n ≥ 1). Vakuum má n = 1, vzduch 1,0003, voda 1,33, plášť z křemenného skla 1,444 (~208 000 km/s) a jádro 1,45–1,47 (~205 000 km/s). Signál ve vlákně urazí 1 km asi za 5 µs (Praha–New York ~6500 km znamená fyzikální zpoždění přes 30 ms). Index lomu se zvyšuje dopováním GeO₂ a snižuje fluorem.

- **Snellův zákon a Fresnelův odraz**: Na rozhraní prostředí platí n_1·sin(θ_1) = n_2·sin(θ_2), úhly se měří od kolmice. Při přechodu z hustšího jádra do řidšího pláště se paprsek láme od kolmice. Část světla se na rozhraní vždy odrazí (Fresnelův odraz, podstatný např. u konektorů).

- **Úplný (totální) odraz**: Dopadá-li paprsek z hustšího prostředí (n_1) do řidšího (n_2) pod úhlem větším než mezní úhel sin(θ_c) = n_2 / n_1, celé světlo se beze ztráty odrazí zpět do jádra. Strmější paprsky (úhel menší než θ_c) pronikají do pláště a unikají.

- **Numerická apertura (NA) a akceptanční úhel θ_a**: NA = sin(θ_a) = n_1·cos(θ_c) = √(n_1² − n_2²). Vymezuje akceptanční kužel, v němž světlo vstoupí do čela vlákna tak, aby se uvnitř dále vedlo úplným odrazem. Typické hodnoty: SM 9/125 má NA ≈ 0,13 (θ_a ≈ 7,5°), MM 50/125 má NA = 0,20 (θ_a ≈ 11,5°), MM 62,5/125 má NA = 0,275 (θ_a ≈ 16°). Větší NA usnadňuje navázání levnější LED, ale zvyšuje počet módů a snižuje přenosovou rychlost.

- **Stavba optického vlákna (9 : 125 : 250 : 900 µm)**: Jádro (core) má průměr 9 µm (SM) nebo 50 / 62,5 µm (MM) a vyšší index lomu. Plášť (cladding) má průměr 125 µm a o 0,3–1 % nižší index lomu – není to mechanický obal, ale optická součást vlákna! Mechanickou ochranu zajišťuje primární ochrana (akrylátový lak, 250 µm) a sekundární ochrana (plastová trubička 900 µm).

- **Výroba a konstrukce kabelu**: Z předlisku zvaného preforma (metody MCVD/OVD) se ve tažné věži (> 20 m) při ~2000 °C táhne vlákno rychlostí desítek m/s (laser kontroluje průměr 125 µm s přesností < 1 µm), ihned se nanese UV vytvrzený akrylát a provede zkouška tahem (proof test 0,7 GPa). V kabelu chrání vlákna volné trubičky (2–24 vláken v gelu, kde je vlákno o něco delší než kabel), centrální sklolaminátový nebo aramidový tahový prvek a vnější plášť (venkovní PE, vnitřní bezhalogenový LSOH); barevné kódování udávají normy IEC 60304 a TIA-598.

> [!WARNING] **Častý omyl: plášť vs. ochrana**
> Skleněný plášť (cladding, 125 µm) není ochranný obal vlákna, nýbrž jeho nezbytná optická součást umožňující úplný odraz. Fyzickou ochranu zajišťuje až akrylátový lak (250 µm) a sekundární vrstva (900 µm).

### 1.3 3. Typy optických vláken a normované kategorie

- **Módy (vidy)**: Povolené dráhy, po kterých se světlo v jádře šíří. Počet módů roste s průměrem jádra a numerickou aperturou a klesá s rostoucí vlnovou délkou. Každý mód urazí jinou dráhu a dorazí v jiném čase.

- **Mnohovidové vlákno se skokovým indexem**: Index lomu je v celém jádře konstantní a na rozhraní s pláštěm skokově klesne. Průměr jádra 50 µm až 1 mm (plastová POF), NA 0,2–0,5, šířka pásma jen 20–100 MHz·km, zdroj LED. Velká módová disperze (rozdíl drah desítky ns/km) omezuje dosah na desítky až stovky metrů; dnes se používají hlavně POF v autech a průmyslu.

- **Mnohovidové vlákno s gradientním indexem**: Index lomu je nejvyšší v ose jádra a k okraji plynule klesá. Paprsky letící delší dráhou při okraji se pohybují v prostředí s nižším n rychleji, čímž se doby průchodu téměř vyrovnají. Průměr 50 nebo 62,5 µm, NA 0,20–0,275, šířka pásma 500–4700 MHz·km (10 Gb/s až 550 m), zdroj VCSEL 850 nm.

- **Jednovidové vlákno (SM)**: Úzké jádro (8–10 µm) vede pouze jediný základní mód, čímž zcela odpadá módová disperze. Průměr módového pole MFD ≈ 9,2 µm (světlo částečně zasahuje i do pláště), NA ≈ 0,13, útlum 0,35 dB/km (1310 nm) a 0,2 dB/km (1550 nm), dosah desítky až tisíce km se zdroji laser DFB a FP.

- **Kategorie OM (ISO/IEC 11801) a OS / ITU-T**: OM1 (62,5 µm, oranžová, 200 MHz·km, 33 m @ 10 Gb/s), OM2 (50 µm, oranžová, 500 MHz·km, 82 m), OM3 (50 µm, tyrkysová, 2000 MHz·km, 300 m), OM4 (50 µm, tyrkysová/fialová, 4700 MHz·km, 400 m) a OM5 (50 µm, limetková, 4700 MHz·km širokopásmové, 400 m). Jednovidové kabely jsou žluté (OS1 vnitřní, OS2 venkovní). Dle ITU-T: G.652.D (nejrozšířenější standardní SM bez vodního píku u 1383 nm), G.655 (posunutá disperze pro dálkové DWDM) a G.657 (odolné proti ohybu, FTTH a budovy).

**Přehled kategorií mnohovidových vláken OM1–OM5 při 850 nm (str. 24)**

| Kategorie | Jádro | Efektivní modální šířka pásma (EMB) | Dosah 10 Gb/s Ethernet | Barva propojky |
| --- | --- | --- | --- | --- |
| OM1 | 62,5 µm | 200 MHz·km | 33 m | oranžová |
| OM2 | 50 µm | 500 MHz·km | 82 m | oranžová |
| OM3 | 50 µm | 2000 MHz·km | 300 m | tyrkysová |
| OM4 | 50 µm | 4700 MHz·km | 400 m | tyrkysová / fialová |
| OM5 | 50 µm | 4700 MHz·km (širokopásmové) | 400 m | limetková |

### 1.4 4. Parametry vlákna: útlum, disperze, šířka pásma a mechanika

- **Měrný útlum α**: Udává ztrátu výkonu na 1 km vlákna v dB/km: α = (10 / L)·log₁₀(P_vst / P_výst). Příklad: na 20 km klesne výkon z 1 mW na 0,4 mW → útlum 3,98 dB, α ≈ 0,2 dB/km. Zatímco v mW je pokles exponenciální, v dBm je lineární. Typické hodnoty: 850 nm (MM) 2,5–3,5 dB/km; 1300 nm (MM) 0,6–1,5 dB/km; 1310 nm (SM) 0,32–0,40 dB/km; 1550 nm (SM) 0,18–0,25 dB/km.

- **Disperze a mezisymbolová interference (ISI)**: Zatímco útlum omezuje vzdálenost (lze jej vyrovnat zesílením), disperze impulzy časově rozšiřuje, způsobuje překryv sousedních bitů (ISI) a omezuje přenosovou rychlost – zesílením ji odstranit nelze.

- **Tři druhy disperze**: (1) Módová disperze – jen u MM vláken (skokový index ~50 ns/km, gradientní 0,1–1 ns/km, tj. 100×–1000× méně; v SM nevzniká). (2) Chromatická disperze – různé vlnové délky spektra Δλ se šíří různou rychlostí: Δτ = D · Δλ · L; skládá se z materiálové a vlnovodové složky, které se u G.652 vyruší při 1310 nm (D = 0), při 1550 nm je D ≈ 17 ps/(nm·km). Potlačuje se úzkospektrým laserem DFB, kompenzací nebo koherentním přijímačem. (3) Polarizační vidová disperze (PMD) – vzniká nesymetrií jádra, udává se v ps/√km a projevuje se nad 10 Gb/s na dlouhých trasách.

- **Šířka pásma a součin B · L**: Šířka pásma B klesá nepřímo úměrně s délkou L: B = (B · L) / L. Pro OM3 (B·L = 2000 MHz·km) vychází na 300 m pásmo B ≈ 6,7 GHz, na 1 km jen 2 GHz. Orientačně je přenosová rychlost v Gb/s řádově srovnatelná s šířkou pásma v GHz.

- **Mechanické a provozní vlastnosti**: Minimální poloměr ohybu kabelu je 10–20× vnější průměr (holé vlákno G.652.D ~30 mm, ohybově odolné G.657 jen 5–10 mm). Provozní teplota −40 až +70 °C (limitují plasty), ochrana proti vlhkosti gelem nebo bobtnavými pásky, životnost kabelu ≥ 25 let, hmotnost kabelu s 96 vlákny je zlomkem měděného.

> [!IMPORTANT] **Zkoušková klasika: Útlum vs. Disperze**
> Útlum zmenšuje amplitudu impulzu a omezuje dosah (lze jej vyřešit optickým zesilovačem). Disperze impulz časově rozmazává (vzniká ISI), omezuje přenosovou rychlost a pouhým zesílením ji odstranit nelze.

### 1.5 5. Ztráty v optických vláknech, spoje, konektory a útlumová bilance

- **Vnitřní ztráty (určuje výrobce)**: (1) Vlastní absorpce křemenného skla v UV oblasti a v IR oblasti nad 1600 nm (vibrace vazeb Si–O) + absorpce na nečistotách: ionty kovů (Fe, Cu, Cr) a hlavně ionty OH⁻ (stopy vody způsobující vodní pík u 1383 nm, menší u 1240 a 950 nm; potlačeno u G.652.D). (2) Rayleighův rozptyl na drobných nehomogenitách hustoty skla: α_R ~ 1/λ⁴. Při 1550 nm je asi 11× menší než při 850 nm. Jde o dominantní neodstranitelnou ztrátu moderních vláken, jejíž zpětný rozptyl využívá přístroj OTDR. (3) Nedokonalosti vlnovodu.

- **Vnější ztráty – ohyby (určuje instalace)**: Makroohyb (zalomená propojka, utažená páska, malá smyčka) a mikroohyb (tlak, nerovnost podložky, mráz) porušují podmínku úplného odrazu a světlo uniká z jádra. Vlnová délka 1550 nm je na ohyby výrazně citlivější než 1310 nm (diagnostika!); ostrý ohyb odhalí i červený laser VFL.

- **Spoje vláken**: Příčinami ztrát jsou osové posunutí, úhlová odchylka, vzduchová mezera a spojování rozdílných vláken (přechod z většího jádra do menšího, např. 62,5 → 50 µm, znamená ztrátu > 1 dB). Fúzní svár má útlum 0,02–0,1 dB, mechanická spojka (drážka s imerzním gelem) 0,1–0,5 dB a konektorový spoj 0,2–0,5 dB.

- **Konektory a typy broušení**: LC (ferule 1,25 mm, datacentra, SFP), SC (2,5 mm, telekomunikace, FTTH), FC (2,5 mm, závit, měřicí přístroje), ST (2,5 mm, bajonet, starší sítě) a MPO/MTP (12–24 vláken, paralelní přenos). PC/UPC (modrý, kolmé čelo, zpětný odraz < −50 dB) vs. APC (zelený, čelo zkosené pod úhlem 8°, zpětný odraz < −60 dB pro FTTH a CATV). UPC a APC se nikdy nesmí spojovat navzájem. Nejslabším článkem trasy je znečištěný konektor (jediné zrnko prachu zakryje jádro SM vlákna).

- **Útlumová bilance trasy**: A = α·L + n_s·a_s + n_k·a_k + R, kde R je provozní rezerva (obvykle 3 dB). Podmínka funkce spoje zní: P_přij = P_vys − A ≥ P_citl. Na příliš krátkých trasách se vkládá atenuátor, aby silný signál nezahltil přijímač. Pigtail (krátké vlákno s konektorem na jednom konci) vnáší do bilance 1 konektor + 1 svár.

**Typy spojů a nejpoužívanějších optických konektorů (str. 36–37)**

| Prvek / Konektor | Parametr / Ferule | Útlum / Zpětný odraz | Typické použití |
| --- | --- | --- | --- |
| Fúzní svár | vyrovnání kamerami | 0,02–0,1 dB | trvalé spoje na trasách |
| Mechanická spojka | drážka + imerzní gel | 0,1–0,5 dB | rychlé opravy |
| LC | 1,25 mm | 0,2–0,5 dB | datacentra, SFP moduly, nejrozšířenější |
| SC | 2,5 mm | 0,2–0,5 dB | telekomunikace, FTTH |
| FC / ST | 2,5 mm (závit / bajonet) | 0,2–0,5 dB | měřicí přístroje (FC) / starší sítě (ST) |
| MPO / MTP | 12–24 vláken | — | datacentra, paralelní přenos |
| PC / UPC vs. APC | modrá (0°) vs. zelená (8°) | < −50 dB vs. < −60 dB | běžná data vs. FTTH/CATV (nikdy nespojovat!) |

### 1.6 6. Přenosová okna a vlnový multiplex WDM

- **Význam přenosových oken**: Oblasti vlnových délek s nízkým útlumem a dostupnými zdroji a detektory. Jejich číslování odráží historii vývoje (70., 80., 90. léta), nikoli kvalitu – nejnižší útlum má 3. okno.

- **1. okno (850 nm, 70. léta)**: Útlum ≈ 2,5 dB/km (vysoký Rayleighův rozptyl), mnohovidová vlákna, zdroj LED/VCSEL (GaAs) a křemíkový detektor Si, nejlevnější technika, dosah stovky metrů v budovách a datacentrech.

- **2. okno (1310 nm, 80. léta)**: Útlum ≈ 0,35 dB/km, jednovidová vlákna s nulovou chromatickou disperzí (D = 0 u G.652), laser FP nebo DFB a detektor InGaAs, dosah desítky km (metropolitní sítě, upstream FTTH).

- **3. okno (1550 nm, 90. léta)**: Absolutní minimum útlumu křemenného vlákna (≈ 0,2 dB/km, špičková vlákna až 0,15 dB/km), ale chromatická disperze ≈ 17 ps/(nm·km); laser DFB, detektor InGaAs, optické zesilovače EDFA, dosah stovky až tisíce km (páteřní a podmořské sítě, DWDM).

- **Vlnový multiplex WDM**: Optická obdoba frekvenčního multiplexu – více nezávislých kanálů různých vlnových délek se přenáší jediným vláknem současně (MUX na vstupu, DEMUX na výstupu). CWDM (hrubý multiplex): rozestup 20 nm, 18 kanálů (1271–1611 nm), levné nechlazené lasery, desítky km, nelze zesílit EDFA v celém rozsahu. DWDM (hustý multiplex): rozestup 0,8 nm (100 GHz) i méně, 40–96 kanálů (každý 100–800 Gb/s), stabilizované lasery, zesílení EDFA, kapacita desítky Tb/s na vlákno.

**Porovnání tří klasických přenosových oken (str. 40–41)**

| Okno | Vlnová délka | Typický útlum | Zdroj / Detektor | Klíčová vlastnost a použití |
| --- | --- | --- | --- | --- |
| 1. okno (70. léta) | 850 nm | ≈ 2,5 dB/km | VCSEL, LED / Si | nejlevnější technika, MM vlákna, budovy a datacentra (stovky m) |
| 2. okno (80. léta) | 1310 nm | ≈ 0,35 dB/km | FP, DFB / InGaAs | nulová chromatická disperze, metropolitní sítě a FTTH (desítky km) |
| 3. okno (90. léta) | 1550 nm | ≈ 0,2 dB/km | DFB / InGaAs | minimum útlumu, EDFA zesilovače, páteřní a podmořské sítě (stovky–tisíce km) |

### 1.7 7. Optické komponenty (zdroje, detektory) a bezpečnost práce

- **Zdroje světla (E/O převod)**: LED (široké spektrum 30–100 nm, POF a nízké rychlosti), VCSEL (úzké spektrum < 1 nm, 850 nm, MM vlákna v datacentrech), Fabry-Pérotův laser FP (spektrum několik nm, 1310 nm, kratší SM trasy) a laser DFB (velmi úzké spektrum, 1310/1550 nm, dálkové spoje a DWDM).

- **Detektory světla (O/E převod)**: PIN fotodioda (jednoduchá, levná, rychlá, citlivost −18 až −26 dBm) a lavinová fotodioda APD (vnitřní lavinové zesílení, citlivost −28 až −34 dBm, tedy o 5–10 dB lepší než PIN, ale dražší a vyžaduje vyšší napětí). Materiál: Si pro 850 nm, InGaAs pro 1310 a 1550 nm.

- **Ochrana zraku před neviditelným zářením**: Záření 850–1550 nm není vidět, takže oko nezareaguje mrknutím ani zúžením zornice; zdroje třídy 1M až 3B dle IEC 60825 a systémy s EDFA (stovky mW) poškodí sítnici. Nikdy se nedívat do vlákna ani přes mikroskop, dokud není ověřeno odpojení signálu; výkon kontrolovat měřičem (dBm) nebo detekční kartou.

- **Manipulace se sklem a čistota**: Úlomky křemenného vlákna (Ø 125 µm) snadno pronikají kůží a hrozí jejich spolknutí – používat sběrnou podložku a odpadní nádobu, na pracovišti nejíst a nepít, po práci umýt ruce. Ferule čistit IPA ubrousky nebo speciálním čističem a ihned vracet ochranné krytky; dodržovat poloměry ohybu (G.652.D ≈ 30 mm, G.657 5–10 mm).

> [!WARNING] **Bezpečnost práce s laserem a skleněným odpadem**
> Do konektoru ani optického vlákna se nikdy nedívejte přímo ani optickým mikroskopem bez předchozího ověření, že je linka bez signálu – infračervené záření (850–1550 nm) je neviditelné a systémy s EDFA dosahují výkonů stovek mW. Odstřižené úlomky 125µm vlákna ukládejte výhradně do uzavřené odpadní nádoby.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- **Úplný odraz**: Jádro má vyšší index lomu (n_1 ≈ 1,45–1,47) než plášť (n_2 ≈ 1,444); paprsky dopadající pod úhlem > θ_c se beze ztráty odrážejí zpět do jádra.
- **Stavba a typy**: Průměry 9 : 125 : 250 : 900 µm; plášť (125 µm) je optická součást, nikoli ochrana. MM (50/62,5 µm) do budov (OM1–OM5), SM (9 µm) na dlouhé trasy a FTTH.
- **Útlum vs. disperze**: Útlum (dB/km) snižuje výkon a omezuje vzdálenost (řeší EDFA); disperze rozšiřuje impulzy (ISI) a omezuje rychlost (zesílením ji nelze odstranit).
- **Ztráty a diagnostika**: Rayleighův rozptyl roste s 1/λ⁴ (při 850 nm je 11× větší než při 1550 nm, zpětný rozptyl měří OTDR). Ohyby jsou výraznější při 1550 nm než při 1310 nm.
- **Konektory a spoje**: Svár 0,02–0,1 dB, konektor 0,2–0,5 dB. Modrý UPC (kolmé čelo, < −50 dB) a zelený APC (8° zkosení, < −60 dB) nikdy nespojovat navzájem.
- **Tři přenosová okna**: 850 nm (2,5 dB/km, MM, levné), 1310 nm (0,35 dB/km, nulová chromatická disperze), 1550 nm (0,2 dB/km, minimum útlumu, EDFA + DWDM).
- **Útlumová bilance**: A = α·L + n_s·a_s + n_k·a_k + R; musí platit P_přij = P_vys − A ≥ P_citl (pigtail = 1 konektor + 1 svár).

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Rychlost šíření světla ve vlákně | **≈ 205 000 km/s (5 µs/km)** | n_jádra = 1,45–1,47; n_pláště = 1,444 |
| Geometrie SM vlákna | **9 / 125 / 250 / 900 µm** | jádro / plášť / primární lak / sekundární trubička; MFD ≈ 9,2 µm |
| Numerická apertura NA | **0,13 (SM) | 0,20 (50/125) | 0,275 (62,5/125)** | akceptanční poloviční úhel θ_a ≈ 7,5° | 11,5° | 16° |
| Měrný útlum v oknech (SM/MM) | **2,5 (850) | 0,35 (1310) | 0,2 dB/km (1550)** | špičková vlákna až 0,15 dB/km; vodní pík OH⁻ u 1383 nm |
| Typické ztráty spojů | **svár 0,02–0,1 dB | spojka 0,1–0,5 dB | konektor 0,2–0,5 dB** | nespojovat odlišná vlákna (ztráta > 1 dB) |
| Zpětný odraz konektorů | **UPC < −50 dB | APC < −60 dB** | UPC modrá (0°), APC zelená (8°) |
| Chromatická disperze G.652 | **0 (1310 nm) | ≈ 17 ps/(nm·km) (1550 nm)** | módová disperze: desítky ns/km (skokový), 0,1–1 ns/km (gradientní) |
| Citlivost detektorů | **PIN −18 až −26 dBm | APD −28 až −34 dBm** | APD je o 5–10 dB citlivější, ale dražší a vyžaduje vyšší napětí |

### Důležité vzorce

- **Vlnová délka a frekvence**: `λ = c / f` *(jednotky: λ [m], f [Hz])* — Vlnová délka se udává ve vakuu (ve skle je λ/n); pro 1550 nm je f ≈ 194 THz.
  - *Symboly:* `λ` = vlnová délka ve vakuu (m (nm)); `c` = rychlost světla ve vakuu (≈ 300 000 km/s) (m/s); `f` = frekvence elektromagnetického vlnění (Hz (THz))
- **Index lomu prostředí**: `n = c / v` *(jednotky: bezrozměrná (n ≥ 1))* — Udává, kolikrát pomaleji se světlo šíří v látce oproti vakuu.
  - *Symboly:* `n` = index lomu prostředí (1); `v` = rychlost světla v látce (m/s)
- **Snellův zákon a mezní úhel úplného odrazu**: `n_1 · sin(θ_1) = n_2 · sin(θ_2);   sin(θ_c) = n_2 / n_1` *(jednotky: θ [°])* — Úplný odraz nastává při přechodu z hustšího jádra (n_1) do řidšího pláště (n_2) pro θ_1 > θ_c.
  - *Symboly:* `n_1, n_2` = index lomu jádra a pláště (n_1 > n_2) (1); `θ_1, θ_2` = úhel dopadu a lomu měřený od kolmice (°); `θ_c` = mezní úhel úplného odrazu (°)
- **Numerická apertura a akceptanční úhel**: `NA = sin(θ_a) = n_1 · cos(θ_c) = √(n_1² − n_2²)` *(jednotky: NA [1], θ_a [°])* — Určuje poloviční vrcholový úhel akceptančního kužele pro navázání světla do vlákna.
  - *Symboly:* `NA` = numerická apertura vlákna (1); `θ_a` = poloviční akceptanční úhel (°)
- **Měrný útlum optického vlákna**: `α = (10 / L) · log₁₀(P_vst / P_výst)` *(jednotky: dB/km)* — Celkový útlum samotného vlákna je α · L.
  - *Symboly:* `α` = měrný útlum vlákna (dB/km); `L` = délka vlákna (km); `P_vst, P_výst` = vstupní a výstupní optický výkon (mW (W))
- **Chromatická disperze a šířka pásma**: `Δτ = D · Δλ · L;   B = (B · L) / L` *(jednotky: Δτ [ps], B [GHz])* — Překročí-li Δτ trvání bitu, vzniká mezisymbolová interference (ISI).
  - *Symboly:* `Δτ` = časové rozšíření impulzu (ps); `D` = koeficient chromatické disperze (ps/(nm·km)); `Δλ` = spektrální šířka zdroje (nm); `B · L` = součin šířky pásma a délky vlákna (MHz·km)
- **Útlumová bilance optické trasy**: `A = α·L + n_s·a_s + n_k·a_k + R;   P_přij = P_vys − A ≥ P_citl` *(jednotky: A [dB], P [dBm])* — Pigtail přispívá jedním konektorem a jedním svárem; rezerva R bývá 3 dB.
  - *Symboly:* `A` = celkový útlum trasy včetně rezervy (dB); `n_s, a_s` = počet svárů a útlum jednoho svaru (1, dB); `n_k, a_k` = počet konektorů a útlum jednoho konektoru (1, dB); `R` = provozní rezerva (stárnutí, opravy) (dB); `P_vys, P_přij, P_citl` = výkon vysílače, výkon na přijímači, citlivost přijímače (dBm)

### Mnemotechnické pomůcky

- **Průměry vláken 9 : 125 : 250 : 900**: „Devět vede, stopětadvacet odráží, dvěstěpadesát lakuje a devětset trubičkuje“ – pomáhá nezaměnit optický plášť (125 µm) za mechanickou ochranu.
- **Příměsi pro index lomu**: Germánium (**G**eO₂) index lomu **G**raduje nahoru (jádro), **F**luor jej snižuje (**F**all dolů, plášť).
- **Barvy konektorů a broušení**: **A**PC = **Z**elená (úhel 8° pro náročné analogové/FTTH sítě), **U**PC = **M**odrá (kolmé čelo). „Modrou se zelenou nikdy nekamarádí.“
- **Tři okna (850 – 1310 – 1550 nm)**: 1. okno = první pokus (levné), 2. okno = nula disperze (1310), 3. okno = třetí nejlepší a nejúspornější (0,2 dB/km + EDFA).

### Rychlé srovnání

**Rychlé srovnání typů optických vláken (str. 23)**

| Vlastnost | MM skokový index | MM gradientní index | Jednovidové (SM) |
| --- | --- | --- | --- |
| Jádro / plášť | 50 µm – 1 mm / ≥ 125 µm | 50 nebo 62,5 / 125 µm | 9 / 125 µm |
| Počet módů | stovky až tisíce | stovky | jeden |
| Šířka pásma | malá (MHz·km) | střední (GHz·km) | velmi velká |
| Typický dosah | do 100 m | do 500 m | desítky až tisíce km |
| Vlnové délky | 650, 850 nm | 850, (1300) nm | 1310, 1550 nm |
| Zdroj světla | LED | VCSEL | laser DFB, FP |
| Barva propojky | — | oranžová, tyrkysová, fialová | žlutá |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 12. Optická vlákna.pdf, s. 13)*

**Vysvětlete fyzikální princip vedení světla v optickém vlákně pomocí indexu lomu, Snellova zákona a úplného odrazu. Jaká je při tom role jádra a pláště?**

<details><summary>Nápověda</summary>

Zaměřte se na poměr indexů lomu n_1 > n_2, mezní úhel θ_c a dopování křemenného skla.

</details>

<details><summary>Vzorová odpověď</summary>

Jádro vlákna má o něco vyšší index lomu n_1 (křemenné sklo 1,45–1,47, zvyšuje se dopováním GeO₂) než okolní skleněný plášť n_2 (1,444, o 0,3–1 % nižší, případně snížený fluorem). Podle Snellova zákona se paprsek při přechodu z opticky hustšího jádra do řidšího pláště láme od kolmice. Překročí-li úhel dopadu na rozhraní mezní úhel θ_c daný vztahem sin(θ_c) = n_2 / n_1, nastává úplný (totální) odraz beze ztráty energie a světlo zůstává uzavřeno v jádře i při milionech odrazů. Plášť tedy není mechanický obal, ale nezbytná optická součást vlákna.

**Klíčové pojmy:** `úplný odraz`, `Snellův zákon`, `mezní úhel`, `index lomu`, `jádro a plášť`

</details>

### Otázka 2 `[Základ]` *(zdroj: 12. Optická vlákna.pdf, s. 16)*

**Co vyjadřuje numerická apertura (NA) optického vlákna, jak souvisí s akceptančním úhlem a jaké výhody a nevýhody přináší její vysoká hodnota?**

<details><summary>Nápověda</summary>

Uveďte vzorec NA = sin(θ_a) = √(n_1² − n_2²) a dopad na zdroj světla i počet módů.

</details>

<details><summary>Vzorová odpověď</summary>

Numerická apertura NA = sin(θ_a) = n_1·cos(θ_c) = √(n_1² − n_2²) udává poloviční vrcholový úhel θ_a akceptančního kužele, v němž musí světlo vstoupit do čela vlákna, aby se v něm udrželo úplným odrazem. Paprsky vstupující mimo tento kužel dopadají na rozhraní jádro–plášť příliš strmě a unikají do pláště. Větší NA (např. 0,275 u MM 62,5/125 oproti 0,13 u SM 9/125) usnadňuje navázání světla a umožňuje použít levnější zdroj (LED), ale zároveň zvyšuje počet módů a snižuje přenosovou rychlost v důsledku módové disperze.

**Klíčové pojmy:** `numerická apertura`, `akceptanční kužel`, `akceptanční úhel`, `navázání světla`, `módy`

</details>

### Otázka 3 `[Základ]` *(zdroj: 12. Optická vlákna.pdf, s. 23)*

**Popište rozdíly mezi mnohovidovým vláknem se skokovým indexem, mnohovidovým vláknem s gradientním indexem a jednovidovým vláknem.**

<details><summary>Nápověda</summary>

Porovnejte profil indexu lomu, průměr jádra, módy, disperzi, zdroje světla a typické nasazení.

</details>

<details><summary>Vzorová odpověď</summary>

Mnohovidové vlákno se skokovým indexem má konstantní index lomu v širokém jádře (50 µm až 1 mm u POF), vede stovky až tisíce módů s velkou módovou disperzí (desítky ns/km), používá LED a má dosah jen desítky až stovky metrů. Mnohovidové vlákno s gradientním indexem (50 nebo 62,5 µm, kategorie OM2–OM5) má plynule klesající index lomu od osy k okraji, takže okrajové paprsky se pohybují rychleji a doba průchodu se vyrovnává (disperze 0,1–1 ns/km, zdroj VCSEL 850 nm, dosah stovky metrů). Jednovidové vlákno (jádro 8–10 µm, MFD ≈ 9,2 µm) vede jediný mód, nemá módovou disperzi a s lasery DFB/FP dosahuje desítek až tisíců km.

**Klíčové pojmy:** `skokový index`, `gradientní index`, `jednovidové vlákno`, `módová disperze`, `MFD`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 12. Optická vlákna.pdf, s. 26)*

**Jaký je zásadní rozdíl mezi vlivem útlumu a vlivem disperze na přenos optického signálu? Jaké tři druhy disperze znáte a jak je lze omezit?**

<details><summary>Nápověda</summary>

Rozlište omezení dosahu vs. rychlosti, možnost zesílení, ISI a uveďte módovou, chromatickou a polarizační disperzi.

</details>

<details><summary>Vzorová odpověď</summary>

Útlum zmenšuje amplitudu světelných impulzů a omezuje vzdálenost, ale lze jej vyrovnat optickým zesilovačem. Naproti tomu disperze impulzy časově rozšiřuje, způsobuje mezisymbolovou interferenci (ISI), omezuje přenosovou rychlost a pouhým zesílením ji odstranit nelze. Módová disperze (různé dráhy módů) se vyskytuje jen u mnohovidových vláken a omezuje ji gradientní profil či přechod na jednovidové vlákno. Chromatická disperze (Δτ = D·Δλ·L) plyne z konečné spektrální šířky zdroje a potlačuje se úzkospektrým laserem DFB, prací u 1310 nm nebo kompenzací; polarizační PMD (ps/√km) vzniká nesymetrií jádra nad 10 Gb/s.

**Klíčové pojmy:** `útlum`, `disperze`, `mezisymbolová interference`, `chromatická disperze`, `PMD`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 12. Optická vlákna.pdf, s. 33)*

**Rozdělte ztráty v optické trase na vnitřní a vnější a vysvětlete fyzikální podstatu Rayleighova rozptylu a absorpce (včetně vodního píku).**

<details><summary>Nápověda</summary>

Zmiňte závislost Rayleighova rozptylu na vlnové délce, pásmo Si–O vazeb, ionty OH⁻ a OTDR.

</details>

<details><summary>Vzorová odpověď</summary>

Vnitřní ztráty jsou dány materiálem a výrobou vlákna (absorpce, Rayleighův rozptyl, nedokonalosti vlnovodu), zatímco vnější ztráty vznikají při instalaci a provozu (makroohyby, mikroohyby, sváry, spojky a konektory). Rayleighův rozptyl vzniká na drobných nehomogenitách hustoty skla, je dominantní neodstranitelnou ztrátou moderních vláken a řídí se zákonem α_R ~ 1/λ⁴ (při 1550 nm je ~11× slabší než při 850 nm; část zpětného rozptylu využívá OTDR). Absorpce mění světlo na teplo: vlastní absorpce křemenného skla omezuje pásmo v UV a v IR nad 1600 nm (vibrace Si–O), zatímco nečistoty OH⁻ tvoří výrazný vodní pík u 1383 nm (potlačený u vláken G.652.D).

**Klíčové pojmy:** `Rayleighův rozptyl`, `absorpce`, `vodní pík`, `OTDR`, `vnější a vnitřní ztráty`

</details>

### Otázka 6 `[Chyták]` *(zdroj: 12. Optická vlákna.pdf, s. 35)*

**Proč se při hledání ostrého ohybu na optické trase měří útlum na dvou vlnových délkách (1310 nm a 1550 nm) a jaký problém nastane při spojení odlišných vláken či konektorů UPC a APC?**

<details><summary>Nápověda</summary>

Porovnejte citlivost 1550 nm a 1310 nm na makroohyb, rozdílný průměr jader a geometrii čela konektorů.

</details>

<details><summary>Vzorová odpověď</summary>

Delší vlnová délka 1550 nm je méně těsně vázána v jádře a je na porušení podmínky úplného odrazu při ohybu mnohem citlivější než 1310 nm; výrazně vyšší útlum při 1550 nm oproti 1310 nm tak spolehlivě indikuje makroohyb či mikroohyb (případně lze použít viditelný červený laser VFL). Nesmíme spojovat vlákna s různým průměrem jádra či NA (např. 62,5 µm do 50 µm), protože světlo mimo menší jádro uniká a ztráta přesáhne 1 dB. Stejně tak se nikdy nesmí spojit konektor UPC (kolmé čelo, modrý) s konektorem APC (čelo zkosené pod 8°, zelený), protože vznikne vzduchová mezera, velký útlum, silný zpětný odraz a riziko poškození ferulí.

**Klíčové pojmy:** `makroohyb`, `1550 nm vs 1310 nm`, `VFL`, `UPC a APC`, `rozdílná vlákna`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 12. Optická vlákna.pdf, s. 38)*

**Popište postup výpočtu útlumové bilance optické trasy. Jakou roli v ní hraje provozní rezerva, pigtail a případný atenuátor?**

<details><summary>Nápověda</summary>

Uveďte rovnice pro celkový útlum A a přijímaný výkon P_přij, význam R = 3 dB a počet prvků u pigtailu.

</details>

<details><summary>Vzorová odpověď</summary>

Útlumová bilance sečte všechny ztráty podél trasy podle vztahu A = α·L + n_s·a_s + n_k·a_k + R, kde α·L je útlum vlákna, n_s·a_s ztráty na svárech, n_k·a_k ztráty na konektorech a R provozní rezerva (obvykle 3 dB na stárnutí a budoucí opravy). Spoj spolehlivě funguje, pokud přijímaný výkon P_přij = P_vys − A neklesne pod citlivost přijímače P_citl. Každý pigtail na konci trasy přispívá do bilance jedním konektorem i jedním svárem. Na velmi krátkých trasách může být přijímaný výkon příliš vysoký a zahltil by přijímač, proto se do cesty záměrně vkládá optický atenuátor.

**Klíčové pojmy:** `útlumová bilance`, `provozní rezerva`, `citlivost přijímače`, `pigtail`, `atenuátor`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 12. Optická vlákna.pdf, s. 41)*

**Zdůvodněte existenci tří klasických přenosových oken (850, 1310 a 1550 nm) a porovnejte technologie CWDM a DWDM.**

<details><summary>Nápověda</summary>

Propojte okna s útlumovou křivkou, disperzí, cenou komponent, rozestupem kanálů a zesilovačem EDFA.

</details>

<details><summary>Vzorová odpověď</summary>

Přenosová okna jsou oblasti s lokálně nízkým útlumem a dostupnými zdroji/detektory (číslování je historické): 1. okno (850 nm, ~2,5 dB/km) využívá levné VCSEL/LED a křemíkové detektory pro MM spoje v budovách; 2. okno (1310 nm, ~0,35 dB/km) vyniká nulovou chromatickou disperzí; 3. okno (1550 nm, ~0,2 dB/km) leží v absolutním minimu útlumu a umožňuje nasazení zesilovačů EDFA. Vlnový multiplex WDM násobí kapacitu vlákna paralelním přenosem více vlnových délek: CWDM má široký rozestup 20 nm (18 kanálů, levné nechlazené lasery, nelze v celém rozsahu zesílit EDFA), zatímco DWDM má hustý rozestup ≤ 0,8 nm (40–96 kanálů po 100–800 Gb/s, stabilizované lasery a plná podpora EDFA).

**Klíčové pojmy:** `přenosová okna`, `nulová disperze`, `minimum útlumu`, `CWDM`, `DWDM`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 12. Optická vlákna.pdf, s. 43)*

**Porovnejte optické vysílače (LED, VCSEL, FP, DFB) a přijímače (PIN, APD). Proč se u dálkových DWDM spojů nepoužívá LED ani FP laser?**

<details><summary>Nápověda</summary>

Zaměřte se na spektrální šířku Δλ v souvislosti s chromatickou disperzí při 1550 nm a na citlivost PIN vs. APD.

</details>

<details><summary>Vzorová odpověď</summary>

LED má velmi široké spektrum (30–100 nm) a FP laser několik nm, takže při 1550 nm (kde D ≈ 17 ps/(nm·km)) by podle Δτ = D·Δλ·L způsobily obrovskou chromatickou disperzi a navíc by se nevešly do hustého kanálového rastru DWDM (0,8 nm). Proto se pro dálkové a DWDM trasy používá úzkospektrý laser DFB (a pro 850nm MM spoje v datacentrech úzkospektrý VCSEL < 1 nm). Na straně přijímače převádí světlo na proud PIN fotodioda (citlivost −18 až −26 dBm, levná) nebo lavinová APD (−28 až −34 dBm, o 5–10 dB citlivější díky vnitřnímu zesílení, ale dražší a vyžaduje vyšší napětí), přičemž pro 850 nm je materiál Si a pro 1310/1550 nm InGaAs.

**Klíčové pojmy:** `laser DFB`, `VCSEL`, `spektrální šířka`, `PIN fotodioda`, `lavinová APD`

</details>

### Otázka 10 `[Chyták]` *(zdroj: 12. Optická vlákna.pdf, s. 44)*

**Jaké specifické zdravotní hrozby jsou spojeny s prací na optických vláknech a jakých šest základních bezpečnostních zásad je nutné dodržovat?**

<details><summary>Nápověda</summary>

Rozdělte hrozby na neviditelné IR záření (reakce oka, EDFA) a skleněné úlomky (125 µm).

</details>

<details><summary>Vzorová odpověď</summary>

Infračervené záření v oknech 850–1550 nm je neviditelné, takže lidské oko nespustí obranný reflex (nemrkne ani nezúží zornici) a laser třídy 1M až 3B (IEC 60825) či systém s EDFA (výkony stovek mW) může trvale poškodit sítnici. Druhým rizikem jsou tenké úlomky skla (125 µm), které pronikají kůží nebo mohou být spolknuty. Proto platí zásady: (1) nedívat se do vlákna, (2) kontrolovat výkon měřičem v dBm či detekční kartou (mikroskop jen při vypnutém signálu), (3) odpad ukládat do nádoby na sběrné podložce, (4) na pracovišti nejíst a nepít a umýt si ruce, (5) čistit ferule IPA ubrousky a vracet krytky, (6) dodržovat minimální poloměr ohybu.

**Klíčové pojmy:** `neviditelné záření`, `IEC 60825`, `detekční karta`, `úlomky skla`, `IPA čištění`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jaká je přibližná doba zpoždění (doba šíření) optického signálu na 1 km délky standardního křemenného vlákna? *(s. 11)*

- A) asi 5 µs
- B) asi 3,3 µs
- C) asi 50 ns
- D) asi 30 ms

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) asi 5 µs  
Index lomu jádra křemenného vlákna je 1,45–1,47, což odpovídá rychlosti světla ≈ 205 000 km/s. Jeden kilometr tak světlo urazí přibližně za 5 µs.

</details>

**2. [Základ]** Kdy nastává úplný (totální) odraz světla na rozhraní dvou prostředí s indexy lomu n_1 a n_2? *(s. 13)*

- A) Při přechodu z řidšího prostředí do hustšího (n_1 < n_2) pod úhlem menším než θ_c.
- B) Při přechodu z hustšího prostředí do řidšího (n_1 > n_2) pod úhlem větším než mezní úhel θ_c (sin θ_c = n_2/n_1).
- C) Při jakémkoli úhlu dopadu, pokud je rozdíl indexů lomu menší než 0,3 %.
- D) Pouze tehdy, když světlo dopadá přesně kolmo k rozhraní (θ_1 = 0°).

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Při přechodu z hustšího prostředí do řidšího (n_1 > n_2) pod úhlem větším než mezní úhel θ_c (sin θ_c = n_2/n_1).  
Úplný odraz vzniká pouze při přechodu z opticky hustšího jádra (n_1) do opticky řidšího pláště (n_2), pokud úhel dopadu od kolmice převýší mezní úhel θ_c daný vztahem sin(θ_c) = n_2 / n_1.

</details>

**3. [Základ]** Jaké jsou standardní vnější průměry skleněného pláště (cladding) a primární akrylátové ochrany u komunikačních optických vláken? *(s. 14)*

- A) 50 µm plášť a 125 µm primární ochrana
- B) 62,5 µm plášť a 250 µm primární ochrana
- C) 125 µm plášť a 250 µm primární ochrana
- D) 250 µm plášť a 900 µm primární ochrana

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 125 µm plášť a 250 µm primární ochrana  
Standardní posloupnost průměrů u jednovidového vlákna je 9 µm (jádro) : 125 µm (skleněný plášť) : 250 µm (primární akrylátový lak) : 900 µm (sekundární ochrana).

</details>

**4. [Zkouška]** Co vyjadřuje numerická apertura (NA) optického vlákna a jaký má vliv na parametry přenosu? *(s. 16)*

- A) Udává maximální poloměr ohybu vlákna před jeho mechanickým zlomením.
- B) Vyjadřuje poměr ztráty výkonu k délce trasy; vyšší NA vždy snižuje útlum.
- C) Udává počet vlnových délek v systému DWDM; vyšší NA znamená menší rozestup kanálů.
- D) Vymezuje poloviční úhel akceptančního kužele θ_a; větší NA usnadňuje navázání světla (levnější zdroj), ale zvyšuje počet módů a snižuje rychlost.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Vymezuje poloviční úhel akceptančního kužele θ_a; větší NA usnadňuje navázání světla (levnější zdroj), ale zvyšuje počet módů a snižuje rychlost.  
Platí NA = sin(θ_a) = √(n_1² − n_2²). Větší NA pojme širší kužel světla (hodí se pro levné LED), ale zároveň umožní šíření více módů, což zvyšuje módovou disperzi.

</details>

**5. [Základ]** Jakou přelomovou myšlenku ukázali Charles Kao a George Hockham v roce 1966 a jakou praktickou hranici útlumu stanovili? *(s. 4)*

- A) Že vysoký útlum skla způsobují nečistoty (nikoli sklo samotné) a hranicí pro praktické telekomunikační použití je 20 dB/km.
- B) Že pro přenos světla stačí pouze plastové jádro bez jakéhokoli pláště s útlumem 1000 dB/km.
- C) Že jednovidové vlákno musí pracovat výhradně v pásmu 850 nm s útlumem pod 0,01 dB/km.
- D) Že světlo lze ve skle zesilovat pouze elektrickými regenerátory každých 100 m.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Že vysoký útlum skla způsobují nečistoty (nikoli sklo samotné) a hranicí pro praktické telekomunikační použití je 20 dB/km.  
Charles Kao (Nobelova cena za fyziku 2009) v roce 1966 prokázal, že za vysoký útlum tehdejších skel (1000 dB/km) mohou nečistoty, a stanovil hranici použitelnosti 20 dB/km, které dosáhla firma Corning v roce 1970.

</details>

**6. [Zkouška]** Čím se vyznačuje optická modulace PAM4 oproti základní modulaci OOK / NRZ? *(s. 9)*

- A) Využívá pouze dvě úrovně jasu, ale zdvojnásobuje frekvenci nosného laseru.
- B) Využívá čtyři úrovně jasu (2 bity na symbol), čímž zdvojnásobuje přenosovou rychlost při stejné šířce pásma (typicky 50–200 Gb/s na kanál).
- C) Mění výhradně polarizaci světla bez změny intenzity a používá se jen u plastových vláken.
- D) Je to koherentní modulace se 16 stavy fáze určená jen pro podmořské kabely nad 10 000 km.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Využívá čtyři úrovně jasu (2 bity na symbol), čímž zdvojnásobuje přenosovou rychlost při stejné šířce pásma (typicky 50–200 Gb/s na kanál).  
OOK/NRZ přenáší 1 bit na symbol (svítí/nesvítí), zatímco PAM4 má čtyři úrovně výkonu (2 bity na symbol), což zdvojnásobuje datovou rychlost bez nároku na dvojnásobnou šířku pásma.

</details>

**7. [Zkouška]** Jakou funkci plní v moderním optickém uzlu prvky EDFA a ROADM? *(s. 10)*

- A) EDFA převádí světlo na elektrický signál a ROADM jej zpětně kóduje do NRZ.
- B) EDFA slouží k mechanickému svařování vláken a ROADM k měření zpětného rozptylu.
- C) EDFA opticky zesiluje všechny přítomné kanály najednou bez převodu na elektřinu; ROADM softwarově přidává nebo vyjímá konkrétní vlnové délky.
- D) EDFA filtruje vodní pík u 1383 nm a ROADM převádí jednovidový signál na mnohovidový.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) EDFA opticky zesiluje všechny přítomné kanály najednou bez převodu na elektřinu; ROADM softwarově přidává nebo vyjímá konkrétní vlnové délky.  
EDFA (Erbium-Doped Fiber Amplifier) zesiluje všechny kanály najednou čistě v optické doméně bez O/E/O konverze a ROADM (Reconfigurable Optical Add-Drop Multiplexer) umožňuje softwarově vyjmout či přidat vybrané vlnové délky.

</details>

**8. [Základ]** Proč má mnohovidové vlákno s gradientním indexem lomu mnohonásobně menší módovou disperzi než vlákno se skokovým indexem? *(s. 21)*

- A) Protože má průměr jádra pouze 9 µm a vede jen jediný základní mód.
- B) Protože pracuje výhradně na vlnové délce 1550 nm, kde disperze neexistuje.
- C) Protože zcela pohlcuje všechny šikmé paprsky v plášti a propouští jen osový paprsek.
- D) Protože index lomu od osy k okraji plynule klesá – paprsky na delší dráze u okraje se v prostředí s nižším n šíří rychleji, což vyrovnává dobu průchodu.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Protože index lomu od osy k okraji plynule klesá – paprsky na delší dráze u okraje se v prostředí s nižším n šíří rychleji, což vyrovnává dobu průchodu.  
V gradientním vlákně je n nejvyšší v ose a směrem k okraji plynule klesá. Paprsky se plynule ohýbají zpět k ose a na okrajích s nižším n letí rychleji (v = c/n), takže dorazí téměř současně s osovým paprskem.

</details>

**9. [Zkouška]** Která z následujících kombinací norem a kategorií vláken je uvedena správně? *(s. 24)*

- A) OM3 má jádro 50 µm, tyrkysovou barvu a B·L = 2000 MHz·km; G.657 je jednovidové vlákno odolné proti ohybu.
- B) OM1 má jádro 50 µm, žlutou barvu a dosah 400 m na 10 Gb/s; G.652.D má vysoký vodní pík.
- C) OM4 má jádro 9 µm, limetkovou barvu a nulovou chromatickou disperzi při 1550 nm.
- D) OS2 je mnohovidové vnitřní vlákno s oranžovou propojkou a jádrem 62,5 µm.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) OM3 má jádro 50 µm, tyrkysovou barvu a B·L = 2000 MHz·km; G.657 je jednovidové vlákno odolné proti ohybu.  
OM3 (50 µm, tyrkysová) nabízí efektivní modální šířku pásma 2000 MHz·km (dosah 300 m při 10 Gb/s) a G.657 označuje ohybově odolná jednovidová vlákna pro FTTH a budovy (poloměr ohybu 5–10 mm).

</details>

**10. [Zkouška]** Do optického vlákna délky L = 20 km vstupuje výkon P_vst = 1 mW a na výstupu je naměřen výkon P_výst = 0,4 mW. Jaký je přibližný měrný útlum α tohoto vlákna? *(s. 25)*

- A) 0,40 dB/km
- B) 0,20 dB/km
- C) 3,98 dB/km
- D) 0,02 dB/km

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 0,20 dB/km  
Celkový útlum je 10·log₁₀(1 / 0,4) ≈ 3,98 dB. Po vydělení délkou L = 20 km získáme měrný útlum α = 3,98 / 20 ≈ 0,20 dB/km.

</details>

**11. [Chyták]** Které tvrzení přesně vystihuje rozdíl mezi útlumem a disperzí v optickém vlákně? *(s. 26)*

- A) Disperze snižuje pouze výkon signálu a lze ji odstranit zařazením optického zesilovače EDFA.
- B) Útlum omezuje maximální přenosovou rychlost, zatímco disperze omezuje pouze maximální délku trasy.
- C) Útlum zmenšuje impulzy a omezuje vzdálenost (lze jej vyrovnat zesílením), kdežto disperze impulzy rozmazává, omezuje rychlost a zesílením ji odstranit nelze.
- D) V jednovidových vláknech při 1550 nm neexistuje ani útlum, ani žádný druh disperze.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Útlum zmenšuje impulzy a omezuje vzdálenost (lze jej vyrovnat zesílením), kdežto disperze impulzy rozmazává, omezuje rychlost a zesílením ji odstranit nelze.  
Zesilovač obnoví amplitudu zeslabeného signálu (řeší útlum), ale již časově rozmazané a překrývající se impulzy (disperze / ISI) zesílením nezúží.

</details>

**12. [Zkouška]** Standardní jednovidové vlákno má na vlnové délce 1550 nm koeficient chromatické disperze D = 17 ps/(nm·km). Jaké bude časové rozšíření impulzu Δτ na trase délky L = 80 km při použití zdroje se spektrální šířkou Δλ = 0,1 nm? *(s. 28)*

- A) 1,36 ps
- B) 13,6 ps
- C) 1360 ps
- D) 136 ps

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 136 ps  
Podle vztahu Δτ = D · Δλ · L = 17 · 0,1 · 80 = 136 ps. Pro přenos 10 Gb/s (kde jeden bit trvá 100 ps) je toto rozšíření již příliš velké.

</details>

**13. [Zkouška]** Mnohovidové vlákno OM3 má garantovaný součin šířky pásma a délky B·L = 2000 MHz·km. Jakou šířku pásma B nabídne toto vlákno na trase dlouhé 300 m? *(s. 29)*

- A) přibližně 6,7 GHz
- B) přibližně 0,6 GHz
- C) přibližně 2,0 GHz
- D) přibližně 60 GHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) přibližně 6,7 GHz  
Ze vztahu B = (B · L) / L = 2000 MHz·km / 0,3 km = 6667 MHz ≈ 6,7 GHz.

</details>

**14. [Zkouška]** Co způsobuje tzv. vodní pík v útlumové křivce křemenného vlákna kolem vlnové délky 1383 nm? *(s. 32)*

- A) Rayleighův rozptyl na krystalických zrnech oxidu germaničitého.
- B) Absorpce na stopových nečistotách hydroxylových iontů OH⁻ zachycených ve skle.
- C) Vlastní infračervená absorpce vyvolaná vibracemi vazeb Si–O.
- D) Mikroohyby kabelu způsobené zamrznutím gelu v sekundární trubičce.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Absorpce na stopových nečistotách hydroxylových iontů OH⁻ zachycených ve skle.  
Stopy vody ve formě iontů OH⁻ způsobují silný absorpční pík u 1383 nm (a menší u 1240 a 950 nm). Moderní vlákna G.652.D mají tento vodní pík potlačený.

</details>

**15. [Chyták]** Jak závisí Rayleighův rozptyl α_R na vlnové délce λ a kolikrát je přibližně silnější při 850 nm oproti 1550 nm? *(s. 33)*

- A) α_R ~ 1/λ; při 850 nm je přibližně 1,8× silnější.
- B) α_R ~ 1/λ²; při 850 nm je přibližně 3,3× silnější.
- C) α_R ~ 1/λ⁴; při 850 nm je přibližně 11× silnější.
- D) α_R ~ λ⁴; při 850 nm je přibližně 11× slabší.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) α_R ~ 1/λ⁴; při 850 nm je přibližně 11× silnější.  
Rayleighův rozptyl klesá se čtvrtou mocninou vlnové délky (α_R ~ 1/λ⁴). Poměr činí (1550 / 850)⁴ ≈ 11, což vysvětluje výrazně vyšší útlum prvního okna (850 nm).

</details>

**16. [Chyták]** Který jev spolehlivě odhalí porovnávací měření útlumu optické trasy na 1310 nm a 1550 nm, jestliže je útlum při 1550 nm výrazně vyšší než při 1310 nm? *(s. 35)*

- A) Zvýšený Rayleighův rozptyl v důsledku stárnutí preformy.
- B) Přítomnost vodního píku OH⁻ u vlákna G.652.D.
- C) Použití konektoru LC místo konektoru SC na straně přijímače.
- D) Ostrý ohyb vlákna (makroohyb nebo mikroohyb), protože 1550 nm je na ohyb citlivější než 1310 nm.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Ostrý ohyb vlákna (makroohyb nebo mikroohyb), protože 1550 nm je na ohyb citlivější než 1310 nm.  
U zdravého vlákna je útlum nižší na 1550 nm (0,2 dB/km) než na 1310 nm (0,35 dB/km). Obrácený poměr s výrazně vyšším útlumem při 1550 nm je typickým znakem ohybových ztrát.

</details>

**17. [Zkouška]** Jaký je hlavní rozdíl mezi optickými konektory s broušením UPC a APC? *(s. 37)*

- A) UPC (modrá) má kolmé čelo se zpětným odrazem < −50 dB; APC (zelená) má čelo zkosené pod 8° se zpětným odrazem < −60 dB a nikdy se nesmí spojovat navzájem.
- B) UPC (zelená) je pro vícevidová vlákna a APC (modrá) výhradně pro plastová vlákna POF.
- C) UPC má feruli 2,5 mm (SC) a APC označuje výhradně feruli 1,25 mm (LC).
- D) UPC a APC se liší jen barvou krytky a lze je bez jakékoli ztráty libovolně propojovat.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) UPC (modrá) má kolmé čelo se zpětným odrazem < −50 dB; APC (zelená) má čelo zkosené pod 8° se zpětným odrazem < −60 dB a nikdy se nesmí spojovat navzájem.  
Zkosení čela o 8° u zeleného konektoru APC odkloní odražené světlo do pláště, takže zpětný odraz klesne pod −60 dB (vhodné pro FTTH a kabelovou TV). Spojení UPC a APC způsobí velkou ztrátu a poškození čel.

</details>

**18. [Zkouška]** V čem se liší lavinová fotodioda (APD) od běžné PIN fotodiody při O/E převodu? *(s. 43)*

- A) APD pracuje pouze na 850 nm, zatímco PIN pouze na 1550 nm.
- B) APD má vnitřní zesílení, je o 5–10 dB citlivější (−28 až −34 dBm), ale vyžaduje vyšší napětí a je dražší.
- C) APD je o 5–10 dB méně citlivá než PIN, ale nevyžaduje žádné napájecí napětí.
- D) APD slouží jako vysílač v systémech DWDM, zatímco PIN jako přijímač v systémech CWDM.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) APD má vnitřní zesílení, je o 5–10 dB citlivější (−28 až −34 dBm), ale vyžaduje vyšší napětí a je dražší.  
PIN fotodioda je jednoduchá, levná a rychlá (citlivost −18 až −26 dBm). Lavinová APD využívá vnitřní lavinové zesílení, dosahuje citlivosti −28 až −34 dBm, ale potřebuje vyšší napětí a je dražší.

</details>

**19. [Základ]** Skleněný plášť (cladding) o průměru 125 µm slouží pouze jako mechanická ochrana jádra před vlhkostí a otěrem. *(s. 14)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Plášť je nezbytnou optickou součástí vlákna s o 0,3–1 % nižším indexem lomu, která vytváří rozhraní pro úplný odraz. Mechanickou ochranu zajišťuje až primární akrylátová vrstva (250 µm) a sekundární ochrana (900 µm).

</details>

**20. [Chyták]** U jednovidového vlákna světlo částečně proniká i do pláště, takže průměr módového pole (MFD ≈ 9,2 µm) je větší než fyzický průměr jádra. *(s. 22)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Jádro jednovidového vlákna má průměr kolem 8–10 µm (schematicky ~8 µm), ale rozložení intenzity základního módu zasahuje částečně i do pláště, proto je efektivní světelná stopa (MFD ≈ 9,2 µm) širší než samotné jádro.

</details>

**21. [Základ]** První přenosové okno (850 nm) nese označení „první“, protože vykazuje ze všech tří oken nejnižší měrný útlum. *(s. 40)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Číslování přenosových oken odpovídá historii vývoje (70., 80., 90. léta), nikoli kvalitě. Nejnižší útlum (≈ 0,2 dB/km) má třetí okno na 1550 nm, zatímco 1. okno (850 nm) má útlum ≈ 2,5 dB/km.

</details>

**22. [Zkouška]** Pokud je optická trasa na koncích zakončena navařenými pigtaily, započítá se do útlumové bilance každý pigtail jako jeden konektor a jeden svár. *(s. 39)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Pigtail je krátký kus vlákna s továrním konektorem na jednom konci a holým vláknem na druhém konci, které se přivaří ke kabelu trasy – do bilance tedy přidá 1 konektor + 1 svár.

</details>

**23. [Chyták]** Hrubý vlnový multiplex CWDM lze v celém jeho rozsahu (1271–1611 nm) zesilovat standardním optickým zesilovačem EDFA. *(s. 42)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. V celém rozsahu CWDM nelze optické zesilovače EDFA použít; EDFA zesiluje v pásmu C okolo 1550 nm, kde pracuje hustý multiplex DWDM.

</details>

**24. [Základ]** Záření v komunikačních pásmech 850–1550 nm je neviditelné, takže lidské oko nespustí mrkací reflex ani zúžení zornice a hrozí poškození sítnice. *(s. 44)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Právě proto, že oko infračervené záření nevnímá a nereaguje reflexivně, je přísně zakázáno dívat se do konce vlákna nebo do konektoru (i přes mikroskop) bez ověření vypnutého signálu.

</details>

**25. [Základ]** Dopováním křemenného skla oxidem germanatým (GeO₂) se index lomu zvyšuje, zatímco příměs ___ index lomu snižuje. *(s. 11)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** fluor  
GeO₂ zvyšuje index lomu (typicky pro jádro vlákna), zatímco dopování fluorem index lomu snižuje (využívá se při úpravě pláště).

</details>

**26. [Zkouška]** Rozšíří-li disperze světelný impulz natolik, že zasáhne do sousedního bitu a přijímač nerozliší 1 a 0, vzniká tzv. mezisymbolová interference se zkratkou ___. *(s. 26)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** ISI  
Mezisymbolová interference (angl. Inter-Symbol Interference) se standardně označuje zkratkou ISI a představuje hlavní limitaci přenosové rychlosti danou disperzí.

</details>

**27. [Zkouška]** Nejmenší typický útlum (0,02–0,1 dB) vykazuje trvalé spojení dvou vláken vyrovnaných kamerami zvané fúzní ___. *(s. 36)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** svár  
Fúzní svár má ztrátu pouhých 0,02–0,1 dB (oproti 0,1–0,5 dB u mechanické spojky a 0,2–0,5 dB u konektoru), protože svářečka přesně vyrovná jádra kamerami.

</details>

**28. [Zkouška]** Nejrozšířenější optický konektor s ferulí o průměru 1,25 mm, používaný v datacentrech a modulech SFP, má dvoupísmenné označení ___. *(s. 37)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** LC  
Konektor LC má zmenšenou feruli 1,25 mm (polovina oproti SC/FC/ST s 2,5 mm), což umožňuje vysokou hustotu portů na modulech SFP a v datacentrech.

</details>

**29. [Základ]** Optická trasa dlouhá 40 km má vlákno s měrným útlumem 0,22 dB/km (8,8 dB), 11 svárů po 0,05 dB (0,55 dB), 2 konektory po 0,5 dB (1,0 dB) a provozní rezervu 3,0 dB. Při výkonu vysílače 0 dBm bude výkon na přijímači ___ dBm (včetně znaménka). *(s. 39)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** -13,35  
Celkový útlum A = 8,8 + 0,55 + 1,0 + 3,0 = 13,35 dB. Výkon na přijímači je P_přij = 0 − 13,35 = −13,35 dBm (při citlivosti −24 dBm zbývá ještě 10,65 dB rezervy navíc).

</details>

**30. [Chyták]** Druhé přenosové okno okolo vlnové délky ___ nm má u standardního jednovidového vlákna G.652 nulovou chromatickou disperzi. *(s. 28)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1310  
U vlákna G.652 se materiálová a vlnovodová složka chromatické disperze vzájemně vyruší právě kolem vlnové délky 1310 nm (2. přenosové okno, útlum ≈ 0,35 dB/km).

</details>
