# 00 — Obecné základy měřicí techniky a nejčastější zkouškové otázky

> **Zdroje:** Průřez MT 1–13 (FAI UTB ve Zlíně)  
> **Klíčová slova:** Průřez MT 1–13, Zkouškový přehled, Metrologie a nejistoty, Signály, šum a přizpůsobení, OZ, filtry a převodníky, Přístroje a sběrnice, Optická vlákna a lasery

Tento průřezový modul spojuje klíčové principy, vzorce, číselné hodnoty a zkouškové chytáky ze všech třinácti přednášek předmětu Měřicí technika (MT 1–MT 13). Slouží jak k rychlému úvodnímu zorientování v celém měřicím řetězci od snímače a sběrnice přes úpravu signálu a A/D převod až po přístrojovou a optickou techniku, tak k závěrečnému opakování před zkouškou.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Automatizovaná pracoviště, sběrnice a řízení přístrojů (MT 1)
  - 2. 2. Jednotky SI, metrologie, chyby a nejistoty měření (MT 2, MT 3)
  - 3. 3. Signály, šum, SNR a impedanční přizpůsobení (MT 4, MT 5)
  - 4. 4. Operační zesilovače a analogové kmitočtové filtry (MT 6, MT 8)
  - 5. 5. A/D a D/A převodníky a vzorkování (MT 7)
  - 6. 6. Přístroje: multimetry, generátory, analyzátory a osciloskopy (MT 9, MT 10, MT 11)
  - 7. 7. Optická vlákna a lasery (MT 12, MT 13)
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (20)**
- **4. Kvíz (40 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Automatizovaná pracoviště, sběrnice a řízení přístrojů (MT 1)

- **Tři hardwarové architektury systému (MT 1, s. 3–5)**: A) samostatný stolní přístroj + externí PC (USB, LAN, GPIB, RS-232); B) modulární rám (VXI, PXI/PXIe, AXIe) + externí PC; C) modulární rám s kontrolerem (PC) integrovaným přímo v rámu. Platforma **AXIe** (od r. 2009, PCIe) nabízí oproti PXIe 5,6× větší prostor pro kartu a až **200 W/slot** oproti typickým **38 W/slot** u PXIe.

- **Historický vývoj standardů (MT 1, s. 7–8)**: HPIB (Hewlett-Packard, 1965) → IEEE-488.1 (1975, až 1 MB/s) → IEEE-488.2 (1987, povinné společné příkazy jako `*IDN?`) → SCPI (1990, jednotná stromová syntaxe příkazů) → HS488 (1993, National Instruments, až 8 MB/s).

- **Komunikační rozhraní v praxi (MT 1, s. 31–45)**: RS-232 je dvoubodové (15 m při 19 200 Bd, až 900 m při 2 400 Bd, záporná logika s napětími ±5 až ±15 V na vysílači). GPIB spojí až 15 zařízení (celkem max. 20 m, záporná TTL logika: `L < 0,8 V = log. 1`). USB (USBTMC) obslouží až 127 zařízení (dosah 5 m u USB 2.0). LAN/LXI (max. 100 m) využívá protokoly VXI-11, Raw Socket a nejrychlejší **HiSLIP**.

- **Direct I/O vs. IVI ovladače a vrstva VISA (MT 1, s. 17–25)**: Direct I/O odesílá přímo textové/binární SCPI (rychlejší, zpřístupní všechny funkce); ovladač **IVI** (od r. 1998, 13 tříd přístrojů) přidává konzistenci, zaměnitelnost, simulaci, Range Checking a State Caching. Vrstva **VISA** sjednocuje adresování (`GPIB`, `ASRL`, `USB`, `TCPIP`); při souběhu dvou knihoven instalujte vždy nejprve **NI-VISA** (primární) a pak Keysight VISA v režimu side-by-side.

- **Rychlost přenosu, SCPI a grafické nástroje (MT 1, s. 42–56)**: Krátké příkazy brzdí samotný přístroj (~100 ms změna funkce), ale u velkých bloků dat rozhoduje formát: binární přenos (`FORMat:DATA REAL`, hlavička `#<D><N><data>`) přes LAN HiSLIP zvládne 10 000 bodů za **9,0 ± 0,3 ms**. V Keysight VEE Pro mají objekty datové piny vlevo/vpravo, sekvenční nahoře/dole a asynchronní řídicí vstupy bez vlivu na tok programu.

**Přehled komunikačních sběrnic automatizovaných měřicích pracovišť (MT 1, s. 31–45)**

| Rozhraní | Max. dosah / počet zařízení | Rychlost / poznámka | Typická VISA adresa |
| --- | --- | --- | --- |
| RS-232 (ASRL) | 15 m (19 200 Bd) – 900 m (2 400 Bd) / 1 (point-to-point) | Log. 0: +5 až +15 V; Log. 1: −5 až −15 V | ASRL<port>::INSTR |
| GPIB (IEEE-488) | Max. 20 m celkem / až 15 zařízení | 1 MB/s (IEEE-488.1) až 8 MB/s (HS488); L < 0,8 V = log. 1 | GPIB[board]::adr::INSTR |
| USB (USBTMC) | 5 m (USB 2.0) / až 127 zařízení | Plug & Play; v testech rychlejší než GPIB pro střední bloky | USB::mfg::model::sn::INSTR |
| LAN / LXI | 100 m (CAT5e/6) / prakticky neomezeně | 100 Mbps–10 Gbps; HiSLIP + binární blok nejrychlejší | TCPIP::IP[::název]::INSTR |

> [!IMPORTANT] **Zkoušková klasika: *WAI vs. *OPC? a binární blok #220**
> Příkaz `*WAI` pozastaví zpracování dalších příkazů pouze uvnitř vstupní fronty přístroje, kdežto dotaz `*OPC?` přinutí čekat i řídicí PC, dokud přístroj nevrátí znak `"1"`. U hlavičky `#220` znamená `2` počet číslic délky a `20` přesný počet následujících datových bajtů.

### 1.2 2. Jednotky SI, metrologie, chyby a nejistoty měření (MT 2, MT 3)

- **Měřicí řetězec a metrologie (MT 2, s. 3–12)**: Měření uzavírá zpětnou vazbu regulační smyčky a řetězec má 5 stupňů: snímač → převodník → úprava signálu → zpracování → indikace. Metrologie se dělí na vědeckou (jejím vrcholem je fundamentální), průmyslovou a legální. V řetězci metrologické návaznosti směrem od etalonů ke koncovému měřidlu **nejistota vždy roste**.

- **Soustava SI po redefinici 20. 5. 2019 (MT 2, s. 14–19)**: Všech 7 základních jednotek je fixováno pomocí 7 fyzikálních konstant (`Δν_Cs`, `c`, `h`, `e`, `k`, `N_A`, `K_cd`); kilogram definuje Planckova konstanta `h` a realizuje se např. **Kibbleovými váhami**. Od roku 2022 přibyly předpony `Q` (10³⁰), `R` (10²⁷), `r` (10⁻²⁷) a `q` (10⁻³⁰); předpony se nikdy nezdvojují.

- **Decibely a převody hladin (MT 2, s. 28–38)**: Pro výkonové poměry platí `10·log₁₀(P_2/P_1)`, pro napěťové či proudové poměry (při **shodné impedanci**) `20·log₁₀(U_2/U_1)`. Referenční úroveň `0 dBm = 1 mW` odpovídá na `50 Ω` napětí `0,224 V` a na `75 Ω` napětí `0,274 V`; zisk antény `dBd = dBi − 2,15`.

- **Terminologie VIM 3 a kalibrace vs. seřízení (MT 2, s. 40–50)**: **Pravdivost** (trueness) souvisí se systematickou chybou, **preciznost** (precision) s náhodnou chybou a jejich kombinací je **přesnost** (accuracy). Správný postup je **Kalibrace** (pouze zjistí odchylky s nejistotou) → **Seřízení** (fyzický zásah do přístroje) → následná **Kalibrace**; **Ověření** vydává výrok vyhovuje/nevyhovuje.

- **Chyba, korekce a nejistoty typu A a B (MT 3, s. 2–42)**: Chyba `Δx = x_m − x_ref` má znaménko; známou systematickou složku kompenzujeme korekcí `C = −Δx`, ale **nejistota tím nezmizí** a průměrování ji neodstraní. Složku typu A dává statistika `u_A = s(x)/√n`, složku typu B rozlišení (`res/√12`), specifikace (`mez/√3`) nebo kalibrační certifikát (`U/k`).

- **Šíření nejistot, rozšíření a zaokrouhlení (MT 3, s. 28–45)**: Kombinovaná nejistota nepřímého měření je `u_c(y) = √(∑(A_i·u(x_i))²)`, kde `A_i = ∂f/∂x_i` — pozor na **rozdíl blízkých hodnot** (`z = x − y`), kde relativní nejistota prudce roste. Rozšířená nejistota `U = k·u_c` se zaokrouhluje **vždy nahoru** (začíná-li na 1 nebo 2 → 2 platné číslice; 3 až 9 → 1 platná číslice) a odhad se zarovná na stejný řád.

**Vyhodnocení složek standardní nejistoty typu A a B (MT 3, s. 21–34)**

| Složka nejistoty | Zdroj informace | Předpokládané rozdělení | Vzorec pro standardní nejistotu u |
| --- | --- | --- | --- |
| Typ A (průměr) | n opakovaných odečtů x_i | Normální / Studentovo t | u_A(x̄) = s(x) / √n, kde s(x) = √(∑(x_i − x̄)² / (n − 1)) |
| Typ B (kalibrace) | Kalibrační certifikát (U, k) | Normální | u_B,kal = U / k (nejčastěji k = 2) |
| Typ B (rozlišení) | Nejmenší krok stupnice/displeje res | Rovnoměrné na ⟨−res/2, +res/2⟩ | u_B,res = (res / 2) / √3 = res / √12 |
| Typ B (specifikace) | Analogový (TP) / Digitální (% + dig.) | Rovnoměrné na ⟨−Δ_max, +Δ_max⟩ | u_B,spec = Δ_max / √3 |

> [!WARNING] **Dva časté omyly u nejistot: stejné odečty a malé n**
> 1) Pokud při 5 odečtech naměříte pětkrát totéž číslo, vyjde `u_A = 0`, ale výsledná nejistota **není nulová** — vždy zůstává `u_B,res = res/√12` a `u_B,spec`. 2) Při malém počtu opakování (např. `n = 5`) nezaručuje volba `k = 2` automaticky 95% pokrytí.

### 1.3 3. Signály, šum, SNR a impedanční přizpůsobení (MT 4, MT 5)

- **Klasifikace signálů a spektrum (MT 4, s. 8–20)**: Rozlišujeme signál analogový (spojitý čas i hodnota), kvantovaný (spojitý čas, diskrétní hodnota), vzorkovaný (diskrétní čas, spojitá hodnota) a číslicový (oboje diskrétní). U sinusového signálu platí `φ_s = φ_c + π/2`; symetrický obdélník (střída 50 %) obsahuje jen **liché harmonické** (`f_0, 3f_0, 5f_0, ...`).

- **PSD a tři základní vnitřní šumy (MT 4, s. 22–32)**: Náhodný šum popisuje spektrální výkonová hustota `G⁺(f)` [W/Hz] či [V²/Hz] (`e_n = √G⁺(f)` v [V/√Hz], `U_RMS = σ`). **Tepelný šum** má `u_n,rms = √(4kTRB)` a dostupný výkon `P_n = kTB` (nezávisí na `R`; bílý do ~6,25 THz při 300 K). **Výstřelový šum** vzniká diskrétním průchodem náboje (`i_N = √(2eIB)`). **Blikavý (1/f) šum** (`G_i = K·I^m/f^n`) dominuje na nízkých frekvencích.

- **SNR a šumový činitel F (MT 4, s. 34–37)**: Nekorelované šumy se sčítají výkonově (`U_celk = √(U_1² + U_2²)`). Odstup signál–šum je `SNR_dB = 10·log₁₀(P_s/P_n)`. Šumový činitel `F = SNR_in / SNR_out` je pro běžný lineární zesilovač vždy `≥ 1` (`F_dB ≥ 0 dB`); nízkošumové zesilovače dosahují `F_dB < 1 dB`.

- **Impedanční přizpůsobení v DC a AC obvodech (MT 5, s. 3–17)**: Efektivní hodnota sinu je `U_ef = U_AMP/√2` (síť 230 V má špičku ≈ 325 V). **Výkonové přizpůsobení** (`R_L = R_i`) maximalizuje výkon `P_max = U²/(4R_i)`, ale s účinností jen **50 %**. **Napěťové přizpůsobení** (`R_L ≫ R_i`) minimalizuje chybu zatížením (pro chybu < 1 % musí platit `R_L ≥ 100·R_i`). V AC obvodech platí pro maximální činný výkon komplexně sdružená podmínka `Z_L = Z_i*` (`R_L = R_i`, `X_L = −X_i`).

