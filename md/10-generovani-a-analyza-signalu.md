# MT 10 — Generování a analýza elektrických signálů

> **Zdroje:** 10. Generování a analýza elektrických signálů.pdf  
> **Klíčová slova:** Generátory signálů, DDS a PLL, Výkon v dBm, Spektrální analyzátor, VNA a S-parametry, Reflektometrie TDR, Logický analyzátor

Modul pokrývá kompletní měřicí řetězec od buzení zkoumaného obvodu (DUT) generátory až po vyhodnocení jeho odezvy v časové, kmitočtové, obvodové i logické oblasti. Detailně rozebírá funkční a pulzní generátory, přímou číslicovou syntézu (DDS), fázový závěs (PLL), práci s výkonem v dBm, nastavení spektrálního analyzátoru (RBW, VBW, THD), vektorový obvodový analyzátor (VNA, S-parametry, kalibraci SOLT), reflektometrii v časové oblasti (TDR) i logické analyzátory na příkladu sběrnice SPI a RC dolní propusti.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Základní měřicí řetězec a volba přístroje
  - 2. 2. Generátory signálů, DDS, PLL a výpočty v dBm
  - 3. 3. Časová a kmitočtová oblast, spektrální analyzátor
  - 4. 4. Analýza obvodů – SNA, VNA, S-parametry a kalibrace
  - 5. 5. Reflektometrie, činitel odrazu, PSV a TDR
  - 6. 6. Logická analýza a demonstrační úloha s RC filtrem
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Základní měřicí řetězec a volba přístroje

- **Měřicí řetězec**: Skládá se ze zdroje známého buzení (generátor), měřeného objektu **DUT** (*Device Under Test*, např. filtr, zesilovač, vedení) a analyzátoru, který měří výstupní odezvu a případně ji porovnává se vstupem.

- **Referenční roviny**: Místa na vstupu a výstupu DUT, ke kterým vztahujeme měření; propojovací kabely, sondy a konektory mají vlastní útlum, zpoždění a impedanci, jejichž vliv je nutné odstranit kalibrací.

- **Volba podle otázky**: Osciloskop zkoumá tvar napětí v čase (překmity, doba náběhu), spektrální analyzátor kmitočtové složky (harmonické, rušení, šum), VNA přenos a odraz (amplitudu i fázi), TDR místo a charakter poruchy na vedení a logický analyzátor digitální stavy mnoha vodičů a protokoly.

> [!TIP] **Klíčová otázka před každým měřením**
> Správný přístroj volíme podle požadované informace: na elektrické vady signálu (zvonění, překmit, šum) bereme osciloskop, na chyby v digitální sekvenci či protokolu logický analyzátor, na kmitočtový obsah spektrální analyzátor a na vlastnosti samotného dvojbranu VNA.

### 1.2 2. Generátory signálů, DDS, PLL a výpočty v dBm

- **Funkční generátor a AWG**: Poskytuje sinus (lineární obvody), obdélník/pulz (časová odezva, taktování), trojúhelník/rampu (linearita, komparátory) i libovolný průběh **AWG** z tabulky vzorků v paměti; umožňuje nastavit kmitočet, amplitudu, offset a vzájemnou fázi dvou kanálů.

- **Amplituda, offset a meze**: Horní a dolní špička leží symetricky kolem stejnosměrného offsetu `U_0` (`U_max = U_0 + U_m`, `U_min = U_0 − U_m`). Střídavá efektivní hodnota sinusu je `U_RMS = U_m / √2`; voltmetr v režimu AC stejnosměrný offset neměří.

- **Výstupní impedance 50 Ω vs. Hi-Z**: Výstup generátoru tvoří ideální zdroj `U_0` a sériový odpor `50 Ω`. V režimu 50 Ω generátor zobrazuje polovinu `U_0` (dělič 50 Ω / 50 Ω); při připojení k vysokoimpedančnímu vstupu (např. osciloskop 1 MΩ) dělič téměř nedělí a naměříme dvojnásobek zobrazené hodnoty.

- **Pulzy, burst a sweep**: Pulz charakterizuje perioda `T`, šířka `t_p` v 50 % amplitudy, střída `D = (t_p / T) · 100 %` a doba náběhu/poklesu `t_r`, `t_f` (10–90 %), ze které plyne potřebná šířka pásma `BW ≈ 0,35 / t_r` (osciloskop se sondou má mít pásmo 3–5× větší). Režim **burst** vyšle po triggeru přesně `N` pulzů; **sweep** plynule rozmítá kmitočet lineárně (úzká pásma) nebo logaritmicky (stejný čas na dekádu pro Bodeho diagram).

- **DDS (přímá číslicová syntéza)**: Akumulátor fáze přičítá v každém taktu `f_clk` ladicí slovo `M`, tabulka LUT převádí fázi na sinus a D/A převodník s dolní propustí vytvoří hladký signál: `f_out = (M · f_clk) / 2^n`, krok `Δf = f_clk / 2^n`. Výhodou je jemné ladění a změna kmitočtu bez skoku fáze, omezením jsou spury, kvantizační šum a zrcadlové složky.

- **PLL (fázový závěs) a RF generátor**: Fázový detektor porovnává `f_out / N` s `f_ref / R` a přes smyčkový filtr řídí VCO (`f_out = (N / R) · f_ref`). RF generátor s referencí 10 MHz OCXO, modulátorem (AM, FM, PM, pulzní, I/Q), zesilovačem s ALC a atenuátorem až do `≈ −130 dBm` dodává nemodulovanou nosnou **CW** i modulované signály.

**Přepočet výkonu v dBm na watty a efektivní napětí U_RMS v systému 50 Ω (str. 16)**

| Výkon P [dBm] | Výkon P [W] | U_RMS na 50 Ω |
| --- | --- | --- |
| +30 dBm | 1 W | 7,07 V |
| +20 dBm | 100 mW | 2,24 V |
| +10 dBm | 10 mW | 707 mV |
| 0 dBm | 1 mW | 224 mV |
| −30 dBm | 1 µW | 7,07 mV |
| −60 dBm | 1 nW | 224 µV |
| −100 dBm | 0,1 pW | 2,24 µV |

> [!WARNING] **Pozor na 50 Ω zátěž a maximální vstupní RF výkon**
> Pokud na funkčním generátoru nastavíte 1 Vpp / 50 Ω a připojíte jej na 1 MΩ vstup osciloskopu, uvidíte ≈ 2 Vpp (přepněte výstup na High Z nebo vstup zakončete 50 Ω). U RF obvodů a spektrálních analyzátorů (typický limit +30 dBm bez DC) vždy začínejte s nízkou úrovní (např. −30 dBm) a vyšším vstupním útlumem.

### 1.3 3. Časová a kmitočtová oblast, spektrální analyzátor

- **Dva pohledy na týž signál**: Časová oblast (osciloskop) zobrazuje `u(t)` (amplitudu, periodu, fázi), kmitočtová oblast (spektrální analyzátor) zobrazuje spektrální složky v závislosti na kmitočtu `f` – převod obstarává Fourierova transformace bez ztráty informace.

