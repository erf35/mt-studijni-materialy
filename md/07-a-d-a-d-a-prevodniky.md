# MT 7 — Zpracování analogových a číslicových signálů, A/D a D/A převodníky

> **Zdroje:** 07. AD-DA převodníky.pdf  
> **Klíčová slova:** A/D převodník, D/A převodník, Vzorkování a aliasing, Kvantování a dithering, SNR, SINAD a ENOB, Flash, Pipeline a SAR, Sigma-delta a dvojí integrace, R-2R a PWM DAC

Přednáška pokrývá kompletní řetězec převodu mezi spojitým analogovým světem a číslicovým zpracováním pomocí A/D (ADC) a D/A (DAC) převodníků. Podrobně rozebírá vzorkování, Nyquistův–Shannonův teorém, vznik aliasingu, kvantizaci, dithering a statistický model kvantizačního šumu včetně metrik SNR, SINAD a ENOB. Závěrečná část systematicky srovnává hlavní architektury A/D převodníků (Flash, kaskádní, SAR, dvojí integrace, U/f, Σ–Δ) i D/A převodníků (binárně vážený, R–2R, rezistorový řetězec, kapacitní, proudový a PWM).

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Analogový vs. číslicový signál a úloha filtrů v řetězci
  - 2. 2. Vzorkování, Nyquistův–Shannonův teorém a aliasing
  - 3. 3. Kvantování, kvantizační chyba a dithering
  - 4. 4. Statistický model kvantizačního šumu, SNR, SINAD a ENOB
  - 5. 5. Architektury A/D převodníků: Flash, Pipeline a SAR
  - 6. 6. Integrační, U/f a Sigma-delta (Σ–Δ) A/D převodníky
  - 7. 7. D/A převodníky (DAC) – ideální model a architektury
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Analogový vs. číslicový signál a úloha filtrů v řetězci

- **Analogový signál**: je spojitý v čase i v hodnotách – je definován v libovolném okamžiku a může nabývat libovolné hodnoty.

- **Číslicový signál**: je diskrétní v čase i v hodnotách – nabývá pouze určitého konečného souboru úrovní, a to jen v daných vzorkovacích okamžicích.

- **A/D převodník (ADC) při měření**: senzor poskytuje spojitý signál, blok úpravy signálu jej zesílí a přizpůsobí a ADC jej převede na binární číslo pro zobrazení, uložení a vyhodnocení v počítači.

- **D/A převodník (DAC) při řízení**: počítač nebo PLC vypočítá požadovanou číselnou hodnotu, DAC ji převede na analogové napětí či proud a výstupní obvod signál zesílí pro řízení akčního členu.

- **Antialiasingový filtr (před ADC)**: omezuje frekvenční pásmo vstupního signálu a potlačuje složky nad Nyquistovou mezí, které by se při vzorkování promítly do měřeného pásma.

- **Rekonstrukční filtr (za DAC)**: vyhlazuje schodovitý výstup s podržením a potlačuje nežádoucí vysokofrekvenční spektrální složky vzniklé při D/A převodu.

> [!IMPORTANT] **Dva filtry v převodním řetězci**
> Před ADC patří antialiasingový filtr (ochrana před záměnou frekvencí před samotným vzorkováním), za DAC patří rekonstrukční filtr (vyhlazení výstupu s podržením). Záměna jejich umístění nebo vynechání antialiasingového filtru je častou zkouškovou otázkou.

### 1.2 2. Vzorkování, Nyquistův–Shannonův teorém a aliasing

- **Tři kroky A/D převodu**: vzorkování (odečet hodnoty každých T_s sekund – omezuje rozlišení v čase), kvantování (přiřazení nejbližší diskrétní úrovně – omezuje rozlišení hodnoty) a kódování (zápis čísla úrovně jako binárního slova).

- **Základní parametry vzorkování**: vzorkovací perioda T_s [s], vzorkovací frekvence f_s = 1 / T_s [Hz] a nejvyšší frekvence vstupního signálu f_max [Hz].

- **Obvod vzorkování s podržením (S/H)**: ve fázi sledování (Track) je spínač S sepnutý a napětí na paměťovém kondenzátoru C_h sleduje vstup; ve fázi podržení (Hold) se spínač rozepne a C_h uchová konstantní napětí po dobu převodu, přičemž bufer odděluje kondenzátor od zátěže.

- **Nyquistův–Shannonův (Shannonův–Kotelnikovův) teorém**: pro ideální rekonstrukci signálu bez ztráty informace musí platit f_s > 2·f_max; polovina vzorkovací frekvence f_N = f_s / 2 se nazývá Nyquistova frekvence a tvoří horní mez pásma bez aliasingu.

- **Aliasing (záměna frekvencí)**: při nedostatečném f_s < 2·f_max se periodické kopie spektra Y_s(f) = (1/T_s)·Σ Y(f − m·f_s) překrývají a vysokofrekvenční složky se jeví jako nižší kmitočty (např. signál 8 Hz vzorkovaný f_s = 10 Hz nelze odlišit od 2 Hz; nebo f = 0,95·f_s se jeví jako 0,05·f_s).

- **Časový a prostorový aliasing mimo elektro**: ve videu se projevuje zdánlivým zastavením či opačným otáčením vrtule nebo kola; v optice vzniká moiré efekt, pokud počet bodů snímače na délkovou jednotku není alespoň dvojnásobkem počtu promítaných čar.

- **Matematický model ideálního vzorkování**: spojitý signál y(t) násobíme sledem Diracových impulzů i(t) = Σ δ(t − k·T_s), čímž vzniká vážený sled y_s(t) = Σ y(k·T_s)·δ(t − k·T_s) s periodickým spektrem.

**Příklady vzorkovacích frekvencí f_s a period T_s v současné praxi (str. 13)**

| Vzorkovací frekvence f_s / perioda T_s | Oblast použití a příklad |
| --- | --- |
| 1 Hz / 1 s | Teplota a vlhkost v IoT (režim měření 1× za sekundu) |
| 125 Hz až 8 kHz / 8 ms až 125 μs | Záznam EKG (rozsah výstupních datových rychlostí) |
| 48 kHz / ≈ 20,83 μs | Digitální záznam zvuku |
| 96 kHz / ≈ 10,42 μs | Digitální záznam zvuku s vyšší vzorkovací frekvencí |
| Max. 1,25 GHz / min. 0,8 ns | Měření rychlých elektrických průběhů (např. osciloskop RIGOL DHO800, 1,25 GSa/s) |

> [!WARNING] **Aliasing po vzorkování už nelze opravit**
> Jakmile dojde k podvzorkování bez předchozího omezení pásma, vysokofrekvenční a nízkofrekvenční vzorky jsou totožné (např. 8 Hz a 2 Hz při f_s = 10 Hz). Žádný digitální filtr po ADC je už nedokáže rozdělit – v praxi je nutná rezerva ve f_s a analogový antialiasingový filtr před vzorkováním.

### 1.3 3. Kvantování, kvantizační chyba a dithering

- **Rozpětí vstupu (FSR) a kódy**: rozsah E = U_max − U_min (např. pro bipolární rozsah −5 V až +5 V je E = 10 V); n-bitový ADC rozlišuje 2^n výstupních kódů od 0 do 2^n − 1.

- **Kvantizační krok Q (1 LSB)**: standardně definován jako šířka intervalu Q = E / 2^n; pokud rozpětí E spojuje přímo první a poslední z 2^n reprezentovaných úrovní, leží mezi nimi 2^n − 1 rozestupů a platí Q = E / (2^n − 1).

