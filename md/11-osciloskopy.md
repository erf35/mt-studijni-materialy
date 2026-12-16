# MT 11 — Osciloskopy: klasifikace, princip, sondy a parametry

> **Zdroje:** 11. Osciloskopy.pdf  
> **Klíčová slova:** osciloskop, DSO a DPO, aliasing, vzorkování, šířka pásma, doba náběhu, osciloskopické sondy, kategorie CAT

Přednáška pokrývá principy analogových (CRT) i digitálních osciloskopů (DSO, DPO, MSO), problematiku vzorkování, aliasingu, ekvivalentního vzorkování, paměti, spouštění a FFT analýzy. Dále rozebírá vstupní obvody, šířku pásma, dobu náběhu a kompletní problematiku osciloskopických sond včetně kompenzace, kapacitního zatížení, indukčnosti zemnicího vodiče, bezpečnosti a kategorií měření CAT dle IEC 61010-031.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. Účel osciloskopu a klasifikace přístrojů
  - 2. Analogový osciloskop (CRT), režim X-Y a spouštění
  - 3. Digitální osciloskopy (DSO, DPO, MSO), vzorkování a aliasing
  - 4. Vertikální rozlišení, spouštění, akvizice, slepá doba a FFT
  - 5. Vstupní obvody, šířka pásma a doba náběhu
  - 6. Osciloskopické sondy, kompenzace a zatížení obvodu
  - 7. Postup měření v praxi, DSO3062A a kategorie CAT
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 Účel osciloskopu a klasifikace přístrojů

- **Zobrazení u(t) v čase**: Na rozdíl od multimetru, který ukáže jediné číslo (střední nebo efektivní hodnotu), osciloskop zobrazí celý průběh okamžitých hodnot u(t) v rastru obvykle 10 × 8 dílků (osa Y: napětí k_Y ve V/div, osa X: čas k_X v s/div).

- **Odečet základních veličin**: Ze stínítka či displeje odečteme mezivrcholové napětí U_pp = n_Y · k_Y a periodu T = n_X · k_X, dále tvar signálu, zákmity, rušení, jednorázové děje, střídu, zpoždění, fázový posun a dobu náběhu.

- **Přesnost amplitudy**: Osciloskop není určen pro přesné měření amplitudy — přesnost zesílení bývá v jednotkách procent, tedy výrazně horší než u multimetru; pomáhá však ověřit, zda je u signálu oprávněné použít průměrový voltmetr.

- **Dělení podle šířky pásma a rozlišení**: Výukové a nízkofrekvenční modely mají desítky MHz (laboratorní Agilent DSO3062A má 60 MHz), univerzální stovky MHz a špičkové přístroje až 110 GHz (Keysight UXR); rozlišení A/D převodníku bývá 8 bitů (256 úrovní) nebo dnes běžných 12 bitů (4 096 úrovní).

- **Dělení podle kanálů a konstrukce**: Běžné jsou 2 nebo 4 analogové kanály (až 8 u R&S MXO 5), MSO přidávají 8 až 16 logických kanálů (zapnuté kanály často sdílí vzorkovací rychlost f_s); konstrukčně rozlišujeme stolní, USB/modulární a ruční přístroje s izolovanými vstupy a kategorií CAT.

- **Historické milníky**: V roce 1897 vznikla Braunova obrazovka (CRT) a v roce 1947 model Tektronix 511 (10 MHz) se spouštěnou časovou základnou, který určil koncepci dalších osciloskopů.

**Klasifikace osciloskopů podle principu činnosti**

| Typ | Princip | Typické použití |
| --- | --- | --- |
| Analogový (ART) | Signál přímo elektrostaticky vychyluje paprsek CRT obrazovky | Historický typ; dnes především výuka principu |
| Digitální s pamětí (DSO) | Vzorkování signálu, A/D převod a záznam do akviziční paměti | Univerzální laboratorní standard |
| DPO / rychlá akvizice | DSO s obnovou až >4,5 mil. wfm/s; jas/barva vyjadřuje četnost | Občasné jevy (glitche), modulované signály |
| Se smíšenými signály (MSO) | Rozšíření DSO: analogové kanály + 8 až 16 logických kanálů | Vestavěné systémy, dekódování sběrnic (I²C, SPI, UART, CAN) |
| Smíšené domény (MDO) | Kombinace časové oblasti a spektra (FFT, vestavěný analyzátor) | Rušení, RF technika, spínané napájecí zdroje |
| Vzorkovací (sampling) | Ekvivalentní vzorkování pouze pro opakované signály | Desítky GHz, telekomunikace (malý napěťový rozsah) |
| Ruční a USB osciloskopy | Bateriové napájení a izolované vstupy / PC jako displej | Servis v terénu, měření na síti, levná měření |

### 1.2 Analogový osciloskop (CRT), režim X-Y a spouštění

- **Katodová trubice (CRT)**: Žhavená katoda K emituje elektrony, Wehneltův válec W řídí jas a anody A₁, A₂ paprsek urychlují a fokusují na stínítko s luminoforem (díky dosvitu vidíme periodický signál jako stálý obraz).

- **Elektrostatické vychylování a citlivost**: Destičky Y vychylují paprsek svisle podle y = S · U_Y, kde citlivost S = (l · L) / (2 · d · U_a); vyšší urychlovací napětí U_a zvyšuje jas, ale snižuje citlivost S, proto je nutný zesilovač Y.

- **Tři signálové cesty analogového osciloskopu**: Vertikální kanál Y (kompenzovaný dělič, vazba DC/AC/GND, předzesilovač, zpožďovací vedení a koncový zesilovač Y), horizontální kanál X (spouštěcí obvod, generátor pily, zesilovač X) a osa Z (zatemnění paprsku při zpětném běhu pily).

- **Role zpožďovacího vedení**: Zpozdí signál v kanálu Y před destičkami Y, aby spouštěcí obvod a generátor pily stihly rozběhnout časovou základnu a zobrazila se i samotná hrana, která spouštění vyvolala.

- **Časová základna a režim X-Y**: Přímý běh pily posouvá paprsek rovnoměrně zleva doprava, zpětný běh je rychlý a zatemněný. V režimu X-Y se místo pily přivede na osu X druhý signál a vznikají Lissajousovy obrazce: fázový posun dvou sinusů stejné frekvence dá sin(φ) = y_0 / y_m a poměr frekvencí f_Y / f_X = n_X / n_Y (počty dotyků obrazce s vodorovnou a svislou tečnou).

- **Volně běžící vs. spouštěná časová základna**: Pokud pila běží s vlastní periodou bez vazby na signál, každý běh začne v jiné fázi a obraz ubíhá nebo tvoří nečitelnou směť. Spouštěná základna startuje pilu při průchodu signálu nastavenou úrovní se zvolenou strmostí (u DSO spouštění určuje polohu t = 0 v záznamu).

> [!IMPORTANT] **Lissajousovy obrazce a zpožďovací vedení**
> U zkoušky se často objevuje výpočet fázového posunu ze vztahu sin(φ) = y_0 / y_m a určení poměru frekvencí f_Y / f_X = n_X / n_Y (počet dotyků s vodorovnou tečnou n_X dělený počtem dotyků se svislou tečnou n_Y). Nezapomeňte ani na účel zpožďovacího vedení v kanálu Y: zviditelní spouštěcí hranu.

### 1.3 Digitální osciloskopy (DSO, DPO, MSO), vzorkování a aliasing

- **Blokové schéma DSO**: Analogová vstupní část (dělič, vazba, zesilovač, antialiasingový AA filtr) předává signál A/D převodníku (vzorkuje s f_s řízenou hodinami), dále do akviziční paměti (délka N_záz), procesoru (digitální spouštění, měření, FFT) a na displej.