- **Spektrum a šumové dno**: Ideální sinus tvoří jedinou spektrální čáru na `f_0`; periodický nesinusový signál má základní složku a harmonické na násobcích `f_0`. Šum má spojité spektrum a vytváří šumové dno; logaritmická svislá osa v dBm umožňuje vidět složky o 60–90 dB slabší než základní.

- **Superheterodynní spektrální analyzátor**: Vstupní atenuátor chrání směšovač, předselektor potlačí zrcadlové kmitočty a přelaďovaný lokální oscilátor (LO) směšuje signál na pevnou mezifrekvenci `f_IF` (`f_in = f_LO − f_IF`). Za RBW filtrem následuje detektor, logaritmický zesilovač a DSP s video filtrem VBW.

- **Postup nastavení (1–4)**: (1) Kmitočet – `Center` a `Span` (nebo `Start`/`Stop`); (2) Úroveň – `Ref Level` (horní čára mřížky, dílek obvykle 10 dB) a `Attenuation`; (3) Šířky pásma – `RBW` a `VBW`; (4) `Marker` a `Delta Marker` pro odečet kmitočtu, úrovně a rozdílů.

- **RBW, VBW a doba sweepu**: `RBW` (šířka IF filtru) určuje rozlišení dvou blízkých čar a propouštěný šum (`ΔN_dB = 10·log₁₀(RBW₁/RBW₂)`). Protože se úzký filtr pomaleji ustaluje (`T_s ≈ k · span / RBW²`), 10× užší RBW sníží šum o 10 dB, ale prodlouží sweep 100×. Video filtr `VBW` pouze vyhlazuje zobrazenou křivku (šumovou „trávu“), rozlišení ani šumové dno nemění.

- **Harmonické zkreslení (THD)**: Nelineární zesilovač přidává násobky základní složky (`2f_0`, `3f_0`…), jejichž pokles pod nosnou odečítáme v `dBc`. Relativní amplituda n-té harmonické je `U_n / U_1 = 10^(L/20)` a celkové zkreslení `THD = √(U_2² + U_3² + …) / U_1`.

**Spektrální složení základních periodických průběhů (str. 20)**

| Průběh v čase | Přítomné harmonické | Pokles amplitudy s řádem n | Úrovně vybraných harmonických |
| --- | --- | --- | --- |
| Sinus | žádné (pouze f₀) | jediná čára | — |
| Obdélník (střída 50 %) | pouze liché (3f₀, 5f₀…) | ∝ 1/n | 3f₀: −9,5 dB; 5f₀: −14 dB |
| Trojúhelník | pouze liché (3f₀, 5f₀…) | ∝ 1/n² | 3f₀: −19 dB; 5f₀: −28 dB |
| Pila | všechny (2f₀, 3f₀, 4f₀…) | ∝ 1/n | 2f₀: −6 dB; 3f₀: −9,5 dB |

> [!IMPORTANT] **Zkoušková klasika: RBW vs. VBW a hrany signálu**
> Čím ostřejší hrana nebo zlom v časovém průběhu, tím pomaleji harmonické klesají a tím širší je spektrum. Na spektrálním analyzátoru rozlišení a šumové dno řídí výhradně RBW (10× užší RBW = −10 dB šum, 100× delší sweep), nikoliv VBW.

### 1.4 4. Analýza obvodů – SNA, VNA, S-parametry a kalibrace

- **Spektrální vs. obvodový analyzátor**: Spektrální analyzátor nemá vlastní zdroj a ptá se *„Co je v signálu?“* (výsledky v dBm). Obvodový analyzátor generuje vlastní buzení, porovnává odezvu s referencí a ptá se *„Co se signálem udělal DUT?“*.

- **SNA vs. VNA**: Skalární obvodový analyzátor (**SNA**) měří diodovými detektory jen velikost přenosu či odrazu `|H(f)|`. Vektorový analyzátor (**VNA**) měří velikost i fázi `φ(f)`, což umožňuje určit skupinové zpoždění, komplexní impedanci a provést vektorovou korekci chyb.

- **Architektura VNA**: Směrové odbočnice oddělují vlny jdoucí jedním směrem do přijímačů se společným oscilátorem: **R** měří dopadající referenční vlnu, **A** vlnu odraženou od DUT na bránu 1 a **B** vlnu prošlou na bránu 2. Poměry `S_11 = A/R` a `S_21 = B/R` nezávisí na výkonu zdroje.

- **S-parametry dvojbranu**: Na vysokých kmitočtech nelze spolehlivě realizovat stavy naprázdno a nakrátko, proto se měří postupné vlny (`a` vstupující, `b` vystupující) na branách zakončených charakteristickou impedancí `50 Ω` (aby `a_2 = 0` při buzení z brány 1 a `a_1 = 0` při buzení z brány 2). Index `S_ij` znamená: `i` = brána měření, `j` = brána buzení.

- **Měření filtru na VNA**: `|S_21|` udává propustné/nepropustné pásmo, vložný útlum, strmost a mezní kmitočet `f_c` (−3 dB); fáze `S_21` a skupinové zpoždění popisují fázové zkreslení; `|S_11|` ukazuje míru přizpůsobení.

- **Kalibrace SOLT**: Postupným připojením známých etalonů **Short** (zkrat, `Γ = −1`), **Open** (rozpojeno, `Γ = +1`), **Load** (50 Ω zátěž, `Γ = 0`) a **Through** (přímé propojení, `S_21 = 1`) analyzátor odstraní systematické chyby a posune referenční rovinu ke konektorům DUT. Po kalibraci nelze měnit rozsah, kabely ani adaptéry.

**S-parametry dvojbranu a podmínky jejich měření (str. 30)**

| Parametr | Definice | Význam | Podmínka zakončení |
| --- | --- | --- | --- |
| S₁₁ | b₁ / a₁ | Vstupní odraz (přizpůsobení vstupu) | Budí brána 1, brána 2 zakončena 50 Ω (a₂ = 0) |
| S₂₁ | b₂ / a₁ | Přenos vpřed (zisk/útlum, fáze) | Budí brána 1, brána 2 zakončena 50 Ω (a₂ = 0) |
| S₂₂ | b₂ / a₂ | Výstupní odraz (přizpůsobení výstupu) | Budí brána 2, brána 1 zakončena 50 Ω (a₁ = 0) |
| S₁₂ | b₁ / a₂ | Přenos vzad (izolace) | Budí brána 2, brána 1 zakončena 50 Ω (a₁ = 0) |

### 1.5 5. Reflektometrie, činitel odrazu, PSV a TDR

- **Vznik odrazu a činitel odrazu Γ**: Odraz vzniká v každém místě změny charakteristické impedance vedení: `Γ = (Z_L − Z_0) / (Z_L + Z_0)`. Pro přizpůsobené vedení (`Z_L = Z_0`) je `Γ = 0`; při rozpojení (`Z_L → ∞`) je `Γ = +1` (kladný odraz, napětí se zdvojí); při zkratu (`Z_L = 0`) je `Γ = −1` (záporný odraz, napětí zanikne).