- **Řádová změna kroku s počtem bitů (příklad pro E = 8 V)**: 3bitový ADC má Q = 8/(2³−1) ≈ 1,142 V (resp. 8/8 = 1 V), 8bitový 31 mV, 16bitový 120 μV a 24bitový 477 nV.

- **Kvantizační chyba e_Q**: rozdíl mezi kvantovanou a původní hodnotou e_Q[n] = x_Q[n] − x[n]; pro ideální rovnoměrný ADC se zaokrouhlováním a bez přebuzení leží v mezích e_Q(MAX) = ±Q/2.

- **Dithering**: záměrné přidání vhodného šumu (např. Gaussův šum se střední hodnotou 0 a σ = 0,5·Q) k signálu před kvantováním, čímž se rozptýlí systematické projevy kvantování (např. pruhování v obraze při redukci z 8 na 2 bity).

- **Zlepšení rozlišení průměrováním**: samotný dithering počet bitů ADC nezvyšuje a zhoršuje šum jednotlivých vzorků, ale v kombinaci s průměrováním nebo dolní propustí umožňuje zpřesnit odhad pomalého signálu i pod 1 LSB (za cenu zpoždění a omezení pásma).

> [!TIP] **Kdy dává dithering smysl**
> Dithering se uplatňuje hlavně u pomalých měření a při následném průměrování či filtraci. Pozor na chyták: počet bitů ADC se ditheringem nemění a jednotlivé vzorky před průměrováním mají šum vyšší.

### 1.4 4. Statistický model kvantizačního šumu, SNR, SINAD a ENOB

- **Statistický model chyby**: při vhodném buzení bez přebuzení se kvantizační chyba e_Q modeluje jako náhodná veličina s rovnoměrnou hustotou pravděpodobnosti p(e_Q) = 1/Q na intervalu ⟨−Q/2, Q/2) a nulovou střední hodnotou.

- **Rozptyl a efektivní hodnota kvantizačního šumu**: integrací e_Q²·p(e_Q) dostáváme rozptyl σ²(e_Q) = Q² / 12 [V²] a efektivní hodnotu napětí kvantizačního šumu U_eQ(RMS) = Q / √12.

- **Ideální odstup signál/šum (SNR)**: pro plnorozsahový sinusový signál s amplitudou U_MAX = E/2 = 2^(n−1)·Q a U_SIG(RMS) = U_MAX / √2 vychází SNR_dB = 20·log₁₀(U_SIG(RMS) / U_QN(RMS)) = 6,02·n + 1,76 dB.

- **Vliv reálného šumu obvodů**: kromě kvantizace omezuje ADC také tepelný, výstřelový a 1/f šum; u nekorelovaných složek sčítáme kvadráty efektivních napětí: SNR_dB = 20·log₁₀(U_SIG / √(U_QN² + U_EN²)). Je-li U_EN = 100·U_QN, klesne SNR přibližně o 40 dB.

- **SINAD a efektivní počet bitů ENOB**: zatímco SNR harmonické zkreslení vynechává, SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)) dává do poměru výkon základní složky k součtu výkonů šumu i zkreslení; z něj se určuje reálná jakost převodníku ENOB = (SINAD_dB − 1,76) / 6,02.

> [!IMPORTANT] **SNR vs. SINAD a ENOB**
> Ideální vzorec 6,02·n + 1,76 platí jen pro plnorozsahovou sinusovku bez šumu obvodů a bez harmonického zkreslení. V praxi kvalitu převodníku vyjadřuje ENOB vypočtené ze SINAD (zahrnuje šum P_N i zkreslení P_D), které bývá nižší než jmenovitý počet bitů n.

### 1.5 5. Architektury A/D převodníků: Flash, Pipeline a SAR

- **Paralelní (Flash) ADC**: všechny komparátory pracují současně; pro n bitů potřebuje odporový dělič a m = 2^n − 1 komparátorů s prahy U_k = k·U_ref/2^n; kodér převádí teploměrový kód na binární slovo. Dosahuje rychlostí GS/s, ale má typicky jen 6–8 bitů kvůli exponenciálnímu růstu plochy a spotřeby (osciloskopy, radary).

- **Kaskádní (Pipeline) ADC**: převod je rozdělen do stupňů (např. 6 + 6 bitů); první stupeň určí horních 6 bitů (MSB), interní DAC rekonstruuje hrubý odhad U_DAC, odečtením vznikne reziduum U_r = U_in − U_DAC, které se zesílí 2⁶ = 64× a předá dalšímu stupni pro dolních 6 bitů (LSB).

- **Latence vs. propustnost kaskádního ADC**: po počátečním zpoždění několika taktů vydává kaskádní převodník každý hodinový takt jeden kompletní výsledek (typicky 8–16 bitů, desítky MS/s až GS/s).

- **A/D převodník s postupnou aproximací (SAR)**: provádí binární hledání od MSB k LSB pomocí jednoho komparátoru, S/H obvodu, interního DAC a registru SAR; pro n bitů vyžaduje přesně n porovnání.

- **Princip rozhodování SAR**: zkoušený bit se nastaví na 1; je-li U_DAC ≤ U_in, bit zůstane 1, jinak se vynuluje a testuje se nižší bit (např. pro U_in = 0,66·U_ref u 4bitového SAR: 1000 → 1100 (0) → 1010 → 1011 (0), výsledek 1010₂ = 10). Běžně 12–20 (až 24) bitů, kS/s až desítky MS/s, nízká latence.

### 1.6 6. Integrační, U/f a Sigma-delta (Σ–Δ) A/D převodníky

- **Integrační ADC s dvojí integrací (Dual Slope)**: převádí napětí nejprve na čas a pak na počet impulzů ve třech fázích: (1) vynulování kondenzátoru C spínačem S₀, (2) integrace vstupu U_in > 0 po pevnou dobu T₁, (3) připojení opačné reference −U_ref a měření doby návratu na nulu T₂ = T₁·(U_in / U_ref) čítačem s kmitočtem hodin f_H (N = f_H·T₂).

- **Výhody dvojí integrace**: hodnoty R a C jsou v obou fázích stejné, takže se ve výsledném poměru vykrátí a neovlivní přesnost; při vhodné volbě T₁ (násobek periody sítě) účinně potlačuje rušení 50/60 Hz (digitální multimetry).

- **Převodník U/f s čítačem**: převádí vstupní napětí na kmitočet pulzů f = k·U_in (k [Hz/V]) a čítač sčítá pulzy po dobu měření T_m: N ≈ k·U_in·T_m (při proměnném vstupu měří průměr za T_m). Pulzní výstup usnadňuje galvanické oddělení a telemetrii.

- **Sigma-delta (Σ–Δ) modulátor**: pracuje s vysokým převzorkováním a zpětnou vazbou tvořenou rozdílovým členem, integrátorem, komparátorem a 1bitovým DAC (±U_ref); smyčka vyrovnává dlouhodobý průměr a produkuje rychlý tok bitů 0 a 1 (U_in ≈ (2p − 1)·U_ref, kde p je podíl jedniček).

- **Tvarování šumu a decimace v Σ–Δ ADC**: integrátor ve zpětné vazbě potlačuje kvantizační šum v užitečném pásmu signálu a přesouvá jej na vyšší frekvence (noise shaping); digitální dolní propust pak mimopásmový šum odstraní a decimace sníží datový tok na f_out = f_mod / M (běžně 16–24 bitů, až 32 bitů, pro zvuk, váhy a pomalé snímače).

