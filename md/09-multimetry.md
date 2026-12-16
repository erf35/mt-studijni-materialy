# MT 9 — Multimetry – principy, metody a přesnost měření

> **Zdroje:** 09. Multimetry - principy, metody a přesnost měření.pdf  
> **Klíčová slova:** Multimetry, Efektivní hodnota RMS, Činitel tvaru a výkyvu, Přesnost a nejistota typu B, Zatížení obvodu, Měření odporu 2W/4W, True RMS, Bezpečnost CAT

Přednáška pokrývá parametry střídavých signálů (střední, střední absolutní a efektivní hodnotu U_RMS, činitel tvaru k_t a výkyvu CF), principy analogových a digitálních přístrojů a výpočet mezí chyb a nejistot typu B ze specifikací výrobců. Dále rozebírá zapojení, zatížení obvodu a rozšiřování rozsahů voltmetru, ampérmetru a metody měření odporu (V–A, zdroj proudu, 2W/4W, Wheatstoneův můstek, megaohmmetr). Závěr srovnává metody měření střídavého napětí (průměrovou, špičkovou a True RMS) na třech reálných multimetrech a shrnuje bezpečnostní zásady měření dle ČSN EN 61010.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Parametry střídavého signálu, výkon a režimy DC / AC / AC+DC
  - 2. 2. Analogové a digitální přístroje, displej a rozlišení
  - 3. 3. Specifikace přesnosti a výpočet nejistoty typu B
  - 4. 4. Voltmetr, ampérmetr, zatížení obvodu a rozšíření rozsahů
  - 5. 5. Metody měření odporu a vyhodnocení odporových senzorů
  - 6. 6. Metody měření střídavého napětí (AC)
  - 7. 7. Multimetry v praxi, výběr přístroje a bezpečnost měření
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Parametry střídavého signálu, výkon a režimy DC / AC / AC+DC

- **Rovnice harmonického signálu**: Okamžitá hodnota je dána vztahem u(t) = U_0 + U_m·sin(ω·t + φ), kde U_0 = U_AVG je stejnosměrná složka (offset), U_m amplituda od U_0, ω = 2π·f úhlová frekvence a φ počáteční fáze (snímky 3–4).

- **Střední a střední absolutní hodnota**: U_AVG = (1/T)·∫u(t)dt udává DC složku (u čistého sinu je 0). Střední absolutní hodnota U_AVG,abs = (1/T)·∫|u(t)|dt odpovídá výstupu dvoucestného usměrňovače; pro sinus platí U_AVG,abs = (2/π)·U_0-P ≈ 0,637·U_0-P (snímky 5–6).

- **Efektivní hodnota (U_RMS)**: Odpovídá takovému stejnosměrnému napětí, které na stejném rezistoru vyvine stejný průměrný tepelný výkon. Název Root Mean Square popisuje postup výpočtu: umocni u²(t) → zprůměruj za T → odmocni. Pro sinus platí U_RMS = U_m/√2 ≈ 0,707·U_0-P (snímky 7–8).

- **Výkon v AC obvodu**: Střední činný výkon je P = U_RMS·I_RMS·cos φ, kde účiník cos φ zohledňuje fázový posun φ mezi napětím a proudem (pro odpor R je φ = 0° a cos φ = 1; pro ideální L a C je φ = ±90° a P = 0) (snímek 9).

- **Režimy DC, AC a AC+DC**: Celková efektivní hodnota se skládá kvadraticky (protože výkon je úměrný U²): U_celk,RMS² = U_0² + U_RMS,AC². V režimu DC měří přístroj U_0, v režimu AC (po odfiltrování DC vazbou) U_RMS,AC a v režimu AC+DC celkovou U_celk,RMS (snímek 10).

- **Činitel tvaru (k_t) a činitel výkyvu (CF)**: Činitel tvaru k_t = U_RMS / U_AVG,abs je pro sinus π/(2√2) ≈ 1,111. Činitel výkyvu k_v = CF = U_0-P / U_RMS je pro sinus √2 ≈ 1,414; velký CF vyžaduje dostatečný špičkový rozsah přístroje, aby se vstup nepřebudil (snímky 11–12).

**Parametry základních průběhů signálu (snímky 8, 11, 12)**

| Průběh signálu | U_RMS / U_0-P | U_AVG,abs / U_0-P | Činitel tvaru k_t | Činitel výkyvu CF |
| --- | --- | --- | --- | --- |
| Sinus (bez DC) | 1/√2 ≈ 0,707 | 2/π ≈ 0,637 | 1,111 | √2 ≈ 1,414 |
| Symetrický obdélník (±U_0-P, 50 %) | 1,000 | 1,000 | 1,000 | 1,000 |
| Trojúhelník (symetrický) | 1/√3 ≈ 0,577 | 0,500 | 1,155 | √3 ≈ 1,732 |
| Unipolární pulzy (střída D = 25 %) | √D = 0,500 | 0,250 | 2,000 | √(T/t_p) = 2,00 |

> [!IMPORTANT] **Klasický chyták: Sčítání DC a AC složky**
> U napětí u(t) = 6 V + 11,3 V·sin(ω·t) ukáže režim DC hodnotu 6,00 V a režim AC hodnotu 8,00 V (11,3/√2). V režimu AC+DC však multimetr neukáže 14 V, ale √(6² + 8²) = 10,00 V! Sčítají se totiž výkony (kvadráty napětí), nikoli samotná napětí (snímek 10).

### 1.2 2. Analogové a digitální přístroje, displej a rozlišení

- **Princip analogových přístrojů**: Převádějí elektrickou veličinu na mechanickou výchylku ručičky na základě rovnováhy momentů (M = M_p). Magnetoelektrický systém (M = k·I) má stupnici lineární, zatímco elektromagnetický systém (M ~ I²) má stupnici nelineární (snímek 13).

- **Odečet na stupnici a paralaxa**: Výhodou ručičkových přístrojů je snadné sledování pomalých trendů; omezením je setrvačnost, nastavení mechanické nuly a chyba paralaxy při šikmém pohledu (omezuje se zrcátkovou stupnicí). Jemnost odhadu mezi ryskami je ±0,5 dílku u hrubé stupnice až ±0,1 dílku u dobře čitelné stupnice (snímky 13, 15).

- **Třída přesnosti (TP)**: Udává mez chyby v procentech z celého měřicího rozsahu (typicky 0,05; 0,1; 0,2; 0,5; 1; 1,5; 2,5; 5). Protože absolutní chyba Δ_max = (TP/100)·rozsah je v celém rozsahu stejná, relativní chyba směrem k začátku stupnice roste — měříme vždy v horní třetině rozsahu (snímek 14).

- **Princip digitálních přístrojů**: Vstupní obvody (dělič, bočník) upraví veličinu pro A/D převodník (kvantování), následně mikroprocesor provede filtraci a výsledek zobrazí na displeji v diskrétních obnovovacích intervalech. Odpadá chyba paralaxy, poslední číslice však může kolísat (snímek 16).

- **Digity, counts a bity A/D převodníku**: Např. 3½ digitu znamená 3 plné číslice (0–9) a vedoucí číslici 0 nebo 1 (max. 1999, tj. 2 000 counts); 3¾ digitu má vedoucí číslici 0–3 (4 000 counts). Pro stejný počet úrovní platí 2^n = 10^D, tedy n ≈ 3,32·D (např. 4 číslice ≈ 13,3 bitu) (snímky 16–17).

