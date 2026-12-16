# MT 2 — Měření, terminologie, jednotky SI

> **Zdroje:** 02. Měření, terminologie, jednotky SI.pdf  
> **Klíčová slova:** metrologie, jednotky SI, měřicí řetězec, decibel, nejistota měření, kalibrace, charakteristiky přístrojů

Přednáška uvádí úlohu měření v technické praxi a automatickém řízení, popisuje strukturu měřicího řetězce a vysvětluje základy metrologie včetně řetězce návaznosti a mezinárodních i českých institucí. Podrobně rozebírá soustavu SI po redefinici v roce 2019, desetinné předpony, jednotky mimo SI a logaritmické vyjádření v decibelech. Závěr je věnován metrologické terminologii podle VIM 3 (chyba, korekce, nejistota, kalibrace vs. seřízení vs. ověření) a statickým i dynamickým charakteristikám měřicích přístrojů.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. Význam měření, automatické řízení a měřicí řetězec
  - 2. Metrologie, návaznost a institucionální struktura
  - 3. Soustava SI, redefinice v roce 2019 a desetinné předpony
  - 4. Jednotky mimo soustavu SI a převody veličin
  - 5. Logaritmická jednotka decibel (dB) a odvozené hladiny
  - 6. Metrologická terminologie (VIM 3), chyby a nejistoty měření
  - 7. Statické, dynamické a přesnostní charakteristiky přístrojů
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 Význam měření, automatické řízení a měřicí řetězec

- **Základ poznání a objektivnosti**: Měření je základem poznání, rozhodování a kontroly napříč obory (zdraví, domácnost, doprava, průmysl, energetika, věda); objektivnost získaných poznatků lze posoudit pouze měřením.

- **Úloha v uzavřeném regulačním obvodu**: Bez měření nelze vytvořit uzavřenou regulační smyčku — měřicí řetězec dodává regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, což umožňuje vyhodnotit regulační odchylku vůči žádané hodnotě w(t) a přizpůsobit zásah akčního členu.

- **Měřicí řetězec (5 stupňů)**: Soustava funkčně navazujících prvků transformujících měřenou veličinu x(t) na výsledek ŷ ± U: 1. snímač (přímý kontakt s jevem, např. Pt100, fotodioda), 2. měřicí převodník (definovaná převodní charakteristika y = f(x)), 3. úprava signálu (zesílení, filtrace), 4. zpracování (A/D převod, výpočet), 5. indikace (údaj/záznam).

- **Elektrický výstup převodníků**: Používá se pro snadný přenos, zesílení, filtraci, galvanické oddělení, standardizaci signálů (např. 4–20 mA) a digitalizaci; je však nutné hlídat rušení, zemní smyčky, buzení, nelinearitu, drift, saturaci a kalibraci.

- **Příklad teplotního řetězce (pec 850 °C)**: Teplota pece 850 °C → termočlánek 41,3 mV → zesilovač + filtr 2,50 V → A/D převodník 3103 digitů → mikrokontroler s korekcí studeného konce (CJC) → displej/PC 850,2 °C.

- **Ekonomický význam**: Náklady na měření a související činnosti (normalizace, akreditace, posuzování shody) činí ve vyspělých státech asi 6 % HDP, v průmyslové výrobě 10–15 % výrobních nákladů a v nanotechnologiích až 70 % nákladů.

> [!IMPORTANT] **Snímač vs. měřicí převodník vs. detektor**
> Snímač (senzor) je přímo ovlivněn nositelem měřené veličiny a poskytuje spojitý nebo číslicový signál o její velikosti (Pt100, tenzometr). Detektor pouze indikuje přítomnost jevu po překročení prahové hodnoty výstupem ano/ne či alarmem (lakmusový papírek, halogenový detektor úniku).

### 1.2 Metrologie, návaznost a institucionální struktura

- **Poslání metrologie**: Věda zahrnující všechny teoretické i praktické aspekty měření — jejím úkolem je definovat jednotky, realizovat je pomocí etalonů a zajistit metrologickou návaznost.

- **Tři pilíře metrologie**: Vědecká (vývoj a udržování etalonů; její špičkovou částí s nejvyšší přesností je fundamentální metrologie), průmyslová (spolehlivá měřidla ve výrobě, zkušebnictví a výzkumu) a legální (ochrana veřejného zájmu při úředních a obchodních transakcích).

- **Řetězec metrologické návaznosti**: Dokumentovaný řetězec kalibrací od definice jednotek SI → primární/státní etalony (národní metrologické instituty) → referenční etalony (kalibrační laboratoře) → pracovní etalony (průmysl, výzkum) → měřidla koncových uživatelů.

- **Šíření nejistoty v řetězci**: Směrem k nižším metrologickým úrovním nejistota vždy roste, protože každé porovnání přispívá ke kombinované nejistotě; cílem návaznosti je srovnatelnost výsledků v čase i mezi laboratořemi.

- **Systém v ČR**: Metrologie spadá pod Ministerstvo průmyslu a obchodu ČR (MPO) ve spolupráci s ÚNMZ, ČMI a ČIA.

**Metrologický a normalizační systém na úrovni světa, Evropy a ČR**

| Oblast | Svět | Evropa | Česká republika |
| --- | --- | --- | --- |
| Fundamentální metrologie | BIPM | EURAMET | ČMI (fundamentální + průmyslová) |
| Legální metrologie | OIML | EK / WELMEC | ÚNMZ, ČMI, ČOI + autorizované subjekty |
| Akreditace | ILAC / IAF | EA | ČIA + akreditované subjekty |
| Technická normalizace | ISO / IEC | CEN / CENELEC | ÚNMZ + národní normalizační soustava |

### 1.3 Soustava SI, redefinice v roce 2019 a desetinné předpony

- **Zlomové datum 20. 5. 2019**: Všech 7 základních jednotek SI (m, kg, s, A, K, mol, cd) je nově definováno fixováním přesných číselných hodnot sedmi základních fyzikálních a technických konstant bez vazby na hmotné prototypy.

- **Historie metru a kilogramu**: Metr přešel od zemského kvadrantu (1799 Metre des Archives) přes Pt-Ir prototyp (1889) a záření kryptonu (1960) k rychlosti světla (1983); kilogram byl do roku 2019 poslední jednotkou definovanou hmotným prototypem v Sèvres.

- **Současná praktická realizace**: Délka (m) se v praxi realizuje laserovou interferometrií (počet interferenčních proužků určuje posunutí v násobcích vlnové délky λ); hmotnost (kg) se realizuje Kibbleovými váhami, které porovnávají elektromagnetickou sílu s tíhou závaží (rovnost elektrického a mechanického výkonu).

- **Struktura SI**: Ze sedmi základních jednotek vznikají algebraickými kombinacemi odvozené jednotky (např. N = kg·m·s⁻², Pa, V); násobky a díly se tvoří desetinnými předponami.