**Souhrnné srovnání hlavních architektur A/D převodníků (str. 52–53)**

| Architektura ADC | Rozlišení [bit] | Rychlost | Klíčová vlastnost / omezení | Typické použití |
| --- | --- | --- | --- | --- |
| Paralelní (Flash) | Obvykle 6–8 | Řádově GS/s | 2^n − 1 komparátorů, velká plocha a spotřeba | Osciloskopy, radary, rychlé spoje |
| Kaskádní (Pipeline) | Obvykle 8–16 | Desítky MS/s až GS/s | Počáteční zpoždění více taktů, nároky na hodiny | Komunikační a radarové přijímače |
| Aproximační (SAR) | Běžně 12–20 (až 24) | kS/s až desítky MS/s | Nízká latence, 1 komparátor, n kroků na převod | Řízení motorů, automatizace, DAQ moduly |
| Sigma-delta (Σ–Δ) | Běžně 16–24 (až 32) | Jednotky S/s až MS/s | Tvarování šumu, filtr tlumí šum za cenu zpoždění | Zvuk, váhy, teplota a tlak |
| U/f s čítačem | Dáno T_m a f | Přibližně 1 / T_m | Průměrování za T_m, omezuje linearita a drift | Telemetrie, galvanicky oddělený přenos |
| Dvojí integrace | Dáno čítačem a T₁ | Nízká | Vykrácení R, C; potlačení 50/60 Hz při vhodné T₁ | Digitální multimetry, panelové voltmetry |

### 1.7 7. D/A převodníky (DAC) – ideální model a architektury

- **Klasifikace a ideální model**: DAC dělíme na Nyquistovské (1 vzorek = 1 číslo, rychlé, vyžadují přesné součástky) a převzorkovací (Σ–Δ, PWM); dále podle výstupu (napěťový/proudový, unipolární/bipolární) a rozhraní (paralelní nebo sériové SPI, I²C). Pro nezáporný výstup platí U_out = U_ref · (D / 2^n), kde krok 1 LSB je q = U_ref / 2^n a maximum činí U_ref − q.

- **Binárně vážený DAC**: větve s odpory R, 2R, 4R… vedou proudy v poměru 4 : 2 : 1 do invertujícího sčítače s OZ (U_out = −U_ref·(R_f/R)·(B₂ + B₁/2 + B₀/4)); pro více bitů vyžaduje neprakticky velký rozsah přesně sladěných odporů.

- **DAC s příčkovou strukturou R–2R**: síť využívá bez ohledu na počet bitů jen dvě hodnoty odporů R a 2R; přepínače směrují binárně vážené proudy (1/2, 1/4, 1/8…) do virtuální země OZ nebo do země, přesnost určuje shoda poměru R : 2R a stabilita U_ref.

- **DAC s rezistorovým řetězcem**: řetězec 2^N stejných rezistorů R dělí U_ref na stejné kroky a multiplexer podle kódu D připojuje odbočku na sledovač; zaručuje monotónní výstup, ale počet prvků roste s 2^N (10 bitů = 1024 odporů).

- **Kapacitní a proudový DAC**: kapacitní DAC přepíná vážené kondenzátory (8C : 4C : 2C : 1C + pomocný C) a využívá zachování náboje (malý statický odběr, základ SAR ADC); proudový DAC spíná váhové proudové zdroje I_ref/2, I_ref/4… (I_out = I_ref·D/2^n).

- **PWM D/A převodník**: přepíná mezi 0 V a U_H se střídou δ = t_on / T, takže střední hodnota za dolní propustí RC je U_avg = δ·U_H; filtr omezuje zvlnění, ale zpomaluje ustálení (po cca 5·τ dosáhne model přes 99 % změny, např. pro R = 10 kΩ, C = 100 nF je τ = 1 ms).

**Přehled architektur D/A převodníků a jejich hlavních omezení (str. 64)**

| Typ D/A převodníku | Princip převodu | Hlavní omezení a vlastnosti |
| --- | --- | --- |
| Binárně vážený | Odpory R, 2R, 4R… tvoří vážené proudy sčítané OZ | Vyšší počet bitů vyžaduje velký rozsah přesných odporů |
| Příčkový R–2R | Síť pouze z hodnot R a 2R vytváří proudy 1/2, 1/4, 1/8… | Přesnost určuje shoda poměru R : 2R a stabilita reference |
| Rezistorový řetězec | 2^N stejných odporů R + multiplexer (odbočky) | Zaručená monotónnost, počet prvků roste s 2^N, nutný sledovač |
| Kapacitní | Přepínání vážených kapacit (zachování náboje) | Malý statický odběr (vhodné pro SAR), vliv parazitních kapacit a svodu |
| Proudový | Spínané váhové zdroje I_ref/2, I_ref/4… | Přesnost dána shodou proudů a stabilitou reference |
| PWM a Σ–Δ | Rychlý spínaný signál vyhlazuje dolní propust (U_avg = δ·U_H) | Filtr snižuje zvlnění, ale prodlužuje dobu ustálení (~5τ) |

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- A/D převod má 3 fáze: vzorkování (čas), kvantování (amplituda) a kódování (binární slovo); před ADC patří antialiasingový filtr, za DAC rekonstrukční filtr.
- Nyquistova podmínka f_s > 2·f_max (f_N = f_s / 2) brání aliasingu; jakmile k němu při vzorkování dojde, vysokou a nízkou frekvenci už nelze rozlišit.
- Kvantizační krok Q = E / 2^n (1 LSB), mez ideální chyby je ±Q/2, rozptyl Q²/12 a efektivní šum U_eQ(RMS) = Q / √12.
- Teoretický SNR ideálního n-bitového ADC pro plnorozsahový sinus je 6,02·n + 1,76 dB; reálnou kvalitu včetně zkreslení určuje ENOB = (SINAD_dB − 1,76) / 6,02.
- Výběr ADC: Flash (nejrychlejší GS/s, 6–8 b), Pipeline (8–16 b, latence, 1 vzorek/takt), SAR (12–20 b, nízká latence, n kroků), Σ–Δ (16–24 b, noise shaping + decimace), Dvojí integrace (potlačení 50/60 Hz, multimetry).
- Dithering přidá řízený šum před kvantováním; sám počet bitů nemění, ale s průměrováním/filtrací zpřesní odhad pod 1 LSB.
- DAC: U_out = U_ref · (D / 2^n), max. výstup je U_ref − q; R–2R stačí dva druhy odporů, řetězcový je vždy monotónní, PWM vyhlazuje RC filtr (ustálení za ~5τ).

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Nyquistova podmínka | **f_s > 2·f_max** | Nyquistova frekvence f_N = f_s / 2 je horní mez pásma bez aliasingu |
| Mez ideální kvantizační chyby | **± Q / 2** | Pro rovnoměrný ADC se zaokrouhlováním a bez přebuzení |
| Efektivní hodnota kvantizačního šumu | **Q / √12** | Rozptyl rovnoměrné chyby na ⟨−Q/2, Q/2) je σ² = Q² / 12 |
| Konstanty ideálního SNR | **6,02·n + 1,76 dB** | Platí pro plnorozsahový sinusový signál; každý bit přidá ≈ 6,02 dB |
| Vliv šumu obvodů U_EN = 100·U_QN | **−40 dB** | Přibližný pokles SNR při stokrát větším obvodovém šumu oproti kvantizačnímu |
| Počet komparátorů Flash ADC | **2^n − 1** | Všech 2^n − 1 komparátorů pracuje současně (např. 255 pro 8 bitů) |
| Počet kroků SAR ADC | **n porovnání** | Binární hledání od MSB k LSB s jedním komparátorem |
| Doba ustálení PWM RC filtru | **≈ 5·τ (τ = R·C)** | Průměrovaný model dosáhne po 5τ více než 99 % změny |