- **Co přináší digitalizace a moderní 12bitové MSO**: Záznam jednorázových dějů včetně pretriggeru, automatická měření, FFT, ukládání na USB a dálkové řízení příkazy SCPI (USB, LAN). Moderní osciloskopy řeší tři slabiny starších DSO: 12bitový ADC (4 096 úrovní, 16× jemnější než 8 bitů), rychlou akvizici (>4,5 mil. wfm/s u R&S MXO) a MSO (4 analogové + 16 logických kanálů s dekódováním sběrnic).

- **Vzorkování a aliasing**: Dle Nyquistovy podmínky (Shannonova–Kotělnikovova teorému) musí platit f_s > 2 · f_max. Při jejím porušení vzniká aliasing — složka o frekvenci f se zobrazí jako f_alias = |f − k · f_s| v intervalu ⟨0, f_s/2⟩ (např. 9 MHz při 10 MSa/s dá zdánlivý signál 1 MHz); alias ověříme změnou s/div.

- **Praktická doporučení pro vzorkovací rychlost a interpolaci**: Pro věrnou rekonstrukci pomocí interpolace sin(x)/x se vyžaduje f_s ≥ 2,5 · B, pro lineární interpolaci zhruba f_s ≈ 10 · B. Interpolace pouze doplňuje body (nepřidává informaci) a sin(x)/x při aliasingu vytváří falešné zákmity.

- **Reálný čas vs. ekvivalentní vzorkování (ETS)**: Vzorkování v reálném čase zachytí celý záznam z jednoho spuštění a je jediným způsobem pro jednorázové děje. ETS skládá obraz pouze opakovaného signálu z mnoha period: sekvenční SETS odebírá vzorky o k · Δt později po spuštění (pretrigger jen se zpožďovací linkou), náhodné RETS měří čas náhodných vzorků vůči spouštění (vidí i pretrigger); f_es = 1 / Δt (např. pro Δt = 10 ps je f_es = 100 GSa/s).

- **Paměť a délka záznamu**: Konečná paměť pojme N_záz bodů (pts), proto pro dobu záznamu T_záz = N_díl · k_X platí f_s = N_záz / T_záz. Maximální f_s z datového listu platí jen pro rychlé časové základny; při pomalé základně f_s klesá (např. 10 kpts při 1 ms/div a 10 dílcích dá T_záz = 10 ms a f_s = 1 MSa/s, takže signál 5 MHz bude aliasovaný).

**Srovnání analogového osciloskopu (ART), DSO a DPO**

| Vlastnost | Analogový (ART) | Digitální DSO | Digitální DPO |
| --- | --- | --- | --- |
| Zpracování signálu | Přímo v reálném čase na stínítko | Sériově: A/D → paměť → procesor | Paralelně: digitální fosfor (databáze četnosti) |
| Obnovovací rychlost | 100 až 500 tis. průběhů/s, krátká slepá doba | Stovky až tisíce průběhů/s (starší/levné) | >125 000 wfm/s (levné) až >4,5 mil. wfm/s (špička) |
| Jednorázové děje | Ne (zachytí jen díky dosvitu) | Ano, s pretriggerem | Ano, s pretriggerem |
| Riziko aliasingu | Ne | Ano (chybné nastavení = falešný signál) | Ano |
| Četnost výskytu | Jas stopy | Ne | Ano — jas nebo barva jako 3. rozměr |
| Měření a zpracování | Rastr, kurzory | Automatická měření, matematika, FFT | Jako DSO + statistika výskytu |

> [!WARNING] **Pozor na pokles f_s při pomalé časové základně!**
> I osciloskop se špičkovou vzorkovací rychlostí v řádu GSa/s při nastavení pomalé časové základny s/div sníží f_s podle vztahu f_s = N_záz / (N_díl · k_X). Pokud máte podezření na aliasing, změňte s/div — skutečný signál změní počet period na obrazovce úměrně, alias se chová nepředvídatelně.

### 1.4 Vertikální rozlišení, spouštění, akvizice, slepá doba a FFT

- **Kvantování, rozlišení a ENOB**: Kvantizační krok je Q = E / 2^N = (8 · k_Y) / 2^N (pro 8 bitů a 1 V/div je rozsah obrazovky 8 V a Q ≈ 31 mV). Signál musí zabírat většinu výšky obrazovky (6–8 dílků); režim High-Res průměruje sousední vzorky (+0,5 bitu při každém zdvojnásobení počtu pro bílý šum za cenu nižší efektivní f_s). Efektivní počet bitů ENOB je vlivem šumu a zkreslení vždy nižší než nominální N a klesá s frekvencí.

- **Spouštění (trigger) a jeho režimy**: Určuje okamžik t = 0 v záznamu. Zdrojem je kanál, EXT nebo síť; nastavuje se úroveň a strmost (náběžná/sestupná), pretrigger a případně holdoff (pauza po spuštění pro ustálení složitých signálů). Režimy: Auto (kreslí i bez spuštění), Normal (jen po spuštění) a Single (jeden záznam a stop).

- **Režimy akvizice**: Sample (výchozí, jeden vzorek na interval), Peak detect (ukládá minimum a maximum z každého intervalu — zachytí úzké špičky i při pomalé s/div) a Average (průměr z M záznamů jen pro opakovaný synchronní signál, šum klesá s √M).

- **Slepá doba (dead time)**: Mezi pořízením záznamů přístroj data zpracovává a signál nevidí. Zachycený podíl času je R_wfm · T_záz: např. při 10 ns/div (T_záz = 100 ns) a obnovovací rychlosti 50 000 wfm/s vidí osciloskop signál jen 0,5 % času a 99,5 % času je slepý.

- **Kurzory a automatická měření**: Kurzory měří ručně ΔU a Δt (f = 1/Δt). Automatická měření vycházejí z ustálených úrovní V_top a V_base (dvě nejčastější úrovně z histogramu): V_pp = V_max − V_min (zahrnuje překmity a šum), V_amp = V_top − V_base, překmit = (V_max − V_top) / V_amp · 100 %; časové parametry (t_r, t_f na 10–90 %; t_+, t_−, střída D = t_+/T · 100 % a fáze φ = Δt/T · 360° na 50 %).

- **Spektrální analýza (FFT)**: Zobrazuje spektrum do f_s / 2 s frekvenčním rozlišením Δf = 1 / T_záz = f_s / N_záz (delší záznam dává jemnější rozlišení, např. T_záz = 10 ms → Δf = 100 Hz). Volba váhovacího okna: Hann (obecné použití), flat-top (přesná amplituda), obdélník (přechodové děje).

### 1.5 Vstupní obvody, šířka pásma a doba náběhu

- **Vstupní impedance 1 MΩ vs. 50 Ω**: Vstup 1 MΩ ‖ C_in (10–20 pF) je univerzální vysokoimpedanční vstup pro sondy s malým zatížením obvodu. Vstup 50 Ω je přizpůsobený koaxiálnímu kabelu (bez odrazů při vf měřeních), ale zatěžuje zdroj a snese jen malé napětí (typicky jednotky V RMS).

- **Vazba vstupu DC / AC / GND**: DC přenáší celý signál včetně stejnosměrné složky; GND odpojí vstup a zobrazí nulovou úroveň. Vazba AC vloží sériový kondenzátor C_v, který s R_in tvoří horní propust o mezní frekvenci f_c = 1 / (2π · R_in · C_v) (pokles o 3 dB na f_c) — nízkofrekvenční obdélník se pak zobrazí se skloněnou střechou.

- **Šířka pásma B a chyba amplitudy**: Šířka pásma je frekvence, při níž sinusový signál poklesne o 3 dB (na 0,707násobek), tedy s chybou −29,3 %. Podle modelu 1. řádu (Gaussova odezva) A_r = 1 / √(1 + (f/B)²): pro f/B = 0,2 je chyba −1,9 %, pro 0,33 je −5,1 % a pro 0,5 je −10,6 %; proto volíme B ≥ 3–5× nejvyšší měřená frekvence.