> [!WARNING] **Rozlišení displeje není přesnost!**
> Počet digitů nebo counts udává pouze zobrazovací kapacitu displeje (1 count = krok poslední číslice, označovaný také jako digit nebo LSB). Více číslic samo o sobě nezaručuje vyšší přesnost; tu určuje výhradně specifikace výrobce (snímky 16–17).

### 1.3 3. Specifikace přesnosti a výpočet nejistoty typu B

- **Zápis meze chyby digitálních přístrojů**: Výrobci udávají mez chyby ve tvaru ±(% čtené hodnoty + % rozsahu) nebo ±(% čtené hodnoty + n digitů/counts/LSB). Místo procent se u přesných přístrojů používá ppm, kde 1 ppm = 10⁻⁶ = 0,0001 % (snímek 18).

- **Rozklad meze chyby Δ_max**: Celková mez chyby je součtem složky úměrné čtené hodnotě X a konstantní složky dané rozsahem M (nebo pevným počtem counts): Δ_max = a·X + b·M. Proto u malých čtených hodnot roste relativní chyba a vyplatí se měřit co nejblíže horní hranici rozsahu (snímky 18–20).

- **Standardní nejistota typu B (u_B)**: Při předpokladu rovnoměrného (obdélníkového) rozdělení uvnitř intervalu ±Δ_max se standardní nejistota (k = 1, pokrývá cca 58 % hodnot) určí jako u_B = Δ_max / √3 (snímky 14, 18–20).

- **Vliv volby rozsahu v praxi**: Při měření odporu R = 1,750 kΩ na rozsahu 20 kΩ (1 count = 1 Ω) dominuje složka z 2 counts (2 Ω nad 0,875 Ω z čtené hodnoty) a Δ_max = 2,875 Ω; na nižším rozsahu 2 kΩ (1 count = 0,1 Ω) klesne Δ_max na ~1,1 Ω, tedy asi 2,7× méně (snímek 19).

**Přehled výpočtů meze chyby Δ_max a nejistoty u_B v přednášce (snímky 14, 18, 19, 20)**

| Přístroj a specifikace | Měřená veličina a rozsah | Výpočet Δ_max | Nejistota u_B (k = 1) |
| --- | --- | --- | --- |
| Analogový V, TP 2,5 | U = 230 V, rozsah 500 V | 0,025 · 500 V = ±12,5 V | 12,5 / √3 ≈ 7,2 V (3,1 %) |
| DC voltmetr ±(30 ppm + 7 ppm rozsahu) | X = 0,50 V, rozsah 1 V | 15 μV + 7 μV = ±22 μV | 22 / √3 ≈ 12,7 μV |
| Ohmmetr 4½ digitu ±(0,05 % + 2 counts) | R = 1,750 kΩ, rozsah 20 kΩ | 0,875 Ω + 2·1 Ω = ±2,875 Ω | 2,875 / √3 ≈ 1,66 Ω (0,095 %) |
| Multimetr 3½ digitu ±(0,25 % + 2 counts) | U = 18,00 V, rozsah 20 V | 0,045 V + 2·0,01 V = ±0,065 V | 0,065 / √3 ≈ 0,0375 V (0,21 %) |

### 1.4 4. Voltmetr, ampérmetr, zatížení obvodu a rozšíření rozsahů

- **Blokové schéma multimetru (DC)**: Vstupní veličina prochází měřicí cestou (dělič/zesilovač pro napětí, pojistka a bočník R_b pro proud, zdroj zkušebního proudu I_z pro odpor) na přepínač funkce a následně do A/D převodníku s napěťovou referencí U_ref (snímek 23).

- **Voltmetr a chyba zatížení**: Zapojujeme jej paralelně k prvku. Ideální voltmetr má R_V → ∞ (I_V = 0), reálný má typicky R_V = 10 MΩ. Při měření zdroje s vnitřním odporem R_S vzniká relativní chyba δ ≈ −R_S / R_V; např. pro U_0 = 10 V, R_S = 2 kΩ a R_V = 100 kΩ naměříme 9,80 V (δ = −1,96 %) (snímky 22, 24–25).

- **Rozšíření rozsahu voltmetru**: Do série s měřidlem se zapojí předřadný rezistor R_p = R_V·(n − 1), kde n = U / U_V je zvětšení rozsahu. Digitální multimetr přepíná odbočky vstupního odporového děliče tak, aby vstupní odpor zůstal 10 MΩ (snímek 26).

- **Ampérmetr a chyba zatížení**: Zapojujeme jej do série s obvodem. Ideální ampérmetr má R_A = 0, reálný má malý R_A (úbytek U_A = I·R_A) a vnáší chybu δ ≈ −R_A / R_obvodu. Např. v obvodu 10 V / 2 kΩ (I_0 = 5 mA) s R_A = 100 Ω naměříme 4,76 mA (δ = −4,76 %) (snímky 22, 27–28).

- **Rozšíření rozsahu ampérmetru (bočník) a proudové kleště**: Paralelně k měřidlu se zapojí bočník R_b = R_A / (n − 1), kde n = I / I_A. Bezkontaktní proudové kleště obepínají vždy jen jeden vodič (nikoli celý kabel): pro AC využívají princip proudového transformátoru (I/N), pro AC i DC Hallovu sondu (snímek 29).

> [!TIP] **Rychlá kontrola znaménka chyby zatížení**
> Jak voltmetr (δ ≈ −R_S/R_V), tak ampérmetr (δ ≈ −R_A/R) vnášejí zápornou chybu měření: reálný přístroj vždy naměří o něco méně, než byla původní hodnota nezatíženého obvodu (snímky 25, 28).

### 1.5 5. Metody měření odporu a vyhodnocení odporových senzorů

- **Metoda V–A (nepřímá)**: Odpor se vypočte z Ohmova zákona R_x = U/I. Pro velké odpory voltmetr měří i úbytek na ampérmetru (korekce R_x = U/I − R_A), pro malé odpory ampérmetr měří i proud voltmetrem (korekce R_x = U / (I − I_V)) (snímek 30).

- **Metoda zdroje konstantního proudu**: Běžný princip v multimetrech – interní zdroj vnutí neznámému odporu konstantní proud I a voltmetr změří úbytek U, z něhož se přímo zobrazí R_x = U/I. Měříme výhradně na obvodu bez napětí (snímek 31).

- **Dvouvodičové (2W) vs. čtyřvodičové (4W, Kelvinovo) měření**: U 2W zapojení sdílí proudový i napěťový obvod stejné přívody, takže přístroj změří R_měř = R_x + 2·R_ved. U odporů řádu jednotek Ω a méně je nutné 4W zapojení s oddělenými proudovými a napěťovými vodiči (I_V ≈ 0), např. miliohmmetry až do 10 A (snímek 32).

- **Můstková metoda**: Wheatstoneův můstek se vyváží nastavitelným rezistorem R_2 do nulového proudu galvanometrem (I_G = 0), pak R_x = R_2·R_3 / R_4 nezávisle na napětí zdroje a přesnosti G (přesnost až 0,01 %). Pro velmi malé odpory se používá Thomsonův (dvojitý) můstek (snímek 33).

- **Megaohmmetr (měření izolace)**: Přivede stejnosměrné zkušební napětí (50 V – 2,5 kV) mezi vodič (L) a plášť či zem (E) a měří svodový proud (nA až μA); ochranná svorka G (guard) odvádí povrchové proudy mimo měřidlo. Po měření je nutné kabel vybít (snímek 34).