- **Přenosová vedení a odrazy (MT 5, s. 21–35)**: Kabel se chová jako vedení od délky `l > λ/8` (v PE koaxu `v ≈ 0,66·c`, zpoždění ≈ 5 ns/m). Charakteristická impedance `Z_0 = √(L'/C')` (50 Ω VF/měření, 75 Ω TV, 90 Ω USB, 100 Ω Ethernet) **nezávisí na délce**. Při `Z_L = Z_0` je `Γ = 0`, `PSV = 1`, `RL → ∞`; odražený podíl výkonu je `ρ² = |Γ|²`.

**Druhy impedančního přizpůsobení a jejich cíle (MT 5, s. 11–33)**

| Typ přizpůsobení | Podmínka | Hlavní cíl / vlastnost | Typická aplikace |
| --- | --- | --- | --- |
| Výkonové (DC) | R_L = R_i | Max. výkon P_max = U²/(4R_i), účinnost η = 50 % | Slabé zdroje, VF stupně, vysílače |
| Výkonové (AC) | Z_L(f₀) = Z_i*(f₀) | Kompenzace reaktance (R_L = R_i, X_L = −X_i) | VF zesilovače, anténní přizpůsobení |
| Napěťové | R_L ≫ R_i (pro <1 %: R_L ≥ 100·R_i) | Minimální úbytek napětí na zdroji, η → 100 % | Voltmetry, vstupy osciloskopů, OZ |
| Proudové | R_L ≪ R_i | Přenos proudu bez ovlivnění obvodu | Ampérmetry, proudové smyčky |
| Vlnové (vedení) | Z_L = Z_0 = √(L′/C′) | Nulový odraz: Γ = 0, PSV = 1, RL → ∞ | Koaxiální kabely, vysokorychlostní sběrnice |

> [!IMPORTANT] **Nezáměnná konstanta tepelného šumu a chyba Z_0**
> Dostupný výkon tepelného šumu do přizpůsobené zátěže `P_n = kTB` **nezávisí na odporu R** (faktor `R` v `u_n,rms² = 4kTRB` se vykrátí se jmenovatelem `4R`). Stejně tak charakteristická impedance `Z_0` dlouhého kabelu **neroste s délkou** — závisí jen na geometrii a dielektriku.

### 1.4 4. Operační zesilovače a analogové kmitočtové filtry (MT 6, MT 8)

- **Ideální OZ a pravidla zpětné vazby (MT 6, s. 12–17)**: Ideální OZ má `A_o = ∞`, `Z_in = ∞`, `Z_out = 0` a nulový offset. Při **záporné zpětné vazbě** platí dvě zlatá pravidla: `u_+ = u_−` a `i_+ = i_− = 0`, přičemž `A_CL ≈ 1/β`. Bez zpětné vazby pracuje OZ jako **komparátor** (`u_+ ≠ u_−`), kdy už desítky μV rozdílu přebudí výstup do saturace `±u_sat`.

- **Základní lineární a speciální zapojení OZ (MT 6, s. 19–32)**: Invertující zesilovač má virtuální zem, `Z_in = R_1` a `A_CL = −R_2/R_1` (fáze 180°); neinvertující má vysoké `Z_in` a `A_CL = 1 + R_2/R_1` (0°); sledovač má `A_CL = 1`. Diferenční zesilovač potlačí souhlasnou složku při `R_1·R_4 = R_2·R_3`. Integrátor (`C` v ZV) mění obdélník na trojúhelník; derivátor (`C` na vstupu) na špičkové impulzy; převodník `I → U` snímá proud fotodiody.

- **Frekvenční meze, rychlost přeběhu a reálné chyby OZ (MT 6, s. 34–42)**: Zesílení klesá za `f_c` (−3 dB = 70,7 %) o `−20 dB/dekádu`; platí `BW = GBW / A_CL`. Velké rychlé změny omezuje rychlost přeběhu `SR` (`t ≥ ΔU / SR`). Odolnost vůči souhlasnému signálu a napájení vyjadřují `CMRR` a `PSRR`; pro zdroje s velkou impedancí roste vliv proudového šumu `i_n`.

- **Kmitočtové filtry a jejich role v řetězci (MT 8, s. 2–18)**: LTI filtr mění amplitudu `A(ω)` a fázi `φ(ω)`, ale nikdy nemění frekvenci harmonických složek. Před ADC patří **anti-aliasingový filtr**, za DAC **rekonstrukční filtr**. Na logaritmické ose značí **dekáda** poměr `10×` a **oktáva** `2×` (`0 dB = 1×`, `−3 dB ≈ 0,707×`, `−6 dB ≈ 0,5×`, `−20 dB = 0,1×`).

- **Aproximace a RC dolní propust 1. řádu (MT 8, s. 17–28)**: Butterworth je maximálně plochý; Čebyšev I. má strmější přechod za cenu zvlnění v propustném pásmu; Bessel zachovává tvar impulzů (konstantní skupinové zpoždění); eliptický (Cauer) má nejstrmější přechod při zvlnění v obou pásmech. Pro RC dolní propust platí `H(jω) = 1/(1 + jωRC)`, při `ω_c ≈ 1/(RC)` je `A = 0,707 (−3 dB)`, `φ = −45°` (limitně −90°) a strmost `−20 dB/dekádu` (`−6 dB/oktávu`).

**Srovnání hlavních aproximací kmitočtových filtrů (MT 8, s. 17)**

| Aproximace | Propustné pásmo | Zádržné pásmo | Strmost přechodu / fáze |
| --- | --- | --- | --- |
| Butterworth | Maximálně ploché (bez zvlnění) | Monotónní (bez zvlnění) | Vyvážená strmost, mírné zkreslení fáze |
| Čebyšev I. typu | Zvlnění (ekvidistantní) | Monotónní | Strmější než Butterworth stejného řádu |
| Bessel (Thomson) | Monotónní (pozvolný pokles) | Monotónní | Pozvolný přechod, téměř lineární fáze (šetří impulzy) |
| Eliptická (Cauer) | Zvlnění | Zvlnění (přenosové nuly) | Nejstrmější možný přechod pro daný řád |

> [!IMPORTANT] **Pozor na šířku pásma vs. Slew Rate (SR)**
> Parametr `BW = GBW / A_CL` platí jen pro **malé signály**. Při velkém skokovém signálu (např. `ΔU = 10 V`) rozhoduje rychlost přeběhu `SR`: pokud `SR = 0,5 V/μs`, trvá přeběh nejméně `20 μs`, i když má OZ vysoké `BW`.

### 1.5 5. A/D a D/A převodníky a vzorkování (MT 7)

- **Tři fáze A/D převodu a obvod S/H (MT 7, s. 6–10)**: Převod tvoří **vzorkování** (diskretizace času — omezuje šířku pásma), **kvantování** (diskretizace amplitudy — vnáší nevratný kvantizační šum) a **kódování**. Pro převodníky jako SAR je před převodem nutný obvod vzorkování s podržením (**S/H**, režimy Track a Hold), aby se napětí během konverze neměnilo.

- **Nyquistův–Shannonův teorém a aliasing (MT 7, s. 9–21)**: Pro věrnou rekonstrukci pásmově omezeného signálu musí platit `f_s > 2·f_max` (`f_N = f_s / 2`). Vzorkování v kmitočtové oblasti periodicky opakuje spektrum kolem násobků `k·f_s`. Pokud dojde k překrytí (aliasingu), objeví se falešná frekvence `f_alias = |f − k·f_s|` a po navzorkování ji již nelze od původní odlišit.

- **Kvantizační šum, SNR, SINAD a ENOB (MT 7, s. 23–40)**: Kvantizační krok je `Q = E / 2^n` (1 LSB), mez ideální chyby `±Q/2`, rozptyl `Q²/12` a efektivní šum `U_eQ(RMS) = Q / √12`. Ideální `n`-bitový ADC má při plnorozsahovém sinu `SNR = 6,02·n + 1,76 dB`. Reálné zkreslení a šum postihují metriky `SINAD` a efektivní počet bitů `ENOB = (SINAD_dB − 1,76) / 6,02`. Dithering s následným průměrováním dokáže zpřesnit odhad pod 1 LSB.

- **Hlavní architektury ADC (MT 7, s. 42–51)**: **Flash** (`2^n − 1` komparátorů, nejrychlejší GS/s, 6–8 b); **Pipeline** (kaskáda stupňů, 1 vzorek/takt po latenci, 8–16 b); **SAR** (binární hledání v `n` krocích s vnitřním kapacitním DAC, 12–20 b, nízká latence); **Dvojí integrace** (`T_2 = T_1·U_in/U_ref`, nezávislá na R, C, potlačuje rušení 50/60 Hz v DMM); **Sigma-delta (Σ–Δ)** (vysoké převzorkování + 1bitová smyčka s tvarováním šumu + digitální filtr s decimací, 16–24 b).

- **D/A převodníky (MT 7, s. 56–64)**: Ideální unipolární DAC dává `U_out = U_ref · (D / 2^n)` (max. hodnota je `U_ref − q`, nikdy přesně `U_ref`). Binárně vážený DAC potřebuje široký rozsah přesných odporů, kdežto **R–2R** stačí pouze dvě hodnoty odporů (`R` a `2R`). **Řetězcový DAC** (`2^N` stejných odporů) zaručuje monotónnost; **PWM + RC filtr** dosáhne >99 % ustálení za `≈ 5·τ`.

**Porovnání pěti hlavních architektur A/D převodníků (MT 7, s. 42–51)**

| Architektura ADC | Rozlišení [bit] | Rychlost / latence | Klíčová vlastnost a použití |
| --- | --- | --- | --- |
| Flash (paralelní) | 6–8 bitů | Nejrychlejší (GS/s), 1 takt | 2^n − 1 komparátorů; rychlé osciloskopy, radar |
| Pipeline (kaskádní) | 8–16 bitů | Stovky MS/s, vyšší latence | Zesiluje reziduum mezi stupni; SDR, video, DSO |
| SAR (aproximační) | 12–20 bitů | Desítky kS/s–MS/s, n kroků, nízká latence | Binární vážení, vyžaduje S/H;DAQ karty, MCU |
| Dvojí integrace | Vysoké (pomalé) | Desítky Hz (integrace T₁ = n·20 ms) | Vykrátí R, C i f_H, potlačí 50/60 Hz; multimetry |
| Sigma-delta (Σ–Δ) | 16–24 bitů | Audio až jednotky MS/s | Převzorkování + noise shaping + decimace; váhy, audio |

> [!TIP] **Vzorec pro převod mezi dB a bity**
> Každý přidaný bit ideálního ADC zvýší teoretický odstup signál–šum přibližně o **6 dB** (`6,02·n + 1,76 dB`). U reálného převodníku vždy sledujte `ENOB`, protože obvodový šum a harmonické zkreslení reálné rozlišení snižují.

### 1.6 6. Přístroje: multimetry, generátory, analyzátory a osciloskopy (MT 9, MT 10, MT 11)

- **Multimetry: režimy, přesnost a metody měření (MT 9, s. 7–49)**: V režimu **AC+DC** se složky sčítají kvadraticky: `U_celk,RMS = √(U_0² + U_RMS,AC²)`. Levné **průměrové multimetry** násobí `U_AVG,abs` faktorem `1,111` (platí jen pro sinus; dávají chybu −3,8 % pro trojúhelník a +11,1 % pro obdélník). **True RMS** měří přesně v rámci pásma a limitu činitele výkyvu `CF` (pro sinus `√2`). Počet digitů displeje (`3½` = 2 000 counts, `3¾` = 4 000 counts, `n ≈ 3,32·D`) není přesnost; analogová `TP` platí z horní meze (měřit v horní třetině), digitální mez chyby je `a·X + b·M` (`u_B = Δ_max/√3`). Malé odpory měříme **4W (Kelvinově)**, izolaci megaohmmetrem se svorkou **G** (poté vybít!).

- **Generátory signálů a frekvenční syntéza (MT 10, s. 8–16)**: Generátor s výstupním odporem `50 Ω` nastavený na zátěž `50 Ω` ukáže na vysokoimpedančním vstupu (`1 MΩ`, Hi-Z) **dvojnásobek** nastaveného napětí. Přímá číslicová syntéza **DDS** generuje `f_out = M·f_clk / 2^n` s krokem `Δf = f_clk / 2^n`; závěs **PLL** dává `f_out = (N/R)·f_ref`.