- **Doba náběhu t_r a frekvence kolena f_knee**: Doba náběhu je čas vzestupu odezvy na ideální skok z 10 % na 90 %. Pro Gaussovu odezvu platí t_r ≈ 0,35 / B (maximálně plochá charakteristika má činitel 0,4–0,45). U digitálních signálů určuje potřebnou šířku pásma strmost hrany: f_knee ≈ 0,5 / t_r.

- **Skládání dob náběhu a výběr přístroje**: Měřená doba náběhu je vždy delší než skutečná: t_r,měř ≈ √(t_r,sig² + t_r,osc²), proto by osciloskop měl být 3–5× rychlejší než měřená hrana. Výběr v datovém listu postupuje od signálu: t_r → šířka pásma B → vzorkovací rychlost f_s (pozor na dělení mezi zapnuté kanály!) → délka záznamu.

**Parametry osciloskopu v datovém listu (vstupní a střední třída)**

| Parametr | Jednotka | Typická hodnota | Co ovlivňuje |
| --- | --- | --- | --- |
| Šířka pásma B | MHz | 50–500 MHz | Maximální měřitelnou frekvenci a dobu náběhu t_r |
| Vzorkovací rychlost f_s | GSa/s | 1–5 GSa/s (dělí se mezi kanály) | Aliasing; se 4 kanály často klesá na polovinu |
| Délka záznamu N_záz | pts | 10 kpts – stovky Mpts | Udržení f_s při pomalé časové základně |
| Rozlišení N / ENOB | bit | 8 nebo 12 (ENOB vždy < N) | Kvantizační krok Q a skutečnou přesnost |
| Koeficient vychylování | V/div | 1 mV/div – 10 V/div | Nejmenší a největší měřitelný signál |
| Přesnost DC zesílení | % | ±(1–3) % z plného rozsahu | Chybu amplitudy (rozsah = 8 dílků × V/div) |
| Vstupní impedance | MΩ ‖ pF | 1 MΩ ‖ 10–20 pF, příp. 50 Ω | Zatížení měřeného obvodu a odrazy |
| Obnovovací rychlost | wfm/s | 10⁵ – 4,5 · 10⁶ | Slepou dobu a šanci zachytit občasné glitche |

> [!IMPORTANT] **Šířka pásma vs. doba náběhu u digitálních signálů**
> Potřebnou šířku pásma B u digitálního signálu neurčuje jeho hodinová frekvence, ale strmost hrany t_r (f_knee ≈ 0,5 / t_r)! Pamatujte také, že při f = B je amplituda sinu menší o 29,3 % (−3 dB), a proto vždy volíme B ≥ 3–5× f_max.

### 1.6 Osciloskopické sondy, kompenzace a zatížení obvodu

- **Sonda v měřicím řetězci**: Impedance sondy a vstupu Z_p = R_p ‖ C_p tvoří s vnitřním odporem zdroje R_s napěťový dělič U_měř = U_s · Z_p / (R_s + Z_p). Výsledek (šířku pásma i dobu náběhu) vždy určuje celý řetězec sonda + osciloskop.

- **Pasivní sonda 1:1 vs. 10:1**: Výchozí je sonda 10:1 (R_1 = 9 MΩ v hrotu + R_2 = 1 MΩ vstup = 10 MΩ, kapacita 10–15 pF, pásmo 100–500 MHz). Sonda 1:1 (1 MΩ, 50–100 pF kabel, pásmo ≈ 10 MHz) se hodí jen pro malé signály v mV při nízkých frekvencích. V menu osciloskopu musí být vždy nastaven odpovídající útlum sondy.

- **Kompenzace pasivní sondy 10:1**: Aby dělič přenášel všechny frekvence stejně (k = R_2 / (R_1 + R_2) = 0,1), musí platit R_1 · C_1 = R_2 · C_2. NF kompenzace se seřizuje trimrem v těle sondy na kalibrátoru (obdélník ≈ 1 kHz) na rovnou střechu po každém přepojení na jiný kanál či přístroj: podkompenzace zaobluje hrany, překompenzace vytváří překmit (HF kompenzace v konektoru se ladí jen výjimečně).

- **Zatížení kapacitou sondy**: Reaktance kapacity X_C = 1 / (2π · f · C_p) s frekvencí klesá — pro 10 pF je při 10 MHz přibližně 1,6 kΩ a při 100 MHz už jen ≈ 160 Ω. S odporem zdroje R_s tvoří C_p dolní propust s mezní frekvencí f_h = 1 / (2π · R_s · C_p) (pro 1 kΩ a 10 pF jen ≈ 16 MHz). Na vf proto zatěžuje obvod kapacita, nikoli odpor 10 MΩ.

- **Zemnicí vodič a parazitní rezonance**: Zemnicí vodič má indukčnost ≈ 1 nH/mm (15 cm krokosvorka má L ≈ 150 nH). S kapacitou hrotu C = 10 pF tvoří sériový LC obvod s rezonanční frekvencí f_r = 1 / (2π · √(L · C)) ≈ 130 MHz, což vyvolá falešné zákmity na hranách a smyčka navíc funguje jako anténa. Řešením je krátká zemnicí pružinka přímo u hrotu.

- **Aktivní, diferenciální a proudové sondy**: Aktivní sonda má FET zesilovač v hrotu (C_in < 1 pF → při 100 MHz X_C ≈ 1,6 kΩ, pásmo jednotky GHz, ale malý rozsah a citlivost na ESD). Diferenciální sonda měří U_d = U_+ − U_− plovoucích obvodů bez spojení se zemí PE (kvalitu udává CMRR = 20 · log₁₀(A_d / A_cm) dB; metoda CH1 − CH2 má nízký CMRR). Proudové sondy měří magnetické pole v mV/A: proudový transformátor (jen AC), Hallova sonda (DC i AC, před měřením vynulovat a provést degauss) a Rogowského cívka (vzduchové jádro, nesaturuje se, u(t) = M · di/dt → jen AC s integrátorem).

> [!WARNING] **Zkrat přes ochranný vodič PE a falešné zákmity**
> Zemnicí svorka pasivní sondy je přes stínění kabelu a kostru osciloskopu pevně spojena s ochranným vodičem PE sítě! Připojení svorky na fázový nebo plovoucí potenciál způsobí zkrat přes PE — a ochranný vodič PE se NIKDY nesmí odpojovat. Dlouhý 15cm zemnicí vodič navíc při rychlých hranách rezonuje kolem 130 MHz a vytváří falešné zákmity.

### 1.7 Postup měření v praxi, DSO3062A a kategorie CAT

- **Šest kroků správného měření**: (1) Připravit a zkompenzovat sondu 10:1 a nastavit 10× v menu; (2) zvolit vazbu (DC/AC), impedanci (1 MΩ / 50 Ω) a případně BW limit; (3) nastavit V/div tak, aby signál zabíral 6 až 8 dílků; (4) nastavit s/div na 2 až 5 period a hlídat na displeji f_s; (5) nastavit spouštění (zdroj, hrana, úroveň uprostřed, Normal/Auto); (6) měřit kurzory či automaticky a kontrolovat aliasing.

- **Laboratorní Agilent DSO3062A**: Přístroj má šířku pásma 60 MHz, 2 kanály, max. 1 GSa/s a 8bitový ADC. Při nastavení 500 µs/div (10 dílků = záznam 5 ms) klesá na stavovém řádku vzorkovací rychlost na 200 kSa/s (1 000 vzorků), což připomíná nutnost hlídat f_s.