- **Desetinné předpony a novinky z roku 2022**: Rozsah předpon pokrývá 10³⁰ až 10⁻³⁰; od roku 2022 přibyly quetta (Q, 10³⁰), ronna (R, 10²⁷), ronto (r, 10⁻²⁷) a quecto (q, 10⁻³⁰). Předpony se nesmí zdvojovat (píšeme 1 nm, nikoli mµm).

**Sedm základních jednotek SI a jejich definující konstanty (od 20. 5. 2019)**

| Veličina | Jednotka | Definující konstanta | Fixovaná hodnota |
| --- | --- | --- | --- |
| Čas | sekunda (s) | cesiová frekvence Δν_Cs | 9 192 631 770 Hz |
| Délka | metr (m) | rychlost světla ve vakuu c | 299 792 458 m·s⁻¹ |
| Hmotnost | kilogram (kg) | Planckova konstanta h | 6,626 070 15 × 10⁻³⁴ J·s |
| Elektrický proud | ampér (A) | elementární náboj e | 1,602 176 634 × 10⁻¹⁹ C |
| Termodyn. teplota | kelvin (K) | Boltzmannova konstanta k | 1,380 649 × 10⁻²³ J·K⁻¹ |
| Látkové množství | mol (mol) | Avogadrova konstanta N_A | 6,022 140 76 × 10²³ mol⁻¹ |
| Svítivost | kandela (cd) | světelná účinnost K_cd (540×10¹² Hz) | 683 lm·W⁻¹ |

> [!TIP] **Důležitá změna před a po roce 2019**
> Před rokem 2019 se ampér definoval silou 2×10⁻⁷ N/m mezi dvěma nekonečnými vodiči, kelvin zlomkem 1/273,16 trojného bodu vody, mol pomocí 0,012 kg uhlíku ¹²C a kilogram podle platinovo-iridiového prototypu v Sèvres.

### 1.4 Jednotky mimo soustavu SI a převody veličin

- **Tři kategorie jednotek mimo SI**: Jednotky mimo SI se dělí na přijaté pro používání se SI, neuznávané a historické.

- **Zvláštní povolené názvy dekadických násobků/dílů**: Litr (l = 10⁻³ m³), tuna (t = 1 000 kg) a bar (bar = 100 000 Pa).

- **Nedekadické přijaté jednotky**: Čas (min = 60 s, h = 3 600 s, d = 86 400 s) a rovinný úhel (stupeň ° = π/180 rad, minuta ′ = π/10 800 rad, vteřina ″ = π/648 000 rad); jednotky oběh (2π rad) a grad/gon (π/200 rad) nejsou mezinárodně uznávány.

- **Experimentálně stanovené a specializované jednotky**: Elektronvolt (eV ≈ 1,602 176 462 × 10⁻¹⁹ J), atomová hmotnostní jednotka (u ≈ 1,660 538 73 × 10⁻²⁷ kg), astronomická jednotka AU (≈ 1,496 × 10¹¹ m); ve specializovaných oblastech pak dioptrie (1 m⁻¹), karát (0,0002 kg), ar (100 m²), tex (10⁻⁶ kg·m⁻¹), mm Hg (133,322 Pa) a barn (10⁻²⁸ m²).

- **Neuznávané a historické jednotky**: Mezi neuznávané patří např. mikron (10⁻⁶ m), světelný rok (ly), akr (4 046,86 m²), metrický cent q (100 kg), kilopond kp (9,806 65 N), atmosféra atm (101 325 Pa), kalorie cal (4,1868 J) a rad (10⁻² J·kg⁻¹). Historické jednotky zahrnují např. tucet (12), veletucet (144), gros velký (1 728), loket pražský (0,5976 m) či míli českou (7 530 m).

- **Praktické převody v příkladech**: Hustota 1,46 g/cm³ = 1,46·10³ kg/m³; tlak 200 psi ≈ 1,4 MPa (1 psi ≈ 6894,757 Pa); úhel 36,28 rad odpovídá 5 celým otáčkám a pootočení o 279°.

**Přehled dělení jednotek mimo soustavu SI**

| Kategorie | Podskupina / charakteristika | Příklady a převody |
| --- | --- | --- |
| Přijaté se SI | Zvláštní dekadické názvy | l (10⁻³ m³), t (1 000 kg), bar (10⁵ Pa) |
| Přijaté se SI | Nedekadické a experimentální | min, h, d, °, ′, ″, eV, u, AU |
| Přijaté se SI | Specializované obory | dioptrie, karát, ar, tex, mm Hg (133,322 Pa), barn |
| Neuznávané | Technicky zastaralé či anglosaské | mikron, atm (101 325 Pa), kp, cal (4,1868 J), akr, q, rad |
| Historické | Dříve užívané míry a počty | loket pražský, píď, lán, libra česká, korec, tucet, gros |

### 1.5 Logaritmická jednotka decibel (dB) a odvozené hladiny

- **Princip belu a decibelu**: Rozdíl úrovní 1 B (bel) odpovídá desetinásobnému poměru výkonů (10 : 1). V praxi se používá desetkrát jemnější jednotka decibel (dB), odkud pochází násobitel 10 ve vzorci L_P = 10·log₁₀(P / P_ref).

- **Odvození násobitele 20 pro napětí a proud**: Protože výkon závisí na kvadrátu napětí či proudu (P = U²/R), platí při stejné impedanci L_U = 10·log₁₀((U/U_ref)²) = 20·log₁₀(U / U_ref). Totéž platí pro proud G_I = 20·log₁₀(I_2 / I_1).

- **Zisk vs. útlum**: Při P_2 > P_1 je zisk kladný (zesílení); při P_2 < P_1 je hodnota v dB záporná a vyjadřuje ztráty (negativní zisk, útlum vedení).

- **Výkonová hladina dBm**: Referenční úrovní je P_ref = 1 mW (0,001 W). Na standardní VF impedanci 50 Ω odpovídá 0 dBm napětí U_ref = √(0,001 · 50) = 0,224 V (na 75 Ω pak 0,274 V).

- **Další varianty decibelu**: dBi (zisk antény vůči izotropnímu zářiči) vs. dBd (vůči půlvlnnému dipólu, který má zisk 2,15 dBi, takže hodnota v dBd je o 2,15 dB menší); dBc (poměr vůči nosné u vysílačů a oscilátorů); dBFS (poměr vůči plnému rozsahu Full Scale u A/D a D/A převodníků).

- **Typické výpočty**: U = 23 mV odpovídá 87,2 dBµV, 27,2 dBmV a −32,8 dBV; na zátěži 50 Ω je to výkon 10,6 µW neboli −19,7 dBm. Zesilovač se vstupem 100 mV a výstupem 1,55 V na 600 Ω má zisk 23,8 dB a výstupní výkon 4 mW (+6 dBm).

**Přehled nejčastějších logaritmických jednotek odvozených od decibelu**