- **Spektrální, obvodová a logická analýza (MT 10, s. 20–48)**: Na spektrálním analyzátoru snížení filtru **RBW** 10× sníží šumové dno o **10 dB**, ale prodlouží dobu rozmítání **100×** (`T_s ≈ k·span/RBW²`); **VBW** jen vyhlazuje šum na displeji. Vektorový obvodový analyzátor (**VNA**) měří amplitudu i fázi S-parametrů (`S_11 = A/R`, `S_21 = B/R`; nutná kalibrace **SOLT**). Reflektometr **TDR** určuje polohu poruchy `l = VF·c·Δt / 2` (rozpojení `Γ = +1`, zkrat `Γ = −1`). Logický analyzátor ukládá 1bitové prahované stavy v časovém nebo stavovém režimu.

- **Osciloskopy, šířka pásma a sondy (MT 11, s. 3–42)**: Osciloskop má rastr `10 × 8` dílků a přesnost zesílení jen `±(1–3) %` z plného rozsahu — nenahrazuje multimetr. Šířku pásma volte `B ≥ 3–5× f_max` (při `f = B` je pokles −3 dB = −29,3 %), u hran určuje pásmo `t_r ≈ 0,35/B` (`t_r,měř ≈ √(t_r,sig² + t_r,osc²)`). Při dlouhém záznamu klesá `f_s = N_záz / T_záz` a hrozí aliasing. Výchozí sonda **10:1** (`10 MΩ ‖ 10–15 pF`) vyžaduje kompenzaci (`R_1·C_1 = R_2·C_2`), na VF však kapacitně zatěžuje a její zemnicí vodič (~1 nH/mm) rezonuje (~130 MHz) — používejte zemnicí pružinku nebo aktivní sondu (`< 1 pF`).

**Volba základního měřicího přístroje podle měřené úlohy (MT 9–MT 11)**

| Přístroj | Doména a rozlišení | Hlavní přednost | Zásadní omezení / riziko |
| --- | --- | --- | --- |
| Digitální multimetr (DMM) | Střední / RMS hodnota, vysoké rozlišení (3½–8½ dig.) | Nejvyšší přesnost DC/AC napětí, proudu a odporu | Pomalý, nezobrazí tvar signálu; průměrový chybuje u nesinusu |
| Osciloskop (DSO / DPO / MSO) | Časová u(t), 8–12 bitů (2–8 kanálů) | Okamžitý průběh, rychlé hrany, spouštění, dekódování | Malá vertikální přesnost ±(1–3) %; zemnicí krokosvorka = PE! |
| Spektrální analyzátor | Kmitočtová oblast (dBm, dBc) | Obrovský dynamický rozsah, měření harmonických a šumu | Nemá vlastní zdroj; citlivý na přetížení vstupu (max. ~+30 dBm) |
| Vektorový analyzátor (VNA) | Kmitočtová (S-parametry vč. fáze) | Přesná charakterizace VF obvodů a přizpůsobení | Nutná kalibrace SOLT až k referenční rovině před měřením |
| Logický analyzátor | Číslicová (desítky kanálů, 1 bit/vzorek) | Časový a stavový režim pro široké sběrnice | Neukazuje analogovou integritu signálu (zakmity, přeslechy) |

> [!WARNING] **Bezpečnost u osciloskopu a kategorie CAT (MT 9, MT 11)**
> Zemnicí svorka pasivní sondy stolního osciloskopu je pevně spojena s ochranným vodičem **PE**! Nikdy ji nepřipojujte na fázi ani na plovoucí potenciál (hrozí zkrat a zničení sondy/obvodu) a nikdy neodpojujte PE — použijte **diferenciální sondu**. Vždy platí nejnižší kategorie **CAT** (I–IV dle ČSN EN 61010) v celém měřicím řetězci.

### 1.7 7. Optická vlákna a lasery (MT 12, MT 13)

- **Vedení světla a typy optických vláken (MT 12, s. 11–24)**: Světlo se šíří v jádru (`n_1 ≈ 1,45–1,47`, rychlost ≈ `205 000 km/s`, zpoždění `≈ 5 μs/km`) úplným odrazem od pláště (`n_2 ≈ 1,444`, `sin(θ_c) = n_2/n_1`). Numerická apertura `NA = sin(θ_a) = √(n_1² − n_2²)` určuje akceptanční kužel. Standardní geometrie SM vlákna je **9 / 125 / 250 / 900 μm** (plášť 125 μm je optická součást). Mnohovidová vlákna (**MM**, 50 nebo 62,5 μm, OM1–OM5) slouží do budov, jednovidová (**SM**, 9 μm, G.652) na dlouhé trasy.

- **Útlum vs. disperze, konektory a bilance (MT 12, s. 25–43)**: **Útlum** (`α = (10/L)·log₁₀(P_vst/P_výst)`) snižuje výkon a lze jej vyrovnat zesilovačem **EDFA**; Rayleighův rozptyl roste s `1/λ⁴` (při 850 nm je 11× silnější než při 1550 nm), kdežto ohyby se výrazněji projeví při **1550 nm** než při 1310 nm (detekce OTDR). **Disperze** (módová, chromatická `Δτ = D·Δλ·L`, PMD) rozšiřuje impulzy (ISI) a zesílením ji nelze odstranit. Konektory **UPC** (modrý, `< −50 dB`) a **APC** (zelený, 8° zkosení, `< −60 dB`) se nikdy nesmí spojit navzájem. Bilance: `A = α·L + n_s·a_s + n_k·a_k + R`, `P_přij = P_vys − A ≥ P_citl` (PIN vs. citlivější APD).

- **Tři přenosová okna a WDM (MT 12, s. 40–43)**: 1. okno `850 nm` (~2,5 dB/km, MM, levné LED/VCSEL); 2. okno `1310 nm` (~0,35 dB/km, nulová chromatická disperze u G.652); 3. okno `1550 nm` (~0,2 dB/km, nejmenší útlum, podpora EDFA a hustého multiplexu **DWDM** s úzkospektrými DFB lasery).

- **Princip laseru, hladiny a provozní režimy (MT 13, s. 12–28)**: Laser vyžaduje aktivní prostředí, čerpání (dosažení inverze populace `N_2 > N_1` pro převahu **stimulované emise**) a optický rezonátor (`L = q·λ/2`, práh: `zesílení = ztráty`). Uzavřený dvouhladinový systém nestačí; užívají se 3hladinové (rubín) nebo energeticky výhodnější **4hladinové** systémy (Nd:YAG `1064 nm`, s SHG `532 nm`; He-Ne `632,8 nm`; CO₂ `10,6 μm`). U pulzů rozlišujte špičkový výkon `P_š = E_p/τ` a střední `P_stř = E_p·f`; krátké pulzy generuje modulace čerpání, **Q-spínání** (ns) a **synchronizace módů** (fs). Nejvyšší účinnost mají diodové (30–70 %) a vláknové (30–50 %) lasery.

- **Bezpečnost a laserová metrologie (MT 13, s. 34–42)**: Podle ČSN EN 60825-1 jsou lasery děleny do tříd 1 až 4. Neviditelné záření **IR-A** (`1064 nm` u Nd:YAG i `850–1550 nm` ve vláknech) prochází oční optikou až na sítnici **bez spuštění mrkacího reflexu**. U ochranných brýlí nestačí samotná optická hustota `OD` (propustnost `10^−OD`), nutné je dodržet i vlnovou délku a práh poškození. V metrologii laser měří vzdálenost metodou ToF (`d = c·t/2`) a posunutí interferometricky (`Δx = N·λ/2`).

**Přehled přenosových oken optických vláken a typických laserů (MT 12, MT 13)**

| Oblast / vlnová délka | Optické okno / zdroj | Typické parametry | Hlavní aplikace |
| --- | --- | --- | --- |
| 850 nm (IR-A) | 1. optické okno (LED / VCSEL) | Útlum ~2,5 dB/km, levné MM trasy | Krátké spoje v budovách a datacentrech |
| 1310 nm (IR-A) | 2. optické okno (FP / DFB laser) | Útlum ~0,35 dB/km, nulová disperze G.652 | Metropolitní a přístupové sítě (FTTH) |
| 1550 nm (IR-A) | 3. optické okno (DFB + EDFA) | Min. útlum ~0,2 dB/km, D ≈ 17 ps/(nm·km) | Dálkové páteřní trasy, DWDM |
| 632,8 nm (VIS) | He-Ne plynový laser | 4hladinový, účinnost ~0,1 %, vysoká koherence | Laserová interferometrie (Δx = N·λ/2) |
| 1064 nm → 532 nm | Nd:YAG (pevnolátkový + SHG) | 4hladinový, Q-spínání, neviditelné IR-A | Průmyslové značení, dálkoměry, věda |
| 10,6 μm (IR-C) | CO₂ plynový laser | Účinnost 10–20 %, pohlcuje se v rohovce | Řezání a svařování kovů, chirurgie |

> [!IMPORTANT] **Dvojitý bezpečnostní a technický chyták v optice**
> Neviditelné záření v pásmu IR-A (850–1550 nm u vláken, 1064 nm u Nd:YAG) nespouští mrkací reflex a fokusuje se přímo na sítnici — nikdy se nedívejte do zakončení aktivního vlákna ani nekontrolovaně do svazku. Při útlumovém měření trasy si všimněte, že vyšší nárůst útlumu na `1550 nm` oproti `1310 nm` spolehlivě prozrazuje **ostrý ohyb vlákna**.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- **Sběrnice a SCPI (MT 1)**: Pro velká data volte binární formát (`FORMat:DATA REAL`, `#<D><N><data>`) a LAN **HiSLIP**; `*WAI` brzdí jen frontu přístroje, `*OPC?` zastaví i PC do vrácení `1`.
- **SI, chyba a nejistota (MT 2–3)**: Chyba `Δx = x_m − x_ref` má znaménko a korekce `C = −Δx` posune střed, ale nejistota (`U = k·u_c`, zaokrouhlit vždy nahoru!) zůstává i při `u_A = 0` (vždy platí `u_B,res = res/√12`).
- **Šum a přizpůsobení (MT 4–5)**: Tepelný šum `u_n,rms = √(4kTRB)` má dostupný výkon `P_n = kTB` nezávislý na `R`. Výkonové přizpůsobení (`R_L = R_i`) má účinnost 50 %, napěťové pro chybu < 1 % žádá `R_L ≥ 100·R_i`; vedení nad `λ/8` řídí `Z_0` (`Γ = 0`, `PSV = 1`).
- **Operační zesilovače (MT 6)**: Se zápornou ZV platí `u_+ = u_−` a `i_+ = i_− = 0`; bez ZV (komparátor) jde výstup do saturace. Malé signály omezuje `BW = GBW / A_CL`, velké skoky rychlost přeběhu `SR` (`t ≥ ΔU/SR`).
- **Filtry a ADC/DAC (MT 7–8)**: Pro `f_s > 2·f_max` předřaďte anti-aliasingový filtr; `Q = E/2^n`, `U_eQ = Q/√12`, `SNR_id = 6,02·n + 1,76 dB`, `ENOB = (SINAD − 1,76)/6,02`. RC dolní propust má `ω_c ≈ 1/(RC)` (−3 dB, −45°) a sklon −20 dB/dek.
- **Multimetry a analyzátory (MT 9–10)**: Průměrový DMM násobí `1,111` (chyba u trojúhelníku −3,8 %, u obdélníku +11,1 %); malé odpory měřte 4W. Generátor `50 Ω` dá na Hi-Z dvojnásobek; 10× užší `RBW` zlepší šum o 10 dB, ale zpomalí sweep **100×**.
- **Osciloskopy a sondy (MT 11)**: Přesnost napětí je jen ±(1–3) % z rozsahu; volte `B ≥ 3–5× f_max` (`t_r ≈ 0,35/B`). Pasivní sondu 10:1 vykompenzujte (`R₁C₁ = R₂C₂`) a pamatujte, že její zemnicí svorka je spojena s **PE**!
- **Optika a lasery (MT 12–13)**: Útlum (850/1310/1550 nm: 2,5 / 0,35 / 0,2 dB/km) řeší EDFA, disperzi ne; UPC a APC konektory nikdy nespojujte. Laser potřebuje inverzi populace (`N_2 > N_1`, 3–4 hladiny); IR-A (1064/1550 nm) je neviditelné a ničí sítnici.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Napájení slotu PXIe vs. AXIe | **38 W vs. 200 W** | MT 1: AXIe má i 5,6× větší kartu |
| 0 dBm na 50 Ω / 75 Ω | **1 mW → 0,224 V / 0,274 V** | MT 2, MT 10: základní VF reference |
| Dělitel rozlišení / specifikace | **res / √12 | Δ_max / √3** | MT 3: rovnoměrné rozdělení pro typ B |
| Zaokrouhlení nejistoty U | **1–2 → 2 č.; 3–9 → 1 č. (nahoru)** | MT 3: odhad zarovnat na stejný řád |
| Hranice vedení a chyba < 1 % | **l > λ/8 | R_L ≥ 100·R_i** | MT 5: koax PE má v ≈ 0,66·c (5 ns/m) |
| Mezní frekvence (−3 dB) | **A = 0,707 (−29,3 %), φ = −45°** | MT 6, 8, 11: RC DP má sklon −20 dB/dek. |
| Ideální SNR a dithering | **6,02·n + 1,76 dB** | MT 7: kvantizační šum Q / √12 |
| Činitelé sinu a DMM counts | **k_t = 1,111 | CF = √2 ≈ 1,414** | MT 9: 3½ dig. = 2 000; 3¾ = 4 000 |
| Dopad 10× užšího RBW | **−10 dB šum, 100× čas sweepu** | MT 10: VBW jen vyhlazuje stopu |
| Tři okna vláken / Nd:YAG | **850 / 1310 / 1550 nm | 1064 nm** | MT 12–13: neviditelné IR-A ohrožuje sítnici |