- **Kategorie měření CAT dle IEC 61010-031**: Rozhoduje místo měření a energie přechodového jevu, nikoli jen jmenovité napětí — CAT II 1000 V nerovná se CAT III 1000 V. Stolní osciloskopy bývají jen CAT I/II; na síťovou instalaci (CAT III) je nutná diferenciální sonda s CAT III a vždy platí nejnižší kategorie CAT z celého řetězce (osciloskop, sonda, hroty, kabely).

- **Šest typických chyb v praxi**: Odpojení PE, připojení zemnicí svorky na jiný potenciál než zem, podcenění kategorie CAT, neshodné nastavení útlumu v menu nebo nekompenzovaná sonda, aliasing při pomalé časové základně a použití AC vazby u nízkofrekvenčního obdélníku (způsobí šikmou střechu).

**Kategorie měření CAT podle normy IEC 61010-031**

| Kategorie | Místo měření | Příklad |
| --- | --- | --- |
| CAT I (dnes bez kategorie) | Obvody nepřipojené k rozvodné síti | Elektronika za oddělovacím zdrojem |
| CAT II | Zařízení připojená do zásuvky | Spotřebiče, stolní napájecí zdroje |
| CAT III | Pevná instalace budovy | Rozvaděče, motory, frekvenční měniče |
| CAT IV | Přívod instalace | Elektroměr, venkovní vedení |

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Osciloskop zobrazuje okamžitý průběh u(t) (rastr 10 × 8 dílků); přesnost napětí je jen ±(1–3) % z plného rozsahu, proto pro přesnou amplitudu nenahrazuje multimetr.
- Pro věrné měření volte šířku pásma B ≥ 3–5× f_max (při f = B je pokles −3 dB, tj. −29,3 %); u digitálních signálů určuje B strmost hrany (t_r ≈ 0,35 / B, f_knee ≈ 0,5 / t_r).
- Nyquistova podmínka f_s > 2 · f_max (prakticky ≥ 2,5 · B pro sin(x)/x); při pomalé časové základně s/div f_s klesá (f_s = N_záz / T_záz) a hrozí aliasing.
- Výchozí sonda je pasivní 10:1 (10 MΩ ‖ 10–15 pF); musí se nastavit 10× v menu a vykompenzovat na kalibrátoru (R₁·C₁ = R₂·C₂ → rovná střecha obdélníku).
- Na vysokých frekvencích zatěžuje obvod kapacita sondy (10 pF při 100 MHz ≈ 160 Ω), dlouhý zemnicí vodič (≈ 1 nH/mm) rezonuje kolem 130 MHz — použijte zemnicí pružinku nebo aktivní sondu (< 1 pF).
- Zemnicí svorka pasivní sondy je spojena s PE! Plovoucí napětí měřte diferenciální sondou, PE nikdy neodpojujte a respektujte nejnižší kategorii CAT z celého řetězce.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Rastr obrazovky | **10 × 8 dílků** | 10 vodorovných (s/div), 8 svislých (V/div); signál roztáhnout na 6–8 dílků |
| Chyba při f = B | **−29,3 % (−3 dB)** | Pokles amplitudy na 0,707; proto volíme B ≥ 3–5× nejvyšší frekvence |
| Rozlišení 8 vs. 12 bitů | **256 vs. 4 096 úrovní** | 12bitový ADC má 16× jemnější kvantizační krok Q |
| Přesnost DC zesílení | **±(1–3) % z plného rozsahu** | Plný rozsah = 8 dílků × V/div; horší než multimetr |
| Vstupní impedance DSO | **1 MΩ ‖ 10–20 pF / 50 Ω** | 50 Ω pro vf koaxiál bez odrazů, ale snese jen jednotky V RMS |
| Pasivní sonda 10:1 | **10 MΩ ‖ 10–15 pF** | Pásmo 100–500 MHz; sonda 1:1 má 1 MΩ ‖ 50–100 pF a ≈ 10 MHz |
| Indukčnost zemnicího vodiče | **≈ 1 nH/mm** | 15 cm vodič (150 nH) s 10 pF rezonuje na f_r ≈ 130 MHz |
| Aktivní sonda (FET) | **C_in < 1 pF** | Reaktance při 100 MHz ≈ 1,6 kΩ (10× větší než pasivní 10 pF) |
| Obnovovací rychlost DPO | **>125 tis. až >4,5 mil. wfm/s** | Snižuje slepou dobu a zvyšuje šanci zachytit vzácný glitch |

### Důležité vzorce

- **Nyquistova podmínka a frekvence aliasu**: `f_s > 2 · f_max ;  f_alias = |f − k · f_s|` *(jednotky: Hz)* — Celé číslo k se volí tak, aby f_alias leželo v intervalu ⟨0, f_s/2⟩.
  - *Symboly:* `f_s` = vzorkovací frekvence (Hz (Sa/s)); `f_max` = nejvyšší frekvenční složka signálu (Hz); `f_alias` = zdánlivá frekvence aliasovaného signálu (Hz)
- **Doba záznamu a vzorkovací rychlost z paměti**: `T_záz = N_záz / f_s = N_díl · k_X` *(jednotky: s)* — Při pomalé časové základně k_X a pevné paměti N_záz musí osciloskop snížit f_s.
  - *Symboly:* `T_záz` = celková doba záznamu (s); `N_záz` = délka záznamu v paměti (pts (vzorků)); `N_díl` = počet vodorovných dílků rastru (obvykle 10) (div); `k_X` = nastavení časové základny (s/div)
- **Poměrná amplituda a doba náběhu (Gaussův model)**: `A_r = 1 / √(1 + (f / B)²) ;  t_r ≈ 0,35 / B` *(jednotky: − ; s)* — Pro maximálně plochou odezvu je činitel 0,4–0,45. U digitální hrany f_knee ≈ 0,5 / t_r.
  - *Symboly:* `A_r` = poměrná amplituda odezvy (−); `f` = frekvence sinusového signálu (Hz); `B` = šířka pásma osciloskopu (−3 dB) (Hz); `t_r` = doba náběhu z 10 % na 90 % (s)
- **Celková měřená doba náběhu**: `t_r,měř ≈ √(t_r,sig² + t_r,osc²)` *(jednotky: s)* — Osciloskop by měl být 3–5× rychlejší než měřená hrana signálu.
  - *Symboly:* `t_r,měř` = doba náběhu zobrazená osciloskopem (s); `t_r,sig` = skutečná doba náběhu signálu (s); `t_r,osc` = doba náběhu osciloskopu (příp. řetězce se sondou) (s)
- **Kvantizační krok ADC a frekvenční rozlišení FFT**: `Q = (8 · k_Y) / 2^N ;  Δf = 1 / T_záz = f_s / N_záz` *(jednotky: V ; Hz)* — Kvantizační krok platí pro rastr s 8 svislými dílky.
  - *Symboly:* `Q` = kvantizační krok A/D převodníku (V); `k_Y` = vertikální měřítko (V/div); `N` = rozlišení A/D převodníku (bit); `Δf` = frekvenční rozlišení spektra FFT (Hz)
- **Kompenzace pasivní sondy 10:1**: `R₁ · C₁ = R₂ · C₂ ;  k = R₂ / (R₁ + R₂)` *(jednotky: s ; −)* — R₁ = 9 MΩ v hrotu, R₂ = 1 MΩ vstup osciloskopu → k = 0,1.
  - *Symboly:* `R₁, C₁` = odpor a kapacita v hrotu sondy (Ω, F); `R₂, C₂` = vstupní odpor a kapacita osciloskopu s kabelem a trimrem (Ω, F); `k` = přenos napěťového děliče sondy (−)