| Jednotka | Referenční veličina / úroveň | Koeficient | Typická oblast použití |
| --- | --- | --- | --- |
| dBm | P_ref = 1 mW (0,224 V při 50 Ω) | 10 (výkon) | VF generátory, spektrální analyzátory |
| dBV / dBmV / dBµV | U_ref = 1 V / 1 mV / 1 µV | 20 (napětí) | Napěťové úrovně v elektronice a EMC |
| dBi / dBd | Izotropní zářič / dipól (+2,15 dBi) | 10 (výkonový zisk) | Porovnání směrového zisku antén |
| dBc | Úroveň nosné (carrier) | 10 nebo 20 | Spektrální čistota vysílačů a oscilátorů |
| dBFS | Plný rozsah (Full Scale) | 20 | Číslicové zpracování, A/D a D/A převodníky |

> [!WARNING] **Pozor na předpoklad stejné impedance a srovnání dBi vs. dBd**
> Vzorec L_U = 20·log₁₀(U/U_ref) je ekvivalentní výkonovému poměru pouze při shodné impedanci! U antén nezapomeňte, že zisk v dBd je přibližně o 2,15 dB nižší než zisk téže antény udaný v dBi.

### 1.6 Metrologická terminologie (VIM 3), chyby a nejistoty měření

- **Autorita VIM 3**: Hlavním terminologickým základem je mezinárodní slovník VIM 3 (JCGM 200:2012; v ČR zaveden jako TNI 01 0115 z roku 2009, starší ČSN 01 0115 z let 1991 a 1996 jsou již historické).

- **Hodnoty v metrologii**: Pravá hodnota je ideový pojem v praxi nepoznatelný; konvenční hodnota je přisouzena dohodou (např. hodnota etalonu); referenční hodnota slouží jako základ porovnání s malou nejistotou; indikace je údaj displeje bez korekce; naměřená hodnota je výsledek získaný z indikace a měřicího modelu.

- **Úplný zápis výsledku**: Měřenou veličinu je nutné konkrétně specifikovat (např. odpor rezistoru mezi svorkami při definované teplotě, proudu a zapojení). Výsledek musí obsahovat hodnotu, jednotku a nejistotu s faktorem pokrytí, např. R = (100,24 ± 0,08) Ω, k = 2.

- **Chyba a korekce**: Chyba měření e = x_měř − x_ref je hodnota se znaménkem (nikoli nejistota). Systematická chyba zůstává konstantní nebo se mění předvídatelně (její odhad se nazývá vychýlení / bias) a lze ji kompenzovat korekcí C = −e. Náhodná chyba se mění nepředvídatelně a projevuje se rozptýlením. Korekce posune střed výsledku, ale neodstraní náhodné vlivy ani nejistotu korekce.

- **Nejistota měření (Typ A, Typ B, U)**: Nezáporný parametr vyjadřující rozptýlení hodnot, které lze veličině důvodně přiřadit. Složka Typu A se vyhodnocuje statisticky z opakovaných měření, Typu B jinými prostředky (kalibrační list, specifikace, rozlišení). Kombinací vznikne u_c a rozšířená nejistota U = k · u_c.

- **Pravdivost, preciznost a přesnost**: Pravdivost (trueness) vyjadřuje shodu průměru s referencí (souvisí se systematickou chybou); preciznost (precision) vyjadřuje shodu opakovaných měření mezi sebou (souvisí s náhodnou chybou); přesnost (accuracy) kombinuje obojí, jde o kvalitativní pojem bez samostatného čísla.

**Rozdíl mezi kalibrací, seřízením a ověřením (správné pořadí: kalibrace → seřízení → kalibrace)**

| Činnost | Podstata úkonu | Mění přístroj? | Výstup |
| --- | --- | --- | --- |
| Kalibrace (calibration) | Stanoví vztah mezi hodnotami etalonů (s nejistotou) a indikacemi měřidla | Ne | Kalibrační vztah, korekce, nejistota |
| Seřízení (adjustment) | Úkony na měřicím systému tak, aby poskytoval předepsané indikace | Ano | Upravené metrologické chování přístroje |
| Ověření (verification) | Poskytnutí objektivního důkazu, že položka splňuje specifikované požadavky | Ne | Verdikt splňuje / nesplňuje |

### 1.7 Statické, dynamické a přesnostní charakteristiky přístrojů

- **Indikační interval, rozsah a rozlišení**: Indikační interval udává meze zobrazení (např. −10 V až +10 V), rozsah je rozdíl horní a dolní meze (+10 − (−10) = 20 V). Rozlišení je nejmenší smysluplně rozlišitelná změna indikace (u digitálu závisí na rozsahu a počtu digitů).

- **Statická charakteristika a citlivost**: Popisuje ustálené chování při konstantním či pomalu se měnícím vstupu (nemusí být lineární, ale musí být známá). Citlivost S = dY/dX udává sklon charakteristiky (u lineární ΔY/ΔX = konst., např. termočlánek 41 µV/°C).

- **Nedokonalosti statické charakteristiky**: Nulový posun (offset), nelinearita (odchylka od referenční přímky), drift (průběžná změna v čase při stálém vstupu — drift nuly i drift citlivosti vlivem teploty, stárnutí, napájení, vlhkosti), hystereze (závislost výstupu na směru přibližování), saturace (ořezání při velkých vstupech, např. u OZ) a pásmo necitlivosti (vůle, tření).

- **Dynamická charakteristika**: Popsána přechodovou charakteristikou (odezvou na jednotkový skok vstupu). Systém 1. řádu dosáhne za časovou konstantu τ hodnoty 63,2 % konečné změny; dobu reakce vyjadřuje také doba odezvy a ve frekvenční oblasti šířka pásma.

- **Mezní chyba analogového přístroje**: Často dána třídou přesnosti TP jako procento z horní meze rozsahu: Δx_max = ±(TP/100)·x_max. Příklad: voltmetr 0–300 V, TP 1,5, odečet 120 V má ΔU_max = ±4,5 V, což je relativně 3,75 % z odečtu (měření v dolní části rozsahu zhoršuje relativní chybu).

- **Mezní chyba digitálního přístroje**: Specifikuje se kombinací procenta z údaje a počtu digitů posledního místa: Δx_max = ±(a % z údaje + b digitů). Příklad: multimetr rozsah 20,00 V, údaj 12,34 V, specifikace ±(0,5 % RDG + 2 digity), 1 digit = 0,01 V → ΔU_max = ±0,0817 V ≈ ±0,08 V (relativně 0,65 %). Člen „digity“ dominuje u malých údajů.