**Volba metody podle velikosti odporu a typu odporového senzoru (snímky 35–36)**

| Oblast / Senzor | Typická hodnota a chování | Doporučená metoda | Důvod volby |
| --- | --- | --- | --- |
| Kontakty, spoje (1 μΩ – 1 Ω) | velmi malé R_x | Mikro-/miliohmmetr 4W, Thomsonův můstek | Eliminace odporu přívodů a kontaktů 2·R_ved |
| Běžné rezistory (1 Ω – 10 MΩ) | střední R_x | Ohmmetr 2W, V–A, Wheatstoneův můstek | Jednoduchost; můstek pro přesnost až 0,01 % |
| Izolace kabelů (MΩ – TΩ) | velmi velké R_x | Megaohmmetr (50 V – 2,5 kV DC) | Měření malých svodových proudů + ochrana G |
| Platinový teploměr Pt100 | 100 Ω při 0 °C, +0,385 Ω/°C | 4W měření | Přívody 2×0,2 Ω by v 2W daly chybu ~1 °C |
| Tenzometr (deformace) | 120 Ω / 350 Ω, změna ~0,2 % | Wheatstoneův můstek | Detekce nepatrné změny odporu (výstup v mV) |
| Termistor NTC | 10 kΩ při 25 °C, −4 %/°C | Ohmmetr 2W | Odpor přívodů (~0,4 Ω) je proti 400 Ω/°C zanedbatelný |

### 1.6 6. Metody měření střídavého napětí (AC)

- **Průměrová metoda (average responding)**: Usměrní signál a RC filtrem získá U_AVG,abs, kterou vynásobí činitelem tvaru sinu 1,111 (U_ind = 1,111·U_AVG,abs). U sinu měří přesně, u jiných tvarů vzniká chyba δ = 1,111/k_t − 1 (trojúhelník −3,8 %, obdélník +11,1 %, pulzy 25 % až −44 %) (snímky 37–39).

- **Špičková metoda (peak reading)**: Dioda nabije kondenzátor na špičkovou hodnotu U_DC ≈ U_0-P, DC voltmetr ji změří a displej zobrazí U_ind = U_DC / √2. Platí opět jen pro sinus bez offsetu; hlavní využití má jako vysokofrekvenční (VF/RF) sonda k DC voltmetru v pásmu 100 kHz – 500 MHz (snímky 37, 40).

- **True RMS – analogové řešení**: Pracuje buď s tepelným převodníkem (ohřev rezistoru), nebo s analogovým RMS-to-DC obvodem realizujícím spojitě postup kvadrát u² → průměr (filtr) → odmocnina (snímky 41, 43).

- **True RMS – digitální řešení**: Vzorkuje signál A/D převodníkem a numericky počítá U_RMS = √((1/N)·Σ u_k²) pro k = 1..N. Oba True RMS principy dávají správný výsledek pro libovolný tvar signálu (snímky 41, 43).

- **Omezení True RMS přístrojů**: Přesnost platí jen v definovaném frekvenčním pásmu (musí pokrýt harmonické a strmé hrany signálu) a do povoleného činitele výkyvu CF; navíc špička signálu (AC+DC) nesmí překročit špičkový rozsah (např. u Agilent 34410A do 300 % rozsahu a CF < 10) (snímky 37, 42).

**Srovnání metod měření střídavého napětí (snímek 43)**

| Metoda převodu AC | Jak vzniká údaj | Správně pro | Hlavní omezení |
| --- | --- | --- | --- |
| Průměrová odezva | Usměrňovač + RC filtr, U_ind = 1,111·U_AVG,abs | jen sinus | Chyba u jiných tvarů (−3,8 % až +11 % i více) |
| Špičkový detektor (VF sonda) | Dioda + C, U_ind = U_0-P / √2 | jen sinus bez DC | Závisí na tvaru a šířce pulzu; offset zkreslí údaj |
| True RMS – analogově | Tepelný převodník nebo kvadrátor/filtr/√ | libovolný tvar | Omezené kmitočtové pásmo a max. CF |
| True RMS – digitálně | Vzorkování A/D, √((1/N)·Σ u_k²) | libovolný tvar | Pásmo, vzorkovací kmitočet a max. CF |

### 1.7 7. Multimetry v praxi, výběr přístroje a bezpečnost měření

- **Srovnání tří reálných přístrojů**: Stolní Agilent 34410A (6½ místa, True RMS 3 Hz – 300 kHz), ruční HP 973A (4 000 bodů, True RMS 40 Hz – 20 kHz) a levný ruční Sinometer M830-B (3½ místa, průměrová odezva 45 – 450 Hz, nejmenší AC rozsah 200 V). Při měření sítě 230 V, 50 Hz se jejich chyba liší až 35× (±0,36 V vs. ±1,9 V vs. ±12,8 V) (snímky 44–47).

- **Postup volby přístroje pro daný signál**: Nejprve posoudíme tvar signálu (vyžaduje True RMS?), dále frekvenční spektrum (vejdou se harmonické do pásma?), pak špičku a CF (nepřebudí rozsah?) a teprve nakonec přesnost Δ. Pro obdélník ±5 V, 10 kHz selže nejen M830-B (mimo pásmo i tvar), ale i HP 973A (harmonické nad 20 kHz způsobí chybu asi −10 %) — vyhoví jen Agilent 34410A (snímky 48–49).

- **Šest zásad bezpečného měření (ČSN EN 61010)**: (1) Začít na nejvyšším rozsahu a pak snižovat; (2) Ampérmetr zapojovat výhradně do série; (3) Odpor měřit jen bez napájení (vybít kondenzátory); (4) Dodržet kategorii přepětí CAT přístroje i sond; (5) Zkontrolovat izolaci přívodů a pojistku; (6) Po měření proudu vždy přepojit vodič zpět do napěťové zdířky (snímek 50).