- **Útlum odrazu (RL) a PSV (VSWR)**: Kvalitu přizpůsobení vyjadřují rovnocenné veličiny `RL = −20·log₁₀|Γ|` (kladné číslo v dB, zatímco `|S_11|` v dB je záporné), poměr stojatých vln `PSV = (1 + |Γ|) / (1 − |Γ|)` (ideál `PSV = 1`) a podíl odraženého výkonu `P_odr / P_dop = |Γ|²`. Větší RL a menší PSV znamenají lepší přizpůsobení.

- **Princip TDR (Time Domain Reflectometry)**: Generátor vyšle do vedení rychlou napěťovou hranu a vzorkovací osciloskop měří na začátku vedení vracející se odrazy v čase `Δt`. Vzdálenost poruchy je `l = (v_p · Δt) / 2`, kde rychlost šíření `v_p = VF · c` (`VF` je činitel zkrácení kabelu, dělení 2 odpovídá cestě tam a zpět).

- **Identifikace nehomogenit na TDR**: Přizpůsobená zátěž úroveň nezmění; rozpojení úroveň zdvojí; zkrat ji srazí na nulu; odpor `R > Z_0` vyvolá trvalé zvýšení; parazitní kapacita způsobí krátký záporný pokles a návrat; parazitní indukčnost vyvolá krátký kladný překmit a návrat.

**Převodní tabulka míry odrazu a přizpůsobení (str. 35)**

| |Γ| | S₁₁ [dB] | RL [dB] | PSV (VSWR) | Odražený výkon |
| --- | --- | --- | --- | --- |
| 0 | −∞ | ∞ | 1,00 | 0 % |
| 0,1 | −20 | 20 | 1,22 | 1 % |
| 0,2 | −14 | 14 | 1,50 | 4 % |
| 0,33 | −9,6 | 9,6 | 2,00 | 11 % |
| 1 | 0 | 0 | ∞ | 100 % |

### 1.6 6. Logická analýza a demonstrační úloha s RC filtrem

- **Princip logického analyzátoru (LA)**: Porovnává vstupní napětí na desítkách až stovkách kanálů s prahovou úrovní `U_th` a ukládá jen 1bitové stavy 0/1 (nikoli analogový tvar hrany). Nabízí velmi dlouhou paměť (až Gvzorků), složité spouštění a protokolové dekodéry.

- **Časový (timing) vs. stavový (state) režim**: Časový režim vzorkuje podle vlastního rychlého taktu (ukáže časy změn a délky impulzů s nejistotou 1 periody vzorkování, krátký impulz mezi vzorky může uniknout). Stavový režim vzorkuje při zvolené hraně hodin měřeného systému (`CLK`) a ukazuje přesná data čtená systémem (vyžaduje dodržení `t_setup` a `t_hold`).

- **Zachycení sběrnice SPI**: Sleduje se čtveřice signálů `CS` (výběr obvodu v 0), `SCLK` (hodiny), `MOSI` (data z mastera) a `MISO` (data ze slave). Trigger nastavujeme na sestupnou hranu `CS` (1 → 0); dekodér převede bity (MSB první) na bajty v šestnáctkovém zápisu (např. MOSI `0x9A`, MISO `0x3C`).

- **Osciloskop vs. LA (a MSO)**: Osciloskop má 2–8 kanálů s 8–16bitovým rozlišením pro integritu signálu (překmity, zvonění, šum); LA má 16 až stovky 1bitových kanálů pro protokoly a sekvence. Přístroj **MSO** (*Mixed Signal Oscilloscope*) kombinuje obojí se společným triggerem.

- **Demonstrační úloha RC dolní propust (`R = 1 kΩ`, `C = 100 nF`)**: Mezní kmitočet je `f_c = 1 / (2·π·R·C) ≈ 1,59 kHz` (`|H| = 1 / √(1 + (f/f_c)²)`). Generátor budí sinus 1 kHz a log. sweep 100 Hz–100 kHz; osciloskop ukáže při 1 kHz pokles výstupu na `≈ 0,85` vstupu a fázový posun `≈ −32°`; spektrální analyzátor ukáže potlačení vyšších harmonických obdélníku; VNA změří kompletní `S_21` (−3 dB na `f_c`, sklon −20 dB/dekádu, fáze `0° → −90°`, na `f_c` `−45°`) i vstupní odraz `S_11`.

> [!TIP] **Syntéza všech pohledů na jednom RC filtru**
> Jednoduchá RC dolní propust propojuje celou přednášku: generátor dodá definované buzení (sinus i logaritmický sweep), osciloskop změří okamžitý útlum a fázové zpoždění v čase, spektrální analyzátor potvrdí potlačení vyšších harmonických a VNA vykreslí přesnou Bodeho charakteristiku S₂₁ i odraz S₁₁.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Funkční generátor v režimu 50 Ω ukazuje napětí na 50 Ω zátěži (polovinu U₀); na vstupu osciloskopu 1 MΩ (Hi-Z) naměříte dvojnásobek.
- Doba náběhu hrany t_r určuje šířku spektra (BW ≈ 0,35 / t_r); osciloskop i se sondou má mít pásmo 3–5× širší.
- 0 dBm = 1 mW (≈ 224 mV RMS na 50 Ω); pravidla: +3 dB ≈ 2× výkon, +10 dB = 10× výkon, +20 dB = 10× napětí.
- Na spektrálním analyzátoru 10× užší RBW sníží šumové dno o 10 dB, ale prodlouží dobu sweepu 100×; VBW jen vyhlazuje křivku.
- VNA měří velikost i fázi pomocí vln R (dopadající), A (odražená), B (prošlá): S₁₁ = A/R, S₂₁ = B/R; před měřením se kalibruje standardy SOLT.
- Vzdálenost poruchy na TDR je l = (VF · c · Δt) / 2; rozpojení zdvojí úroveň (Γ = +1), zkrat ji srazí na nulu (Γ = −1).
- Logický analyzátor ukládá jen 1bitové stavy podle prahu U_th na desítkách kanálů (časový vs. stavový režim); elektrické vady řeší osciloskop.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Poměr Hi-Z / 50 Ω | **2× napětí** | 1 Vpp při 50 Ω na generátoru dá ≈ 2 Vpp na 1 MΩ vstupu osciloskopu |
| Pásmo osciloskopu vs. hrana | **3–5× BW** | Pro t_r = 3,5 ns (BW ≈ 100 MHz) je třeba osciloskop 300–500 MHz |
| 0 dBm na 50 Ω | **1 mW / 224 mV** | +30 dBm = 1 W (7,07 V); −30 dBm = 1 µW (7,07 mV) |
| Max. vstup spektr. analyzátoru | **typicky +30 dBm** | Vstup nesnese žádné DC napětí a vysoký výkon jej zničí |
| Vliv 10× užšího RBW | **−10 dB šum, 100× čas** | Span 1 MHz: RBW 10 kHz ≈ 20 ms → 1 kHz ≈ 2 s → 100 Hz ≈ 200 s |
| S₁₁ = −20 dB | **|Γ| = 0,1; PSV = 1,22** | RL = 20 dB, odráží se pouze 1 % dopadajícího výkonu |
| RC dolní propust (1 kΩ, 100 nF) | **f_c ≈ 1,59 kHz** | Pokles −3 dB, fáze −45° na f_c, sklon −20 dB/dekádu |