- **Rezonance zemnicího vodiče a reaktance kapacity sondy**: `f_r = 1 / (2π · √(L · C)) ;  X_C = 1 / (2π · f · C_p)` *(jednotky: Hz ; Ω)* — Indukčnost L ≈ 1 nH/mm délky zemnicího vodiče; s C_p tvoří parazitní LC obvod.
  - *Symboly:* `f_r` = rezonanční frekvence zemnicí smyčky (Hz); `L` = indukčnost zemnicího vodiče (H); `C, C_p` = vstupní kapacita hrotu sondy (F); `X_C` = kapacitní reaktance sondy (Ω)

### Mnemotechnické pomůcky

- **Pravidlo 3–5×**: Šířka pásma B má být 3–5× vyšší než f_max signálu a osciloskop má být 3–5× rychlejší než měřená hrana t_r.
- **Střecha u kompenzace 10:1**: Podkompenzovaná sonda hrany „podkopne“ (zaoblí dolů), překompenzovaná je „přestřelí“ (udělá překmit nahoru), správná dá rovnou střechu.
- **Nejnižší CAT a pevné PE**: Bezpečnostní řetězec je silný jako jeho nejslabší CAT článek a ochranný vodič PE na kostře osciloskopu nikdy neodpojujeme.
- **1 nH na 1 mm**: Každý milimetr zemnicího vodiče přidá zhruba 1 nH indukčnosti — proto dlouhá krokosvorka zvoní a na rychlé hrany patří pružinka.

### Rychlé srovnání

**Rychlá volba osciloskopické sondy podle měřené úlohy**

| Měřená úloha | Doporučená sonda | Klíčový důvod a omezení |
| --- | --- | --- |
| Běžné signály do ≈ 100 MHz | Pasivní 10:1 | Výchozí volba: 10 MΩ ‖ 10–15 pF, B až stovky MHz, vyžaduje kompenzaci |
| Malé signály (mV), nízké f | Pasivní 1:1 | Bez útlumu (malý šum), ale 50–100 pF a pásmo jen ≈ 10 MHz |
| Rychlé hrany, vysokoimpedanční uzly | Aktivní (FET) | C_in < 1 pF, pásmo až GHz; ale malý napěťový rozsah a citlivost na ESD |
| Plovoucí napětí, síťové obvody | Diferenciální (HV) | Měří U_+ − U_− bez vazby k zemi, potlačuje souhlasné napětí (CMRR) |
| Vysoké napětí proti zemi | Pasivní 100:1 / 1000:1 | Rozsah v kV; nutno hlídat kategorii CAT (CAT II ≠ CAT III) a zem na PE |
| Měření proudu bez rozpojení | Hallova / Rogowského cívka | Hallova měří DC i AC (nutný degauss); Rogowski jen AC s integrátorem (velké proudy) |
| VF signály v 50Ω systému | Vstup 50 Ω / odporová sonda | Impedanční přizpůsobení bez odrazů; max. jednotky V RMS |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 11. Osciloskopy.pdf, s. 18)*

**Proč se osciloskop nehodí pro přesné měření amplitudy napětí a jakým pravidlem tento nedostatek v praxi zmírňujeme?**

<details><summary>Nápověda</summary>

Zamyslete se nad udáváním přesnosti DC zesílení a využitím rozsahu A/D převodníku.

</details>

<details><summary>Vzorová odpověď</summary>

Přesnost vertikálního zesílení osciloskopu se pohybuje typicky v rozmezí ±(1–3) % z plného rozsahu obrazovky (tj. 8 dílků × V/div), což je výrazně horší než u digitálního multimetru. Rozlišení A/D převodníku (8 nebo 12 bitů) se navíc dělí mezi celou výšku rastru, takže malý signál využije jen zlomek kvantizačních úrovní a ztratí detaily. V praxi proto nastavujeme koeficient vychylování V/div tak, aby signál zabíral 6 až 8 dílků výšky obrazovky (většinu rozsahu ADC bez oříznutí), a pro přesné měření efektivní či stejnosměrné hodnoty volíme multimetr.

**Klíčové pojmy:** `přesnost DC zesílení`, `plný rozsah`, `kvantizační krok`, `V/div`

</details>

### Otázka 2 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 7)*

**Vysvětlete funkci tří signálových cest v analogovém osciloskopu (CRT) a uveďte význam zpožďovacího vedení.**

<details><summary>Nápověda</summary>

Rozlišujte kanál Y, kanál X a osu Z.

</details>

<details><summary>Vzorová odpověď</summary>

V analogovém osciloskopu prochází signál třemi cestami: vertikální kanál Y (vstupní dělič, vazba DC/AC/GND, předzesilovač, zpožďovací vedení a koncový zesilovač Y) vychyluje elektronový paprsek svisle úměrně měřenému napětí. Horizontální kanál X obsahuje spouštěcí obvod, generátor pily a zesilovač X, které vytvářejí časovou osu. Osa Z zatemňuje paprsek během rychlého zpětného běhu pily zprava doleva, aby návrat nebyl na stínítku vidět. Zpožďovací vedení v kanálu Y mírně pozdrží příchod měřeného signálu na vychylovací destičky Y, takže se spouštěcí obvod a pila stihnou rozběhnout a zobrazí se i samotná náběžná či sestupná hrana, která spouštění vyvolala.

**Klíčové pojmy:** `kanál Y`, `kanál X`, `osa Z`, `zpožďovací vedení`, `generátor pily`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 17)*

**Jak vzniká aliasing u digitálního osciloskopu, proč může nastat i u přístroje se vzorkovací rychlostí v řádu GSa/s a jak jej při měření odhalíte?**

<details><summary>Nápověda</summary>

Vzpomeňte si na vztah mezi pamětí, časovou základnou a Nyquistovou podmínkou.

</details>

<details><summary>Vzorová odpověď</summary>

Aliasing vzniká při porušení Nyquistovy podmínky f_s > 2 · f_max: frekvenční složka f se pak zobrazí jako zdánlivý signál o frekvenci f_alias = |f − k · f_s| v pásmu 0 až f_s/2, který vypadá věrohodně. U DSO je však velikost akviziční paměti N_záz konečná, takže při nastavení pomalé časové základny s/div musí přístroj snížit vzorkovací rychlost podle vztahu f_s = N_záz / (N_díl · k_X) hluboko pod své katalogové maximum. Přítomnost aliasu odhalíme změnou časové základny s/div: u skutečného signálu se počet zobrazených period změní úměrně nastavení, zatímco alias se chová nepředvídatelně (a na displeji lze zkontrolovat aktuální f_s).

**Klíčové pojmy:** `aliasing`, `Nyquistova podmínka`, `délka záznamu`, `časová základna`

</details>

### Otázka 4 `[Základ]` *(zdroj: 11. Osciloskopy.pdf, s. 16)*

**Jaký je rozdíl mezi vzorkováním v reálném čase a ekvivalentním vzorkováním (SETS a RETS)?**

<details><summary>Nápověda</summary>

Zaměřte se na typ měřeného signálu a možnost zobrazení pretriggeru.

</details>

<details><summary>Vzorová odpověď</summary>

Vzorkování v reálném čase pořídí celý záznam z jednoho spuštění a je jediným způsobem pro zachycení jednorázových dějů; je však omezeno maximální rychlostí A/D převodníku. Ekvivalentní vzorkování (ETS) skládá obraz z mnoha period, a funguje proto výhradně pro opakované signály. Sekvenční varianta SETS odebírá vzorky vždy o krok k · Δt později po spuštění (pretrigger vyžaduje zpožďovací linku), zatímco náhodná varianta RETS vzorkuje v náhodných okamžicích, přesně změří jejich čas vůči spouštění a dokáže zobrazit i děj před spuštěním (pretrigger).

**Klíčové pojmy:** `reálný čas`, `ekvivalentní vzorkování`, `SETS`, `RETS`, `pretrigger`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 20)*