> [!WARNING] **Kritická chyba obsluhy: Vodič v proudové zdířce**
> Po dokončení měření proudu vždy přepojte měřicí vodič ze zdířky A/mA zpět do napěťové zdířky V/Ω. Pokud s vodičem v proudové zdířce sáhnete na zdroj napětí, způsobíte přes nízký odpor bočníku přímý zkrat zdroje (snímek 50).

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- U_RMS je stejnosměrný tepelný ekvivalent střídavého napětí; v režimu AC+DC se DC a AC složka sčítají kvadraticky: U_celk,RMS = √(U_0² + U_RMS,AC²).
- Činitel tvaru sinu k_t = U_RMS / U_AVG,abs = 1,111; činitel výkyvu sinu CF = U_0-P / U_RMS = √2 ≈ 1,414.
- Analogový přístroj má mez chyby danou třídou přesnosti (% z rozsahu) — měřte v horní třetině; u digitálního je Δ_max = a·X + b·M (resp. + n counts) a u_B = Δ_max / √3.
- Počet digitů displeje D ≠ přesnost! Počet kroků (counts) je pro 3½ digitu 2 000, pro 3¾ digitu 4 000; ekvivalent v bitech A/D převodníku je n ≈ 3,32·D.
- Voltmetr (R_V typicky 10 MΩ) zapojujeme paralelně (δ ≈ −R_S/R_V), ampérmetr sériově (δ ≈ −R_A/R_obvodu); proudové kleště obepínají jen jeden vodič (AC i DC umí Hallova sonda).
- Malé odpory (≤ jednotky Ω, Pt100) měříme 4W (Kelvinovým) zapojením bez vlivu přívodů; tenzometry Wheatstoneovým můstkem; izolaci megaohmmetrem se svorkou G a následným vybitím kabelu.
- Průměrové multimetry násobí 1,111 a platí jen pro sinus (trojúhelník −3,8 %, obdélník +11,1 %); nesinusové signály měří správně jen True RMS v rámci pásma a limitu CF.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Činitel tvaru sinu k_t | **1,111** | π / (2√2); konstanta násobení u průměrových multimetrů |
| Činitel výkyvu sinu CF | **1,414 (√2)** | Poměr U_0-P / U_RMS; pro obdélník 1,00, pro trojúhelník √3 ≈ 1,73 |
| Chyba průměrové metody | **−3,8 % / +11,1 %** | Trojúhelník (−3,8 %), symetrický obdélník (+11,1 %), pulzy 25 % (−44 %) |
| Displej 3½ vs. 3¾ digitu | **2 000 / 4 000 counts** | Max. údaj 1999 resp. 3999; 4 číslice ≈ 13,3 bitu A/D převodníku |
| Převod 1 ppm na procenta | **0,0001 % (10⁻⁶)** | Používá se ve specifikacích přesných stolních multimetrů |
| Typický vstupní odpor DMM | **10 MΩ** | Zachován na všech rozsazích díky přepínání odboček vstupního děliče |
| Rozsah VF špičkové sondy | **100 kHz – 500 MHz** | Diodový špičkový detektor připojený před DC voltmetr |
| Chyba při 230 V, 50 Hz (3 DMM) | **±0,36 V / ±1,9 V / ±12,8 V** | Agilent 34410A (0,16 %) vs. HP 973A (0,8 %) vs. M830-B (5,5 %) — rozdíl 35× |

### Důležité vzorce

- **Celková efektivní hodnota (režim AC+DC)**: `U_celk,RMS = √(U_0² + U_RMS,AC²)` *(jednotky: V)* — Sčítají se kvadráty napětí (úměrné výkonu), nikoli samotné složky DC a AC.
  - *Symboly:* `U_celk,RMS` = celková efektivní hodnota signálu (V); `U_0` = stejnosměrná složka (střední hodnota U_AVG) (V); `U_RMS,AC` = efektivní hodnota střídavé složky (V)
- **Činitel tvaru a činitel výkyvu**: `k_t = U_RMS / U_AVG,abs ; CF = U_0-P / U_RMS` *(jednotky: bezrozměrný)* — Pro sinus k_t = 1,111 a CF = √2 ≈ 1,414.
  - *Symboly:* `k_t` = činitel tvaru (–); `CF (k_v)` = činitel výkyvu (Crest Factor) (–); `U_AVG,abs` = střední absolutní hodnota za periodu (V); `U_0-P` = špičková hodnota od nuly (V)
- **Mez chyby DMM a standardní nejistota typu B**: `Δ_max = a·X + b·M ; u_B = Δ_max / √3` *(jednotky: V, A, Ω)* — Koeficient b·M může být zadán i jako n·(1 count). Dělení √3 odpovídá rovnoměrnému rozdělení (k = 1).
  - *Symboly:* `Δ_max` = maximální dovolená chyba (mez chyby) (V, A, Ω); `X` = naměřená (čtená) hodnota (V, A, Ω); `M` = měřicí rozsah přístroje (V, A, Ω); `u_B` = standardní nejistota typu B (V, A, Ω)
- **Přibližná chyba zatížení voltmetru a ampérmetru**: `δ_V ≈ −R_S / R_V ; δ_A ≈ −R_A / R_obvodu` *(jednotky: bezrozměrný (nebo %))* — Chyba je malá při R_V ≫ R_S a R_A ≪ R_obvodu.
  - *Symboly:* `R_S` = vnitřní odpor měřeného zdroje (Ω); `R_V` = vstupní odpor voltmetru (Ω); `R_A` = vnitřní odpor ampérmetru (Ω); `R_obvodu` = odpor měřeného obvodu (Ω)
- **Předřadný rezistor voltmetru a bočník ampérmetru**: `R_p = R_V·(n − 1) ; R_b = R_A / (n − 1)` *(jednotky: Ω)* — Předřadník zvětšuje rozsah voltmetru sériově, bočník rozsah ampérmetru paralelně.
  - *Symboly:* `R_p` = odpor předřadného rezistoru (Ω); `R_b` = odpor bočníku (Ω); `n` = činitel zvětšení rozsahu (U/U_V resp. I/I_A) (–)
- **Wheatstoneův můstek (rovnováha) a chyba průměrového DMM**: `R_x = R_2·R_3 / R_4 ; δ_AVG = 1,111 / k_t − 1` *(jednotky: Ω ; bezrozměrný)* — Podmínka rovnováhy platí při I_G = 0 nezávisle na napájecím napětí můstku.
  - *Symboly:* `R_x` = neznámý měřený odpor (Ω); `R_2, R_3, R_4` = nastavitelný a přesné rezistory můstku (Ω); `δ_AVG` = relativní chyba průměrového multimetru (–)

### Mnemotechnické pomůcky

- RMS čti zezadu (Root ← Mean ← Square): nejdřív umocni (Square), pak zprůměruj (Mean) a nakonec odmocni (Root).
- AC+DC jako Pythagorova věta: U_celk,RMS = √(U_DC² + U_AC²); například 6 V DC + 8 V AC dá přeponu 10 V, nikdy ne 14 V.
- „Obdélník tlačí u stropu, trojúhelník špičatí“: při stejné špičce U_0-P má největší RMS obdélník (1,000), pak sinus (0,707) a nejmenší trojúhelník (0,577).
- Předřadník do série násobí (n − 1), bočník paralelně dělí (n − 1); oba přístroje zatěžují obvod do mínusu (δ < 0).

### Rychlé srovnání

**Rychlé srovnání tří reálných multimetrů z přednášky (snímek 47)**

| Parametr | Agilent 34410A | HP 973A | Sinometer M830-B |
| --- | --- | --- | --- |
| Typ a displej | Stolní, 6½ místa | Ruční, 4 000 bodů | Ruční levný, 3½ místa (2 000 b.) |
| Princip AC a pásmo | True RMS, 3 Hz – 300 kHz | True RMS, 40 Hz – 20 kHz | Průměrová odezva, 45 – 450 Hz |
| Nejmenší AC rozsah | 100 mV | 40 mV | 200 V |
| Nejlepší přesnost DC | ±(0,0030 % + 0,0005 %) | ±(0,1 % + 1 digit) | ±(0,5 % + 2 digity) |
| Chyba při 230 V, 50 Hz | ±0,36 V (0,16 %) | ±1,9 V (0,8 %) | ±12,8 V (5,5 %) |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 7)*

**Vysvětlete fyzikální význam efektivní hodnoty střídavého napětí U_RMS a proč je nejčastěji měřenou veličinou u střídavých obvodů.**

<details><summary>Nápověda</summary>

Vzpomeňte si na tepelný účinek na rezistoru a na zápis vzorců pro elektrický výkon.

</details>

<details><summary>Vzorová odpověď</summary>