### Důležité vzorce

- **Kombinovaná a rozšířená nejistota (Gaussův zákon)**: `u_c(y) = √(u_A² + u_B² + ∑(A_i · u(x_i))²) ;   U = k · u_c` *(jednotky: jednotka výstupní veličiny)* — MT 3: A_i = ∂f/∂x_i jsou koeficienty citlivosti (pro nekorelované vstupy).
  - *Symboly:* `u_A, u_B` = standardní nejistota typu A (s/√n) a typu B (např. res/√12) (jedn. vstupu); `A_i` = koeficient citlivosti ∂f / ∂x_i (jedn. Y / X_i); `k` = činitel rozšíření (typicky k = 2 pro ~95,5 % při normálním rozdělení) (−)
- **Decibelové hladiny, SNR a šumový činitel**: `G_P = 10·log₁₀(P_2/P_1) ;  G_U = 20·log₁₀(U_2/U_1) ;  F = SNR_in / SNR_out` *(jednotky: dB, −)* — MT 2, MT 4: faktor 20 pro napětí platí při shodných impedancích.
  - *Symboly:* `P_1, P_2` = porovnávané výkony (0 dBm odpovídá P_1 = 1 mW) (W); `U_1, U_2` = porovnávaná efektivní či špičková napětí (V); `F` = šumový činitel zesilovače (F ≥ 1; F_dB = 10·log₁₀ F ≥ 0 dB) (−)
- **Tepelný a výstřelový šum součástek**: `u_n,rms = √(4·k·T·R·B) ;  P_n = k·T·B ;  i_N = √(2·e·I·B)` *(jednotky: V, W, A)* — MT 4: platí v klasické oblasti hf ≪ kT (do ~6,25 THz při 300 K).
  - *Symboly:* `k, T` = Boltzmannova konstanta (1,38·10⁻²³ J/K) a absolutní teplota (J/K, K); `R, B` = elektrický odpor a ekvivalentní šumová šířka pásma (Ω, Hz); `e, I` = elementární náboj (1,6·10⁻¹⁹ C) a střední proud (C, A)
- **Odraz na přenosovém vedení a TDR**: `Γ = (Z_L − Z_0)/(Z_L + Z_0) ;  PSV = (1 + |Γ|)/(1 − |Γ|) ;  l = (VF·c·Δt)/2` *(jednotky: −, −, m)* — MT 5, MT 10: útlum odrazu RL = −20·log₁₀|Γ| [dB], odražený výkon ρ² = |Γ|².
  - *Symboly:* `Z_0, Z_L` = charakteristická impedance vedení a impedance zátěže (Ω); `Γ, PSV` = koeficient odrazu a poměr stojatých vln (ideálně Γ = 0, PSV = 1) (−); `VF, Δt` = činitel zkrácení (PE koax ≈ 0,66) a doba letu pulzu tam a zpět (−, s)
- **Zesílení, pásmo (GBW) a přeběh (SR) operačního zesilovače**: `A_CL(inv) = −R_2/R_1 ;  A_CL(neinv) = 1 + R_2/R_1 ;  BW = GBW / A_CL ;  t ≥ ΔU / SR` *(jednotky: −, Hz, μs)* — MT 6: u diferenčního OZ pro potlačení souhlasné složky platí R_1·R_4 = R_2·R_3.
  - *Symboly:* `R_1, R_2` = vstupní (k uzlu −) a zpětnovazební rezistor (Ω); `GBW, BW` = součin zesílení a šířky pásma a výsledná šířka pásma zapojení (Hz); `SR, ΔU` = rychlost přeběhu (Slew Rate) a velikost skoku výstupního napětí (V/μs, V)
- **Vzorkování, kvantizační šum, SNR a ENOB**: `f_s > 2·f_max ;  Q = E/2^n ;  SNR = 6,02·n + 1,76 ;  ENOB = (SINAD_dB − 1,76)/6,02` *(jednotky: Hz, V, dB, bit)* — MT 7, MT 11: f_alias = |f − k·f_s|; efektivní hodnota kvantizačního šumu je Q/√12.
  - *Symboly:* `f_s, f_max` = vzorkovací frekvence a nejvyšší frekvence ve spektru signálu (Hz); `E, n` = vstupní rozsah ADC (U_max − U_min) a nominální počet bitů (V, bit); `SINAD_dB` = poměr signálu k součtu šumu a harmonického zkreslení (dB)
- **Pásmo, doba náběhu a přenos RC dolní propusti**: `A(ω) = 1/√(1 + (ωRC)²) ;  ω_c ≈ 1/(RC) ;  t_r ≈ 0,35 / B ;  t_r,měř ≈ √(t_r,sig² + t_r,osc²)` *(jednotky: −, rad/s, s)* — MT 8, MT 10, MT 11: při f = B je pokles −3 dB (−29,3 %), u RC DP je φ = −45°.
  - *Symboly:* `R, C` = odpor a kapacita RC článku (časová konstanta τ = R·C) (Ω, F); `B, t_r` = šířka pásma (−3 dB) a doba náběhu hrany (10–90 %) (Hz, s)
- **Optická útlumová bilance, disperze a laserová metrologie**: `A = α·L + n_s·a_s + n_k·a_k + R ;  Δτ = D·Δλ·L ;  d = c·t/2 ;  Δx = N·λ/2` *(jednotky: dB, ps, m)* — MT 12, MT 13: musí platit P_přij = P_vys − A ≥ P_citl; NA = √(n_1² − n_2²).
  - *Symboly:* `α, L` = měrný útlum vlákna [dB/km] a délka trasy (dB/km, km); `D, Δλ` = koeficient chromatické disperze a spektrální šířka zdroje (ps/(nm·km), nm); `N, λ` = počet interferenčních proužků a vlnová délka laseru (−, m)

### Mnemotechnické pomůcky

- **Pravidlo 12 a 3 pro typ B**: Rozlišení se rozprostírá do šířky jednoho kroku (`±res/2`), takže dělíš `√12`; ostatní symetrické tolerance (`±Δ_max`) dělíš `√3` (rovnoměrné rozdělení).
- **Pětka pro 0 dBm a koax**: Na standardních `50 Ω` je `0 dBm` rovno zhruba `0,224 V` a zpoždění PE koaxiálu je `5 ns/m` (a stejně `5 μs/km` u optického vlákna!).
- **Zaokrouhlování nejistot „1–2 na dvě, zbytek na jednu“**: Začíná-li nejistota číslicí `1` nebo `2`, necháš **2 platné číslice**; pro `3–9` jen **1 platnou číslici** — a vždy zaokrouhlíš **nahoru**.
- **Zelená nepatří k modré (APC vs. UPC)**: Zelený konektor **APC** má **8° zkosené čelo** (`< −60 dB`), modrý **UPC** je rovný (`< −50 dB`) — jejich spojením zničíš obě ferule.
- **Čtyři písmena u RBW**: Zúžíš-li **RBW** na spektrálním analyzátoru `10×`, šum klesne o `10 dB`, ale čas měření vyskočí na druhou (`10² = 100×`). **VBW** je jen kosmetika pro vyhlazení čáry.

### Rychlé srovnání

**Rychlá zkoušková matice: Co který parametr / pojem skutečně měří a co NE**

| Častá záměna | První pojem (co dělá) | Druhý pojem (v čem se liší) | Zkouškový verdikt |
| --- | --- | --- | --- |
| Chyba vs. Nejistota | e = x_m − x_ref (má znaménko) | U = k·u_c ≥ 0 (rozptyl po korekci) | Korekce odstraní systematickou chybu, ale ne nejistotu |
| Kalibrace vs. Seřízení | Pouze porovná s etalonem (certifikát) | Fyzicky změní nastavení/trimry přístroje | Po seřízení se musí provést nová kalibrace |
| Pravdivost vs. Preciznost | Těsnost průměru k referenci (syst. chyba) | Shoda opakovaných měření mezi sebou (náhodná) | Obojí dohromady dává přesnost (accuracy) |
| Rozlišení vs. Přesnost DMM | Počet digitů / counts na displeji | Skutečná mez chyby (a·X + b·M) | Více digitů samo o sobě nezaručuje menší chybu |
| BW vs. Slew Rate u OZ | Šířka pásma pro malé signály (GBW/A_CL) | Max. rychlost změny velkého signálu [V/μs] | Velký rychlý skok zkreslí nízký SR i při velkém BW |
| SNR vs. SINAD / ENOB | Poměr signálu jen k šumu (6,02n + 1,76) | Zahrnuje i harmonické zkreslení (THD + šum) | Reálnou kvalitu ADC určuje ENOB ze SINAD |
| Útlum vs. Disperze vlákna | Pokles optického výkonu [dB/km] | Časové roztažení impulzu (ISI) [ps/(nm·km)] | Útlum vyrovná zesilovač EDFA, disperzi nikoli |
| P_š vs. P_stř u laseru | Špičkový výkon v pulzu (E_p / τ) | Průměrný výkon v čase (E_p · f) | Krátký Q-spínaný pulz má MW špičku při malém P_stř |

---

## 3. Zkouškové otevřené otázky (20)

### Otázka 1 `[Základ]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 17)*

**Porovnejte Direct I/O a přístrojové ovladače standardu IVI při řízení automatizovaného měřicího pracoviště. Kdy je lepší přímé SCPI a v čem spočívají výhody IVI?**

<details><summary>Nápověda</summary>

Zaměřte se na rychlost, pokrytí funkcí přístroje, konzistenci kódu a pět klíčových vlastností IVI (vč. State Caching).

</details>

<details><summary>Vzorová odpověď</summary>

Direct I/O komunikuje přímo textovými či binárními příkazy SCPI přes vrstvu VISA, takže bývá rychlejší, nevyžaduje instalaci ovladačů třetích stran a umožňuje využít naprosto všechny funkce daného přístroje. Naopak ovladače standardu IVI (od r. 1998, 13 tříd přístrojů) poskytují jednotné programové API s pěti hlavními výhodami: konzistencí, zaměnitelností přístrojů bez přepisování kódu, režimem simulace bez připojeného hardwaru, kontrolou mezí (Range Checking) a ukládáním stavu (State Caching), které odstraňuje nadbytečnou komunikaci. Pro maximální propustnost a specifické funkce tedy volíme Direct I/O, pro dlouhodobě udržovatelné a přenositelné aplikace ovladač IVI.

**Klíčové pojmy:** `Direct I/O`, `SCPI`, `IVI ovladače`, `State Caching`, `VISA`

</details>

### Otázka 2 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 51)*

**Jaký je rozdíl mezi příkazy *WAI a *OPC? při synchronizaci měření v jazyce SCPI a proč u přenosu velkého objemu dat z přístroje volíme binární formát přes LAN HiSLIP?**

<details><summary>Nápověda</summary>

Rozlište zablokování fronty uvnitř přístroje od pozastavení řídicího PC a porovnejte rychlost ASCII vs. binblock.

</details>

<details><summary>Vzorová odpověď</summary>