**Co znamená pojem slepá doba osciloskopu a jak ji řeší moderní přístroje typu DPO?**

<details><summary>Nápověda</summary>

Uveďte vzorec pro zachycený podíl času a princip digitálního fosforu.

</details>

<details><summary>Vzorová odpověď</summary>

Slepá doba je časový interval mezi dvěma po sobě jdoucími akvizicemi, kdy digitální osciloskop ukládá a zpracovává data z paměti a vstupní signál vůbec nesleduje. Zachycený podíl času je dán součinem obnovovací rychlosti a doby záznamu (R_wfm · T_záz), takže pomalý DSO může být slepý i více než 99 % času a vzácný glitch přehlédne. Přístroje DPO a moderní osciloskopy s rychlou akvizicí zpracovávají data paralelně s využitím digitálního fosforu (databáze četnosti výskytu zobrazované jasem nebo barvou) a dosahují obnovovacích rychlostí přes 125 000 až >4,5 mil. wfm/s, čímž slepou dobu drasticky zkracují.

**Klíčové pojmy:** `slepá doba`, `obnovovací rychlost`, `DPO`, `digitální fosfor`

</details>

### Otázka 6 `[Chyták]` *(zdroj: 11. Osciloskopy.pdf, s. 26)*

**Potřebujete změřit dobu náběhu hrany digitálního signálu o taktovací frekvenci 10 MHz, přičemž hrany mají dobu náběhu t_r,sig = 2 ns. Stačí osciloskop se šířkou pásma 50 MHz? Odpověď zdůvodněte výpočtem.**

<details><summary>Nápověda</summary>

U digitálního signálu nerozhoduje taktovací frekvence, ale strmost hrany a f_knee.

</details>

<details><summary>Vzorová odpověď</summary>

Osciloskop se šířkou pásma 50 MHz zdaleka nestačí. U digitálních signálů neurčuje potřebnou šířku pásma hodinová frekvence (10 MHz), ale strmost hrany: nejvyšší významná frekvence hrany je f_knee ≈ 0,5 / t_r,sig = 0,5 / 2 ns = 250 MHz. Navíc vlastní doba náběhu 50MHz osciloskopu je t_r,osc ≈ 0,35 / 50 MHz = 7 ns, takže naměřená doba náběhu by byla t_r,měř ≈ √(2² + 7²) ≈ 7,28 ns místo skutečných 2 ns. Pro věrné měření má být osciloskop 3–5× rychlejší než hrana (t_r,osc ≤ 0,4–0,67 ns, tedy B v řádu stovek MHz až nad 500 MHz).

**Klíčové pojmy:** `doba náběhu`, `šířka pásma`, `f_knee`, `strmost hrany`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 31)*

**Jak se provádí nízkofrekvenční kompenzace pasivní sondy 10:1 a jak se na obrazovce projeví nesprávné nastavení?**

<details><summary>Nápověda</summary>

Uveďte podmínku časových konstant větví děliče a zdroj zkušebního signálu.

</details>

<details><summary>Vzorová odpověď</summary>

Kompenzace pasivní sondy 10:1 vyrovnává časové konstanty větve v hrotu sondy (R₁ = 9 MΩ ‖ C₁) a vstupní větve osciloskopu včetně kabelu a trimru (R₂ = 1 MΩ ‖ C₂), aby platila podmínka R₁ · C₁ = R₂ · C₂ a přenos děliče k = 0,1 byl kmitočtově nezávislý. Hrot sondy připojíme na vestavěný kalibrátor osciloskopu (obdélník ≈ 1 kHz) a kompenzačním trimrem nastavíme dokonale rovnou střechu impulzu. Podkompenzovaná sonda hrany zaobluje, zatímco překompenzovaná sonda vytváří na hraně překmit; kontrolu je nutné provést po každém přepojení na jiný kanál nebo přístroj.

**Klíčové pojmy:** `kompenzace sondy`, `časová konstanta`, `kalibrátor`, `podkompenzace`, `překompenzace`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 33)*

**Proč na vysokých frekvencích nestačí pasivní sonda 10:1 se vstupním odporem 10 MΩ, i když odpor zdroje R_s je jen 1 kΩ, a jakou sondu zvolit místo ní?**

<details><summary>Nápověda</summary>

Spočítejte vliv vstupní kapacity sondy C_p = 10 pF na reaktanci a mezní frekvenci dolní propusti.

</details>

<details><summary>Vzorová odpověď</summary>

S rostoucí frekvencí klesá kapacitní reaktance vstupní kapacity sondy podle vztahu X_C = 1 / (2π · f · C_p), takže u pasivní sondy s C_p = 10 pF činí při 10 MHz už jen ≈ 1,6 kΩ a při 100 MHz pouhých ≈ 160 Ω — odpor 10 MΩ tedy přestává hrát roli. Navíc tato kapacita tvoří s výstupním odporem zdroje R_s = 1 kΩ dolní propust o mezní frekvenci f_h = 1 / (2π · R_s · C_p) ≈ 16 MHz, což je hluboko pod deklarovanou šířkou pásma sondy. Pro rychlé hrany a vysokoimpedanční uzly proto používáme aktivní sondu s FET zesilovačem v hrotu, která má C_in < 1 pF (10× větší reaktanci).

**Klíčové pojmy:** `kapacitní reaktance`, `dolní propust`, `zatížení obvodu`, `aktivní sonda`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 11. Osciloskopy.pdf, s. 36)*

**Proč při měření síťového nebo plovoucího napětí nesmíte připojit zemnicí svorku pasivní sondy na fázový či jiný než zemní potenciál a proč je nepřípustné odpojit ochranný vodič PE osciloskopu?**

<details><summary>Nápověda</summary>

Zaměřte se na vnitřní propojení stínění sondy a na důsledky obou chyb.

</details>

<details><summary>Vzorová odpověď</summary>

Zemnicí svorka pasivní sondy je přes stínění koaxiálního kabelu a kovovou kostru stolního osciloskopu vodivě spojena s ochranným vodičem PE rozvodné sítě. Připojení svorky na bod s jiným než nulovým potenciálem (např. na fázi) tak vyvolá přímý zkrat přes vodič PE a může poškodit obvod i přístroj. Odpojení ochranného vodiče PE (odpojovacím adaptérem) je životně nebezpečné, protože kostra osciloskopu i stínění všech připojených sond se dostanou na měřené nebezpečné napětí. Plovoucí napětí proto měříme diferenciální sondou nebo osciloskopem s galvanicky izolovanými vstupy.

**Klíčové pojmy:** `ochranný vodič PE`, `zemnicí svorka`, `diferenciální sonda`, `plovoucí napětí`

</details>

### Otázka 10 `[Základ]` *(zdroj: 11. Osciloskopy.pdf, s. 37)*

**Porovnejte tři typy proudových sond (proudový transformátor, Hallova sonda, Rogowského cívka) z hlediska principu a schopnosti měřit stejnosměrný proud.**

<details><summary>Nápověda</summary>

Která sonda vyžaduje odmagnetování a která externí integrátor?

</details>

<details><summary>Vzorová odpověď</summary>

Proudový transformátor je pasivní sonda s vinutím na feritovém jádře, která měří pouze střídavý proud (AC) a pod dolní mezní frekvencí její výstup klesá. Hallova sonda kombinuje Hallův senzor (pro DC a nízké frekvence) s vestavěným transformátorem (pro vyšší frekvence do desítek až stovek MHz), takže měří DC i AC, ale před měřením ji musíme vynulovat a odmagnetovat (degauss). Rogowského cívka je ohebná cívka se vzduchovým jádrem, která se nesaturuje a hodí se pro velké střídavé proudy; protože indukuje napětí u(t) = M · di/dt, vyžaduje integrátor a stejnosměrný proud DC neměří.