### Důležité vzorce

- **Nyquistova podmínka a frekvence**: `f_s > 2·f_max,   f_N = f_s / 2,   f_s = 1 / T_s` *(jednotky: Hz, s)* — Podmínka pro jednoznačnou rekonstrukci pásmově omezeného signálu bez aliasingu.
  - *Symboly:* `f_s` = vzorkovací frekvence (Hz); `T_s` = vzorkovací perioda (s); `f_max` = nejvyšší frekvence vstupního signálu (Hz); `f_N` = Nyquistova frekvence (Hz)
- **Kvantizační krok (1 LSB)**: `Q = E / 2^n  (mezi krajními úrovněmi Q = E / (2^n − 1)),   E = U_max − U_min` *(jednotky: V)* — Pro unipolární 0–8 V je E = 8 V; pro bipolární −5 až +5 V je E = 10 V.
  - *Symboly:* `Q` = kvantizační krok (váha 1 LSB) (V); `E` = rozpětí vstupu (FSR) (V); `n` = rozlišení převodníku v bitech (bit)
- **Rozptyl a RMS kvantizační chyby**: `σ²(e_Q) = Q² / 12,   U_eQ(RMS) = Q / √12` *(jednotky: V², V)* — Odvozeno pro rovnoměrnou hustotu p(e_Q) = 1/Q na ⟨−Q/2, Q/2).
  - *Symboly:* `σ²(e_Q)` = rozptyl kvantizační chyby (V²); `U_eQ(RMS)` = efektivní napětí kvantizačního šumu (V); `Q` = kvantizační krok (V)
- **Teoretický odstup signál/šum ADC**: `SNR_dB = 20·log₁₀(U_SIG(RMS) / U_QN(RMS)) = 6,02·n + 1,76` *(jednotky: dB)* — Pro nekorelovaný šum obvodů U_EN se ve jmenovateli dosazuje √(U_QN² + U_EN²).
  - *Symboly:* `SNR_dB` = odstup signál/šum v decibelech (dB); `n` = počet bitů ideálního ADC (bit); `U_SIG(RMS)` = efektivní napětí sinusového signálu (V); `U_QN(RMS)` = efektivní napětí kvantizačního šumu (V)
- **SINAD a efektivní počet bitů (ENOB)**: `SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)),   ENOB = (SINAD_dB − 1,76) / 6,02` *(jednotky: dB, bit)* — Na rozdíl od SNR zahrnuje SINAD kromě šumu P_N i harmonické zkreslení P_D.
  - *Symboly:* `P₁` = výkon základní harmonické složky (W); `P_N` = výkon šumu v měřicím pásmu (W); `P_D` = výkon harmonického zkreslení (W); `ENOB` = efektivní počet bitů převodníku (bit)
- **Dvojí integrace (Dual Slope)**: `T₂ = T₁ · (U_in / U_ref),   N = f_H · T₂` *(jednotky: s, −)* — Stejné R a C v obou fázích integrace se v poměru vykrátí.
  - *Symboly:* `T₁` = pevná doba integrace vstupního napětí (s); `T₂` = měřená doba návratu integrátoru k nule (s); `U_in` = měřené vstupní napětí (V); `U_ref` = velikost referenčního napětí (V); `f_H` = kmitočet hodinových impulzů (Hz); `N` = číselný výsledek čítače (−)
- **Sigma-delta: decimace a výpočet napětí**: `f_out = f_mod / M,   U_in ≈ (2p − 1) · U_ref` *(jednotky: Hz, V)* — V modelu se zpětnou vazbou ±U_ref odpovídá p = 0,5 napětí 0 V a p = 0,75 napětí +0,5·U_ref.
  - *Symboly:* `f_out` = výstupní vzorkovací kmitočet po decimaci (Hz); `f_mod` = hodinový takt Σ–Δ modulátoru (Hz); `M` = decimační faktor (−); `p` = podíl jedniček v bitovém toku (0 až 1) (−)
- **Ideální model DAC a PWM průměr**: `U_out = U_ref · (D / 2^n),   q = U_ref / 2^n,   U_avg = δ · U_H` *(jednotky: V)* — D ∈ ⟨0, 2^n − 1⟩; u PWM je střída δ = t_on / T.
  - *Symboly:* `U_out` = výstupní analogové napětí DAC (V); `U_ref` = referenční napětí (V); `D` = desítková hodnota vstupního kódu (−); `q` = napěťový krok pro 1 LSB (V); `δ` = střída PWM signálu (t_on / T) (−); `U_H` = horní napěťová úroveň PWM pulzů (V)

### Mnemotechnické pomůcky

- F-P-S-Σ-I (rychlost ADC od nejrychlejšího k nejpomalejšímu): Flash (bleskový GS/s) → Pipeline (kaskádní MS/s–GS/s) → SAR (postupná aproximace kS/s–MS/s) → Σ–Δ (převzorkovací) → Integrační (multimetrový).
- „Šest krát bity plus necelé dva“: SNR ≈ 6,02·n + 1,76 dB – každý přidaný bit zlepší SNR o zhruba 6 dB.
- „Dvanáctka pod odmocninou“: kvantizační šum RMS je Q / √12 (stejně jako u každého rovnoměrného rozdělení šířky Q).
- „Řetězec je vždy monotónní, R–2R stačí dva“: DAC s rezistorovým řetězcem nikdy neklesne při růstu kódu, příčková síť R–2R potřebuje jen dvě hodnoty odporů.

### Rychlé srovnání

**Rychlé srovnání základních typů převodníků podle hlavního kompromisu**

| Architektura | Hlavní přednost | Hlavní slabina | Typická oblast |
| --- | --- | --- | --- |
| Flash ADC | Okamžitý paralelní převod (GS/s) | 2^n − 1 komparátorů, velká spotřeba, 6–8 b | Osciloskopy, radary |
| Pipeline ADC | 1 výsledek každý takt při 8–16 b | Počáteční latence několika taktů | Rychlá komunikace, SDR |
| SAR ADC | Nízká latence, 1 komparátor, 12–20 b | Vyžaduje S/H po celou dobu n kroků | Automatizace, řízení motorů |
| Σ–Δ ADC | Velmi nízký šum v pásmu (16–24 b) | Zpoždění digitálního decimačního filtru | Audio, váhy, teplota/tlak |
| Dvojí integrace | Nezávislost na R, C; potlačení 50/60 Hz | Nízká rychlost převodu | Digitální multimetry |
| R–2R DAC | Pouze 2 hodnoty odporů R a 2R | Citlivost na shodu poměru R : 2R | Univerzální rychlé DAC |
| PWM DAC | Minimální hardware (1 pin + RC filtr) | Zvlnění výstupu a doba ustálení ~5τ | Jednoduché řízení v MCU |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 07. AD-DA převodníky.pdf, s. 6)*

**Popište tři základní fáze A/D převodu a uveďte, co každá z nich omezuje.**