Efektivní hodnota U_RMS střídavého napětí je rovna takovému stejnosměrnému napětí, které by na stejném rezistoru vyvinulo stejný průměrný tepelný výkon (např. síťových 230 V RMS ohřeje konvici stejně jako 230 V DC). Dvě různá střídavá napětí se stejnou hodnotou U_RMS dodají do téže odporové zátěže stejný výkon, což u špičkových hodnot U_0-P ani rozkmitu U_P-P neplatí. Výkon v AC obvodu pak má stejný tvar zápisu jako v DC (P = U_RMS·I_RMS·cos φ), a proto jsou měřicí přístroje cejchovány právě v efektivních hodnotách.

**Klíčové pojmy:** `efektivní hodnota U_RMS`, `tepelný výkon`, `stejnosměrný ekvivalent`, `cejchování přístrojů`

</details>

### Otázka 2 `[Chyták]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 10)*

**Na zátěži je napětí u(t) = 6 V + 11,3 V·sin(ω·t). Jaké hodnoty zobrazí True RMS multimetr v režimech DC, AC a AC+DC, a proč se výsledky režimů DC a AC nesčítají přímo?**

<details><summary>Nápověda</summary>

Uvažujte DC vazbu vs. AC vazbu a fakt, že sčítat lze výkony (úměrné U²), nikoli samotná napětí.

</details>

<details><summary>Vzorová odpověď</summary>

V režimu DC multimetr změří střední hodnotu (DC složku) U_0 = 6,00 V. V režimu AC odfiltruje stejnosměrnou složku a změří efektivní hodnotu samotné sinusovky: U_RMS,AC = 11,3 / √2 = 8,00 V. V režimu AC+DC určí celkovou efektivní hodnotu signálu jako odmocninu ze součtu kvadrátů obou složek: U_celk,RMS = √(6² + 8²) = 10,00 V. Přímo sčítat DC a AC údaje (6 + 8 = 14 V) nelze, protože tepelný výkon P = U²/R je úměrný druhé mocnině napětí.

**Klíčové pojmy:** `režim DC`, `režim AC`, `režim AC+DC`, `kvadratický součet`

</details>

### Otázka 3 `[Základ]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 14)*

**Co vyjadřuje třída přesnosti (TP) analogového přístroje a proč se doporučuje měřit vždy v horní třetině rozsahu?**

<details><summary>Nápověda</summary>

Rozlišujte absolutní mez chyby Δ_max a relativní chybu vůči odečtené hodnotě.

</details>

<details><summary>Vzorová odpověď</summary>

Třída přesnosti (TP) udává dovolenou mez chyby v procentech z celého měřicího rozsahu přístroje (typicky 0,05 až 5), takže absolutní chyba Δ_max = (TP/100)·rozsah je po celé délce stupnice konstantní. Když ale měříme malou hodnotu na začátku stupnice, tato pevná absolutní chyba se dělí malou naměřenou hodnotou a relativní chyba prudce roste (např. u TP 2,5 na rozsahu 500 V je v polovině rozsahu relativní chyba už 5 %). Měřením v horní třetině stupnice proto udržíme relativní chybu blízkou udávané hodnotě TP.

**Klíčové pojmy:** `třída přesnosti TP`, `absolutní chyba`, `relativní chyba`, `horní třetina rozsahu`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 16)*

**Vysvětlete rozdíl mezi počtem digitů (counts) digitálního multimetru a jeho přesností. Jak souvisí počet číslic displeje D s počtem bitů A/D převodníku n?**

<details><summary>Nápověda</summary>

Vzpomeňte si na význam 3½ a 3¾ digitu a na rovnost počtu kvantovacích úrovní 2^n = 10^D.

</details>

<details><summary>Vzorová odpověď</summary>

Počet digitů nebo counts udává pouze rozlišení a zobrazovací kapacitu displeje (např. 3½ digitu = 2 000 counts s vedoucí číslicí 0–1; 3¾ digitu = 4 000 counts s vedoucí číslicí 0–3), přičemž 1 count je nejmenší krok poslední číslice. Vyšší rozlišení samo o sobě nezaručuje vyšší přesnost, kterou určují až chyby děliče, reference a převodníku uvedené ve specifikaci výrobce. Pro stejný počet rozlišitelných úrovní platí vztah 2^n = 10^D, z čehož plyne n ≈ 3,32·D (např. 4 číslice displeje odpovídají zhruba 13,3 bitu).

**Klíčové pojmy:** `counts`, `3½ a 3¾ digitu`, `rozlišení vs. přesnost`, `n ≈ 3,32·D`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 19)*

**Jak se ze specifikace ±(0,05 % reading + 2 counts) vypočítá mez chyby Δ_max a standardní nejistota typu B? Uveďte konkrétní postup pro ohmmetr 4½ digitu při měření 1,750 kΩ na rozsahu 20 kΩ a vysvětlete přínos nižšího rozsahu.**

<details><summary>Nápověda</summary>

Na rozsahu 20 kΩ má 4½místný displej krok 1 Ω; při rovnoměrném rozdělení dělíme Δ_max odmocninou ze 3.

</details>

<details><summary>Vzorová odpověď</summary>

Displej se 4½ digity má 20 000 counts (do 19 999), takže na rozsahu 20 kΩ je 1 count = 1 Ω. Složky meze chyby jsou 0,05 %·1750 Ω = 0,875 Ω a 2 counts = 2 Ω, celkem tedy Δ_max = 2,875 Ω. Pro rovnoměrné rozdělení určíme standardní nejistotu typu B jako u_B = Δ_max / √3 ≈ 1,66 Ω (relativně 0,095 %). Protože složka z counts je pevná a zde větší než čtená složka, přepnutí na nižší rozsah 2 kΩ (1 count = 0,1 Ω) sníží Δ_max na 0,875 + 0,2 ≈ 1,1 Ω (zhruba 2,7× méně).

**Klíčové pojmy:** `mez chyby Δ_max`, `counts`, `nejistota typu B`, `volba nižšího rozsahu`

</details>

### Otázka 6 `[Základ]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 26)*

**Jakým způsobem se rozšiřuje měřicí rozsah voltmetru a ampérmetru? Napište příslušné vztahy a vysvětlete, jak je to řešeno u digitálních multimetrů.**

<details><summary>Nápověda</summary>

Předřadný rezistor R_p se zapojuje do série, bočník R_b paralelně.

</details>

<details><summary>Vzorová odpověď</summary>

Rozsah voltmetru zvětšujeme n-krát (n = U/U_V) zapojením předřadného rezistoru R_p = R_V·(n − 1) do série s měřidlem, aby R_p převzal zbývající napětí. Rozsah ampérmetru zvětšujeme n-krát (n = I/I_A) zapojením bočníku R_b = R_A / (n − 1) paralelně k měřidlu, aby odvedl většinu proudu. Digitální multimetr používá pro napěťové rozsahy vstupní dělič napětí, jehož odbočky volí přepínač rozsahů tak, aby celkový vstupní odpor zůstal typicky 10 MΩ.

**Klíčové pojmy:** `předřadný rezistor R_p`, `bočník R_b`, `vstupní dělič`, `rozšíření rozsahu`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 32)*

**Proč se malé odpory řádu jednotek ohmů a méně (např. snímač Pt100) měří čtyřvodičovou (Kelvinovou) metodou místo dvouvodičové? Uveďte konkrétní příklad.**

<details><summary>Nápověda</summary>

Porovnejte cestu proudu a měření napětí u 2W a 4W zapojení.