**Klíčové pojmy:** `proudový transformátor`, `Hallova sonda`, `Rogowského cívka`, `degauss`, `integrátor`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jaký je obvyklý počet dílků rastru osciloskopu (vodorovně × svisle)? *(s. 3)*

- A) 10 × 8 dílků
- B) 8 × 10 dílků
- C) 12 × 8 dílků
- D) 10 × 10 dílků

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 10 × 8 dílků  
Rastr osciloskopu má obvykle 10 vodorovných dílků (osa X, čas v s/div) a 8 svislých dílků (osa Y, napětí ve V/div).

</details>

**2. [Základ]** Který typ osciloskopu kombinuje analogové kanály s 8 až 16 logickými kanály a umožňuje dekódování sběrnic (I²C, SPI, UART, CAN)? *(s. 4)*

- A) ART (analogový osciloskop)
- B) MSO (Mixed Signal Oscilloscope)
- C) Vzorkovací (sampling) osciloskop
- D) DPO bez digitálních vstupů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) MSO (Mixed Signal Oscilloscope)  
MSO (osciloskop se smíšenými signály) rozšiřuje DSO o 8 až 16 logických kanálů a dekódování digitálních sběrnic.

</details>

**3. [Zkouška]** Jak se změní jas a citlivost S klasické CRT obrazovky analogového osciloskopu při zvýšení urychlovacího napětí U_a? *(s. 6)*

- A) Jas i citlivost S se zvýší
- B) Jas klesne a citlivost S se zvýší
- C) Jas se zvýší, ale citlivost S se sníží
- D) Urychlovací napětí U_a na citlivost S nemá vliv

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Jas se zvýší, ale citlivost S se sníží  
Podle vztahu S = (l · L) / (2 · d · U_a) vyšší urychlovací napětí U_a zvyšuje jas stopy, ale nepřímo úměrně snižuje vychylovací citlivost S.

</details>

**4. [Zkouška]** Jaký je hlavní účel zpožďovacího vedení v kanálu Y analogového osciloskopu? *(s. 7)*

- A) Umožnit zobrazení i samotné hrany signálu, která spuštění vyvolala
- B) Potlačit zpětný běh paprsku pily
- C) Zvýšit urychlovací napětí obrazovky
- D) Oddělit stejnosměrnou složku signálu (vazba AC)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Umožnit zobrazení i samotné hrany signálu, která spuštění vyvolala  
Zpožďovací vedení zpozdí signál před koncovým zesilovačem Y, aby se spouštěcí obvod a pila stihly rozběhnout a zobrazila se i spouštěcí hrana.

</details>

**5. [Zkouška]** V režimu X-Y přivedeme dva sinusové signály stejné frekvence a získáme elipsu s maximální výchylkou y_m = 4 dílky a průsečíkem s osou Y v bodě y_0 = 2 dílky. Jaký je fázový posun φ? *(s. 8)*

- A) 0°
- B) 45°
- C) 60°
- D) 30°

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 30°  
Ze vztahu sin(φ) = y_0 / y_m = 2 / 4 = 0,5 vychází fázový posun φ = 30°.

</details>

**6. [Chyták]** Vzorkujeme-li sinusový signál o frekvenci f = 9 MHz vzorkovací frekvencí f_s = 10 MSa/s, jakou zdánlivou frekvenci (alias) zobrazí digitální osciloskop? *(s. 14)*

- A) 1 MHz
- B) 9 MHz
- C) 4,5 MHz
- D) 19 MHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 1 MHz  
Nyquistova podmínka je porušena (10 MSa/s není > 18 MHz); f_alias = |f − k · f_s| = |9 − 1 · 10| MHz = 1 MHz.

</details>

**7. [Zkouška]** Jakou minimální vzorkovací rychlost f_s doporučuje přednáška v praxi při použití rekonstrukční interpolace sin(x)/x? *(s. 14)*

- A) f_s ≥ 1,2 · B
- B) Stačí f_s = B
- C) f_s ≥ 20 · B
- D) f_s ≥ 2,5 · B

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) f_s ≥ 2,5 · B  
Prakticky se pro interpolaci sin(x)/x vyžaduje f_s ≥ 2,5 · B (zatímco pro lineární interpolaci zhruba 10 · B).

</details>

**8. [Zkouška]** Jaký je hlavní rozdíl mezi sekvenčním (SETS) a náhodným (RETS) ekvivalentním vzorkováním? *(s. 16)*

- A) SETS funguje i pro jednorázové děje, RETS jen pro periodické
- B) RETS dokáže bez zpožďovací linky zobrazit pretrigger a měří čas náhodných vzorků vůči spouštění
- C) SETS má vždy nižší ekvivalentní vzorkovací frekvenci než reálný čas
- D) RETS nepotřebuje spouštění (trigger)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) RETS dokáže bez zpožďovací linky zobrazit pretrigger a měří čas náhodných vzorků vůči spouštění  
RETS vzorkuje v náhodných okamžicích a měří jejich čas vůči spouštění, takže na rozdíl od SETS vidí i děj před spuštěním (pretrigger) bez zpožďovací linky.

</details>

**9. [Chyták]** Osciloskop má pevnou délku záznamu N_záz = 10 kpts (10 000 vzorků) a 10 vodorovných dílků. Jaká bude vzorkovací rychlost f_s při nastavení časové základny na 1 ms/div? *(s. 17)*

- A) 1 GSa/s
- B) 10 MSa/s
- C) 1 MSa/s
- D) 100 kSa/s

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1 MSa/s  
Celková doba záznamu je T_záz = 10 dílků × 1 ms/div = 10 ms. Vzorkovací rychlost je pak f_s = N_záz / T_záz = 10 000 / 0,01 s = 1 MSa/s.

</details>

**10. [Základ]** Kolik kvantizačních úrovní rozliší 12bitový A/D převodník oproti 8bitovému? *(s. 18)*

- A) 1 024 úrovní (4× jemnější)
- B) 4 096 úrovní (16× jemnější než 256 úrovní u 8 bitů)
- C) 2 048 úrovní (8× jemnější)
- D) 65 536 úrovní (256× jemnější)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 4 096 úrovní (16× jemnější než 256 úrovní u 8 bitů)  
2¹² = 4 096 úrovní, což je oproti 2⁸ = 256 úrovním 16× jemnější kvantizační krok.

</details>

**11. [Zkouška]** Který režim akvizice slouží k zachycení úzkých napěťových špiček (glitchů) i při pomalé časové základně s/div? *(s. 20)*

- A) Sample
- B) Average
- C) High-Res
- D) Peak detect

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Peak detect  
Režim Peak detect ukládá minimální a maximální hodnotu z každého vzorkovacího intervalu, takže zachytí úzké špičky i při pomalé časové základně.

</details>

**12. [Zkouška]** Jaké frekvenční rozlišení Δf získáme u spektrální analýzy FFT při celkové době záznamu T_záz = 10 ms? *(s. 21)*

- A) 10 Hz
- B) 100 Hz
- C) 1 kHz
- D) Závisí pouze na počtu kanálů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 100 Hz  
Frekvenční rozlišení spektra je Δf = 1 / T_záz = 1 / 0,01 s = 100 Hz.

</details>

**13. [Základ]** Jakou chybu amplitudy vykazuje osciloskop (model 1. řádu) při měření sinusového signálu o frekvenci rovné přesně jeho šířce pásma (f = B)? *(s. 25)*

- A) −29,3 % (−3 dB)
- B) −50 % (−6 dB)
- C) −10,6 % (−1 dB)
- D) −5,1 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) −29,3 % (−3 dB)  
Šířka pásma B je definována poklesem o 3 dB (na 1/√2 ≈ 0,707násobek), což odpovídá amplitudové chybě −29,3 %.