<details><summary>Nápověda</summary>

Zaměřte se na rozlišení v čase, rozlišení v hodnotě a reprezentaci výsledku.

</details>

<details><summary>Vzorová odpověď</summary>

A/D převod probíhá ve třech fázích: vzorkování, kvantování a kódování. Vzorkování odečítá hodnotu spojitého signálu v pravidelných časových intervalech T_s, čímž omezuje časové rozlišení signálu. Kvantování přiřazuje každému odebranému vzorku nejbližší z konečného počtu 2^n úrovní, čímž omezuje rozlišení hodnoty a zavádí kvantizační chybu. Kódování pak číslo přiřazené úrovně zapíše jako n-bitové binární slovo pro číslicové zpracování.

**Klíčové pojmy:** `vzorkování`, `kvantování`, `kódování`, `kvantizační chyba`, `binární slovo`

</details>

### Otázka 2 `[Základ]` *(zdroj: 07. AD-DA převodníky.pdf, s. 5)*

**Vysvětlete úlohu antialiasingového a rekonstrukčního filtru v měřicím a řídicím řetězci.**

<details><summary>Nápověda</summary>

Rozlište, který filtr je před ADC a který za DAC, a jakou nežádoucí vadu každý odstraňuje.

</details>

<details><summary>Vzorová odpověď</summary>

Antialiasingový filtr se zapojuje před A/D převodník, kde omezuje horní hranici frekvenčního pásma vstupního signálu. Potlačuje vysokofrekvenční složky nad Nyquistovou mezí f_s/2, které by se při vzorkování promítly (zrcadlily) do měřeného pásma a způsobily aliasing. Rekonstrukční filtr se naopak řadí za D/A převodník, kde vyhlazuje schodovitý výstup s podržením a potlačuje vysokofrekvenční spektrální složky vzniklé při D/A převodu.

**Klíčové pojmy:** `antialiasingový filtr`, `rekonstrukční filtr`, `aliasing`, `převodní řetězec`

</details>

### Otázka 3 `[Základ]` *(zdroj: 07. AD-DA převodníky.pdf, s. 10)*

**Jak funguje obvod vzorkování s podržením (S/H) a proč je pro některé A/D převodníky nezbytný?**

<details><summary>Nápověda</summary>

Vzpomeňte si na dvě fáze (Track a Hold) a roli kondenzátoru C_h s buferem.

</details>

<details><summary>Vzorová odpověď</summary>

Obvod S/H (Sample-and-Hold) pracuje ve dvou fázích: sledování (Track) a podržení (Hold). Při sepnutém spínači S napětí na paměťovém kondenzátoru C_h sleduje vstupní signál; po rozepnutí spínače kondenzátor podrží zachycené napětí konstantní po dobu převodu, zatímco výstupní bufer odděluje C_h od zátěže. To je klíčové například pro SAR ADC, protože převod trvá n hodinových kroků a vstupní napětí během nich nesmí měnit svou hodnotu.

**Klíčové pojmy:** `Track`, `Hold`, `paměťový kondenzátor C_h`, `bufer`, `SAR ADC`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 21)*

**Formulujte Nyquistův–Shannonův vzorkovací teorém a na spektrálním pohledu vysvětlete vznik aliasingu.**

<details><summary>Nápověda</summary>

Uveďte vzorec pro spektrum vzorkovaného signálu Y_s(f) s Diracovými impulzy.

</details>

<details><summary>Vzorová odpověď</summary>

Nyquistův–Shannonův teorém říká, že pro ideální rekonstrukci pásmově omezeného signálu musí být vzorkovací frekvence větší než dvojnásobek jeho nejvyšší frekvence: f_s > 2·f_max, přičemž f_N = f_s/2 je Nyquistova frekvence. Matematicky lze vzorkování popsat násobením sledem Diracových impulzů, což ve frekvenční oblasti vytváří periodické kopie původního spektra s rozestupem f_s podle vztahu Y_s(f) = (1/T_s)·Σ Y(f − m·f_s). Pokud platí f_s < 2·f_max, sousední kopie spektra se překrývají a původní složky se stanou nerozlišitelnými (vzniká aliasing).

**Klíčové pojmy:** `Nyquistův–Shannonův teorém`, `Nyquistova frekvence`, `Diracův impulz`, `kopie spektra`, `aliasing`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 38)*

**Odvoďte nebo vysvětlete vztah pro efektivní hodnotu kvantizačního šumu U_eQ(RMS) a teoretický SNR ideálního ADC.**

<details><summary>Nápověda</summary>

Vyjděte z rovnoměrného rozdělení chyby na ⟨−Q/2, Q/2) a plnorozsahové sinusovky.

</details>

<details><summary>Vzorová odpověď</summary>

Za předpokladu vhodného buzení bez přebuzení má kvantizační chyba rovnoměrnou hustotu pravděpodobnosti p(e_Q) = 1/Q na intervalu ⟨−Q/2, Q/2) s nulovou střední hodnotou. Integrací e_Q²/Q na tomto intervalu vychází rozptyl σ²(e_Q) = Q²/12 a efektivní hodnota U_eQ(RMS) = Q/√12. Pro maximální sinusový signál s amplitudou U_MAX = E/2 = 2^(n−1)·Q je U_SIG(RMS) = U_MAX/√2, takže poměr 20·log₁₀(U_SIG(RMS)/U_eQ(RMS)) dává SNR_dB = 6,02·n + 1,76 dB.

**Klíčové pojmy:** `hustota pravděpodobnosti`, `rozptyl Q²/12`, `U_eQ(RMS)`, `SNR_dB`, `sinusový signál`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 43)*

**Porovnejte princip činnosti paralelního (Flash), kaskádního (Pipeline) a aproximačního (SAR) A/D převodníku.**

<details><summary>Nápověda</summary>

Uveďte počet komparátorů/kroků, rychlost, rozlišení a chování zpoždění (latence).

</details>

<details><summary>Vzorová odpověď</summary>

Flash ADC porovnává vstup současně na 2^n − 1 komparátorech napájených z odporového děliče a teploměrový kód převádí na binární; dosahuje rychlostí GS/s, ale je omezen na 6–8 bitů kvůli velké ploše a spotřebě. Kaskádní ADC dělí převod do více stupňů (např. 6+6 bitů), kdy se odečte odhad prvního stupně a reziduum se zesílí (2⁶ = 64×) pro další stupeň; po počátečním zpoždění dává každý takt 1 výsledek (8–16 bitů). SAR ADC používá jediný komparátor, interní DAC a registr SAR k binárnímu hledání od MSB k LSB v n krocích, což přináší nízkou latenci a rozlišení běžně 12–20 bitů.

**Klíčové pojmy:** `Flash ADC`, `teploměrový kód`, `kaskádní ADC`, `reziduum`, `SAR ADC`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 46)*

**Vysvětlete princip A/D převodníku s dvojí integrací a zdůvodněte, proč je odolný vůči tolerancím R, C i síťovému rušení.**

<details><summary>Nápověda</summary>

Popište tři fáze převodu a vztah mezi dobami T₁ a T₂.

</details>

<details><summary>Vzorová odpověď</summary>