Příkaz `*WAI` blokuje vykonávání dalších příkazů pouze uvnitř vstupní fronty samotného přístroje, zatímco řídicí počítač může pokračovat v odesílání příkazů do vyčerpání bufferu. Naproti tomu dotaz `*OPC?` (Operation Complete Query) přinutí řídicí počítač čekat na odpověď `"1"`, čímž zaručí synchronizaci i na straně PC. U krátkých příkazů je rychlost limitována dobou zpracování v přístroji (cca 2–100 ms), ale u tisíců naměřených bodů dominuje délka přenosu: přepnutí na binární blok (`FORMat:DATA REAL`, hlavička `#<D><N><data>`) přes moderní LAN protokol HiSLIP zkrátí přenos 10 000 bodů z desítek až stovek ms na přibližně 9 ms.

**Klíčové pojmy:** `*WAI`, `*OPC?`, `overlapped příkazy`, `binární blok`, `HiSLIP`

</details>

### Otázka 3 `[Základ]` *(zdroj: 02. Měření, terminologie, jednotky SI.pdf, s. 49)*

**Vysvětlete rozdíl mezi kalibrací, seřízením a ověřením měřicího přístroje a uveďte jejich správné praktické pořadí včetně dopadu na metrologickou návaznost.**

<details><summary>Nápověda</summary>

Rozhodněte, který krok do přístroje fyzicky zasahuje a který pouze dokumentuje stav vůči etalonu.

</details>

<details><summary>Vzorová odpověď</summary>

Kalibrace porovnává indikace měřidla s hodnotami etalonů (včetně jejich nejistot), aniž by do přístroje jakkoli fyzicky zasahovala; jejím výstupem je kalibrační list. Seřízení (adjustace) je teprve technický zásah (např. trimrem či korekční tabulkou), který uvede přístroj do mezí dovolených odchylek. Správné pořadí je tedy Kalibrace (stav před zásahem) → Seřízení → následná Kalibrace (ověření výsledku po zásahu), zatímco Ověření v legální metrologii vydává závazný verdikt splňuje/nesplňuje zákonné požadavky. V celém řetězci návaznosti směrem od primárních etalonů k uživateli nejistota měření vždy narůstá.

**Klíčové pojmy:** `kalibrace`, `seřízení`, `ověření`, `metrologická návaznost`, `etalon`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 33)*

**Vysvětlete rozdíl mezi chybou měření, korekcí a nejistotou měření. Proč při pětkrát opakovaném odečtu stejné hodnoty na digitálním měřidle není výsledná nejistota nulová?**

<details><summary>Nápověda</summary>

Zvažte znaménko chyby, vliv korekce a nezbytné složky typu B z rozlišení a specifikace přístroje.

</details>

<details><summary>Vzorová odpověď</summary>

Chyba měření `e = x_měř − x_ref` je konkrétní odchylka od reference se znaménkem, jejíž známou systematickou část lze kompenzovat opačně orientovanou korekcí `C = −e`. Nejistota měření je naproti tomu nezáporný parametr charakterizující rozptýlení hodnot přisouzených měřené veličině a po aplikaci korekce automaticky nemizí (navíc průměrování potlačí jen náhodné chyby, nikoli stálou chybu systematickou). Pokud při pětkrát opakovaném měření odečteme shodnou hodnotu, vyjde sice statistická složka typu A nulová (`u_A = 0`), ale vždy zůstávají složky typu B z konečného rozlišení displeje (`u_B,res = res/√12`) a ze specifikace přesnosti přístroje (`u_B,spec = Δ_max/√3`).

**Klíčové pojmy:** `chyba měření`, `korekce`, `nejistota typu A`, `rozlišení res/√12`, `systematická chyba`

</details>

### Otázka 5 `[Chyták]` *(zdroj: 03a. Nejistoty měření.pdf, s. 45)*

**Jak vyhodnotíte kombinovanou nejistotu při nepřímém měření rozdílu dvou blízkých veličin z = x − y, kde x = (100 ± 2) Pa a y = (96 ± 2) Pa, a proč zde dramaticky roste relativní nejistota?**

<details><summary>Nápověda</summary>

Určete koeficienty citlivosti A_x = ∂z/∂x a A_y = ∂z/∂y a všimněte si, že v Gaussově zákoně se sčítají druhé mocniny.

</details>

<details><summary>Vzorová odpověď</summary>

Podle Gaussova zákona šíření nejistot pro nekorelované vstupy `u_c(z) = √((A_x·u(x))² + (A_y·u(y))²)` jsou koeficienty citlivosti `A_x = +1` a `A_y = −1`. Umocněním znaménko minus zmizí, takže absolutní nejistoty se sčítají kvadraticky (`u_c(z) = √(2² + 2²) = 2,83`, případně pro rozšířené nejistoty `U_z ≈ 2,83 Pa`, je-li k shodné) a nezmenší se ani přesto, že se hodnoty odečetly! Výsledný odhad je přitom malý (`z = 100 − 96 = 4 Pa`), takže podíl `U_z / z ≈ 2,83 / 4` dává obrovskou relativní nejistotu přes 70 %.

**Klíčové pojmy:** `Gaussův zákon šíření nejistot`, `koeficient citlivosti`, `rozdíl blízkých hodnot`, `relativní nejistota`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 41)*

**Jaká jsou pravidla pro zaokrouhlování konečné rozšířené nejistoty U a naměřeného odhadu výsledku měření?**

<details><summary>Nápověda</summary>

Vzpomeňte si na směr zaokrouhlení, pravidlo pro první platné číslice 1–2 vs. 3–9 a zarovnání desetinných míst.

</details>

<details><summary>Vzorová odpověď</summary>

V průběhu výpočtu uchováváme dostatek platných číslic a zaokrouhlujeme až výslednou rozšířenou nejistotu `U = k·u_c`, a to **vždy směrem nahoru**, aby nedošlo k podhodnocení nejistoty. Pokud je první nenulová číslice nejistoty `1` nebo `2`, zaokrouhlujeme ji na **dvě platné číslice** (např. `0,0111 → 0,012`), zatímco pro číslice `3` až `9` pouze na **jednu platnou číslici** (např. `0,00383 → 0,004` nebo `34,1 → 40`). Odhad měřené veličiny poté zaokrouhlíme standardně na stejné desetinné místo (řád), na kterém končí zaokrouhlená nejistota, a zapíšeme se společnou jednotkou a hodnotou činitele rozšíření `k`.

**Klíčové pojmy:** `rozšířená nejistota`, `zaokrouhlení nahoru`, `platné číslice`, `činitel rozšíření k`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 04. Signály a šum v měření.pdf, s. 30)*

**Porovnejte fyzikální podstatu a frekvenční závislost tepelného, výstřelového a blikavého (1/f) šumu a vysvětlete, proč dostupný výkon tepelného šumu nezávisí na odporu rezistoru.**

<details><summary>Nápověda</summary>

Uveďte vzorce u_n,rms = √(4kTRB), i_N = √(2eIB) a propojte napětí naprázdno s výkonovým přizpůsobením R_L = R.

</details>

<details><summary>Vzorová odpověď</summary>

Tepelný (Johnsonův–Nyquistův) šum způsobuje tepelný pohyb nosičů náboje i bez proudu (`u_n,rms = √(4kTRB)`), má plochou PSD až do kvantové meze `kT/h ≈ 6,25 THz` (300 K). Napětí `u_n,rms` je definováno naprázdno; při připojení výkonově přizpůsobené zátěže `R_L = R` se do zátěže přenese polovina napětí a dostupný výkon je `P_n = u_n,rms² / (4R) = kTB`, kde se odpor `R` vykrátí. Výstřelový šum (`i_N = √(2eIB)`) vzniká diskrétním průchodem náboje přes potenciálovou bariéru (např. PN přechod) při nenulovém proudu a je rovněž bílý, kdežto blikavý (`1/f`) šum má PSD úměrnou `1/f^n` a dominuje při nízkých frekvencích.

**Klíčové pojmy:** `tepelný šum`, `P_n = kTB`, `výstřelový šum`, `1/f šum`, `PSD`

</details>

### Otázka 8 `[Základ]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 14)*

**Rozlište výkonové, napěťové a vlnové impedanční přizpůsobení. Proč u napěťových měřicích obvodů nechceme výkonové přizpůsobení R_L = R_i?**

<details><summary>Nápověda</summary>

Porovnejte úbytek napětí na vnitřním odporu zdroje, účinnost přenosu a podmínku chyby pod 1 %.

</details>

<details><summary>Vzorová odpověď</summary>

Výkonové přizpůsobení (`R_L = R_i`, resp. `Z_L = Z_i*` v AC) dodá do zátěže maximální výkon `P_max = U²/(4R_i)`, ale polovina výkonu se ztrácí na vnitřním odporu zdroje (účinnost `η = 50 %`) a napětí na zátěži klesne na polovinu `U/2`, což je pro přesné měření napětí nepřijatelné. Pro napěťové měření (voltmetry, vstupy OZ) proto vyžadujeme napěťové přizpůsobení `R_L ≫ R_i` — pro chybu zatížením pod `1 %` musí platit `R_L ≥ 100·R_i`. Vlnové přizpůsobení (`Z_L = Z_0`) nastupuje u kabelů delších než `λ/8`, kde eliminuje odrazy (`Γ = 0`, `PSV = 1`).

**Klíčové pojmy:** `výkonové přizpůsobení`, `napěťové přizpůsobení`, `vlnové přizpůsobení`, `chyba zatížením`, `charakteristická impedance Z_0`

</details>

### Otázka 9 `[Zkouška]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 22)*

**Kdy se koaxiální kabel začíná chovat jako přenosové vedení a jak na něm pomocí koeficientu odrazu Γ určíte poměr stojatých vln PSV, útlum odrazu RL a podíl odraženého výkonu?**

<details><summary>Nápověda</summary>

Uveďte hranici l > λ/8, definici Γ = (Z_L − Z_0)/(Z_L + Z_0) a vztahy pro PSV a RL_dB.

</details>

<details><summary>Vzorová odpověď</summary>

Kabel přestává být pouhým drátem a chová se jako přenosové vedení s rozprostřenými parametry, jakmile jeho délka přesáhne přibližně `λ/8` (až `λ/10`), kde `λ = v/f` (v polyetylenovém koaxiálu je `v ≈ 0,66·c`, tedy zpoždění `≈ 5 ns/m`). Charakteristická impedance `Z_0 = √(L'/C')` nezávisí na délce kabelu. Při zakončení impedancí `Z_L ≠ Z_0` vzniká odraz s koeficientem `Γ = (Z_L − Z_0)/(Z_L + Z_0)`, z jehož velikosti `ρ = |Γ|` plyne `PSV = (1 + ρ)/(1 − ρ)`, útlum odrazu `RL = −20·log₁₀(ρ)` [dB] a procento odraženého výkonu rovné `ρ² · 100 %`.

**Klíčové pojmy:** `přenosové vedení`, `hranice λ/8`, `koeficient odrazu Γ`, `PSV`, `Return Loss`

</details>

### Otázka 10 `[Základ]` *(zdroj: 06. Operační zesilovače.pdf, s. 37)*

**Popište rozdíl mezi režimem operačního zesilovače se zápornou zpětnou vazbou a režimem komparátoru. Proč pro velké skokové změny nestačí vysoká šířka pásma BW?**

<details><summary>Nápověda</summary>

Zmiňte pravidla u_+ = u_−, saturaci bez ZV a omezení rychlostí přeběhu SR [V/μs].

</details>

<details><summary>Vzorová odpověď</summary>

Se stabilní zápornou zpětnou vazbou OZ snižuje rozdílové napětí mezi vstupy téměř k nule, takže při analýze ideálního OZ platí `u_+ = u_−` a `i_+ = i_− = 0`, přičemž výsledné zesílení `A_CL` určují vnější rezistory (`−R_2/R_1` či `1 + R_2/R_1`). V roli komparátoru zpětná vazba chybí, pravidlo `u_+ = u_−` neplatí a výstup `u_o = A_o·(u_+ − u_−)` přejde při nepatrném rozdílu (desítky μV) do kladné či záporné saturace `±u_sat`. Zatímco pro malé signály omezuje frekvenční chování `BW = GBW / A_CL`, při velkých a rychlých změnách napětí rozhoduje rychlost přeběhu `SR` (`t_přeběhu ≥ ΔU / SR`), jejíž překročení mění hrany v lineární rampy.

**Klíčové pojmy:** `záporná zpětná vazba`, `komparátor`, `virtuální zem`, `GBW`, `Slew Rate`

</details>

### Otázka 11 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 17)*

**Porovnejte čtyři základní aproximace analogových kmitočtových filtrů (Butterworth, Čebyšev I., Bessel, Eliptická) a odvoďte vlastnosti RC dolní propusti 1. řádu při mezním kmitočtu ω_c.**