### Důležité vzorce

- **Dělič výstupu generátoru 50 Ω**: `U_L = U_0 · R_L / (50 Ω + R_L)` *(jednotky: V)* — Pro R_L = 50 Ω je U_L = U_0 / 2; pro R_L → ∞ (Hi-Z) je U_L ≈ U_0
  - *Symboly:* `U_L` = napětí na připojené zátěži (V); `U_0` = napětí vnitřního ideálního zdroje (V); `R_L` = impedance zátěže (Ω)
- **Šířka pásma z doby náběhu**: `BW ≈ 0,35 / t_r` *(jednotky: Hz)* — t_r se měří mezi 10 % a 90 % amplitudy pulzu
  - *Symboly:* `BW` = šířka pásma (−3 dB) (Hz); `t_r` = doba náběhu hrany (10–90 %) (s)
- **Kmitočet a krok DDS syntézy**: `f_out = (M · f_clk) / 2^n ; Δf = f_clk / 2^n` *(jednotky: Hz)* — Při f_clk = 125 MHz a n = 32 bitů je Δf ≈ 0,029 Hz
  - *Symboly:* `f_out` = výstupní kmitočet DDS (Hz); `M` = ladicí slovo akumulátoru fáze (—); `f_clk` = referenční hodinový takt (Hz); `n` = bitová šířka akumulátoru fáze (bit)
- **Výstupní kmitočet PLL syntezátoru**: `f_out = (N / R) · f_ref` *(jednotky: Hz)* — Krok ladění je dán porovnávacím kmitočtem f_ref / R
  - *Symboly:* `f_out` = výstupní kmitočet VCO v závěsu (Hz); `f_ref` = kmitočet referenčního oscilátoru (Hz); `R` = dělicí poměr reference (—); `N` = dělicí poměr zpětné vazby (—)
- **Výkon v dBm a efektivní napětí**: `P_dBm = 10 · log₁₀(P / 1 mW) ; U_RMS = √(P · R)` *(jednotky: dBm ; V)* — Pro R = 50 Ω odpovídá 0 dBm (1 mW) napětí 224 mV
  - *Symboly:* `P_dBm` = výkonová úroveň vůči 1 mW (dBm); `P` = činný výkon (W); `U_RMS` = efektivní napětí na zátěži (V); `R` = impedance zátěže (typicky 50 Ω) (Ω)
- **Doba sweepu a šumové dno spektr. analyzátoru**: `T_s ≈ k · span / RBW² ; ΔN_dB = 10 · log₁₀(RBW₁ / RBW₂)` *(jednotky: s ; dB)* — Konstanta k ≈ 2 až 3; zúžení RBW 10× prodlouží sweep 100×
  - *Symboly:* `T_s` = doba jednoho rozmítání (s); `span` = rozmítaný kmitočtový rozsah (Hz); `RBW` = šířka pásma IF filtru (Hz); `ΔN_dB` = pokles šumového dna (dB)
- **Činitel odrazu, útlum odrazu (RL) a PSV**: `Γ = (Z_L − Z_0)/(Z_L + Z_0) ; RL = −20·log₁₀|Γ| ; PSV = (1+|Γ|)/(1−|Γ|)` *(jednotky: — ; dB ; —)* — Podíl odraženého výkonu je |Γ|²
  - *Symboly:* `Γ` = komplexní činitel odrazu (—); `Z_L` = impedance zátěže (Ω); `Z_0` = charakteristická impedance vedení (Ω); `RL` = útlum odrazu (Return Loss) (dB); `PSV` = poměr stojatých vln (VSWR) (—)
- **Vzdálenost poruchy na vedení (TDR)**: `l = (v_p · Δt) / 2 ; v_p = VF · c` *(jednotky: m)* — Dělení 2 zohledňuje cestu vlny k poruše a zpět
  - *Symboly:* `l` = vzdálenost místa odrazu (poruchy) (m); `v_p` = rychlost šíření signálu ve vedení (m/s); `VF` = činitel zkrácení kabelu (velocity factor) (—); `Δt` = čas mezi vysláním hrany a návratem odrazu (s)

### Mnemotechnické pomůcky

- **Indexy S_ij**: Čti pozpátku jako směr signálu — `j` je brána buzení (odkud jdeme), `i` je brána měření (kam dojdeme): `S₂₁` jde z 1 do 2.
- **Kalibrace SOLT**: **S**hort (zkrat, Γ = −1), **O**pen (rozpojeno, Γ = +1), **L**oad (zátěž 50 Ω, Γ = 0), **T**hrough (propojeno, S₂₁ = 1).
- **RBW vs. VBW**: **R**BW = **R**ozlišení a šum (platíš časem na druhou: 10× užší = 100× pomalejší); **V**BW = **V**yhlazení „trávy“ na displeji.
- **TDR dvojka**: Signál musí k poruše doběhnout i vrátit se zpět, proto vzdálenost `v_p · Δt` vždy dělíme dvěma.

### Rychlé srovnání

**Rychlé srovnání analyzátorů podle měřené domény a úlohy (str. 5, 26, 42, 44)**

| Přístroj | Doména / otázka | Vlastní buzení | Klíčové parametry | Typická úloha |
| --- | --- | --- | --- | --- |
| Osciloskop | Časová: Jak vypadá napětí v čase? | Ne (externí) | 2–8 kanálů, 8–16 bitů, pásmo BW | Tvar, překmity, zvonění, t_r |
| Spektrální analyzátor | Kmitočtová: Co je v signálu? | Ne (jen vstup) | Span, Ref Level, Attenuation, RBW, VBW | Harmonické (THD), šum, rušení EMC |
| VNA (obvodový) | Kmitočtová: Co udělal DUT? | Ano (zdroj + R, A, B) | S-parametry (\|H\| i fáze), kalibrace SOLT | Filtry, zesilovače, přizpůsobení |
| Reflektometr (TDR) | Časová (vedení): Kde je porucha? | Ano (rychlá hrana) | VF, Δt, Γ, útlum odrazu RL, PSV | Vzdálenost a typ poruchy kabelu |
| Logický analyzátor | Logická: Jaké stavy jsou na vodičích? | Ne (externí) | 16–stovky kanálů (1 bit), U_th, timing/state | Časování, sběrnice a protokoly (SPI) |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 9)*

**Proč funkční generátor nastavený na 1 Vpp / 50 Ω ukáže na vstupu osciloskopu (1 MΩ, Hi-Z) přibližně 2 Vpp?**

<details><summary>Nápověda</summary>

Uvažujte náhradní schéma výstupu generátoru jako napěťový dělič.

</details>

<details><summary>Vzorová odpověď</summary>

Výstup generátoru se modeluje jako ideální zdroj napětí U₀ v sérii s výstupním odporem 50 Ω. V režimu zátěže „50 Ω“ generátor na displeji zobrazuje poloviční napětí U₀/2, které vznikne na 50 Ω děliči při správném zakončení. Při připojení na vstup osciloskopu s impedancí 1 MΩ (Hi-Z) dělič téměř nedělí, takže na vstupu osciloskopu je plné napětí zdroje naprázdno U₀ ≈ 2 Vpp. Pro shodu údajů je třeba na generátoru nastavit Output Load = High Z, nebo vstup osciloskopu zakončit 50 Ω průchozím terminátorem.