Převodník s dvojí integrací nejprve spínačem S₀ vybije kondenzátor C (vynulování), poté po pevnou dobu T₁ integruje vstupní napětí U_in > 0 a nakonec připojí opačné referenční napětí −U_ref a čítačem měří dobu T₂ potřebnou k návratu výstupu integrátoru na nulu. Protože se v obou fázích uplatní tentýž rezistor R a kondenzátor C, jejich hodnoty se ve výsledném vztahu T₂ = T₁·(U_in/U_ref) vykrátí a na přesnost nemají vliv. Zvolí-li se doba integrace T₁ jako celočíselný násobek periody sítě (20 ms pro 50 Hz), střední hodnota síťového rušení za T₁ je nulová a účinně se potlačí.

**Klíčové pojmy:** `dvojí integrace`, `T₁ a T₂`, `vykrácení R a C`, `potlačení 50/60 Hz`, `multimetry`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 51)*

**Jak pracuje Sigma-delta (Σ–Δ) A/D převodník a jakou roli v něm hraje tvarování šumu a decimace?**

<details><summary>Nápověda</summary>

Popište bloky zpětnovazební smyčky modulátoru a následnou digitální část.

</details>

<details><summary>Vzorová odpověď</summary>

Sigma-delta ADC se skládá z analogového modulátoru a digitálního filtru s decimátorem. Modulátor pracuje s vysokým převzorkováním: odečítá zpětnovazební signál 1bitového DAC (±U_ref) od vstupu, odchylku integruje a komparátor v každém taktu rozhoduje 0 nebo 1, takže informaci o napětí nese podíl jedniček v bitovém toku. Integrátor ve smyčce zajišťuje tvarování kvantizačního šumu (potlačuje jej v pásmu signálu a přesouvá k vyšším kmitočtům), načež digitální dolní propust mimopásmový šum odfiltruje a decimace sníží výstupní kmitočet na f_out = f_mod / M.

**Klíčové pojmy:** `převzorkování`, `1bitový DAC`, `tvarování šumu`, `digitální dolní propust`, `decimace`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 07. AD-DA převodníky.pdf, s. 40)*

**Proč nestačí udávat u A/D převodníku pouze jmenovitý počet bitů n a v čem se liší metriky SNR a SINAD/ENOB?**

<details><summary>Nápověda</summary>

Zaměřte se na reálné zdroje šumu, harmonické zkreslení a vliv frekvence.

</details>

<details><summary>Vzorová odpověď</summary>

Jmenovitý počet bitů n určuje jen počet výstupních kódů, nikoli skutečnou přesnost převodu, kterou v praxi omezují tepelný, výstřelový a 1/f šum obvodů, nelinearity, offset a chyba reference. Zatímco SNR hodnotí poměr signálu pouze vůči šumu (harmonické zkreslení vynechává), metrika SINAD dává do poměru výkon základní složky k součtu výkonů šumu i harmonického zkreslení (P_N + P_D). Z hodnoty SINAD pak přímo počítáme efektivní počet bitů ENOB = (SINAD_dB − 1,76)/6,02, který bývá nižší než n a závisí na frekvenci signálu i šířce pásma.

**Klíčové pojmy:** `ENOB`, `SINAD`, `SNR`, `harmonické zkreslení`, `obvodový šum`

</details>

### Otázka 10 `[Chyták]` *(zdroj: 07. AD-DA převodníky.pdf, s. 64)*

**Porovnejte binárně vážený D/A převodník, příčkový R–2R převodník a převodník s rezistorovým řetězcem z hlediska přesnosti, monotónnosti a složitosti pro vyšší počet bitů.**

<details><summary>Nápověda</summary>

Sledujte, jak roste rozsah odporů nebo počet prvků s počtem bitů N.

</details>

<details><summary>Vzorová odpověď</summary>

Binárně vážený DAC potřebuje odpory v poměru R, 2R, 4R…, což při vyšším počtu bitů vyžaduje neprakticky velký rozsah přesně sladěných hodnot odporů. Příčkový DAC R–2R tento problém odstraňuje, protože pro libovolný počet bitů používá pouze dvě hodnoty rezistorů R a 2R a jeho přesnost závisí hlavně na shodě jejich poměru a stabilitě reference. DAC s rezistorovým řetězcem má zaručenou monotónnost výstupu (napětí při růstu kódu nikdy neklesne), ale vyžaduje 2^N rezistorů a multiplexer (např. 1024 pro 10 bitů) a pro oddělení zátěže obvykle potřebuje napěťový sledovač.

**Klíčové pojmy:** `binárně vážený DAC`, `R–2R`, `rezistorový řetězec`, `monotónnost`, `virtuální země`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jakou hlavní úlohu plní antialiasingový filtr v převodním řetězci? *(s. 5)*

- A) Před ADC omezuje pásmo signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.
- B) Za DAC vyhlazuje schodovitý průběh a odstraňuje vysokofrekvenční složky.
- C) Uvnitř SAR ADC udržuje konstantní napětí na kondenzátoru během převodu.
- D) Převádí teploměrový kód komparátorů na binární výstupní slovo.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Před ADC omezuje pásmo signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.  
Antialiasingový filtr se řadí před A/D převodník, aby omezil horní frekvenci vstupního signálu a zabránil vzniku aliasingu při vzorkování.

</details>

**2. [Základ]** Které tvrzení přesně vystihuje omezení vnášená prvními dvěma fázemi A/D převodu? *(s. 6)*

- A) Vzorkování omezuje rozlišení hodnoty a kvantování omezuje rozlišení v čase.
- B) Vzorkování omezuje rozlišení v čase a kvantování omezuje rozlišení hodnoty.
- C) Kódování omezuje rozlišení v čase a vzorkování určuje šířku kvantizačního kroku.
- D) Ani vzorkování, ani kvantování nezavádějí žádné omezení, chybu způsobuje jen kódování.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vzorkování omezuje rozlišení v čase a kvantování omezuje rozlišení hodnoty.  
Vzorkování odečítá signál jen v diskrétních okamžicích (omezuje časové rozlišení), zatímco kvantování zaokrouhluje na konečný počet úrovní (omezuje rozlišení hodnoty).

</details>

**3. [Základ]** Jak zní Nyquistův–Shannonův vzorkovací teorém pro ideální rekonstrukci signálu s nejvyšší frekvencí f_max? *(s. 9)*

- A) Vzorkovací frekvence musí být rovna f_s = f_max / 2.
- B) Vzorkovací perioda musí být T_s > 2 / f_max.
- C) Vzorkovací frekvence musí být vyšší než dvojnásobek nejvyšší frekvence signálu: f_s > 2·f_max.
- D) Vzorkovací frekvence musí být menší než Nyquistova frekvence f_N.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Vzorkovací frekvence musí být vyšší než dvojnásobek nejvyšší frekvence signálu: f_s > 2·f_max.  
Podle Nyquistova–Shannonova (Shannonova–Kotelnikovova) teorému musí platit f_s > 2·f_max, přičemž f_N = f_s / 2 je horní mez pásma bez aliasingu.

</details>

**4. [Zkouška]** Původní sinusový signál o frekvenci 8 Hz vzorkujeme nedostatečnou vzorkovací frekvencí f_s = 10 Hz. Jaké zdánlivé frekvenci budou odebrané vzorky odpovídat? *(s. 15)*

- A) 4 Hz
- B) 8 Hz
- C) 18 Hz
- D) 2 Hz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 2 Hz  
Při f_s = 10 Hz < 2 · 8 Hz dojde k aliasingu; vzorky 8Hz signálu se přesně shodují se zdánlivým průběhem o frekvenci |10 − 8| = 2 Hz.

</details>