> [!WARNING] **Rozlišení ≠ přesnost a třída ≠ nejistota**
> Více desetinných míst na displeji digitálního přístroje automaticky neznamená menší chybu měření. Stejně tak třída přesnosti či specifikace výrobce udávají pouze mezní dovolenou chybu přístroje za daných podmínek (rozsah, teplota, frekvence, doba od kalibrace), nikoli úplnou nejistotu celého měření.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Měření uzavírá zpětnou vazbu regulační smyčky; měřicí řetězec má 5 kroků: snímač → převodník → úprava → zpracování → indikace.
- Od 20. 5. 2019 je všech 7 základních jednotek SI definováno fixací 7 fyzikálních konstant (Δν_Cs, c, h, e, k, N_A, K_cd); kilogram se realizuje Kibbleovými váhami.
- Od roku 2022 přibyly předpony quetta (Q, 10³⁰), ronna (R, 10²⁷), ronto (r, 10⁻²⁷) a quecto (q, 10⁻³⁰); předpony se nikdy nezdvojují.
- Decibel: pro výkony faktor 10·log₁₀, pro napětí/proudy při shodné impedanci faktor 20·log₁₀; 0 dBm = 1 mW (= 0,224 V na 50 Ω); zisk antény v dBd = dBi − 2,15.
- Chyba e = x_měř − x_ref má znaménko a systematickou složku kompenzujeme korekcí C = −e; nejistota U = k·u_c je nezáporná a korekce ji automaticky neodstraní.
- Správné metrologické pořadí je Kalibrace (zjistí stav) → Seřízení (změní chování přístroje) → následná Kalibrace; Ověření vydává verdikt splňuje/nesplňuje.
- U analogových přístrojů platí mezní chyba z horní meze rozsahu ±(TP/100)·x_max, u digitálních ±(a % RDG + b digitů); rozlišení není přesnost.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Náklady na měření (stát / výroba / nano) | **6 % HDP / 10–15 % / až 70 %** | Podíl měření a souvisejících činností na nákladech (str. 8) |
| Redefinice soustavy SI | **20. 5. 2019** | Všech 7 základních jednotek opřeno o fixované konstanty (str. 14) |
| Nové předpony SI (2022) | **Q (10³⁰), R (10²⁷), r (10⁻²⁷), q (10⁻³⁰)** | Quetta, ronna, ronto, quecto (str. 19) |
| Referenční úroveň 0 dBm na 50 Ω / 75 Ω | **1 mW → 0,224 V / 0,274 V** | U_ref = √(0,001 · R) (str. 30) |
| Zisk půlvlnného dipólu | **2,15 dBi** | Proto je údaj v dBd o 2,15 dB nižší než v dBi (str. 31) |
| Převod psi a mm Hg na Pa | **1 psi ≈ 6 894,76 Pa | 1 mm Hg = 133,322 Pa** | 1 atm = 101 325 Pa, 1 bar = 100 000 Pa (str. 21, 24, 25, 34) |
| Odezva systému 1. řádu za čas τ | **63,2 % konečné změny** | Přechodová charakteristika při jednotkovém skoku (str. 56) |
| Aktuální verze slovníku VIM 3 | **JCGM 200:2012** | České zavedení TNI 01 0115 z r. 2009 podle vydání 2008 (str. 40) |

### Důležité vzorce

- **Výkonový zisk / poměr hladin v dB**: `G_P = 10 · log₁₀(P_2 / P_1)` *(jednotky: dB)* — Pro P_2 > P_1 jde o zisk, pro P_2 < P_1 o útlum (ztráty). Při referenci P_ref = 1 mW dává hladinu v dBm.
  - *Symboly:* `G_P` = výkonový zisk (nebo hladina L_P) (dB); `P_2` = výstupní (měřený) výkon (W); `P_1` = vstupní (referenční) výkon (W)
- **Napěťový zisk / hladina v dB**: `G_U = 20 · log₁₀(U_2 / U_1)` *(jednotky: dB)* — Odvozeno z P = U²/R za předpokladu stejné vstupní a výstupní (referenční) impedance.
  - *Symboly:* `G_U` = napěťový zisk (nebo hladina L_U) (dB); `U_2` = výstupní (měřené) napětí (V); `U_1` = vstupní (referenční) napětí (V)
- **Výkonová hladina v dBm**: `L_dBm = 10 · log₁₀(P / 0,001)` *(jednotky: dBm)* — Pro 50 Ω platí také L_dBm = 20 · log₁₀(U / 0,224).
  - *Symboly:* `L_dBm` = výkonová hladina vztažená k 1 mW (dBm); `P` = výkon signálu (W); `U` = efektivní napětí na zátěži 50 Ω (V)
- **Chyba měření a korekce**: `e = x_měř − x_ref ,  C = −e` *(jednotky: jednotka měřené veličiny)* — Chyba má znaménko; korekce posune střed výsledku, ale nemění automaticky nejistotu.
  - *Symboly:* `e` = chyba měření (např. V, Ω); `x_měř` = naměřená hodnota (indikace) (např. V, Ω); `x_ref` = referenční hodnota (např. V, Ω); `C` = korekce systematické chyby (např. V, Ω)
- **Rozšířená nejistota měření**: `U = k · u_c` *(jednotky: jednotka měřené veličiny)* — Zapisuje se spolu s výsledkem a faktorem pokrytí, např. R = (100,24 ± 0,08) Ω, k = 2.
  - *Symboly:* `U` = rozšířená nejistota měření (jednotka veličiny); `k` = faktor pokrytí (typicky k = 2) (1 (bezrozměrný)); `u_c` = kombinovaná standardní nejistota (ze složek A a B) (jednotka veličiny)
- **Mezní chyba analogového přístroje**: `Δx_max = ± (TP / 100) · x_max` *(jednotky: jednotka měřené veličiny)* — Vztahuje se k horní mezi rozsahu x_max; při měření malých hodnot roste relativní chyba.
  - *Symboly:* `Δx_max` = mezní dovolená chyba přístroje (jednotka veličiny); `TP` = třída přesnosti analogového přístroje (%); `x_max` = horní mez použitého rozsahu (jednotka veličiny)
- **Mezní chyba digitálního přístroje**: `Δx_max = ± (a % z údaje + b digitů)` *(jednotky: jednotka měřené veličiny)* — Člen b digitů udává násobek jednotky posledního platného místa displeje.
  - *Symboly:* `Δx_max` = mezní dovolená chyba podle specifikace (jednotka veličiny); `a` = procentní složka z odečteného údaje (RDG) (%); `b` = počet jednotek posledního místa (digitů) (digit)

### Mnemotechnické pomůcky

- **10 pro výkon, 20 pro napětí/proud**: Výkon je úměrný kvadrátu napětí (U²), a exponent 2 jde před logaritmus: 10 · 2 = 20.
- **Nejistota × Chyba**: Chyba má Znaménko a je k Referenci (e = x_měř − x_ref); Nejistota je Nezáporná a vyjadřuje Pochybnost (rozptýlení kolem výsledku).
- **K–S–K (Kalibrace → Seřízení → Kalibrace)**: Nejprve změříš (kalibrace), pak utáhneš/upravíš (seřízení), a nakonec musíš znovu ověřit stav po zásahu (následná kalibrace).
- **Novinky SI 2022 „QR – rq“**: Velké Q (quetta 10³⁰), R (ronna 10²⁷) a malé r (ronto 10⁻²⁷), q (quecto 10⁻³⁰) rozšiřují řadu nad Y/y (10²⁴ / 10⁻²⁴).