**Klíčové pojmy:** `výstupní impedance 50 Ω`, `dělič napětí`, `Hi-Z (1 MΩ)`, `napětí naprázdno U₀`

</details>

### Otázka 2 `[Základ]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 12)*

**Jaký je rozdíl mezi lineárním a logaritmickým rozmítáním (sweep) a kdy se které z nich používá?**

<details><summary>Nápověda</summary>

Porovnejte rozložení času na kmitočtovou osu u úzkopásmových a širokopásmových měření.

</details>

<details><summary>Vzorová odpověď</summary>

Lineární sweep mění kmitočet rovnoměrně podle vztahu f(t) = f_start + (f_stop − f_start)·(t / T_s), takže za každou sekundu projde stejný počet Hz; hodí se pro úzká pásma a vyšetřování rezonancí. Logaritmický sweep mění kmitočet exponenciálně (f(t) = f_start · (f_stop/f_start)^(t/T_s)) a věnuje každé kmitočtové dekádě stejný čas, což přímo odpovídá logaritmické ose Bodeho diagramu u širokopásmových filtrů. Například při přeladění 100 Hz → 100 kHz za 1 s stráví logaritmický sweep na každé ze tří dekád 0,33 s, zatímco lineární jen 9 ms v nejnižší dekádě.

**Klíčové pojmy:** `lineární sweep`, `logaritmický sweep`, `doba sweepu T_s`, `Bodeho diagram`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 13)*

**Vysvětlete princip přímé číslicové syntézy (DDS), uveďte vzorce pro výstupní kmitočet a krok Δf a shrňte její výhody a omezení.**

<details><summary>Nápověda</summary>

Popište řetězec akumulátor fáze → tabulka LUT → DAC → rekonstrukční filtr.

</details>

<details><summary>Vzorová odpověď</summary>

V DDS se v každém taktu referenčních hodin f_clk přičítá do n-bitového akumulátoru fáze ladicí slovo M, čímž vzniká digitální rampa fáze od 0 do 2π. Převodní tabulka (LUT) převede fázi na vzorky sinusu, D/A převodník vytvoří schodovitý signál a rekonstrukční dolní propust jej vyhladí. Výstupní kmitočet je f_out = (M · f_clk) / 2^n a rozlišení Δf = f_clk / 2^n. Hlavními výhodami jsou mimořádně jemné ladění (setiny Hz), okamžité přeladění bez skoku fáze a přesný fázový posun mezi kanály; omezením jsou zrcadlové složky vzorkování, kvantizační šum a spury.

**Klíčové pojmy:** `akumulátor fáze`, `ladicí slovo M`, `tabulka LUT`, `rekonstrukční filtr`, `spury`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 10)*

**Jak se rychlejší hrana obdélníkového signálu projeví v jeho kmitočtovém spektru a jaký požadavek klade na šířku pásma měřicí sestavy?**

<details><summary>Nápověda</summary>

Vzpomeňte na vztah BW ≈ 0,35 / t_r a pokles harmonických u obdélníku.

</details>

<details><summary>Vzorová odpověď</summary>

Obdélník se střídou 50 % obsahuje liché harmonické, jejichž amplituda klesá relativně pomalu (∝ 1/n). Čím ostřejší a rychlejší je hrana (menší doba náběhu t_r mezi 10 % a 90 %), tím více vyšších harmonických má významnou úroveň a spektrum signálu je širší podle přibližného vztahu BW ≈ 0,35 / t_r. Aby osciloskop (včetně sondy a kabelů) hranu nezkreslil a neprodloužil, musí mít šířku pásma 3–5× větší, než odpovídá měřené hraně (např. pro t_r = 3,5 ns je BW ≈ 100 MHz a doporučené pásmo sestavy 300–500 MHz).

**Klíčové pojmy:** `doba náběhu t_r`, `šířka pásma BW`, `liché harmonické`, `pravidlo 3–5×`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 23)*

**Co způsobí zmenšení šířky rozlišovacího filtru RBW na spektrálním analyzátoru a jak se jeho účinek liší od filtru VBW?**

<details><summary>Nápověda</summary>

Uveďte kvantitativní dopad na šumové dno a dobu sweepu při 10× užším RBW.

</details>

<details><summary>Vzorová odpověď</summary>

RBW (Resolution Bandwidth) je šířka pásma mezifrekvenčního filtru, která určuje kmitočtové rozlišení: dva signály bližší než RBW splynou v jednu čáru. Zúžení RBW zlepší rozlišení blízkých složek a sníží šumové dno o ΔN_dB = 10·log₁₀(RBW₁/RBW₂), ale výrazně zpomalí měření, protože doba sweepu roste nepřímo úměrně s druhou mocninou RBW (T_s ≈ k·span/RBW² — 10× užší RBW znamená o 10 dB nižší šum a 100× delší sweep). Oproti tomu video filtr VBW pouze vyhlazuje zobrazenou křivku po detektoru (zklidňuje „trávu“ šumu), ale rozlišení ani šumové dno nemění.

**Klíčové pojmy:** `RBW`, `VBW`, `doba sweepu`, `šumové dno`

</details>

### Otázka 6 `[Chyták]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 24)*

**Jak pomocí spektrálního analyzátoru a jednotky dBc vypočítáte celkové harmonické zkreslení (THD)? Ilustrujte na příkladu, kdy má 2. harmonická −40 dBc a 3. harmonická −46 dBc.**

<details><summary>Nápověda</summary>

Převeďte dBc na poměr napětí U_n / U_1 = 10^(L/20) a sečtěte je kvadraticky.

</details>

<details><summary>Vzorová odpověď</summary>

Jednotka dBc vyjadřuje útlum harmonické složky v decibelech pod základní složkou (nosnou), kterou přímo změříme pomocí Delta markeru. Poměr napětí n-té harmonické k základní složce vypočteme jako U_n/U_1 = 10^(L/20). Pro L₂ = −40 dBc dostaneme 10^(−40/20) = 0,01 (1 %) a pro L₃ = −46 dBc je to 10^(−46/20) ≈ 0,005 (0,5 %). Celkové harmonické zkreslení je dáno kvadratickým součtem THD = √((U₂/U₁)² + (U₃/U₁)² + …), v tomto příkladu tedy √(1² + 0,5²) % ≈ 1,12 %.

**Klíčové pojmy:** `dBc`, `Delta marker`, `THD`, `harmonické složky`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 27)*

**Jaký je rozdíl mezi skalárním (SNA) a vektorovým (VNA) obvodovým analyzátorem a jaký je účel kalibrace SOLT?**

<details><summary>Nápověda</summary>

Zaměřte se na měření fáze, interní přijímače a posun referenční roviny.

</details>

<details><summary>Vzorová odpověď</summary>