</details>

<details><summary>Vzorová odpověď</summary>

U dvouvodičového (2W) zapojení sdílí proudový i napěťový obvod tytéž přívody, takže voltmetr změří i úbytky napětí na přívodech a výsledek je R_měř = R_x + 2·R_ved. Například při měření odporu R_x = 50 mΩ s přívody o odporu R_ved = 100 mΩ naměří 2W ohmmetr 250 mΩ, což je chyba +400 % (a u teploměru Pt100 by přívody 2×0,2 Ω vnesly chybu asi 1 °C). Čtyřvodičová (4W) metoda odděluje proudové přívody od napěťových: napěťovými přívody teče zanedbatelný proud (I ≈ 0), úbytky na proudových přívodech se neměří a přístroj určí přesně R_x = 50 mΩ.

**Klíčové pojmy:** `čtyřvodičová metoda 4W`, `Kelvinovo zapojení`, `odpor přívodů R_ved`, `Pt100`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 34)*

**Popište princip měření izolačního odporu kabelu megaohmmetrem, význam svorek L, E a G a bezpečnostní povinnost po skončení měření.**

<details><summary>Nápověda</summary>

Zkušební napětí je vysoké DC (50 V až 2,5 kV) a svorka G brání zkreslení povrchovým proudem.

</details>

<details><summary>Vzorová odpověď</summary>

Megaohmmetr přivede mezi vodič (svorka L) a kovový plášť nebo zem (svorka E) stejnosměrné zkušební napětí U v rozsahu 50 V až 2,5 kV a měří velmi malý svodový proud I_svod (řádově nA až μA), z něhož vypočte R_iz = U / I_svod. Ochranná stínicí svorka G (guard) je připojena na prstenec na povrchu izolace a odvádí povrchové svodové proudy přímo mimo měřicí obvod. Měření se provádí výhradně na zařízení bez napětí a po jeho skončení je nutné kabel vybít, protože kapacita kabelu zůstává nabitá na vysoké zkušební napětí.

**Klíčové pojmy:** `megaohmmetr`, `svorky L, E, G`, `svodový proud`, `vybití kabelu`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 39)*

**Vysvětlete, proč levný průměrový multimetr (bez True RMS) měří nesinusové signály s chybou. Odvoďte vzorec pro relativní chybu δ a uveďte chybu pro trojúhelník a symetrický obdélník.**

<details><summary>Nápověda</summary>

Přístroj změří U_AVG,abs a vždy ji vynásobí konstantou 1,111.

</details>

<details><summary>Vzorová odpověď</summary>

Průměrový multimetr usměrní vstupní signál, RC filtrem získá střední absolutní hodnotu U_AVG,abs a na displeji zobrazí U_ind = 1,111·U_AVG,abs, protože 1,111 je činitel tvaru sinusu. Skutečná efektivní hodnota libovolného signálu je však U_RMS = k_t·U_AVG,abs, takže relativní chyba údaje činí δ = U_ind/U_RMS − 1 = 1,111/k_t − 1. Pro trojúhelníkový signál (k_t = 1,155) tedy přístroj ukáže o −3,8 % méně, zatímco pro symetrický obdélník (k_t = 1,000) o +11,1 % více.

**Klíčové pojmy:** `průměrová metoda`, `činitel tvaru k_t`, `kalibrace na sinus 1,111`, `chyba nesinusových průběhů`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 49)*

**Jaký je správný postup výběru multimetru pro měření střídavého signálu? Vysvětlete na příkladu obdélníkového signálu ±5 V o frekvenci 10 kHz, proč nevyhoví nejen Sinometer M830-B, ale ani ruční True RMS přístroj HP 973A.**

<details><summary>Nápověda</summary>

Nestačí jen základní kmitočet f = 10 kHz, obdélník obsahuje liché vyšší harmonické.

</details>

<details><summary>Vzorová odpověď</summary>

Správný postup výběru je: nejprve posoudit tvar signálu (vyžaduje True RMS?), poté frekvenční spektrum (vejdou se harmonické do pásma?), následně špičku a činitel výkyvu CF (nepřebudí rozsah?) a teprve pak přesnost Δ. U obdélníkového signálu ±5 V (U_RMS = 5,00 V) se základní frekvencí 10 kHz nestačí přístroj Sinometer M830-B, protože má průměrovou odezvu (+11 % chyba tvaru) a pásmo jen do 450 Hz. Přestože ruční HP 973A má True RMS a pásmo do 20 kHz, pro obdélník 10 kHz rovněž nevyhoví, protože všechny jeho vyšší harmonické složky (od 30 kHz výše) leží nad hranicí 20 kHz, což vnese chybu asi −10 %; vyhoví až stolní Agilent 34410A s pásmem do 300 kHz.

**Klíčové pojmy:** `výběr multimetru`, `frekvenční spektrum`, `vyšší harmonické`, `Agilent 34410A vs. HP 973A`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jaká je střední absolutní hodnota U_AVG,abs čistého sinusového signálu o amplitudě U_m? *(s. 4)*

- A) 0,500 · U_m
- B) (2 / π) · U_m ≈ 0,637 · U_m
- C) (1 / √2) · U_m ≈ 0,707 · U_m
- D) (1 / √3) · U_m ≈ 0,577 · U_m

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) (2 / π) · U_m ≈ 0,637 · U_m  
Střední absolutní hodnota usměrněného sinu za periodu je U_AVG,abs = (2/π)·U_m ≈ 0,637·U_m.

</details>

**2. [Základ]** Seřaďte symetrické signály se stejnou špičkovou hodnotou U_0-P od nejvyšší efektivní hodnoty U_RMS po nejnižší: *(s. 8)*

- A) obdélník > sinus > trojúhelník
- B) sinus > obdélník > trojúhelník
- C) trojúhelník > sinus > obdélník
- D) obdélník > trojúhelník > sinus

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) obdélník > sinus > trojúhelník  
Čím déle signál setrvává u své špičky, tím vyšší má U_RMS: symetrický obdélník má 1,000·U_0-P, sinus 0,707·U_0-P a trojúhelník 0,577·U_0-P.

</details>

**3. [Základ]** Dvě různá střídavá napětí se stejnou efektivní hodnotou U_RMS vyvinou na stejném rezistoru stejný průměrný tepelný výkon. *(s. 7)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Ano, to je základní vlastnost efektivní hodnoty U_RMS (P = U_RMS² / R). Pro U_0-P ani U_P-P tato rovnost výkonů neplatí.

</details>

**4. [Chyták]** Multimetr měří napětí u(t) = 6 V + 11,3 V·sin(ω·t) v režimu AC+DC. Jakou hodnotu zobrazí na displeji? *(s. 10)*

- A) 14,00 V
- B) 8,00 V
- C) 10,00 V
- D) 17,30 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 10,00 V  
DC složka je U_0 = 6 V, AC složka je U_RMS,AC = 11,3 / √2 = 8 V. V režimu AC+DC se sčítají kvadráty: √(6² + 8²) = √100 = 10,00 V.

</details>

**5. [Základ]** Činitel tvaru k_t čistého sinusového signálu (poměr U_RMS / U_AVG,abs) je roven hodnotě ___ (uveďte na 3 desetinná místa). *(s. 11)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1,111  
Pro sinusový signál platí k_t = (U_m/√2) / (2·U_m/π) = π / (2·√2) ≈ 1,111.