### Rychlé srovnání

**Srovnání tří často zaměňovaných pojmů: chyba, nejistota a mezní chyba**

| Vlastnost | Chyba měření (e) | Nejistota měření (U) | Mezní chyba (Δx_max) |
| --- | --- | --- | --- |
| Co vyjadřuje | Rozdíl naměřené a referenční hodnoty | Rozptýlení hodnot přiřaditelných veličině | Největší chyba přípustná normou či výrobcem |
| Znaménko | Má znaménko (+ nebo −) | Vždy nezáporná (udává se ±U) | Symetrická mez ±Δx_max |
| Vztah k postupu | Vyžaduje známou referenční hodnotu | Zahrnuje celý postup měření (Typ A i B) | Specifikace samotného přístroje za podmínek |
| Korekce | Systematickou část lze korigovat (C = −e) | Korekce střed posune, nejistotu neodstraní | Slouží k určení meze přístroje před měřením |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 3)*

**Vysvětlete úlohu měření v uzavřeném regulačním obvodu a popište všech pět základních prvků měřicího řetězce.**

<details><summary>Nápověda</summary>

Zaměřte se na zpětnou vazbu k regulátoru a cestu signálu od snímače k indikaci.

</details>

<details><summary>Vzorová odpověď</summary>

Bez měření nelze vytvořit uzavřenou regulační smyčku, protože měření poskytuje regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, na jejímž základě se vyhodnotí regulační odchylka vůči žádané hodnotě w(t) a přizpůsobí zásah akčního členu. Měřicí řetězec tvoří pět funkčně navazujících prvků: 1. snímač (v přímém kontaktu s jevem, např. Pt100), 2. měřicí převodník (převádí vstupní veličinu podle definované charakteristiky y = f(x) na měronosnou veličinu), 3. úprava signálu (zesílení a filtrace), 4. zpracování (A/D převod a výpočet) a 5. indikace (zobrazení údaje či záznam výsledku).

**Klíčové pojmy:** `uzavřená regulační smyčka`, `zpětná vazba`, `snímač`, `měřicí převodník`, `úprava signálu`

</details>

### Otázka 2 `[Základ]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 10)*

**Jak se dělí metrologie podle oblasti použití, co je řetězec metrologické návaznosti a jak se v něm mění nejistota?**

<details><summary>Nápověda</summary>

Uveďte tři základní pilíře (včetně pojmu fundamentální metrologie) a hierarchii etalonů.

</details>

<details><summary>Vzorová odpověď</summary>

Metrologie se člení na vědeckou (organizace, vývoj a udržování etalonů; její špičkovou částí s nejvyšší přesností je fundamentální metrologie), průmyslovou (spolehlivost měřidel ve výrobě, zkušebnictví a výzkumu) a legální (ochrana veřejného zájmu v úředním a obchodním styku). Řetězec metrologické návaznosti je dokumentovaný sled kalibrací spojující výsledek měření od definice jednotek SI přes primární/státní etalony (NMI), referenční etalony kalibračních laboratoří a pracovní etalony až k měřidlům uživatelů. Směrem k nižším metrologickým úrovním nejistota vždy narůstá, protože každé porovnání přidává vlastní příspěvek k nejistotě.

**Klíčové pojmy:** `vědecká metrologie`, `legální metrologie`, `metrologická návaznost`, `primární etalon`, `nejistota`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 17)*

**Popište podstatu redefinice soustavy SI platné od 20. 5. 2019 a vysvětlete, jak se dnes v praxi realizuje metr a kilogram.**

<details><summary>Nápověda</summary>

Porovnejte starý přístup s hmotným prototypem v Sèvres s novým přístupem přes fyzikální konstanty a příslušné přístroje.

</details>

<details><summary>Vzorová odpověď</summary>

Od 20. 5. 2019 je všech sedm základních jednotek SI definováno fixováním přesných číselných hodnot sedmi základních konstant (Δν_Cs, c, h, e, k, N_A, K_cd), takže žádná jednotka již nezávisí na hmotném prototypu (kilogram byl do roku 2019 poslední jednotkou vázanou na Pt-Ir prototyp v Sèvres). Délka (metr) se dnes prakticky realizuje laserovou interferometrií, kde počet interferenčních proužků určuje posunutí v násobcích známé vlnové délky laseru. Hmotnost (kilogram) se realizuje pomocí Kibbleových vah, které porovnávají elektromagnetickou sílu s tíhou závaží prostřednictvím rovnosti elektrického a mechanického výkonu na základě Planckovy konstanty h.

**Klíčové pojmy:** `redefinice SI 2019`, `Planckova konstanta`, `Kibbleovy váhy`, `laserová interferometrie`, `prototyp kilogramu`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 28)*

**Odvoďte, proč se u napěťových poměrů v decibelech používá násobitel 20 místo 10, a uveďte, jaký předpoklad při tom musí platit.**

<details><summary>Nápověda</summary>

Vyjděte ze vztahu pro výkon na rezistoru P = U²/R a z pravidel pro logaritmus mocniny.

</details>

<details><summary>Vzorová odpověď</summary>

Základní definice decibelu vychází z výkonového poměru L_P = 10·log₁₀(P / P_ref), protože rozdíl 1 belu odpovídá desetinásobnému poměru výkonů. Dosadíme-li za výkon vztah P = U²/R a předpokládáme-li shodnou impedanci (R = R_ref), odpor se v poměru P/P_ref vykrátí a zůstane (U / U_ref)². Podle pravidla logaritmu mocniny se exponent 2 přesune před logaritmus a vynásobí konstantu 10, čímž dostaneme L_U = 20·log₁₀(U / U_ref). Bez rovnosti impedancí by tento zjednodušený vzorec neodpovídal skutečnému výkonovému poměru.

**Klíčové pojmy:** `decibel`, `výkonový poměr`, `shodná impedance`, `20·log₁₀`, `efektivní napětí`

</details>

### Otázka 5 `[Chyták]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 41)*

**Jaký je rozdíl mezi snímačem a detektorem a proč může být termín „fotodetektor“ v praxi matoucí?**

<details><summary>Nápověda</summary>

Porovnejte povahu jejich výstupu a všimněte si poznámky o oborovém názvosloví.

</details>

<details><summary>Vzorová odpověď</summary>

Snímač (senzor) je prvek přímo ovlivněný nositelem měřené veličiny a jeho výstupem je spojitý nebo číslicový signál nesoucí kvantitativní informaci o velikosti veličiny (např. Pt100, tenzometr, fotodioda). Detektor naopak pouze indikuje přítomnost jevu, tělesa nebo látky po překročení prahové hodnoty, přičemž typickým výstupem je stav ano/ne nebo alarm (např. lakmusový papírek, halogenový detektor úniku). V některých oborech se však slovo „detektor“ tradičně používá i pro snímač — typickým příkladem je fotodetektor, který může poskytovat plynulý signál úměrný světlu.