Skalární obvodový analyzátor (SNA) používá jednoduché diodové detektory a měří pouze velikost přenosu nebo odrazu |H(f)|, což stačí pro rychlou kontrolu útlumu. Vektorový analyzátor (VNA) má koherentní přijímače R, A, B se společným oscilátorem, měří tedy amplitudu i fázi φ(f), ze kterých lze určit komplexní impedanci, skupinové zpoždění a provést vektorovou korekci chyb. Kalibrace SOLT (Short, Open, Load, Through) na koncích kabelů změří známé etalony, vypočte chybové členy a matematicky posune referenční rovinu přesně ke konektorům DUT.

**Klíčové pojmy:** `SNA`, `VNA`, `přijímače R, A, B`, `kalibrace SOLT`, `referenční rovina`

</details>

### Otázka 8 `[Základ]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 30)*

**Co vyjadřují S-parametry S₁₁ a S₂₁ u dvojbranu a proč se měří na branách zakončených 50 Ω? Kolik výkonu se odráží při S₁₁ = −20 dB?**

<details><summary>Nápověda</summary>

Vzpomeňte si na vztah mezi S₁₁ v dB, |Γ| a odraženým výkonem |Γ|².

</details>

<details><summary>Vzorová odpověď</summary>

Parametr S₁₁ = b₁/a₁ vyjadřuje vstupní odraz (míru přizpůsobení vstupu), zatímco S₂₁ = b₂/a₁ vyjadřuje přenos vpřed (zisk nebo útlum a fázový posun z brány 1 na bránu 2). Na vysokých kmitočtech nelze spolehlivě realizovat stavy naprázdno a nakrátko, proto se obě brány zakončují charakteristickou impedancí 50 Ω, která pohltí vycházející vlnu a zajistí nulovou nežádoucí vstupní vlnu z druhého portu (a₂ = 0). Při S₁₁ = −20 dB platí |Γ| = 10^(−20/20) = 0,1, takže se odráží |Γ|² = 0,01 = 1 % výkonu (RL = 20 dB, PSV = 1,22).

**Klíčové pojmy:** `S₁₁ a S₂₁`, `přizpůsobená brána 50 Ω`, `činitel odrazu Γ`, `PSV`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 37)*

**Jak funguje reflektometrie v časové oblasti (TDR) a jak na jejím záznamu odlišíte rozpojení, zkrat, parazitní kapacitu a parazitní indukčnost?**

<details><summary>Nápověda</summary>

Popište změny napěťové úrovně a vzorec l = v_p · Δt / 2.

</details>

<details><summary>Vzorová odpověď</summary>

TDR vyšle do vedení rychlou napěťovou hranu a vzorkovací osciloskop měří napětí na začátku vedení v čase. Vzdálenost nehomogenity vypočte ze zpoždění odrazu Δt jako l = (VF · c · Δt) / 2, kde faktor 2 zohledňuje cestu tam i zpět. Rozpojení (Z_L → ∞, Γ = +1) způsobí skokové zdvojnásobení napěťové úrovně a zkrat (Z_L = 0, Γ = −1) její pokles na nulu. Lokální parazitní kapacita se projeví jen krátkým záporným poklesem s návratem na původní úroveň, zatímco parazitní indukčnost krátkým kladným překmitem s návratem.

**Klíčové pojmy:** `TDR`, `činitel zkrácení VF`, `rozpojení vs. zkrat`, `kapacita vs. indukčnost`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 40)*

**Jak se liší časový (timing) a stavový (state) režim logického analyzátoru a kdy zvolíte logický analyzátor místo osciloskopu?**

<details><summary>Nápověda</summary>

Rozlište zdroj vzorkovacích hodin a typ hledané chyby (elektrická vs. logická).

</details>

<details><summary>Vzorová odpověď</summary>

V časovém režimu (timing) vzorkuje logický analyzátor pravidelně podle vlastního interního taktu, což ukazuje přesné časování hran a délky impulzů (s nejistotou jedné vzorkovací periody), ale krátký impulz mezi vzorky může uniknout. Ve stavovém režimu (state) čte data synchronně při zvolené hraně hodin měřeného systému (CLK) a zobrazuje skutečné hodnoty přenášené sběrnicí (např. hexadecimální bajty), přičemž data musí splňovat časy t_setup a t_hold. Logický analyzátor volíme při hledání logických chyb v sekvencích a protokolech na mnoha linkách (desítky až stovky 1bitových kanálů, dekodéry jako SPI), zatímco pro elektrické problémy tvaru signálu (šum, zvonění, překmit) volíme osciloskop.

**Klíčové pojmy:** `časový režim (timing)`, `stavový režim (state)`, `t_setup a t_hold`, `elektrická vs. logická chyba`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Co označuje pojem „referenční rovina“ v základním měřicím řetězci? *(s. 4)*

- A) Napájení generátoru vůči ochrannému vodiči sítě
- B) Místo na vstupu a výstupu DUT, ke kterému vztahujeme měření po zohlednění vlivu kabelů a konektorů
- C) Střední úroveň stejnosměrného offsetu na výstupu generátoru
- D) Horní čára mřížky na displeji spektrálního analyzátoru (Ref Level)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Místo na vstupu a výstupu DUT, ke kterému vztahujeme měření po zohlednění vlivu kabelů a konektorů  
Propojení (kabely, konektory, sondy) má vlastní útlum, zpoždění a impedanci; kalibrace vztáhne měření přesně ke vstupní a výstupní referenční rovině DUT.

</details>

**2. [Základ]** Sinusový signál z funkčního generátoru má nastavený offset U₀ = +1 V a amplitudu U_m = 2 V. Jakých špičkových hodnot U_max a U_min dosahuje? *(s. 8)*

- A) +3 V a −1 V
- B) +2 V a −2 V
- C) +3 V a +1 V
- D) +1 V a −3 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) +3 V a −1 V  
Špičky leží symetricky kolem offsetu: U_max = U₀ + U_m = +1 + 2 = +3 V a U_min = U₀ − U_m = +1 − 2 = −1 V.

</details>

**3. [Zkouška]** Generátor v režimu „50 Ω“ je nastaven na výstupní napětí 1 Vpp. Jakou hodnotu naměříte na vstupu osciloskopu s impedancí 1 MΩ (Hi-Z)? *(s. 9)*

- A) 0,5 Vpp
- B) 1 Vpp
- C) ≈ 2 Vpp
- D) 4 Vpp

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) ≈ 2 Vpp  
Generátor v režimu 50 Ω zobrazuje napětí na 50 Ω zátěži (polovinu vnitřního zdroje U₀). Na 1 MΩ vstupu dělič téměř nedělí, takže naměříme dvojnásobek (≈ 2 Vpp).

</details>

**4. [Zkouška]** Pulzní signál má dobu náběhu hrany t_r = 3,5 ns (odpovídá šířce pásma ≈ 100 MHz). Jakou šířku pásma by měl mít osciloskop (včetně sondy a kabelů) pro jeho přesné měření? *(s. 10)*

- A) 20 až 50 MHz
- B) Přesně 100 MHz
- C) 120 až 150 MHz
- D) 300 až 500 MHz (3–5× větší)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 300 až 500 MHz (3–5× větší)  
Aby měřicí řetězec hranu nezkreslil, doporučuje se šířka pásma osciloskopu, sondy a kabelů 3–5× větší než BW signálu (300–500 MHz).