</details>

**6. [Zkouška]** Proč výrobci True RMS multimetrů zaručují přesnost pouze do určitého činitele výkyvu CF (např. CF ≤ 3)? *(s. 12)*

- A) Signály s velkým CF mají vždy nulovou stejnosměrnou složku
- B) Displej při velkém CF přepne automaticky na průměrovou metodu
- C) Bočník ampérmetru se při velkém CF chová jako idealizovaný transformátor
- D) Signál s velkým CF má vysokou špičku vůči malé U_RMS a může přebudit vstupní obvody

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Signál s velkým CF má vysokou špičku vůči malé U_RMS a může přebudit vstupní obvody  
Napětí s velkým CF vyžaduje velký rozsah, aby špička U_0-P nepřebudila vstup, a zároveň dostatečnou citlivost pro malou hodnotu U_RMS.

</details>

**7. [Základ]** Magnetoelektrický analogový měřicí systém má nelineární stupnici, protože jeho hnací moment závisí na druhé mocnině proudu (M ~ I²). *(s. 13)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Magnetoelektrický systém má M = k·I, tedy lineární stupnici (α ~ I). Nelineární stupnici s M ~ I² má elektromagnetický systém.

</details>

**8. [Základ]** Zrcátková stupnice u analogového multimetru pomáhá odstranit chybu paralaxy tím, že při kolmém pohledu ručička zakrývá svůj odraz. *(s. 13)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Ano, šikmý pohled posouvá odečet o Δ; zrcátko zajistí kolmý pohled, jakmile ručička kryje svůj vlastní obraz.

</details>

**9. [Zkouška]** Analogový voltmetr třídy přesnosti TP 2,5 na rozsahu 500 V ukazuje 230 V. Jaká je jeho mez chyby Δ_max a standardní nejistota typu B (rovnoměrné rozdělení)? *(s. 14)*

- A) Δ_max = ±5,75 V; u_B ≈ 3,3 V
- B) Δ_max = ±12,5 V; u_B ≈ 12,5 V
- C) Δ_max = ±12,5 V; u_B ≈ 7,2 V
- D) Δ_max = ±2,5 V; u_B ≈ 1,4 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Δ_max = ±12,5 V; u_B ≈ 7,2 V  
Mez chyby z TP je Δ_max = 0,025 · 500 V = ±12,5 V. Nejistota typu B je u_B = Δ_max / √3 = 12,5 / √3 ≈ 7,2 V.

</details>

**10. [Chyták]** Kolika bitům A/D převodníku n zhruba odpovídá rozlišení displeje se 4 dekadickými číslicemi (D = 4, tedy 10 000 úrovní)? *(s. 16)*

- A) 4 bity
- B) 13,3 bitu
- C) 10 bitů
- D) 16 bitů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 13,3 bitu  
Ze vztahu pro stejný počet úrovní 2^n = 10^D vychází n ≈ 3,32 · D; pro D = 4 je to 3,32 · 4 ≈ 13,3 bitu.

</details>

**11. [Základ]** Digitální multimetr s displejem 3¾ digitu (vedoucí číslice 0 až 3) má typicky celkovou zobrazovací kapacitu ___ counts. *(s. 17)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 4 000  
Displej 3¾ digitu zobrazí údaje 0 až 3999, což odpovídá 4 000 counts (na rozdíl od 3½ digitu s 2 000 counts).

</details>

**12. [Zkouška]** Jakému procentnímu podílu odpovídá jednotka 1 ppm ve specifikacích přesnosti stolních multimetrů? *(s. 18)*

- A) 0,1 %
- B) 0,01 %
- C) 0,001 %
- D) 0,0001 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 0,0001 %  
1 ppm (parts per million) znamená 10⁻⁶, což je v procentech 10⁻⁶ · 100 % = 0,0001 %.

</details>

**13. [Zkouška]** Ohmmetr 4½ digitu na rozsahu 20 kΩ má přesnost ±(0,05 % reading + 2 counts). Jaká je mez chyby Δ_max při naměření R = 1,750 kΩ? *(s. 19)*

- A) ±2,875 Ω
- B) ±0,875 Ω
- C) ±1,075 Ω
- D) ±20,875 Ω

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) ±2,875 Ω  
Na rozsahu 20 kΩ (20 000 counts) je 1 count = 1 Ω. Složka z čtené hodnoty je 0,05 % · 1750 Ω = 0,875 Ω, plus 2 counts = 2 Ω, celkem 2,875 Ω.

</details>

**14. [Chyták]** Měříme-li na rozsahu 20 V multimetrem s přesností ±(0,25 % reading + 2 counts) napětí 2,00 V místo 18,00 V, relativní nejistota měření u_B,rel klesne. *(s. 20)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Složka z 2 counts (0,02 V) zůstává konstantní, takže při poklesu měřené hodnoty na 2,00 V vzroste relativní nejistota z 0,21 % na 0,72 % (3,5× více).

</details>

**15. [Zkouška]** Zdroj U_0 = 10 V s vnitřním odporem R_S = 2 kΩ měříme voltmetrem se vstupním odporem R_V = 100 kΩ. Kolik voltmetr přibližně ukáže? *(s. 25)*

- A) 10,20 V (chyba +2,0 %)
- B) 9,80 V (chyba −1,96 %)
- C) 9,98 V (chyba −0,20 %)
- D) 8,33 V (chyba −16,7 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 9,80 V (chyba −1,96 %)  
Obvodem teče proud I = 10 V / 102 kΩ ≈ 98 μA, úbytek na R_S je 0,196 V, takže voltmetr změří U_V = 10 − 0,196 ≈ 9,80 V (δ = −1,96 %).

</details>

**16. [Zkouška]** Měřidlo voltmetru má základní rozsah 1 V a vnitřní odpor R_V = 10 kΩ. Pro rozšíření rozsahu na 10 V potřebujeme předřadný rezistor R_p o hodnotě ___ kΩ. *(s. 26)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 90  
Činitel zvětšení rozsahu je n = 10 V / 1 V = 10; předřadný rezistor je R_p = R_V·(n − 1) = 10 kΩ · (10 − 1) = 90 kΩ.

</details>

**17. [Zkouška]** V obvodu se zdrojem 10 V a rezistorem R = 2 kΩ (ideálně I_0 = 5 mA) měříme proud ampérmetrem s odporem R_A = 100 Ω. Jaký proud naměříme? *(s. 28)*

- A) 5,25 mA
- B) 4,95 mA
- C) 4,76 mA
- D) 4,50 mA

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 4,76 mA  
S ampérmetrem v sérii je celkový odpor 2,1 kΩ a proud I_A = 10 V / 2,1 kΩ ≈ 4,76 mA (chyba zatížení δ = −4,76 %).

</details>

**18. [Zkouška]** Na jakém principu pracují proudové kleště schopné měřit jak střídavý (AC), tak stejnosměrný (DC) proud? *(s. 29)*

- A) Využívají jen odporový bočník vložený do série
- B) Měří úbytek napětí na izolaci vodiče kapacitní sondou
- C) Pracují pouze na principu proudového transformátoru se železným jádrem
- D) Využívají Hallovu sondu snímající magnetické pole v čelistech

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Využívají Hallovu sondu snímající magnetické pole v čelistech  
Pro samotné AC proudy stačí princip proudového transformátoru (I/N); pro měření AC i DC proudů je nutná Hallova sonda.

</details>