**Klíčové pojmy:** `snímač`, `detektor`, `prahová hodnota`, `oborové názvosloví`, `fotodetektor`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 47)*

**Vysvětlete rozdíl mezi chybou měření, korekcí a nejistotou měření a uveďte, co korekce změní a co nezmění.**

<details><summary>Nápověda</summary>

Uveďte definice e = x_měř − x_ref a C = −e a vysvětlete dopad na střed výsledku a rozptýlení.

</details>

<details><summary>Vzorová odpověď</summary>

Chyba měření e = x_měř − x_ref je rozdíl naměřené a referenční hodnoty se znaménkem, nikoli nejistota. Systematickou složku chyby lze kompenzovat korekcí C = −e, čímž se střed výsledku posune k referenční hodnotě. Korekce však neodstraní náhodné vlivy, nejistotu referenční hodnoty ani nejistotu samotné korekce. Nejistota měření (U = k·u_c) je nezáporný parametr charakterizující rozptýlení hodnot, které lze veličině důvodně přiřadit, takže výsledek musí i po korekci obsahovat hodnotu, jednotku a nejistotu s faktorem pokrytí.

**Klíčové pojmy:** `chyba měření`, `korekce`, `systematická chyba`, `náhodná chyba`, `nejistota měření`

</details>

### Otázka 7 `[Základ]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 48)*

**Definujte pojmy pravdivost (trueness), preciznost (precision) a přesnost (accuracy) podle metrologické terminologie.**

<details><summary>Nápověda</summary>

Spojte každý pojem s typem chyby a uveďte, který z nich není samostatná číselná veličina.

</details>

<details><summary>Vzorová odpověď</summary>

Pravdivost (trueness) vyjadřuje těsnost shody průměru velkého počtu opakovaných výsledků s referenční hodnotou; souvisí se systematickou chybou a vyjadřuje se odchylkou. Preciznost (precision) vyjadřuje těsnost shody mezi výsledky opakovaných měření za stanovených podmínek; souvisí s náhodnou chybou a vyjadřuje se mírami rozptýlení. Přesnost (accuracy) je těsnost shody naměřené hodnoty s pravou hodnotou, kombinuje pravdivost i preciznost a jde o kvalitativní pojem, nikoli o samostatnou číselnou veličinu.

**Klíčové pojmy:** `pravdivost`, `preciznost`, `přesnost`, `systematická chyba`, `rozptýlení`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 49)*

**Rozlište pojmy kalibrace, seřízení a ověření a uveďte jejich správné praktické pořadí.**

<details><summary>Nápověda</summary>

Uveďte, která z činností mění fyzické chování přístroje a jaké jsou výstupy jednotlivých úkonů.

</details>

<details><summary>Vzorová odpověď</summary>

Kalibrace stanoví vztah mezi hodnotami etalonů (s nejistotami) a indikacemi přístroje, aniž by do přístroje zasahovala — jejím výstupem je kalibrační vztah, korekce a nejistota. Seřízení (adjustment) je soubor úkonů, které mění chování měřicího systému tak, aby dával předepsané indikace. Ověření (verification) poskytuje objektivní důkaz splnění specifikovaných požadavků s binárním výstupem splňuje/nesplňuje. Správné pořadí v praxi je: kalibrace (zjištění stavu) → podle potřeby seřízení (změna přístroje) → následná kalibrace (stanovení nových metrologických vlastností).

**Klíčové pojmy:** `kalibrace`, `seřízení`, `ověření`, `kalibrační vztah`, `metrologické pořadí`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 50)*

**Proč platí, že více desetinných míst na displeji digitálního multimetru nemusí znamenat menší chybu měření, a jaký je rozdíl mezi rozlišením a citlivostí?**

<details><summary>Nápověda</summary>

Porovnejte definici rozlišení (str. 50), citlivosti (str. 52) a složení mezní chyby digitálu (str. 57).

</details>

<details><summary>Vzorová odpověď</summary>

Rozlišení je nejmenší změna indikace, kterou lze smysluplně rozlišit (u digitálu daná rozsahem a počtem digitů), zatímco citlivost S = dY/dX udává sklon převodní charakteristiky, tedy jak výrazně se změní výstup při změně vstupu. Vyšší počet desetinných míst zvyšuje pouze rozlišení, ale skutečnou chybu měření určuje specifikace přesnosti ±(a % z údaje + b digitů), drift, šum i podmínky měření. Proto se rozlišení nerovná přesnosti a displej s mnoha číslicemi může stále ukazovat hodnotu s velkou systematickou nebo mezní chybou.

**Klíčové pojmy:** `rozlišení`, `citlivost`, `přesnost`, `mezní chyba`, `počet digitů`

</details>

### Otázka 10 `[Chyták]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 58)*

**Porovnejte výpočet mezní chyby u analogového voltmetru a digitálního multimetru a vysvětlete, proč není vhodné měřit analogovým přístrojem v dolní části rozsahu.**

<details><summary>Nápověda</summary>

Použijte vzorce Δx_max = ±(TP/100)·x_max a Δx_max = ±(a % RDG + b digitů) ze stran 57–58.

</details>

<details><summary>Vzorová odpověď</summary>

U analogového voltmetru se mezní chyba Δx_max = ±(TP/100)·x_max počítá z horní meze rozsahu x_max, takže absolutní chyba je v celém rozsahu konstantní (např. při rozsahu 300 V a TP 1,5 je vždy ±4,5 V). Měříme-li malou hodnotu v dolní části rozsahu (např. 120 V nebo ještě méně), zůstává ±4,5 V stejné a relativní chyba vůči odečtu prudce roste (zde 3,75 %). U digitálního multimetru se mezní chyba skládá z procenta z údaje (RDG) a pevného počtu digitů Δx_max = ±(a % RDG + b digitů), přičemž člen b digitů je významný zejména u malých údajů; ani v jednom případě však nejde o úplnou rozšířenou nejistotu měření.

**Klíčové pojmy:** `třída přesnosti`, `horní mez rozsahu`, `relativní chyba`, `digitální multimetr`, `mezní chyba`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jakou funkci plní měření v uzavřeném regulačním obvodu? *(s. 3)*

- A) Poskytuje zpětnou vazbu o skutečném stavu regulované veličiny pro vyhodnocení odchylky
- B) Nahrazuje akční člen při přímém zásahu do technologického procesu
- C) Generuje žádanou hodnotu w(t) bez nutnosti porovnání
- D) Odstraňuje potřebu regulátoru v automatickém řízení

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Poskytuje zpětnou vazbu o skutečném stavu regulované veličiny pro vyhodnocení odchylky  
Měření dodává regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, čímž umožňuje určit regulační odchylku a řídit zásah akčního členu.