</details>

**5. [Základ]** K čemu slouží výstup Sync na funkčním nebo pulzním generátoru? *(s. 11)*

- A) Vydává impulz v okamžiku spuštění pulzu, burstu či sweepu pro stabilní synchronizaci (trigger) osciloskopu
- B) Slouží k napájení měřeného obvodu stejnosměrným offsetem
- C) Připojuje referenční 50 Ω zakončení ke vzdálenému konci koaxiálního kabelu
- D) Převádí výstupní výkon z wattů na jednotky dBm

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Vydává impulz v okamžiku spuštění pulzu, burstu či sweepu pro stabilní synchronizaci (trigger) osciloskopu  
Výstup Sync (případně Marker u sweepu) generuje synchronizační impulz, na který spouštíme osciloskop pro stabilní zobrazení i u složitých průběhů.

</details>

**6. [Zkouška]** Jaké kmitočtové rozlišení Δf má syntezátor DDS s hodinovým taktem f_clk = 125 MHz a 32bitovým akumulátorem fáze? *(s. 13)*

- A) ≈ 125 Hz
- B) ≈ 2,9 Hz
- C) ≈ 0,029 Hz
- D) ≈ 0,00029 Hz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) ≈ 0,029 Hz  
Krok ladění DDS je Δf = f_clk / 2^n = 125·10⁶ / 2³² ≈ 0,029 Hz.

</details>

**7. [Zkouška]** Jaký výstupní kmitočet generuje PLL syntezátor ve stavu zavěšení při f_ref = 10 MHz, děliči reference R = 10 a děliči zpětné vazby N = 2400? *(s. 14)*

- A) 240 MHz (krok 10 MHz)
- B) 2,4 GHz (krok 1 MHz)
- C) 24 GHz (krok 100 kHz)
- D) 4,17 MHz (krok 1 MHz)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 2,4 GHz (krok 1 MHz)  
Podle vztahu f_out = (N / R) · f_ref = (2400 / 10) · 10 MHz = 2 400 MHz = 2,4 GHz s krokem f_ref / R = 1 MHz.

</details>

**8. [Zkouška]** RF generátor dodává výkon +5 dBm, signál projde kabelem s útlumem 3 dB a zesilovačem se ziskem +20 dB. Jaký je výsledný výkon na výstupu? *(s. 16)*

- A) +12 dBm (≈ 15,8 mW)
- B) +28 dBm (≈ 631 mW)
- C) +17 dBm (≈ 50 mW)
- D) +22 dBm (≈ 158 mW)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) +22 dBm (≈ 158 mW)  
Decibely mění násobení na sčítání: +5 − 3 + 20 = +22 dBm, což odpovídá výkonu 10^(22/10) mW ≈ 158 mW.

</details>

**9. [Základ]** Jaké efektivní napětí U_RMS odpovídá výkonu 0 dBm (1 mW) na zátěži 50 Ω? *(s. 16)*

- A) 224 mV
- B) 707 mV
- C) 1,00 V
- D) 2,24 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 224 mV  
Ze vztahu U_RMS = √(P · R) = √(0,001 · 50) = √0,05 ≈ 0,224 V = 224 mV.

</details>

**10. [Zkouška]** Které harmonické složky jsou obsaženy ve spektru ideálního obdélníkového průběhu se střídou 50 % a jak rychle klesají? *(s. 20)*

- A) Všechny harmonické (sudé i liché) s poklesem ∝ 1/n²
- B) Pouze liché harmonické s poklesem ∝ 1/n
- C) Pouze liché harmonické s poklesem ∝ 1/n²
- D) Pouze sudé harmonické s poklesem ∝ 1/n

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Pouze liché harmonické s poklesem ∝ 1/n  
Obdélník se střídou 50 % má jen liché harmonické (3f₀, 5f₀…) klesající jako 1/n (3f₀ je −9,5 dB, 5f₀ je −14 dB). Pokles 1/n² mají liché harmonické trojúhelníku.

</details>

**11. [Chyták]** V superheterodynním spektrálním analyzátoru je lokální oscilátor přeladěn na f_LO = 1 500 MHz a pevná mezifrekvence činí f_IF = 500 MHz. Jaký vstupní kmitočet f_in = f_LO − f_IF analyzátor právě měří? *(s. 21)*

- A) 500 MHz
- B) 2 000 MHz
- C) 1 000 MHz
- D) 750 MHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1 000 MHz  
Podle principu směšování v analyzátoru platí f_in = f_LO − f_IF = 1 500 − 500 = 1 000 MHz (případný zrcadlový kmitočet 2 000 MHz potlačí vstupní předselektor).

</details>

**12. [Chyták]** Při stejném kmitočtovém rozsahu (Span = 1 MHz) snížíte šířku rozlišovacího filtru RBW 10× (např. z 10 kHz na 1 kHz). Jak se změní šumové dno a doba sweepu? *(s. 23)*

- A) Šumové dno klesne o 20 dB a doba sweepu vzroste 10×
- B) Šumové dno klesne o 3 dB a doba sweepu vzroste 10×
- C) Šumové dno se nezmění a doba sweepu vzroste 100×
- D) Šumové dno klesne o 10 dB a doba sweepu vzroste 100×

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Šumové dno klesne o 10 dB a doba sweepu vzroste 100×  
Platí ΔN_dB = 10·log₁₀(10) = 10 dB a doba sweepu T_s ∝ 1/RBW², tedy 10² = 100× delší (z ≈ 20 ms na ≈ 2 s).

</details>

**13. [Zkouška]** Co vyjadřuje údaj −40 dBc u druhé harmonické na displeji spektrálního analyzátoru? *(s. 24)*

- A) Absolutní výkon harmonické je −40 dBm (100 pW)
- B) Harmonická je o 40 dB slabší než základní složka (nosná, carrier)
- C) Vstupní atenuátor analyzátoru je nastaven na útlum 40 dB
- D) Celkové harmonické zkreslení zesilovače je rovno 40 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Harmonická je o 40 dB slabší než základní složka (nosná, carrier)  
Jednotka dBc udává úroveň v decibelech vztaženou k nosné / základní složce (carrier). Hodnota −40 dBc odpovídá poměru napětí 10^(−40/20) = 0,01 = 1 %.

</details>

**14. [Základ]** Kterou vlnu měří interní přijímač R uvnitř vektorového obvodového analyzátoru (VNA)? *(s. 28)*

- A) Vlnu dopadající na DUT ze zdroje (referenci)
- B) Vlnu odraženou zpět z brány 1
- C) Vlnu prošlou přes DUT na bránu 2
- D) Tepelný šum vnějšího prostředí

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Vlnu dopadající na DUT ze zdroje (referenci)  
Přijímač R měří dopadající vlnu ze zdroje jako referenci, A měří vlnu odraženou od DUT a B vlnu prošlou na bránu 2 (S₁₁ = A/R, S₂₁ = B/R).

</details>

**15. [Zkouška]** Který S-parametr dvojbranu popisuje přenos vpřed (zisk nebo útlum a fázi z brány 1 na bránu 2)? *(s. 30)*