**19. [Základ]** Při měření proudu klešťovým ampérmetrem musíme čelistmi obepnout celý dvoužilový kabel (fázový i nulový vodič najednou). *(s. 29)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Kleště musí obepínat jen jeden vodič, nikoli celý kabel (opačné proudy v obou vodičích by svá magnetická pole navzájem vyrušily).

</details>

**20. [Zkouška]** U V–A metody měření velmi velkých odporů měří voltmetr napětí na měřeném odporu R_x i na ampérmetru. Jaký je správný vztah s korekcí? *(s. 30)*

- A) R_x = U / I − R_A
- B) R_x = U / (I − I_V)
- C) R_x = U / I + R_A
- D) R_x = (U − I_V) / I

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) R_x = U / I − R_A  
Pokud voltmetr snímá i malý úbytek napětí na ampérmetru, odečteme vnitřní odpor ampérmetru: R_x = U/I − R_A. Vztah U/(I − I_V) se používá pro malé odpory.

</details>

**21. [Chyták]** Dvouvodičovým (2W) ohmmetrem měříme odpor R_x = 50 mΩ, přičemž každý z obou přívodů má odpor R_ved = 100 mΩ. Jakou hodnotu přístroj ukáže? *(s. 32)*

- A) 50 mΩ (bez chyby)
- B) 150 mΩ (chyba +200 %)
- C) 250 mΩ (chyba +400 %)
- D) 100 mΩ (chyba +100 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 250 mΩ (chyba +400 %)  
U 2W zapojení se přičítá odpor obou přívodů: R_měř = R_x + 2·R_ved = 50 + 2·100 = 250 mΩ, což představuje chybu +400 %.

</details>

**22. [Zkouška]** Vyvážený Wheatstoneův můstek (I_G = 0) splňuje podmínku rovnováhy pro neznámý odpor R_x = R_2 · R_3 / ___. *(s. 33)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** R_4  
V rovnováze můstku je napětí na diagonále s galvanometrem nulové (I_G = 0) a platí R_x = R_2·R_3 / R_4 nezávisle na napětí zdroje.

</details>

**23. [Zkouška]** Jakou funkci má stínicí svorka G (guard) na megaohmmetru při měření izolačního odporu kabelu? *(s. 34)*

- A) Slouží k automatickému vybití kabelu během měření
- B) Zachytí povrchové svodové proudy a odvede je mimo měřicí obvod
- C) Zvyšuje zkušební stejnosměrné napětí nad 2,5 kV
- D) Kompenzuje indukčnost kovového pláště kabelu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Zachytí povrchové svodové proudy a odvede je mimo měřicí obvod  
Prstenec připojený ke svorce G odvede povrchové proudy mimo měřidlo, takže se měří pouze skutečný svodový proud procházející objemem izolace.

</details>

**24. [Zkouška]** Kterou metodu zvolíme pro měření platinového odporového teploměru Pt100 (100 Ω při 0 °C, změna +0,385 Ω/°C) a proč? *(s. 36)*

- A) Čtyřvodičovou (4W) metodu, protože odpor přívodů 2 × 0,2 Ω by v 2W způsobil chybu ~1 °C
- B) Dvouvodičový (2W) ohmmetr, protože odpor přívodů je proti citlivosti Pt100 zanedbatelný
- C) Megaohmmetr se svorkou G, aby se neohříval senzor
- D) Špičkovou VF sondu s diodou a kondenzátorem

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Čtyřvodičovou (4W) metodu, protože odpor přívodů 2 × 0,2 Ω by v 2W způsobil chybu ~1 °C  
U Pt100 je změna jen 0,385 Ω/°C, takže odpor dvou přívodů (např. 2×0,2 Ω = 0,4 Ω) by způsobil chybu zhruba 1 °C. Proto používáme 4W měření.

</details>

**25. [Základ]** Měření odporu ohmmetrem se smí provádět výhradně na obvodu odpojeném od napájení. *(s. 31)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Ano, cizí napětí v obvodu vnáší do měření chybu a může ohmmetr poškodit.

</details>

**26. [Chyták]** Levným průměrovým multimetrem (kalibrovaným na sinus) měříme symetrický obdélníkový signál ±10 V (U_RMS = 10 V). Co zobrazí displej? *(s. 38)*

- A) 10,0 V (chyba 0 %)
- B) 9,62 V (chyba −3,8 %)
- C) 7,07 V (chyba −29,3 %)
- D) 11,1 V (chyba +11,1 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 11,1 V (chyba +11,1 %)  
U obdélníku ±10 V je U_AVG,abs = 10 V a k_t = 1,000. Průměrový multimetr údaj vynásobí konstantou 1,111 a ukáže 11,1 V (chyba δ = 1,111/1 − 1 = +11,1 %).

</details>

**27. [Zkouška]** Vysokofrekvenční (VF) špičková sonda k DC voltmetru pracuje na principu diodového špičkového detektoru v typickém kmitočtovém rozsahu 100 kHz až ___ MHz. *(s. 40)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 500  
Špičková VF (RF) sonda rozšiřuje DC voltmetr pro vysoké frekvence v typickém rozsahu 100 kHz – 500 MHz.

</details>

**28. [Chyták]** Na stolním multimetru Agilent 34410A (True RMS, limit CF ≤ 10, špička do 300 % rozsahu) měříme na rozsahu 10 V pulzní signál 0 až 20 V se střídou 10 % (U_RMS = 6,32 V, CF = 3,16). Vyhoví rozsah 10 V? *(s. 42)*

- A) Nevyhoví, protože špička 20 V je větší než rozsah 10 V
- B) Vyhoví, protože špička 20 V nepřesáhne 30 V (300 % rozsahu) a CF = 3,16 < 10
- C) Nevyhoví, protože pulzy obsahují DC složku, kterou True RMS neumí zpracovat
- D) Vyhoví jen tehdy, přepneme-li multimetr na průměrovou odezvu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vyhoví, protože špička 20 V nepřesáhne 30 V (300 % rozsahu) a CF = 3,16 < 10  
Agilent 34410A povoluje na AC rozsahu špičku až 300 % rozsahu (zde 30 V pro rozsah 10 V) a bez přídavné chyby měří až do CF < 10.

</details>

**29. [Zkouška]** Proč ruční True RMS multimetr HP 973A (AC pásmo 40 Hz – 20 kHz) není vhodný pro přesné měření obdélníkového signálu ±5 V o frekvenci 10 kHz? *(s. 49)*

- A) Nemá True RMS převodník pro obdélníkový signál
- B) Jeho nejmenší AC rozsah je až 200 V
- C) Vyšší harmonické složky obdélníku 10 kHz leží nad jeho horní mezí pásma 20 kHz
- D) Jeho displej má jen 2 000 counts

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Vyšší harmonické složky obdélníku 10 kHz leží nad jeho horní mezí pásma 20 kHz  
Obdélník se základní frekvencí 10 kHz má první vyšší harmonickou (3. harmonickou) už na 30 kHz, tedy mimo pásmo 20 kHz přístroje HP 973A (chyba kolem −10 %).

</details>

**30. [Základ]** Bezpečnostní kategorie přepětí CAT pro multimetry a měřicí sondy vycházejí z normy ČSN EN ___. *(s. 50)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 61010  
Přístroj i měřicí sondy musí odpovídat kategorii CAT příslušného prostředí a napětí podle normy ČSN EN 61010.

</details>