</details>

**2. [Základ]** Který prvek stojí na úplném začátku (1. stupeň) měřicího řetězce a je v přímém kontaktu s měřeným jevem? *(s. 5)*

- A) A/D převodník
- B) Snímač (senzor)
- C) Indikace
- D) Úprava signálu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Snímač (senzor)  
Pořadí prvků měřicího řetězce je: 1. snímač → 2. měřicí převodník → 3. úprava signálu → 4. zpracování → 5. indikace.

</details>

**3. [Zkouška]** Jaký podíl výrobních nákladů představuje měření v oblasti nanotechnologií podle údajů uvedených v přednášce? *(s. 8)*

- A) Kolem 6 %
- B) 10 až 15 %
- C) Až 70 %
- D) Přesně 25 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Až 70 %  
Zatímco ve vyspělých státech činí náklady na měření ~6 % HDP a v moderní průmyslové výrobě 10–15 % výrobních nákladů, v nanotechnologiích dosahují až 70 %.

</details>

**4. [Základ]** Která oblast metrologie se zabývá správnými výsledky měření při úředních a obchodních transakcích za účelem ochrany veřejného zájmu? *(s. 9)*

- A) Průmyslová metrologie
- B) Vědecká metrologie
- C) Fundamentální metrologie
- D) Legální metrologie

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Legální metrologie  
Legální metrologie chrání veřejný zájem a zajišťuje správné výsledky měření při úředních a obchodních transakcích.

</details>

**5. [Zkouška]** Jak se v řetězci metrologické návaznosti mění nejistota měření směrem od definice SI ke koncovému měřidlu uživatele? *(s. 10)*

- A) Nejistota se směrem k nižším úrovním zvětšuje
- B) Nejistota zůstává ve všech článcích řetězce konstantní
- C) Nejistota směrem k uživateli klesá díky opakované kalibraci
- D) Nejistotu mají pouze pracovní etalony, nikoli primární

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Nejistota se směrem k nižším úrovním zvětšuje  
Každé porovnání (kalibrace) propojuje výsledek s vyšší referencí a zároveň přispívá k nejistotě, takže nejistota se směrem dolů zvětšuje.

</details>

**6. [Zkouška]** Která česká instituce odpovídá za akreditaci a zastupuje ČR v evropské organizaci EA a světových ILAC / IAF? *(s. 12)*

- A) ÚNMZ
- B) ČIA
- C) ČMI
- D) ČOI

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) ČIA  
Český institut pro akreditaci (ČIA) zajišťuje oblast akreditace a spolupracuje na evropské úrovni s EA a na světové s ILAC / IAF.

</details>

**7. [Zkouška]** Fixováním číselné hodnoty které konstanty je od 20. 5. 2019 definován kilogram? *(s. 14)*

- A) Boltzmannovy konstanty k
- B) Avogadrovy konstanty N_A
- C) Planckovy konstanty h
- D) Elementárního náboje e

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Planckovy konstanty h  
Kilogram je od 20. 5. 2019 definován fixováním Planckovy konstanty h = 6,626 070 15 × 10⁻³⁴ J·s.

</details>

**8. [Zkouška]** Jaký princip využívají Kibbleovy váhy pro současnou praktickou realizaci kilogramu? *(s. 17)*

- A) Měření počtu interferenčních proužků laseru ve vakuu
- B) Vážení mezinárodního platinovo-iridiového prototypu v Sèvres
- C) Počítání atomů v monokrystalu uhlíku ¹²C
- D) Porovnání elektromagnetické síly s tíhou závaží na základě rovnosti elektrického a mechanického výkonu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Porovnání elektromagnetické síly s tíhou závaží na základě rovnosti elektrického a mechanického výkonu  
Kibbleovy váhy porovnávají elektromagnetickou sílu s tíhou závaží pomocí elektrických měření (elektrický výkon = mechanický výkon).

</details>

**9. [Zkouška]** Která čtveřice desetinných předpon SI byla nově zavedena od roku 2022? *(s. 19)*

- A) quetta (Q), ronna (R), ronto (r), quecto (q)
- B) yotta (Y), zetta (Z), zepto (z), yokto (y)
- C) exa (E), peta (P), femto (f), atto (a)
- D) kilo (k), mega (M), mikro (µ), nano (n)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) quetta (Q), ronna (R), ronto (r), quecto (q)  
Od roku 2022 byly přijaty předpony pro 10³⁰ (quetta Q), 10²⁷ (ronna R), 10⁻²⁷ (ronto r) a 10⁻³⁰ (quecto q).

</details>

**10. [Chyták]** Která z následujících jednotek patří podle přehledu v přednášce mezi jednotky mimo SI NEUZNÁVANÉ? *(s. 25)*

- A) Bar (bar = 100 000 Pa)
- B) Atmosféra (atm = 101 325 Pa)
- C) Elektronvolt (eV)
- D) Milimetr rtuti (mm Hg = 133,322 Pa)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Atmosféra (atm = 101 325 Pa)  
Atmosféra (atm), mikron (µ), světelný rok (ly), kilopond (kp) a mezinárodní kalorie (cal) patří mezi neuznávané jednotky, zatímco bar, eV a mm Hg (pro tlak krve) jsou mezi přijatými.

</details>

**11. [Zkouška]** Jakému efektivnímu napětí na impedanci 50 Ω odpovídá výkonová úroveň 0 dBm (1 mW)? *(s. 30)*

- A) 1,000 V
- B) 0,274 V
- C) 0,224 V
- D) 0,071 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 0,224 V  
Pro P_ref = 0,001 W a R = 50 Ω vychází U_ref = √(0,001 · 50) = √0,05 ≈ 0,224 V (0,274 V platí pro 75 Ω).

</details>

**12. [Chyták]** Anténa má udávaný zisk 10 dBi. Jaký je její přibližný zisk vyjádřený v jednotkách dBd (vůči půlvlnnému dipólu)? *(s. 31)*

- A) 12,15 dBd
- B) 10,00 dBd
- C) 20,00 dBd
- D) 7,85 dBd

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 7,85 dBd  
Dipól má zisk přibližně 2,15 dBi, proto je hodnota v dBd o 2,15 dB nižší než v dBi: 10 − 2,15 = 7,85 dBd.

</details>

**13. [Zkouška]** Jaké logaritmické úrovně odpovídají napětí U = 23 mV podle řešeného příkladu 5? *(s. 36)*

- A) 87,2 dBµV, 27,2 dBmV, −32,8 dBV
- B) 27,2 dBµV, 87,2 dBmV, −23,0 dBV
- C) 87,2 dBµV, 23,8 dBmV, −19,7 dBV
- D) 60,0 dBµV, 20,0 dBmV, −40,0 dBV

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 87,2 dBµV, 27,2 dBmV, −32,8 dBV  
20·log₁₀(23·10⁻³/10⁻⁶) = 87,2 dBµV; 20·log₁₀(23·10⁻³/10⁻³) = 27,2 dBmV; 20·log₁₀(23·10⁻³/1) = −32,8 dBV.