**5. [Zkouška]** Co je důsledkem ideálního rovnoměrného vzorkování v kmitočtové oblasti (spektru Y_s(f))? *(s. 21)*

- A) Vznikají periodické kopie původního spektra Y(f) posunuté o celočíselné násobky vzorkovací frekvence f_s.
- B) Původní spektrum se zúží na polovinu a posune se kolem stejnosměrné složky.
- C) Všechny frekvence nad f_s/2 automaticky zaniknou bez nutnosti filtrace.
- D) Spektrum se změní na jedinou diskrétní čáru na kmitočtu f_s.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Vznikají periodické kopie původního spektra Y(f) posunuté o celočíselné násobky vzorkovací frekvence f_s.  
Násobení signálu sledem Diracových impulzů s periodou T_s vede ke vzniku periodických kopií spektra Y_s(f) = (1/T_s)·Σ Y(f − m·f_s).

</details>

**6. [Základ]** Jaký je přibližný kvantizační krok Q 16bitového A/D převodníku pro vstupní napěťový rozsah 0 až 8 V? *(s. 24)*

- A) 31 mV
- B) 120 μV
- C) 477 nV
- D) 1,142 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 120 μV  
Podle příkladu v přednášce je pro 16bitový převodník a E = 8 V krok Q = 8 / (65 536 − 1) ≈ 0,00012 V = 120 μV (31 mV platí pro 8 bitů, 477 nV pro 24 bitů).

</details>

**7. [Chyták]** Kdy se při výpočtu kvantizačního kroku Q z rozpětí E používá ve jmenovateli (2^n − 1) namísto 2^n? *(s. 23)*

- A) Vždy u bipolárních A/D převodníků se symetrickým rozsahem.
- B) Pouze tehdy, když převodník používá obvod S/H s kondenzátorem.
- C) Pokud rozpětí E přímo spojuje první a poslední z 2^n reprezentovaných úrovní (mezi nimi je 2^n − 1 rozestupů).
- D) Pouze u Sigma-delta převodníků po provedení decimace.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Pokud rozpětí E přímo spojuje první a poslední z 2^n reprezentovaných úrovní (mezi nimi je 2^n − 1 rozestupů).  
Standardní krok šířky intervalu ADC je Q = E / 2^n; pokud však E představuje vzdálenost mezi první a poslední z 2^n diskrétních úrovní, leží mezi nimi 2^n − 1 rozestupů a Q = E / (2^n − 1).

</details>

**8. [Zkouška]** Jaká je mez kvantizační chyby e_Q(MAX) ideálního rovnoměrného A/D převodníku se zaokrouhlováním a bez přebuzení? *(s. 29)*

- A) ± 2·Q
- B) 0 až +Q
- C) ± Q / √12
- D) ± Q / 2

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) ± Q / 2  
Při zaokrouhlování k nejbližší kvantizační úrovni o rozestupu Q (1 LSB) nepřesáhne chyba polovinu kroku na každou stranu, tedy ±Q/2.

</details>

**9. [Zkouška]** Jaký je hlavní účel techniky ditheringu u A/D převodníků? *(s. 33)*

- A) Záměrné přidání vhodného šumu před kvantováním k rozptýlení systematických projevů kvantování; s průměrováním může zpřesnit odhad i pod 1 LSB.
- B) Zvýšení vzorkovací frekvence nad Nyquistovu mez bez použití hodin.
- C) Odstranění tepelného a 1/f šumu ze senzoru před zesílením.
- D) Kompenzace offsetu operačního zesilovače v obvodu dvojí integrace.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Záměrné přidání vhodného šumu před kvantováním k rozptýlení systematických projevů kvantování; s průměrováním může zpřesnit odhad i pod 1 LSB.  
Dithering přidá před kvantováním vhodně zvolený šum, čímž potlačí systematické zkreslení (např. pruhování či skokové chyby) a umožní průměrováním odhadnout hodnotu i pod 1 LSB.

</details>

**10. [Zkouška]** Jaká je efektivní hodnota kvantizační chyby U_eQ(RMS) pro rovnoměrně rozdělenou chybu v intervalu ⟨−Q/2, Q/2)? *(s. 37)*

- A) Q / 2
- B) Q / √12
- C) Q² / 12
- D) Q / √2

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Q / √12  
Rozptyl rovnoměrné chyby s nulovou střední hodnotou na intervalu šířky Q je σ² = Q²/12, z čehož odmocninou plyne efektivní hodnota U_eQ(RMS) = Q / √12.

</details>

**11. [Zkouška]** Jaký je maximální teoretický odstup signál/šum (SNR) ideálního 12bitového A/D převodníku při buzení plnorozsahovým sinusovým signálem? *(s. 38)*

- A) 60,2 dB
- B) 72,2 dB
- C) 74,0 dB
- D) 98,1 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 74,0 dB  
Dosazením n = 12 do vztahu SNR_dB = 6,02·n + 1,76 získáme 6,02 · 12 + 1,76 = 72,24 + 1,76 = 74,0 dB.

</details>

**12. [Chyták]** Jaký je zásadní rozdíl mezi metrikami SNR a SINAD při hodnocení reálného A/D převodníku? *(s. 40)*

- A) SINAD se udává v bitech, zatímco SNR pouze v procentech.
- B) SNR zahrnuje i stejnosměrnou složku signálu, kdežto SINAD ji zesiluje.
- C) SNR platí pouze pro D/A převodníky, SINAD jen pro Flash ADC.
- D) SNR harmonické zkreslení vynechává, zatímco SINAD porovnává základní složku se součtem šumu i harmonického zkreslení.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) SNR harmonické zkreslení vynechává, zatímco SINAD porovnává základní složku se součtem šumu i harmonického zkreslení.  
SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)) zahrnuje jak šum P_N, tak harmonické zkreslení P_D, a slouží proto jako podklad pro výpočet efektivního počtu bitů ENOB.

</details>

**13. [Základ]** Kolik komparátorů potřebuje klasický paralelní (Flash) A/D převodník s rozlišením 8 bitů? *(s. 42)*

- A) 255
- B) 256
- C) 8
- D) 16

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 255  
Pro n-bitový převod potřebuje klasický Flash ADC m = 2^n − 1 komparátorů; pro n = 8 je to 2⁸ − 1 = 255 komparátorů.

</details>

**14. [Zkouška]** U 12bitového kaskádního (pipelined) A/D převodníku složeného ze dvou 6bitových stupňů se reziduum U_r = U_in − U_DAC před vstupem do druhého stupně zesílí: *(s. 43)*

- A) 12×
- B) 64×
- C) 6×
- D) 4096×

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 64×  
První stupeň určí horních 6 bitů, takže reziduum je třeba zesílit 2⁶ = 64×, aby plně využilo vstupní rozsah druhého 6bitového stupně.

</details>

**15. [Zkouška]** Co je výsledkem binárního hledání u 4bitového SAR převodníku pro vstupní napětí U_in = 0,66·U_ref? *(s. 44)*

- A) 1001₂ (9)
- B) 1011₂ (11)
- C) 1010₂ (10)
- D) 1100₂ (12)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1010₂ (10)  
Postupně: 1000 (0,50 ≤ 0,66 → 1), 1100 (0,75 > 0,66 → 0), 1010 (0,625 ≤ 0,66 → 1), 1011 (0,6875 > 0,66 → 0), tedy výsledek 1010₂ = 10.

</details>