<details><summary>Nápověda</summary>

Uveďte kompromis mezi zvlněním, strmostí a fázovou linearitou; pro RC článek použijte H(jω) = 1/(1 + jωRC).

</details>

<details><summary>Vzorová odpověď</summary>

Butterworthova aproximace má maximálně plochý průběh bez zvlnění a představuje vyvážený kompromis; Čebyševova I. typu dosahuje strmějšího přechodu za cenu zvlnění v propustném pásmu; Besselova má nejmírnější přechod, ale téměř konstantní skupinové zpoždění (šetří tvar impulzů); eliptická (Cauerova) je nejstrmější při daném řádu, avšak vlní se v propustném i zádržném pásmu. Pro RC dolní propust 1. řádu platí `H(jω) = 1/(1 + jωRC)`, takže při `ω_c ≈ 1/(RC)` je modul `A = 1/√2 ≈ 0,707` (`−3 dB`), fázový posun `φ = −45°` (pro `ω → ∞` až `−90°`) a asymptotická strmost nad `ω_c` činí `−20 dB/dekádu` (`−6 dB/oktávu`).

**Klíčové pojmy:** `Butterworth`, `Čebyšev`, `Bessel`, `eliptická aproximace`, `RC dolní propust`

</details>

### Otázka 12 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 40)*

**Vysvětlete vznik aliasingu z pohledu Nyquistova teorému a porovnejte metriky SNR a SINAD/ENOB při hodnocení kvality A/D převodníku.**

<details><summary>Nápověda</summary>

Zahrňte anti-aliasingový filtr, periodické opakování spektra a důvod, proč nominální počet bitů nestačí.

</details>

<details><summary>Vzorová odpověď</summary>

Vzorkování v kmitočtové oblasti periodicky replikuje spektrum signálu kolem násobků `k·f_s`. Není-li splněn Nyquistův teorém `f_s > 2·f_max` (který zajišťujeme anti-aliasingovým filtrem před ADC), horní složky se přeloží do základního pásma jako falešné frekvence `f_alias = |f − k·f_s|`, jež po navzorkování již nelze odlišit. Ideální `n`-bitový ADC má teoretický odstup od kvantizačního šumu `Q/√12` daný vztahem `SNR = 6,02·n + 1,76 dB`. Reálný převodník však navíc trpí obvodovým šumem a nelineárním zkreslením, což postihuje `SINAD` a z něj odvozený efektivní počet bitů `ENOB = (SINAD_dB − 1,76) / 6,02`, který je vždy nižší než nominální `n`.

**Klíčové pojmy:** `Nyquistův teorém`, `aliasing`, `anti-aliasingový filtr`, `SNR`, `ENOB`

</details>

### Otázka 13 `[Zkouška]` *(zdroj: 07. AD-DA převodníky.pdf, s. 46)*

**Srovnejte princip a použití architektur Flash, SAR, dvojí integrace a Sigma-delta (Σ–Δ) A/D převodníků. Proč je dvojí integrace ideální do digitálních multimetrů?**

<details><summary>Nápověda</summary>

Zaměřte se na rychlost vs. rozlišení, potlačení síťového rušení a vykrácení R, C ve dvojí integraci.

</details>

<details><summary>Vzorová odpověď</summary>

Paralelní Flash ADC porovnává vstup současně v `2^n − 1` komparátorech a dosahuje rychlosti GS/s při 6–8 bitech; SAR hledá výsledek binárně v `n` krocích (12–20 bitů, nízká latence); Sigma-delta využívá vysoké převzorkování, tvarování šumu v 1bitové smyčce a digitální filtr s decimací (16–24 bitů). Převodník s dvojí integrací nejprve pevnou dobu `T_1` integruje `U_in` a poté vybíjí referencí `U_ref` po dobu `T_2 = T_1·(U_in/U_ref)`, přičemž tatáž časová konstanta `R·C` i kmitočet hodin `f_H` se z výsledného poměru vykrátí. Zvolením `T_1` jako násobku periody `20 ms` (50 Hz) navíc zcela potlačí síťové rušení, což je pro multimetry ideální.

**Klíčové pojmy:** `Flash ADC`, `SAR ADC`, `dvojí integrace`, `Sigma-delta`, `potlačení 50 Hz`

</details>

### Otázka 14 `[Chyták]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 39)*

**Jaký je rozdíl mezi průměrovým a True RMS multimetrem při měření nesinusových průběhů (trojúhelník, obdélník) a co znamená režim AC+DC? Proč samotný počet digitů displeje neudává přesnost?**

<details><summary>Nápověda</summary>

Uveďte faktor 1,111, chyby −3,8 % a +11,1 %, kvadratické sčítání v AC+DC a výpočet Δ_max.

</details>

<details><summary>Vzorová odpověď</summary>

Levný průměrový multimetr usměrní signál a jeho střední absolutní hodnotu vynásobí činitelem tvaru sinu `k_t = 1,111`, takže u jiných tvarů chybuje (u trojúhelníku ukáže o `−3,8 %` méně, u symetrického obdélníku o `+11,1 %` více). Správnou hodnotu dá jen True RMS multimetr (v rámci svého pásma a limitu činitele výkyvu `CF`), přičemž v režimu `AC+DC` sčítá stejnosměrnou a střídavou složku kvadraticky: `U_celk,RMS = √(U_0² + U_RMS,AC²)`. Počet digitů (např. 3½ = 2 000 counts) určuje pouze rozlišení displeje, nikoli přesnost — tu stanovuje až specifikace `±(a % z údaje + b counts)`, ze které počítáme mez chyby i nejistotu `u_B = Δ_max/√3`.

**Klíčové pojmy:** `True RMS`, `průměrová metoda`, `k_t = 1,111`, `AC+DC`, `counts vs. přesnost`

</details>

### Otázka 15 `[Základ]` *(zdroj: 09. Multimetry - principy, metody a přesnost měření.pdf, s. 32)*

**Proč malé odpory (např. snímač Pt100) měříme čtyřvodičovou (Kelvinovou) metodou a jaké zásady bezpečnosti platí při měření izolačního odporu megaohmmetrem?**

<details><summary>Nápověda</summary>

Popište oddělení proudových a napěťových svorek, úlohu svorky G (guard) a nutnost vybití kapacity po měření.

</details>

<details><summary>Vzorová odpověď</summary>

Při dvouvodičovém (2W) měření malých odporů se k měřenému odporu přičte odpor obou přívodů a přechodové odpory svorek (řádově desítky až stovky mΩ), což výsledek zcela znehodnotí. Čtyřvodičové (4W) Kelvinovo zapojení vede proud jedním párem vodičů a vysokoimpedančním voltmetrem snímá napětí přímo na svorkách prvku druhým párem, kterým neteče téměř žádný proud. Při měření izolace megaohmmetrem (50 V až 2,5 kV DC) mezi svorkami L a E slouží stínicí svorka G (guard) k odvedení povrchových svodových proudů mimo měřicí obvod a po skončení měření je nutné kapacitu kabelu bezpečně vybít.

**Klíčové pojmy:** `čtyřvodičová metoda`, `Kelvinovo zapojení`, `Pt100`, `megaohmmetr`, `svorka Guard`

</details>

### Otázka 16 `[Chyták]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 9)*

**Proč funkční generátor nastavený na 1 Vpp (50 Ω) ukáže na vstupu osciloskopu 1 MΩ hodnotu přibližně 2 Vpp? Jak na spektrálním analyzátoru ovlivní měření zmenšení RBW vs. VBW?**

<details><summary>Nápověda</summary>

Rozložte generátor na ideální zdroj U₀ v sérii s 50 Ω a porovnejte úlohu rozlišovacího (RBW) a video (VBW) filtru.

</details>

<details><summary>Vzorová odpověď</summary>

Výstup generátoru má vnitřní odpor `50 Ω`. V režimu zátěže `50 Ω` generátor počítá s děličem `1:2` a na displeji zobrazuje jen polovinu vnitřního napětí `U_0`; připojíme-li jej k vysokoimpedančnímu vstupu osciloskopu (`1 MΩ`, Hi-Z), dělič se prakticky neuplatní a osciloskop naměří celé `U_0`, tedy dvojnásobek (`≈ 2 Vpp`). Na spektrálním analyzátoru určuje **RBW** šířku mezifrekvenčního filtru — její 10× zúžení zvýší frekvenční rozlišení a sníží zobrazené šumové dno o `10 dB`, ale prodlouží dobu sweepu `100×` (`T_s ∝ 1/RBW²`), kdežto **VBW** pouze vyhlazuje již detekovanou stopu.

**Klíčové pojmy:** `50 Ω vs. Hi-Z`, `RBW`, `VBW`, `šumové dno`, `doba sweepu`

</details>

### Otázka 17 `[Zkouška]` *(zdroj: 10. Generování a analýza elektrických signálů.pdf, s. 27)*

**V čem se liší vektorový obvodový analyzátor (VNA) od spektrálního analyzátoru a TDR reflektometru? Jaký je účel kalibrace SOLT a co vyjadřují S₁₁ a S₂₁?**

<details><summary>Nápověda</summary>

Zmiňte vlastní budicí zdroj, měření fáze, kalibrační etalony k referenční rovině a časový odraz TDR.

</details>

<details><summary>Vzorová odpověď</summary>

Spektrální analyzátor nemá vlastní budicí zdroj a pasivně měří spektrum přivedeného signálu, kdežto VNA signál sám generuje a pomocí přijímačů R, A, B měří jak amplitudu, tak **fázi** odražené a prošlé vlny (`S_11 = A/R` jako vstupní odraz a `S_21 = B/R` jako přenos vpřed v `50 Ω` soustavě). Před měřením na VNA je nutná kalibrace standardy **SOLT** (Short–Open–Load–Thru), která posune referenční rovinu na konce měřicích kabelů a odstraní jejich chyby. Reflektometr **TDR** oproti VNA pracuje v časové oblasti: vyšle rychlou hranu a z doby návratu odrazu určí vzdálenost (`l = VF·c·Δt/2`) i typ nehomogenity (rozpojení `Γ = +1`, zkrat `Γ = −1`).

**Klíčové pojmy:** `VNA`, `S-parametry`, `kalibrace SOLT`, `TDR`, `referenční rovina`

</details>

### Otázka 18 `[Zkouška]` *(zdroj: 11. Osciloskopy.pdf, s. 36)*

**Jak zvolit šířku pásma osciloskopu pro měření rychlých digitálních hran a proč při měření síťového nebo plovoucího napětí nesmíte připojit zemnicí svorku pasivní sondy na fázový vodič?**

<details><summary>Nápověda</summary>

Použijte vztahy B ≥ 3–5× f_max, t_r ≈ 0,35/B, t_r,měř a vysvětlete propojení kostry osciloskopu s PE.

</details>

<details><summary>Vzorová odpověď</summary>

Pro věrné měření sinusového signálu volíme šířku pásma osciloskopu `B ≥ 3–5× f_max` (při `f = B` již amplituda klesá o `-3 dB`, tedy o `-29,3 %`), u digitálních pulzů však pásmo neurčuje taktovací frekvence, ale doba náběhu hrany (`t_r ≈ 0,35 / B`), přičemž výsledná změřená hrana je `t_r,měř ≈ √(t_r,sig² + t_r,osc²)`. Pasivní sondu 10:1 (`10 MΩ ‖ 10–15 pF`) musíme před měřením vykompenzovat (`R_1·C_1 = R_2·C_2`) a na vysokých frekvencích hlídat rezonanci dlouhého zemnicího vodiče (~1 nH/mm). Její zemnicí svorka je přes stínění kabelu a šasi přístroje pevně spojena s ochranným vodičem **PE** — připojení na fázi či plovoucí uzel způsobí tvrdý zkrat, proto musíme použít **diferenciální sondu** (a nikdy neodpojovat PE!).

**Klíčové pojmy:** `šířka pásma B`, `doba náběhu t_r`, `kompenzace sondy`, `PE zemnicí svorka`, `diferenciální sonda`

</details>

### Otázka 19 `[Zkouška]` *(zdroj: 12. Optická vlákna.pdf, s. 26)*

**Porovnejte útlum a disperzi v optických vláknech, vysvětlete význam tří přenosových oken (850, 1310, 1550 nm) a zdůvodněte, proč se nesmí spojit konektor UPC s APC.**

<details><summary>Nápověda</summary>

Rozlište zesílení EDFA vs. rozšiřování impulzů (ISI), Rayleighův rozptyl ∝ 1/λ⁴, nulu disperze a 8° zkosení APC.

</details>

<details><summary>Vzorová odpověď</summary>