</details>

**14. [Zkouška]** Linkový zesilovač na impedanci 600 Ω zesílí vstupní napětí 100 mV na výstupních 1,55 V. Jaký je jeho napěťový zisk v dB? *(s. 38)*

- A) 6,0 dB
- B) 23,8 dB
- C) 15,5 dB
- D) 40,0 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 23,8 dB  
Z příkladu 7: G_dB = 20·log₁₀(1,55 / 0,1) = 23,8 dB (výstupní výkon 4 mW pak odpovídá +6 dBm).

</details>

**15. [Základ]** Který pojem označuje hodnotu přisouzenou dohodou pro daný účel, například hodnotu etalonu? *(s. 42)*

- A) Pravá hodnota
- B) Indikace
- C) Konvenční hodnota
- D) Naměřená hodnota

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Konvenční hodnota  
Konvenční hodnota je hodnota přisouzená dohodou pro daný účel (např. hodnota etalonu); pravá hodnota je ideový pojem v praxi nepoznatelný.

</details>

**16. [Zkouška]** Jak se vyhodnocuje složka nejistoty Typu A? *(s. 45)*

- A) Výhradně z kalibračního listu přístroje
- B) Pouze z rozlišení displeje a zkušenosti operátora
- C) Odečtením třídy přesnosti analogového měřidla
- D) Statistickou analýzou naměřených hodnot z opakovaných měření

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Statistickou analýzou naměřených hodnot z opakovaných měření  
Nejistota Typu A se vyhodnocuje statistickou analýzou opakovaných měření; Typ B jinými prostředky (kalibrační list, specifikace, rozlišení, zkušenost).

</details>

**17. [Chyták]** Jaká je chyba e a korekce C, pokud je referenční hodnota x_ref = 10,000 V a indikace přístroje x_ind = 10,080 V? *(s. 47)*

- A) e = +0,080 V, C = −0,080 V
- B) e = −0,080 V, C = +0,080 V
- C) e = 0,080 V bez znaménka, C = 0 V
- D) e = +0,080 V, C = +0,080 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) e = +0,080 V, C = −0,080 V  
Chyba měření e = x_měř − x_ref = 10,080 − 10,000 = +0,080 V. Korekce má opačné znaménko: C = −e = −0,080 V.

</details>

**18. [Zkouška]** Jak se nazývá vlastnost statické charakteristiky, kdy výstup přístroje při stejném vstupu závisí na směru (rostoucí vs. klesající vstup), jakým se k hodnotě přibližujeme? *(s. 54)*

- A) Drift citlivosti
- B) Hystereze
- C) Saturace
- D) Nulový posun (offset)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Hystereze  
Hystereze znamená závislost výstupu na směru změny vstupní veličiny (rostoucí vs. klesající větev charakteristiky).

</details>

**19. [Základ]** Pravda nebo lež: Bez měření nelze vytvořit uzavřenou regulační smyčku v automatickém řízení. *(s. 3)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Měření dodává regulátoru nezbytnou zpětnou vazbu o skutečném stavu regulované veličiny.

</details>

**20. [Základ]** Pravda nebo lež: Jednotky rovinného úhlu „oběh“ (2π rad) a „gon“ (π/200 rad) jsou bez omezení mezinárodně uznávány v soustavě SI. *(s. 22)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Na straně 22 je výslovně uvedeno, že jednotky oběh a gon nejsou mezinárodně uznávány.

</details>

**21. [Chyták]** Pravda nebo lež: Zápis milinanometru jako 1 mµm je v soustavě SI přípustným alternativním tvarem pro 1 pm. *(s. 19)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Desetinné předpony SI se nesmí zdvojovat — správně je 1 nm (pro 10⁻⁹ m), nikoli 1 mµm.

</details>

**22. [Zkouška]** Pravda nebo lež: Korigování známé systematické chyby posune střed výsledku, ale automaticky neodstraní nejistotu měření. *(s. 47)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Korekce neeliminuje náhodné vlivy, nejistotu referenční hodnoty ani nejistotu samotné korekce, proto se výsledek stále uvádí s nejistotou.

</details>

**23. [Zkouška]** Pravda nebo lež: Kalibrace fyzicky upravuje měřicí přístroj tak, aby jeho displej ukazoval přesně správnou hodnotu. *(s. 49)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Chování přístroje mění seřízení (adjustment); kalibrace pouze stanoví vztah mezi hodnotami etalonů a indikacemi přístroje (výstupem je kalibrační vztah, korekce a nejistota).

</details>

**24. [Chyták]** Pravda nebo lež: Zvýšení počtu desetinných míst na displeji digitálního multimetru samo o sobě zaručuje menší chybu měření. *(s. 57)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Rozlišení ≠ přesnost; více číslic neznamená automaticky menší chybu měření.

</details>

**25. [Základ]** Špičková část vědecké metrologie označující činnosti s nejvyšší přesností měření v daném oboru se nazývá ___ metrologie. *(s. 9)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** fundamentální  
Fundamentální metrologie označuje činnosti s nejvyšší přesností měření v daném oboru a spadá v ČR pod ČMI.

</details>

**26. [Základ]** Aktuální hlavní mezinárodní autoritou pro definice metrologických pojmů je dokument JCGM 200:2012, známý pod zkratkou ___ 3. *(s. 40)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** VIM  
VIM (International Vocabulary of Metrology) ve 3. vydání (JCGM 200:2012) slouží jako hlavní terminologický základ metrologie.

</details>

**27. [Zkouška]** Při vyjádření poměru dvou výkonů v decibelech je poměr výkonů P_2 / P_1 = 100 roven zisku ___ dB. *(s. 29)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 20  
G_P = 10·log₁₀(100) = 10 · 2 = 20 dB.

</details>

**28. [Zkouška]** Průběžná změna indikace nebo metrologické vlastnosti přístroje v čase při stálém vstupu (např. vlivem teploty nebo stárnutí) se nazývá ___. *(s. 53)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** drift  
Drift je průběžná změna indikace nebo metrologické vlastnosti přístroje v čase při konstantním vstupu; rozlišujeme drift nuly a drift citlivosti.

</details>

**29. [Zkouška]** U dynamické charakteristiky systému 1. řádu dosáhne odezva na jednotkový skok za jednu časovou konstantu τ přesně ___ % své konečné změny. *(s. 56)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 63,2  
Podle přechodové charakteristiky na straně 56 dosáhne odezva systému 1. řádu za časovou konstantu τ hodnoty 63,2 % konečné změny.

</details>

**30. [Základ]** Analogový voltmetr má rozsah 0–300 V a třídu přesnosti 1,5. Jeho absolutní mezní chyba ΔU_max činí ±___ V. *(s. 58)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 4,5  
ΔU_max = ±(1,5 / 100) · 300 V = ±4,5 V.

</details>