- A) S₁₁ = b₁ / a₁
- B) S₁₂ = b₁ / a₂
- C) S₂₁ = b₂ / a₁
- D) S₂₂ = b₂ / a₂

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) S₂₁ = b₂ / a₁  
U S_ij udává první index (i = 2) bránu měření a druhý index (j = 1) bránu buzení; S₂₁ = b₂/a₁ je tedy přenos vpřed při 50 Ω zakončené bráně 2.

</details>

**16. [Chyták]** Které čtyři kalibrační etalony představuje zkratka SOLT při kalibraci VNA? *(s. 32)*

- A) Sweep, Offset, Limit, Trigger
- B) Short, Open, Load, Through
- C) Span, Output, Level, Time
- D) Source, Oscillator, Line, Termination

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Short, Open, Load, Through  
SOLT znamená Short (zkrat, Γ = −1), Open (rozpojení, Γ = +1), Load (50 Ω zátěž, Γ = 0) a Through (přímé propojení bran, S₂₁ = 1).

</details>

**17. [Zkouška]** Reflektometr TDR naměřil u kabelu s činitelem zkrácení VF = 0,66 odraz za Δt = 50 ns. V jaké vzdálenosti od začátku vedení se nachází porucha? *(s. 48)*

- A) ≈ 19,8 m
- B) ≈ 9,90 m
- C) ≈ 15,0 m
- D) ≈ 4,95 m

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) ≈ 4,95 m  
Ze vztahu l = (VF · c · Δt) / 2 = (0,66 · 3·10⁸ · 50·10⁻⁹) / 2 ≈ 4,95 m.

</details>

**18. [Zkouška]** Na jaký signál a hranu je nejvhodnější nastavit trigger logického analyzátoru pro spolehlivé zachycení začátku přenosu na sběrnici SPI? *(s. 41)*

- A) Přechod signálu CS (výběr obvodu) z 1 do 0
- B) Libovolná vzestupná hrana datové linky MISO
- C) Přechod signálu CS z 0 do 1 na konci rámce
- D) Trvale vysoká úroveň hodin SCLK

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Přechod signálu CS (výběr obvodu) z 1 do 0  
Signál CS je aktivní v nule (nula značí probíhající přenos), proto trigger na sestupnou hranu CS (1 → 0) zachytí přesně začátek komunikace.

</details>

**19. [Základ]** Voltmetr přepnutý do režimu AC změří u sinusového signálu kromě efektivní hodnoty střídavé složky také přidaný stejnosměrný offset. *(s. 8)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Offset přidává stejnosměrnou (DC) složku, kterou voltmetr v režimu AC blokuje a neměří (měří jen U_RMS = U_m / √2).

</details>

**20. [Zkouška]** Zmenšení šířky video filtru VBW na spektrálním analyzátoru zlepší kmitočtové rozlišení dvou blízkých spektrálních čar a sníží úroveň šumového dna. *(s. 23)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
VBW pouze vyhlazuje zobrazenou křivku po detektoru (zklidňuje „trávu“ šumu); kmitočtové rozlišení i úroveň šumového dna určuje filtr RBW.

</details>

**21. [Základ]** Spektrální analyzátor nemá vlastní budicí zdroj a měří obsah přivedeného signálu, zatímco obvodový analyzátor (VNA) si buzení vytváří sám a porovnává je s odezvou DUT. *(s. 26)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Spektrální analyzátor odpovídá na otázku „Co je v signálu?“ (úrovně v dBm), kdežto VNA měří poměrovou odezvu obvodu vůči vlastnímu buzení.

</details>

**22. [Chyták]** Po provedení kalibrace SOLT na VNA můžeme podle potřeby přidat propojovací adaptér nebo vyměnit měřicí kabel, protože analyzátor si změnu sám dokoriguje. *(s. 32)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Kalibrace platí výhradně pro daný rozsah, počet bodů, výkon a přesně tu fyzickou sestavu kabelů a adaptérů; jakákoli výměna či hrubé ohýbání kalibraci znehodnotí.

</details>

**23. [Zkouška]** Na záznamu TDR se parazitní kapacita projeví krátkým poklesem napětí s návratem na původní úroveň, zatímco parazitní indukčnost způsobí krátký překmit s návratem. *(s. 37)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Krátký pokles a návrat značí kapacitní nehomogenitu (dočasně nižší impedance), krátký překmit a návrat značí indukční nehomogenitu.

</details>

**24. [Základ]** Osciloskop má méně kanálů (2–8) s vysokým svislým rozlišením (8–16 bitů) pro zkoumání integrity signálu, kdežto logický analyzátor nabízí desítky až stovky 1bitových kanálů pro protokoly a sekvence. *(s. 42)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Přístroje se doplňují: osciloskop řeší analogový tvar, překmity a šum, logický analyzátor digitální časování, sběrnice a dlouhé záznamy (až Gvzorků).

</details>

**25. [Základ]** Přibližný vztah mezi potřebnou šířkou pásma BW a dobou náběhu hrany t_r zní: BW ≈ ___ / t_r. *(s. 10)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 0,35  
Ze vztahu BW ≈ 0,35 / t_r vychází např. pro hranu t_r = 3,5 ns šířka pásma BW ≈ 100 MHz.

</details>

**26. [Zkouška]** Nemodulovaná nosná vlna s přesným kmitočtem a výkonem z RF generátoru se označuje dvoupísmennou zkratkou ___ (z anglického continuous wave). *(s. 15)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** CW  
CW (continuous wave) představuje základní nemodulovaný testovací RF signál.

</details>

**27. [Základ]** Na displeji spektrálního analyzátoru se celková šířka zobrazeného kmitočtového rozsahu kolem středního kmitočtu Center označuje anglickým názvem ___. *(s. 22)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Span  
Vodorovnou kmitočtovou osu nastavujeme buď pomocí Center a Span (šířka rozsahu), nebo krajními body Start a Stop.

</details>

**28. [Chyták]** Pokud je činitel odrazu |Γ| = 0,1 (S₁₁ = −20 dB), činí poměr stojatých vln PSV (VSWR) na vedení ___. *(s. 35)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1,22  
Dosazením do PSV = (1 + |Γ|) / (1 − |Γ|) = 1,1 / 0,9 ≈ 1,22.

</details>

**29. [Zkouška]** Režim logického analyzátoru, který čte logické hodnoty na vstupech pouze při zvolené hraně hodinového signálu měřeného systému (CLK), se nazývá ___ režim (state). *(s. 40)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** stavový  
Stavový režim (state) používá hodiny samotného systému (CLK), a zachycuje tak přesně ta data, která systém skutečně přečetl.

</details>

**30. [Chyták]** Mezní kmitočet f_c (−3 dB) RC dolní propusti s odporem R = 2,2 kΩ a kondenzátorem C = 10 nF je přibližně ___ kHz (na dvě desetinná místa). *(s. 48)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 7,23  
Výpočet podle kontrolní úlohy: f_c = 1 / (2·π·2 200·10⁻⁸) ≈ 7 234 Hz ≈ 7,23 kHz.

</details>