Útlum (`α` v dB/km, způsobený hlavně absorpcí a Rayleighovým rozptylem `∝ 1/λ⁴`) pouze snižuje optický výkon a lze jej vyrovnat zesilovačem EDFA (v pásmu 1550 nm), kdežto disperze (módová u MM, chromatická `Δτ = D·Δλ·L` u SM) rozšiřuje světelné impulzy v čase (ISI), omezuje přenosovou rychlost a zesílením ji nelze odstranit. Okno `850 nm` (`~2,5 dB/km`) slouží pro krátké MM spoje, `1310 nm` (`~0,35 dB/km`) má u vláken G.652 nulovou chromatickou disperzi a `1550 nm` (`~0,2 dB/km`) nabízí minimální útlum pro dálkové spoje a DWDM. Konektor UPC (modrý, rovné čelo, zpětný odraz `< −50 dB`) a APC (zelený, čelo zkosené o `8°`, `< −60 dB`) se při spojení mechanicky poškodí a vznikne mezi nimi vzduchová mezera s obrovským útlumem i odrazem.

**Klíčové pojmy:** `útlum vs. disperze`, `přenosová okna`, `Rayleighův rozptyl`, `UPC vs. APC`, `EDFA`

</details>

### Otázka 20 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 34)*

**Vysvětlete fyzikální podmínky vzniku laserového záření (inverze populace, práh, 3 vs. 4 hladiny), rozdíl mezi špičkovým a středním výkonem pulzního laseru a zásady bezpečnosti pro IR-A lasery.**

<details><summary>Nápověda</summary>

Zmiňte stimulovanou emisi, nemožnost inverze ve 2 hladinách, P_š = E_p/τ vs. P_stř = E_p·f a absenci mrkacího reflexu u 1064 nm.

</details>

<details><summary>Vzorová odpověď</summary>

Laser pracuje na principu **stimulované emise** v aktivním prostředí s dosaženou **inverzí populace** (`N_2 > N_1`), umístěném v optickém rezonátoru (`L = q·λ/2`), kde kmitá při prahové podmínce `zesílení za oběh = ztráty za oběh`. Uzavřený dvouhladinový systém nemůže dosáhnout trvalé inverze; používají se tříhladinové (rubín) nebo energeticky výhodnější čtyřhladinové systémy (Nd:YAG, He-Ne, CO₂). U pulzního laseru rozlišujeme špičkový výkon `P_š = E_p / τ` (až MW–PW při Q-spínání či synchronizaci módů) a střední výkon `P_stř = E_p · f`. Neviditelné záření v pásmu IR-A (např. `1064 nm` u Nd:YAG) prochází oční optikou až na sítnici, ale nevyvolává mrkací reflex, proto je nutné používat ochranné brýle určené pro přesnou vlnovou délku s dostatečnou optickou hustotou `OD` i prahem poškození.

**Klíčové pojmy:** `stimulovaná emise`, `inverze populace`, `čtyřhladinový laser`, `P_š vs. P_stř`, `IR-A a sítnice`

</details>

---

## 4. Kvíz (40 otázek)

**1. [Základ]** Jakou maximální napájecí a chladicí kapacitu na jeden slot nabízí modulární standard AXIe oproti typickým 38 W na slot u PXIe? *(s. 5)*

- A) Až 200 W na slot (a 5,6× větší prostor pro kartu)
- B) Až 50 W na slot
- C) Přesně 75 W na slot
- D) 12 W na slot bez aktivního chlazení

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Až 200 W na slot (a 5,6× větší prostor pro kartu)  
Standard AXIe (od r. 2009 na sběrnici PCI Express) poskytuje 5,6× větší plochu karty a až 200 W napájení a chlazení na slot oproti typickým 38 W/slot u PXIe.

</details>

**2. [Zkouška]** Jaký je správný postup při instalaci knihoven NI-VISA a Keysight VISA na stejný řídicí počítač? *(s. 25)*

- A) Nejprve nainstalovat Keysight VISA a poté NI-VISA jako primární
- B) Nejprve nainstalovat NI-VISA (vždy jako primární) a poté Keysight VISA v režimu side-by-side
- C) Oba balíky nelze na jednom PC provozovat současně
- D) Instalovat pouze ovladače IVI, které vrstvu VISA plně nahrazují

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Nejprve nainstalovat NI-VISA (vždy jako primární) a poté Keysight VISA v režimu side-by-side  
Pokud jsou na jednom PC potřeba obě knihovny, instaluje se nejprve NI-VISA jako primární a následně Keysight VISA v režimu side-by-side.

</details>

**3. [Chyták]** Co přesně označuje hlavička binárního bloku `#220` podle standardu IEEE 488.2 v komunikaci SCPI? *(s. 43)*

- A) 220 šestnáctibitových slov
- B) Blok číslo 2 s 20 dekadickými číslicemi
- C) Následuje 2číslicový údaj délky (20), tedy přesně 20 bajtů binárních dat
- D) Přenos v ASCII kódu po 220 znacích

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Následuje 2číslicový údaj délky (20), tedy přesně 20 bajtů binárních dat  
V hlavičce `#<D><N><data>` udává `<D>` počet číslic hodnoty `<N>` a `<N>` je počet bajtů dat. U `#220` má údaj délky 2 číslice (`20`), tedy následuje 20 bajtů dat.

</details>

**4. [Základ]** Který komunikační protokol po rozhraní LAN dosáhl v testu přenosu 10 000 bodů na přístroji Keysight B2912A v binárním formátu nejrychlejšího času (9,0 ± 0,3 ms)? *(s. 44)*

- A) RS-232 přes USB převodník
- B) GPIB (IEEE-488.1)
- C) VXI-11 v režimu ASCII
- D) HiSLIP

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) HiSLIP  
Moderní LAN protokol HiSLIP v kombinaci s binárním formátem (`FORMat:DATA REAL`) dosahuje nejnižší latence a řádově vyšší rychlosti než GPIB či ASCII.

</details>

**5. [Základ]** Fixováním číselné hodnoty které základní fyzikální konstanty je od 20. 5. 2019 definován kilogram v soustavě SI? *(s. 14)*

- A) Planckovy konstanty h (realizované např. Kibbleovými váhami)
- B) Elementárního náboje e
- C) Avogadrovy konstanty N_A (pouze pro mol)
- D) Rychlosti světla ve vakuu c

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Planckovy konstanty h (realizované např. Kibbleovými váhami)  
Od redefinice 20. 5. 2019 je kilogram definován pevnou hodnotou Planckovy konstanty `h` a v praxi se realizuje pomocí Kibbleových vah (nebo rentgenové krystalové hustoty křemíku).

</details>

**6. [Zkouška]** Jakému efektivnímu napětí na impedanci 50 Ω odpovídá výkonová hladina 0 dBm (1 mW)? *(s. 30)*

- A) 1,000 V
- B) 0,224 V
- C) 0,775 V
- D) 0,274 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 0,224 V  
Ze vztahu `U_RMS = √(P · R) = √(0,001 W · 50 Ω) = √0,05 ≈ 0,2236 V ≈ 0,224 V` (na 75 Ω by to bylo 0,274 V).

</details>

**7. [Zkouška]** Teploměr naměřil hodnotu x_m = 20,4 °C při referenční teplotě x_ref = 20,0 °C. Jaká je chyba Δx a jaká je korekce C? *(s. 2)*

- A) Δx = −0,4 °C a C = −0,4 °C
- B) Δx = +0,4 °C a C = +0,4 °C
- C) Δx = +0,4 °C a C = −0,4 °C
- D) Δx = −0,4 °C a C = +0,4 °C

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Δx = +0,4 °C a C = −0,4 °C  
Chyba měření je `Δx = x_m − x_ref = 20,4 − 20,0 = +0,4 °C`. Korekce má opačné znaménko `C = −Δx = −0,4 °C`, aby po přičtení k indikaci dala referenční hodnotu.

</details>

**8. [Zkouška]** Digitální multimetr má na zvoleném rozsahu krok rozlišení res = 0,01 V. Jaká je standardní nejistota typu B z rozlišení u_B,res? *(s. 33)*

- A) 0,01 / √3 V
- B) 0,01 / 2 V
- C) 0,01 / √6 V
- D) 0,01 / √12 V (tj. (0,01 / 2) / √3 V)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 0,01 / √12 V (tj. (0,01 / 2) / √3 V)  
Rozlišení odpovídá rovnoměrnému rozdělení v intervalu šířky `res` (`±res/2`), takže poloviční šířku `a = res/2` dělíme `√3`: `u_B,res = (res/2)/√3 = res/√12`.

</details>

**9. [Chyták]** Jak správně zaokrouhlíme vypočtenou konečnou rozšířenou nejistotu U = 0,0111 mm podle metrologických pravidel v přednášce? *(s. 40)*

- A) Na 0,012 mm (začíná číslicí 1 → 2 platné číslice, vždy nahoru)
- B) Na 0,011 mm (standardní matematické zaokrouhlení)
- C) Na 0,02 mm (vždy 1 platná číslice nahoru)
- D) Na 0,01 mm (1 platná číslice)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Na 0,012 mm (začíná číslicí 1 → 2 platné číslice, vždy nahoru)  
Nejistoty se zaokrouhlují vždy směrem nahoru; začíná-li první nenulovou číslicí 1 nebo 2, ponechávají se 2 platné číslice (`0,0111 → 0,012`).

</details>

**10. [Zkouška]** Na stejném rezistoru působí dva vzájemně nekorelované šumy s efektivními napětími U_1 = 3 μV a U_2 = 4 μV. Jaké je výsledné efektivní šumové napětí? *(s. 35)*

- A) 7 μV
- B) 5 μV
- C) 3,5 μV
- D) 1 μV

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 5 μV  
Nekorelované šumy se sčítají výkonově (kvadraticky): `U_celk = √(U_1² + U_2²) = √(3² + 4²) = √25 = 5 μV`.

</details>

**11. [Základ]** Zdroj střídavého signálu má při pracovní frekvenci f₀ vnitřní impedanci Z_i = 50 + j20 Ω. Jaká impedance zátěže Z_L zajistí maximální přenos činného výkonu? *(s. 16)*

- A) Z_L = 50 + j20 Ω
- B) Z_L = −50 + j20 Ω
- C) Z_L = 50 − j20 Ω
- D) Z_L = 100 Ω

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Z_L = 50 − j20 Ω  
Pro maximální přenos činného výkonu v AC obvodech musí platit komplexně sdružené přizpůsobení `Z_L = Z_i*`, tedy `R_L = R_i = 50 Ω` a `X_L = −X_i = −20 Ω`.

</details>

**12. [Zkouška]** Vedení o Z_0 = 50 Ω má na konci odraženou vlnu s velikostí koeficientu odrazu ρ = |Γ| = 0,60. Kolik procent dopadajícího výkonu se odráží zpět? *(s. 30)*

- A) 60 %
- B) 16 %
- C) 40 %
- D) 36 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 36 %  
Odražený výkon je úměrný druhé mocnině amplitudy odražené vlny: `ρ² = 0,60² = 0,36`, tedy `36 %` dopadajícího výkonu se odráží zpět.

</details>

**13. [Základ]** Neinvertující zesilovač má rezistory R_1 = 2 kΩ (k zemi) a R_2 = 8 kΩ (zpětná vazba). Jaké je jeho ideální napěťové zesílení A_CL? *(s. 21)*

- A) +5
- B) −4
- C) +4
- D) −5

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) +5  
Pro neinvertující zapojení platí `A_CL = 1 + R_2 / R_1 = 1 + 8 / 2 = +5` (bez fázového obratu).

</details>

**14. [Zkouška]** Operační zesilovač má GBW = 2 MHz. Jaká bude přibližná šířka pásma BW neinvertujícího zapojení s nastaveným zesílením A_CL = 20? *(s. 36)*

- A) 40 MHz
- B) 100 kHz
- C) 2 MHz
- D) 10 kHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 100 kHz  
V jednopólovém modelu platí konstantní součin zesílení a šířky pásma: `BW = GBW / A_CL = 2 MHz / 20 = 100 kHz`.

</details>

**15. [Zkouška]** Jaký je maximální teoretický odstup signál/šum (SNR) ideálního 12bitového A/D převodníku při buzení plnorozsahovým sinusovým signálem? *(s. 38)*

- A) 60,2 dB
- B) 72,0 dB
- C) 74,0 dB
- D) 98,1 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 74,0 dB  
Dosazením `n = 12` do vztahu `SNR = 6,02 · n + 1,76` dostaneme `6,02 · 12 + 1,76 = 72,24 + 1,76 = 74,0 dB`.

</details>