</details>

**14. [Zkouška]** Jaká je přibližná vlastní doba náběhu t_r osciloskopu s Gaussovou odezvou a šířkou pásma B = 100 MHz? *(s. 26)*

- A) 0,35 ns
- B) 10 ns
- C) 3,5 ns
- D) 5 ns

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 3,5 ns  
Pro Gaussovu odezvu platí t_r ≈ 0,35 / B = 0,35 / 100 MHz = 3,5 ns.

</details>

**15. [Zkouška]** Jak se na obrazovce projeví podkompenzovaná pasivní sonda 10:1 připojená na kalibrační obdélníkový signál ≈ 1 kHz? *(s. 31)*

- A) Hrany budou mít výrazný překmit nahoru
- B) Hrany budou zaoblené (střecha klesá směrem k hraně)
- C) Střecha bude dokonale rovná, jen s 10× menší amplitudou
- D) Obraz zmizí vlivem AC vazby

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Hrany budou zaoblené (střecha klesá směrem k hraně)  
Podkompenzace zaobluje náběžné i sestupné hrany obdélníkového signálu, zatímco překompenzace způsobuje překmit.

</details>

**16. [Chyták]** Běžný zemnicí vodič sondy s krokosvorkou dlouhý 15 cm (L ≈ 150 nH) tvoří s kapacitou hrotu C = 10 pF sériový rezonanční obvod. Kolem jaké frekvence f_r se objeví falešné zákmity? *(s. 34)*

- A) ≈ 13 MHz
- B) ≈ 1,3 GHz
- C) ≈ 50 Hz
- D) ≈ 130 MHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) ≈ 130 MHz  
Rezonanční frekvence je f_r = 1 / (2π · √(L · C)) = 1 / (2π · √(150·10⁻⁹ · 10·10⁻¹²)) ≈ 130 MHz.

</details>

**17. [Zkouška]** Který typ proudové sondy vyžaduje před měřením vynulování a odmagnetování (degauss) a měří stejnosměrný i střídavý proud? *(s. 37)*

- A) Hallova sonda
- B) Proudový transformátor
- C) Rogowského cívka
- D) Odporová vf sonda 50 Ω

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Hallova sonda  
Hallova sonda kombinuje Hallův senzor (DC a nízké f) s transformátorem (vyšší f) a před měřením se nuluje a odmagnetovává (degauss).

</details>

**18. [Základ]** Do jaké kategorie měření CAT dle normy IEC 61010-031 spadá pevná instalace budovy (rozvaděče, motory, frekvenční měniče)? *(s. 42)*

- A) CAT I
- B) CAT II
- C) CAT III
- D) CAT IV

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) CAT III  
CAT III je určena pro pevnou instalaci budovy (rozvaděče, motory, frekvenční měniče). CAT II platí pro spotřebiče do zásuvky a CAT IV pro přívod instalace.

</details>

**19. [Základ]** Vstupní impedance osciloskopu 50 Ω je určena pro vysokofrekvenční měření bez odrazů na koaxiálním kabelu, ale snese jen malé napětí (typicky jednotky V RMS). *(s. 24)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Vstup 50 Ω přizpůsobuje koaxiální vedení, čímž brání odrazům, ale silně zatěžuje zdroj a je výkonově omezen jen na jednotky V RMS.

</details>

**20. [Zkouška]** Režim spouštění Auto kreslí záznam na obrazovku pouze tehdy, když signál projde nastavenou spouštěcí úrovní. *(s. 19)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Naopak — režim Auto kreslí i bez splnění podmínky spouštění (vhodné při hledání signálu); pouze po spuštění kreslí režim Normal.

</details>

**21. [Chyták]** Interpolace sin(x)/x dokáže u digitálního osciloskopu spolehlivě opravit aliasovaný signál, pokud se správně nastaví vyhlazování. *(s. 15)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Interpolace jen doplňuje body mezi vzorky a nepřidává žádnou novou informaci; při porušení Nyquistovy podmínky (aliasingu) vytváří interpolace sin(x)/x falešné zákmity.

</details>

**22. [Zkouška]** Maximální vzorkovací rychlost uvedená v datovém listu osciloskopu se při zapnutí více kanálů často dělí mezi zapnuté kanály. *(s. 27)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Osciloskopy často sdílejí (prokládají) A/D převodníky a paměť mezi kanály, takže při zapnutí všech 4 kanálů může f_s klesnout např. na polovinu.

</details>

**23. [Chyták]** Sonda s označením CAT II 1000 V je z hlediska odolnosti proti přechodovým jevům rovnocenná sondě s označením CAT III 1000 V. *(s. 42)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Kategorie CAT podle IEC 61010-031 vyjadřuje energii přechodového jevu, kterou izolace vydrží — vyšší kategorie CAT znamená mnohem větší energii, takže CAT II 1000 V ≠ CAT III 1000 V.

</details>

**24. [Základ]** Rogowského cívka má vzduchové jádro, díky čemuž se nesaturuje při velkých proudech, ale pro získání průběhu proudu vyžaduje integrátor a neměří stejnosměrný proud. *(s. 37)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Na výstupu Rogowského cívky vzniká napětí u(t) = M · di/dt úměrné derivaci proudu, proto je nutný integrátor a DC proud neměří.

</details>

**25. [Základ]** Podmínka správné nízkofrekvenční kompenzace pasivní sondy 10:1 vyžaduje rovnost časových konstant obou větví děliče: R₁ · C₁ = ___. *(s. 31)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** R₂ · C₂  
Obě větve děliče (v hrotu sondy R₁ ‖ C₁ a na vstupu osciloskopu R₂ ‖ C₂) musí mít stejnou časovou konstantu R₁ · C₁ = R₂ · C₂, aby poměr dělení platil pro DC i VF.

</details>

**26. [Základ]** Efektivní počet bitů A/D převodníku osciloskopu, který je vlivem šumu a zkreslení vždy nižší než nominální rozlišení N, se označuje zkratkou ___. *(s. 18)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** ENOB  
ENOB (Effective Number Of Bits) udává skutečné efektivní rozlišení snížené šumem a zkreslením a s rostoucí frekvencí klesá.

</details>

**27. [Základ]** Vstupní odpor pasivní sondy 10:1 připojené ke standardnímu 1MΩ vstupu osciloskopu činí ___ MΩ. *(s. 30)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 10  
V hrotu sondy 10:1 je sériový odpor R₁ = 9 MΩ, který se sčítá se vstupním odporem osciloskopu R₂ = 1 MΩ na celkových R_in = 10 MΩ.

</details>

**28. [Zkouška]** Při zapnutí vazby ___ u nízkofrekvenčního obdélníkového signálu se projeví horní propust vstupního obvodu a střecha impulzu bude skloněná. *(s. 24)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** AC  
Vazba AC vloží do cesty signálu vazební kondenzátor C_v, který se vstupním odporem R_in tvoří horní propust s mezní frekvencí f_c = 1 / (2π · R_in · C_v).

</details>

**29. [Zkouška]** Vstupní kapacita aktivní sondy se zesilovačem FET umístěným přímo v hrotu je menší než ___ pF. *(s. 35)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1  
FET zesilovač v hrotu odděluje měřený obvod od kapacity koaxiálního kabelu, takže vstupní kapacita aktivní sondy klesá pod 1 pF.

</details>

**30. [Chyták]** Pokud v automatických měřeních potřebujeme určit čistou amplitudu impulzu bez vlivu zákmitů a šumu, použijeme místo V_pp veličinu ___ = V_top − V_base. *(s. 22)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** V_amp  
V_pp = V_max − V_min zahrnuje překmity i šum, zatímco V_amp = V_top − V_base je užitečná amplituda určená ze dvou nejčastějších ustálených úrovní histogramu.

</details>