**16. [Zkouška]** Proč je integrační A/D převodník s dvojí integrací oblíbený v přesných digitálních multimetrech? *(s. 46)*

- A) Dosahuje vzorkovací rychlosti v řádu GS/s při nulové latenci.
- B) Nevyžaduje žádné referenční napětí ani hodinový signál.
- C) Převod provádí vždy během jediného hodinového taktu pomocí 2^n komparátorů.
- D) Hodnoty R a C se v poměru dob T₂/T₁ vykrátí a vhodná doba integrace účinně potlačuje rušení 50/60 Hz.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Hodnoty R a C se v poměru dob T₂/T₁ vykrátí a vhodná doba integrace účinně potlačuje rušení 50/60 Hz.  
U dvojí integrace se R a C v obou fázích vykrátí (T₂ = T₁·U_in/U_ref) a volbou T₁ jako násobku periody sítě se účinně potlačí síťový brum 50/60 Hz.

</details>

**17. [Chyták]** V modelu Sigma-delta (Σ–Δ) modulátoru s 1bitovým DAC vracejícím −U_ref nebo +U_ref je v dlouhodobém bitovém toku 75 % jedniček. Jakému vstupnímu napětí U_in to odpovídá? *(s. 50)*

- A) +0,5 · U_ref
- B) +0,75 · U_ref
- C) −0,5 · U_ref
- D) +0,25 · U_ref

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) +0,5 · U_ref  
Podle vztahu U_in ≈ (2p − 1)·U_ref pro p = 0,75 dostáváme (2·0,75 − 1)·U_ref = +0,5·U_ref (při 50 % jedniček je U_in = 0 V, při 25 % jedniček je −0,5·U_ref).

</details>

**18. [Základ]** Jakou hlavní předností se vyznačuje D/A převodník s rezistorovým řetězcem (2^N stejných odporů a multiplexer)? *(s. 59)*

- A) Potřebuje pro 10 bitů pouze 20 rezistorů a žádný oddělovací zesilovač.
- B) Jeho výstup je ze své podstaty zaručeně monotónní.
- C) Převádí vstupní kód pomocí pulzně šířkové modulace bez odporů.
- D) Nevyžaduje referenční napětí U_ref.

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Jeho výstup je ze své podstaty zaručeně monotónní.  
Odbočky mezi 2^N sériově zapojenými stejnými rezistory mají zaručeně rostoucí potenciál, takže výstup je monotónní; počet prvků však roste s 2^N a zátěž obvykle odděluje sledovač.

</details>

**19. [Základ]** Rekonstrukční filtr za D/A převodníkem potlačuje vysokofrekvenční spektrální složky vzniklé při D/A převodu a vyhlazuje výstupní průběh. *(s. 5)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
DAC vytváří schodovitý výstup s podržením; rekonstrukční dolní propust za ním odstraňuje nežádoucí spektrální složky a průběh vyhlazuje.

</details>

**20. [Chyták]** Dithering zvyšuje počet bitů výstupního kódu A/D převodníku a snižuje šum každého jednotlivého vzorku ještě před průměrováním. *(s. 33)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda: počet bitů ADC se při ditheringu nemění a jednotlivé vzorky před průměrováním mají naopak vyšší šum; zpřesnění odhadu pod 1 LSB nastává až po průměrování nebo filtraci.

</details>

**21. [Zkouška]** Při výpočtu celkového SNR se nekorelovaná efektivní napětí kvantizačního šumu U_QN a obvodového šumu U_EN sčítají přímo lineárně jako (U_QN + U_EN). *(s. 39)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda: u nekorelovaných šumových složek se sčítají střední kvadratické hodnoty (výkony), nikoli přímo efektivní napětí: výsledný šum je √(U_QN² + U_EN²).

</details>

**22. [Základ]** U integračního převodníku s dvojí integrací se stejné hodnoty odporu R a kapacity C použité v obou fázích integrace ve výsledném poměru T₂/T₁ vykrátí. *(s. 46)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Protože oba integrační úseky využívají týž RC integrátor, závisí výsledná doba T₂ = T₁·(U_in/U_ref) pouze na čase T₁ a poměru napětí.

</details>

**23. [Chyták]** Maximální výstupní napětí ideálního 3bitového unipolárního D/A převodníku s referenčním napětím U_ref = 8 V je přesně 8 V. *(s. 56)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda: pro 3 bity jsou kódy D = 0 až 7 a krok q = 8/8 = 1 V; nejvyšší kód 111₂ (D = 7) tedy dává U_out = 7 V = U_ref − q.

</details>

**24. [Zkouška]** Kapacitní D/A převodník pracuje na principu zachování náboje, má malý statický odběr a uplatňuje se uvnitř aproximačních (SAR) A/D převodníků. *(s. 60)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Po vynulování spínačem S₀ přepínají bity spodní desky vážených kondenzátorů na U_ref nebo zem a náboj se přerozdělí; díky nízké spotřebě se běžně využívá v SAR ADC.

</details>

**25. [Základ]** Polovina vzorkovací frekvence f_N = f_s / 2, která tvoří horní mez pásma bez aliasingu, se nazývá ___ frekvence. *(s. 9)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nyquistova  
Nyquistova frekvence f_N = f_s / 2 udává horní mez frekvenčního pásma, do které nedochází ke skládání kopií spektra.

</details>

**26. [Základ]** Obvod pro vzorkování s podržením, který pomocí spínače a paměťového kondenzátoru C_h uchová napětí po dobu převodu, se označuje mezinárodní zkratkou ___. *(s. 10)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** S/H  
Zkratka S/H (Sample-and-Hold) označuje obvod vzorkování s podržením, který přepíná mezi režimem sledování (Track) a podržení (Hold).

</details>

**27. [Zkouška]** Pokud je efektivní napětí obvodového šumu U_EN stokrát větší než efektivní napětí kvantizačního šumu U_QN (U_EN = 100·U_QN), klesne odstup SNR přibližně o ___ dB (uveďte číslo). *(s. 39)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 40  
Jelikož 20·log₁₀(100) = 40 dB, zvýšení celkového šumu přibližně na 100·U_QN sníží SNR přibližně o 40 dB.

</details>

**28. [Zkouška]** Architektura převodníku využívající převzorkování, 1bitovou zpětnovazební smyčku s integrátorem (tvarování šumu) a následnou digitální filtraci s decimací se nazývá ___ převodník. *(s. 48)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** sigma-delta  
Sigma-delta (Σ–Δ) modulátor tvaruje kvantizační šum mimo pásmo signálu, kde jej pak odstraní digitální dolní propust před decimací.

</details>

**29. [Zkouška]** Příčková struktura D/A převodníku vystačí pro libovolný počet bitů pouze se dvěma hodnotami odporů, a proto se označuje jako síť ___. *(s. 58)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** R–2R  
Příčková síť R–2R vytváří binárně vážené proudy (1/2, 1/4, 1/8…) pouze pomocí rezistorů hodnot R a 2R, což odstraňuje velký rozptyl hodnot u binárně váženého DAC.

</details>

**30. [Chyták]** U PWM D/A převodníku s RC dolní propustí o časové konstantě τ = R·C dosáhne průměrovaný model po změně střídy více než 99 % změny přibližně za dobu ___ τ (uveďte číslici). *(s. 63)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 5  
Na stránce 63 je uvedeno, že po přibližně 5τ dosáhne průměrovaný model RC filtru více než 99 % změny při přechodu střídy (např. z 25 % na 75 %).

</details>