**16. [Základ]** Kolik komparátorů potřebuje klasický paralelní (Flash) A/D převodník s rozlišením 8 bitů? *(s. 42)*

- A) 8
- B) 64
- C) 256
- D) 255

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 255  
Flash ADC vyžaduje `2^n − 1` komparátorů, pro `n = 8` je to tedy `2⁸ − 1 = 255` komparátorů.

</details>

**17. [Zkouška]** Jaký je fázový posun výstupního napětí oproti vstupnímu u RC dolní propusti 1. řádu přesně na mezním kmitočtu ω_c ≈ 1/(RC)? *(s. 26)*

- A) −45° (−π/4 rad)
- B) −90° (−π/2 rad)
- C) 0°
- D) −180° (−π rad)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) −45° (−π/4 rad)  
Ze vztahu `φ(ω) = arctg(−ωRC)` vychází při `ω = 1/(RC)` hodnota `arctg(−1) = −45°` (pro `ω → ∞` pak limitně `−90°`).

</details>

**18. [Chyták]** Levným průměrovým multimetrem (kalibrovaným faktorem 1,111 na sinus) měříme symetrický obdélníkový signál ±10 V (skutečné U_RMS = 10 V). Jakou hodnotu zobrazí? *(s. 38)*

- A) 9,62 V (chyba −3,8 %)
- B) 11,11 V (chyba +11,1 %)
- C) 10,00 V (chyba 0 %)
- D) 7,07 V (chyba −29,3 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 11,11 V (chyba +11,1 %)  
U symetrického obdélníku ±10 V je `U_AVG,abs = 10 V`, avšak průměrový přístroj ji vynásobí `1,111`, takže zobrazí `11,11 V` (chyba `+11,1 %`).

</details>

**19. [Základ]** Dvouvodičovým (2W) ohmmetrem měříme malý odpor R_x = 50 mΩ, přičemž každý ze dvou měřicích kabelů má odpor R_ved = 100 mΩ. Co zobrazí přístroj? *(s. 32)*

- A) 50 mΩ
- B) 150 mΩ
- C) 250 mΩ (chyba +400 %)
- D) 100 mΩ

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 250 mΩ (chyba +400 %)  
V 2W zapojení se sečte `R_x + 2·R_ved = 50 + 2·100 = 250 mΩ`. Pro takto malé odpory je nutná 4W (Kelvinova) metoda.

</details>

**20. [Zkouška]** Při stejném rozsahu (Span) na spektrálním analyzátoru snížíte šířku rozlišovacího filtru RBW 10× (např. z 10 kHz na 1 kHz). Jak se změní zobrazené šumové dno a doba sweepu? *(s. 23)*

- A) Šumové dno vzroste o 10 dB a doba sweepu klesne 10×
- B) Šumové dno klesne o 20 dB a doba sweepu vzroste 10×
- C) Změna RBW ovlivní pouze vyhlazení křivky bez vlivu na čas
- D) Šumové dno klesne o 10 dB a doba sweepu se prodlouží 100×

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Šumové dno klesne o 10 dB a doba sweepu se prodlouží 100×  
Šumový výkon procházející filtrem je úměrný `RBW` (`10·log₁₀(0,1) = −10 dB`), ale doba rozmítání `T_s ≈ k · span / RBW²` naroste se čtvercem poměru (`10² = 100×`).

</details>

**21. [Zkouška]** Osciloskop má pevnou délku záznamu N_záz = 10 kpts (10 000 vzorků) a 10 vodorovných dílků. Jaká bude aktuální vzorkovací rychlost f_s při nastavení časové základny k_X = 10 ms/div? *(s. 17)*

- A) 100 kSa/s
- B) 1 GSa/s
- C) 10 MSa/s
- D) 1 kSa/s

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 100 kSa/s  
Celková doba záznamu je `T_záz = 10 dílků · 10 ms/div = 0,1 s`. Vzorkovací rychlost klesne na `f_s = N_záz / T_záz = 10 000 / 0,1 s = 100 000 Sa/s = 100 kSa/s`.

</details>

**22. [Zkouška]** Který jev spolehlivě odhalí porovnávací měření útlumu optické trasy na 1310 nm a 1550 nm, jestliže je útlum při 1550 nm výrazně vyšší než při 1310 nm? *(s. 35)*

- A) Příliš krátké vlákno s nulovou disperzí
- B) Ostrý makrooheb nebo mikrooheb vlákna
- C) Rayleighův rozptyl v čistém skle
- D) Použití diody APD místo PIN

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Ostrý makrooheb nebo mikrooheb vlákna  
Delší vlnová délka 1550 nm je v jádru méně těsně vázána a je na ztráty ohybem mnohem citlivější než 1310 nm (zatímco Rayleighův rozptyl je naopak menší při 1550 nm).

</details>

**23. [Chyták]** Která laserová vlnová délka dokáže projít oční optikou až na sítnici, ale nevyvolává ochrannou averzní reakci na světlo (mrkací reflex)? *(s. 35)*

- A) 10,6 μm (CO₂ laser — pohlcuje se v rohovce)
- B) 532 nm (zelený SHG Nd:YAG — viditelný)
- C) 1064 nm (základní Nd:YAG v oblasti IR-A)
- D) 248 nm (UV-C excimerový laser — pohlcuje se v rohovce)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1064 nm (základní Nd:YAG v oblasti IR-A)  
Neviditelné blízké infračervené záření IR-A (780–1400 nm, např. 1064 nm u Nd:YAG) prochází rohovkou a čočkou a zaostří se na sítnici, aniž by vyvolalo mrkací reflex.

</details>

**24. [Zkouška]** Pulzní laser vyzařuje obdélníkové pulzy o energii E_p = 1 mJ, délce τ = 10 ns a opakovací frekvenci f = 1 kHz. Jaký je jeho špičkový výkon P_š a střední výkon P_stř? *(s. 22)*

- A) P_š = 1 W, P_stř = 100 kW
- B) P_š = 1 kW, P_stř = 100 W
- C) P_š = 10 kW, P_stř = 10 W
- D) P_š = 100 kW, P_stř = 1 W

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) P_š = 100 kW, P_stř = 1 W  
`P_š = E_p / τ = 10⁻³ J / 10⁻⁸ s = 10⁵ W = 100 kW`; `P_stř = E_p · f = 10⁻³ J · 10³ Hz = 1 W`.

</details>

**25. [Zkouška]** Pravda nebo lež: Stálou systematickou chybu lze při měření odstranit dostatečně velkým počtem opakování a aritmetickým průměrováním. *(s. 9)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Opakování a průměrování potlačuje pouze náhodné kolísání (`u_A = s/√n`). Systematickou chybu musíme odhalit kalibrací a odstranit korekcí `C = −e`.

</details>

**26. [Základ]** Pravda nebo lež: Korigování známé systematické chyby posune střed výsledku, ale automaticky neodstraní nejistotu měření. *(s. 47)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Korekce kompenzuje známou odchylku, avšak rozptyl i nejistota použitého etalonu či metody zůstávají zachovány (případně přibude nejistota samotné korekce).

</details>

**27. [Základ]** Pravda nebo lež: Charakteristická impedance Z_0 koaxiálního kabelu roste přímo úměrně s jeho celkovou délkou. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. `Z_0 = √(L'/C')` je dána poměrem podélných parametrů na jednotku délky (geometrie a dielektrikum), na celkové délce kabelu vůbec nezávisí.

</details>

**28. [Chyták]** Pravda nebo lež: Pravidlo ideálního operačního zesilovače u_+ = u_− platí i u komparátoru zapojeného bez zpětné vazby. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Podmínku `u_+ ≈ u_−` zajišťuje výhradně stabilní záporná zpětná vazba. Bez ní jsou vstupy nezávislé a výstup je v saturaci `±u_sat`.

</details>

**29. [Zkouška]** Pravda nebo lež: U integračního A/D převodníku s dvojí integrací se stejné hodnoty odporu R a kapacity C použité v obou fázích integrace ve výsledném poměru časů vykrátí. *(s. 46)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Díky rovnosti `T_1·U_in/(R·C) = T_2·U_ref/(R·C)` vychází `T_2 = T_1·(U_in/U_ref)`, takže tolerance ani teplotní drift `R`, `C` a hodin `f_H` výsledek neovlivní.

</details>

**30. [Zkouška]** Pravda nebo lež: Spektrální analyzátor nemá vlastní budicí zdroj a měří obsah přivedeného signálu, zatímco vektorový obvodový analyzátor (VNA) si budicí signál sám generuje. *(s. 26)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Spektrální analyzátor pasivně měří spektrum vnějších signálů, zatímco VNA budí měřený obvod vlastním zdrojem a měří přenos i odraz včetně fáze.

</details>

**31. [Chyták]** Pravda nebo lež: Interpolace sin(x)/x u digitálního osciloskopu dokáže opravit signál zkreslený aliasingem, pokud správně nastavíme spouštění. *(s. 15)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Lež. Jakmile dojde k porušení Nyquistovy podmínky (`f_s ≤ 2·f_max`), vysokofrekvenční složka se nenávratně složí do nízké frekvence `f_alias` a interpolace již původní průběh nezachrání.

</details>

**32. [Základ]** Pravda nebo lež: Záření v komunikačních pásmech 850–1550 nm je neviditelné, takže lidské oko nespustí mrkací reflex ani zúžení zornice. *(s. 44)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Infračervené záření v oknech 850–1550 nm je okem neviditelné, proto nedochází k ochrannému mrknutí a hrozí trvalé poškození sítnice.

</details>

**33. [Základ]** Společný příkaz IEEE 488.2, který vrací unikátní identifikační řetězec daného měřicího přístroje, má tvar ___. *(s. 49)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** *IDN?  
Standardní dotaz `*IDN?` zavedený normou IEEE 488.2 vrací výrobce, model, sériové číslo a verzi firmwaru přístroje.

</details>

**34. [Zkouška]** Všechny konečné nejistoty měření zaokrouhlujeme podle pravidel v přednášce vždy směrem ___. *(s. 40)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** nahoru  
Konzervativní zaokrouhlování vždy směrem nahoru brání podhodnocení nejistoty (1–2 na 2 platné číslice, 3–9 na 1 platnou číslici).

</details>

**35. [Základ]** Při ideálním vlnovém přizpůsobení (Z_L = Z_0) je koeficient odrazu Γ = 0 a poměr stojatých vln PSV = ___. *(s. 29)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1  
Ze vztahu `PSV = (1 + |Γ|)/(1 − |Γ|)` při `Γ = 0` plyne `PSV = 1` (na vedení není žádná stojatá vlna).

</details>

**36. [Zkouška]** Operační zesilovač má rychlost přeběhu SR = 0,5 V/μs. Minimální doba přeběhu výstupu při skokové změně o 10 V činí ___ μs. *(s. 37)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 20  
Podle vztahu `t_přeběhu ≥ ΔU / SR = 10 V / (0,5 V/μs) = 20 μs`.

</details>

**37. [Základ]** Asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu při vysokých kmitočtech (ω ≫ ω_c) činí ___ dB/dekádu. *(s. 28)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** −20  
Přenos RC dolní propusti 1. řádu klesá nad mezním kmitočtem se sklonem `−20 dB/dekádu` (odpovídá `−6 dB/oktávu`).

</details>

**38. [Zkouška]** Činitel tvaru k_t čistého sinusového signálu (poměr U_RMS / U_AVG,abs) je roven hodnotě ___ (uveďte na 3 desetinná místa). *(s. 11)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1,111  
Pro sinus platí `(U_m/√2) / (2·U_m/π) = π / (2√2) ≈ 1,1107 ≈ 1,111`. Tímto faktorem násobí levné průměrové multimetry.

</details>

**39. [Zkouška]** Podmínka správné nízkofrekvenční kompenzace pasivní sondy 10:1 vyžaduje rovnost časových konstant obou větví děliče: R₁ · C₁ = R₂ · ___. *(s. 31)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C₂  
Vyrovnáním `R₁·C₁ = R₂·C₂` přestane dělicí poměr sondy záviset na frekvenci a obdélníkový kalibrační signál má vodorovnou střechu bez překmitu či zaoblení.

</details>

**40. [Chyták]** U laserového interferometru s He-Ne laserem (λ = 632,8 nm) se při posunu zrcadla napočítalo N = 1000 proužků. Změřené posunutí Δx = N·λ/2 činí ___ μm. *(s. 42)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 316,4  
Jeden interferenční proužek odpovídá posunu zrcadla o `λ/2` (optická dráha se mění dvakrát): `Δx = 1000 · 632,8 nm / 2 = 316 400 nm = 316,4 μm`.

</details>
