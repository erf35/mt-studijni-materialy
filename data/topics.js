/* Auto-generated from validated Měřicí technika (MT) topic modules */
window.MT_TOPICS = [
  {
    "id": "mt-00",
    "num": 0,
    "code": "00",
    "excludeFromExam": true,
    "title": "Obecné základy měřicí techniky a nejčastější zkouškové otázky",
    "shortTitle": "Obecné základy",
    "sourceFiles": [
      "Průřez MT 1–13 (FAI UTB ve Zlíně)"
    ],
    "pptSupplement": false,
    "diagramId": "mt_overview",
    "estimatedMinutes": 35,
    "tags": [
      "Průřez MT 1–13",
      "Zkouškový přehled",
      "Metrologie a nejistoty",
      "Signály, šum a přizpůsobení",
      "OZ, filtry a převodníky",
      "Přístroje a sběrnice",
      "Optická vlákna a lasery"
    ],
    "summary": {
      "overview": "Tento průřezový modul spojuje klíčové principy, vzorce, číselné hodnoty a zkouškové chytáky ze všech třinácti přednášek předmětu Měřicí technika (MT 1–MT 13). Slouží jak k rychlému úvodnímu zorientování v celém měřicím řetězci od snímače a sběrnice přes úpravu signálu a A/D převod až po přístrojovou a optickou techniku, tak k závěrečnému opakování před zkouškou.",
      "sections": [
        {
          "heading": "1. Automatizovaná pracoviště, sběrnice a řízení přístrojů (MT 1)",
          "bullets": [
            "**Tři hardwarové architektury systému (MT 1, s. 3–5)**: A) samostatný stolní přístroj + externí PC (USB, LAN, GPIB, RS-232); B) modulární rám (VXI, PXI/PXIe, AXIe) + externí PC; C) modulární rám s kontrolerem (PC) integrovaným přímo v rámu. Platforma **AXIe** (od r. 2009, PCIe) nabízí oproti PXIe 5,6× větší prostor pro kartu a až **200 W/slot** oproti typickým **38 W/slot** u PXIe.",
            "**Historický vývoj standardů (MT 1, s. 7–8)**: HPIB (Hewlett-Packard, 1965) → IEEE-488.1 (1975, až 1 MB/s) → IEEE-488.2 (1987, povinné společné příkazy jako `*IDN?`) → SCPI (1990, jednotná stromová syntaxe příkazů) → HS488 (1993, National Instruments, až 8 MB/s).",
            "**Komunikační rozhraní v praxi (MT 1, s. 31–45)**: RS-232 je dvoubodové (15 m při 19 200 Bd, až 900 m při 2 400 Bd, záporná logika s napětími ±5 až ±15 V na vysílači). GPIB spojí až 15 zařízení (celkem max. 20 m, záporná TTL logika: `L < 0,8 V = log. 1`). USB (USBTMC) obslouží až 127 zařízení (dosah 5 m u USB 2.0). LAN/LXI (max. 100 m) využívá protokoly VXI-11, Raw Socket a nejrychlejší **HiSLIP**.",
            "**Direct I/O vs. IVI ovladače a vrstva VISA (MT 1, s. 17–25)**: Direct I/O odesílá přímo textové/binární SCPI (rychlejší, zpřístupní všechny funkce); ovladač **IVI** (od r. 1998, 13 tříd přístrojů) přidává konzistenci, zaměnitelnost, simulaci, Range Checking a State Caching. Vrstva **VISA** sjednocuje adresování (`GPIB`, `ASRL`, `USB`, `TCPIP`); při souběhu dvou knihoven instalujte vždy nejprve **NI-VISA** (primární) a pak Keysight VISA v režimu side-by-side.",
            "**Rychlost přenosu, SCPI a grafické nástroje (MT 1, s. 42–56)**: Krátké příkazy brzdí samotný přístroj (~100 ms změna funkce), ale u velkých bloků dat rozhoduje formát: binární přenos (`FORMat:DATA REAL`, hlavička `#<D><N><data>`) přes LAN HiSLIP zvládne 10 000 bodů za **9,0 ± 0,3 ms**. V Keysight VEE Pro mají objekty datové piny vlevo/vpravo, sekvenční nahoře/dole a asynchronní řídicí vstupy bez vlivu na tok programu."
          ],
          "table": {
            "caption": "Přehled komunikačních sběrnic automatizovaných měřicích pracovišť (MT 1, s. 31–45)",
            "headers": [
              "Rozhraní",
              "Max. dosah / počet zařízení",
              "Rychlost / poznámka",
              "Typická VISA adresa"
            ],
            "rows": [
              [
                "RS-232 (ASRL)",
                "15 m (19 200 Bd) – 900 m (2 400 Bd) / 1 (point-to-point)",
                "Log. 0: +5 až +15 V; Log. 1: −5 až −15 V",
                "ASRL<port>::INSTR"
              ],
              [
                "GPIB (IEEE-488)",
                "Max. 20 m celkem / až 15 zařízení",
                "1 MB/s (IEEE-488.1) až 8 MB/s (HS488); L < 0,8 V = log. 1",
                "GPIB[board]::adr::INSTR"
              ],
              [
                "USB (USBTMC)",
                "5 m (USB 2.0) / až 127 zařízení",
                "Plug & Play; v testech rychlejší než GPIB pro střední bloky",
                "USB::mfg::model::sn::INSTR"
              ],
              [
                "LAN / LXI",
                "100 m (CAT5e/6) / prakticky neomezeně",
                "100 Mbps–10 Gbps; HiSLIP + binární blok nejrychlejší",
                "TCPIP::IP[::název]::INSTR"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Zkoušková klasika: *WAI vs. *OPC? a binární blok #220",
            "text": "Příkaz `*WAI` pozastaví zpracování dalších příkazů pouze uvnitř vstupní fronty přístroje, kdežto dotaz `*OPC?` přinutí čekat i řídicí PC, dokud přístroj nevrátí znak `\"1\"`. U hlavičky `#220` znamená `2` počet číslic délky a `20` přesný počet následujících datových bajtů."
          }
        },
        {
          "heading": "2. Jednotky SI, metrologie, chyby a nejistoty měření (MT 2, MT 3)",
          "bullets": [
            "**Měřicí řetězec a metrologie (MT 2, s. 3–12)**: Měření uzavírá zpětnou vazbu regulační smyčky a řetězec má 5 stupňů: snímač → převodník → úprava signálu → zpracování → indikace. Metrologie se dělí na vědeckou (jejím vrcholem je fundamentální), průmyslovou a legální. V řetězci metrologické návaznosti směrem od etalonů ke koncovému měřidlu **nejistota vždy roste**.",
            "**Soustava SI po redefinici 20. 5. 2019 (MT 2, s. 14–19)**: Všech 7 základních jednotek je fixováno pomocí 7 fyzikálních konstant (`Δν_Cs`, `c`, `h`, `e`, `k`, `N_A`, `K_cd`); kilogram definuje Planckova konstanta `h` a realizuje se např. **Kibbleovými váhami**. Od roku 2022 přibyly předpony `Q` (10³⁰), `R` (10²⁷), `r` (10⁻²⁷) a `q` (10⁻³⁰); předpony se nikdy nezdvojují.",
            "**Decibely a převody hladin (MT 2, s. 28–38)**: Pro výkonové poměry platí `10·log₁₀(P_2/P_1)`, pro napěťové či proudové poměry (při **shodné impedanci**) `20·log₁₀(U_2/U_1)`. Referenční úroveň `0 dBm = 1 mW` odpovídá na `50 Ω` napětí `0,224 V` a na `75 Ω` napětí `0,274 V`; zisk antény `dBd = dBi − 2,15`.",
            "**Terminologie VIM 3 a kalibrace vs. seřízení (MT 2, s. 40–50)**: **Pravdivost** (trueness) souvisí se systematickou chybou, **preciznost** (precision) s náhodnou chybou a jejich kombinací je **přesnost** (accuracy). Správný postup je **Kalibrace** (pouze zjistí odchylky s nejistotou) → **Seřízení** (fyzický zásah do přístroje) → následná **Kalibrace**; **Ověření** vydává výrok vyhovuje/nevyhovuje.",
            "**Chyba, korekce a nejistoty typu A a B (MT 3, s. 2–42)**: Chyba `Δx = x_m − x_ref` má znaménko; známou systematickou složku kompenzujeme korekcí `C = −Δx`, ale **nejistota tím nezmizí** a průměrování ji neodstraní. Složku typu A dává statistika `u_A = s(x)/√n`, složku typu B rozlišení (`res/√12`), specifikace (`mez/√3`) nebo kalibrační certifikát (`U/k`).",
            "**Šíření nejistot, rozšíření a zaokrouhlení (MT 3, s. 28–45)**: Kombinovaná nejistota nepřímého měření je `u_c(y) = √(∑(A_i·u(x_i))²)`, kde `A_i = ∂f/∂x_i` — pozor na **rozdíl blízkých hodnot** (`z = x − y`), kde relativní nejistota prudce roste. Rozšířená nejistota `U = k·u_c` se zaokrouhluje **vždy nahoru** (začíná-li na 1 nebo 2 → 2 platné číslice; 3 až 9 → 1 platná číslice) a odhad se zarovná na stejný řád."
          ],
          "table": {
            "caption": "Vyhodnocení složek standardní nejistoty typu A a B (MT 3, s. 21–34)",
            "headers": [
              "Složka nejistoty",
              "Zdroj informace",
              "Předpokládané rozdělení",
              "Vzorec pro standardní nejistotu u"
            ],
            "rows": [
              [
                "Typ A (průměr)",
                "n opakovaných odečtů x_i",
                "Normální / Studentovo t",
                "u_A(x̄) = s(x) / √n, kde s(x) = √(∑(x_i − x̄)² / (n − 1))"
              ],
              [
                "Typ B (kalibrace)",
                "Kalibrační certifikát (U, k)",
                "Normální",
                "u_B,kal = U / k (nejčastěji k = 2)"
              ],
              [
                "Typ B (rozlišení)",
                "Nejmenší krok stupnice/displeje res",
                "Rovnoměrné na ⟨−res/2, +res/2⟩",
                "u_B,res = (res / 2) / √3 = res / √12"
              ],
              [
                "Typ B (specifikace)",
                "Analogový (TP) / Digitální (% + dig.)",
                "Rovnoměrné na ⟨−Δ_max, +Δ_max⟩",
                "u_B,spec = Δ_max / √3"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Dva časté omyly u nejistot: stejné odečty a malé n",
            "text": "1) Pokud při 5 odečtech naměříte pětkrát totéž číslo, vyjde `u_A = 0`, ale výsledná nejistota **není nulová** — vždy zůstává `u_B,res = res/√12` a `u_B,spec`. 2) Při malém počtu opakování (např. `n = 5`) nezaručuje volba `k = 2` automaticky 95% pokrytí."
          }
        },
        {
          "heading": "3. Signály, šum, SNR a impedanční přizpůsobení (MT 4, MT 5)",
          "bullets": [
            "**Klasifikace signálů a spektrum (MT 4, s. 8–20)**: Rozlišujeme signál analogový (spojitý čas i hodnota), kvantovaný (spojitý čas, diskrétní hodnota), vzorkovaný (diskrétní čas, spojitá hodnota) a číslicový (oboje diskrétní). U sinusového signálu platí `φ_s = φ_c + π/2`; symetrický obdélník (střída 50 %) obsahuje jen **liché harmonické** (`f_0, 3f_0, 5f_0, ...`).",
            "**PSD a tři základní vnitřní šumy (MT 4, s. 22–32)**: Náhodný šum popisuje spektrální výkonová hustota `G⁺(f)` [W/Hz] či [V²/Hz] (`e_n = √G⁺(f)` v [V/√Hz], `U_RMS = σ`). **Tepelný šum** má `u_n,rms = √(4kTRB)` a dostupný výkon `P_n = kTB` (nezávisí na `R`; bílý do ~6,25 THz při 300 K). **Výstřelový šum** vzniká diskrétním průchodem náboje (`i_N = √(2eIB)`). **Blikavý (1/f) šum** (`G_i = K·I^m/f^n`) dominuje na nízkých frekvencích.",
            "**SNR a šumový činitel F (MT 4, s. 34–37)**: Nekorelované šumy se sčítají výkonově (`U_celk = √(U_1² + U_2²)`). Odstup signál–šum je `SNR_dB = 10·log₁₀(P_s/P_n)`. Šumový činitel `F = SNR_in / SNR_out` je pro běžný lineární zesilovač vždy `≥ 1` (`F_dB ≥ 0 dB`); nízkošumové zesilovače dosahují `F_dB < 1 dB`.",
            "**Impedanční přizpůsobení v DC a AC obvodech (MT 5, s. 3–17)**: Efektivní hodnota sinu je `U_ef = U_AMP/√2` (síť 230 V má špičku ≈ 325 V). **Výkonové přizpůsobení** (`R_L = R_i`) maximalizuje výkon `P_max = U²/(4R_i)`, ale s účinností jen **50 %**. **Napěťové přizpůsobení** (`R_L ≫ R_i`) minimalizuje chybu zatížením (pro chybu < 1 % musí platit `R_L ≥ 100·R_i`). V AC obvodech platí pro maximální činný výkon komplexně sdružená podmínka `Z_L = Z_i*` (`R_L = R_i`, `X_L = −X_i`).",
            "**Přenosová vedení a odrazy (MT 5, s. 21–35)**: Kabel se chová jako vedení od délky `l > λ/8` (v PE koaxu `v ≈ 0,66·c`, zpoždění ≈ 5 ns/m). Charakteristická impedance `Z_0 = √(L'/C')` (50 Ω VF/měření, 75 Ω TV, 90 Ω USB, 100 Ω Ethernet) **nezávisí na délce**. Při `Z_L = Z_0` je `Γ = 0`, `PSV = 1`, `RL → ∞`; odražený podíl výkonu je `ρ² = |Γ|²`."
          ],
          "table": {
            "caption": "Druhy impedančního přizpůsobení a jejich cíle (MT 5, s. 11–33)",
            "headers": [
              "Typ přizpůsobení",
              "Podmínka",
              "Hlavní cíl / vlastnost",
              "Typická aplikace"
            ],
            "rows": [
              [
                "Výkonové (DC)",
                "R_L = R_i",
                "Max. výkon P_max = U²/(4R_i), účinnost η = 50 %",
                "Slabé zdroje, VF stupně, vysílače"
              ],
              [
                "Výkonové (AC)",
                "Z_L(f₀) = Z_i*(f₀)",
                "Kompenzace reaktance (R_L = R_i, X_L = −X_i)",
                "VF zesilovače, anténní přizpůsobení"
              ],
              [
                "Napěťové",
                "R_L ≫ R_i (pro <1 %: R_L ≥ 100·R_i)",
                "Minimální úbytek napětí na zdroji, η → 100 %",
                "Voltmetry, vstupy osciloskopů, OZ"
              ],
              [
                "Proudové",
                "R_L ≪ R_i",
                "Přenos proudu bez ovlivnění obvodu",
                "Ampérmetry, proudové smyčky"
              ],
              [
                "Vlnové (vedení)",
                "Z_L = Z_0 = √(L′/C′)",
                "Nulový odraz: Γ = 0, PSV = 1, RL → ∞",
                "Koaxiální kabely, vysokorychlostní sběrnice"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Nezáměnná konstanta tepelného šumu a chyba Z_0",
            "text": "Dostupný výkon tepelného šumu do přizpůsobené zátěže `P_n = kTB` **nezávisí na odporu R** (faktor `R` v `u_n,rms² = 4kTRB` se vykrátí se jmenovatelem `4R`). Stejně tak charakteristická impedance `Z_0` dlouhého kabelu **neroste s délkou** — závisí jen na geometrii a dielektriku."
          }
        },
        {
          "heading": "4. Operační zesilovače a analogové kmitočtové filtry (MT 6, MT 8)",
          "bullets": [
            "**Ideální OZ a pravidla zpětné vazby (MT 6, s. 12–17)**: Ideální OZ má `A_o = ∞`, `Z_in = ∞`, `Z_out = 0` a nulový offset. Při **záporné zpětné vazbě** platí dvě zlatá pravidla: `u_+ = u_−` a `i_+ = i_− = 0`, přičemž `A_CL ≈ 1/β`. Bez zpětné vazby pracuje OZ jako **komparátor** (`u_+ ≠ u_−`), kdy už desítky μV rozdílu přebudí výstup do saturace `±u_sat`.",
            "**Základní lineární a speciální zapojení OZ (MT 6, s. 19–32)**: Invertující zesilovač má virtuální zem, `Z_in = R_1` a `A_CL = −R_2/R_1` (fáze 180°); neinvertující má vysoké `Z_in` a `A_CL = 1 + R_2/R_1` (0°); sledovač má `A_CL = 1`. Diferenční zesilovač potlačí souhlasnou složku při `R_1·R_4 = R_2·R_3`. Integrátor (`C` v ZV) mění obdélník na trojúhelník; derivátor (`C` na vstupu) na špičkové impulzy; převodník `I → U` snímá proud fotodiody.",
            "**Frekvenční meze, rychlost přeběhu a reálné chyby OZ (MT 6, s. 34–42)**: Zesílení klesá za `f_c` (−3 dB = 70,7 %) o `−20 dB/dekádu`; platí `BW = GBW / A_CL`. Velké rychlé změny omezuje rychlost přeběhu `SR` (`t ≥ ΔU / SR`). Odolnost vůči souhlasnému signálu a napájení vyjadřují `CMRR` a `PSRR`; pro zdroje s velkou impedancí roste vliv proudového šumu `i_n`.",
            "**Kmitočtové filtry a jejich role v řetězci (MT 8, s. 2–18)**: LTI filtr mění amplitudu `A(ω)` a fázi `φ(ω)`, ale nikdy nemění frekvenci harmonických složek. Před ADC patří **anti-aliasingový filtr**, za DAC **rekonstrukční filtr**. Na logaritmické ose značí **dekáda** poměr `10×` a **oktáva** `2×` (`0 dB = 1×`, `−3 dB ≈ 0,707×`, `−6 dB ≈ 0,5×`, `−20 dB = 0,1×`).",
            "**Aproximace a RC dolní propust 1. řádu (MT 8, s. 17–28)**: Butterworth je maximálně plochý; Čebyšev I. má strmější přechod za cenu zvlnění v propustném pásmu; Bessel zachovává tvar impulzů (konstantní skupinové zpoždění); eliptický (Cauer) má nejstrmější přechod při zvlnění v obou pásmech. Pro RC dolní propust platí `H(jω) = 1/(1 + jωRC)`, při `ω_c ≈ 1/(RC)` je `A = 0,707 (−3 dB)`, `φ = −45°` (limitně −90°) a strmost `−20 dB/dekádu` (`−6 dB/oktávu`)."
          ],
          "table": {
            "caption": "Srovnání hlavních aproximací kmitočtových filtrů (MT 8, s. 17)",
            "headers": [
              "Aproximace",
              "Propustné pásmo",
              "Zádržné pásmo",
              "Strmost přechodu / fáze"
            ],
            "rows": [
              [
                "Butterworth",
                "Maximálně ploché (bez zvlnění)",
                "Monotónní (bez zvlnění)",
                "Vyvážená strmost, mírné zkreslení fáze"
              ],
              [
                "Čebyšev I. typu",
                "Zvlnění (ekvidistantní)",
                "Monotónní",
                "Strmější než Butterworth stejného řádu"
              ],
              [
                "Bessel (Thomson)",
                "Monotónní (pozvolný pokles)",
                "Monotónní",
                "Pozvolný přechod, téměř lineární fáze (šetří impulzy)"
              ],
              [
                "Eliptická (Cauer)",
                "Zvlnění",
                "Zvlnění (přenosové nuly)",
                "Nejstrmější možný přechod pro daný řád"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Pozor na šířku pásma vs. Slew Rate (SR)",
            "text": "Parametr `BW = GBW / A_CL` platí jen pro **malé signály**. Při velkém skokovém signálu (např. `ΔU = 10 V`) rozhoduje rychlost přeběhu `SR`: pokud `SR = 0,5 V/μs`, trvá přeběh nejméně `20 μs`, i když má OZ vysoké `BW`."
          }
        },
        {
          "heading": "5. A/D a D/A převodníky a vzorkování (MT 7)",
          "bullets": [
            "**Tři fáze A/D převodu a obvod S/H (MT 7, s. 6–10)**: Převod tvoří **vzorkování** (diskretizace času — omezuje šířku pásma), **kvantování** (diskretizace amplitudy — vnáší nevratný kvantizační šum) a **kódování**. Pro převodníky jako SAR je před převodem nutný obvod vzorkování s podržením (**S/H**, režimy Track a Hold), aby se napětí během konverze neměnilo.",
            "**Nyquistův–Shannonův teorém a aliasing (MT 7, s. 9–21)**: Pro věrnou rekonstrukci pásmově omezeného signálu musí platit `f_s > 2·f_max` (`f_N = f_s / 2`). Vzorkování v kmitočtové oblasti periodicky opakuje spektrum kolem násobků `k·f_s`. Pokud dojde k překrytí (aliasingu), objeví se falešná frekvence `f_alias = |f − k·f_s|` a po navzorkování ji již nelze od původní odlišit.",
            "**Kvantizační šum, SNR, SINAD a ENOB (MT 7, s. 23–40)**: Kvantizační krok je `Q = E / 2^n` (1 LSB), mez ideální chyby `±Q/2`, rozptyl `Q²/12` a efektivní šum `U_eQ(RMS) = Q / √12`. Ideální `n`-bitový ADC má při plnorozsahovém sinu `SNR = 6,02·n + 1,76 dB`. Reálné zkreslení a šum postihují metriky `SINAD` a efektivní počet bitů `ENOB = (SINAD_dB − 1,76) / 6,02`. Dithering s následným průměrováním dokáže zpřesnit odhad pod 1 LSB.",
            "**Hlavní architektury ADC (MT 7, s. 42–51)**: **Flash** (`2^n − 1` komparátorů, nejrychlejší GS/s, 6–8 b); **Pipeline** (kaskáda stupňů, 1 vzorek/takt po latenci, 8–16 b); **SAR** (binární hledání v `n` krocích s vnitřním kapacitním DAC, 12–20 b, nízká latence); **Dvojí integrace** (`T_2 = T_1·U_in/U_ref`, nezávislá na R, C, potlačuje rušení 50/60 Hz v DMM); **Sigma-delta (Σ–Δ)** (vysoké převzorkování + 1bitová smyčka s tvarováním šumu + digitální filtr s decimací, 16–24 b).",
            "**D/A převodníky (MT 7, s. 56–64)**: Ideální unipolární DAC dává `U_out = U_ref · (D / 2^n)` (max. hodnota je `U_ref − q`, nikdy přesně `U_ref`). Binárně vážený DAC potřebuje široký rozsah přesných odporů, kdežto **R–2R** stačí pouze dvě hodnoty odporů (`R` a `2R`). **Řetězcový DAC** (`2^N` stejných odporů) zaručuje monotónnost; **PWM + RC filtr** dosáhne >99 % ustálení za `≈ 5·τ`."
          ],
          "table": {
            "caption": "Porovnání pěti hlavních architektur A/D převodníků (MT 7, s. 42–51)",
            "headers": [
              "Architektura ADC",
              "Rozlišení [bit]",
              "Rychlost / latence",
              "Klíčová vlastnost a použití"
            ],
            "rows": [
              [
                "Flash (paralelní)",
                "6–8 bitů",
                "Nejrychlejší (GS/s), 1 takt",
                "2^n − 1 komparátorů; rychlé osciloskopy, radar"
              ],
              [
                "Pipeline (kaskádní)",
                "8–16 bitů",
                "Stovky MS/s, vyšší latence",
                "Zesiluje reziduum mezi stupni; SDR, video, DSO"
              ],
              [
                "SAR (aproximační)",
                "12–20 bitů",
                "Desítky kS/s–MS/s, n kroků, nízká latence",
                "Binární vážení, vyžaduje S/H;DAQ karty, MCU"
              ],
              [
                "Dvojí integrace",
                "Vysoké (pomalé)",
                "Desítky Hz (integrace T₁ = n·20 ms)",
                "Vykrátí R, C i f_H, potlačí 50/60 Hz; multimetry"
              ],
              [
                "Sigma-delta (Σ–Δ)",
                "16–24 bitů",
                "Audio až jednotky MS/s",
                "Převzorkování + noise shaping + decimace; váhy, audio"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Vzorec pro převod mezi dB a bity",
            "text": "Každý přidaný bit ideálního ADC zvýší teoretický odstup signál–šum přibližně o **6 dB** (`6,02·n + 1,76 dB`). U reálného převodníku vždy sledujte `ENOB`, protože obvodový šum a harmonické zkreslení reálné rozlišení snižují."
          }
        },
        {
          "heading": "6. Přístroje: multimetry, generátory, analyzátory a osciloskopy (MT 9, MT 10, MT 11)",
          "bullets": [
            "**Multimetry: režimy, přesnost a metody měření (MT 9, s. 7–49)**: V režimu **AC+DC** se složky sčítají kvadraticky: `U_celk,RMS = √(U_0² + U_RMS,AC²)`. Levné **průměrové multimetry** násobí `U_AVG,abs` faktorem `1,111` (platí jen pro sinus; dávají chybu −3,8 % pro trojúhelník a +11,1 % pro obdélník). **True RMS** měří přesně v rámci pásma a limitu činitele výkyvu `CF` (pro sinus `√2`). Počet digitů displeje (`3½` = 2 000 counts, `3¾` = 4 000 counts, `n ≈ 3,32·D`) není přesnost; analogová `TP` platí z horní meze (měřit v horní třetině), digitální mez chyby je `a·X + b·M` (`u_B = Δ_max/√3`). Malé odpory měříme **4W (Kelvinově)**, izolaci megaohmmetrem se svorkou **G** (poté vybít!).",
            "**Generátory signálů a frekvenční syntéza (MT 10, s. 8–16)**: Generátor s výstupním odporem `50 Ω` nastavený na zátěž `50 Ω` ukáže na vysokoimpedančním vstupu (`1 MΩ`, Hi-Z) **dvojnásobek** nastaveného napětí. Přímá číslicová syntéza **DDS** generuje `f_out = M·f_clk / 2^n` s krokem `Δf = f_clk / 2^n`; závěs **PLL** dává `f_out = (N/R)·f_ref`.",
            "**Spektrální, obvodová a logická analýza (MT 10, s. 20–48)**: Na spektrálním analyzátoru snížení filtru **RBW** 10× sníží šumové dno o **10 dB**, ale prodlouží dobu rozmítání **100×** (`T_s ≈ k·span/RBW²`); **VBW** jen vyhlazuje šum na displeji. Vektorový obvodový analyzátor (**VNA**) měří amplitudu i fázi S-parametrů (`S_11 = A/R`, `S_21 = B/R`; nutná kalibrace **SOLT**). Reflektometr **TDR** určuje polohu poruchy `l = VF·c·Δt / 2` (rozpojení `Γ = +1`, zkrat `Γ = −1`). Logický analyzátor ukládá 1bitové prahované stavy v časovém nebo stavovém režimu.",
            "**Osciloskopy, šířka pásma a sondy (MT 11, s. 3–42)**: Osciloskop má rastr `10 × 8` dílků a přesnost zesílení jen `±(1–3) %` z plného rozsahu — nenahrazuje multimetr. Šířku pásma volte `B ≥ 3–5× f_max` (při `f = B` je pokles −3 dB = −29,3 %), u hran určuje pásmo `t_r ≈ 0,35/B` (`t_r,měř ≈ √(t_r,sig² + t_r,osc²)`). Při dlouhém záznamu klesá `f_s = N_záz / T_záz` a hrozí aliasing. Výchozí sonda **10:1** (`10 MΩ ‖ 10–15 pF`) vyžaduje kompenzaci (`R_1·C_1 = R_2·C_2`), na VF však kapacitně zatěžuje a její zemnicí vodič (~1 nH/mm) rezonuje (~130 MHz) — používejte zemnicí pružinku nebo aktivní sondu (`< 1 pF`)."
          ],
          "table": {
            "caption": "Volba základního měřicího přístroje podle měřené úlohy (MT 9–MT 11)",
            "headers": [
              "Přístroj",
              "Doména a rozlišení",
              "Hlavní přednost",
              "Zásadní omezení / riziko"
            ],
            "rows": [
              [
                "Digitální multimetr (DMM)",
                "Střední / RMS hodnota, vysoké rozlišení (3½–8½ dig.)",
                "Nejvyšší přesnost DC/AC napětí, proudu a odporu",
                "Pomalý, nezobrazí tvar signálu; průměrový chybuje u nesinusu"
              ],
              [
                "Osciloskop (DSO / DPO / MSO)",
                "Časová u(t), 8–12 bitů (2–8 kanálů)",
                "Okamžitý průběh, rychlé hrany, spouštění, dekódování",
                "Malá vertikální přesnost ±(1–3) %; zemnicí krokosvorka = PE!"
              ],
              [
                "Spektrální analyzátor",
                "Kmitočtová oblast (dBm, dBc)",
                "Obrovský dynamický rozsah, měření harmonických a šumu",
                "Nemá vlastní zdroj; citlivý na přetížení vstupu (max. ~+30 dBm)"
              ],
              [
                "Vektorový analyzátor (VNA)",
                "Kmitočtová (S-parametry vč. fáze)",
                "Přesná charakterizace VF obvodů a přizpůsobení",
                "Nutná kalibrace SOLT až k referenční rovině před měřením"
              ],
              [
                "Logický analyzátor",
                "Číslicová (desítky kanálů, 1 bit/vzorek)",
                "Časový a stavový režim pro široké sběrnice",
                "Neukazuje analogovou integritu signálu (zakmity, přeslechy)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Bezpečnost u osciloskopu a kategorie CAT (MT 9, MT 11)",
            "text": "Zemnicí svorka pasivní sondy stolního osciloskopu je pevně spojena s ochranným vodičem **PE**! Nikdy ji nepřipojujte na fázi ani na plovoucí potenciál (hrozí zkrat a zničení sondy/obvodu) a nikdy neodpojujte PE — použijte **diferenciální sondu**. Vždy platí nejnižší kategorie **CAT** (I–IV dle ČSN EN 61010) v celém měřicím řetězci."
          }
        },
        {
          "heading": "7. Optická vlákna a lasery (MT 12, MT 13)",
          "bullets": [
            "**Vedení světla a typy optických vláken (MT 12, s. 11–24)**: Světlo se šíří v jádru (`n_1 ≈ 1,45–1,47`, rychlost ≈ `205 000 km/s`, zpoždění `≈ 5 μs/km`) úplným odrazem od pláště (`n_2 ≈ 1,444`, `sin(θ_c) = n_2/n_1`). Numerická apertura `NA = sin(θ_a) = √(n_1² − n_2²)` určuje akceptanční kužel. Standardní geometrie SM vlákna je **9 / 125 / 250 / 900 μm** (plášť 125 μm je optická součást). Mnohovidová vlákna (**MM**, 50 nebo 62,5 μm, OM1–OM5) slouží do budov, jednovidová (**SM**, 9 μm, G.652) na dlouhé trasy.",
            "**Útlum vs. disperze, konektory a bilance (MT 12, s. 25–43)**: **Útlum** (`α = (10/L)·log₁₀(P_vst/P_výst)`) snižuje výkon a lze jej vyrovnat zesilovačem **EDFA**; Rayleighův rozptyl roste s `1/λ⁴` (při 850 nm je 11× silnější než při 1550 nm), kdežto ohyby se výrazněji projeví při **1550 nm** než při 1310 nm (detekce OTDR). **Disperze** (módová, chromatická `Δτ = D·Δλ·L`, PMD) rozšiřuje impulzy (ISI) a zesílením ji nelze odstranit. Konektory **UPC** (modrý, `< −50 dB`) a **APC** (zelený, 8° zkosení, `< −60 dB`) se nikdy nesmí spojit navzájem. Bilance: `A = α·L + n_s·a_s + n_k·a_k + R`, `P_přij = P_vys − A ≥ P_citl` (PIN vs. citlivější APD).",
            "**Tři přenosová okna a WDM (MT 12, s. 40–43)**: 1. okno `850 nm` (~2,5 dB/km, MM, levné LED/VCSEL); 2. okno `1310 nm` (~0,35 dB/km, nulová chromatická disperze u G.652); 3. okno `1550 nm` (~0,2 dB/km, nejmenší útlum, podpora EDFA a hustého multiplexu **DWDM** s úzkospektrými DFB lasery).",
            "**Princip laseru, hladiny a provozní režimy (MT 13, s. 12–28)**: Laser vyžaduje aktivní prostředí, čerpání (dosažení inverze populace `N_2 > N_1` pro převahu **stimulované emise**) a optický rezonátor (`L = q·λ/2`, práh: `zesílení = ztráty`). Uzavřený dvouhladinový systém nestačí; užívají se 3hladinové (rubín) nebo energeticky výhodnější **4hladinové** systémy (Nd:YAG `1064 nm`, s SHG `532 nm`; He-Ne `632,8 nm`; CO₂ `10,6 μm`). U pulzů rozlišujte špičkový výkon `P_š = E_p/τ` a střední `P_stř = E_p·f`; krátké pulzy generuje modulace čerpání, **Q-spínání** (ns) a **synchronizace módů** (fs). Nejvyšší účinnost mají diodové (30–70 %) a vláknové (30–50 %) lasery.",
            "**Bezpečnost a laserová metrologie (MT 13, s. 34–42)**: Podle ČSN EN 60825-1 jsou lasery děleny do tříd 1 až 4. Neviditelné záření **IR-A** (`1064 nm` u Nd:YAG i `850–1550 nm` ve vláknech) prochází oční optikou až na sítnici **bez spuštění mrkacího reflexu**. U ochranných brýlí nestačí samotná optická hustota `OD` (propustnost `10^−OD`), nutné je dodržet i vlnovou délku a práh poškození. V metrologii laser měří vzdálenost metodou ToF (`d = c·t/2`) a posunutí interferometricky (`Δx = N·λ/2`)."
          ],
          "table": {
            "caption": "Přehled přenosových oken optických vláken a typických laserů (MT 12, MT 13)",
            "headers": [
              "Oblast / vlnová délka",
              "Optické okno / zdroj",
              "Typické parametry",
              "Hlavní aplikace"
            ],
            "rows": [
              [
                "850 nm (IR-A)",
                "1. optické okno (LED / VCSEL)",
                "Útlum ~2,5 dB/km, levné MM trasy",
                "Krátké spoje v budovách a datacentrech"
              ],
              [
                "1310 nm (IR-A)",
                "2. optické okno (FP / DFB laser)",
                "Útlum ~0,35 dB/km, nulová disperze G.652",
                "Metropolitní a přístupové sítě (FTTH)"
              ],
              [
                "1550 nm (IR-A)",
                "3. optické okno (DFB + EDFA)",
                "Min. útlum ~0,2 dB/km, D ≈ 17 ps/(nm·km)",
                "Dálkové páteřní trasy, DWDM"
              ],
              [
                "632,8 nm (VIS)",
                "He-Ne plynový laser",
                "4hladinový, účinnost ~0,1 %, vysoká koherence",
                "Laserová interferometrie (Δx = N·λ/2)"
              ],
              [
                "1064 nm → 532 nm",
                "Nd:YAG (pevnolátkový + SHG)",
                "4hladinový, Q-spínání, neviditelné IR-A",
                "Průmyslové značení, dálkoměry, věda"
              ],
              [
                "10,6 μm (IR-C)",
                "CO₂ plynový laser",
                "Účinnost 10–20 %, pohlcuje se v rohovce",
                "Řezání a svařování kovů, chirurgie"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Dvojitý bezpečnostní a technický chyták v optice",
            "text": "Neviditelné záření v pásmu IR-A (850–1550 nm u vláken, 1064 nm u Nd:YAG) nespouští mrkací reflex a fokusuje se přímo na sítnici — nikdy se nedívejte do zakončení aktivního vlákna ani nekontrolovaně do svazku. Při útlumovém měření trasy si všimněte, že vyšší nárůst útlumu na `1550 nm` oproti `1310 nm` spolehlivě prozrazuje **ostrý ohyb vlákna**."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "**Sběrnice a SCPI (MT 1)**: Pro velká data volte binární formát (`FORMat:DATA REAL`, `#<D><N><data>`) a LAN **HiSLIP**; `*WAI` brzdí jen frontu přístroje, `*OPC?` zastaví i PC do vrácení `1`.",
        "**SI, chyba a nejistota (MT 2–3)**: Chyba `Δx = x_m − x_ref` má znaménko a korekce `C = −Δx` posune střed, ale nejistota (`U = k·u_c`, zaokrouhlit vždy nahoru!) zůstává i při `u_A = 0` (vždy platí `u_B,res = res/√12`).",
        "**Šum a přizpůsobení (MT 4–5)**: Tepelný šum `u_n,rms = √(4kTRB)` má dostupný výkon `P_n = kTB` nezávislý na `R`. Výkonové přizpůsobení (`R_L = R_i`) má účinnost 50 %, napěťové pro chybu < 1 % žádá `R_L ≥ 100·R_i`; vedení nad `λ/8` řídí `Z_0` (`Γ = 0`, `PSV = 1`).",
        "**Operační zesilovače (MT 6)**: Se zápornou ZV platí `u_+ = u_−` a `i_+ = i_− = 0`; bez ZV (komparátor) jde výstup do saturace. Malé signály omezuje `BW = GBW / A_CL`, velké skoky rychlost přeběhu `SR` (`t ≥ ΔU/SR`).",
        "**Filtry a ADC/DAC (MT 7–8)**: Pro `f_s > 2·f_max` předřaďte anti-aliasingový filtr; `Q = E/2^n`, `U_eQ = Q/√12`, `SNR_id = 6,02·n + 1,76 dB`, `ENOB = (SINAD − 1,76)/6,02`. RC dolní propust má `ω_c ≈ 1/(RC)` (−3 dB, −45°) a sklon −20 dB/dek.",
        "**Multimetry a analyzátory (MT 9–10)**: Průměrový DMM násobí `1,111` (chyba u trojúhelníku −3,8 %, u obdélníku +11,1 %); malé odpory měřte 4W. Generátor `50 Ω` dá na Hi-Z dvojnásobek; 10× užší `RBW` zlepší šum o 10 dB, ale zpomalí sweep **100×**.",
        "**Osciloskopy a sondy (MT 11)**: Přesnost napětí je jen ±(1–3) % z rozsahu; volte `B ≥ 3–5× f_max` (`t_r ≈ 0,35/B`). Pasivní sondu 10:1 vykompenzujte (`R₁C₁ = R₂C₂`) a pamatujte, že její zemnicí svorka je spojena s **PE**!",
        "**Optika a lasery (MT 12–13)**: Útlum (850/1310/1550 nm: 2,5 / 0,35 / 0,2 dB/km) řeší EDFA, disperzi ne; UPC a APC konektory nikdy nespojujte. Laser potřebuje inverzi populace (`N_2 > N_1`, 3–4 hladiny); IR-A (1064/1550 nm) je neviditelné a ničí sítnici."
      ],
      "keyNumbers": [
        {
          "label": "Napájení slotu PXIe vs. AXIe",
          "value": "38 W vs. 200 W",
          "note": "MT 1: AXIe má i 5,6× větší kartu"
        },
        {
          "label": "0 dBm na 50 Ω / 75 Ω",
          "value": "1 mW → 0,224 V / 0,274 V",
          "note": "MT 2, MT 10: základní VF reference"
        },
        {
          "label": "Dělitel rozlišení / specifikace",
          "value": "res / √12 | Δ_max / √3",
          "note": "MT 3: rovnoměrné rozdělení pro typ B"
        },
        {
          "label": "Zaokrouhlení nejistoty U",
          "value": "1–2 → 2 č.; 3–9 → 1 č. (nahoru)",
          "note": "MT 3: odhad zarovnat na stejný řád"
        },
        {
          "label": "Hranice vedení a chyba < 1 %",
          "value": "l > λ/8 | R_L ≥ 100·R_i",
          "note": "MT 5: koax PE má v ≈ 0,66·c (5 ns/m)"
        },
        {
          "label": "Mezní frekvence (−3 dB)",
          "value": "A = 0,707 (−29,3 %), φ = −45°",
          "note": "MT 6, 8, 11: RC DP má sklon −20 dB/dek."
        },
        {
          "label": "Ideální SNR a dithering",
          "value": "6,02·n + 1,76 dB",
          "note": "MT 7: kvantizační šum Q / √12"
        },
        {
          "label": "Činitelé sinu a DMM counts",
          "value": "k_t = 1,111 | CF = √2 ≈ 1,414",
          "note": "MT 9: 3½ dig. = 2 000; 3¾ = 4 000"
        },
        {
          "label": "Dopad 10× užšího RBW",
          "value": "−10 dB šum, 100× čas sweepu",
          "note": "MT 10: VBW jen vyhlazuje stopu"
        },
        {
          "label": "Tři okna vláken / Nd:YAG",
          "value": "850 / 1310 / 1550 nm | 1064 nm",
          "note": "MT 12–13: neviditelné IR-A ohrožuje sítnici"
        }
      ],
      "formulas": [
        {
          "name": "Kombinovaná a rozšířená nejistota (Gaussův zákon)",
          "formula": "u_c(y) = √(u_A² + u_B² + ∑(A_i · u(x_i))²) ;   U = k · u_c",
          "units": "jednotka výstupní veličiny",
          "note": "MT 3: A_i = ∂f/∂x_i jsou koeficienty citlivosti (pro nekorelované vstupy).",
          "symbols": [
            {
              "sym": "u_A, u_B",
              "meaning": "standardní nejistota typu A (s/√n) a typu B (např. res/√12)",
              "unit": "jedn. vstupu"
            },
            {
              "sym": "A_i",
              "meaning": "koeficient citlivosti ∂f / ∂x_i",
              "unit": "jedn. Y / X_i"
            },
            {
              "sym": "k",
              "meaning": "činitel rozšíření (typicky k = 2 pro ~95,5 % při normálním rozdělení)",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Decibelové hladiny, SNR a šumový činitel",
          "formula": "G_P = 10·log₁₀(P_2/P_1) ;  G_U = 20·log₁₀(U_2/U_1) ;  F = SNR_in / SNR_out",
          "units": "dB, −",
          "note": "MT 2, MT 4: faktor 20 pro napětí platí při shodných impedancích.",
          "symbols": [
            {
              "sym": "P_1, P_2",
              "meaning": "porovnávané výkony (0 dBm odpovídá P_1 = 1 mW)",
              "unit": "W"
            },
            {
              "sym": "U_1, U_2",
              "meaning": "porovnávaná efektivní či špičková napětí",
              "unit": "V"
            },
            {
              "sym": "F",
              "meaning": "šumový činitel zesilovače (F ≥ 1; F_dB = 10·log₁₀ F ≥ 0 dB)",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Tepelný a výstřelový šum součástek",
          "formula": "u_n,rms = √(4·k·T·R·B) ;  P_n = k·T·B ;  i_N = √(2·e·I·B)",
          "units": "V, W, A",
          "note": "MT 4: platí v klasické oblasti hf ≪ kT (do ~6,25 THz při 300 K).",
          "symbols": [
            {
              "sym": "k, T",
              "meaning": "Boltzmannova konstanta (1,38·10⁻²³ J/K) a absolutní teplota",
              "unit": "J/K, K"
            },
            {
              "sym": "R, B",
              "meaning": "elektrický odpor a ekvivalentní šumová šířka pásma",
              "unit": "Ω, Hz"
            },
            {
              "sym": "e, I",
              "meaning": "elementární náboj (1,6·10⁻¹⁹ C) a střední proud",
              "unit": "C, A"
            }
          ]
        },
        {
          "name": "Odraz na přenosovém vedení a TDR",
          "formula": "Γ = (Z_L − Z_0)/(Z_L + Z_0) ;  PSV = (1 + |Γ|)/(1 − |Γ|) ;  l = (VF·c·Δt)/2",
          "units": "−, −, m",
          "note": "MT 5, MT 10: útlum odrazu RL = −20·log₁₀|Γ| [dB], odražený výkon ρ² = |Γ|².",
          "symbols": [
            {
              "sym": "Z_0, Z_L",
              "meaning": "charakteristická impedance vedení a impedance zátěže",
              "unit": "Ω"
            },
            {
              "sym": "Γ, PSV",
              "meaning": "koeficient odrazu a poměr stojatých vln (ideálně Γ = 0, PSV = 1)",
              "unit": "−"
            },
            {
              "sym": "VF, Δt",
              "meaning": "činitel zkrácení (PE koax ≈ 0,66) a doba letu pulzu tam a zpět",
              "unit": "−, s"
            }
          ]
        },
        {
          "name": "Zesílení, pásmo (GBW) a přeběh (SR) operačního zesilovače",
          "formula": "A_CL(inv) = −R_2/R_1 ;  A_CL(neinv) = 1 + R_2/R_1 ;  BW = GBW / A_CL ;  t ≥ ΔU / SR",
          "units": "−, Hz, μs",
          "note": "MT 6: u diferenčního OZ pro potlačení souhlasné složky platí R_1·R_4 = R_2·R_3.",
          "symbols": [
            {
              "sym": "R_1, R_2",
              "meaning": "vstupní (k uzlu −) a zpětnovazební rezistor",
              "unit": "Ω"
            },
            {
              "sym": "GBW, BW",
              "meaning": "součin zesílení a šířky pásma a výsledná šířka pásma zapojení",
              "unit": "Hz"
            },
            {
              "sym": "SR, ΔU",
              "meaning": "rychlost přeběhu (Slew Rate) a velikost skoku výstupního napětí",
              "unit": "V/μs, V"
            }
          ]
        },
        {
          "name": "Vzorkování, kvantizační šum, SNR a ENOB",
          "formula": "f_s > 2·f_max ;  Q = E/2^n ;  SNR = 6,02·n + 1,76 ;  ENOB = (SINAD_dB − 1,76)/6,02",
          "units": "Hz, V, dB, bit",
          "note": "MT 7, MT 11: f_alias = |f − k·f_s|; efektivní hodnota kvantizačního šumu je Q/√12.",
          "symbols": [
            {
              "sym": "f_s, f_max",
              "meaning": "vzorkovací frekvence a nejvyšší frekvence ve spektru signálu",
              "unit": "Hz"
            },
            {
              "sym": "E, n",
              "meaning": "vstupní rozsah ADC (U_max − U_min) a nominální počet bitů",
              "unit": "V, bit"
            },
            {
              "sym": "SINAD_dB",
              "meaning": "poměr signálu k součtu šumu a harmonického zkreslení",
              "unit": "dB"
            }
          ]
        },
        {
          "name": "Pásmo, doba náběhu a přenos RC dolní propusti",
          "formula": "A(ω) = 1/√(1 + (ωRC)²) ;  ω_c ≈ 1/(RC) ;  t_r ≈ 0,35 / B ;  t_r,měř ≈ √(t_r,sig² + t_r,osc²)",
          "units": "−, rad/s, s",
          "note": "MT 8, MT 10, MT 11: při f = B je pokles −3 dB (−29,3 %), u RC DP je φ = −45°.",
          "symbols": [
            {
              "sym": "R, C",
              "meaning": "odpor a kapacita RC článku (časová konstanta τ = R·C)",
              "unit": "Ω, F"
            },
            {
              "sym": "B, t_r",
              "meaning": "šířka pásma (−3 dB) a doba náběhu hrany (10–90 %)",
              "unit": "Hz, s"
            }
          ]
        },
        {
          "name": "Optická útlumová bilance, disperze a laserová metrologie",
          "formula": "A = α·L + n_s·a_s + n_k·a_k + R ;  Δτ = D·Δλ·L ;  d = c·t/2 ;  Δx = N·λ/2",
          "units": "dB, ps, m",
          "note": "MT 12, MT 13: musí platit P_přij = P_vys − A ≥ P_citl; NA = √(n_1² − n_2²).",
          "symbols": [
            {
              "sym": "α, L",
              "meaning": "měrný útlum vlákna [dB/km] a délka trasy",
              "unit": "dB/km, km"
            },
            {
              "sym": "D, Δλ",
              "meaning": "koeficient chromatické disperze a spektrální šířka zdroje",
              "unit": "ps/(nm·km), nm"
            },
            {
              "sym": "N, λ",
              "meaning": "počet interferenčních proužků a vlnová délka laseru",
              "unit": "−, m"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Pravidlo 12 a 3 pro typ B**: Rozlišení se rozprostírá do šířky jednoho kroku (`±res/2`), takže dělíš `√12`; ostatní symetrické tolerance (`±Δ_max`) dělíš `√3` (rovnoměrné rozdělení).",
        "**Pětka pro 0 dBm a koax**: Na standardních `50 Ω` je `0 dBm` rovno zhruba `0,224 V` a zpoždění PE koaxiálu je `5 ns/m` (a stejně `5 μs/km` u optického vlákna!).",
        "**Zaokrouhlování nejistot „1–2 na dvě, zbytek na jednu“**: Začíná-li nejistota číslicí `1` nebo `2`, necháš **2 platné číslice**; pro `3–9` jen **1 platnou číslici** — a vždy zaokrouhlíš **nahoru**.",
        "**Zelená nepatří k modré (APC vs. UPC)**: Zelený konektor **APC** má **8° zkosené čelo** (`< −60 dB`), modrý **UPC** je rovný (`< −50 dB`) — jejich spojením zničíš obě ferule.",
        "**Čtyři písmena u RBW**: Zúžíš-li **RBW** na spektrálním analyzátoru `10×`, šum klesne o `10 dB`, ale čas měření vyskočí na druhou (`10² = 100×`). **VBW** je jen kosmetika pro vyhlazení čáry."
      ],
      "quickCompare": {
        "caption": "Rychlá zkoušková matice: Co který parametr / pojem skutečně měří a co NE",
        "headers": [
          "Častá záměna",
          "První pojem (co dělá)",
          "Druhý pojem (v čem se liší)",
          "Zkouškový verdikt"
        ],
        "rows": [
          [
            "Chyba vs. Nejistota",
            "e = x_m − x_ref (má znaménko)",
            "U = k·u_c ≥ 0 (rozptyl po korekci)",
            "Korekce odstraní systematickou chybu, ale ne nejistotu"
          ],
          [
            "Kalibrace vs. Seřízení",
            "Pouze porovná s etalonem (certifikát)",
            "Fyzicky změní nastavení/trimry přístroje",
            "Po seřízení se musí provést nová kalibrace"
          ],
          [
            "Pravdivost vs. Preciznost",
            "Těsnost průměru k referenci (syst. chyba)",
            "Shoda opakovaných měření mezi sebou (náhodná)",
            "Obojí dohromady dává přesnost (accuracy)"
          ],
          [
            "Rozlišení vs. Přesnost DMM",
            "Počet digitů / counts na displeji",
            "Skutečná mez chyby (a·X + b·M)",
            "Více digitů samo o sobě nezaručuje menší chybu"
          ],
          [
            "BW vs. Slew Rate u OZ",
            "Šířka pásma pro malé signály (GBW/A_CL)",
            "Max. rychlost změny velkého signálu [V/μs]",
            "Velký rychlý skok zkreslí nízký SR i při velkém BW"
          ],
          [
            "SNR vs. SINAD / ENOB",
            "Poměr signálu jen k šumu (6,02n + 1,76)",
            "Zahrnuje i harmonické zkreslení (THD + šum)",
            "Reálnou kvalitu ADC určuje ENOB ze SINAD"
          ],
          [
            "Útlum vs. Disperze vlákna",
            "Pokles optického výkonu [dB/km]",
            "Časové roztažení impulzu (ISI) [ps/(nm·km)]",
            "Útlum vyrovná zesilovač EDFA, disperzi nikoli"
          ],
          [
            "P_š vs. P_stř u laseru",
            "Špičkový výkon v pulzu (E_p / τ)",
            "Průměrný výkon v čase (E_p · f)",
            "Krátký Q-spínaný pulz má MW špičku při malém P_stř"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-00-oq-1",
        "difficulty": "zaklad",
        "question": "Porovnejte Direct I/O a přístrojové ovladače standardu IVI při řízení automatizovaného měřicího pracoviště. Kdy je lepší přímé SCPI a v čem spočívají výhody IVI?",
        "hint": "Zaměřte se na rychlost, pokrytí funkcí přístroje, konzistenci kódu a pět klíčových vlastností IVI (vč. State Caching).",
        "answer": "Direct I/O komunikuje přímo textovými či binárními příkazy SCPI přes vrstvu VISA, takže bývá rychlejší, nevyžaduje instalaci ovladačů třetích stran a umožňuje využít naprosto všechny funkce daného přístroje. Naopak ovladače standardu IVI (od r. 1998, 13 tříd přístrojů) poskytují jednotné programové API s pěti hlavními výhodami: konzistencí, zaměnitelností přístrojů bez přepisování kódu, režimem simulace bez připojeného hardwaru, kontrolou mezí (Range Checking) a ukládáním stavu (State Caching), které odstraňuje nadbytečnou komunikaci. Pro maximální propustnost a specifické funkce tedy volíme Direct I/O, pro dlouhodobě udržovatelné a přenositelné aplikace ovladač IVI.",
        "keyTerms": [
          "Direct I/O",
          "SCPI",
          "IVI ovladače",
          "State Caching",
          "VISA"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-2",
        "difficulty": "zkouska",
        "question": "Jaký je rozdíl mezi příkazy *WAI a *OPC? při synchronizaci měření v jazyce SCPI a proč u přenosu velkého objemu dat z přístroje volíme binární formát přes LAN HiSLIP?",
        "hint": "Rozlište zablokování fronty uvnitř přístroje od pozastavení řídicího PC a porovnejte rychlost ASCII vs. binblock.",
        "answer": "Příkaz `*WAI` blokuje vykonávání dalších příkazů pouze uvnitř vstupní fronty samotného přístroje, zatímco řídicí počítač může pokračovat v odesílání příkazů do vyčerpání bufferu. Naproti tomu dotaz `*OPC?` (Operation Complete Query) přinutí řídicí počítač čekat na odpověď `\"1\"`, čímž zaručí synchronizaci i na straně PC. U krátkých příkazů je rychlost limitována dobou zpracování v přístroji (cca 2–100 ms), ale u tisíců naměřených bodů dominuje délka přenosu: přepnutí na binární blok (`FORMat:DATA REAL`, hlavička `#<D><N><data>`) přes moderní LAN protokol HiSLIP zkrátí přenos 10 000 bodů z desítek až stovek ms na přibližně 9 ms.",
        "keyTerms": [
          "*WAI",
          "*OPC?",
          "overlapped příkazy",
          "binární blok",
          "HiSLIP"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 51,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-3",
        "difficulty": "zaklad",
        "question": "Vysvětlete rozdíl mezi kalibrací, seřízením a ověřením měřicího přístroje a uveďte jejich správné praktické pořadí včetně dopadu na metrologickou návaznost.",
        "hint": "Rozhodněte, který krok do přístroje fyzicky zasahuje a který pouze dokumentuje stav vůči etalonu.",
        "answer": "Kalibrace porovnává indikace měřidla s hodnotami etalonů (včetně jejich nejistot), aniž by do přístroje jakkoli fyzicky zasahovala; jejím výstupem je kalibrační list. Seřízení (adjustace) je teprve technický zásah (např. trimrem či korekční tabulkou), který uvede přístroj do mezí dovolených odchylek. Správné pořadí je tedy Kalibrace (stav před zásahem) → Seřízení → následná Kalibrace (ověření výsledku po zásahu), zatímco Ověření v legální metrologii vydává závazný verdikt splňuje/nesplňuje zákonné požadavky. V celém řetězci návaznosti směrem od primárních etalonů k uživateli nejistota měření vždy narůstá.",
        "keyTerms": [
          "kalibrace",
          "seřízení",
          "ověření",
          "metrologická návaznost",
          "etalon"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-4",
        "difficulty": "zkouska",
        "question": "Vysvětlete rozdíl mezi chybou měření, korekcí a nejistotou měření. Proč při pětkrát opakovaném odečtu stejné hodnoty na digitálním měřidle není výsledná nejistota nulová?",
        "hint": "Zvažte znaménko chyby, vliv korekce a nezbytné složky typu B z rozlišení a specifikace přístroje.",
        "answer": "Chyba měření `e = x_měř − x_ref` je konkrétní odchylka od reference se znaménkem, jejíž známou systematickou část lze kompenzovat opačně orientovanou korekcí `C = −e`. Nejistota měření je naproti tomu nezáporný parametr charakterizující rozptýlení hodnot přisouzených měřené veličině a po aplikaci korekce automaticky nemizí (navíc průměrování potlačí jen náhodné chyby, nikoli stálou chybu systematickou). Pokud při pětkrát opakovaném měření odečteme shodnou hodnotu, vyjde sice statistická složka typu A nulová (`u_A = 0`), ale vždy zůstávají složky typu B z konečného rozlišení displeje (`u_B,res = res/√12`) a ze specifikace přesnosti přístroje (`u_B,spec = Δ_max/√3`).",
        "keyTerms": [
          "chyba měření",
          "korekce",
          "nejistota typu A",
          "rozlišení res/√12",
          "systematická chyba"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-5",
        "difficulty": "chytak",
        "question": "Jak vyhodnotíte kombinovanou nejistotu při nepřímém měření rozdílu dvou blízkých veličin z = x − y, kde x = (100 ± 2) Pa a y = (96 ± 2) Pa, a proč zde dramaticky roste relativní nejistota?",
        "hint": "Určete koeficienty citlivosti A_x = ∂z/∂x a A_y = ∂z/∂y a všimněte si, že v Gaussově zákoně se sčítají druhé mocniny.",
        "answer": "Podle Gaussova zákona šíření nejistot pro nekorelované vstupy `u_c(z) = √((A_x·u(x))² + (A_y·u(y))²)` jsou koeficienty citlivosti `A_x = +1` a `A_y = −1`. Umocněním znaménko minus zmizí, takže absolutní nejistoty se sčítají kvadraticky (`u_c(z) = √(2² + 2²) = 2,83`, případně pro rozšířené nejistoty `U_z ≈ 2,83 Pa`, je-li k shodné) a nezmenší se ani přesto, že se hodnoty odečetly! Výsledný odhad je přitom malý (`z = 100 − 96 = 4 Pa`), takže podíl `U_z / z ≈ 2,83 / 4` dává obrovskou relativní nejistotu přes 70 %.",
        "keyTerms": [
          "Gaussův zákon šíření nejistot",
          "koeficient citlivosti",
          "rozdíl blízkých hodnot",
          "relativní nejistota"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 45,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-6",
        "difficulty": "zkouska",
        "question": "Jaká jsou pravidla pro zaokrouhlování konečné rozšířené nejistoty U a naměřeného odhadu výsledku měření?",
        "hint": "Vzpomeňte si na směr zaokrouhlení, pravidlo pro první platné číslice 1–2 vs. 3–9 a zarovnání desetinných míst.",
        "answer": "V průběhu výpočtu uchováváme dostatek platných číslic a zaokrouhlujeme až výslednou rozšířenou nejistotu `U = k·u_c`, a to **vždy směrem nahoru**, aby nedošlo k podhodnocení nejistoty. Pokud je první nenulová číslice nejistoty `1` nebo `2`, zaokrouhlujeme ji na **dvě platné číslice** (např. `0,0111 → 0,012`), zatímco pro číslice `3` až `9` pouze na **jednu platnou číslici** (např. `0,00383 → 0,004` nebo `34,1 → 40`). Odhad měřené veličiny poté zaokrouhlíme standardně na stejné desetinné místo (řád), na kterém končí zaokrouhlená nejistota, a zapíšeme se společnou jednotkou a hodnotou činitele rozšíření `k`.",
        "keyTerms": [
          "rozšířená nejistota",
          "zaokrouhlení nahoru",
          "platné číslice",
          "činitel rozšíření k"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-7",
        "difficulty": "zkouska",
        "question": "Porovnejte fyzikální podstatu a frekvenční závislost tepelného, výstřelového a blikavého (1/f) šumu a vysvětlete, proč dostupný výkon tepelného šumu nezávisí na odporu rezistoru.",
        "hint": "Uveďte vzorce u_n,rms = √(4kTRB), i_N = √(2eIB) a propojte napětí naprázdno s výkonovým přizpůsobením R_L = R.",
        "answer": "Tepelný (Johnsonův–Nyquistův) šum způsobuje tepelný pohyb nosičů náboje i bez proudu (`u_n,rms = √(4kTRB)`), má plochou PSD až do kvantové meze `kT/h ≈ 6,25 THz` (300 K). Napětí `u_n,rms` je definováno naprázdno; při připojení výkonově přizpůsobené zátěže `R_L = R` se do zátěže přenese polovina napětí a dostupný výkon je `P_n = u_n,rms² / (4R) = kTB`, kde se odpor `R` vykrátí. Výstřelový šum (`i_N = √(2eIB)`) vzniká diskrétním průchodem náboje přes potenciálovou bariéru (např. PN přechod) při nenulovém proudu a je rovněž bílý, kdežto blikavý (`1/f`) šum má PSD úměrnou `1/f^n` a dominuje při nízkých frekvencích.",
        "keyTerms": [
          "tepelný šum",
          "P_n = kTB",
          "výstřelový šum",
          "1/f šum",
          "PSD"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-8",
        "difficulty": "zaklad",
        "question": "Rozlište výkonové, napěťové a vlnové impedanční přizpůsobení. Proč u napěťových měřicích obvodů nechceme výkonové přizpůsobení R_L = R_i?",
        "hint": "Porovnejte úbytek napětí na vnitřním odporu zdroje, účinnost přenosu a podmínku chyby pod 1 %.",
        "answer": "Výkonové přizpůsobení (`R_L = R_i`, resp. `Z_L = Z_i*` v AC) dodá do zátěže maximální výkon `P_max = U²/(4R_i)`, ale polovina výkonu se ztrácí na vnitřním odporu zdroje (účinnost `η = 50 %`) a napětí na zátěži klesne na polovinu `U/2`, což je pro přesné měření napětí nepřijatelné. Pro napěťové měření (voltmetry, vstupy OZ) proto vyžadujeme napěťové přizpůsobení `R_L ≫ R_i` — pro chybu zatížením pod `1 %` musí platit `R_L ≥ 100·R_i`. Vlnové přizpůsobení (`Z_L = Z_0`) nastupuje u kabelů delších než `λ/8`, kde eliminuje odrazy (`Γ = 0`, `PSV = 1`).",
        "keyTerms": [
          "výkonové přizpůsobení",
          "napěťové přizpůsobení",
          "vlnové přizpůsobení",
          "chyba zatížením",
          "charakteristická impedance Z_0"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-9",
        "difficulty": "zkouska",
        "question": "Kdy se koaxiální kabel začíná chovat jako přenosové vedení a jak na něm pomocí koeficientu odrazu Γ určíte poměr stojatých vln PSV, útlum odrazu RL a podíl odraženého výkonu?",
        "hint": "Uveďte hranici l > λ/8, definici Γ = (Z_L − Z_0)/(Z_L + Z_0) a vztahy pro PSV a RL_dB.",
        "answer": "Kabel přestává být pouhým drátem a chová se jako přenosové vedení s rozprostřenými parametry, jakmile jeho délka přesáhne přibližně `λ/8` (až `λ/10`), kde `λ = v/f` (v polyetylenovém koaxiálu je `v ≈ 0,66·c`, tedy zpoždění `≈ 5 ns/m`). Charakteristická impedance `Z_0 = √(L'/C')` nezávisí na délce kabelu. Při zakončení impedancí `Z_L ≠ Z_0` vzniká odraz s koeficientem `Γ = (Z_L − Z_0)/(Z_L + Z_0)`, z jehož velikosti `ρ = |Γ|` plyne `PSV = (1 + ρ)/(1 − ρ)`, útlum odrazu `RL = −20·log₁₀(ρ)` [dB] a procento odraženého výkonu rovné `ρ² · 100 %`.",
        "keyTerms": [
          "přenosové vedení",
          "hranice λ/8",
          "koeficient odrazu Γ",
          "PSV",
          "Return Loss"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-10",
        "difficulty": "zaklad",
        "question": "Popište rozdíl mezi režimem operačního zesilovače se zápornou zpětnou vazbou a režimem komparátoru. Proč pro velké skokové změny nestačí vysoká šířka pásma BW?",
        "hint": "Zmiňte pravidla u_+ = u_−, saturaci bez ZV a omezení rychlostí přeběhu SR [V/μs].",
        "answer": "Se stabilní zápornou zpětnou vazbou OZ snižuje rozdílové napětí mezi vstupy téměř k nule, takže při analýze ideálního OZ platí `u_+ = u_−` a `i_+ = i_− = 0`, přičemž výsledné zesílení `A_CL` určují vnější rezistory (`−R_2/R_1` či `1 + R_2/R_1`). V roli komparátoru zpětná vazba chybí, pravidlo `u_+ = u_−` neplatí a výstup `u_o = A_o·(u_+ − u_−)` přejde při nepatrném rozdílu (desítky μV) do kladné či záporné saturace `±u_sat`. Zatímco pro malé signály omezuje frekvenční chování `BW = GBW / A_CL`, při velkých a rychlých změnách napětí rozhoduje rychlost přeběhu `SR` (`t_přeběhu ≥ ΔU / SR`), jejíž překročení mění hrany v lineární rampy.",
        "keyTerms": [
          "záporná zpětná vazba",
          "komparátor",
          "virtuální zem",
          "GBW",
          "Slew Rate"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-11",
        "difficulty": "zkouska",
        "question": "Porovnejte čtyři základní aproximace analogových kmitočtových filtrů (Butterworth, Čebyšev I., Bessel, Eliptická) a odvoďte vlastnosti RC dolní propusti 1. řádu při mezním kmitočtu ω_c.",
        "hint": "Uveďte kompromis mezi zvlněním, strmostí a fázovou linearitou; pro RC článek použijte H(jω) = 1/(1 + jωRC).",
        "answer": "Butterworthova aproximace má maximálně plochý průběh bez zvlnění a představuje vyvážený kompromis; Čebyševova I. typu dosahuje strmějšího přechodu za cenu zvlnění v propustném pásmu; Besselova má nejmírnější přechod, ale téměř konstantní skupinové zpoždění (šetří tvar impulzů); eliptická (Cauerova) je nejstrmější při daném řádu, avšak vlní se v propustném i zádržném pásmu. Pro RC dolní propust 1. řádu platí `H(jω) = 1/(1 + jωRC)`, takže při `ω_c ≈ 1/(RC)` je modul `A = 1/√2 ≈ 0,707` (`−3 dB`), fázový posun `φ = −45°` (pro `ω → ∞` až `−90°`) a asymptotická strmost nad `ω_c` činí `−20 dB/dekádu` (`−6 dB/oktávu`).",
        "keyTerms": [
          "Butterworth",
          "Čebyšev",
          "Bessel",
          "eliptická aproximace",
          "RC dolní propust"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-12",
        "difficulty": "zkouska",
        "question": "Vysvětlete vznik aliasingu z pohledu Nyquistova teorému a porovnejte metriky SNR a SINAD/ENOB při hodnocení kvality A/D převodníku.",
        "hint": "Zahrňte anti-aliasingový filtr, periodické opakování spektra a důvod, proč nominální počet bitů nestačí.",
        "answer": "Vzorkování v kmitočtové oblasti periodicky replikuje spektrum signálu kolem násobků `k·f_s`. Není-li splněn Nyquistův teorém `f_s > 2·f_max` (který zajišťujeme anti-aliasingovým filtrem před ADC), horní složky se přeloží do základního pásma jako falešné frekvence `f_alias = |f − k·f_s|`, jež po navzorkování již nelze odlišit. Ideální `n`-bitový ADC má teoretický odstup od kvantizačního šumu `Q/√12` daný vztahem `SNR = 6,02·n + 1,76 dB`. Reálný převodník však navíc trpí obvodovým šumem a nelineárním zkreslením, což postihuje `SINAD` a z něj odvozený efektivní počet bitů `ENOB = (SINAD_dB − 1,76) / 6,02`, který je vždy nižší než nominální `n`.",
        "keyTerms": [
          "Nyquistův teorém",
          "aliasing",
          "anti-aliasingový filtr",
          "SNR",
          "ENOB"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-13",
        "difficulty": "zkouska",
        "question": "Srovnejte princip a použití architektur Flash, SAR, dvojí integrace a Sigma-delta (Σ–Δ) A/D převodníků. Proč je dvojí integrace ideální do digitálních multimetrů?",
        "hint": "Zaměřte se na rychlost vs. rozlišení, potlačení síťového rušení a vykrácení R, C ve dvojí integraci.",
        "answer": "Paralelní Flash ADC porovnává vstup současně v `2^n − 1` komparátorech a dosahuje rychlosti GS/s při 6–8 bitech; SAR hledá výsledek binárně v `n` krocích (12–20 bitů, nízká latence); Sigma-delta využívá vysoké převzorkování, tvarování šumu v 1bitové smyčce a digitální filtr s decimací (16–24 bitů). Převodník s dvojí integrací nejprve pevnou dobu `T_1` integruje `U_in` a poté vybíjí referencí `U_ref` po dobu `T_2 = T_1·(U_in/U_ref)`, přičemž tatáž časová konstanta `R·C` i kmitočet hodin `f_H` se z výsledného poměru vykrátí. Zvolením `T_1` jako násobku periody `20 ms` (50 Hz) navíc zcela potlačí síťové rušení, což je pro multimetry ideální.",
        "keyTerms": [
          "Flash ADC",
          "SAR ADC",
          "dvojí integrace",
          "Sigma-delta",
          "potlačení 50 Hz"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 46,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-14",
        "difficulty": "chytak",
        "question": "Jaký je rozdíl mezi průměrovým a True RMS multimetrem při měření nesinusových průběhů (trojúhelník, obdélník) a co znamená režim AC+DC? Proč samotný počet digitů displeje neudává přesnost?",
        "hint": "Uveďte faktor 1,111, chyby −3,8 % a +11,1 %, kvadratické sčítání v AC+DC a výpočet Δ_max.",
        "answer": "Levný průměrový multimetr usměrní signál a jeho střední absolutní hodnotu vynásobí činitelem tvaru sinu `k_t = 1,111`, takže u jiných tvarů chybuje (u trojúhelníku ukáže o `−3,8 %` méně, u symetrického obdélníku o `+11,1 %` více). Správnou hodnotu dá jen True RMS multimetr (v rámci svého pásma a limitu činitele výkyvu `CF`), přičemž v režimu `AC+DC` sčítá stejnosměrnou a střídavou složku kvadraticky: `U_celk,RMS = √(U_0² + U_RMS,AC²)`. Počet digitů (např. 3½ = 2 000 counts) určuje pouze rozlišení displeje, nikoli přesnost — tu stanovuje až specifikace `±(a % z údaje + b counts)`, ze které počítáme mez chyby i nejistotu `u_B = Δ_max/√3`.",
        "keyTerms": [
          "True RMS",
          "průměrová metoda",
          "k_t = 1,111",
          "AC+DC",
          "counts vs. přesnost"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-15",
        "difficulty": "zaklad",
        "question": "Proč malé odpory (např. snímač Pt100) měříme čtyřvodičovou (Kelvinovou) metodou a jaké zásady bezpečnosti platí při měření izolačního odporu megaohmmetrem?",
        "hint": "Popište oddělení proudových a napěťových svorek, úlohu svorky G (guard) a nutnost vybití kapacity po měření.",
        "answer": "Při dvouvodičovém (2W) měření malých odporů se k měřenému odporu přičte odpor obou přívodů a přechodové odpory svorek (řádově desítky až stovky mΩ), což výsledek zcela znehodnotí. Čtyřvodičové (4W) Kelvinovo zapojení vede proud jedním párem vodičů a vysokoimpedančním voltmetrem snímá napětí přímo na svorkách prvku druhým párem, kterým neteče téměř žádný proud. Při měření izolace megaohmmetrem (50 V až 2,5 kV DC) mezi svorkami L a E slouží stínicí svorka G (guard) k odvedení povrchových svodových proudů mimo měřicí obvod a po skončení měření je nutné kapacitu kabelu bezpečně vybít.",
        "keyTerms": [
          "čtyřvodičová metoda",
          "Kelvinovo zapojení",
          "Pt100",
          "megaohmmetr",
          "svorka Guard"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-16",
        "difficulty": "chytak",
        "question": "Proč funkční generátor nastavený na 1 Vpp (50 Ω) ukáže na vstupu osciloskopu 1 MΩ hodnotu přibližně 2 Vpp? Jak na spektrálním analyzátoru ovlivní měření zmenšení RBW vs. VBW?",
        "hint": "Rozložte generátor na ideální zdroj U₀ v sérii s 50 Ω a porovnejte úlohu rozlišovacího (RBW) a video (VBW) filtru.",
        "answer": "Výstup generátoru má vnitřní odpor `50 Ω`. V režimu zátěže `50 Ω` generátor počítá s děličem `1:2` a na displeji zobrazuje jen polovinu vnitřního napětí `U_0`; připojíme-li jej k vysokoimpedančnímu vstupu osciloskopu (`1 MΩ`, Hi-Z), dělič se prakticky neuplatní a osciloskop naměří celé `U_0`, tedy dvojnásobek (`≈ 2 Vpp`). Na spektrálním analyzátoru určuje **RBW** šířku mezifrekvenčního filtru — její 10× zúžení zvýší frekvenční rozlišení a sníží zobrazené šumové dno o `10 dB`, ale prodlouží dobu sweepu `100×` (`T_s ∝ 1/RBW²`), kdežto **VBW** pouze vyhlazuje již detekovanou stopu.",
        "keyTerms": [
          "50 Ω vs. Hi-Z",
          "RBW",
          "VBW",
          "šumové dno",
          "doba sweepu"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-17",
        "difficulty": "zkouska",
        "question": "V čem se liší vektorový obvodový analyzátor (VNA) od spektrálního analyzátoru a TDR reflektometru? Jaký je účel kalibrace SOLT a co vyjadřují S₁₁ a S₂₁?",
        "hint": "Zmiňte vlastní budicí zdroj, měření fáze, kalibrační etalony k referenční rovině a časový odraz TDR.",
        "answer": "Spektrální analyzátor nemá vlastní budicí zdroj a pasivně měří spektrum přivedeného signálu, kdežto VNA signál sám generuje a pomocí přijímačů R, A, B měří jak amplitudu, tak **fázi** odražené a prošlé vlny (`S_11 = A/R` jako vstupní odraz a `S_21 = B/R` jako přenos vpřed v `50 Ω` soustavě). Před měřením na VNA je nutná kalibrace standardy **SOLT** (Short–Open–Load–Thru), která posune referenční rovinu na konce měřicích kabelů a odstraní jejich chyby. Reflektometr **TDR** oproti VNA pracuje v časové oblasti: vyšle rychlou hranu a z doby návratu odrazu určí vzdálenost (`l = VF·c·Δt/2`) i typ nehomogenity (rozpojení `Γ = +1`, zkrat `Γ = −1`).",
        "keyTerms": [
          "VNA",
          "S-parametry",
          "kalibrace SOLT",
          "TDR",
          "referenční rovina"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-18",
        "difficulty": "zkouska",
        "question": "Jak zvolit šířku pásma osciloskopu pro měření rychlých digitálních hran a proč při měření síťového nebo plovoucího napětí nesmíte připojit zemnicí svorku pasivní sondy na fázový vodič?",
        "hint": "Použijte vztahy B ≥ 3–5× f_max, t_r ≈ 0,35/B, t_r,měř a vysvětlete propojení kostry osciloskopu s PE.",
        "answer": "Pro věrné měření sinusového signálu volíme šířku pásma osciloskopu `B ≥ 3–5× f_max` (při `f = B` již amplituda klesá o `-3 dB`, tedy o `-29,3 %`), u digitálních pulzů však pásmo neurčuje taktovací frekvence, ale doba náběhu hrany (`t_r ≈ 0,35 / B`), přičemž výsledná změřená hrana je `t_r,měř ≈ √(t_r,sig² + t_r,osc²)`. Pasivní sondu 10:1 (`10 MΩ ‖ 10–15 pF`) musíme před měřením vykompenzovat (`R_1·C_1 = R_2·C_2`) a na vysokých frekvencích hlídat rezonanci dlouhého zemnicího vodiče (~1 nH/mm). Její zemnicí svorka je přes stínění kabelu a šasi přístroje pevně spojena s ochranným vodičem **PE** — připojení na fázi či plovoucí uzel způsobí tvrdý zkrat, proto musíme použít **diferenciální sondu** (a nikdy neodpojovat PE!).",
        "keyTerms": [
          "šířka pásma B",
          "doba náběhu t_r",
          "kompenzace sondy",
          "PE zemnicí svorka",
          "diferenciální sonda"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-19",
        "difficulty": "zkouska",
        "question": "Porovnejte útlum a disperzi v optických vláknech, vysvětlete význam tří přenosových oken (850, 1310, 1550 nm) a zdůvodněte, proč se nesmí spojit konektor UPC s APC.",
        "hint": "Rozlište zesílení EDFA vs. rozšiřování impulzů (ISI), Rayleighův rozptyl ∝ 1/λ⁴, nulu disperze a 8° zkosení APC.",
        "answer": "Útlum (`α` v dB/km, způsobený hlavně absorpcí a Rayleighovým rozptylem `∝ 1/λ⁴`) pouze snižuje optický výkon a lze jej vyrovnat zesilovačem EDFA (v pásmu 1550 nm), kdežto disperze (módová u MM, chromatická `Δτ = D·Δλ·L` u SM) rozšiřuje světelné impulzy v čase (ISI), omezuje přenosovou rychlost a zesílením ji nelze odstranit. Okno `850 nm` (`~2,5 dB/km`) slouží pro krátké MM spoje, `1310 nm` (`~0,35 dB/km`) má u vláken G.652 nulovou chromatickou disperzi a `1550 nm` (`~0,2 dB/km`) nabízí minimální útlum pro dálkové spoje a DWDM. Konektor UPC (modrý, rovné čelo, zpětný odraz `< −50 dB`) a APC (zelený, čelo zkosené o `8°`, `< −60 dB`) se při spojení mechanicky poškodí a vznikne mezi nimi vzduchová mezera s obrovským útlumem i odrazem.",
        "keyTerms": [
          "útlum vs. disperze",
          "přenosová okna",
          "Rayleighův rozptyl",
          "UPC vs. APC",
          "EDFA"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-oq-20",
        "difficulty": "zkouska",
        "question": "Vysvětlete fyzikální podmínky vzniku laserového záření (inverze populace, práh, 3 vs. 4 hladiny), rozdíl mezi špičkovým a středním výkonem pulzního laseru a zásady bezpečnosti pro IR-A lasery.",
        "hint": "Zmiňte stimulovanou emisi, nemožnost inverze ve 2 hladinách, P_š = E_p/τ vs. P_stř = E_p·f a absenci mrkacího reflexu u 1064 nm.",
        "answer": "Laser pracuje na principu **stimulované emise** v aktivním prostředí s dosaženou **inverzí populace** (`N_2 > N_1`), umístěném v optickém rezonátoru (`L = q·λ/2`), kde kmitá při prahové podmínce `zesílení za oběh = ztráty za oběh`. Uzavřený dvouhladinový systém nemůže dosáhnout trvalé inverze; používají se tříhladinové (rubín) nebo energeticky výhodnější čtyřhladinové systémy (Nd:YAG, He-Ne, CO₂). U pulzního laseru rozlišujeme špičkový výkon `P_š = E_p / τ` (až MW–PW při Q-spínání či synchronizaci módů) a střední výkon `P_stř = E_p · f`. Neviditelné záření v pásmu IR-A (např. `1064 nm` u Nd:YAG) prochází oční optikou až na sítnici, ale nevyvolává mrkací reflex, proto je nutné používat ochranné brýle určené pro přesnou vlnovou délku s dostatečnou optickou hustotou `OD` i prahem poškození.",
        "keyTerms": [
          "stimulovaná emise",
          "inverze populace",
          "čtyřhladinový laser",
          "P_š vs. P_stř",
          "IR-A a sítnice"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 34,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-00-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou maximální napájecí a chladicí kapacitu na jeden slot nabízí modulární standard AXIe oproti typickým 38 W na slot u PXIe?",
        "options": [
          "Až 200 W na slot (a 5,6× větší prostor pro kartu)",
          "Až 50 W na slot",
          "Přesně 75 W na slot",
          "12 W na slot bez aktivního chlazení"
        ],
        "correct": 0,
        "explanation": "Standard AXIe (od r. 2009 na sběrnici PCI Express) poskytuje 5,6× větší plochu karty a až 200 W napájení a chlazení na slot oproti typickým 38 W/slot u PXIe.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-2",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je správný postup při instalaci knihoven NI-VISA a Keysight VISA na stejný řídicí počítač?",
        "options": [
          "Nejprve nainstalovat Keysight VISA a poté NI-VISA jako primární",
          "Nejprve nainstalovat NI-VISA (vždy jako primární) a poté Keysight VISA v režimu side-by-side",
          "Oba balíky nelze na jednom PC provozovat současně",
          "Instalovat pouze ovladače IVI, které vrstvu VISA plně nahrazují"
        ],
        "correct": 1,
        "explanation": "Pokud jsou na jednom PC potřeba obě knihovny, instaluje se nejprve NI-VISA jako primární a následně Keysight VISA v režimu side-by-side.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-3",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Co přesně označuje hlavička binárního bloku `#220` podle standardu IEEE 488.2 v komunikaci SCPI?",
        "options": [
          "220 šestnáctibitových slov",
          "Blok číslo 2 s 20 dekadickými číslicemi",
          "Následuje 2číslicový údaj délky (20), tedy přesně 20 bajtů binárních dat",
          "Přenos v ASCII kódu po 220 znacích"
        ],
        "correct": 2,
        "explanation": "V hlavičce `#<D><N><data>` udává `<D>` počet číslic hodnoty `<N>` a `<N>` je počet bajtů dat. U `#220` má údaj délky 2 číslice (`20`), tedy následuje 20 bajtů dat.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-4",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který komunikační protokol po rozhraní LAN dosáhl v testu přenosu 10 000 bodů na přístroji Keysight B2912A v binárním formátu nejrychlejšího času (9,0 ± 0,3 ms)?",
        "options": [
          "RS-232 přes USB převodník",
          "GPIB (IEEE-488.1)",
          "VXI-11 v režimu ASCII",
          "HiSLIP"
        ],
        "correct": 3,
        "explanation": "Moderní LAN protokol HiSLIP v kombinaci s binárním formátem (`FORMat:DATA REAL`) dosahuje nejnižší latence a řádově vyšší rychlosti než GPIB či ASCII.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 44,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Fixováním číselné hodnoty které základní fyzikální konstanty je od 20. 5. 2019 definován kilogram v soustavě SI?",
        "options": [
          "Planckovy konstanty h (realizované např. Kibbleovými váhami)",
          "Elementárního náboje e",
          "Avogadrovy konstanty N_A (pouze pro mol)",
          "Rychlosti světla ve vakuu c"
        ],
        "correct": 0,
        "explanation": "Od redefinice 20. 5. 2019 je kilogram definován pevnou hodnotou Planckovy konstanty `h` a v praxi se realizuje pomocí Kibbleových vah (nebo rentgenové krystalové hustoty křemíku).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakému efektivnímu napětí na impedanci 50 Ω odpovídá výkonová hladina 0 dBm (1 mW)?",
        "options": [
          "1,000 V",
          "0,224 V",
          "0,775 V",
          "0,274 V"
        ],
        "correct": 1,
        "explanation": "Ze vztahu `U_RMS = √(P · R) = √(0,001 W · 50 Ω) = √0,05 ≈ 0,2236 V ≈ 0,224 V` (na 75 Ω by to bylo 0,274 V).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Teploměr naměřil hodnotu x_m = 20,4 °C při referenční teplotě x_ref = 20,0 °C. Jaká je chyba Δx a jaká je korekce C?",
        "options": [
          "Δx = −0,4 °C a C = −0,4 °C",
          "Δx = +0,4 °C a C = +0,4 °C",
          "Δx = +0,4 °C a C = −0,4 °C",
          "Δx = −0,4 °C a C = +0,4 °C"
        ],
        "correct": 2,
        "explanation": "Chyba měření je `Δx = x_m − x_ref = 20,4 − 20,0 = +0,4 °C`. Korekce má opačné znaménko `C = −Δx = −0,4 °C`, aby po přičtení k indikaci dala referenční hodnotu.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Digitální multimetr má na zvoleném rozsahu krok rozlišení res = 0,01 V. Jaká je standardní nejistota typu B z rozlišení u_B,res?",
        "options": [
          "0,01 / √3 V",
          "0,01 / 2 V",
          "0,01 / √6 V",
          "0,01 / √12 V (tj. (0,01 / 2) / √3 V)"
        ],
        "correct": 3,
        "explanation": "Rozlišení odpovídá rovnoměrnému rozdělení v intervalu šířky `res` (`±res/2`), takže poloviční šířku `a = res/2` dělíme `√3`: `u_B,res = (res/2)/√3 = res/√12`.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-9",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jak správně zaokrouhlíme vypočtenou konečnou rozšířenou nejistotu U = 0,0111 mm podle metrologických pravidel v přednášce?",
        "options": [
          "Na 0,012 mm (začíná číslicí 1 → 2 platné číslice, vždy nahoru)",
          "Na 0,011 mm (standardní matematické zaokrouhlení)",
          "Na 0,02 mm (vždy 1 platná číslice nahoru)",
          "Na 0,01 mm (1 platná číslice)"
        ],
        "correct": 0,
        "explanation": "Nejistoty se zaokrouhlují vždy směrem nahoru; začíná-li první nenulovou číslicí 1 nebo 2, ponechávají se 2 platné číslice (`0,0111 → 0,012`).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Na stejném rezistoru působí dva vzájemně nekorelované šumy s efektivními napětími U_1 = 3 μV a U_2 = 4 μV. Jaké je výsledné efektivní šumové napětí?",
        "options": [
          "7 μV",
          "5 μV",
          "3,5 μV",
          "1 μV"
        ],
        "correct": 1,
        "explanation": "Nekorelované šumy se sčítají výkonově (kvadraticky): `U_celk = √(U_1² + U_2²) = √(3² + 4²) = √25 = 5 μV`.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-11",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Zdroj střídavého signálu má při pracovní frekvenci f₀ vnitřní impedanci Z_i = 50 + j20 Ω. Jaká impedance zátěže Z_L zajistí maximální přenos činného výkonu?",
        "options": [
          "Z_L = 50 + j20 Ω",
          "Z_L = −50 + j20 Ω",
          "Z_L = 50 − j20 Ω",
          "Z_L = 100 Ω"
        ],
        "correct": 2,
        "explanation": "Pro maximální přenos činného výkonu v AC obvodech musí platit komplexně sdružené přizpůsobení `Z_L = Z_i*`, tedy `R_L = R_i = 50 Ω` a `X_L = −X_i = −20 Ω`.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vedení o Z_0 = 50 Ω má na konci odraženou vlnu s velikostí koeficientu odrazu ρ = |Γ| = 0,60. Kolik procent dopadajícího výkonu se odráží zpět?",
        "options": [
          "60 %",
          "16 %",
          "40 %",
          "36 %"
        ],
        "correct": 3,
        "explanation": "Odražený výkon je úměrný druhé mocnině amplitudy odražené vlny: `ρ² = 0,60² = 0,36`, tedy `36 %` dopadajícího výkonu se odráží zpět.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-13",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Neinvertující zesilovač má rezistory R_1 = 2 kΩ (k zemi) a R_2 = 8 kΩ (zpětná vazba). Jaké je jeho ideální napěťové zesílení A_CL?",
        "options": [
          "+5",
          "−4",
          "+4",
          "−5"
        ],
        "correct": 0,
        "explanation": "Pro neinvertující zapojení platí `A_CL = 1 + R_2 / R_1 = 1 + 8 / 2 = +5` (bez fázového obratu).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Operační zesilovač má GBW = 2 MHz. Jaká bude přibližná šířka pásma BW neinvertujícího zapojení s nastaveným zesílením A_CL = 20?",
        "options": [
          "40 MHz",
          "100 kHz",
          "2 MHz",
          "10 kHz"
        ],
        "correct": 1,
        "explanation": "V jednopólovém modelu platí konstantní součin zesílení a šířky pásma: `BW = GBW / A_CL = 2 MHz / 20 = 100 kHz`.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je maximální teoretický odstup signál/šum (SNR) ideálního 12bitového A/D převodníku při buzení plnorozsahovým sinusovým signálem?",
        "options": [
          "60,2 dB",
          "72,0 dB",
          "74,0 dB",
          "98,1 dB"
        ],
        "correct": 2,
        "explanation": "Dosazením `n = 12` do vztahu `SNR = 6,02 · n + 1,76` dostaneme `6,02 · 12 + 1,76 = 72,24 + 1,76 = 74,0 dB`.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-16",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik komparátorů potřebuje klasický paralelní (Flash) A/D převodník s rozlišením 8 bitů?",
        "options": [
          "8",
          "64",
          "256",
          "255"
        ],
        "correct": 3,
        "explanation": "Flash ADC vyžaduje `2^n − 1` komparátorů, pro `n = 8` je to tedy `2⁸ − 1 = 255` komparátorů.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je fázový posun výstupního napětí oproti vstupnímu u RC dolní propusti 1. řádu přesně na mezním kmitočtu ω_c ≈ 1/(RC)?",
        "options": [
          "−45° (−π/4 rad)",
          "−90° (−π/2 rad)",
          "0°",
          "−180° (−π rad)"
        ],
        "correct": 0,
        "explanation": "Ze vztahu `φ(ω) = arctg(−ωRC)` vychází při `ω = 1/(RC)` hodnota `arctg(−1) = −45°` (pro `ω → ∞` pak limitně `−90°`).",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-18",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Levným průměrovým multimetrem (kalibrovaným faktorem 1,111 na sinus) měříme symetrický obdélníkový signál ±10 V (skutečné U_RMS = 10 V). Jakou hodnotu zobrazí?",
        "options": [
          "9,62 V (chyba −3,8 %)",
          "11,11 V (chyba +11,1 %)",
          "10,00 V (chyba 0 %)",
          "7,07 V (chyba −29,3 %)"
        ],
        "correct": 1,
        "explanation": "U symetrického obdélníku ±10 V je `U_AVG,abs = 10 V`, avšak průměrový přístroj ji vynásobí `1,111`, takže zobrazí `11,11 V` (chyba `+11,1 %`).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-19",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Dvouvodičovým (2W) ohmmetrem měříme malý odpor R_x = 50 mΩ, přičemž každý ze dvou měřicích kabelů má odpor R_ved = 100 mΩ. Co zobrazí přístroj?",
        "options": [
          "50 mΩ",
          "150 mΩ",
          "250 mΩ (chyba +400 %)",
          "100 mΩ"
        ],
        "correct": 2,
        "explanation": "V 2W zapojení se sečte `R_x + 2·R_ved = 50 + 2·100 = 250 mΩ`. Pro takto malé odpory je nutná 4W (Kelvinova) metoda.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-20",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při stejném rozsahu (Span) na spektrálním analyzátoru snížíte šířku rozlišovacího filtru RBW 10× (např. z 10 kHz na 1 kHz). Jak se změní zobrazené šumové dno a doba sweepu?",
        "options": [
          "Šumové dno vzroste o 10 dB a doba sweepu klesne 10×",
          "Šumové dno klesne o 20 dB a doba sweepu vzroste 10×",
          "Změna RBW ovlivní pouze vyhlazení křivky bez vlivu na čas",
          "Šumové dno klesne o 10 dB a doba sweepu se prodlouží 100×"
        ],
        "correct": 3,
        "explanation": "Šumový výkon procházející filtrem je úměrný `RBW` (`10·log₁₀(0,1) = −10 dB`), ale doba rozmítání `T_s ≈ k · span / RBW²` naroste se čtvercem poměru (`10² = 100×`).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-21",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Osciloskop má pevnou délku záznamu N_záz = 10 kpts (10 000 vzorků) a 10 vodorovných dílků. Jaká bude aktuální vzorkovací rychlost f_s při nastavení časové základny k_X = 10 ms/div?",
        "options": [
          "100 kSa/s",
          "1 GSa/s",
          "10 MSa/s",
          "1 kSa/s"
        ],
        "correct": 0,
        "explanation": "Celková doba záznamu je `T_záz = 10 dílků · 10 ms/div = 0,1 s`. Vzorkovací rychlost klesne na `f_s = N_záz / T_záz = 10 000 / 0,1 s = 100 000 Sa/s = 100 kSa/s`.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-22",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který jev spolehlivě odhalí porovnávací měření útlumu optické trasy na 1310 nm a 1550 nm, jestliže je útlum při 1550 nm výrazně vyšší než při 1310 nm?",
        "options": [
          "Příliš krátké vlákno s nulovou disperzí",
          "Ostrý makrooheb nebo mikrooheb vlákna",
          "Rayleighův rozptyl v čistém skle",
          "Použití diody APD místo PIN"
        ],
        "correct": 1,
        "explanation": "Delší vlnová délka 1550 nm je v jádru méně těsně vázána a je na ztráty ohybem mnohem citlivější než 1310 nm (zatímco Rayleighův rozptyl je naopak menší při 1550 nm).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-23",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Která laserová vlnová délka dokáže projít oční optikou až na sítnici, ale nevyvolává ochrannou averzní reakci na světlo (mrkací reflex)?",
        "options": [
          "10,6 μm (CO₂ laser — pohlcuje se v rohovce)",
          "532 nm (zelený SHG Nd:YAG — viditelný)",
          "1064 nm (základní Nd:YAG v oblasti IR-A)",
          "248 nm (UV-C excimerový laser — pohlcuje se v rohovce)"
        ],
        "correct": 2,
        "explanation": "Neviditelné blízké infračervené záření IR-A (780–1400 nm, např. 1064 nm u Nd:YAG) prochází rohovkou a čočkou a zaostří se na sítnici, aniž by vyvolalo mrkací reflex.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-24",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pulzní laser vyzařuje obdélníkové pulzy o energii E_p = 1 mJ, délce τ = 10 ns a opakovací frekvenci f = 1 kHz. Jaký je jeho špičkový výkon P_š a střední výkon P_stř?",
        "options": [
          "P_š = 1 W, P_stř = 100 kW",
          "P_š = 1 kW, P_stř = 100 W",
          "P_š = 10 kW, P_stř = 10 W",
          "P_š = 100 kW, P_stř = 1 W"
        ],
        "correct": 3,
        "explanation": "`P_š = E_p / τ = 10⁻³ J / 10⁻⁸ s = 10⁵ W = 100 kW`; `P_stř = E_p · f = 10⁻³ J · 10³ Hz = 1 W`.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-25",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pravda nebo lež: Stálou systematickou chybu lze při měření odstranit dostatečně velkým počtem opakování a aritmetickým průměrováním.",
        "correct": false,
        "explanation": "Lež. Opakování a průměrování potlačuje pouze náhodné kolísání (`u_A = s/√n`). Systematickou chybu musíme odhalit kalibrací a odstranit korekcí `C = −e`.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-26",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravda nebo lež: Korigování známé systematické chyby posune střed výsledku, ale automaticky neodstraní nejistotu měření.",
        "correct": true,
        "explanation": "Pravda. Korekce kompenzuje známou odchylku, avšak rozptyl i nejistota použitého etalonu či metody zůstávají zachovány (případně přibude nejistota samotné korekce).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-27",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravda nebo lež: Charakteristická impedance Z_0 koaxiálního kabelu roste přímo úměrně s jeho celkovou délkou.",
        "correct": false,
        "explanation": "Lež. `Z_0 = √(L'/C')` je dána poměrem podélných parametrů na jednotku délky (geometrie a dielektrikum), na celkové délce kabelu vůbec nezávisí.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-28",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pravda nebo lež: Pravidlo ideálního operačního zesilovače u_+ = u_− platí i u komparátoru zapojeného bez zpětné vazby.",
        "correct": false,
        "explanation": "Lež. Podmínku `u_+ ≈ u_−` zajišťuje výhradně stabilní záporná zpětná vazba. Bez ní jsou vstupy nezávislé a výstup je v saturaci `±u_sat`.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-29",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pravda nebo lež: U integračního A/D převodníku s dvojí integrací se stejné hodnoty odporu R a kapacity C použité v obou fázích integrace ve výsledném poměru časů vykrátí.",
        "correct": true,
        "explanation": "Pravda. Díky rovnosti `T_1·U_in/(R·C) = T_2·U_ref/(R·C)` vychází `T_2 = T_1·(U_in/U_ref)`, takže tolerance ani teplotní drift `R`, `C` a hodin `f_H` výsledek neovlivní.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 46,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-30",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pravda nebo lež: Spektrální analyzátor nemá vlastní budicí zdroj a měří obsah přivedeného signálu, zatímco vektorový obvodový analyzátor (VNA) si budicí signál sám generuje.",
        "correct": true,
        "explanation": "Pravda. Spektrální analyzátor pasivně měří spektrum vnějších signálů, zatímco VNA budí měřený obvod vlastním zdrojem a měří přenos i odraz včetně fáze.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-31",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pravda nebo lež: Interpolace sin(x)/x u digitálního osciloskopu dokáže opravit signál zkreslený aliasingem, pokud správně nastavíme spouštění.",
        "correct": false,
        "explanation": "Lež. Jakmile dojde k porušení Nyquistovy podmínky (`f_s ≤ 2·f_max`), vysokofrekvenční složka se nenávratně složí do nízké frekvence `f_alias` a interpolace již původní průběh nezachrání.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-32",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravda nebo lež: Záření v komunikačních pásmech 850–1550 nm je neviditelné, takže lidské oko nespustí mrkací reflex ani zúžení zornice.",
        "correct": true,
        "explanation": "Pravda. Infračervené záření v oknech 850–1550 nm je okem neviditelné, proto nedochází k ochrannému mrknutí a hrozí trvalé poškození sítnice.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 44,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-33",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Společný příkaz IEEE 488.2, který vrací unikátní identifikační řetězec daného měřicího přístroje, má tvar ___.",
        "acceptedAnswers": [
          "*IDN?",
          "*idn?"
        ],
        "displayAnswer": "*IDN?",
        "explanation": "Standardní dotaz `*IDN?` zavedený normou IEEE 488.2 vrací výrobce, model, sériové číslo a verzi firmwaru přístroje.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-34",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Všechny konečné nejistoty měření zaokrouhlujeme podle pravidel v přednášce vždy směrem ___.",
        "acceptedAnswers": [
          "nahoru",
          "Nahoru"
        ],
        "displayAnswer": "nahoru",
        "explanation": "Konzervativní zaokrouhlování vždy směrem nahoru brání podhodnocení nejistoty (1–2 na 2 platné číslice, 3–9 na 1 platnou číslici).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-35",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Při ideálním vlnovém přizpůsobení (Z_L = Z_0) je koeficient odrazu Γ = 0 a poměr stojatých vln PSV = ___.",
        "acceptedAnswers": [
          "1",
          "1,0",
          "1.0"
        ],
        "displayAnswer": "1",
        "explanation": "Ze vztahu `PSV = (1 + |Γ|)/(1 − |Γ|)` při `Γ = 0` plyne `PSV = 1` (na vedení není žádná stojatá vlna).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-36",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Operační zesilovač má rychlost přeběhu SR = 0,5 V/μs. Minimální doba přeběhu výstupu při skokové změně o 10 V činí ___ μs.",
        "acceptedAnswers": [
          "20",
          "20,0",
          "20.0"
        ],
        "displayAnswer": "20",
        "explanation": "Podle vztahu `t_přeběhu ≥ ΔU / SR = 10 V / (0,5 V/μs) = 20 μs`.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-37",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu při vysokých kmitočtech (ω ≫ ω_c) činí ___ dB/dekádu.",
        "acceptedAnswers": [
          "-20",
          "−20",
          "20"
        ],
        "displayAnswer": "−20",
        "explanation": "Přenos RC dolní propusti 1. řádu klesá nad mezním kmitočtem se sklonem `−20 dB/dekádu` (odpovídá `−6 dB/oktávu`).",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-38",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Činitel tvaru k_t čistého sinusového signálu (poměr U_RMS / U_AVG,abs) je roven hodnotě ___ (uveďte na 3 desetinná místa).",
        "acceptedAnswers": [
          "1,111",
          "1.111"
        ],
        "displayAnswer": "1,111",
        "explanation": "Pro sinus platí `(U_m/√2) / (2·U_m/π) = π / (2√2) ≈ 1,1107 ≈ 1,111`. Tímto faktorem násobí levné průměrové multimetry.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-39",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Podmínka správné nízkofrekvenční kompenzace pasivní sondy 10:1 vyžaduje rovnost časových konstant obou větví děliče: R₁ · C₁ = R₂ · ___.",
        "acceptedAnswers": [
          "C₂",
          "C_2",
          "C2"
        ],
        "displayAnswer": "C₂",
        "explanation": "Vyrovnáním `R₁·C₁ = R₂·C₂` přestane dělicí poměr sondy záviset na frekvenci a obdélníkový kalibrační signál má vodorovnou střechu bez překmitu či zaoblení.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-00-q-40",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "U laserového interferometru s He-Ne laserem (λ = 632,8 nm) se při posunu zrcadla napočítalo N = 1000 proužků. Změřené posunutí Δx = N·λ/2 činí ___ μm.",
        "acceptedAnswers": [
          "316,4",
          "316.4"
        ],
        "displayAnswer": "316,4",
        "explanation": "Jeden interferenční proužek odpovídá posunu zrcadla o `λ/2` (optická dráha se mění dvakrát): `Δx = 1000 · 632,8 nm / 2 = 316 400 nm = 316,4 μm`.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 42,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-01",
    "num": 1,
    "code": "MT 1",
    "title": "Automatizovaná měřicí pracoviště",
    "shortTitle": "Automatizovaná pracoviště",
    "sourceFiles": [
      "01. Automatizovaná měřicí pracoviště.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "automated_workstation",
    "estimatedMinutes": 35,
    "tags": [
      "Automatizace měření",
      "PXIe a AXIe",
      "GPIB, USB, LAN, RS-232",
      "VISA a IO Libraries",
      "SCPI příkazy",
      "Direct I/O vs. IVI ovladače",
      "VEE Pro a LabVIEW"
    ],
    "summary": {
      "overview": "Modul pokrývá architekturu moderních automatizovaných měřicích systémů, od modulárních standardů PXIe a AXIe přes komunikační sběrnice (RS-232, GPIB, USB, LAN/LXI) až po softwarovou vrstvu VISA, příkazový jazyk SCPI a přístrojové ovladače IVI. Součástí je také srovnání přímého řízení (Direct I/O) s ovladači, analýza rychlosti přenosu dat v ASCII a binárním formátu a základy grafického programování v prostředích Keysight VEE Pro a NI LabVIEW.",
      "sections": [
        {
          "heading": "1. Důvody automatizace a architektura měřicích systémů",
          "bullets": [
            "**Přínosy automatizace (s. 2)**: Rychlejší provádění měření, opakovatelnost bez lidské chyby, eliminace vlivu obsluhy a zajištění stabilních podmínek měření.",
            "**Flexibilita a zpracování dat (s. 2, 6)**: Snadná změna parametrů (amplituda, tvar signálu, frekvenční rozsah), možnost vzdáleného ovládání, přímé propojení s výpočetními systémy, průběžné vykreslování grafů a ukládání dat do souborů (např. měření frekvenční charakteristiky piezokrystalu).",
            "**Tři základní přístupy k měřicímu systému (s. 3)**: A) samostatný měřicí hardware + externí PC (RS-232, USB, LAN, LXI, PCIe); B) rám + zásuvný měřicí hardware + externí PC (VXI, PXI, AXIe); C) rám + měřicí hardware + PC integrované přímo v rámu (VXI, PXI, AXIe).",
            "**Modulární systémy PXI a PXIe (s. 4)**: Nejrozšířenější modulární systém v měřicí technice; využívá sběrnici PCI nebo PCI Express (řádově vyšší přenosové rychlosti a nižší latence). Skládá se z rámu (sběrnice, napájení, chlazení), kontroleru (zásuvné PC nebo PCI/PCIe adaptér k externímu PC) a zásuvných přístrojových modulů.",
            "**Modulární standard AXIe (s. 5)**: Mladší otevřený standard z roku 2009 postavený rovněž na PCI Express. Oproti PXIe nabízí 5,6× větší prostor pro zásuvné karty a výrazně vyšší kapacitu napájení a chlazení (až 200 W na slot oproti typickým 38 W na slot u PXIe). Hodí se pro výkonné rychlé digitizéry, generátory AWG a logické analyzátory (např. rám Keysight M9505A)."
          ],
          "table": {
            "caption": "Srovnání modulárních platforem PXIe a AXIe (s. 4–5)",
            "headers": [
              "Parametr",
              "PXI / PXIe",
              "AXIe"
            ],
            "rows": [
              [
                "Rok uvedení / pozice",
                "Nejrozšířenější modulární standard",
                "Mladší otevřený standard (od 2009)"
              ],
              [
                "Sběrnice",
                "PCI / PCI Express",
                "PCI Express"
              ],
              [
                "Prostor pro zásuvné karty",
                "Kompaktní (rám velikosti stolního přístroje)",
                "5,6× více místa než PXIe"
              ],
              [
                "Napájení a chlazení na slot",
                "Typicky 38 W na slot",
                "Až 200 W na slot"
              ],
              [
                "Typické nasazení",
                "Univerzální flexibilní měřicí sestavy",
                "Výkonné rychlé digitizéry, AWG, logické analyzátory"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Rozdíl mezi PXIe a AXIe u zkoušky",
            "text": "Zapamatujte si konkrétní čísla: AXIe (od r. 2009) dává 5,6× více místa pro kartu a zvládne až 200 W na slot oproti typickým 38 W na slot u PXIe."
          }
        },
        {
          "heading": "2. Historie řízení přístrojů a vývojová prostředí",
          "bullets": [
            "**GPIB / IEEE-488 (s. 7)**: První standardizované rozhraní pro automatizaci měření, vyvinuté firmou Hewlett-Packard v roce 1965 jako HPIB. Standardizováno jako IEEE-488.1 v roce 1975 (až 1 MB/s), rozšířeno o IEEE-488.2 v roce 1987 (datové formáty, protokol, společné příkazy `*IDN?`, `*RST`), v roce 1990 navázal jazyk SCPI a v roce 1993 představila firma NI vysokorychlostní rozšíření HS488 (až 8 MB/s).",
            "**Vývoj komunikačního jazyka (s. 8)**: V 70. letech nestandardizovaný tzv. R2D2 kód (krátké textové příkazy odlišné dle výrobce); v 80. letech strukturovaný jazyk TMSL (Test and Measurement Systems Language) od HP; od roku 1990 otevřený standard SCPI (Standard Commands for Programmable Instruments) s hierarchickou syntaxí a částečnou záměnností kódu.",
            "**Specializovaná vývojová prostředí (s. 11–12)**: Vysokoúrovňové (často grafické) programování zaměřené na rychlou tvorbu funkční měřicí aplikace bez hlubokých znalostí obecného programování a se snadnou komunikací s hardwarem – např. NI LabVIEW (jazyk G), Keysight VEE Pro, Matlab/Simulink.",
            "**Obecné programovací nástroje (s. 11–12)**: Např. C/C++, .NET nebo MS Excel (VB). Vyžadují větší znalosti a více času na vývoj, ale umožňují lépe optimalizované programy a u složitějších aplikací může být jejich struktura ve výsledku přehlednější."
          ]
        },
        {
          "heading": "3. Direct I/O vs. přístrojové ovladače a standard IVI",
          "bullets": [
            "**Direct I/O (s. 14, 20)**: Přímé zasílání textových SCPI příkazů přes I/O software (VISA). Nabízí přístup ke všem softwarovým funkcím přístroje, bývá rychlejší, nevyžaduje instalaci ovladače a dává jasnou kontrolu nad reakcí přístroje. Nevýhodou je nutnost vyhledávat příkazy v manuálu a ručně ošetřovat chyby; navíc některé přístroje (např. vybrané PXIe karty) SCPI nepodporují a vyžadují ovladač.",
            "**Přístrojové ovladače (s. 15–16, 20)**: Poskytují API pro konkrétní vývojové prostředí (uvnitř komunikují nejčastěji přes SCPI a I/O software). Starší generace byly proprietární (dnes zastaralé VEE Panel Drivers, v LabVIEW stále běžné LabVIEW Plug&Play), novější jsou použitelné napříč prostředími (VXIplug&play, IVI-C, IVI-COM, IVI.NET).",
            "**Standard IVI (s. 17)**: Interchangeable Virtual Instruments – specifikace vzniklá v roce 1998 v konsorciu IVI Foundation. Přináší 5 klíčových výhod: konzistence (jednotný model funkcí), zaměnitelnost přístrojů s minimální úpravou kódu, simulace nedostupného přístroje, ověřování rozsahu (Range Checking) a ukládání stavu (State Caching), které odstraňuje redundantní komunikaci a zrychluje měření.",
            "**Rozdělení IVI ovladačů (s. 18)**: Všechny IVI ovladače musí podporovat sadu základních funkcí „Inherent Capabilities“ (např. inicializace). Dělí se na IVI Class Driver (pouze pro IVI-C, mezivrstva mezi prostředím a ovladačem přístroje) a IVI Specific Driver (pro konkrétní model), který může být buď Class-Compliant (plní alespoň Base Class Capabilities, případně Class Extension Capabilities), nebo Custom (neplní žádnou třídu).",
            "**Třináct IVI tříd přístrojů (s. 19)**: `IviDmm`, `IviScope`, `IviFgen`, `IviDCPwr`, `IviACPwr`, `IviSwtch`, `IviPwrMeter`, `IviSpecAn`, `IviRFSigGen`, `IviUpconverter`, `IviDownconverter`, `IviDigitizer`, `IviCounter`."
          ],
          "table": {
            "caption": "Porovnání přístupů Direct I/O a přístrojového ovladače (s. 20)",
            "headers": [
              "Kritérium",
              "Direct I/O (SCPI)",
              "Přístrojový ovladač"
            ],
            "rows": [
              [
                "Pokrytí funkcí přístroje",
                "Typicky všechny SW funkce přístroje",
                "Často jen základní funkce (nepokrývá vše)"
              ],
              [
                "Rychlost a režie",
                "Většinou rychlejší, bez mezivrstvy",
                "Pomalejší (komunikace navíc; výjimkou State Caching)"
              ],
              [
                "Instalace a náročnost",
                "Bez instalace ovladače, nutné hledat příkazy",
                "Nutná instalace ovladače, stromová struktura API"
              ],
              [
                "Ošetření chyb a kontrola",
                "Ruční ošetření chyb, vysoká kontrola reakcí",
                "Automatizované ošetření, riziko chyb v ovladači"
              ],
              [
                "Povinné použití",
                "Nelze použít u vybraných PXIe karet bez SCPI",
                "Jediná možnost pro karty bez podpory SCPI"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Kdy Direct I/O a kdy ovladač",
            "text": "Pro rychlý přístup ke všem funkcím stolního přístroje volte Direct I/O (SCPI); pro vybrané PXIe moduly bez SCPI nebo při potřebě simulace hardwaru v laboratoři sáhněte po IVI ovladači."
          }
        },
        {
          "heading": "4. I/O software: VISA a Keysight IO Libraries Suite",
          "bullets": [
            "**Role vrstvy VISA (s. 22)**: Virtual Instrument Software Architecture sjednocuje komunikaci mezi PC a přístroji bez ohledu na fyzické rozhraní (USB, GPIB, LAN, RS-232). Poskytuje standardizované API (Keysight, National Instruments) a zvyšuje přenositelnost aplikací.",
            "**VISA adresace podle rozhraní (s. 23)**: Každý přístroj má jednoznačný řetězec – GPIB (`GPIB0::6::INSTR`), sériový port RS-232 (`ASRL1::INSTR`), USBTMC (`USB0::0x0957::0x8E18::MY51140159::0::INSTR`), LAN přes VXI-11/HiSLIP (`TCPIP0::192.168.2.105::inst0::INSTR` či `hislip0::INSTR`) a LAN socket (`TCPIP0::192.168.2.105::5025::SOCKET`).",
            "**VISA přezdívky / aliases (s. 24)**: Uživatelsky volitelné názvy mapované na konkrétní VISA adresu. Kód v programu se odkazuje na pevnou přezdívku a při výměně přístroje stačí změnit mapování v I/O softwaru.",
            "**Koexistence NI-VISA a Keysight VISA (s. 25–26)**: Problém s koexistencí se týkal jen starších 32bitových knihoven. Dnes lze obě používat současně: doporučuje se nejprve nainstalovat NI-VISA (lze instalovat jen jako primární) a poté Keysight VISA (umí být primární i sekundární) v režimu „side-by-side“. V aplikaci se připojují staticky nebo dynamicky.",
            "**Nástroje Keysight IO Libraries Suite (s. 27–29)**: Balík obsahující knihovny SICL, VISA, VISA COM a VISA .NET spolu se třemi utilitami: Connection Expert (vyhledání a konfigurace, Remote IO Server), Interactive IO (ruční zasílání SCPI příkazů jako `*IDN?`, `*RST`, `*TST?`, `:SYST:ERR?`, nastavení Timeoutu v Options) a IO Monitor (logování komunikace pro ladění chyb)."
          ]
        },
        {
          "heading": "5. Komunikační rozhraní (sběrnice) a rychlost přenosu",
          "bullets": [
            "**RS-232 (s. 31–32, 45)**: Sériové rozhraní point-to-point (1 přístroj na port) s asynchronním přenosem synchronizovaným start bitem. Vysoká odolnost proti rušení díky bipolárnímu napětí až ±15 V (typicky ±12 V; log. 0 je +5 až +15 V na vysílači / +3 až +15 V na přijímači, log. 1 je −5 až −15 V / −3 až −15 V, pásmo −3 až +3 V je nedefinované). Délka kabelu závisí na rychlosti: při 19 200 Bd max. 15 m, při 2 400 Bd až 900 m. Výhody: šroubem aretované konektory DB9/DB25, jednoduchost (často servisní port); nevýhody: pomalé (typicky do 115,2 kbit/s), jen parita bez plné kontroly chyb, bez autodetekce, nutné ruční nastavení parametrů a často převodník USB-RS232.",
            "**GPIB / IEEE-488 (s. 33–34, 45)**: Paralelní sběrnice se stohovatelnými 24pinovými aretovanými konektory (max. 15 zařízení, celková délka kabelů max. 20 m / 2 m na přístroj). Využívá TTL úrovně se zápornou logikou: L (< 0,8 V) znamená log. 1 (TRUE) a H (> 2 V) znamená log. 0 (FALSE). Vysoká spolehlivost díky handshake protokolu, ale vysoká cena a masivní kabely. Připojuje se přes PCI/PCIe karty (např. 82350B) nebo převodníky USB–GPIB (82357B) a brány LAN–GPIB (E5810B).",
            "**USB / USBTMC (s. 35–37, 45)**: Prakticky u všech moderních přístrojů díky třídě USBTMC (USB Test and Measurement Class). Stromová topologie (až 127 zařízení přes hub), autodetekce, velmi levné, umožňuje i napájení (5 V, 0,5–3 A; s USB PD až 240 W). Přenosové rychlosti od USB 1.1 (12 Mbit/s) a USB 2.0 (480 Mbit/s) po USB 3.2 (až 20 Gbit/s) a USB 4 v2 (80 Gbit/s). Nevýhody: nearetované konektory a krátký dosah (max. 5 m u USB 2.0, 3 m u USB 3.x), řešitelný aktivním kabelem nebo LAN-USB bránou.",
            "**LAN / Ethernet a LXI (s. 38–41, 45)**: Síťové rozhraní s RJ-45 aretovanými konektory, dosahem až 100 m (CAT5e/CAT6), rychlostmi 100 Mbps–10 Gbps (běžně 1 Gbps) a spolehlivostí TCP/IP. Používá protokoly VXI-11, modernější HiSLIP (High Speed LAN Instrument Protocol) či nízkoúrovňový socket/telnet (i bez VISA). Standard LXI (LAN eXtensions for Instrumentation, 2005, Agilent/Keysight a VXI Technology) vyžaduje u přístrojů IVI ovladač a vestavěný webový server (např. Keysight 34470A). Nevýhodou je konfigurace IP adres a možné kolize s firemní sítí.",
            "**Rychlost přenosu dat a formát ASCII vs. binární (s. 42–44)**: U krátkých interakcí (změna funkce ~99–100 ms, změna frekvence 2–4 ms) limituje rychlost samotný přístroj a GPIB může být srovnatelné s USB/LAN. Rozdíly vyniknou až při přenosu velkých bloků dat: binární formát (`FORMat:DATA REAL`) přenáší 10 000 bodů z Keysight B2912A přibližně 5–10× rychleji než ASCII a suverénně nejrychlejší je protokol LAN HiSLIP (9,0 ms binárně oproti 480 ms přes GPIB či 4 535 ms přes GPIB v ASCII)."
          ],
          "table": {
            "caption": "Naměřená doba přenosu 10 000 bodů z přístroje Keysight B2912A (s. 44)",
            "headers": [
              "Rozhraní / protokol",
              "Binární data [ms]",
              "ASCII text [ms]"
            ],
            "rows": [
              [
                "GPIB",
                "480,0 ± 0,1",
                "4 535 ± 1"
              ],
              [
                "USB 2.0",
                "90,0 ± 0,4",
                "500 ± 7"
              ],
              [
                "LAN (VXI-11)",
                "144 ± 18",
                "783 ± 286"
              ],
              [
                "LAN (HiSLIP)",
                "9,0 ± 0,3",
                "54 ± 1"
              ],
              [
                "LAN (socket)",
                "94 ± 1",
                "485 ± 8"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Pozor na inverzní logiku u GPIB",
            "text": "Na rozdíl od běžné pozitivní TTL logiky má sběrnice GPIB negativní logické úrovně: nízké napětí L (< 0,8 V) představuje logickou 1 (TRUE) a vysoké napětí H (> 2 V) představuje logickou 0 (FALSE)."
          }
        },
        {
          "heading": "6. Jazyk SCPI: syntaxe, IEEE 488.2 příkazy a synchronizace",
          "bullets": [
            "**Hierarchická struktura SCPI (s. 46)**: Textové příkazy podobné angličtině uspořádané do stromu (např. `MEASure:VOLTage:DC?`, `MEASure:CURRent:AC?`, `MEASure:RESistance?`).",
            "**Pravidla syntaxe SCPI (s. 47–48)**: Hranaté závorky `[ ]` označují volitelnou část příkazu; dvojtečka `:` posouvá na nižší úroveň stromu; špičaté závorky `<>` označují parametry; složené závorky `{}` výběr nebo opakování 0× i vícekrát; svislítko `|` alternativu; středník `;` řetězení více příkazů; otazník `?` dotaz. Malá písmena lze vynechat (`FORMat[:DATA]` zkrátíme na `FORM`). Vícekanálové přístroje používají `(@<chanlist>)`, např. `(@1,2,4)` nebo rozsah `(@2:4)`.",
            "**Binární blok IEEE 488.2 (s. 43)**: Definován tvarem `#<počet_následujících_číslic><počet_bytů><data>`. Pět 32bitových čísel (20 bytů) se zapíše hlavičkou `#220<B1><B2>...<B20>` (číslice `2` značí, že délka `20` má dva znaky).",
            "**Společné příkazy IEEE 488.2 (s. 49)**: Začínají hvězdičkou: registry stavu (`*CLS`, `*ESE`, `*ESR?`, `*SRE`, `*STB?`), synchronizace (`*OPC`, `*OPC?`, `*WAI`) a základní správa (`*TST?` self-test, `*RST` reset do základního stavu, `*IDN?` unikátní identifikace přístroje).",
            "**Synchronizace měření – sequential vs. overlapped (s. 50–51)**: Řídicí PC posílá příkazy do vstupní fronty přístroje a zastavuje se pouze při čekání na odpověď dotazového příkazu (`?`). IEEE 488.2 rozlišuje příkazy `sequential` (další nezačne před dokončením) a `overlapped` (během čekání mohou běžet další). Příkaz `*WAI` přikazuje přístroji vyčkat na dokončení všech overlapped příkazů (nebrání PC v odesílání dalších příkazů), zatímco `*OPC?` funguje jako dotaz – pozastaví i PC a po dokončení všech overlapped příkazů vrátí `\"1\"`."
          ],
          "callout": {
            "type": "exam",
            "title": "Rozdíl mezi *WAI a *OPC?",
            "text": "*WAI pozastavuje vykonávání dalších příkazů pouze uvnitř přístroje (PC může dál plnit frontu a hrozí timeout dotazu); *OPC? je dotazový příkaz, který pozastaví i řídicí PC, dokud přístroj nevrátí \"1\" po dokončení všech overlapped operací."
          }
        },
        {
          "heading": "7. Grafická vývojová prostředí: Keysight VEE Pro a NI LabVIEW",
          "bullets": [
            "**Koncept Keysight VEE Pro (s. 53–55)**: Visual Engineering Environment (původně HP) je grafické prostředí pro měřicí a řídicí aplikace založené na blokovém diagramu objektů propojených cestami signálových toků. Výrazně zrychluje vývoj a ladění oproti jazyku C. Existuje ve třech edicích: VEE Pro (plné vývojové prostředí), VEE Pro Runtime (pouze spouštění hotových programů) a VEE Express (omezená verze dodávaná s DAQ jednotkami).",
            "**Anatomie objektu ve VEE Pro (s. 56)**: Každý objekt lze zobrazit rozvinutý nebo jako ikonu. Má datové vstupy (vlevo) a datové výstupy (vpravo), které přenášejí data a zároveň řídí běh programu; dále řídicí asynchronní vstupy (mění stav objektu bez vlivu na tok programu) a sekvenční vstupy (nahoře) a výstupy (dole), jež určují pouze pořadí aktivace objektů.",
            "**Pravidlo aktivace objektu ve VEE Pro (s. 56)**: Objekt se při normálním běhu aktivuje v okamžiku, kdy jsou na všech jeho připojených datových i sekvenčních vstupech k dispozici platná data.",
            "**Praktické příklady ve VEE Pro a LabVIEW (s. 54, 57–60)**: Využití pro zpracování signálů (generování sinu, přičtení šumu a vyhlazení filtrem klouzavého průměru) i pro přímou komunikaci s přístroji (např. čtení z digitálního multimetru přes USB v Keysight VEE Pro nebo realizace obdobných měřicích úloh v NI LabVIEW)."
          ]
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Tři architektury měřicího systému: A (přístroj + PC), B (rám PXI/VXI/AXIe + externí PC), C (rám + PC přímo v rámu).",
        "AXIe (2009, PCIe) má 5,6× větší prostor pro kartu a až 200 W na slot oproti typickým 38 W na slot u PXIe.",
        "Historie komunikace: HPIB (1965) → IEEE-488.1 (1975, 1 MB/s) → IEEE-488.2 (1987, *IDN?) → SCPI (1990) → HS488 (1993, 8 MB/s).",
        "Direct I/O posílá přímo SCPI (rychlejší, všechny funkce), ovladač dává API (IVI od 1998: konzistence, zaměnitelnost, simulace, Range Checking, State Caching; 13 tříd).",
        "VISA sjednocuje rozhraní (GPIB, ASRL, USB, TCPIP); při instalaci obou knihoven nejprve NI-VISA (vždy primární), pak Keysight VISA v režimu side-by-side.",
        "Pro velké bloky dat volte binární přenos (FORMat:DATA REAL) a protokol LAN HiSLIP (až řádově rychlejší než GPIB nebo ASCII).",
        "SCPI syntaxe: [ ] volitelné, <> parametry, {} výběr/opakování, | alternativa, ; řetězení, ? dotaz; *WAI blokuje přístroj, *OPC? pozastaví i PC a vrátí \"1\".",
        "VEE Pro objekt: datové vstupy/výstupy (vlevo/vpravo), sekvenční piny (nahoře/dole), asynchronní řídicí vstupy bez vlivu na tok běhu."
      ],
      "keyNumbers": [
        {
          "label": "Napájení slotu PXIe vs. AXIe",
          "value": "38 W vs. 200 W",
          "note": "AXIe navíc nabízí 5,6× více prostoru pro kartu (standard od 2009)"
        },
        {
          "label": "Rychlost GPIB (IEEE-488.1 / HS488)",
          "value": "1 MB/s / až 8 MB/s",
          "note": "Max. 15 zařízení, celkem max. 20 m (2 m na přístroj)"
        },
        {
          "label": "Počet IVI tříd přístrojů",
          "value": "13 tříd",
          "note": "Organizace IVI Foundation založena v roce 1998"
        },
        {
          "label": "RS-232 délka kabelu",
          "value": "15 m (19 200 Bd) až 900 m (2 400 Bd)",
          "note": "Napětí až ±15 V (typicky ±12 V); typicky do 115,2 kbit/s"
        },
        {
          "label": "USB max. počet zařízení a dosah",
          "value": "127 zařízení / 5 m (USB 2.0)",
          "note": "USB 3.x dosah 3 m; USB PD výkon až 240 W (USB 4 až 80 Gbit/s)"
        },
        {
          "label": "LAN (Ethernet) dosah a rychlost",
          "value": "max. 100 m (CAT5e/6) / 100 Mbps–10 Gbps",
          "note": "Běžně 1 Gbps; standard LXI od roku 2005"
        },
        {
          "label": "Přenos 10 000 bodů (B2912A): HiSLIP bin.",
          "value": "9,0 ± 0,3 ms",
          "note": "Oproti 480 ms (GPIB bin.) a 4 535 ms (GPIB ASCII)"
        },
        {
          "label": "GPIB TTL logické úrovně",
          "value": "L < 0,8 V (log. 1) / H > 2 V (log. 0)",
          "note": "Inverzní (záporná) logika"
        }
      ],
      "formulas": [
        {
          "name": "Struktura binárního bloku IEEE 488.2 (binblock)",
          "formula": "#<D><N><data>",
          "units": "byty (ASCII hlavička + binární data)",
          "note": "Příklad pro pět 32bitových čísel (20 bytů): #220<B1><B2>...<B20>",
          "symbols": [
            {
              "sym": "#",
              "meaning": "Úvodní znak definující začátek binárního bloku",
              "unit": "-"
            },
            {
              "sym": "<D>",
              "meaning": "Počet následujících číslic udávajících velikost bloku",
              "unit": "znaky"
            },
            {
              "sym": "<N>",
              "meaning": "Celkový počet přenášených datových bytů",
              "unit": "B"
            },
            {
              "sym": "<data>",
              "meaning": "Samotná binární data (např. při FORMat:DATA REAL)",
              "unit": "B"
            }
          ]
        },
        {
          "name": "VISA adresa pro rozhraní LAN (VXI-11 / LXI / HiSLIP)",
          "formula": "TCPIP[board]::IP[::LAN device name][::INSTR]",
          "units": "řetězec VISA",
          "note": "Příklad: TCPIP0::192.168.2.105::inst0::INSTR nebo hislip0::INSTR; pro socket: ...::port::SOCKET",
          "symbols": [
            {
              "sym": "board",
              "meaning": "Index síťového rozhraní v systému (volitelný, např. 0)",
              "unit": "-"
            },
            {
              "sym": "IP",
              "meaning": "IP adresa nebo hostitelské jméno přístroje",
              "unit": "-"
            },
            {
              "sym": "LAN device name",
              "meaning": "Název zařízení na síti (typicky inst0 nebo hislip0)",
              "unit": "-"
            }
          ]
        },
        {
          "name": "VISA adresa pro rozhraní USBTMC",
          "formula": "USB[board]::manufacturer ID::model code::serial number[::USB interface]::INSTR",
          "units": "řetězec VISA",
          "note": "Příklad: USB0::0x0957::0x8E18::MY51140159::0::INSTR",
          "symbols": [
            {
              "sym": "manufacturer ID",
              "meaning": "Hexadecimální identifikátor výrobce (např. 0x0957 Keysight)",
              "unit": "-"
            },
            {
              "sym": "model code",
              "meaning": "Hexadecimální kód konkrétního modelu přístroje",
              "unit": "-"
            },
            {
              "sym": "serial number",
              "meaning": "Sériové číslo konkrétního přístroje",
              "unit": "-"
            }
          ]
        },
        {
          "name": "Napěťové prahy RS-232 (vysílač / přijímač)",
          "formula": "Log. 0: +5 až +15 V (+3 až +15 V) | Log. 1: −5 až −15 V (−3 až −15 V)",
          "units": "V",
          "note": "Pásmo −3 V až +3 V na přijímači je nedefinované",
          "symbols": [
            {
              "sym": "Log. 0",
              "meaning": "Kladná napěťová úroveň (vysílač min. +5 V, přijímač min. +3 V)",
              "unit": "V"
            },
            {
              "sym": "Log. 1",
              "meaning": "Záporná napěťová úroveň (vysílač max. −5 V, přijímač max. −3 V)",
              "unit": "V"
            }
          ]
        }
      ],
      "mnemonics": [
        "Historie sběrnice: H-I-S-H = HPIB (1965) → IEEE-488.1 (1975) → IEEE-488.2 (1987) → SCPI (1990) → HS488 (1993).",
        "Instalace VISA: „NI je Nepřemožitelná (vždy Primární), Keysight je Kamarádská (umí Side-by-Side)“ → instalovat nejprve NI-VISA, pak Keysight VISA.",
        "VEE Pro piny objektu: „Dole a Nahoře běží Sekvence, Vlevo a Vpravo proudí Data“ (horní/dolní = sekvenční, levý/pravý = datový).",
        "RS-232 a GPIB logika jsou obráceně než obvykle: u RS-232 je log. 1 záporné napětí (−5 až −15 V) a u GPIB je log. 1 nízké TTL napětí (< 0,8 V)."
      ],
      "quickCompare": {
        "caption": "Souhrnné porovnání komunikačních sběrnic (s. 45)",
        "headers": [
          "Vlastnost",
          "RS-232",
          "USB",
          "LAN (Ethernet)",
          "GPIB (IEEE-488)"
        ],
        "rows": [
          [
            "Typ sběrnice",
            "Sériová",
            "Sériová",
            "Síťová (paketová)",
            "Paralelní"
          ],
          [
            "Rychlost přenosu",
            "Typicky až 115,2 kbit/s",
            "USB 2.0: 480 Mbps; USB 3.x: až 20 Gbps",
            "100 Mbps – 10 Gbps (běžně 1 Gbps)",
            "1 MB/s (HS488 až 8 MB/s)"
          ],
          [
            "Spolehlivost",
            "Střední (jen parita)",
            "Vysoká (kontrola chyb)",
            "Vysoká (TCP/IP)",
            "Vysoká (handshake)"
          ],
          [
            "Max. délka kabelu",
            "Max. 15 m (při 19 200 Bd)",
            "USB 2.0: 5 m; USB 3.x: 3 m",
            "Až 100 m (CAT5e/CAT6)",
            "Max. 20 m celkem (2 m/přístroj)"
          ],
          [
            "Konektory",
            "DB9, DB25 (šroubovací)",
            "USB-A, USB-B, USB-C",
            "RJ-45 (aretovaný)",
            "24pin GPIB (stohovatelný)"
          ],
          [
            "Topologie",
            "Point-to-point (1:1)",
            "Stromová (až 127 zař.)",
            "Peer-to-peer, klient–server",
            "Sběrnice, řetězení (max. 15 zař.)"
          ],
          [
            "Napájení po sběrnici",
            "Ne",
            "Ano (5 V / 0,5–3 A; PD až 240 W)",
            "Ne (pouze data)",
            "Ne"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-01-oq-1",
        "difficulty": "zaklad",
        "question": "Jaké jsou tři základní hardwarové přístupy k sestavení moderního automatizovaného měřicího systému?",
        "hint": "Rozlište umístění řídicího PC a použití modulárního rámu.",
        "answer": "Moderní měřicí systém lze realizovat třemi základními přístupy: A) samostatný stolní měřicí hardware připojený k externímu PC přes rozhraní RS-232, USB, LAN, LXI nebo PCIe; B) modulární rám (VXI, PXI, AXIe) osazený měřicími moduly a připojený k externímu PC; C) modulární rám s měřicími moduly, v němž je řídicí počítač integrován přímo jako zásuvný modul v rámu.",
        "keyTerms": [
          "Měřicí hardware + PC",
          "Modulární rám",
          "PXI",
          "AXIe",
          "VXI"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-2",
        "difficulty": "zaklad",
        "question": "Z jakých tří hlavních částí se skládá modulární systém PXI(e) a v čem jej překonává standard AXIe?",
        "hint": "Porovnejte sběrnici, prostor pro moduly a výkon napájení/chlazení.",
        "answer": "Systém PXI(e) tvoří rám (zajišťuje sběrnici PCI či PCI Express, napájení a chlazení), kontroler (zásuvné PC nebo adaptér pro externí PC) a zásuvné přístrojové moduly. Mladší otevřený standard AXIe (od r. 2009) rovněž používá sběrnici PCI Express, ale poskytuje 5,6× více místa pro jednotlivé zásuvné karty a podstatně vyšší napájecí a chladicí kapacitu (až 200 W na slot oproti typickým 38 W u PXIe), takže se hodí pro výkonné digitizéry, generátory AWG a logické analyzátory.",
        "keyTerms": [
          "PXIe rám",
          "PXIe kontroler",
          "AXIe",
          "PCI Express",
          "200 W na slot"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-3",
        "difficulty": "zkouska",
        "question": "Popište historický vývoj standardizace sběrnice GPIB a přístrojových příkazů od 60. do 90. let.",
        "hint": "Uveďte milníky z let 1965, 1975, 1987, 1990 a 1993 a vývoj jazyka od R2D2 přes TMSL po SCPI.",
        "answer": "Sběrnici vyvinula firma Hewlett-Packard v roce 1965 pod názvem HPIB; v roce 1975 byla standardizována jako IEEE-488.1 (přenos až 1 MB/s), v roce 1987 rozšířena o IEEE-488.2 (formáty dat, protokol a společné příkazy *IDN?, *RST) a v roce 1993 ji NI rozšířila na HS488 (až 8 MB/s). Souběžně se vyvíjel příkazový jazyk od nestandardizovaného R2D2 kódu (70. léta) přes strukturovaný jazyk TMSL od HP (80. léta) až po jeho uvolnění a převzetí jako otevřeného hierarchického jazyka SCPI v roce 1990.",
        "keyTerms": [
          "HPIB",
          "IEEE-488.1",
          "IEEE-488.2",
          "HS488",
          "TMSL a SCPI"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-4",
        "difficulty": "zkouska",
        "question": "Porovnejte přístup Direct I/O a použití přístrojového ovladače z hlediska rychlosti, pokrytí funkcí a vývoje aplikace.",
        "hint": "Zmiňte i případ, kdy je použití ovladače jedinou možností.",
        "answer": "Direct I/O komunikuje přímo textovými příkazy SCPI, což umožňuje ovládat všechny softwarové funkce přístroje, bývá rychlejší, nevyžaduje instalaci ovladače a poskytuje jasnou kontrolu nad reakcí přístroje, avšak vyžaduje hledání příkazů a ruční ošetření chyb. Přístrojový ovladač nabízí přehledné stromové API a automatické ošetření chyb, ale často nepokrývá všechny funkce přístroje, přidává komunikační režii a vyžaduje instalaci. Pro některé moduly, například vybrané PXIe karty bez podpory SCPI, je však ovladač jedinou možností.",
        "keyTerms": [
          "Direct I/O",
          "SCPI",
          "Přístrojový ovladač",
          "API",
          "PXIe karty"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-5",
        "difficulty": "zkouska",
        "question": "Jakých pět hlavních výhod nabízejí ovladače standardu IVI a jak se dělí podle obecnosti?",
        "hint": "Uveďte anglické termíny jako Range Checking a State Caching a rozdíl mezi Class a Specific Driverem.",
        "answer": "Standard IVI (od r. 1998) přináší pět hlavních výhod: konzistenci (jednotný přístup k funkcím), zaměnitelnost modelů s minimální úpravou kódu, simulaci fyzicky nedostupného přístroje, ověřování rozsahu (Range Checking) proti poslání neplatného požadavku a ukládání stavu (State Caching), které odstraňuje redundantní příkazy a zrychluje měření. Všechny IVI ovladače podporují Inherent Capabilities a dělí se na IVI Class Driver (pouze pro IVI-C) a IVI Specific Driver, který je buď Class-Compliant (plní specifikaci některé ze 13 tříd), nebo Custom Specific Driver.",
        "keyTerms": [
          "IVI Foundation",
          "Range Checking",
          "State Caching",
          "IVI Class Driver",
          "IVI Specific Driver"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-6",
        "difficulty": "chytak",
        "question": "Jaký je doporučený postup při instalaci knihoven NI-VISA a Keysight VISA na jeden počítač a proč?",
        "hint": "Zaměřte se na pořadí instalace a schopnost knihoven běžet jako primární či sekundární.",
        "answer": "Pokud jsou na jednom počítači potřeba obě knihovny, doporučuje se nainstalovat nejprve NI-VISA od National Instruments a teprve poté VISA od Keysight Technologies v režimu „side-by-side“. Důvodem je, že NI-VISA lze nainstalovat výhradně jako primární VISA knihovnu, zatímco Keysight VISA podporuje instalaci v roli primární i sekundární knihovny. V programech pak lze potřebnou knihovnu připojit buď staticky, nebo dynamicky.",
        "keyTerms": [
          "NI-VISA",
          "Keysight VISA",
          "side-by-side",
          "Primární knihovna",
          "Dynamické připojení"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-7",
        "difficulty": "zkouska",
        "question": "Vysvětlete rozdíl mezi příkazy *WAI a *OPC? při synchronizaci měření v jazyce SCPI.",
        "hint": "Opřete se o kategorie sequential/overlapped a o to, zda se pozastaví i řídicí PC.",
        "answer": "Řídicí PC ukládá příkazy do vstupní fronty přístroje bez ohledu na dobu jejich vykonání a čeká pouze na odpověď dotazových příkazů. Příkaz *WAI (Wait to Continue) přikazuje přístroji vyčkat s dalším příkazem na dokončení všech rozpracovaných „overlapped“ operací, avšak nebrání PC v dalším odesílání příkazů (pro sekvenční příkazy nemá smysl). Naproti tomu *OPC? (Operation Complete Query) funguje jako dotaz, takže pozastaví i samotný řídicí počítač až do dokončení všech rozpracovaných overlapped příkazů, kdy přístroj vrátí odpověď \"1\".",
        "keyTerms": [
          "sequential",
          "overlapped",
          "*WAI",
          "*OPC?",
          "Vstupní fronta"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 51,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-8",
        "difficulty": "chytak",
        "question": "Proč u krátké interakce „příkaz – krátká odpověď“ často nepoznáme vyšší přenosovou rychlost USB 2.0 nebo LAN oproti GPIB, a jak situaci ovlivní formát dat při přenosu velkého bloku?",
        "hint": "Zvažte úzké hrdlo uvnitř přístroje a porovnejte ASCII text s binárním formátem (např. u Keysight B2912A).",
        "answer": "U krátkých příkazů (např. změna funkce trvá cca 99–100 ms a změna frekvence 2–4 ms na všech rozhraních) je rychlost limitována dobou zpracování uvnitř samotného přístroje, takže se rychlejší sběrnice neprojeví. Vyšší propustnost USB 2.0 a zejména LAN HiSLIP vynikne až při přenosu velkých bloků dat, kde navíc zásadně rozhoduje formát: binární přenos (FORMat:DATA REAL) je mnohonásobně rychlejší než ASCII text (např. u 10 000 bodů z B2912A trvá USB 2.0 binárně 90 ms vs. 500 ms ASCII, a LAN HiSLIP dokonce jen 9,0 ms vs. 54 ms ASCII).",
        "keyTerms": [
          "Limitace přístrojem",
          "FORMat:DATA REAL",
          "ASCII vs. binární blok",
          "LAN HiSLIP",
          "IEEE 488.2 binblock"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-9",
        "difficulty": "zaklad",
        "question": "Jaké požadavky musí splňovat přístroj podporující standard LXI a jaké protokoly lze pro komunikaci po LAN použít?",
        "hint": "Zmiňte rok vzniku LXI, ovladače, webové rozhraní a protokoly VXI-11, HiSLIP a socket.",
        "answer": "Standard LXI (LAN eXtensions for Instrumentation, uveden v r. 2005 firmami Agilent/Keysight a VXI Technology) definuje požadavky na síťové přístroje: každý LXI přístroj musí mít k dispozici IVI ovladač a umožňovat přístup přes vestavěné webové rozhraní (webový server). Pro samotnou komunikaci po LAN lze využít protokoly VXI-11, modernější a výrazně rychlejší HiSLIP, případně nízkoúrovňovou komunikaci přes síťový socket nebo telnet (i bez vrstvy VISA).",
        "keyTerms": [
          "LXI",
          "Webový server",
          "IVI ovladač",
          "VXI-11",
          "HiSLIP"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-oq-10",
        "difficulty": "zkouska",
        "question": "Popište typy vstupů a výstupů objektu v grafickém prostředí Keysight VEE Pro a podmínku jeho aktivace.",
        "hint": "Rozlište umístění datových a sekvenčních pinů a roli asynchronních řídicích vstupů.",
        "answer": "Objekt v Keysight VEE Pro (zobrazený rozvinutý nebo jako ikona) může mít datové vstupy vlevo a datové výstupy vpravo, které předávají data a zároveň řídí běh programu. Dále má řídicí asynchronní vstupy, jež mění stav objektu bez vlivu na tok programu, a sekvenční vstupy nahoře a výstupy dole, které slouží čistě k určení posloupnosti aktivace. Při normálním běhu se objekt aktivuje v okamžiku, kdy jsou na všech jeho připojených datových i sekvenčních vstupech platná data.",
        "keyTerms": [
          "Keysight VEE Pro",
          "Datové vstupy/výstupy",
          "Sekvenční vstupy/výstupy",
          "Asynchronní řídicí vstupy",
          "Aktivace objektu"
        ],
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 56,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-01-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou komunikační sběrnici využívá moderní modulární standard AXIe (od roku 2009)?",
        "options": [
          "PCI Express",
          "GPIB (IEEE-488)",
          "RS-232",
          "VXI-11"
        ],
        "correct": 0,
        "explanation": "Stejně jako PXIe využívá modulární standard AXIe sběrnici PCI Express, ale nabízí větší prostor a výkon napájení.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-2",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou maximální napájecí a chladicí kapacitu na jeden slot nabízí standard AXIe oproti PXIe?",
        "options": [
          "Až 100 W oproti 25 W u PXIe",
          "Až 200 W oproti typickým 38 W u PXIe",
          "Až 240 W oproti 15 W u PXIe",
          "Až 500 W oproti 100 W u PXIe"
        ],
        "correct": 1,
        "explanation": "AXIe poskytuje až 200 W na slot (proti typickým 38 W na slot u PXIe) a 5,6× více místa pro zásuvnou kartu.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "V jakém roce bylo rozhraní HPIB standardizováno jako IEEE-488 (IEEE-488.1)?",
        "options": [
          "1965",
          "1987",
          "1975",
          "1990"
        ],
        "correct": 2,
        "explanation": "HP vyvinula HPIB v roce 1965, standard IEEE-488.1 vznikl v roce 1975 (1 MB/s), IEEE-488.2 v roce 1987 a SCPI v roce 1990.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se nazýval strukturovaný komunikační jazyk vyvinutý společností HP v 80. letech, z něhož v roce 1990 vznikl standard SCPI?",
        "options": [
          "R2D2",
          "USBTMC",
          "HiSLIP",
          "TMSL"
        ],
        "correct": 3,
        "explanation": "TMSL (Test and Measurement Systems Language) navrhla firma HP koncem 80. let a v roce 1990 jej uvolnila konsorciu SCPI.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik tříd přístrojů je definováno v rámci specifikace IVI ovladačů?",
        "options": [
          "13",
          "8",
          "10",
          "16"
        ],
        "correct": 0,
        "explanation": "V rámci IVI je definováno 13 tříd přístrojů (od IviDmm a IviScope až po IviDigitizer a IviCounter).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která vlastnost IVI ovladačů odstraňuje redundantní komunikaci ukládáním aktuálního nastavení přístroje a urychluje tím měření?",
        "options": [
          "Range Checking",
          "State Caching",
          "Inherent Capabilities",
          "Class Extension"
        ],
        "correct": 1,
        "explanation": "State Caching (ukládání stavu) uchovává stav přístroje v ovladači, takže neposílá nadbytečné příkazy a urychluje měření.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-7",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Která varianta IVI ovladače existuje pouze pro rozhraní IVI-C jako mezivrstva mezi vývojovým prostředím a ovladačem konkrétního přístroje?",
        "options": [
          "IVI Custom Specific Driver",
          "IVI Class-Compliant Specific Driver",
          "IVI Class Driver",
          "VEE Panel Driver"
        ],
        "correct": 2,
        "explanation": "IVI Class Driver je dostupný pouze pro IVI-C a tvoří vrstvu mezi vývojovým prostředím a ovladačem pro konkrétní přístroj.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-8",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký tvar má VISA adresa pro přístroj připojený přes sériové rozhraní RS-232?",
        "options": [
          "GPIB0::1::INSTR",
          "USB0::1::INSTR",
          "TCPIP0::1::INSTR",
          "ASRL1::INSTR"
        ],
        "correct": 3,
        "explanation": "Pro RS-232 používá VISA formát ASRLboard[::INSTR], například ASRL1::INSTR.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který nástroj v balíku Keysight IO Libraries Suite slouží k logování komunikace s přístroji pro vyhledávání chyb?",
        "options": [
          "IO Monitor",
          "Connection Expert",
          "Interactive IO",
          "Remote IO Server"
        ],
        "correct": 0,
        "explanation": "IO Monitor loguje komunikaci s přístroji; Connection Expert vyhledává/konfiguruje přístroje a Interactive IO posílá jednotlivé SCPI příkazy.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaké je napěťové pásmo pro logickou 1 na straně vysílače u rozhraní RS-232?",
        "options": [
          "+5 V až +15 V",
          "−5 V až −15 V",
          "−3 V až +3 V",
          "0 V až +0,8 V"
        ],
        "correct": 1,
        "explanation": "U RS-232 odpovídá logická 1 zápornému napětí: −5 V až −15 V na vysílači (−3 V až −15 V na přijímači); +5 až +15 V je logická 0.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-11",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jaká maximální délka kabelu je podle tabulky přípustná pro RS-232 při přenosové rychlosti 19 200 Bd (a při 2 400 Bd)?",
        "options": [
          "5 m (při 2 400 Bd až 100 m)",
          "20 m (při 2 400 Bd až 300 m)",
          "15 m (při 2 400 Bd až 900 m)",
          "100 m (při 2 400 Bd až 1 500 m)"
        ],
        "correct": 2,
        "explanation": "Pro 19 200 Bd je maximální délka 15 m (50 ft), pro 9 600 Bd je 150 m, pro 4 800 Bd 300 m a pro 2 400 Bd až 900 m (3 000 ft).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Kolik zařízení lze maximálně připojit na jednu sběrnici GPIB a jaká je celková maximální délka kabelů?",
        "options": [
          "Max. 127 zařízení, celkem 5 m",
          "Max. 8 zařízení, celkem 15 m",
          "Max. 32 zařízení, celkem 100 m",
          "Max. 15 zařízení, celkem 20 m (2 m na přístroj)"
        ],
        "correct": 3,
        "explanation": "Sběrnice GPIB dovoluje řetězit maximálně 15 zařízení při celkové délce kabelu nejvýše 20 m (2 m na jeden přístroj).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 45,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-13",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký standard definuje komunikaci měřicích přístrojů přes rozhraní USB?",
        "options": [
          "USBTMC",
          "LXI",
          "HiSLIP",
          "VXI-11"
        ],
        "correct": 0,
        "explanation": "Většina moderních měřicích přístrojů podporuje standard USBTMC (USB Test and Measurement Class).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který komunikační protokol po rozhraní LAN dosáhl v testu přenosu 10 000 bodů (Keysight B2912A) nejrychlejšího času 9,0 ms?",
        "options": [
          "LAN (VXI-11)",
          "LAN (HiSLIP)",
          "LAN (socket)",
          "USB 2.0"
        ],
        "correct": 1,
        "explanation": "LAN (HiSLIP) přenesl 10 000 bodů v binární podobě za 9,0 ± 0,3 ms (proti 90 ms u USB 2.0, 94 ms u LAN socket a 144 ms u VXI-11).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 44,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-15",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Co přesně vyjadřuje hlavička binárního bloku `#220` podle standardu IEEE 488.2?",
        "options": [
          "220 datových bytů",
          "20 prvků po 2 bytech (celkem 40 bytů)",
          "Následuje 2ciferné číslo udávající délku bloku 20 bytů",
          "Verzi protokolu 2 a 20 bitů na vzorek"
        ],
        "correct": 2,
        "explanation": "Formát je #<počet_následujících_číslic><počet_bytů><data>: číslice 2 znamená, že délka bloku (20 bytů, např. pět 32bitových čísel) je zapsána dvěma číslicemi.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co označují složené závorky `{ }` v dokumentaci syntaxe příkazů SCPI?",
        "options": [
          "Volitelnou část příkazu, kterou lze vynechat",
          "Číselnou hodnotu parametru",
          "Oddělení dvou příkazů na jednom řádku",
          "Výběr z možností nebo část, kterou lze opakovat 0× i vícekrát"
        ],
        "correct": 3,
        "explanation": "Složené závorky { } označují výběr z možností (např. {<range>|MIN|MAX}) nebo opakovatelnou část (0× i vícekrát); volitelná část se zapisuje v [ ].",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-17",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který společný příkaz IEEE 488.2 slouží ke spuštění základního vnitřního testu přístroje (self-test query)?",
        "options": [
          "*TST?",
          "*RST",
          "*IDN?",
          "*CLS"
        ],
        "correct": 0,
        "explanation": "*TST? vrátí výsledek základního self-testu; *RST resetuje přístroj, *IDN? vrací identifikaci a *CLS maže stavové registry.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která edice prostředí Keysight VEE Pro je určena výhradně ke spouštění již navržených ovládacích programů?",
        "options": [
          "VEE Express",
          "VEE Pro Runtime",
          "VEE Panel Driver",
          "VEE Plug&Play"
        ],
        "correct": 1,
        "explanation": "VEE Pro Runtime slouží pouze ke spouštění navržených programů; VEE Pro je plné vývojové prostředí a VEE Express je omezená verze k DAQ jednotkám.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 53,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "K jednomu sériovému portu RS-232 počítače lze standardně připojit současně až 15 měřicích přístrojů zřetězením konektorů.",
        "correct": false,
        "explanation": "Nepravda. RS-232 má topologii point-to-point (k jednomu portu jen jeden přístroj). Řetězení až 15 přístrojů je vlastností sběrnice GPIB.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-20",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U rozhraní GPIB odpovídá logické úrovni 1 (TRUE) nízké napětí L (< 0,8 V) a logické úrovni 0 (FALSE) vysoké napětí H (> 2 V).",
        "correct": true,
        "explanation": "Pravda. Sběrnice GPIB využívá TTL úrovně se zápornou (inverzní) logikou: log. 1 ~ L (< 0,8 V) a log. 0 ~ H (> 2 V).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-21",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Příkaz *WAI pozastaví řídicí počítač v odesílání dalších příkazů až do dokončení všech rozpracovaných „overlapped“ operací v přístroji.",
        "correct": false,
        "explanation": "Nepravda. *WAI nebrání počítači v posílání dalších příkazů – pouze říká přístroji, aby počkal se zpracováním dalších příkazů. Počítač pozastaví až dotaz *OPC?.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 51,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Všech LXI přístrojů se týká požadavek na dostupnost IVI ovladače a možnost přístupu přes vestavěné webové rozhraní.",
        "correct": true,
        "explanation": "Pravda. Standard LXI z roku 2005 definuje, že ke všem LXI přístrojům je k dispozici IVI ovladač a všechny umožňují přístup přes webový server.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Při současné instalaci NI-VISA a Keysight VISA je nutné nainstalovat nejprve Keysight VISA a poté NI-VISA v režimu „side-by-side“.",
        "correct": false,
        "explanation": "Nepravda. Je to přesně naopak: NI-VISA lze instalovat jen jako primární, proto se instaluje jako první, a poté se instaluje Keysight VISA v režimu „side-by-side“.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "V grafickém prostředí Keysight VEE Pro mají řídicí asynchronní vstupy přímý vliv na řízení pořadí běhu programu.",
        "correct": false,
        "explanation": "Nepravda. Řídicí asynchronní vstupy mění stav objektu, ale na řízení běhu programu nemají vliv; k řízení toku slouží datové a sekvenční vstupy/výstupy.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 56,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Rozšíření sběrnice GPIB představené v roce 1993 firmou National Instruments s přenosovou rychlostí až 8 MB/s se označuje zkratkou ___.",
        "acceptedAnswers": [
          "HS488",
          "HS-488"
        ],
        "displayAnswer": "HS488",
        "explanation": "Rozšíření HS488 (High Speed) z roku 1993 zvýšilo maximální přenosovou rychlost GPIB z 1 MB/s až na 8 MB/s.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Softwarová vrstva sjednocující komunikaci mezi počítačem a měřicími přístroji bez ohledu na použité fyzické rozhraní se nazývá ___.",
        "acceptedAnswers": [
          "VISA",
          "Virtual Instrument Software Architecture"
        ],
        "displayAnswer": "VISA",
        "explanation": "VISA (Virtual Instrument Software Architecture) poskytuje jednotné API pro komunikaci přes USB, GPIB, LAN i RS-232.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Uživatelsky volitelné označení přístroje ve vrstvě VISA, které lze v programu použít místo pevné adresy, se nazývá VISA přezdívka neboli ___.",
        "acceptedAnswers": [
          "alias",
          "VISA alias",
          "aliases"
        ],
        "displayAnswer": "alias",
        "explanation": "VISA aliases (přezdívky) umožňují v programu odkazovat na logické jméno a snadno mu v I/O softwaru přiřadit jiný fyzický přístroj.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pro přepnutí formátu přenášených dat na binární podobu místo textu se u většiny přístrojů používá SCPI příkaz FORMat:DATA ___.",
        "acceptedAnswers": [
          "REAL",
          "real"
        ],
        "displayAnswer": "REAL",
        "explanation": "Příkaz má syntaxi FORMat[:DATA] ASCII|REAL; volba REAL přepíná přenos dat do binárního formátu.",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-29",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Příkazy podle IEEE 488.2, během jejichž zpracování mohou být paralelně zpracovávány další příkazy, se označují anglickým termínem ___.",
        "acceptedAnswers": [
          "overlapped"
        ],
        "displayAnswer": "overlapped",
        "explanation": "IEEE 488.2 definuje příkazy „sequential“ (musí být dokončeny před dalším) a „overlapped“ (další příkazy lze zpracovávat již během čekání).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 50,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-01-q-30",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Společný příkaz IEEE 488.2, který vrací unikátní identifikační řetězec daného měřicího přístroje, má tvar ___.",
        "acceptedAnswers": [
          "*IDN?"
        ],
        "displayAnswer": "*IDN?",
        "explanation": "Dotazový příkaz *IDN? vrací identifikační řetězec přístroje (výrobce, model, sériové číslo, verzi firmwaru).",
        "ref": {
          "file": "01. Automatizovaná měřicí pracoviště.pdf",
          "page": 49,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-02",
    "num": 2,
    "code": "MT 2",
    "title": "Měření, terminologie, jednotky SI",
    "shortTitle": "Metrologie a jednotky SI",
    "sourceFiles": [
      "02. Měření, terminologie, jednotky SI.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "si_metrology",
    "estimatedMinutes": 35,
    "tags": [
      "metrologie",
      "jednotky SI",
      "měřicí řetězec",
      "decibel",
      "nejistota měření",
      "kalibrace",
      "charakteristiky přístrojů"
    ],
    "summary": {
      "overview": "Přednáška uvádí úlohu měření v technické praxi a automatickém řízení, popisuje strukturu měřicího řetězce a vysvětluje základy metrologie včetně řetězce návaznosti a mezinárodních i českých institucí. Podrobně rozebírá soustavu SI po redefinici v roce 2019, desetinné předpony, jednotky mimo SI a logaritmické vyjádření v decibelech. Závěr je věnován metrologické terminologii podle VIM 3 (chyba, korekce, nejistota, kalibrace vs. seřízení vs. ověření) a statickým i dynamickým charakteristikám měřicích přístrojů.",
      "sections": [
        {
          "heading": "Význam měření, automatické řízení a měřicí řetězec",
          "bullets": [
            "**Základ poznání a objektivnosti**: Měření je základem poznání, rozhodování a kontroly napříč obory (zdraví, domácnost, doprava, průmysl, energetika, věda); objektivnost získaných poznatků lze posoudit pouze měřením.",
            "**Úloha v uzavřeném regulačním obvodu**: Bez měření nelze vytvořit uzavřenou regulační smyčku — měřicí řetězec dodává regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, což umožňuje vyhodnotit regulační odchylku vůči žádané hodnotě w(t) a přizpůsobit zásah akčního členu.",
            "**Měřicí řetězec (5 stupňů)**: Soustava funkčně navazujících prvků transformujících měřenou veličinu x(t) na výsledek ŷ ± U: 1. snímač (přímý kontakt s jevem, např. Pt100, fotodioda), 2. měřicí převodník (definovaná převodní charakteristika y = f(x)), 3. úprava signálu (zesílení, filtrace), 4. zpracování (A/D převod, výpočet), 5. indikace (údaj/záznam).",
            "**Elektrický výstup převodníků**: Používá se pro snadný přenos, zesílení, filtraci, galvanické oddělení, standardizaci signálů (např. 4–20 mA) a digitalizaci; je však nutné hlídat rušení, zemní smyčky, buzení, nelinearitu, drift, saturaci a kalibraci.",
            "**Příklad teplotního řetězce (pec 850 °C)**: Teplota pece 850 °C → termočlánek 41,3 mV → zesilovač + filtr 2,50 V → A/D převodník 3103 digitů → mikrokontroler s korekcí studeného konce (CJC) → displej/PC 850,2 °C.",
            "**Ekonomický význam**: Náklady na měření a související činnosti (normalizace, akreditace, posuzování shody) činí ve vyspělých státech asi 6 % HDP, v průmyslové výrobě 10–15 % výrobních nákladů a v nanotechnologiích až 70 % nákladů."
          ],
          "callout": {
            "type": "exam",
            "title": "Snímač vs. měřicí převodník vs. detektor",
            "text": "Snímač (senzor) je přímo ovlivněn nositelem měřené veličiny a poskytuje spojitý nebo číslicový signál o její velikosti (Pt100, tenzometr). Detektor pouze indikuje přítomnost jevu po překročení prahové hodnoty výstupem ano/ne či alarmem (lakmusový papírek, halogenový detektor úniku)."
          }
        },
        {
          "heading": "Metrologie, návaznost a institucionální struktura",
          "bullets": [
            "**Poslání metrologie**: Věda zahrnující všechny teoretické i praktické aspekty měření — jejím úkolem je definovat jednotky, realizovat je pomocí etalonů a zajistit metrologickou návaznost.",
            "**Tři pilíře metrologie**: Vědecká (vývoj a udržování etalonů; její špičkovou částí s nejvyšší přesností je fundamentální metrologie), průmyslová (spolehlivá měřidla ve výrobě, zkušebnictví a výzkumu) a legální (ochrana veřejného zájmu při úředních a obchodních transakcích).",
            "**Řetězec metrologické návaznosti**: Dokumentovaný řetězec kalibrací od definice jednotek SI → primární/státní etalony (národní metrologické instituty) → referenční etalony (kalibrační laboratoře) → pracovní etalony (průmysl, výzkum) → měřidla koncových uživatelů.",
            "**Šíření nejistoty v řetězci**: Směrem k nižším metrologickým úrovním nejistota vždy roste, protože každé porovnání přispívá ke kombinované nejistotě; cílem návaznosti je srovnatelnost výsledků v čase i mezi laboratořemi.",
            "**Systém v ČR**: Metrologie spadá pod Ministerstvo průmyslu a obchodu ČR (MPO) ve spolupráci s ÚNMZ, ČMI a ČIA."
          ],
          "table": {
            "caption": "Metrologický a normalizační systém na úrovni světa, Evropy a ČR",
            "headers": [
              "Oblast",
              "Svět",
              "Evropa",
              "Česká republika"
            ],
            "rows": [
              [
                "Fundamentální metrologie",
                "BIPM",
                "EURAMET",
                "ČMI (fundamentální + průmyslová)"
              ],
              [
                "Legální metrologie",
                "OIML",
                "EK / WELMEC",
                "ÚNMZ, ČMI, ČOI + autorizované subjekty"
              ],
              [
                "Akreditace",
                "ILAC / IAF",
                "EA",
                "ČIA + akreditované subjekty"
              ],
              [
                "Technická normalizace",
                "ISO / IEC",
                "CEN / CENELEC",
                "ÚNMZ + národní normalizační soustava"
              ]
            ]
          }
        },
        {
          "heading": "Soustava SI, redefinice v roce 2019 a desetinné předpony",
          "bullets": [
            "**Zlomové datum 20. 5. 2019**: Všech 7 základních jednotek SI (m, kg, s, A, K, mol, cd) je nově definováno fixováním přesných číselných hodnot sedmi základních fyzikálních a technických konstant bez vazby na hmotné prototypy.",
            "**Historie metru a kilogramu**: Metr přešel od zemského kvadrantu (1799 Metre des Archives) přes Pt-Ir prototyp (1889) a záření kryptonu (1960) k rychlosti světla (1983); kilogram byl do roku 2019 poslední jednotkou definovanou hmotným prototypem v Sèvres.",
            "**Současná praktická realizace**: Délka (m) se v praxi realizuje laserovou interferometrií (počet interferenčních proužků určuje posunutí v násobcích vlnové délky λ); hmotnost (kg) se realizuje Kibbleovými váhami, které porovnávají elektromagnetickou sílu s tíhou závaží (rovnost elektrického a mechanického výkonu).",
            "**Struktura SI**: Ze sedmi základních jednotek vznikají algebraickými kombinacemi odvozené jednotky (např. N = kg·m·s⁻², Pa, V); násobky a díly se tvoří desetinnými předponami.",
            "**Desetinné předpony a novinky z roku 2022**: Rozsah předpon pokrývá 10³⁰ až 10⁻³⁰; od roku 2022 přibyly quetta (Q, 10³⁰), ronna (R, 10²⁷), ronto (r, 10⁻²⁷) a quecto (q, 10⁻³⁰). Předpony se nesmí zdvojovat (píšeme 1 nm, nikoli mµm)."
          ],
          "table": {
            "caption": "Sedm základních jednotek SI a jejich definující konstanty (od 20. 5. 2019)",
            "headers": [
              "Veličina",
              "Jednotka",
              "Definující konstanta",
              "Fixovaná hodnota"
            ],
            "rows": [
              [
                "Čas",
                "sekunda (s)",
                "cesiová frekvence Δν_Cs",
                "9 192 631 770 Hz"
              ],
              [
                "Délka",
                "metr (m)",
                "rychlost světla ve vakuu c",
                "299 792 458 m·s⁻¹"
              ],
              [
                "Hmotnost",
                "kilogram (kg)",
                "Planckova konstanta h",
                "6,626 070 15 × 10⁻³⁴ J·s"
              ],
              [
                "Elektrický proud",
                "ampér (A)",
                "elementární náboj e",
                "1,602 176 634 × 10⁻¹⁹ C"
              ],
              [
                "Termodyn. teplota",
                "kelvin (K)",
                "Boltzmannova konstanta k",
                "1,380 649 × 10⁻²³ J·K⁻¹"
              ],
              [
                "Látkové množství",
                "mol (mol)",
                "Avogadrova konstanta N_A",
                "6,022 140 76 × 10²³ mol⁻¹"
              ],
              [
                "Svítivost",
                "kandela (cd)",
                "světelná účinnost K_cd (540×10¹² Hz)",
                "683 lm·W⁻¹"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Důležitá změna před a po roce 2019",
            "text": "Před rokem 2019 se ampér definoval silou 2×10⁻⁷ N/m mezi dvěma nekonečnými vodiči, kelvin zlomkem 1/273,16 trojného bodu vody, mol pomocí 0,012 kg uhlíku ¹²C a kilogram podle platinovo-iridiového prototypu v Sèvres."
          }
        },
        {
          "heading": "Jednotky mimo soustavu SI a převody veličin",
          "bullets": [
            "**Tři kategorie jednotek mimo SI**: Jednotky mimo SI se dělí na přijaté pro používání se SI, neuznávané a historické.",
            "**Zvláštní povolené názvy dekadických násobků/dílů**: Litr (l = 10⁻³ m³), tuna (t = 1 000 kg) a bar (bar = 100 000 Pa).",
            "**Nedekadické přijaté jednotky**: Čas (min = 60 s, h = 3 600 s, d = 86 400 s) a rovinný úhel (stupeň ° = π/180 rad, minuta ′ = π/10 800 rad, vteřina ″ = π/648 000 rad); jednotky oběh (2π rad) a grad/gon (π/200 rad) nejsou mezinárodně uznávány.",
            "**Experimentálně stanovené a specializované jednotky**: Elektronvolt (eV ≈ 1,602 176 462 × 10⁻¹⁹ J), atomová hmotnostní jednotka (u ≈ 1,660 538 73 × 10⁻²⁷ kg), astronomická jednotka AU (≈ 1,496 × 10¹¹ m); ve specializovaných oblastech pak dioptrie (1 m⁻¹), karát (0,0002 kg), ar (100 m²), tex (10⁻⁶ kg·m⁻¹), mm Hg (133,322 Pa) a barn (10⁻²⁸ m²).",
            "**Neuznávané a historické jednotky**: Mezi neuznávané patří např. mikron (10⁻⁶ m), světelný rok (ly), akr (4 046,86 m²), metrický cent q (100 kg), kilopond kp (9,806 65 N), atmosféra atm (101 325 Pa), kalorie cal (4,1868 J) a rad (10⁻² J·kg⁻¹). Historické jednotky zahrnují např. tucet (12), veletucet (144), gros velký (1 728), loket pražský (0,5976 m) či míli českou (7 530 m).",
            "**Praktické převody v příkladech**: Hustota 1,46 g/cm³ = 1,46·10³ kg/m³; tlak 200 psi ≈ 1,4 MPa (1 psi ≈ 6894,757 Pa); úhel 36,28 rad odpovídá 5 celým otáčkám a pootočení o 279°."
          ],
          "table": {
            "caption": "Přehled dělení jednotek mimo soustavu SI",
            "headers": [
              "Kategorie",
              "Podskupina / charakteristika",
              "Příklady a převody"
            ],
            "rows": [
              [
                "Přijaté se SI",
                "Zvláštní dekadické názvy",
                "l (10⁻³ m³), t (1 000 kg), bar (10⁵ Pa)"
              ],
              [
                "Přijaté se SI",
                "Nedekadické a experimentální",
                "min, h, d, °, ′, ″, eV, u, AU"
              ],
              [
                "Přijaté se SI",
                "Specializované obory",
                "dioptrie, karát, ar, tex, mm Hg (133,322 Pa), barn"
              ],
              [
                "Neuznávané",
                "Technicky zastaralé či anglosaské",
                "mikron, atm (101 325 Pa), kp, cal (4,1868 J), akr, q, rad"
              ],
              [
                "Historické",
                "Dříve užívané míry a počty",
                "loket pražský, píď, lán, libra česká, korec, tucet, gros"
              ]
            ]
          }
        },
        {
          "heading": "Logaritmická jednotka decibel (dB) a odvozené hladiny",
          "bullets": [
            "**Princip belu a decibelu**: Rozdíl úrovní 1 B (bel) odpovídá desetinásobnému poměru výkonů (10 : 1). V praxi se používá desetkrát jemnější jednotka decibel (dB), odkud pochází násobitel 10 ve vzorci L_P = 10·log₁₀(P / P_ref).",
            "**Odvození násobitele 20 pro napětí a proud**: Protože výkon závisí na kvadrátu napětí či proudu (P = U²/R), platí při stejné impedanci L_U = 10·log₁₀((U/U_ref)²) = 20·log₁₀(U / U_ref). Totéž platí pro proud G_I = 20·log₁₀(I_2 / I_1).",
            "**Zisk vs. útlum**: Při P_2 > P_1 je zisk kladný (zesílení); při P_2 < P_1 je hodnota v dB záporná a vyjadřuje ztráty (negativní zisk, útlum vedení).",
            "**Výkonová hladina dBm**: Referenční úrovní je P_ref = 1 mW (0,001 W). Na standardní VF impedanci 50 Ω odpovídá 0 dBm napětí U_ref = √(0,001 · 50) = 0,224 V (na 75 Ω pak 0,274 V).",
            "**Další varianty decibelu**: dBi (zisk antény vůči izotropnímu zářiči) vs. dBd (vůči půlvlnnému dipólu, který má zisk 2,15 dBi, takže hodnota v dBd je o 2,15 dB menší); dBc (poměr vůči nosné u vysílačů a oscilátorů); dBFS (poměr vůči plnému rozsahu Full Scale u A/D a D/A převodníků).",
            "**Typické výpočty**: U = 23 mV odpovídá 87,2 dBµV, 27,2 dBmV a −32,8 dBV; na zátěži 50 Ω je to výkon 10,6 µW neboli −19,7 dBm. Zesilovač se vstupem 100 mV a výstupem 1,55 V na 600 Ω má zisk 23,8 dB a výstupní výkon 4 mW (+6 dBm)."
          ],
          "table": {
            "caption": "Přehled nejčastějších logaritmických jednotek odvozených od decibelu",
            "headers": [
              "Jednotka",
              "Referenční veličina / úroveň",
              "Koeficient",
              "Typická oblast použití"
            ],
            "rows": [
              [
                "dBm",
                "P_ref = 1 mW (0,224 V při 50 Ω)",
                "10 (výkon)",
                "VF generátory, spektrální analyzátory"
              ],
              [
                "dBV / dBmV / dBµV",
                "U_ref = 1 V / 1 mV / 1 µV",
                "20 (napětí)",
                "Napěťové úrovně v elektronice a EMC"
              ],
              [
                "dBi / dBd",
                "Izotropní zářič / dipól (+2,15 dBi)",
                "10 (výkonový zisk)",
                "Porovnání směrového zisku antén"
              ],
              [
                "dBc",
                "Úroveň nosné (carrier)",
                "10 nebo 20",
                "Spektrální čistota vysílačů a oscilátorů"
              ],
              [
                "dBFS",
                "Plný rozsah (Full Scale)",
                "20",
                "Číslicové zpracování, A/D a D/A převodníky"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Pozor na předpoklad stejné impedance a srovnání dBi vs. dBd",
            "text": "Vzorec L_U = 20·log₁₀(U/U_ref) je ekvivalentní výkonovému poměru pouze při shodné impedanci! U antén nezapomeňte, že zisk v dBd je přibližně o 2,15 dB nižší než zisk téže antény udaný v dBi."
          }
        },
        {
          "heading": "Metrologická terminologie (VIM 3), chyby a nejistoty měření",
          "bullets": [
            "**Autorita VIM 3**: Hlavním terminologickým základem je mezinárodní slovník VIM 3 (JCGM 200:2012; v ČR zaveden jako TNI 01 0115 z roku 2009, starší ČSN 01 0115 z let 1991 a 1996 jsou již historické).",
            "**Hodnoty v metrologii**: Pravá hodnota je ideový pojem v praxi nepoznatelný; konvenční hodnota je přisouzena dohodou (např. hodnota etalonu); referenční hodnota slouží jako základ porovnání s malou nejistotou; indikace je údaj displeje bez korekce; naměřená hodnota je výsledek získaný z indikace a měřicího modelu.",
            "**Úplný zápis výsledku**: Měřenou veličinu je nutné konkrétně specifikovat (např. odpor rezistoru mezi svorkami při definované teplotě, proudu a zapojení). Výsledek musí obsahovat hodnotu, jednotku a nejistotu s faktorem pokrytí, např. R = (100,24 ± 0,08) Ω, k = 2.",
            "**Chyba a korekce**: Chyba měření e = x_měř − x_ref je hodnota se znaménkem (nikoli nejistota). Systematická chyba zůstává konstantní nebo se mění předvídatelně (její odhad se nazývá vychýlení / bias) a lze ji kompenzovat korekcí C = −e. Náhodná chyba se mění nepředvídatelně a projevuje se rozptýlením. Korekce posune střed výsledku, ale neodstraní náhodné vlivy ani nejistotu korekce.",
            "**Nejistota měření (Typ A, Typ B, U)**: Nezáporný parametr vyjadřující rozptýlení hodnot, které lze veličině důvodně přiřadit. Složka Typu A se vyhodnocuje statisticky z opakovaných měření, Typu B jinými prostředky (kalibrační list, specifikace, rozlišení). Kombinací vznikne u_c a rozšířená nejistota U = k · u_c.",
            "**Pravdivost, preciznost a přesnost**: Pravdivost (trueness) vyjadřuje shodu průměru s referencí (souvisí se systematickou chybou); preciznost (precision) vyjadřuje shodu opakovaných měření mezi sebou (souvisí s náhodnou chybou); přesnost (accuracy) kombinuje obojí, jde o kvalitativní pojem bez samostatného čísla."
          ],
          "table": {
            "caption": "Rozdíl mezi kalibrací, seřízením a ověřením (správné pořadí: kalibrace → seřízení → kalibrace)",
            "headers": [
              "Činnost",
              "Podstata úkonu",
              "Mění přístroj?",
              "Výstup"
            ],
            "rows": [
              [
                "Kalibrace (calibration)",
                "Stanoví vztah mezi hodnotami etalonů (s nejistotou) a indikacemi měřidla",
                "Ne",
                "Kalibrační vztah, korekce, nejistota"
              ],
              [
                "Seřízení (adjustment)",
                "Úkony na měřicím systému tak, aby poskytoval předepsané indikace",
                "Ano",
                "Upravené metrologické chování přístroje"
              ],
              [
                "Ověření (verification)",
                "Poskytnutí objektivního důkazu, že položka splňuje specifikované požadavky",
                "Ne",
                "Verdikt splňuje / nesplňuje"
              ]
            ]
          }
        },
        {
          "heading": "Statické, dynamické a přesnostní charakteristiky přístrojů",
          "bullets": [
            "**Indikační interval, rozsah a rozlišení**: Indikační interval udává meze zobrazení (např. −10 V až +10 V), rozsah je rozdíl horní a dolní meze (+10 − (−10) = 20 V). Rozlišení je nejmenší smysluplně rozlišitelná změna indikace (u digitálu závisí na rozsahu a počtu digitů).",
            "**Statická charakteristika a citlivost**: Popisuje ustálené chování při konstantním či pomalu se měnícím vstupu (nemusí být lineární, ale musí být známá). Citlivost S = dY/dX udává sklon charakteristiky (u lineární ΔY/ΔX = konst., např. termočlánek 41 µV/°C).",
            "**Nedokonalosti statické charakteristiky**: Nulový posun (offset), nelinearita (odchylka od referenční přímky), drift (průběžná změna v čase při stálém vstupu — drift nuly i drift citlivosti vlivem teploty, stárnutí, napájení, vlhkosti), hystereze (závislost výstupu na směru přibližování), saturace (ořezání při velkých vstupech, např. u OZ) a pásmo necitlivosti (vůle, tření).",
            "**Dynamická charakteristika**: Popsána přechodovou charakteristikou (odezvou na jednotkový skok vstupu). Systém 1. řádu dosáhne za časovou konstantu τ hodnoty 63,2 % konečné změny; dobu reakce vyjadřuje také doba odezvy a ve frekvenční oblasti šířka pásma.",
            "**Mezní chyba analogového přístroje**: Často dána třídou přesnosti TP jako procento z horní meze rozsahu: Δx_max = ±(TP/100)·x_max. Příklad: voltmetr 0–300 V, TP 1,5, odečet 120 V má ΔU_max = ±4,5 V, což je relativně 3,75 % z odečtu (měření v dolní části rozsahu zhoršuje relativní chybu).",
            "**Mezní chyba digitálního přístroje**: Specifikuje se kombinací procenta z údaje a počtu digitů posledního místa: Δx_max = ±(a % z údaje + b digitů). Příklad: multimetr rozsah 20,00 V, údaj 12,34 V, specifikace ±(0,5 % RDG + 2 digity), 1 digit = 0,01 V → ΔU_max = ±0,0817 V ≈ ±0,08 V (relativně 0,65 %). Člen „digity“ dominuje u malých údajů."
          ],
          "callout": {
            "type": "warning",
            "title": "Rozlišení ≠ přesnost a třída ≠ nejistota",
            "text": "Více desetinných míst na displeji digitálního přístroje automaticky neznamená menší chybu měření. Stejně tak třída přesnosti či specifikace výrobce udávají pouze mezní dovolenou chybu přístroje za daných podmínek (rozsah, teplota, frekvence, doba od kalibrace), nikoli úplnou nejistotu celého měření."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Měření uzavírá zpětnou vazbu regulační smyčky; měřicí řetězec má 5 kroků: snímač → převodník → úprava → zpracování → indikace.",
        "Od 20. 5. 2019 je všech 7 základních jednotek SI definováno fixací 7 fyzikálních konstant (Δν_Cs, c, h, e, k, N_A, K_cd); kilogram se realizuje Kibbleovými váhami.",
        "Od roku 2022 přibyly předpony quetta (Q, 10³⁰), ronna (R, 10²⁷), ronto (r, 10⁻²⁷) a quecto (q, 10⁻³⁰); předpony se nikdy nezdvojují.",
        "Decibel: pro výkony faktor 10·log₁₀, pro napětí/proudy při shodné impedanci faktor 20·log₁₀; 0 dBm = 1 mW (= 0,224 V na 50 Ω); zisk antény v dBd = dBi − 2,15.",
        "Chyba e = x_měř − x_ref má znaménko a systematickou složku kompenzujeme korekcí C = −e; nejistota U = k·u_c je nezáporná a korekce ji automaticky neodstraní.",
        "Správné metrologické pořadí je Kalibrace (zjistí stav) → Seřízení (změní chování přístroje) → následná Kalibrace; Ověření vydává verdikt splňuje/nesplňuje.",
        "U analogových přístrojů platí mezní chyba z horní meze rozsahu ±(TP/100)·x_max, u digitálních ±(a % RDG + b digitů); rozlišení není přesnost."
      ],
      "keyNumbers": [
        {
          "label": "Náklady na měření (stát / výroba / nano)",
          "value": "6 % HDP / 10–15 % / až 70 %",
          "note": "Podíl měření a souvisejících činností na nákladech (str. 8)"
        },
        {
          "label": "Redefinice soustavy SI",
          "value": "20. 5. 2019",
          "note": "Všech 7 základních jednotek opřeno o fixované konstanty (str. 14)"
        },
        {
          "label": "Nové předpony SI (2022)",
          "value": "Q (10³⁰), R (10²⁷), r (10⁻²⁷), q (10⁻³⁰)",
          "note": "Quetta, ronna, ronto, quecto (str. 19)"
        },
        {
          "label": "Referenční úroveň 0 dBm na 50 Ω / 75 Ω",
          "value": "1 mW → 0,224 V / 0,274 V",
          "note": "U_ref = √(0,001 · R) (str. 30)"
        },
        {
          "label": "Zisk půlvlnného dipólu",
          "value": "2,15 dBi",
          "note": "Proto je údaj v dBd o 2,15 dB nižší než v dBi (str. 31)"
        },
        {
          "label": "Převod psi a mm Hg na Pa",
          "value": "1 psi ≈ 6 894,76 Pa | 1 mm Hg = 133,322 Pa",
          "note": "1 atm = 101 325 Pa, 1 bar = 100 000 Pa (str. 21, 24, 25, 34)"
        },
        {
          "label": "Odezva systému 1. řádu za čas τ",
          "value": "63,2 % konečné změny",
          "note": "Přechodová charakteristika při jednotkovém skoku (str. 56)"
        },
        {
          "label": "Aktuální verze slovníku VIM 3",
          "value": "JCGM 200:2012",
          "note": "České zavedení TNI 01 0115 z r. 2009 podle vydání 2008 (str. 40)"
        }
      ],
      "formulas": [
        {
          "name": "Výkonový zisk / poměr hladin v dB",
          "formula": "G_P = 10 · log₁₀(P_2 / P_1)",
          "units": "dB",
          "note": "Pro P_2 > P_1 jde o zisk, pro P_2 < P_1 o útlum (ztráty). Při referenci P_ref = 1 mW dává hladinu v dBm.",
          "symbols": [
            {
              "sym": "G_P",
              "meaning": "výkonový zisk (nebo hladina L_P)",
              "unit": "dB"
            },
            {
              "sym": "P_2",
              "meaning": "výstupní (měřený) výkon",
              "unit": "W"
            },
            {
              "sym": "P_1",
              "meaning": "vstupní (referenční) výkon",
              "unit": "W"
            }
          ]
        },
        {
          "name": "Napěťový zisk / hladina v dB",
          "formula": "G_U = 20 · log₁₀(U_2 / U_1)",
          "units": "dB",
          "note": "Odvozeno z P = U²/R za předpokladu stejné vstupní a výstupní (referenční) impedance.",
          "symbols": [
            {
              "sym": "G_U",
              "meaning": "napěťový zisk (nebo hladina L_U)",
              "unit": "dB"
            },
            {
              "sym": "U_2",
              "meaning": "výstupní (měřené) napětí",
              "unit": "V"
            },
            {
              "sym": "U_1",
              "meaning": "vstupní (referenční) napětí",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Výkonová hladina v dBm",
          "formula": "L_dBm = 10 · log₁₀(P / 0,001)",
          "units": "dBm",
          "note": "Pro 50 Ω platí také L_dBm = 20 · log₁₀(U / 0,224).",
          "symbols": [
            {
              "sym": "L_dBm",
              "meaning": "výkonová hladina vztažená k 1 mW",
              "unit": "dBm"
            },
            {
              "sym": "P",
              "meaning": "výkon signálu",
              "unit": "W"
            },
            {
              "sym": "U",
              "meaning": "efektivní napětí na zátěži 50 Ω",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Chyba měření a korekce",
          "formula": "e = x_měř − x_ref ,  C = −e",
          "units": "jednotka měřené veličiny",
          "note": "Chyba má znaménko; korekce posune střed výsledku, ale nemění automaticky nejistotu.",
          "symbols": [
            {
              "sym": "e",
              "meaning": "chyba měření",
              "unit": "např. V, Ω"
            },
            {
              "sym": "x_měř",
              "meaning": "naměřená hodnota (indikace)",
              "unit": "např. V, Ω"
            },
            {
              "sym": "x_ref",
              "meaning": "referenční hodnota",
              "unit": "např. V, Ω"
            },
            {
              "sym": "C",
              "meaning": "korekce systematické chyby",
              "unit": "např. V, Ω"
            }
          ]
        },
        {
          "name": "Rozšířená nejistota měření",
          "formula": "U = k · u_c",
          "units": "jednotka měřené veličiny",
          "note": "Zapisuje se spolu s výsledkem a faktorem pokrytí, např. R = (100,24 ± 0,08) Ω, k = 2.",
          "symbols": [
            {
              "sym": "U",
              "meaning": "rozšířená nejistota měření",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "k",
              "meaning": "faktor pokrytí (typicky k = 2)",
              "unit": "1 (bezrozměrný)"
            },
            {
              "sym": "u_c",
              "meaning": "kombinovaná standardní nejistota (ze složek A a B)",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Mezní chyba analogového přístroje",
          "formula": "Δx_max = ± (TP / 100) · x_max",
          "units": "jednotka měřené veličiny",
          "note": "Vztahuje se k horní mezi rozsahu x_max; při měření malých hodnot roste relativní chyba.",
          "symbols": [
            {
              "sym": "Δx_max",
              "meaning": "mezní dovolená chyba přístroje",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "TP",
              "meaning": "třída přesnosti analogového přístroje",
              "unit": "%"
            },
            {
              "sym": "x_max",
              "meaning": "horní mez použitého rozsahu",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Mezní chyba digitálního přístroje",
          "formula": "Δx_max = ± (a % z údaje + b digitů)",
          "units": "jednotka měřené veličiny",
          "note": "Člen b digitů udává násobek jednotky posledního platného místa displeje.",
          "symbols": [
            {
              "sym": "Δx_max",
              "meaning": "mezní dovolená chyba podle specifikace",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "a",
              "meaning": "procentní složka z odečteného údaje (RDG)",
              "unit": "%"
            },
            {
              "sym": "b",
              "meaning": "počet jednotek posledního místa (digitů)",
              "unit": "digit"
            }
          ]
        }
      ],
      "mnemonics": [
        "**10 pro výkon, 20 pro napětí/proud**: Výkon je úměrný kvadrátu napětí (U²), a exponent 2 jde před logaritmus: 10 · 2 = 20.",
        "**Nejistota × Chyba**: Chyba má Znaménko a je k Referenci (e = x_měř − x_ref); Nejistota je Nezáporná a vyjadřuje Pochybnost (rozptýlení kolem výsledku).",
        "**K–S–K (Kalibrace → Seřízení → Kalibrace)**: Nejprve změříš (kalibrace), pak utáhneš/upravíš (seřízení), a nakonec musíš znovu ověřit stav po zásahu (následná kalibrace).",
        "**Novinky SI 2022 „QR – rq“**: Velké Q (quetta 10³⁰), R (ronna 10²⁷) a malé r (ronto 10⁻²⁷), q (quecto 10⁻³⁰) rozšiřují řadu nad Y/y (10²⁴ / 10⁻²⁴)."
      ],
      "quickCompare": {
        "caption": "Srovnání tří často zaměňovaných pojmů: chyba, nejistota a mezní chyba",
        "headers": [
          "Vlastnost",
          "Chyba měření (e)",
          "Nejistota měření (U)",
          "Mezní chyba (Δx_max)"
        ],
        "rows": [
          [
            "Co vyjadřuje",
            "Rozdíl naměřené a referenční hodnoty",
            "Rozptýlení hodnot přiřaditelných veličině",
            "Největší chyba přípustná normou či výrobcem"
          ],
          [
            "Znaménko",
            "Má znaménko (+ nebo −)",
            "Vždy nezáporná (udává se ±U)",
            "Symetrická mez ±Δx_max"
          ],
          [
            "Vztah k postupu",
            "Vyžaduje známou referenční hodnotu",
            "Zahrnuje celý postup měření (Typ A i B)",
            "Specifikace samotného přístroje za podmínek"
          ],
          [
            "Korekce",
            "Systematickou část lze korigovat (C = −e)",
            "Korekce střed posune, nejistotu neodstraní",
            "Slouží k určení meze přístroje před měřením"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-02-oq-1",
        "difficulty": "zaklad",
        "question": "Vysvětlete úlohu měření v uzavřeném regulačním obvodu a popište všech pět základních prvků měřicího řetězce.",
        "hint": "Zaměřte se na zpětnou vazbu k regulátoru a cestu signálu od snímače k indikaci.",
        "answer": "Bez měření nelze vytvořit uzavřenou regulační smyčku, protože měření poskytuje regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, na jejímž základě se vyhodnotí regulační odchylka vůči žádané hodnotě w(t) a přizpůsobí zásah akčního členu. Měřicí řetězec tvoří pět funkčně navazujících prvků: 1. snímač (v přímém kontaktu s jevem, např. Pt100), 2. měřicí převodník (převádí vstupní veličinu podle definované charakteristiky y = f(x) na měronosnou veličinu), 3. úprava signálu (zesílení a filtrace), 4. zpracování (A/D převod a výpočet) a 5. indikace (zobrazení údaje či záznam výsledku).",
        "keyTerms": [
          "uzavřená regulační smyčka",
          "zpětná vazba",
          "snímač",
          "měřicí převodník",
          "úprava signálu"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-2",
        "difficulty": "zaklad",
        "question": "Jak se dělí metrologie podle oblasti použití, co je řetězec metrologické návaznosti a jak se v něm mění nejistota?",
        "hint": "Uveďte tři základní pilíře (včetně pojmu fundamentální metrologie) a hierarchii etalonů.",
        "answer": "Metrologie se člení na vědeckou (organizace, vývoj a udržování etalonů; její špičkovou částí s nejvyšší přesností je fundamentální metrologie), průmyslovou (spolehlivost měřidel ve výrobě, zkušebnictví a výzkumu) a legální (ochrana veřejného zájmu v úředním a obchodním styku). Řetězec metrologické návaznosti je dokumentovaný sled kalibrací spojující výsledek měření od definice jednotek SI přes primární/státní etalony (NMI), referenční etalony kalibračních laboratoří a pracovní etalony až k měřidlům uživatelů. Směrem k nižším metrologickým úrovním nejistota vždy narůstá, protože každé porovnání přidává vlastní příspěvek k nejistotě.",
        "keyTerms": [
          "vědecká metrologie",
          "legální metrologie",
          "metrologická návaznost",
          "primární etalon",
          "nejistota"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-3",
        "difficulty": "zkouska",
        "question": "Popište podstatu redefinice soustavy SI platné od 20. 5. 2019 a vysvětlete, jak se dnes v praxi realizuje metr a kilogram.",
        "hint": "Porovnejte starý přístup s hmotným prototypem v Sèvres s novým přístupem přes fyzikální konstanty a příslušné přístroje.",
        "answer": "Od 20. 5. 2019 je všech sedm základních jednotek SI definováno fixováním přesných číselných hodnot sedmi základních konstant (Δν_Cs, c, h, e, k, N_A, K_cd), takže žádná jednotka již nezávisí na hmotném prototypu (kilogram byl do roku 2019 poslední jednotkou vázanou na Pt-Ir prototyp v Sèvres). Délka (metr) se dnes prakticky realizuje laserovou interferometrií, kde počet interferenčních proužků určuje posunutí v násobcích známé vlnové délky laseru. Hmotnost (kilogram) se realizuje pomocí Kibbleových vah, které porovnávají elektromagnetickou sílu s tíhou závaží prostřednictvím rovnosti elektrického a mechanického výkonu na základě Planckovy konstanty h.",
        "keyTerms": [
          "redefinice SI 2019",
          "Planckova konstanta",
          "Kibbleovy váhy",
          "laserová interferometrie",
          "prototyp kilogramu"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-4",
        "difficulty": "zkouska",
        "question": "Odvoďte, proč se u napěťových poměrů v decibelech používá násobitel 20 místo 10, a uveďte, jaký předpoklad při tom musí platit.",
        "hint": "Vyjděte ze vztahu pro výkon na rezistoru P = U²/R a z pravidel pro logaritmus mocniny.",
        "answer": "Základní definice decibelu vychází z výkonového poměru L_P = 10·log₁₀(P / P_ref), protože rozdíl 1 belu odpovídá desetinásobnému poměru výkonů. Dosadíme-li za výkon vztah P = U²/R a předpokládáme-li shodnou impedanci (R = R_ref), odpor se v poměru P/P_ref vykrátí a zůstane (U / U_ref)². Podle pravidla logaritmu mocniny se exponent 2 přesune před logaritmus a vynásobí konstantu 10, čímž dostaneme L_U = 20·log₁₀(U / U_ref). Bez rovnosti impedancí by tento zjednodušený vzorec neodpovídal skutečnému výkonovému poměru.",
        "keyTerms": [
          "decibel",
          "výkonový poměr",
          "shodná impedance",
          "20·log₁₀",
          "efektivní napětí"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-5",
        "difficulty": "chytak",
        "question": "Jaký je rozdíl mezi snímačem a detektorem a proč může být termín „fotodetektor“ v praxi matoucí?",
        "hint": "Porovnejte povahu jejich výstupu a všimněte si poznámky o oborovém názvosloví.",
        "answer": "Snímač (senzor) je prvek přímo ovlivněný nositelem měřené veličiny a jeho výstupem je spojitý nebo číslicový signál nesoucí kvantitativní informaci o velikosti veličiny (např. Pt100, tenzometr, fotodioda). Detektor naopak pouze indikuje přítomnost jevu, tělesa nebo látky po překročení prahové hodnoty, přičemž typickým výstupem je stav ano/ne nebo alarm (např. lakmusový papírek, halogenový detektor úniku). V některých oborech se však slovo „detektor“ tradičně používá i pro snímač — typickým příkladem je fotodetektor, který může poskytovat plynulý signál úměrný světlu.",
        "keyTerms": [
          "snímač",
          "detektor",
          "prahová hodnota",
          "oborové názvosloví",
          "fotodetektor"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-6",
        "difficulty": "zkouska",
        "question": "Vysvětlete rozdíl mezi chybou měření, korekcí a nejistotou měření a uveďte, co korekce změní a co nezmění.",
        "hint": "Uveďte definice e = x_měř − x_ref a C = −e a vysvětlete dopad na střed výsledku a rozptýlení.",
        "answer": "Chyba měření e = x_měř − x_ref je rozdíl naměřené a referenční hodnoty se znaménkem, nikoli nejistota. Systematickou složku chyby lze kompenzovat korekcí C = −e, čímž se střed výsledku posune k referenční hodnotě. Korekce však neodstraní náhodné vlivy, nejistotu referenční hodnoty ani nejistotu samotné korekce. Nejistota měření (U = k·u_c) je nezáporný parametr charakterizující rozptýlení hodnot, které lze veličině důvodně přiřadit, takže výsledek musí i po korekci obsahovat hodnotu, jednotku a nejistotu s faktorem pokrytí.",
        "keyTerms": [
          "chyba měření",
          "korekce",
          "systematická chyba",
          "náhodná chyba",
          "nejistota měření"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-7",
        "difficulty": "zaklad",
        "question": "Definujte pojmy pravdivost (trueness), preciznost (precision) a přesnost (accuracy) podle metrologické terminologie.",
        "hint": "Spojte každý pojem s typem chyby a uveďte, který z nich není samostatná číselná veličina.",
        "answer": "Pravdivost (trueness) vyjadřuje těsnost shody průměru velkého počtu opakovaných výsledků s referenční hodnotou; souvisí se systematickou chybou a vyjadřuje se odchylkou. Preciznost (precision) vyjadřuje těsnost shody mezi výsledky opakovaných měření za stanovených podmínek; souvisí s náhodnou chybou a vyjadřuje se mírami rozptýlení. Přesnost (accuracy) je těsnost shody naměřené hodnoty s pravou hodnotou, kombinuje pravdivost i preciznost a jde o kvalitativní pojem, nikoli o samostatnou číselnou veličinu.",
        "keyTerms": [
          "pravdivost",
          "preciznost",
          "přesnost",
          "systematická chyba",
          "rozptýlení"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 48,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-8",
        "difficulty": "zkouska",
        "question": "Rozlište pojmy kalibrace, seřízení a ověření a uveďte jejich správné praktické pořadí.",
        "hint": "Uveďte, která z činností mění fyzické chování přístroje a jaké jsou výstupy jednotlivých úkonů.",
        "answer": "Kalibrace stanoví vztah mezi hodnotami etalonů (s nejistotami) a indikacemi přístroje, aniž by do přístroje zasahovala — jejím výstupem je kalibrační vztah, korekce a nejistota. Seřízení (adjustment) je soubor úkonů, které mění chování měřicího systému tak, aby dával předepsané indikace. Ověření (verification) poskytuje objektivní důkaz splnění specifikovaných požadavků s binárním výstupem splňuje/nesplňuje. Správné pořadí v praxi je: kalibrace (zjištění stavu) → podle potřeby seřízení (změna přístroje) → následná kalibrace (stanovení nových metrologických vlastností).",
        "keyTerms": [
          "kalibrace",
          "seřízení",
          "ověření",
          "kalibrační vztah",
          "metrologické pořadí"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-9",
        "difficulty": "chytak",
        "question": "Proč platí, že více desetinných míst na displeji digitálního multimetru nemusí znamenat menší chybu měření, a jaký je rozdíl mezi rozlišením a citlivostí?",
        "hint": "Porovnejte definici rozlišení (str. 50), citlivosti (str. 52) a složení mezní chyby digitálu (str. 57).",
        "answer": "Rozlišení je nejmenší změna indikace, kterou lze smysluplně rozlišit (u digitálu daná rozsahem a počtem digitů), zatímco citlivost S = dY/dX udává sklon převodní charakteristiky, tedy jak výrazně se změní výstup při změně vstupu. Vyšší počet desetinných míst zvyšuje pouze rozlišení, ale skutečnou chybu měření určuje specifikace přesnosti ±(a % z údaje + b digitů), drift, šum i podmínky měření. Proto se rozlišení nerovná přesnosti a displej s mnoha číslicemi může stále ukazovat hodnotu s velkou systematickou nebo mezní chybou.",
        "keyTerms": [
          "rozlišení",
          "citlivost",
          "přesnost",
          "mezní chyba",
          "počet digitů"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 50,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-oq-10",
        "difficulty": "chytak",
        "question": "Porovnejte výpočet mezní chyby u analogového voltmetru a digitálního multimetru a vysvětlete, proč není vhodné měřit analogovým přístrojem v dolní části rozsahu.",
        "hint": "Použijte vzorce Δx_max = ±(TP/100)·x_max a Δx_max = ±(a % RDG + b digitů) ze stran 57–58.",
        "answer": "U analogového voltmetru se mezní chyba Δx_max = ±(TP/100)·x_max počítá z horní meze rozsahu x_max, takže absolutní chyba je v celém rozsahu konstantní (např. při rozsahu 300 V a TP 1,5 je vždy ±4,5 V). Měříme-li malou hodnotu v dolní části rozsahu (např. 120 V nebo ještě méně), zůstává ±4,5 V stejné a relativní chyba vůči odečtu prudce roste (zde 3,75 %). U digitálního multimetru se mezní chyba skládá z procenta z údaje (RDG) a pevného počtu digitů Δx_max = ±(a % RDG + b digitů), přičemž člen b digitů je významný zejména u malých údajů; ani v jednom případě však nejde o úplnou rozšířenou nejistotu měření.",
        "keyTerms": [
          "třída přesnosti",
          "horní mez rozsahu",
          "relativní chyba",
          "digitální multimetr",
          "mezní chyba"
        ],
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 58,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-02-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou funkci plní měření v uzavřeném regulačním obvodu?",
        "options": [
          "Poskytuje zpětnou vazbu o skutečném stavu regulované veličiny pro vyhodnocení odchylky",
          "Nahrazuje akční člen při přímém zásahu do technologického procesu",
          "Generuje žádanou hodnotu w(t) bez nutnosti porovnání",
          "Odstraňuje potřebu regulátoru v automatickém řízení"
        ],
        "correct": 0,
        "explanation": "Měření dodává regulátoru zpětnou vazbu o skutečném stavu regulované veličiny, čímž umožňuje určit regulační odchylku a řídit zásah akčního členu.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který prvek stojí na úplném začátku (1. stupeň) měřicího řetězce a je v přímém kontaktu s měřeným jevem?",
        "options": [
          "A/D převodník",
          "Snímač (senzor)",
          "Indikace",
          "Úprava signálu"
        ],
        "correct": 1,
        "explanation": "Pořadí prvků měřicího řetězce je: 1. snímač → 2. měřicí převodník → 3. úprava signálu → 4. zpracování → 5. indikace.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-3",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký podíl výrobních nákladů představuje měření v oblasti nanotechnologií podle údajů uvedených v přednášce?",
        "options": [
          "Kolem 6 %",
          "10 až 15 %",
          "Až 70 %",
          "Přesně 25 %"
        ],
        "correct": 2,
        "explanation": "Zatímco ve vyspělých státech činí náklady na měření ~6 % HDP a v moderní průmyslové výrobě 10–15 % výrobních nákladů, v nanotechnologiích dosahují až 70 %.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-4",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Která oblast metrologie se zabývá správnými výsledky měření při úředních a obchodních transakcích za účelem ochrany veřejného zájmu?",
        "options": [
          "Průmyslová metrologie",
          "Vědecká metrologie",
          "Fundamentální metrologie",
          "Legální metrologie"
        ],
        "correct": 3,
        "explanation": "Legální metrologie chrání veřejný zájem a zajišťuje správné výsledky měření při úředních a obchodních transakcích.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-5",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se v řetězci metrologické návaznosti mění nejistota měření směrem od definice SI ke koncovému měřidlu uživatele?",
        "options": [
          "Nejistota se směrem k nižším úrovním zvětšuje",
          "Nejistota zůstává ve všech článcích řetězce konstantní",
          "Nejistota směrem k uživateli klesá díky opakované kalibraci",
          "Nejistotu mají pouze pracovní etalony, nikoli primární"
        ],
        "correct": 0,
        "explanation": "Každé porovnání (kalibrace) propojuje výsledek s vyšší referencí a zároveň přispívá k nejistotě, takže nejistota se směrem dolů zvětšuje.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která česká instituce odpovídá za akreditaci a zastupuje ČR v evropské organizaci EA a světových ILAC / IAF?",
        "options": [
          "ÚNMZ",
          "ČIA",
          "ČMI",
          "ČOI"
        ],
        "correct": 1,
        "explanation": "Český institut pro akreditaci (ČIA) zajišťuje oblast akreditace a spolupracuje na evropské úrovni s EA a na světové s ILAC / IAF.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Fixováním číselné hodnoty které konstanty je od 20. 5. 2019 definován kilogram?",
        "options": [
          "Boltzmannovy konstanty k",
          "Avogadrovy konstanty N_A",
          "Planckovy konstanty h",
          "Elementárního náboje e"
        ],
        "correct": 2,
        "explanation": "Kilogram je od 20. 5. 2019 definován fixováním Planckovy konstanty h = 6,626 070 15 × 10⁻³⁴ J·s.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký princip využívají Kibbleovy váhy pro současnou praktickou realizaci kilogramu?",
        "options": [
          "Měření počtu interferenčních proužků laseru ve vakuu",
          "Vážení mezinárodního platinovo-iridiového prototypu v Sèvres",
          "Počítání atomů v monokrystalu uhlíku ¹²C",
          "Porovnání elektromagnetické síly s tíhou závaží na základě rovnosti elektrického a mechanického výkonu"
        ],
        "correct": 3,
        "explanation": "Kibbleovy váhy porovnávají elektromagnetickou sílu s tíhou závaží pomocí elektrických měření (elektrický výkon = mechanický výkon).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která čtveřice desetinných předpon SI byla nově zavedena od roku 2022?",
        "options": [
          "quetta (Q), ronna (R), ronto (r), quecto (q)",
          "yotta (Y), zetta (Z), zepto (z), yokto (y)",
          "exa (E), peta (P), femto (f), atto (a)",
          "kilo (k), mega (M), mikro (µ), nano (n)"
        ],
        "correct": 0,
        "explanation": "Od roku 2022 byly přijaty předpony pro 10³⁰ (quetta Q), 10²⁷ (ronna R), 10⁻²⁷ (ronto r) a 10⁻³⁰ (quecto q).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-10",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Která z následujících jednotek patří podle přehledu v přednášce mezi jednotky mimo SI NEUZNÁVANÉ?",
        "options": [
          "Bar (bar = 100 000 Pa)",
          "Atmosféra (atm = 101 325 Pa)",
          "Elektronvolt (eV)",
          "Milimetr rtuti (mm Hg = 133,322 Pa)"
        ],
        "correct": 1,
        "explanation": "Atmosféra (atm), mikron (µ), světelný rok (ly), kilopond (kp) a mezinárodní kalorie (cal) patří mezi neuznávané jednotky, zatímco bar, eV a mm Hg (pro tlak krve) jsou mezi přijatými.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakému efektivnímu napětí na impedanci 50 Ω odpovídá výkonová úroveň 0 dBm (1 mW)?",
        "options": [
          "1,000 V",
          "0,274 V",
          "0,224 V",
          "0,071 V"
        ],
        "correct": 2,
        "explanation": "Pro P_ref = 0,001 W a R = 50 Ω vychází U_ref = √(0,001 · 50) = √0,05 ≈ 0,224 V (0,274 V platí pro 75 Ω).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-12",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Anténa má udávaný zisk 10 dBi. Jaký je její přibližný zisk vyjádřený v jednotkách dBd (vůči půlvlnnému dipólu)?",
        "options": [
          "12,15 dBd",
          "10,00 dBd",
          "20,00 dBd",
          "7,85 dBd"
        ],
        "correct": 3,
        "explanation": "Dipól má zisk přibližně 2,15 dBi, proto je hodnota v dBd o 2,15 dB nižší než v dBi: 10 − 2,15 = 7,85 dBd.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaké logaritmické úrovně odpovídají napětí U = 23 mV podle řešeného příkladu 5?",
        "options": [
          "87,2 dBµV, 27,2 dBmV, −32,8 dBV",
          "27,2 dBµV, 87,2 dBmV, −23,0 dBV",
          "87,2 dBµV, 23,8 dBmV, −19,7 dBV",
          "60,0 dBµV, 20,0 dBmV, −40,0 dBV"
        ],
        "correct": 0,
        "explanation": "20·log₁₀(23·10⁻³/10⁻⁶) = 87,2 dBµV; 20·log₁₀(23·10⁻³/10⁻³) = 27,2 dBmV; 20·log₁₀(23·10⁻³/1) = −32,8 dBV.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Linkový zesilovač na impedanci 600 Ω zesílí vstupní napětí 100 mV na výstupních 1,55 V. Jaký je jeho napěťový zisk v dB?",
        "options": [
          "6,0 dB",
          "23,8 dB",
          "15,5 dB",
          "40,0 dB"
        ],
        "correct": 1,
        "explanation": "Z příkladu 7: G_dB = 20·log₁₀(1,55 / 0,1) = 23,8 dB (výstupní výkon 4 mW pak odpovídá +6 dBm).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-15",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který pojem označuje hodnotu přisouzenou dohodou pro daný účel, například hodnotu etalonu?",
        "options": [
          "Pravá hodnota",
          "Indikace",
          "Konvenční hodnota",
          "Naměřená hodnota"
        ],
        "correct": 2,
        "explanation": "Konvenční hodnota je hodnota přisouzená dohodou pro daný účel (např. hodnota etalonu); pravá hodnota je ideový pojem v praxi nepoznatelný.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se vyhodnocuje složka nejistoty Typu A?",
        "options": [
          "Výhradně z kalibračního listu přístroje",
          "Pouze z rozlišení displeje a zkušenosti operátora",
          "Odečtením třídy přesnosti analogového měřidla",
          "Statistickou analýzou naměřených hodnot z opakovaných měření"
        ],
        "correct": 3,
        "explanation": "Nejistota Typu A se vyhodnocuje statistickou analýzou opakovaných měření; Typ B jinými prostředky (kalibrační list, specifikace, rozlišení, zkušenost).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 45,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-17",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jaká je chyba e a korekce C, pokud je referenční hodnota x_ref = 10,000 V a indikace přístroje x_ind = 10,080 V?",
        "options": [
          "e = +0,080 V, C = −0,080 V",
          "e = −0,080 V, C = +0,080 V",
          "e = 0,080 V bez znaménka, C = 0 V",
          "e = +0,080 V, C = +0,080 V"
        ],
        "correct": 0,
        "explanation": "Chyba měření e = x_měř − x_ref = 10,080 − 10,000 = +0,080 V. Korekce má opačné znaménko: C = −e = −0,080 V.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se nazývá vlastnost statické charakteristiky, kdy výstup přístroje při stejném vstupu závisí na směru (rostoucí vs. klesající vstup), jakým se k hodnotě přibližujeme?",
        "options": [
          "Drift citlivosti",
          "Hystereze",
          "Saturace",
          "Nulový posun (offset)"
        ],
        "correct": 1,
        "explanation": "Hystereze znamená závislost výstupu na směru změny vstupní veličiny (rostoucí vs. klesající větev charakteristiky).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 54,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravda nebo lež: Bez měření nelze vytvořit uzavřenou regulační smyčku v automatickém řízení.",
        "correct": true,
        "explanation": "Pravda. Měření dodává regulátoru nezbytnou zpětnou vazbu o skutečném stavu regulované veličiny.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-20",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravda nebo lež: Jednotky rovinného úhlu „oběh“ (2π rad) a „gon“ (π/200 rad) jsou bez omezení mezinárodně uznávány v soustavě SI.",
        "correct": false,
        "explanation": "Lež. Na straně 22 je výslovně uvedeno, že jednotky oběh a gon nejsou mezinárodně uznávány.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-21",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pravda nebo lež: Zápis milinanometru jako 1 mµm je v soustavě SI přípustným alternativním tvarem pro 1 pm.",
        "correct": false,
        "explanation": "Lež. Desetinné předpony SI se nesmí zdvojovat — správně je 1 nm (pro 10⁻⁹ m), nikoli 1 mµm.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pravda nebo lež: Korigování známé systematické chyby posune střed výsledku, ale automaticky neodstraní nejistotu měření.",
        "correct": true,
        "explanation": "Pravda. Korekce neeliminuje náhodné vlivy, nejistotu referenční hodnoty ani nejistotu samotné korekce, proto se výsledek stále uvádí s nejistotou.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-23",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pravda nebo lež: Kalibrace fyzicky upravuje měřicí přístroj tak, aby jeho displej ukazoval přesně správnou hodnotu.",
        "correct": false,
        "explanation": "Lež. Chování přístroje mění seřízení (adjustment); kalibrace pouze stanoví vztah mezi hodnotami etalonů a indikacemi přístroje (výstupem je kalibrační vztah, korekce a nejistota).",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-24",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pravda nebo lež: Zvýšení počtu desetinných míst na displeji digitálního multimetru samo o sobě zaručuje menší chybu měření.",
        "correct": false,
        "explanation": "Lež. Rozlišení ≠ přesnost; více číslic neznamená automaticky menší chybu měření.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 57,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Špičková část vědecké metrologie označující činnosti s nejvyšší přesností měření v daném oboru se nazývá ___ metrologie.",
        "acceptedAnswers": [
          "fundamentální",
          "fundamentalni"
        ],
        "displayAnswer": "fundamentální",
        "explanation": "Fundamentální metrologie označuje činnosti s nejvyšší přesností měření v daném oboru a spadá v ČR pod ČMI.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Aktuální hlavní mezinárodní autoritou pro definice metrologických pojmů je dokument JCGM 200:2012, známý pod zkratkou ___ 3.",
        "acceptedAnswers": [
          "VIM",
          "vim"
        ],
        "displayAnswer": "VIM",
        "explanation": "VIM (International Vocabulary of Metrology) ve 3. vydání (JCGM 200:2012) slouží jako hlavní terminologický základ metrologie.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při vyjádření poměru dvou výkonů v decibelech je poměr výkonů P_2 / P_1 = 100 roven zisku ___ dB.",
        "acceptedAnswers": [
          "20",
          "20 dB",
          "+20"
        ],
        "displayAnswer": "20",
        "explanation": "G_P = 10·log₁₀(100) = 10 · 2 = 20 dB.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Průběžná změna indikace nebo metrologické vlastnosti přístroje v čase při stálém vstupu (např. vlivem teploty nebo stárnutí) se nazývá ___.",
        "acceptedAnswers": [
          "drift"
        ],
        "displayAnswer": "drift",
        "explanation": "Drift je průběžná změna indikace nebo metrologické vlastnosti přístroje v čase při konstantním vstupu; rozlišujeme drift nuly a drift citlivosti.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 53,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U dynamické charakteristiky systému 1. řádu dosáhne odezva na jednotkový skok za jednu časovou konstantu τ přesně ___ % své konečné změny.",
        "acceptedAnswers": [
          "63,2",
          "63.2",
          "63,2 %",
          "63.2 %"
        ],
        "displayAnswer": "63,2",
        "explanation": "Podle přechodové charakteristiky na straně 56 dosáhne odezva systému 1. řádu za časovou konstantu τ hodnoty 63,2 % konečné změny.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 56,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-02-q-30",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Analogový voltmetr má rozsah 0–300 V a třídu přesnosti 1,5. Jeho absolutní mezní chyba ΔU_max činí ±___ V.",
        "acceptedAnswers": [
          "4,5",
          "4.5",
          "4,5 V",
          "4.5 V"
        ],
        "displayAnswer": "4,5",
        "explanation": "ΔU_max = ±(1,5 / 100) · 300 V = ±4,5 V.",
        "ref": {
          "file": "02. Měření, terminologie, jednotky SI.pdf",
          "page": 58,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-03",
    "num": 3,
    "code": "MT 3",
    "title": "Chyby a nejistoty měření",
    "shortTitle": "Nejistoty měření",
    "sourceFiles": [
      "03a. Nejistoty měření.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "uncertainty_flow",
    "estimatedMinutes": 35,
    "tags": [
      "Chyby měření",
      "Nejistota typu A",
      "Nejistota typu B",
      "Kombinovaná nejistota",
      "Rozšířená nejistota",
      "Zákon šíření nejistot",
      "Zaokrouhlování výsledků"
    ],
    "summary": {
      "overview": "Přednáška vysvětluje rozdíl mezi chybou měření, korekcí a nejistotou měření a představuje ucelený postup vyhodnocení výsledků přímých i nepřímých měření. Rozebírá dělení chyb (náhodné, systematické, hrubé), pravděpodobnostní modely (normální a rovnoměrné rozdělení), vyhodnocení standardní nejistoty metodami typu A a B, Gaussův zákon šíření nejistot, stanovení rozšířené nejistoty i pravidla zaokrouhlování a korektního zápisu výsledku.",
      "sections": [
        {
          "heading": "1. Chyba, korekce a nejistota měření",
          "bullets": [
            "**Chyba měření (Δx)**: rozdíl mezi naměřenou a referenční hodnotou `Δx = x_m − x_ref`; může být kladná, záporná nebo nulová. Pokud známe systematickou složku chyby, provedeme korekci opačného znaménka (např. teploměr ukazuje `20,4 °C` při referenci `20,0 °C` → chyba `+0,4 °C`, korekce `−0,4 °C`).",
            "**Nejistota měření**: parametr vyjadřující rozptýlení hodnot, které lze na základě měření odůvodněně přisoudit měřené veličině. Nejistotu vyhodnocujeme vždy, a to i po korekci známých systematických vlivů (např. kvůli nejistotě samotného referenčního etalonu).",
            "**Proč nestačí samotná číselná hodnota**: nejistota umožňuje rozhodnout, zda se dva naměřené výsledky skutečně liší, nebo zda měřená hodnota vyhovuje požadovanému tolerančnímu limitu.",
            "**Úplný výsledek měření**: sestává z nejlepšího odhadu hodnoty veličiny, údaje o nejistotě (a způsobu jejího určení, resp. činiteli `k`) a příslušné fyzikální jednotky.",
            "**Oblasti využití v praxi**: výzkum (ověřování zákonů, fyzikální konstanty), realizace jednotek a primární etalony, kalibrace (návaznost), zkoušky měřidel, zkoušení a kontrola kvality, regulovaná (úřední) měření a technická či obchodní praxe (přejímací a garanční zkoušky)."
          ],
          "callout": {
            "type": "warning",
            "title": "Průměrování neodstraní systematický posun",
            "text": "Opakování a průměrování nezávislých měření za stabilních podmínek omezuje pouze náhodné kolísání. Stálou systematickou chybu nelze průměrováním odstranit – je nutné ji odhadnout porovnáním s etalonem a odstranit korekcí, kompenzací nebo seřízením měřidla."
          }
        },
        {
          "heading": "2. Zdroje a klasifikace chyb měření",
          "bullets": [
            "**Zdroje chyb podle původu**: chyby přístroje (nedokonalost konstrukce, opotřebení, stárnutí, posun nuly, změna citlivosti, omezené rozlišení), chyby instalace (nesprávné zapojení, umístění či nastavení), chyby metody (zjednodušený model, zanedbání zpětného vlivu měřidla), chyby pozorování (paralaxa při odečtu stupnice, nepozornost), vlivy prostředí (teplota, tlak, vlhkost, znečištění) a chyby vyhodnocení (chybný převod jednotek, předčasné zaokrouhlení, nevhodná interpolace či extrapolace).",
            "**Náhodné chyby**: projevují se nepředvídatelným kolísáním odečtů při opakovaném měření za stejných podmínek; souvisejí s pojmem **preciznost (precision)**. Omezujeme je průměrováním a jejich rozptýlení kolem průměru `x̄` popisuje výběrová směrodatná odchylka `s(x)`.",
            "**Systematické chyby**: při opakovaných měřeních zůstávají stálé nebo se mění předvídatelně; souvisejí s pojmem **pravdivost (trueness)**. Odhadujeme je porovnáním s referencí jako `e_syst = x̄ − x_ref` a omezujeme korekcí výsledku, kompenzací nebo seřízením měřidla.",
            "**Hrubé chyby (odlehlé hodnoty, outliers)**: vznikají např. chybným odečtem, překlepem při zápisu dat nebo poruchou přístroje. Podezřelou hodnotu nikdy nevyřazujeme automaticky – nejprve prověříme průběh měření a podmínky; statistické testy odlehlosti (např. Grubbsův test) používáme jen při splnění jejich předpokladů a příčinu vyřazení vždy zdůvodníme a zaznamenáme."
          ],
          "table": {
            "caption": "Srovnání druhů chyb měření podle jejich charakteru",
            "headers": [
              "Druh chyby",
              "Metrologický pojem",
              "Chování při opakování",
              "Způsob omezení / řešení"
            ],
            "rows": [
              [
                "Náhodná chyba",
                "Preciznost (precision)",
                "Nepředvídatelně kolísá kolem průměru",
                "Opakování měření, průměrování, vyhodnocení typu A"
              ],
              [
                "Systematická chyba",
                "Pravdivost (trueness)",
                "Stálá nebo předvídatelně se měnící",
                "Kalibrace vůči etalonu, korekce, kompenzace, seřízení"
              ],
              [
                "Hrubá chyba",
                "Odlehlé hodnoty (outliers)",
                "Výrazně vybočuje z ostatních odečtů",
                "Kontrola záznamu a podmínek, oprávněné vyřazení (např. Grubbsův test), opakování měření"
              ]
            ]
          }
        },
        {
          "heading": "3. Pravděpodobnost a modely rozdělení",
          "bullets": [
            "**Náhodný pokus, veličina a realizace**: opakované měření za stejných podmínek je náhodný pokus; předpis přiřazující výsledkům číslo je náhodná veličina `X` a konkrétní naměřená hodnota (např. `x_1 = 9,98 V`) je realizace `x_i`.",
            "**Diskrétní vs. spojitá veličina**: diskrétní nabývá konečně nebo spočetně mnoha hodnot s pravděpodobností `p_i = P(X = x_i)`. Spojitá nabývá libovolné hodnoty z intervalu; pro jednotlivý bod platí `P(X = x) = 0` a pravděpodobnost intervalu určujeme plochou pod hustotou pravděpodobnosti `f(x)` nebo rozdílem distribuční funkce `F(x) = P(X ≤ x)`: `P(a < X ≤ b) = ∫_a^b f(t) dt = F(b) − F(a)`.",
            "**Normální (Gaussovo) rozdělení**: symetrické rozdělení kolem střední hodnoty `μ` se směrodatnou odchylkou `σ` (rozptylem `σ²`). Podle centrální limitní věty dobře modeluje náhodnou chybu vzniklou součtem velkého počtu malých nezávislých příspěvků, z nichž žádný výrazně nepřevládá. Interval `μ ± 1σ` pokrývá `68,3 %`, `μ ± 2σ` pokrývá `95,5 %` a `μ ± 3σ` pokrývá `99,7 %` hodnot.",
            "**Rovnoměrné rozdělení**: konstantní hustota `f(x) = 1/(2a)` na intervalu `(μ − a, μ + a)` o celkové šířce `2a` (mimo interval nulová). Typicky modeluje zaokrouhlovací chybu či chybu rozlišení v mezích `±Δ/2` (`μ = 0`, `a = Δ/2`). Směrodatná odchylka je `σ = a / √3 = (2a) / √12` a pravděpodobnost výskytu v intervalu `μ ± 1σ` činí přibližně `57,7 %` (`≈ 58 %`)."
          ],
          "table": {
            "caption": "Porovnání normálního a rovnoměrného rozdělení pravděpodobnosti",
            "headers": [
              "Vlastnost",
              "Normální (Gaussovo) rozdělení",
              "Rovnoměrné rozdělení"
            ],
            "rows": [
              [
                "Definiční obor / parametry",
                "Celá reálná osa; poloha `μ`, rozptýlení `σ`",
                "Interval `(μ − a, μ + a)` o šířce `2a`"
              ],
              [
                "Hustota pravděpodobnosti f(x)",
                "`(1/(σ√(2π))) · exp(−(x − μ)²/(2σ²))`",
                "`1/(2a)` pro `|x − μ| ≤ a`, jinak `0`"
              ],
              [
                "Směrodatná odchylka σ",
                "Parametr rozdělení `σ` (odhad `s(x)`)",
                "`σ = a / √3 = (2a) / √12`"
              ],
              [
                "Pravděpodobnost v intervalu μ ± 1σ",
                "`68,3 %` (`±2σ`: `95,5 %`, `±3σ`: `99,7 %`)",
                "`57,7 %` (`≈ 58 %`)"
              ],
              [
                "Typické použití v metrologii",
                "Náhodné chyby, kalibrační nejistoty",
                "Zaokrouhlování, rozlišení měřidla, meze specifikace"
              ]
            ]
          }
        },
        {
          "heading": "4. Vyhodnocení standardních nejistot typu A a B",
          "bullets": [
            "**Kombinovaná standardní nejistota**: slučuje oba druhy příspěvků do jedné veličiny vztahem `u_c(x) = √(u_A²(x) + u_B²(x))`.",
            "**Metoda typu A (`u_A`)**: vyhodnocuje se statisticky z `n > 1` nezávislých, stejně přesných opakovaných měření za stejných podmínek. Nejprve určíme průměr `x̄ = (1/n)∑x_i`, poté výběrovou směrodatnou odchylku jednotlivých odečtů `s(x) = √(∑(x_i − x̄)² / (n − 1))` a následně standardní nejistotu průměru `u_A(x̄) = s(x)/√n = √(∑(x_k − x̄)² / (n(n − 1)))`.",
            "**Vliv počtu měření**: z malé série (např. `n = 5`) poznáme rozptýlení hodnot hůře, takže odhad nejistoty je méně spolehlivý a samotná volba `k = 2` u malého `n` nezaručuje 95% pokrytí.",
            "**Metoda typu B (`u_B`)**: vyhodnocuje nejistotu na základě všech dostupných nestatistických podkladů (přístroje, kalibrace, rozlišení, specifikace, okolní prostředí – teplota, tlak, vlhkost, elmag. pole, prašnost aj.). Jednotlivé nekorelované příspěvky se slučují kvadraticky: `u_B(x) = √(u_B²(z_1) + ... + u_B²(z_N))`.",
            "**Typ B z kalibračního certifikátu**: známe-li rozšířenou nejistotu `U` a činitel `k`, platí `u_B(z_j) = U / k`.",
            "**Typ B ze známých mezí odchylek `±Δz_j_max`**: `u_B,lim(z_j) = Δz_j_max / k`, kde pro normální rozdělení volíme `k = 2` nebo `3` a pro rovnoměrné rozdělení `k = √3`.",
            "**Typ B z rozlišení měřidla (`res`)**: analogové měřidlo má `res` rovno nejmenšímu dílku (nebo spolehlivě rozlišitelnému zlomku), digitální měřidlo má `res` rovno 1 kroku posledního místa (digit, LSB, count). Při předpokladu rovnoměrného rozdělení v mezích `±res/2` platí `u_B,res(x) = res/√12 = (res/2)/√3`.",
            "**Typ B ze specifikace přístroje**: u analogového přístroje s normalizovanou třídou přesnosti `TP` (`0,1; 0,2; 0,5; 1; 1,5; 2,5; 5` v % rozsahu) je `u_B,spec(x) = ((rozsah · TP)/100) / √3`. U digitálního přístroje s mezí chyby `p % z naměřené hodnoty + n digitů` platí `u_B,spec(x) = (p % z naměřené hodnoty + n digitů) / √3`."
          ],
          "callout": {
            "type": "exam",
            "title": "Pozor na nulový rozptyl a kolísání displeje",
            "text": "Pokud při opakovaném měření odečteme pokaždé stejnou hodnotu, vyjde sice nejistota typu A nulová (`u_A = 0`), ale nejistota z rozlišení měřidla `u_B,res` zůstává a musí se započítat! Naopak ani mírné kolísání posledního místa displeje samo o sobě nestačí k automatickému vynechání `u_B,res`."
          }
        },
        {
          "heading": "5. Nepřímá měření a zákon šíření nejistot",
          "bullets": [
            "**Přímé vs. nepřímé měření**: u přímého měření odečteme hodnotu přímo z měřidla; u nepřímého měření veličinu `Y` vypočítáme ze známé funkční závislosti `Y = f(X_1, X_2, ..., X_N)` z odhadů přímo měřených vstupů (`y = f(x_1, ..., x_N)`), např. objem válce `V = πd²h/4`.",
            "**Gaussův zákon šíření nejistot**: pro nekorelované vstupní veličiny určíme kombinovanou standardní nejistotu výstupu vztahem `u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²)`, kde `A_i = ∂f / ∂x_i` je parciální derivace (koeficient citlivosti) vyhodnocená v odhadech `x_i`.",
            "**Aproximační charakter zákona**: vztah vychází z Taylorovy aproximace prvního řádu, proto je pro nelineární funkce `f` přibližný. Obdobně se šíří i jednotlivé nekorelované zdroje typu B přes model `Y = f(Z_1, ..., Z_N)`.",
            "**Příklad součet a rozdíl veličin**: u součtu `z = x + y` (`(10 000 ± 1) Pa` a `(100 ± 5) Pa`) jsou citlivosti `+1` a `+1`, `u_c(z) = √(1² + 5²) ≈ 6 Pa`, takže `z = (10 100 ± 6) Pa` (`u_c,rel ≈ 0,06 %`). U rozdílu `z = x − y` (`(100 ± 2) Pa` a `(96 ± 2) Pa`) jsou citlivosti `+1` a `−1`, `u_c(z) = √(2² + (−2)²) = √8 ≈ 2,9 Pa`, tedy `z = (4,0 ± 2,9) Pa` (`u_c,rel ≈ 72,5 %`).",
            "**Příklad objem pingpongového míčku**: ze 7 měření průměru posuvným měřidlem (`Δ = 0,02 mm`) vyjde `d̄ = 37,7314286 mm`, `u_A(d) = 0,00594762 mm`, `u_B,res(d) = 0,02/√12 = 0,00577350 mm`, kombinovaně `u_c(d) = 0,008289 mm`. Pro `V = (1/6)πd³` je `∂V/∂d = (1/2)πd²`, tedy `u_c(V) = 18,53653 mm³` a výsledek `V = (28 126 ± 19) mm³` (`u_c,rel ≈ 0,066 %`)."
          ],
          "callout": {
            "type": "warning",
            "title": "Zrádnost rozdílu dvou blízkých hodnot",
            "text": "Při odčítání dvou podobně velkých hodnot (`z = x − y`) se absolutní nejistoty obou vstupů kvadraticky sčítají (`√(u²(x) + u²(y))`), zatímco samotný výsledek `z` se zmenšuje. Relativní nejistota rozdílu proto může dramaticky vzrůst (v přednáškovém příkladu na `72,5 %`)."
          }
        },
        {
          "heading": "6. Rozšířená nejistota, zaokrouhlování a zápis výsledku",
          "bullets": [
            "**Rozšířená nejistota (`U`)**: v praxi chceme vyšší úroveň pokrytí než u jedné standardní nejistoty, proto definujeme `U = k · u_c(x)`. Činitel rozšíření `k` musíme u výsledku vždy uvést; pro normální rozdělení odpovídá `k = 1 → 68,3 %`, `k = 2 → 95,5 %`, `k = 3 → 99,7 %`.",
            "**Relativní nejistota**: je bezrozměrná a vyjadřuje poměr nejistoty k absolutní hodnotě odhadu: `u_c,rel(x) = u_c(x)/|x|` a `U_rel = U/|x|` (často v `%`). Pro `x = 0` ji nelze definovat; přepočet vychází z již zaokrouhlené hodnoty `U` a nemění `k` ani pravděpodobnost pokrytí.",
            "**Platné číslice**: počítáme je od první nenulové číslice zleva; úvodní nuly nepočítáme, nuly mezi platnými číslicemi a koncové nuly za desetinnou čárkou počítáme; mocnina `10^n` počet platných číslic nemění (např. `1,00 × 10⁵` má 3 platné číslice).",
            "**Pravidla zaokrouhlování**: v mezivýpočtech ponecháváme více číslic a zaokrouhlujeme až konečnou nejistotu, a to **vždy nahoru**. Je-li první platná číslice nejistoty **1 nebo 2**, ponecháme **dvě** platné číslice (např. `0,0111 → 0,012`, `1,257 → 1,3`). Je-li první platná číslice **3 až 9**, ponecháme **jednu** platnou číslici (např. `0,0038342 → 0,004`, `34,1 → 4 × 10¹`). Odhad hodnoty pak zaokrouhlíme na **stejné desetinné místo (řád)** jako `U` a případné koncové nuly zachováme (např. `21,800 ± 0,004`).",
            "**Korektní zápis výsledku**: např. `l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %` nebo `l = 2,35 mm ± 0,15 mm`. Chybné je vynechání závorek a jednotky u odhadu (`2,35 ± 0,15 mm`), míchání absolutní hodnoty a bezrozměrného podílu (`2,35 mm ± 0,6`), nebo neuvedení, zda jde o `u` či `U` a jaké je `k`."
          ],
          "table": {
            "caption": "Příklady zaokrouhlování nejistot (nahoru) a zápisu výsledku",
            "headers": [
              "Vypočtená nejistota",
              "První platná číslice",
              "Počet platných číslic",
              "Zaokrouhlená nejistota"
            ],
            "rows": [
              [
                "`0,0111`",
                "`1` (skupina 1–2)",
                "2 platné číslice",
                "`0,012` (`1,2 × 10⁻²`)"
              ],
              [
                "`1,257`",
                "`1` (skupina 1–2)",
                "2 platné číslice",
                "`1,3`"
              ],
              [
                "`1715`",
                "`1` (skupina 1–2)",
                "2 platné číslice",
                "`1,8 × 10³`"
              ],
              [
                "`0,0038342`",
                "`3` (skupina 3–9)",
                "1 platná číslice",
                "`0,004`"
              ],
              [
                "`0,0572`",
                "`5` (skupina 3–9)",
                "1 platná číslice",
                "`0,06` (`6 × 10⁻²`)"
              ],
              [
                "`34,1`",
                "`3` (skupina 3–9)",
                "1 platná číslice",
                "`4 × 10¹`"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Tříkrokový postup zaokrouhlení",
            "text": "(1) V mezivýpočtech nikdy nezaokrouhluj. (2) Nejprve zaokrouhli konečnou nejistotu nahoru podle pravidla 1–2 (dvě platné číslice) nebo 3–9 (jedna platná číslice). (3) Nakonec zaokrouhli samotný odhad měřené hodnoty na stejné desetinné místo jako nejistotu a dopiš jednotku a `k`."
          }
        },
        {
          "heading": "7. Pracovní postup vyhodnocení a souhrn normativních zdrojů",
          "bullets": [
            "**Pět kroků vyhodnocení nejistoty (str. 38)**: (1) identifikace všech zdrojů nejistoty (přístroj, metoda, prostředí, obsluha), (2) určení standardní nejistoty každého zdroje (typ A z opakovaných měření, typ B z kalibrace, specifikace, rozlišení apod.), (3) posouzení korelací (vzájemných závislostí), (4) sestavení matematického modelu měření `Y = f(Z_1, ..., Z_N)` a (5) aplikace zákona šíření nejistot, rozšíření pomocí `k` a správné zaokrouhlení.",
            "**Kontrolní úlohy z přednášky**: 5 měření délky → `X = (10,10 ± 0,07) mm, k = 2`; 10 měření délky (průměr a `u_A`) → `L = (5,300 ± 0,006) mm`; objem válečku (`d = (5,000 ± 0,002) cm`, `h = (25,00 ± 0,01) cm`, `P = 95 %`) → `V = (490,9 ± 0,4) cm³` (pro neovlivnění výsledku nutno dosadit `π` min. na 4 des. místa, tj. `3,1415`, `u(π) = 0,000125`); průřez drátu (`d = (1,26 ± 0,02) mm`) → `S = (1,247 ± 0,040) mm² = 1,247 mm² ± 3,2 %`.",
            "**Klíčové mezinárodní dokumenty**: metodika vychází z dokumentů **JCGM 100:2008 (GUM)** a jeho novějších částí **JCGM GUM-1:2023** (úvod) a **JCGM GUM-6:2020** (tvorba měřicích modelů), slovníku metrologie **JCGM 200:2012 (VIM, 3. vydání)** a kalibračního předpisu **EA-4/02 M:2022**."
          ]
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "**Chyba `Δx = x_m − x_ref`** popisuje odchylku od reference (lze ji korigovat opačným znaménkem); **nejistota** zůstává i po korekci a udává rozptýlení přisouzené veličině.",
        "**Průměrování** potlačuje pouze náhodné kolísání (`u_A = s(x)/√n`), ale **neodstraní** stálou systematickou chybu.",
        "**Typ A** = statistika z opakovaných měření (`n > 1`); **Typ B** = kalibrace (`U/k`), meze (`Δz_max/k`), rozlišení (`res/√12`) a specifikace přístroje (`TP` či `% + digity` děleno `√3`).",
        "**Při stejných opakovaných odečtech** je `u_A = 0`, ale nejistota z rozlišení `u_B,res = res/√12` **vždy zůstává**.",
        "**Zákon šíření nejistot** pro nekorelované vstupy: `u_c(y) ≈ √(∑((∂f/∂x_i)·u(x_i))²)` – pozor na rozdíl blízkých hodnot (`z = x − y`), kde relativní nejistota dramaticky roste.",
        "**Rozšířená nejistota `U = k · u_c`**: pro normální rozdělení `k = 1` (68,3 %), `k = 2` (95,5 %), `k = 3` (99,7 %); u malého `n` samotné `k = 2` nezaručuje 95 % pokrytí.",
        "**Zaokrouhlování nejistoty**: vždy **nahoru**; první platná číslice `1` nebo `2` → **2 platné číslice**; `3` až `9` → **1 platná číslice**; hodnotu pak zarovnat na stejné desetinné místo."
      ],
      "keyNumbers": [
        {
          "label": "Pokrytí normálního rozdělení (k = 1, 2, 3)",
          "value": "68,3 % / 95,5 % / 99,7 %",
          "note": "Pro intervaly μ ± 1σ, μ ± 2σ, μ ± 3σ"
        },
        {
          "label": "Pokrytí rovnoměrného rozdělení (±1σ)",
          "value": "57,7 % (≈ 58 %)",
          "note": "Kde σ = a / √3 pro interval (μ − a, μ + a)"
        },
        {
          "label": "Dělitel pro rozlišení měřidla (res)",
          "value": "√12 (≈ 3,464)",
          "note": "Rovnoměrná chyba v mezích ±res/2: u_B,res = res / √12"
        },
        {
          "label": "Normalizované třídy přesnosti (TP)",
          "value": "0,1; 0,2; 0,5; 1; 1,5; 2,5; 5",
          "note": "Udávají mez chyby analogového přístroje v % rozsahu"
        },
        {
          "label": "Pravidlo zaokrouhlení nejistoty",
          "value": "1–2 → 2 číslice; 3–9 → 1 číslice",
          "note": "Nejistotu zaokrouhlujeme vždy nahoru až na konci výpočtu"
        },
        {
          "label": "Relativní nejistota rozdílu (příklad)",
          "value": "72,5 %",
          "note": "z = (100 ± 2) − (96 ± 2) = (4,0 ± 2,9) Pa"
        },
        {
          "label": "Požadovaná přesnost π (úloha váleček)",
          "value": "min. 4 des. místa (3,1415)",
          "note": "Aby u(π) = 0,000125 neovlivnilo V = (490,9 ± 0,4) cm³"
        },
        {
          "label": "Příklad objem pingpongového míčku",
          "value": "V = (28 126 ± 19) mm³",
          "note": "u_c,rel(V) ≈ 0,066 % ze 7 měření d a res = 0,02 mm"
        }
      ],
      "formulas": [
        {
          "name": "Chyba měření a odhad systematické chyby",
          "formula": "Δx = x_m − x_ref;  e_syst = x̄ − x_ref",
          "units": "jednotka měřené veličiny",
          "note": "Korekce má opačné znaménko než chyba (−Δx).",
          "symbols": [
            {
              "sym": "Δx",
              "meaning": "chyba měření",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "x_m",
              "meaning": "naměřená hodnota",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "x_ref",
              "meaning": "referenční hodnota (etalon)",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "e_syst",
              "meaning": "odhad systematické chyby z průměru odečtů",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Standardní nejistota typu A (nejistota průměru)",
          "formula": "s(x) = √(∑(x_i − x̄)² / (n − 1));  u_A(x̄) = s(x) / √n",
          "units": "jednotka měřené veličiny",
          "note": "Platí pro n > 1 nezávislých, stejně přesných odečtů za stejných podmínek.",
          "symbols": [
            {
              "sym": "s(x)",
              "meaning": "výběrová směrodatná odchylka odečtů",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "x_i",
              "meaning": "i-tý odečet (realizovaná hodnota)",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "x̄",
              "meaning": "aritmetický průměr odečtů",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "n",
              "meaning": "počet opakovaných měření",
              "unit": "bezrozměrné"
            },
            {
              "sym": "u_A(x̄)",
              "meaning": "standardní nejistota aritmetického průměru",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Nejistota typu B z rozlišení měřidla",
          "formula": "u_B,res(x) = res / √12 = (res / 2) / √3",
          "units": "jednotka měřené veličiny",
          "note": "Předpokládá rovnoměrné rozdělení chyby odečtu v mezích ±res/2.",
          "symbols": [
            {
              "sym": "u_B,res(x)",
              "meaning": "standardní nejistota z rozlišení",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "res",
              "meaning": "krok rozlišení při odečtu (dílek nebo 1 digit/LSB)",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Nejistota typu B ze specifikace přístroje",
          "formula": "analog: u_B,spec = ((rozsah · TP) / 100) / √3;  digitální: u_B,spec = (p % z hodnoty + n digitů) / √3",
          "units": "jednotka měřené veličiny",
          "note": "TP je třída přesnosti v % rozsahu; obě meze se dělí √3 (rovnoměrné rozdělení).",
          "symbols": [
            {
              "sym": "u_B,spec",
              "meaning": "standardní nejistota ze specifikace výrobce",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "TP",
              "meaning": "třída přesnosti analogového přístroje",
              "unit": "%"
            },
            {
              "sym": "p",
              "meaning": "procentní složka chyby digitálního přístroje",
              "unit": "%"
            },
            {
              "sym": "n",
              "meaning": "počet digitů (LSB, counts)",
              "unit": "bezrozměrné"
            }
          ]
        },
        {
          "name": "Kombinovaná standardní nejistota",
          "formula": "u_c(x) = √(u_A²(x) + u_B²(x))",
          "units": "jednotka měřené veličiny",
          "note": "Slučuje statistické příspěvky typu A a nestatistické příspěvky typu B.",
          "symbols": [
            {
              "sym": "u_c(x)",
              "meaning": "kombinovaná standardní nejistota",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "u_A(x)",
              "meaning": "standardní nejistota vyhodnocená metodou A",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "u_B(x)",
              "meaning": "standardní nejistota vyhodnocená metodou B",
              "unit": "jednotka veličiny"
            }
          ]
        },
        {
          "name": "Gaussův zákon šíření nejistot (nepřímá měření)",
          "formula": "u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²),  kde A_i = ∂f / ∂x_i",
          "units": "jednotka výstupní veličiny Y",
          "note": "Platí pro nekorelované vstupy; vychází z Taylorovy aproximace 1. řádu.",
          "symbols": [
            {
              "sym": "u_c(y)",
              "meaning": "kombinovaná standardní nejistota odhadu y",
              "unit": "jednotka Y"
            },
            {
              "sym": "A_i",
              "meaning": "koeficient citlivosti i-tého vstupu (parciální derivace)",
              "unit": "jednotka Y / jednotka X_i"
            },
            {
              "sym": "u(x_i)",
              "meaning": "standardní nejistota odhadu i-tého vstupu",
              "unit": "jednotka X_i"
            }
          ]
        },
        {
          "name": "Rozšířená a relativní nejistota",
          "formula": "U = k · u_c(x);  U_rel = U / |x|  (u_c,rel = u_c / |x|)",
          "units": "U: jednotka veličiny; U_rel: bezrozměrná nebo %",
          "note": "Pro x = 0 relativní nejistotu nedefinujeme; U_rel počítáme ze zaokrouhleného U.",
          "symbols": [
            {
              "sym": "U",
              "meaning": "rozšířená nejistota",
              "unit": "jednotka veličiny"
            },
            {
              "sym": "k",
              "meaning": "činitel (koeficient) rozšíření",
              "unit": "bezrozměrné"
            },
            {
              "sym": "U_rel",
              "meaning": "relativní rozšířená nejistota",
              "unit": "bezrozměrné / %"
            },
            {
              "sym": "x",
              "meaning": "odhad hodnoty měřené veličiny",
              "unit": "jednotka veličiny"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Nejistota „1–2 bere 2, 3–9 bere 1“ a VŽDY nahoru**: začíná-li zaokrouhlovaná nejistota jedničkou nebo dvojkou, necháš dvě platné číslice; začíná-li trojkou až devítkou, necháš jen jednu – a zaokrouhluješ vždy směrem nahoru.",
        "**„Rozlišení děl dvanáctkou v odmocnině“**: pro krok `res` platí `u_B,res = res / √12` (protože polovina kroku `res/2` se dělí `√3` a `2·√3 = √12`).",
        "**„Dělit √n patří k průměru, dělit (n−1) k rozptylu“**: `s(x)` má ve jmenovateli `n − 1`, zatímco nejistota průměru `u_A(x̄)` jej ještě vydělí `√n`.",
        "**„Pravda vs. Preciznost“**: **Trueness (pravdivost)** hlídá systematickou chybu (střed terče), **Precision (preciznost)** hlídá náhodnou chybu (shluk bodů u sebe)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání vyhodnocení nejistot typu A a typu B",
        "headers": [
          "Kritérium",
          "Vyhodnocení typu A (u_A)",
          "Vyhodnocení typu B (u_B)"
        ],
        "rows": [
          [
            "Zdroj informací",
            "Statistická analýza řady opakovaných měření",
            "Kalibrační certifikát, dokumentace výrobce, rozlišení, známé meze, fyzikální podklady"
          ],
          [
            "Typický výpočet",
            "`u_A(x̄) = s(x) / √n` (`n > 1`)",
            "`U/k`, `Δz_max/k`, `res/√12`, `((rozsah·TP)/100)/√3`"
          ],
          [
            "Model rozdělení",
            "Výběrová statistika (často normální aproximace při velkém `n`)",
            "Podle zdroje: nejčastěji rovnoměrné (`√3`) nebo normální (`k = 2` či `3`)"
          ],
          [
            "Co se stane při stejných odečtech",
            "Vyjde nulová (`u_A = 0`)",
            "Zůstává nenulová (např. `u_B,res` z rozlišení, kalibrace)"
          ],
          [
            "Slučování do kombinované nejistoty",
            "Kvadratický součet `u_c = √(u_A² + u_B²)`",
            "Kvadratický součet všech nekorelovaných složek `√(∑u_B²(z_j))`"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-03-oq-1",
        "difficulty": "zaklad",
        "question": "Jaký je zásadní rozdíl mezi chybou měření a nejistotou měření? Uveďte příklad korekce a vysvětlete, proč po ní nejistota nemizí.",
        "hint": "Vzpomeňte si na porovnání teploměru s referencí na začátku přednášky.",
        "answer": "Chyba měření je konkrétní rozdíl mezi naměřenou a referenční hodnotou (`Δx = x_m − x_ref`), který může být kladný, záporný nebo nulový. Nejistota měření naproti tomu vyjadřuje rozptýlení hodnot, které lze naměřené veličině odůvodněně přisoudit. Například pokud teploměr ukazuje `20,4 °C` při referenční teplotě `20,0 °C`, je chyba `+0,4 °C` a korekce `−0,4 °C`; i po aplikaci korekce však zůstává nejistota, například v důsledku nejistoty samotného referenčního etalonu a rozlišení měřidla.",
        "keyTerms": [
          "chyba měření",
          "nejistota měření",
          "korekce",
          "referenční hodnota"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-2",
        "difficulty": "zaklad",
        "question": "Porovnejte náhodné, systematické a hrubé chyby a vysvětlete, jakým způsobem jednotlivé druhy chyb v praxi omezujeme nebo řešíme.",
        "hint": "Zaměřte se na pojmy preciznost, pravdivost, průměrování, kalibraci a zacházení s odlehlými hodnotami.",
        "answer": "Náhodné chyby (spojené s precizností) způsobují nepředvídatelné kolísání odečtů při opakování za stejných podmínek; omezujeme je opakováním a průměrováním měření a vyhodnocujeme je metodou typu A. Systematické chyby (spojené s pravdivostí) zůstávají stálé nebo se mění předvídatelně; nelze je odstranit průměrováním, ale odhadujeme je porovnáním s etalonem (`e_syst = x̄ − x_ref`) a omezujeme korekcí, kompenzací či seřízením. Hrubé chyby (odlehlé hodnoty) vznikají např. chybným odečtem či poruchou; podezřelou hodnotu nevyřazujeme automaticky, ale prověříme podmínky měření, případně použijeme statistický test (např. Grubbsův) při splnění předpokladů a každé vyřazení řádně zdůvodníme.",
        "keyTerms": [
          "náhodná chyba",
          "systematická chyba",
          "hrubá chyba",
          "preciznost",
          "pravdivost"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-3",
        "difficulty": "zaklad",
        "question": "Jaký je rozdíl mezi výběrovou směrodatnou odchylkou jednotlivých odečtů `s(x)` a standardní nejistotou aritmetického průměru `u_A(x̄)`?",
        "hint": "Porovnejte jejich vzorce a fyzikální význam u opakovaných měření.",
        "answer": "Výběrová směrodatná odchylka `s(x) = √(∑(x_i − x̄)²/(n − 1))` popisuje, jak moc jsou jednotlivé naměřené odečty rozptýlené kolem svého průměru. Standardní nejistota aritmetického průměru `u_A(x̄) = s(x)/√n` vyjadřuje nejistotu samotného odhadu střední hodnoty (průměru) získaného z `n > 1` nezávislých opakovaných měření. S rostoucím počtem měření `n` tak `u_A(x̄)` klesá úměrně `1/√n`, zatímco `s(x)` konverguje ke skutečné směrodatné odchylce měření.",
        "keyTerms": [
          "směrodatná odchylka",
          "nejistota typu A",
          "aritmetický průměr",
          "počet měření"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-4",
        "difficulty": "zkouska",
        "question": "Jak vyhodnotíme standardní nejistotu typu B ze specifikace analogového a digitálního měřicího přístroje? Uveďte oba vztahy a význam proměnných.",
        "hint": "Analogové měřidlo používá třídu přesnosti TP a rozsah, digitální procento z naměřené hodnoty a počet digitů.",
        "answer": "U analogového měřicího přístroje udává třída přesnosti `TP` mez chyby v procentech rozsahu přístroje; při předpokladu rovnoměrného rozdělení určíme standardní nejistotu jako `u_B,spec(x) = ((rozsah přístroje · TP)/100) / √3`. U digitálního přístroje udává výrobce mez chyby ve tvaru `p % z naměřené hodnoty + n digitů` (kde `n` je násobek rozlišovací schopnosti – LSB/counts); standardní nejistota pak činí `u_B,spec(x) = (p % z naměřené hodnoty + n digitů) / √3`. V obou případech je mezní chyba vydělena číslem `√3` odpovídajícím rovnoměrnému rozdělení.",
        "keyTerms": [
          "třída přesnosti",
          "digitální měřidlo",
          "digit (LSB)",
          "nejistota typu B"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-5",
        "difficulty": "chytak",
        "question": "Při pěti opakovaných měřeních digitálním měřidlem s rozlišením `0,01 mm` jsme pokaždé odečetli stejnou hodnotu `12,34 mm`. Je standardní nejistota měření nulová? Zdůvodněte.",
        "hint": "Zamyslete se nad složkami typu A a typu B pro rozlišení měřidla.",
        "answer": "Ne, standardní nejistota není nulová. Protože jsou všechny odečty shodné, vyjde sice statistická složka typu A nulová (`u_A = 0`), ale konečné rozlišení měřidla `res = 0,01 mm` stále vnáší zaokrouhlovací nejistotu typu B v mezích `±res/2`. Její velikost určíme pomocí rovnoměrného rozdělení jako `u_B,res = res/√12 ≈ 0,00289 mm` (a navíc mohou přistupovat další složky typu B ze specifikace nebo kalibrace přístroje).",
        "keyTerms": [
          "rozlišení měřidla",
          "stejné odečty",
          "rovnoměrné rozdělení",
          "u_B,res"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-6",
        "difficulty": "zkouska",
        "question": "Vysvětlete Gaussův zákon šíření nejistot pro nepřímá měření, jeho předpoklady a význam koeficientů citlivosti.",
        "hint": "Jak souvisí koeficienty citlivosti s derivací modelu a z jaké aproximace vztah vychází?",
        "answer": "U nepřímého měření `Y = f(X_1, ..., X_N)` s nekorelovanými vstupními veličinami vypočítáme kombinovanou standardní nejistotu odhadu `y` vztahem `u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²)`. Koeficient citlivosti `A_i = ∂f / ∂x_i` (parciální derivace vyhodnocená v odhadech `x_i`) vyjadřuje, jak silně se změna či nejistota daného vstupu promítne do výstupní veličiny `y`. Zákon vychází z Taylorovy aproximace prvního řádu, takže pro nelineární modely je výsledek pouze přibližný.",
        "keyTerms": [
          "nepřímé měření",
          "zákon šíření nejistot",
          "koeficient citlivosti",
          "Taylorova aproximace"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-7",
        "difficulty": "chytak",
        "question": "Proč má rozdíl dvou blízkých veličin se stejnou absolutní nejistotou (např. `x = (100 ± 2) Pa` a `y = (96 ± 2) Pa`) tak vysokou relativní nejistotu? Uveďte přesný výpočet z přednášky.",
        "hint": "Jak se sčítají nejistoty při odčítání a čím se dělí při výpočtu relativní nejistoty?",
        "answer": "Pro model `z = x − y` jsou koeficienty citlivosti `A_x = +1` a `A_y = −1`. Proto se absolutní nejistoty vstupů v zákoně šíření nejistot umocní a sečtou: `u_c(z) = √((1·2)² + (−1·2)²) = √8 ≈ 2,9 Pa` (po zaokrouhlení nahoru). Zatímco absolutní nejistota vzrostla na `2,9 Pa`, samotný rozdíl veličin klesl na `z = 100 − 96 = 4 Pa`. Relativní standardní nejistota pak činí `u_c,rel(z) = 2,9 / 4 ≈ 72,5 %`, což ukazuje na zásadní ztrátu relativní přesnosti při odečítání blízkých hodnot.",
        "keyTerms": [
          "rozdíl veličin",
          "relativní nejistota",
          "koeficient citlivosti",
          "kvadratický součet"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 45,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-8",
        "difficulty": "zkouska",
        "question": "Popište pravidla pro správné zaokrouhlování konečné nejistoty a naměřené hodnoty a uveďte postup na příkladu `x̄ = 21,0876212` a `U = 0,0038342`.",
        "hint": "Rozlišujte, zda je první platná číslice nejistoty 1–2 nebo 3–9, a jakým směrem se nejistota zaokrouhluje.",
        "answer": "V mezivýpočtech ponecháváme více číslic a zaokrouhlujeme až konečnou nejistotu, a to vždy směrem nahoru na jednu nebo maximálně dvě platné číslice. Je-li první platná číslice nejistoty `1` nebo `2`, ponecháme dvě platné číslice; je-li `3` až `9`, ponecháme jednu platnou číslici. U hodnoty `U = 0,0038342` je první platná číslice `3`, proto ponecháme jednu platnou číslici a zaokrouhlíme nahoru na `U = 0,004` (tisíciny). Poté zaokrouhlíme odhad hodnoty na stejné desetinné místo (tisíciny), tedy `x̄ = 21,088`, a zapíšeme `21,088 ± 0,004` (s jednotkou a `k`).",
        "keyTerms": [
          "zaokrouhlování nahoru",
          "platné číslice",
          "desetinné místo",
          "mezivýpočty"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-9",
        "difficulty": "chytak",
        "question": "V příkladu z přednášky bylo provedeno 5 měření délky a rozšířená nejistota byla vypočtena pomocí `k = 2`. Proč u takto malého počtu měření nelze volbu `k = 2` automaticky spojovat s 95% pravděpodobností pokrytí?",
        "hint": "Jak souvisí spolehlivost odhadu rozptýlení hodnot s počtem měření v sérii?",
        "answer": "Hodnota `k = 2` odpovídá přibližně 95,5% pokrytí pouze za předpokladu normálního rozdělení se známou směrodatnou odchylkou. Z malé série pouhých 5 měření však rozptýlení hodnot poznáme méně přesně, takže vypočtený odhad standardní nejistoty `u_A` je méně spolehlivý (má vyšší nejistotu odhadu). K určení intervalu s garantovaným 95% pokrytím u malého `n` je proto nutné zohlednit rozdělení odhadu a malý počet měření (např. volbou většího koeficientu dle Studentova t-rozdělení).",
        "keyTerms": [
          "činitel rozšíření k",
          "pravděpodobnost pokrytí",
          "malý počet měření",
          "normální rozdělení"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-oq-10",
        "difficulty": "zkouska",
        "question": "Jaký je postup při zápisu výsledku měření s rozšířenou nejistotou a kterých častých chyb v zápisu se musíme vyvarovat?",
        "hint": "Zkontrolujte závorky, jednotky, rozlišení standardní a rozšířené nejistoty a míchání relativní hodnoty.",
        "answer": "Doporučený úplný zápis uvádí odhad i rozšířenou nejistotu ve stejném řádu, se společnou jednotkou za závorkou, činitelem rozšíření `k` a případně přibližným pokrytím, např. `l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %` (případně `l = 2,35 mm ± 0,15 mm`). Častými chybami jsou zápisy bez závorek a jednotky u odhadu (`2,35 ± 0,15 mm`), sčítání rozměrové hodnoty s bezrozměrnou relativní nejistotou (`2,35 mm ± 0,6` bez znaku `%`) nebo opomenutí informace, zda jde o standardní (`u`) či rozšířenou (`U`) nejistotu a s jakým `k`.",
        "keyTerms": [
          "zápis výsledku",
          "rozšířená nejistota",
          "činitel rozšíření",
          "jednotka"
        ],
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 42,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-03-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak je definována chyba měření Δx při porovnání naměřené hodnoty x_m s referenční hodnotou x_ref?",
        "options": [
          "Δx = x_m − x_ref",
          "Δx = x_ref − x_m",
          "Δx = |x_m − x_ref| / x_ref",
          "Δx = (x_m + x_ref) / 2"
        ],
        "correct": 0,
        "explanation": "Chyba měření je definována jako rozdíl naměřené a referenční hodnoty Δx = x_m − x_ref; může být kladná, záporná nebo nulová.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Teploměr naměřil 20,4 °C při referenční teplotě 20,0 °C. Jaká je chyba a jaká korekce výsledku?",
        "options": [
          "Chyba −0,4 °C, korekce +0,4 °C",
          "Chyba +0,4 °C, korekce −0,4 °C",
          "Chyba +0,4 °C, korekce +0,4 °C",
          "Chyba 0,4 °C, nejistota je po korekci nulová"
        ],
        "correct": 1,
        "explanation": "Δx = 20,4 − 20,0 = +0,4 °C; korekce má opačné znaménko (−0,4 °C). I po korekci zůstává nejistota (např. z nejistoty reference).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který z následujících jevů patří mezi chyby instalace (nikoli vlastní konstrukce měřidla)?",
        "options": [
          "Opotřebení a stárnutí měřidla",
          "Paralaxa při odečtu stupnice ze strany",
          "Nesprávné zapojení, umístění nebo nastavení měřidla při konkrétním měření",
          "Předčasné zaokrouhlení během výpočtu"
        ],
        "correct": 2,
        "explanation": "Chyby instalace jsou způsobeny způsobem zapojení, umístění nebo nastavení měřidla při měření, nikoli jeho konstrukcí.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-4",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "S jakým metrologickým pojmem souvisejí systematické chyby měření?",
        "options": [
          "Preciznost (precision)",
          "Odlehlé hodnoty (outliers)",
          "Rozlišovací schopnost",
          "Pravdivost (trueness)"
        ],
        "correct": 3,
        "explanation": "Náhodné chyby souvisejí s precizností (precision), systematické chyby s pravdivostí (trueness) a hrubé chyby s odlehlými hodnotami (outliers).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-5",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká pravděpodobnost přísluší jednotlivému konkrétnímu bodu P(X = x) u spojité náhodné veličiny?",
        "options": [
          "P(X = x) = 0",
          "P(X = x) = f(x)",
          "P(X = x) = 1",
          "P(X = x) = F(x)"
        ],
        "correct": 0,
        "explanation": "U spojité náhodné veličiny je pravděpodobnost jedné konkrétní hodnoty nulová P(X = x) = 0; nenulová je pouze pravděpodobnost intervalu P(a < X ≤ b).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-6",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik procent hodnot normálního rozdělení leží přibližně v intervalu (μ − 2σ, μ + 2σ)?",
        "options": [
          "57,7 %",
          "95,5 %",
          "68,3 %",
          "99,7 %"
        ],
        "correct": 1,
        "explanation": "Pro normální rozdělení pokrývá ±1σ přibližně 68,3 %, ±2σ přibližně 95,5 % a ±3σ přibližně 99,7 % hodnot.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je směrodatná odchylka σ spojitého rovnoměrného rozdělení na intervalu (μ − a, μ + a)?",
        "options": [
          "σ = a / 2",
          "σ = a / √2",
          "σ = a / √3",
          "σ = 2a / √3"
        ],
        "correct": 2,
        "explanation": "Směrodatná odchylka rovnoměrného rozdělení na intervalu o poloviční šířce a je σ = (2a)/√12 = a/√3.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou pravděpodobnost má rovnoměrně rozdělená veličina v intervalu (μ − σ, μ + σ)?",
        "options": [
          "68,3 %",
          "95,5 %",
          "50,0 %",
          "57,7 % (≈ 58 %)"
        ],
        "correct": 3,
        "explanation": "Na rozdíl od normálního rozdělení (68,3 %) je u rovnoměrného rozdělení pravděpodobnost odchylky do ±1σ rovna 1/√3 ≈ 57,7 % (≈ 58 %).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak vypočteme kombinovanou standardní nejistotu u_c(x) ze složek u_A(x) a u_B(x)?",
        "options": [
          "u_c(x) = √(u_A²(x) + u_B²(x))",
          "u_c(x) = u_A(x) + u_B(x)",
          "u_c(x) = (u_A(x) + u_B(x)) / 2",
          "u_c(x) = max(u_A(x), u_B(x))"
        ],
        "correct": 0,
        "explanation": "Kombinovaná standardní nejistota vzniká kvadratickým sloučením příspěvků typu A a typu B: u_c(x) = √(u_A²(x) + u_B²(x)).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-10",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak určíme standardní nejistotu typu B zdroje Z_j, máme-li v kalibračním certifikátu uvedenou rozšířenou nejistotu U a koeficient k?",
        "options": [
          "u_B(z_j) = U · k",
          "u_B(z_j) = U / k",
          "u_B(z_j) = U / √12",
          "u_B(z_j) = U / √3"
        ],
        "correct": 1,
        "explanation": "Protože v certifikátu je uvedena rozšířená nejistota U = k · u_B, získáme standardní nejistotu vydělením činitelem rozšíření: u_B(z_j) = U / k.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Digitální multimetr má na zvoleném rozsahu krok rozlišení res = 0,01 V. Jaká je standardní nejistota typu B z rozlišení u_B,res?",
        "options": [
          "0,01 / 2 = 0,005 V",
          "0,01 / √3 ≈ 0,00577 V",
          "0,01 / √12 ≈ 0,00289 V",
          "0,01 / √2 ≈ 0,00707 V"
        ],
        "correct": 2,
        "explanation": "Chyba rozlišení je v mezích ±res/2 s rovnoměrným rozdělením, proto u_B,res = (res/2)/√3 = res/√12 = 0,01/√12 ≈ 0,00289 V.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Analogový voltmetr s rozsahem 100 V má třídu přesnosti TP = 1,5. Jaká je standardní nejistota typu B ze specifikace přístroje u_B,spec?",
        "options": [
          "1,5 V",
          "1,5 / 2 = 0,75 V",
          "1,5 / √12 ≈ 0,433 V",
          "((100 · 1,5) / 100) / √3 = 1,5 / √3 ≈ 0,866 V"
        ],
        "correct": 3,
        "explanation": "Mez chyby analogového přístroje je (rozsah · TP) / 100 = 1,5 V; pro standardní nejistotu dělíme √3: 1,5 / √3 ≈ 0,866 V.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-13",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jaký je koeficient citlivosti A_d = ∂V / ∂d pro objem koule V(d) = (1/6)·π·d³?",
        "options": [
          "(1/2) · π · d²",
          "(1/6) · π · d²",
          "π · d²",
          "(1/3) · π · d³"
        ],
        "correct": 0,
        "explanation": "Derivací V(d) = (1/6)·π·d³ podle průměru d dostaneme ∂V/∂d = (3/6)·π·d² = (1/2)·π·d² (jak je použito i v příkladu pingpongového míčku).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 47,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-14",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik platných číslic má zápis 0,0100?",
        "options": [
          "2 platné číslice",
          "3 platné číslice",
          "4 platné číslice",
          "5 platných číslic"
        ],
        "correct": 1,
        "explanation": "Úvodní nuly (0,0) se nepočítají; začínáme první nenulovou číslicí zleva (1) a koncové nuly za desetinnou čárkou počítáme – celkem tedy 3 platné číslice (1, 0, 0).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak správně zaokrouhlíme vypočtenou nejistotu 0,0111 podle pravidel uvedených v přednášce?",
        "options": [
          "0,01",
          "0,02",
          "0,012",
          "0,011"
        ],
        "correct": 2,
        "explanation": "První platná číslice je 1 (patří do skupiny 1–2), proto ponecháme dvě platné číslice a zaokrouhlíme nahoru: 0,0111 → 0,012.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak správně zaokrouhlíme vypočtenou nejistotu 34,1 podle pravidel uvedených v přednášce?",
        "options": [
          "34",
          "35",
          "3 × 10¹",
          "4 × 10¹"
        ],
        "correct": 3,
        "explanation": "První platná číslice je 3 (skupina 3–9), proto ponecháme jednu platnou číslici a zaokrouhlíme nahoru: 34,1 → 40 = 4 × 10¹.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-17",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Který z následujících zápisů výsledku měření je v přednášce označen jako nejednoznačný nebo neúplný?",
        "options": [
          "l = 2,35 mm ± 0,6",
          "l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %",
          "l = 2,35 mm ± 0,15 mm, k = 2",
          "l = 2,35 mm ± 150 μm, k = 2"
        ],
        "correct": 0,
        "explanation": "Zápis „l = 2,35 mm ± 0,6“ je chybný, protože nelze sčítat délku v mm a bezrozměrnou relativní nejistotu (chybí znak % i údaj o U a k).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V domácí úloze o objemu válečku V = (490,9 ± 0,4) cm³ na kolik desetinných míst musíme dosadit konstantu π, abychom neovlivnili výsledek?",
        "options": [
          "stačí 2 desetinná místa (3,14)",
          "minimálně 4 desetinná místa (3,1415)",
          "stačí 3 desetinná místa (3,141)",
          "minimálně 1 desetinné místo (3,1)"
        ],
        "correct": 1,
        "explanation": "V přednášce je na str. 48 explicitně ukázáno, že při π = 3,14 vyjde 490,6 cm³ a při π = 3,141 vyjde 490,8 cm³; pro neovlivnění výsledku 490,9 cm³ je nutné min. π = 3,1415 (4 desetinná místa).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 48,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Stálou systematickou chybu lze při měření odstranit dostatečně velkým počtem opakování a aritmetickým průměrováním.",
        "correct": false,
        "explanation": "Nepravda. Opakování a průměrování omezuje pouze náhodné kolísání; stálý systematický posun tím nelze odstranit.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Nápadně odlehlý odečet (outlier) musíme z datového souboru automaticky vyřadit dříve, než provedeme jakékoliv další vyhodnocení.",
        "correct": false,
        "explanation": "Nepravda. Podezřelé hodnoty nikdy nevyřazujeme automaticky; nejprve prověříme průběh měření a záznamy, protože odlehlá hodnota může zachycovat skutečnou změnu veličiny či podmínek.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-21",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Relativní nejistotu definovanou podílem u_c(x)/|x| nelze pro odhad hodnoty x = 0 definovat.",
        "correct": true,
        "explanation": "Pravda. Relativní nejistota je bezrozměrný podíl vůči |x|, takže pro x = 0 by docházelo k dělení nulou.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-22",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pokud při opakovaných odečtech na digitálním měřidle údaje mírně kolísají, můžeme nejistotu z rozlišení u_B,res vždy automaticky zanedbat.",
        "correct": false,
        "explanation": "Nepravda. Různé odečty ani samotné kolísání displeje nestačí k automatickému vynechání nejistoty z rozlišení; vždy musíme ověřit, zda ji již zachycuje vyhodnocení opakovaných měření nebo specifikace výrobce.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-23",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Gaussův zákon šíření nejistot vychází z Taylorovy aproximace prvního řádu a pro nelineární modely měření je přibližný.",
        "correct": true,
        "explanation": "Pravda. Parciální derivace vyhodnocujeme v odhadech vstupů na základě lineární (1. řád) Taylorovy aproximace, proto je u nelineárních modelů přibližný.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-24",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pokud je zaokrouhlený odhad hodnoty x̄ = 21,8002 a zaokrouhlená nejistota U = 0,004, koncové nuly u hodnoty x̄ zachováme a zapíšeme x = 21,800 ± 0,004.",
        "correct": true,
        "explanation": "Pravda. Hodnota i nejistota U musí končit na stejném desetinném místě (zde na tisícinách), proto se koncové nuly zachovávají.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Nepřesný odečet analogové stupnice způsobený pohledem ze strany se označuje jako chyba pozorování zvaná ___.",
        "acceptedAnswers": [
          "paralaxa",
          "Paralaxa"
        ],
        "displayAnswer": "paralaxa",
        "explanation": "Paralaxa je typická chyba pozorování při odečtu ručkového či stupnicového měřidla pod nesprávným úhlem pohledu.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-26",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Fakt, že součet velkého počtu malých nezávislých náhodných příspěvků lze přibližně popsat normálním rozdělením, vyjadřuje ___ limitní věta.",
        "acceptedAnswers": [
          "centrální",
          "centralni",
          "Centrální"
        ],
        "displayAnswer": "centrální",
        "explanation": "Podle centrální limitní věty lze za určitých podmínek součet velkého počtu nezávislých náhodných příspěvků aproximovat normálním (Gaussovým) rozdělením.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pro určení standardní nejistoty typu B ze známých mezí odchylek ±Δz_j,max s předpokladem rovnoměrného rozdělení dělíme mez odchylky koeficientem k = ___ (zapište jako číslo nebo výraz s odmocninou).",
        "acceptedAnswers": [
          "√3",
          "odmocnina ze 3",
          "sqrt(3)",
          "1.732",
          "1,732"
        ],
        "displayAnswer": "√3",
        "explanation": "Pro rovnoměrné rozdělení v mezích ±Δz_j,max platí u_B,lim = Δz_j,max / √3 (na rozdíl od k = 2 nebo 3 u normálního rozdělení).",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Parciální derivace A_i = ∂f / ∂x_i v Gaussově zákoně šíření nejistot se nazývá ___ citlivosti i-tého vstupu.",
        "acceptedAnswers": [
          "koeficient",
          "činitel",
          "cinitel"
        ],
        "displayAnswer": "koeficient",
        "explanation": "Veličina A_i = ∂f / ∂x_i se v přednášce nazývá koeficient citlivosti i-tého vstupu.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-29",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Všechny konečné nejistoty měření zaokrouhlujeme podle pravidel v přednášce vždy směrem ___.",
        "acceptedAnswers": [
          "nahoru",
          "Nahoru"
        ],
        "displayAnswer": "nahoru",
        "explanation": "Konečnou nejistotu zaokrouhlujeme vždy nahoru (konzervativně, abychom nejistotu nepodhodnotili) na 1 nebo max. 2 platné číslice.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-03-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Zápis 100 000 neumožňuje jednoznačně určit počet platných číslic; chceme-li vyjádřit právě tři platné číslice, zapíšeme hodnotu jako ___ × 10⁵.",
        "acceptedAnswers": [
          "1.00",
          "1,00"
        ],
        "displayAnswer": "1,00",
        "explanation": "Činitel 10ⁿ počet platných číslic nemění a koncové nuly za desetinnou čárkou se počítají; tři platné číslice proto jednoznačně vyjadřuje zápis 1,00 × 10⁵.",
        "ref": {
          "file": "03a. Nejistoty měření.pdf",
          "page": 39,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-04",
    "num": 4,
    "code": "MT 4",
    "title": "Signály a šum v měření",
    "shortTitle": "Signály a šum",
    "sourceFiles": [
      "04. Signály a šum v měření.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "signals_noise",
    "estimatedMinutes": 35,
    "tags": [
      "Signály",
      "Šum",
      "Fourierova řada",
      "Spektrum signálu",
      "PSD",
      "Tepelný šum",
      "Výstřelový šum",
      "SNR a šumové číslo"
    ],
    "summary": {
      "overview": "Modul shrnuje základy teorie signálů a šumu v měřicí technice. Pokrývá klasifikaci signálů (deterministické vs. stochastické, spojité vs. diskrétní, periodické), harmonický signál, Fourierovu řadu a Fourierovo spektrum i popis náhodného šumu pomocí spektrální výkonové hustoty (PSD). Podrobně rozebírá fyzikální mechanismy vnějšího a vnitřního šumu (tepelný, výstřelový a blikavý 1/f), odstup signál–šum (SNR), šumové číslo zesilovače a základní metody potlačování šumu.",
      "sections": [
        {
          "heading": "1. Význam šumu, jeho fyzikální příčiny a rozdělení",
          "bullets": [
            "**Role šumu v měření**: Šum je realizace náhodného procesu projevující se jako náhodné fluktuace v signálu (jeho střední hodnota i rozptyl se mohou v čase měnit, nemusí být stacionární). Omezuje nejmenší spolehlivě rozpoznatelnou změnu, detekci slabých signálů, využitelný dynamický rozsah, zhoršuje opakovatelnost měření a může zakrýt projev poruchy či vyvolat falešnou detekci.",
            "**Posouzení v celém řetězci**: Výsledný šum musíme vždy hodnotit v celém měřicím řetězci, nikoli pouze v samotném přístroji. Například při měření slabého světla fotodiodou se šum přidává už v přicházejícím signálu (kolísání okolního osvětlení), při samotné detekci (fotonový výstřelový šum) i při následném zpracování (tepelný šum rezistoru v předzesilovači).",
            "**Fyzikální příčiny šumu**: Tepelný pohyb částic způsobuje akustický i elektronický tepelný šum; diskrétní povaha náboje a světla vede k elektronickému výstřelovému šumu; kvantové fluktuace související s kvantovou neurčitostí způsobují kvantový šum (např. kolísání počtu detekovaných fotonů).",
            "**Vnější vs. vnitřní šum**: Vnější šum a rušení pocházejí z okolí (síťové vedení, vysílače, jiskření motorů a zapalování, atmosférické výboje, kosmické rádiové záření) a omezují se odstupem od zdroje, stíněním, filtrací a správným zemněním. Vnitřní šumy (tepelný, výstřelový, blikavý 1/f) vznikají náhodnými procesy přímo v součástkách, nelze je zcela odstranit a tlumí se použitím nízkošumových součástek a zúžením měřicího pásma."
          ],
          "table": {
            "caption": "Rozdělení šumů podle původu a způsobu omezení (str. 5)",
            "headers": [
              "Kategorie",
              "Typické zdroje",
              "Možnost odstranění",
              "Opatření v praxi"
            ],
            "rows": [
              [
                "Vnější šum a rušení",
                "Síťové vedení, vysílače, jiskření motorů/zapalování, atmosférické výboje, kosmické záření",
                "Úplné potlačení nelze vždy zaručit",
                "Odstup od zdroje, vhodné stínění, filtrace, správné zemnění"
              ],
              [
                "Vnitřní šum součástek",
                "Náhodné procesy v součástkách: tepelný, výstřelový a blikavý (1/f) šum",
                "Zcela odstranit nelze",
                "Nízkošumové součástky, užší měřicí pásmo B"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Kde všude vzniká šum v měřicím řetězci",
            "text": "U zkoušky nestačí říct, že „šumí zesilovač“. Šum je nutné posuzovat v celém měřicím řetězci: v přicházejícím signálu (pozadí), při detekci/převodu (např. fotonový šum) i při elektronickém zpracování."
          }
        },
        {
          "heading": "2. Pojem signál a klasifikace signálů",
          "bullets": [
            "**Užitečný signál a šum**: Signál nese informaci o měřené veličině (teplota, síla, zvuk, EEG, EKG, obraz, data) a snímač ji obvykle převádí na elektrický signál. Při měření platí aditivní model: `naměřený signál = užitečný signál + šum`.",
            "**Deterministické vs. stochastické signály**: U deterministického signálu je při známém modelu hodnota v každém čase jednoznačně určena funkcí, algoritmem nebo tabulkou. Stochastický (náhodný) signál má v daném čase hodnotu náhodné veličiny a popisuje se pravděpodobnostním modelem, střední hodnotou, rozptylem a časovými souvislostmi.",
            "**Spojitost v čase a hodnotách**: Kombinací spojitosti či diskrétnosti času a hodnot vznikají 4 základní třídy signálů — analogový, kvantovaný, vzorkovaný (`t = n·T_s`) a číslicový (kódovaný do bitů).",
            "**Periodicita a další vlastnosti**: Periodický signál splňuje `x(t + T) = x(t)` pro `T > 0` se základní periodou `T_0` a frekvencí `f_0 = 1/T_0` (diskrétně `x[n + N] = x[n]`); aperiodický signál (např. jednotlivý impulz) může být stále deterministický. Signály dále dělíme podle symetrie (sudý `x(−t) = x(t)`, lichý `x(−t) = −x(t)`), oboru hodnot (reálný `x(t) ∈ ℝ`, komplexní `z(t) = I(t) + jQ(t)`) a tvaru průběhu (harmonický vs. neharmonický)."
          ],
          "table": {
            "caption": "Čtyři základní typy signálů podle spojitosti času a hodnot (str. 8)",
            "headers": [
              "Typ signálu",
              "Časová osa",
              "Obor hodnot",
              "Charakteristika"
            ],
            "rows": [
              [
                "Analogový",
                "Spojitý čas t",
                "Spojité hodnoty",
                "Hodnota existuje v každém časovém okamžiku bez omezení úrovní"
              ],
              [
                "Kvantovaný",
                "Spojitý čas t",
                "Diskrétní hodnoty",
                "Kvantování přiřadí každé hodnotě jednu z dovolených úrovní"
              ],
              [
                "Vzorkovaný",
                "Diskrétní čas n",
                "Spojité hodnoty",
                "Vzorky existují jen v okamžicích t = n·T_s, amplituda není omezena"
              ],
              [
                "Číslicový",
                "Diskrétní čas n",
                "Diskrétní hodnoty",
                "Kvantované vzorky v diskrétních časech, kódovatelné např. do bitů"
              ]
            ]
          }
        },
        {
          "heading": "3. Harmonický signál a Fourierova řada",
          "bullets": [
            "**Harmonický signál**: Nejjednodušší periodický signál tvořený jedinou frekvenční složkou: `s(t) = A·cos(ωt + φ_c) = A·cos(2πft + φ_c)`, kde `ω = 2πf = 2π/T` a `f = 1/T`. Při zápisu pomocí funkce sinus `s(t) = A·sin(2πft + φ_s)` platí pro tentýž signál fázový vztah `φ_s = φ_c + π/2`.",
            "**Vliv parametrů na průběh**: Amplituda `A` mění svislou velikost signálu, frekvence `f` určuje počet period za sekundu (rychlost opakování) a počáteční fáze `φ` posouvá průběh vodorovně v čase, aniž by měnila jeho frekvenci.",
            "**Fourierova řada a skládání sinusovek**: Libovolný periodický průběh (např. obdélníkový) lze rozložit na součet harmonických složek, jejichž frekvence jsou celočíselnými násobky základní frekvence `f_0 = 1/T_0`. Obdélníkový průběh se střídou 50 % a nulovou střední hodnotou je složen pouze z lichých harmonických (`f_0, 3f_0, 5f_0, ...`); v místech skoků přitom zůstává překmit i při přidávání dalších složek.",
            "**Tři matematické tvary Fourierovy řady**: Trigonometrický tvar používá složky `a_0/2 + Σ[a_n·sin(nω_0·t) + b_n·cos(nω_0·t)]`, kosínový tvar sdružuje amplitudu a fázi do `c_0/2 + Σ c_n·cos(nω_0·t + φ_n)` a komplexní tvar zapisuje řadu jako `Σ c_dot_n · e^(j·nω_0·t)`."
          ],
          "callout": {
            "type": "warning",
            "title": "Pozor na převod sin/cos a chování u skoků",
            "text": "Při porovnávání kosinového a sinového zápisu stejného harmonického signálu nezapomeňte na posun φ_s = φ_c + π/2. U nespojitých skoků (obdélníkový signál) navíc zůstává při rekonstrukci Fourierovou řadou překmit bez ohledu na počet přidaných harmonických."
          }
        },
        {
          "heading": "4. Spektrum signálu a Fourierova transformace",
          "bullets": [
            "**Časová a spektrální oblast**: Spektrum signálu (Fourierovo spektrum) je rozklad signálu na jednotlivé frekvenční složky. Přechod z časové oblasti do spektrální provádí Fourierova transformace `S(jω) = ∫ s(t)·e^(−jωt) dt` (od `−∞` do `∞`), zpětný návrat pak inverzní Fourierova transformace `s(t) = (1/2π)·∫ S(ω)·e^(jωt) dω`.",
            "**Eulerova identita**: Vazbu mezi komplexní exponenciálou a goniometrickými funkcemi popisuje vztah `e^(±jφ) = cos(φ) ± j·sin(φ)`, tedy `e^(−jωt) = cos(ωt) − j·sin(ωt)` a `e^(jωt) = cos(ωt) + j·sin(ωt)`.",
            "**Reprezentace komplexního spektra**: Spektrum `S(jω)` je obecně komplexní funkcí frekvence. Lze jej zapsat pomocí reálné a imaginární části `S_Re(ω) + j·S_Im(ω)`, ale v praxi se podstatně častěji vyjadřuje v polárním tvaru `S(jω) = |S(jω)|·e^(jφ(ω))`, kde `|S(jω)| ≥ 0` je amplitudové spektrum (modul) a `−π < φ(ω) ≤ π` je fázové spektrum (argument popisující časové posuny složek).",
            "**Interpretace amplitudového spektra**: Sinusový signál má ve spektru jedinou čáru na frekvenci `f_0 = 1/T`. Periodický obdélníkový signál se střídou 50 % má čáry na lichých násobcích `f_0, 3f_0, 5f_0, ...`. Náhodný šum obsahuje velké množství frekvencí rozprostřených v širokém spojitém pásmu."
          ]
        },
        {
          "heading": "5. Spektrální výkonová hustota (PSD) a bílý šum",
          "bullets": [
            "**Proč potřebujeme PSD**: U periodického signálu určíme diskrétní amplitudy jednotlivých harmonických složek. U náhodného šumu se však výkon rozprostírá do spojitého širokého pásma, proto používáme spektrální výkonovou hustotu `G(f)` (jednostrannou `G⁺(f)`), která udává výkon na jednotku frekvence `[W/Hz]`, případně pro napětí `[V²/Hz]`.",
            "**Výkon a efektivní napětí v pásmu**: Plocha pod křivkou PSD v intervalu `[f_1, f_2]` udává celkový výkon `P[f_1, f_2] = ∫ G⁺(f) df` (resp. střední kvadrát napětí `U_n,RMS²`). Odmocnina z napěťové PSD je amplitudová spektrální hustota napěťového šumu `e_n(f) = √G⁺(f)` s jednotkou `V/√Hz` (v katalogových listech často `nV/√Hz`).",
            "**Statistický popis šumu**: Šum popisujeme časovým průběhem, rozdělením okamžitých hodnot a PSD. Má-li šum nulovou střední hodnotu, pak jeho efektivní hodnota `U_RMS` přímo odpovídá směrodatné odchylce `σ`.",
            "**Bílý šum a AWGN**: Bílý šum má konstantní PSD v uvažovaném frekvenčním pásmu (nekonečné frekvenční pásmo je jen teoretický model). Rozložení amplitud je na plochosti spektra nezávislé: nejčastěji se používá bílý Gaussův šum s normálním rozdělením (`AWGN`), zatímco rovnoměrné rozdělení amplitud aproximuje kvantizační šum ideálního A/D převodníku při nekorelovanosti se signálem."
          ],
          "callout": {
            "type": "tip",
            "title": "Jednotky PSD vs. katalogové listy (str. 23)",
            "text": "Vždy rozlišujte PSD napětí v [V²/Hz] a katalogovou napěťovou šumovou hustotu e_n(f) = √G⁺(f) v [V/√Hz] (často nV/√Hz). Pro výpočet U_n,RMS přes pásmo B integrujete G(f) a výsledek odmocníte — při konstantní hustotě tedy U_n,RMS = e_n · √B."
          }
        },
        {
          "heading": "6. Vnitřní šumy součástek: tepelný, výstřelový a blikavý (1/f)",
          "bullets": [
            "**Frekvenční průběh vnitřních šumů**: Na nízkých frekvencích dominuje blikavý (`1/f`) šum. S rostoucí frekvencí `1/f` složka klesá a nad mezní frekvencí převládne téměř frekvenčně stálý tepelný a výstřelový šum.",
            "**Tepelný šum (Johnson–Nyquist, 1928)**: Vzniká náhodným tepelným pohybem nosičů náboje a existuje i bez přiloženého napětí; má přibližně normální rozdělení amplitud. Klasický vztah `u_n,rms = √(4kTRB)` [V] a `G_u(f) = 4kTR` [V²/Hz] platí pro `hf ≪ kT` (při `T = 300 K` je `kT/h ≈ 6,25 THz`; do `10 GHz` je kvantový pokles pod `0,08 %`, při `6,25 THz` klesne PSD na cca `58 %`). Do přizpůsobené zátěže `R` dodá rezistor dostupný výkon `P_n = u_n,rms²/(4R) = kTB` [W], tedy `G_p(f) = kT` [W/Hz].",
            "**Výstřelový šum (Shot noise, W. Schottky, 1918)**: Vzniká při náhodném diskrétním přenosu jednotlivých nábojů (např. přes přechod diody). Při nekorelovaném přenosu (Poissonův model) má konstantní proudovou PSD; efektivní proud je `i_N = √(2eIB)` [A], výkon na rezistoru `R` je `P_N = 2eIBR` [W] a `G_N = 2eIR` [W/Hz], kde `e = 1,6·10⁻¹⁹ C`.",
            "**Blikavý šum (1/f, flicker, pink)**: Souvisí se zachycováním a uvolňováním nosičů v defektech materiálu a na rozhraních (polovodiče i rezistory). Jeho proudová PSD je `G_i(f) = K · I^m / f^n`, kde `n` bývá blízko `1` a konstanty `K, m, n` závisí na součástce a pracovním bodu."
          ],
          "table": {
            "caption": "Přehled hlavních typů vnitřního šumu (str. 27–32)",
            "headers": [
              "Typ šumu",
              "Fyzikální podstata",
              "Základní vztah",
              "Závislost na f a I"
            ],
            "rows": [
              [
                "Tepelný (Johnson–Nyquist)",
                "Náhodný pohyb nosičů náboje vlivem teploty T",
                "u_n,rms = √(4kTRB), P_n = kTB",
                "Bílý pro hf ≪ kT; nezávisí na stejnosměrném proudu I"
              ],
              [
                "Výstřelový (Shot)",
                "Diskrétní náhodný přenos jednotlivých nábojů přes bariéru",
                "i_N = √(2eIB), P_N = 2eIBR",
                "Bílý v pásmu; roste s √I (výkonově lineárně s I)"
              ],
              [
                "Blikavý (1/f, flicker)",
                "Záchyt a uvolňování nosičů na defektech a rozhraních",
                "G_i(f) = K · I^m / f^n (n ≈ 1)",
                "Klesá s frekvencí (~1/f), dominuje na nízkých f; závisí na I"
              ]
            ]
          }
        },
        {
          "heading": "7. Šumová analýza, SNR, šumové číslo a potlačování šumu",
          "bullets": [
            "**Výkonová podstata šumové analýzy**: Šumovou analýzu provádíme na úrovni výkonů (`P = U_rms²/R = I_rms²·R`), protože střední kvadrát napětí `[V²]` a proudu `[A²]` nejsou totožné veličiny. Při porovnání užitečného signálu a šumu na témže odporu `R` se `R` v poměru výkonů vykrátí a můžeme použít poměr čtverců efektivních napětí.",
            "**Odstup signál–šum (SNR)**: Poměr výkonu užitečného signálu a celkového šumu ve stejném pásmu: `SNR = P_signál / P_šum` [-], v decibelech `SNR_dB = 10·log₁₀(P_signál / P_šum)`. Výkony jednotlivých nekorelovaných šumů se jednoduše sčítají.",
            "**Šumový činitel F a šumové číslo F_dB (NF)**: Vlastní šum lineárního zesilovače zhoršuje SNR mezi vstupem a výstupem (ve stejném pásmu a za definovaných podmínek). Šumový činitel je `F = SNR_in / SNR_out` [-] a šumové číslo `F_dB = 10·log₁₀(SNR_in / SNR_out)`; nízkošumové zesilovače dosahují `F_dB < 1 dB`. Závisí na frekvenci, impedanci zdroje a pracovním bodu.",
            "**Metody potlačování šumu**: Klouzavý průměr nahrazuje každý bod průměrem několika sousedních bodů — vyhladí náhodné kolísání, ale může rozmazat rychlé změny signálu. Frekvenční filtrace propouští užitečné frekvence a tlumí šum mimo ně, avšak neodstraní šum ležící přímo v pásmu užitečného signálu."
          ],
          "callout": {
            "type": "exam",
            "title": "Sčítání nekorelovaných šumů a výpočet SNR / F",
            "text": "Nekorelované šumy se sčítají ve výkonech (P_celk = P_1 + P_2), tedy v kvadrátech efektivních napětí (U_celk = √(U_1² + U_2²)), nikoli lineárním součtem napětí! U výkonového poměru SNR či F je v dB před logaritmem vždy koeficient 10 (při dosazení napětí na stejném R vznikne 20·log₁₀ díky druhé mocnině)."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Šum posuzujeme v celém měřicím řetězci (přicházející signál → detekce → zpracování); vnější rušení tlumíme stíněním, filtrací a zemněním, vnitřní šumy nelze zcela odstranit.",
        "Klasifikace signálů podle času a hodnot: analogový (spojitý/spojité), kvantovaný (spojitý/diskrétní), vzorkovaný (diskrétní/spojité), číslicový (diskrétní/diskrétní).",
        "Harmonický signál: ω = 2πf = 2π/T, pro stejný průběh platí φ_s = φ_c + π/2; obdélník (střída 50 %, nulová střední hodnota) obsahuje jen liché harmonické f_0, 3f_0, 5f_0, ...",
        "PSD G⁺(f) má jednotku [W/Hz] nebo [V²/Hz]; plocha pod křivkou je výkon v pásmu [f_1, f_2] a odmocnina z napěťové PSD je e_n(f) v [V/√Hz].",
        "Pro šum s nulovou střední hodnotou platí U_RMS = σ; bílý šum má plochou PSD (nezávisle na rozdělení amplitud — normální AWGN vs. rovnoměrné u kvantování).",
        "Tepelný šum u_n,rms = √(4kTRB), P_n = kTB (bílý pro f ≪ 6,25 THz při 300 K); výstřelový i_N = √(2eIB); blikavý G_i(f) = K·I^m / f^n převládá na nízkých frekvencích.",
        "SNR = P_s/P_n (v dB: 10·log₁₀), nekorelované šumy se sčítají výkonově; šumový činitel F = SNR_in / SNR_out (nízkošumové zesilovače F_dB < 1 dB)."
      ],
      "keyNumbers": [
        {
          "label": "Boltzmannova konstanta k",
          "value": "1,38·10⁻²³ J/K",
          "note": "Přesněji 1,380649·10⁻²³ J/K (str. 29, 33)"
        },
        {
          "label": "Planckova konstanta h",
          "value": "6,6·10⁻³⁴ J·s",
          "note": "Vyskytuje se v kvantové korekci tepelného šumu (str. 29)"
        },
        {
          "label": "Elementární elektrický náboj e",
          "value": "1,6·10⁻¹⁹ C",
          "note": "Konstanta ve vzorci pro výstřelový šum (str. 31)"
        },
        {
          "label": "Kvantová mez kT/h při 300 K",
          "value": "≈ 6,25 THz",
          "note": "Zde tepelná PSD klesne na ~58 %; do 10 GHz pokles < 0,08 % (str. 29–30)"
        },
        {
          "label": "Dostupný tepelný výkon (27 °C, 1 Hz)",
          "value": "4,14·10⁻²¹ W (−173,8 dBm)",
          "note": "P_n = kTB pro T = 300,15 K a B = 1 Hz (str. 33)"
        },
        {
          "label": "Příklad tepelného šumu (1 kΩ, 20 °C, 20 kHz)",
          "value": "≈ 0,57 µV",
          "note": "Efektivní šumové napětí naprázdno u_n,rms (str. 33)"
        },
        {
          "label": "Šumové číslo nízkošumových zesilovačů",
          "value": "< 1 dB",
          "note": "Typická hodnota F_dB kvalitních nízkošumových stupňů (str. 36)"
        },
        {
          "label": "Příklad zesilovače s mikrofonem",
          "value": "F = 4 (F_dB = 6 dB)",
          "note": "SNR_in = 60 dB (10⁶), SNR_out = 54 dB (2,5·10⁵) (str. 37)"
        }
      ],
      "formulas": [
        {
          "name": "Harmonický signál a vztah fází",
          "formula": "s(t) = A·cos(2πft + φ_c) = A·sin(2πft + φ_s),  φ_s = φ_c + π/2,  ω = 2πf = 2π/T",
          "units": "V, rad/s, Hz",
          "note": "Kosinová a sinová reprezentace téhož signálu (str. 11)",
          "symbols": [
            {
              "sym": "A",
              "meaning": "amplituda signálu",
              "unit": "V"
            },
            {
              "sym": "f, ω",
              "meaning": "frekvence a úhlová frekvence",
              "unit": "Hz, rad/s"
            },
            {
              "sym": "φ_c, φ_s",
              "meaning": "počáteční fáze pro cos a sin",
              "unit": "rad"
            }
          ]
        },
        {
          "name": "Fourierova transformace (FT) a Eulerova identita",
          "formula": "S(jω) = ∫₋∞^∞ s(t)·e^(−jωt) dt,   e^(±jφ) = cos(φ) ± j·sin(φ)",
          "units": "komplexní spektrum",
          "note": "Inverzní transformace: s(t) = (1/2π)·∫₋∞^∞ S(ω)·e^(jωt) dω (str. 18)",
          "symbols": [
            {
              "sym": "S(jω)",
              "meaning": "komplexní spektrum signálu",
              "unit": "V·s"
            },
            {
              "sym": "s(t)",
              "meaning": "časový průběh signálu",
              "unit": "V"
            },
            {
              "sym": "ω",
              "meaning": "úhlová frekvence",
              "unit": "rad/s"
            }
          ]
        },
        {
          "name": "Výkon a efektivní šumové napětí z PSD",
          "formula": "P[f₁, f₂] = ∫_f₁^f₂ G⁺(f) df,   U_n,RMS = √(∫_f₁^f₂ G(f) df),   e_n(f) = √G⁺(f)",
          "units": "W, V, V/√Hz",
          "note": "G⁺(f) má jednotku W/Hz (výkon) nebo V²/Hz (napětí) (str. 22–23)",
          "symbols": [
            {
              "sym": "G⁺(f)",
              "meaning": "jednostranná spektrální výkonová hustota",
              "unit": "W/Hz nebo V²/Hz"
            },
            {
              "sym": "e_n(f)",
              "meaning": "amplitudová spektrální hustota napěťového šumu",
              "unit": "V/√Hz"
            },
            {
              "sym": "U_n,RMS",
              "meaning": "efektivní hodnota šumového napětí v pásmu",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Tepelný šum (Johnson–Nyquist, klasická aproximace hf ≪ kT)",
          "formula": "u_n,rms = √(4kTRB),   G_u(f) = 4kTR,   P_n = u_n,rms²/(4R) = kTB",
          "units": "V, V²/Hz, W",
          "note": "P_n platí pro výkon dodaný do přizpůsobené zátěže R (str. 30)",
          "symbols": [
            {
              "sym": "k",
              "meaning": "Boltzmannova konstanta (1,38·10⁻²³)",
              "unit": "J/K"
            },
            {
              "sym": "T",
              "meaning": "termodynamická teplota rezistoru",
              "unit": "K"
            },
            {
              "sym": "R",
              "meaning": "elektrický odpor",
              "unit": "Ω"
            },
            {
              "sym": "B",
              "meaning": "ekvivalentní šumová šířka pásma",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Výstřelový šum (Schottky)",
          "formula": "i_N = √(2eIB),   P_N = 2eIBR,   G_N = 2eIR",
          "units": "A, W, W/Hz",
          "note": "Poissonův model nekorelovaného přenosu nábojů (str. 31)",
          "symbols": [
            {
              "sym": "e",
              "meaning": "elementární elektrický náboj (1,6·10⁻¹⁹)",
              "unit": "C"
            },
            {
              "sym": "I",
              "meaning": "střední hodnota proudu polovodičem",
              "unit": "A"
            },
            {
              "sym": "B",
              "meaning": "šířka měřicího pásma",
              "unit": "Hz"
            },
            {
              "sym": "R",
              "meaning": "odpor zátěže, kterým proud protéká",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Blikavý šum (1/f)",
          "formula": "G_i(f) = (K · I^m) / f^n",
          "units": "A²/Hz",
          "note": "Exponent n bývá blízko 1; K a m závisí na součástce a pracovním bodu (str. 32)",
          "symbols": [
            {
              "sym": "G_i(f)",
              "meaning": "proudová spektrální výkonová hustota",
              "unit": "A²/Hz"
            },
            {
              "sym": "I",
              "meaning": "stejnosměrný proud součástkou",
              "unit": "A"
            },
            {
              "sym": "K, m, n",
              "meaning": "parametry součástky určené měřením (n ≈ 1)",
              "unit": "—"
            }
          ]
        },
        {
          "name": "Odstup signál–šum (SNR) a šumový činitel (F)",
          "formula": "SNR = P_signál / P_šum,   SNR_dB = 10·log₁₀(P_signál / P_šum),   F = SNR_in / SNR_out,   F_dB = 10·log₁₀(F)",
          "units": "—, dB",
          "note": "Na stejném odporu R platí P_signál/P_šum = U_sig² / U_n² (str. 34–37)",
          "symbols": [
            {
              "sym": "P_signál, P_šum",
              "meaning": "výkon užitečného signálu a šumu ve stejném pásmu",
              "unit": "W"
            },
            {
              "sym": "SNR_in, SNR_out",
              "meaning": "odstup signál–šum na vstupu a výstupu zesilovače",
              "unit": "—"
            },
            {
              "sym": "F, F_dB",
              "meaning": "šumový činitel [-] a šumové číslo [dB]",
              "unit": "—, dB"
            }
          ]
        }
      ],
      "mnemonics": [
        "4 druhy signálů: Analog = spojitý čas + spojité hodnoty; Kvantovaný = „K“ jako kroky v hodnotách; Vzorkovaný = „V“ jako výběr v čase; Číslicový = obojí diskrétní.",
        "Tepelný vs. výstřelový šum: Tepelný = 4kTRB (čtyři písmena k-T-R-B bez proudu I, existuje i bez napětí); výstřelový = 2eIB (dvě písmena e-I krát B, potřebuje tekoucí proud I).",
        "Fáze sin a cos: „Sinus zaostává za kosinem“ → abychom dosáhli stejné hodnoty sinusem jako kosinem, musíme k argumentu sinu přičíst +π/2 (φ_s = φ_c + π/2).",
        "Sčítání šumů a dB: Šumy se sčítají jako výkony (čtverce napětí), nikdy přímo jako napětí; proto také před logaritmem výkonového poměru SNR stojí vždy 10."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání časových a spektrálních vlastností signálů a šumů (str. 20, 25–32)",
        "headers": [
          "Průběh / proces",
          "Časová oblast",
          "Spektrum / PSD",
          "Klíčová poznámka"
        ],
        "rows": [
          [
            "Harmonický signál",
            "Jednoduchá sinusovka/kosinovka",
            "Jediná čára na f_0 = 1/T",
            "Tři parametry: A, f, φ"
          ],
          [
            "Obdélníkový signál (50 %)",
            "Periodické skoky",
            "Liché harmonické f_0, 3f_0, 5f_0, ...",
            "Nulová střední hodnota; u skoků zůstává překmit"
          ],
          [
            "Tepelný / výstřelový šum",
            "Náhodné kolísání (stacionární model)",
            "Téměř plochá PSD v měřicím pásmu",
            "Tepelný závisí na T, R, B; výstřelový na I, B"
          ],
          [
            "Blikavý šum (1/f)",
            "Pomalé drifty a nízkofrekvenční fluktuace",
            "PSD klesá ~ 1/f^n (n ≈ 1)",
            "Převládá při nízkých frekvencích"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-04-oq-1",
        "difficulty": "zaklad",
        "question": "Jaký je rozdíl mezi vnějším a vnitřním šumem v měřicím řetězci a jakými způsoby omezujeme jejich vliv?",
        "hint": "Zaměřte se na zdroje v okolí vs. zdroje přímo v součástkách a na možnost jejich úplného odstranění.",
        "answer": "Vnější šum a rušení přicházejí z okolí měřicího systému, například ze síťového vedení, vysílačů, jiskření motorů či zapalování, atmosférických výbojů nebo kosmického rádiového záření. Jejich vliv omezujeme zvětšením odstupu od zdroje, vhodným stíněním, filtrací a správným zemněním, přičemž úplné potlačení nelze vždy zaručit. Vnitřní šumy vznikají náhodnými fyzikálními procesy přímo uvnitř součástek (tepelný, výstřelový a blikavý 1/f šum). Tyto šumy nelze zcela odstranit nikdy a jejich vliv minimalizujeme použitím nízkošumových součástek a zúžením měřicího pásma.",
        "keyTerms": [
          "vnější rušení",
          "stínění a zemnění",
          "vnitřní šum",
          "nízkošumové součástky",
          "měřicí pásmo"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-2",
        "difficulty": "zaklad",
        "question": "Vysvětlete rozdíl mezi analogovým, kvantovaným, vzorkovaným a číslicovým signálem.",
        "hint": "Rozdělte je podle dvou os: spojitost v čase a spojitost v hodnotách.",
        "answer": "Signály klasifikujeme podle spojitosti v čase a v hodnotách (amplitudě). Analogový signál má spojitý čas i spojité hodnoty (existuje v každém okamžiku bez omezení úrovní). Kvantovaný signál má spojitý čas, ale diskrétní hodnoty přiřazené do dovolených úrovní. Vzorkovaný signál je definován jen v diskrétních časech t = n·T_s, ale jeho hodnoty zůstávají spojité; konečně číslicový signál je diskrétní v čase i v hodnotách a jeho kvantované vzorky lze přímo kódovat do bitů.",
        "keyTerms": [
          "analogový signál",
          "kvantování",
          "vzorkování",
          "číslicový signál",
          "perioda vzorkování T_s"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-3",
        "difficulty": "zaklad",
        "question": "Co vyjadřuje spektrum signálu a jaký je vztah mezi amplitudovým a fázovým spektrem?",
        "hint": "Vzpomeňte si na komplexní zápis S(jω) v polárním tvaru a význam modulu a argumentu.",
        "answer": "Spektrum signálu (Fourierovo spektrum) představuje rozklad signálu z časové oblasti na jednotlivé frekvenční složky pomocí Fourierovy transformace. Obecně je komplexní funkcí frekvence S(jω) = |S(jω)|·e^(jφ(ω)). Její modul |S(jω)| ≥ 0 tvoří amplitudové spektrum, které udává zastoupení (velikost) jednotlivých frekvenčních složek. Argument φ(ω) ∈ (−π, π] tvoří fázové spektrum a popisuje vzájemné časové posuny těchto frekvenčních složek.",
        "keyTerms": [
          "Fourierova transformace",
          "amplitudové spektrum",
          "fázové spektrum",
          "modul a argument",
          "komplexní funkce"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-4",
        "difficulty": "zkouska",
        "question": "Proč u náhodného šumu nestačí klasické amplitudové spektrum a používá se spektrální výkonová hustota (PSD)? Jak z PSD určíme efektivní šumové napětí?",
        "hint": "Rozlišujte energii diskrétních harmonických složek a spojitě rozprostřený výkon šumu a jednotky [V²/Hz] vs. [V/√Hz].",
        "answer": "U periodických signálů lze určit amplitudu jednotlivých diskrétních harmonických složek, zatímco u náhodného šumu se energie rozprostírá spojitě do širokého pásma frekvencí. Proto používáme spektrální výkonovou hustotu G⁺(f) (PSD), která popisuje rozdělení středního výkonu na jednotku frekvence [W/Hz], resp. pro napětí [V²/Hz]. Integrací PSD přes zájmové pásmo [f_1, f_2] získáme celkový výkon, resp. střední kvadrát šumového napětí, jehož odmocněním dostaneme efektivní šumové napětí U_n,RMS. Odmocnina ze samotné napěťové PSD se označuje e_n(f) v jednotkách V/√Hz (často nV/√Hz) a slouží k porovnání součástek v katalozích.",
        "keyTerms": [
          "spektrální výkonová hustota",
          "PSD",
          "amplitudová hustota e_n(f)",
          "efektivní šumové napětí",
          "integrace přes pásmo"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-5",
        "difficulty": "zkouska",
        "question": "Jaký je rozdíl mezi pojmy „bílý šum“ a „normální (Gaussovo) rozdělení“ u modelu AWGN?",
        "hint": "Jedna vlastnost se týká frekvenční osy, druhá osy hodnot (amplitud). Uveďte i jiný příklad bílého šumu.",
        "answer": "Bílý šum popisuje chování ve frekvenční oblasti — znamená konstantní (plochou) výkonovou spektrální hustotu v uvažovaném pásmu (analogie bílého světla). Normální (Gaussovo) rozdělení naproti tomu popisuje statistické rozdělení okamžitých amplitud v čase, tedy jak často se vyskytují jednotlivé hodnoty napětí. Obě vlastnosti jsou na sobě nezávislé a jejich kombinací vzniká nejpoužívanější model AWGN (Additive White Gaussian Noise). Bílý šum může mít i jiné rozdělení amplitud — například rovnoměrné rozdělení přibližuje kvantizační šum ideálního A/D převodníku.",
        "keyTerms": [
          "bílý šum",
          "normální rozdělení",
          "AWGN",
          "rovnoměrné rozdělení",
          "kvantizační šum"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-6",
        "difficulty": "zkouska",
        "question": "Vysvětlete fyzikální původ tepelného šumu a kdy přestává platit klasický Johnson–Nyquistův vztah u_n,rms = √(4kTRB).",
        "hint": "Zmiňte pohyb nosičů bez přiloženého napětí, kvantovou energii hf vs. tepelnou energii kT a hodnotu mezní frekvence při 300 K.",
        "answer": "Tepelný (Johnson–Nyquistův) šum vzniká náhodným tepelným pohybem nosičů náboje ve vodiči či rezistoru a existuje i bez přiloženého vnějšího napětí. Klasická aproximace u_n,rms = √(4kTRB) a konstantní PSD G_u = 4kTR platí pouze tehdy, pokud je energie kvanta mnohem menší než tepelná energetická škála (hf ≪ kT). Při teplotě T = 300 K odpovídá kT/h frekvenci přibližně 6,25 THz, kde již skutečná PSD vlivem kvantové korekce klesá zhruba na 58 % klasické hodnoty. Do běžných elektronických frekvencí kolem 10 GHz je však odchylka menší než 0,08 % a klasický vztah dobře platí.",
        "keyTerms": [
          "tepelný šum",
          "Johnson–Nyquist",
          "kvantová korekce",
          "6,25 THz",
          "4kTRB"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-7",
        "difficulty": "zkouska",
        "question": "Porovnejte výstřelový šum a blikavý (1/f) šum z hlediska jejich příčin, matematického popisu a frekvenční závislosti.",
        "hint": "Zahrňte diskrétní přenos nábojů (Schottky, 1918) vs. defekty a rozhraní, a závislost proudové PSD na frekvenci.",
        "answer": "Výstřelový šum (W. Schottky, 1918) vzniká při náhodném diskrétním přenosu jednotlivých nosičů náboje, například přes přechod diody. Při nekorelovaném Poissonově přenosu má v příslušném pásmu konstantní proudovou PSD a jeho efektivní proud je i_N = √(2eIB). Blikavý šum (1/f, flicker) naproti tomu souvisí se zachycováním a uvolňováním nosičů v defektech materiálu a na rozhraních polovodičů i rezistorů. Jeho proudová PSD klesá s frekvencí podle vztahu G_i(f) = K·I^m / f^n (s n ≈ 1), takže dominuje při nízkých frekvencích, zatímco výstřelový šum vytváří frekvenčně stálé pozadí na vyšších frekvencích.",
        "keyTerms": [
          "výstřelový šum",
          "Poissonův model",
          "blikavý šum 1/f",
          "defekty a rozhraní",
          "proudová PSD"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-8",
        "difficulty": "chytak",
        "question": "Proč se při výpočtu dostupného výkonu tepelného šumu rezistoru do přizpůsobené zátěže P_n = kTB objevuje ve jmenovateli faktor 4R (P_n = u_n,rms² / 4R) místo pouhého R?",
        "hint": "Představte si zdroj napětí naprázdno u_n,rms s vnitřním odporem R připojený na zátěž téže hodnoty R.",
        "answer": "Veličina u_n,rms = √(4kTRB) představuje efektivní šumové napětí měřené na svorkách rezistoru R naprázdno. Při připojení výkonově přizpůsobené zátěže o stejném odporu R vytvoří vnitřní odpor zdroje R a zátěž R dělič napětí 1:2, takže na zátěž připadne právě polovina napětí naprázdno (u_zátěž = u_n,rms / 2). Výkon na zátěži je pak P_n = u_zátěž² / R = (u_n,rms / 2)² / R = u_n,rms² / (4R) = 4kTRB / (4R) = kTB, přičemž tato hodnota nezávisí na velikosti odporu R.",
        "keyTerms": [
          "přizpůsobená zátěž",
          "napětí naprázdno",
          "dělič napětí",
          "dostupný šumový výkon",
          "kTB"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-9",
        "difficulty": "chytak",
        "question": "Může být výsledné šumové číslo lineárního zesilovače menší než 0 dB (nebo F < 1), a proč můžeme SNR často počítat jen z poměru napětí, i když je definováno přes výkony?",
        "hint": "Zvažte, co zesilovač přidává ke vstupnímu šumu, a co se stane s odporem R v poměru P_signál / P_šum.",
        "answer": "Běžný lineární zesilovač vždy přidává vlastní vnitřní šum, takže výstupní odstup signál–šum je horší než vstupní (SNR_out < SNR_in), což znamená šumový činitel F > 1 a šumové číslo F_dB > 0 dB (kvalitní nízkošumové zesilovače mají F_dB < 1 dB, nikoli záporné). Odstup SNR je definován jako poměr výkonů ve stejném pásmu, ale protože výkon na rezistoru R je P = U_rms² / R, při porovnání užitečného signálu a šumu na témže odporu R se hodnota R v čitateli a jmenovateli vykrátí. Díky tomu lze použít poměr čtverců jejich efektivních napětí U_sig² / U_n².",
        "keyTerms": [
          "šumový činitel F",
          "šumové číslo NF",
          "SNR",
          "poměr výkonů",
          "vykrácení odporu R"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-oq-10",
        "difficulty": "chytak",
        "question": "Jaké jsou hlavní limity klouzavého průměru a frekvenční filtrace při potlačování šumu v naměřeném signálu?",
        "hint": "Zamyslete se, co se stane s rychlou změnou užitečného signálu při průměrování a co se šumem uvnitř užitečného pásma při filtraci.",
        "answer": "Klouzavý průměr nahrazuje každý naměřený bod průměrem několika sousedních bodů, čímž účinně vyhladí rychlé náhodné kolísání, ale zároveň funguje jako dolní propust a může rozmazat či zkreslit strmé, rychlé změny užitečného signálu. Frekvenční filtrace selektivně propouští frekvenční pásmo užitečného signálu a tlumí šum mimo něj. Její zásadní nevýhodou však je, že nedokáže odstranit šumovou složku, která leží přímo uvnitř frekvenčního pásma užitečného signálu.",
        "keyTerms": [
          "klouzavý průměr",
          "frekvenční filtrace",
          "rozmazání rychlých změn",
          "šum v užitečném pásmu"
        ],
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 38,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-04-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kde je nutné posuzovat výsledný šum při hodnocení kvality měření?",
        "options": [
          "V celém měřicím řetězci (od přicházejícího signálu přes detekci po zpracování)",
          "Pouze na vstupních svorkách koncového měřicího přístroje",
          "Výhradně v A/D převodníku při kvantování signálu",
          "Pouze na výstupu zesilovače po filtraci"
        ],
        "correct": 0,
        "explanation": "Přednáška výslovně zdůrazňuje, že výsledný šum je nutné posuzovat v celém měřicím řetězci, nikoli pouze v přístroji (např. pozadí signálu, detekce fotonů i elektronika zpracování).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká fyzikální příčina stojí za vznikem fotonového výstřelového šumu při detekci slabého světla?",
        "options": [
          "Tepelný pohyb molekul vzduchu před fotodiodou",
          "Síťové rušení ze zásuvek 50 Hz",
          "Defekty krystalové mřížky v kovovém stínění",
          "Kvantové fluktuace a diskrétní kvantová povaha světla"
        ],
        "correct": 3,
        "explanation": "I při stálém osvětlení kolísá počet zachycených fotonů v důsledku diskrétní kvantové povahy světla a kvantových fluktuací.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který z následujících prostředků slouží typicky k omezení vnějšího šumu a rušení?",
        "options": [
          "Stínění, filtrace, správné zemnění a odstup od zdroje",
          "Zvýšení teploty rezistoru v předzesilovači",
          "Zvýšení stejnosměrného proudu diodou",
          "Rozšíření měřicího pásma na nekonečno"
        ],
        "correct": 0,
        "explanation": "Vliv vnějšího šumu a rušení (síťové vedení, vysílače, jiskření) omezí odstup od zdroje, vhodné stínění, filtrace a správné zemnění.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-4",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak charakterizujeme vzorkovaný signál podle spojitosti času a hodnot?",
        "options": [
          "Spojitý čas a spojité hodnoty",
          "Spojitý čas a diskrétní hodnoty",
          "Diskrétní čas (t = n·T_s) a spojité hodnoty",
          "Diskrétní čas a diskrétní hodnoty"
        ],
        "correct": 2,
        "explanation": "Vzorkování vybírá diskrétní časové okamžiky t = n·T_s, ale samotné hodnoty vzorků ještě neomezuje na diskrétní úrovně (to dělá až kvantování).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Co znamená komplexní zápis signálu z(t) = I(t) + j·Q(t) v měřicí technice?",
        "options": [
          "Sdružuje dvě reálné složky (I = Re{z}, Q = Im{z}), např. pro I/Q data z měření",
          "Představuje výhradně imaginární šum bez reálné složky",
          "Znamená signál s neperiodickým obdélníkovým průběhem",
          "Označuje součet dvou nekorelovaných tepelných šumů"
        ],
        "correct": 0,
        "explanation": "Komplexní zápis sdružuje dvě reálné složky I = Re{z} a Q = Im{z} (kde j² = −1), typicky u I/Q dat z měření.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký vztah platí mezi počáteční fází φ_s v sinovém zápisu A·sin(ωt + φ_s) a fází φ_c v kosinovém zápisu A·cos(ωt + φ_c) pro tentýž harmonický signál?",
        "options": [
          "φ_s = φ_c − π",
          "φ_s = φ_c + π/2",
          "φ_s = φ_c − π/2",
          "φ_s = 2·φ_c"
        ],
        "correct": 1,
        "explanation": "Jelikož sin(α + π/2) = cos(α), platí pro stejný harmonický signál vztah φ_s = φ_c + π/2.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Které frekvenční složky obsahuje amplitudové spektrum periodického obdélníkového signálu se střídou 50 % a nulovou střední hodnotou?",
        "options": [
          "Pouze základní frekvenci f_0",
          "Všechny celočíselné násobky f_0, 2f_0, 3f_0, 4f_0, ...",
          "Pouze sudé harmonické 2f_0, 4f_0, 6f_0, ...",
          "Pouze liché harmonické f_0, 3f_0, 5f_0, ..."
        ],
        "correct": 3,
        "explanation": "Symetrický obdélníkový signál se střídou 50 % a nulovou střední hodnotou se skládá výhradně z lichých harmonických složek f_0, 3f_0, 5f_0, ...",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V jakých jednotkách se v katalogových listech součástek nejčastěji uvádí amplitudová spektrální hustota napěťového šumu e_n(f)?",
        "options": [
          "V²/Hz",
          "W/Hz",
          "nV/√Hz",
          "dBm/s"
        ],
        "correct": 2,
        "explanation": "Napěťová PSD G⁺(f) má jednotku V²/Hz, zatímco její odmocnina — amplitudová spektrální hustota e_n(f) — má jednotku V/√Hz a v katalozích se běžně uvádí v nV/√Hz.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co je pravda o souvislosti mezi efektivní hodnotou napětí šumu U_RMS a jeho směrodatnou odchylkou σ?",
        "options": [
          "U_RMS = σ vždy, bez ohledu na střední hodnotu šumu",
          "U_RMS = σ², pokud je střední hodnota nulová",
          "U_RMS = σ, pokud je střední hodnota šumu nulová",
          "U_RMS a σ spolu nesouvisí, protože σ je frekvenční veličina"
        ],
        "correct": 2,
        "explanation": "Efektivní hodnota napětí šumu U_RMS odpovídá směrodatné odchylce σ právě tehdy, má-li šum nulovou střední hodnotu.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký typ šumu dobře aproximuje kvantizační šum ideálního A/D převodníku při splnění předpokladu nekorelovanosti se signálem?",
        "options": [
          "Bílý šum s rovnoměrným rozložením amplitud",
          "Blikavý šum (1/f) s exponenciálním rozdělením",
          "Růžový šum s normálním rozdělením",
          "Výstřelový šum s Poissonovým spektrem úměrným f²"
        ],
        "correct": 0,
        "explanation": "Bílý šum s rovnoměrným rozložením amplitud aproximuje kvantizační šum ideálního A/D převodníku za předpokladu nekorelovanosti šumu se signálem.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co popisuje zkratka AWGN (Additive White Gaussian Noise)?",
        "options": [
          "Šum, který se sčítá s užitečným signálem, má ploché frekvenční spektrum a normální rozdělení amplitud",
          "Šum s frekvenční závislostí 1/f a rovnoměrným rozdělením amplitud",
          "Multiplikativní šum vznikající výhradně na diodových přechodech",
          "Deterministický harmonický signál s proměnnou fází"
        ],
        "correct": 0,
        "explanation": "AWGN znamená aditivní bílý Gaussův šum: „White“ určuje ploché spektrum ve frekvenci a „Gaussian“ normální rozdělení pravděpodobnosti okamžitých amplitud.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-12",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Při pokojové teplotě T = 300 K je mezní kvantová frekvence kT/h ≈ 6,25 THz. Jaký je pokles tepelné PSD oproti klasickému Johnson–Nyquistovu vztahu v pásmu do 10 GHz?",
        "options": [
          "Klesne na přibližně 58 % klasické hodnoty",
          "Klesne přibližně o 10 %",
          "Pokles je menší než 0,08 %, křivky se prakticky překrývají",
          "Tepelný šum při 10 GHz zcela vymizí"
        ],
        "correct": 2,
        "explanation": "10 GHz = 0,01 THz ≪ 6,25 THz, takže v pásmu 0–10 GHz je pokles menší než 0,08 % (na 58 % klesne tepelná PSD při 300 K až na frekvenci 6,25 THz).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je dostupný výkon tepelného šumu rezistoru do přizpůsobené zátěže při teplotě 27 °C (300,15 K) a šířce pásma B = 1 Hz?",
        "options": [
          "4,14·10⁻¹³ W (≈ −93,8 dBm)",
          "0,57 µW",
          "1,38·10⁻²³ W",
          "4,14·10⁻²¹ W (≈ −173,8 dBm)"
        ],
        "correct": 3,
        "explanation": "Ze vzorce P_n = kTB pro T = 300,15 K a B = 1 Hz vychází P_n = 4,14·10⁻²¹ W ≈ −173,8 dBm (hodnota −93,8 dBm platí až pro B = 100 MHz).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-14",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jak se změní efektivní hodnota výstřelového šumového proudu i_N = √(2eIB), jestliže střední proud polovodičem I vzroste 4× při nezměněné šířce pásma B?",
        "options": [
          "Vzroste 4×",
          "Vzroste 2×",
          "Klesne na polovinu",
          "Zůstane stejná, protože výstřelový šum nezávisí na proudu"
        ],
        "correct": 1,
        "explanation": "Protože i_N = √(2eIB) je úměrné odmocnině ze středního proudu I, čtyřnásobné zvýšení proudu I zvýší efektivní šumový proud i_N právě dvakrát (zatímco výkon P_N vzroste 4×).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se změní celkový dominantní charakter vnitřního šumu polovodičové součástky při přechodu od velmi nízkých frekvencí k vyšším frekvencím?",
        "options": [
          "Na nízkých frekvencích převládá tepelný šum, na vysokých roste 1/f šum",
          "Na nízkých frekvencích převládá blikavý (1/f) šum, s rostoucí frekvencí klesá a převládne téměř stálý tepelný a výstřelový šum",
          "Šumová hustota je na všech frekvencích nulová kromě mezní frekvence",
          "Výstřelový šum klesá jako 1/f², takže na vysokých frekvencích zůstává jen blikavý šum"
        ],
        "correct": 1,
        "explanation": "Blikavý (1/f) šum dominuje při nízkých frekvencích; se vzrůstající frekvencí slábne a nad mezní frekvencí převládne téměř konstantní tepelný a výstřelový šum.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-16",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Na stejném rezistoru působí dva vzájemně nekorelované šumy s efektivními napětími U_1 = 3 µV a U_2 = 4 µV. Jaké je výsledné efektivní šumové napětí?",
        "options": [
          "7 µV",
          "5 µV",
          "3,5 µV",
          "12 µV"
        ],
        "correct": 1,
        "explanation": "Nekorelované šumy se sčítají ve výkonech (kvadrátech efektivních napětí): U_celk = √(3² + 4²) = √(9 + 16) = 5 µV.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je šumový činitel F a šumové číslo F_dB zesilovače, má-li na vstupu SNR_in = 10⁶ (60 dB) a na výstupu SNR_out = 2,5·10⁵ (54 dB)?",
        "options": [
          "F = 0,25 a F_dB = −6 dB",
          "F = 2 a F_dB = 3 dB",
          "F = 6 a F_dB = 10 dB",
          "F = 4 a F_dB = 6 dB"
        ],
        "correct": 3,
        "explanation": "Šumový činitel je F = SNR_in / SNR_out = 10⁶ / (2,5·10⁵) = 4, což v decibelech dává F_dB = 10·log₁₀(4) = 6 dB (rozdíl 60 dB − 54 dB = 6 dB).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-18",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Které tvrzení o změně frekvence na vyšší hodnotu za účelem potlačení šumu v měření je přesné?",
        "options": [
          "Vyšší frekvence úplně odstraní veškeré vnitřní šumy součástky",
          "Vyšší frekvence může omezit blikavý (1/f) šum, ale neodstraní bílé šumové pozadí (tepelný a výstřelový šum)",
          "Vyšší frekvence zvýší 1/f šum a potlačí tepelný šum",
          "Frekvence nemá na žádný typ vnitřního šumu vliv"
        ],
        "correct": 1,
        "explanation": "Jak uvádí přehled vnitřních šumů na str. 27, vyšší frekvence může omezit 1/f šum, ale neodstraní šumové pozadí tvořené tepelným a výstřelovým šumem.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Šum je realizace náhodného procesu, jehož průměrná hodnota i velikost kolísání jsou v čase vždy nutně stacionární (konstantní).",
        "correct": false,
        "explanation": "Průměrná hodnota šumu i velikost jeho kolísání se mohou v čase měnit — šum tedy nemusí být nutně stacionární.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-20",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Aperiodický signál (například jednotlivý impulz) může být deterministický.",
        "correct": true,
        "explanation": "Deterministické dělení závisí na předvídatelnosti průběhu podle modelu či funkce, nikoli na periodicitě — jednotlivý deterministický impulz je aperiodický a zároveň deterministický.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-21",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Tepelný šum rezistoru vzniká pouze tehdy, když rezistorem protéká nenulový stejnosměrný proud z vnějšího zdroje.",
        "correct": false,
        "explanation": "Tepelný šum vzniká náhodným tepelným pohybem nosičů náboje a existuje na svorkách rezistoru i bez přiloženého napětí a bez protékajícího proudu.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-22",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Bílý šum s nekonečným frekvenčním rozsahem je reálný fyzikální signál měřitelný běžným osciloskopem.",
        "correct": false,
        "explanation": "Bílý šum s nekonečným frekvenčním rozsahem by měl nekonečný celkový výkon a je pouze teoretickým modelem; v praxi považujeme šum za bílý v pásmu, kde má přibližně konstantní PSD.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-23",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Dostupný výkon tepelného šumu do přizpůsobené zátěže P_n = kTB závisí na termodynamické teplotě T a šířce pásma B, nikoli však na odporu R.",
        "correct": true,
        "explanation": "V poměru P_n = u_n,rms² / (4R) = 4kTRB / (4R) se odpor R vykrátí, takže dostupný výkon do přizpůsobené zátěže činí P_n = kTB.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-24",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Frekvenční filtrace dokáže spolehlivě odstranit i tu část šumu, která leží přímo ve stejném frekvenčním pásmu jako užitečný signál.",
        "correct": false,
        "explanation": "Frekvenční filtr propouští užitečné frekvence a tlumí šum mimo toto pásmo; šum ležící uvnitř pásma užitečného signálu odstranit nedokáže.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Při měření obvykle uvažujeme aditivní model: naměřený signál = užitečný signál + ___.",
        "acceptedAnswers": [
          "šum",
          "sum"
        ],
        "displayAnswer": "šum",
        "explanation": "Naměřený signál bývá v praxi součtem užitečného signálu a nežádoucího náhodného kolísání — šumu.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Signál, který je diskrétní v čase i v hodnotách (kódovatelný do bitů), se nazývá ___ signál.",
        "acceptedAnswers": [
          "číslicový",
          "cislicovy",
          "digitální",
          "digitalni"
        ],
        "displayAnswer": "číslicový",
        "explanation": "V tabulce na str. 8 je signál s diskrétním časem n a diskrétními hodnotami definován jako číslicový signál.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-27",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Vztah e^(±jφ) = cos(φ) ± j·sin(φ) mezi komplexní exponenciálou a goniometrickými funkcemi se nazývá ___ identita.",
        "acceptedAnswers": [
          "Eulerova",
          "eulerova"
        ],
        "displayAnswer": "Eulerova",
        "explanation": "Jde o Eulerovu identitu, která tvoří základ Fourierovy transformace a komplexního zápisu spektra.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Plocha pod křivkou jednostranné spektrální výkonové hustoty G⁺(f) v intervalu [f_1, f_2] udává celkový ___ v daném pásmu.",
        "acceptedAnswers": [
          "výkon",
          "vykon"
        ],
        "displayAnswer": "výkon",
        "explanation": "PSD udává výkon na jednotku frekvence [W/Hz], takže integrál G⁺(f) přes pásmo [f_1, f_2] je celkový výkon P[f_1, f_2] (pro napěťovou PSD pak střední kvadrát napětí).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Blikavý šum se jinak označuje jako flicker šum, růžový (pink) šum nebo ___ šum.",
        "acceptedAnswers": [
          "1/f",
          "1 / f"
        ],
        "displayAnswer": "1/f",
        "explanation": "Blikavý šum má proudovou PSD přibližně nepřímo úměrnou frekvenci (G_i(f) = K·I^m / f^n s n ≈ 1), proto se označuje jako 1/f šum.",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-04-q-30",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Šumový ___ F je bezrozměrný poměr vstupního a výstupního odstupu signál–šum (F = SNR_in / SNR_out).",
        "acceptedAnswers": [
          "činitel",
          "cinitel"
        ],
        "displayAnswer": "činitel",
        "explanation": "Šumový činitel F je bezrozměrný poměr SNR_in / SNR_out, zatímco jeho vyjádření v decibelech F_dB = 10·log₁₀(F) se nazývá šumové číslo (NF).",
        "ref": {
          "file": "04. Signály a šum v měření.pdf",
          "page": 36,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-05",
    "num": 5,
    "code": "MT 5",
    "title": "Impedanční přizpůsobení",
    "shortTitle": "Impedanční přizpůsobení",
    "sourceFiles": [
      "05__Impedanční_přizpůsobení.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "impedance_matching",
    "estimatedMinutes": 35,
    "tags": [
      "Impedance",
      "Komplexní čísla",
      "Fázory",
      "Výkonové přizpůsobení",
      "Přenosové vedení",
      "Koeficient odrazu",
      "PSV (SWR)",
      "Útlum odrazu"
    ],
    "summary": {
      "overview": "Modul pokrývá základy střídavých obvodů od efektivní hodnoty, komplexních čísel a fázorů přes impedanci pasivních prvků a rezonanci křemenného krystalu až po teorii impedančního přizpůsobení zdrojů a zátěží. Druhá část se věnuje vysokofrekvenčním přenosovým vedením, primárním parametrům a charakteristické impedanci Z_0, vlnovým odrazům, koeficientu odrazu Γ, útlumu odrazu RL a poměru stojatých vln (PSV).",
      "sections": [
        {
          "heading": "Stejnosměrný vs. střídavý signál a efektivní hodnota",
          "bullets": [
            "**Stejnosměrný proud a napětí (DC)**: Proud teče jedním směrem a napětí má stálou polaritu (+ nebo −); příkladem jsou baterie, akumulátory nebo napájení elektroniky.",
            "**Střídavý proud a napětí (AC)**: Proud periodicky mění směr a napětí mění polaritu (např. elektrická síť nebo signál z generátoru); označení AC a DC se běžně používá i pro napětí, přestože původně označují druh proudu.",
            "**Efektivní hodnota (U_ef)**: Porovnává tepelný účinek střídavého a stejnosměrného napětí na stejném rezistoru — střídavé napětí 230 V má na rezistoru stejný průměrný tepelný účinek jako 230 V stejnosměrných.",
            "**Síťové napětí 230 V / 50 Hz**: Pro sinusový průběh platí U_ef = U_AMP / √2; efektivní hodnotě 230 V odpovídá amplituda (špička) přibližně 325 V a perioda 20 ms."
          ],
          "callout": {
            "type": "tip",
            "title": "Efektivní hodnota vs. amplituda",
            "text": "Multimetry a štítky spotřebičů udávají efektivní hodnotu U_ef (230 V), ale izolace součástek musí vydržet špičkovou hodnotu U_AMP = √2 · U_ef ≈ 325 V (mezi špičkami ~650 V)."
          }
        },
        {
          "heading": "Komplexní čísla, komplexní rovina a fázory",
          "bullets": [
            "**Komplexní číslo**: Z = a + j·b spojuje reálnou část Re(Z) = a a imaginární část Im(Z) = b do jednoho matematického objektu, přičemž imaginární jednotka splňuje j² = −1 (v elektrotechnice se píše j, protože i označuje proud).",
            "**Tři rovnocenné zápisy**: Algebraický (Z = a + j·b), goniometrický (Z = |Z|·(cos φ + j·sin φ)) a exponenciální (Z = |Z|·e^(jφ)), kde modul |Z| = √(a² + b²) a argument φ = atan2(b, a).",
            "**Komplexní rovina a sdružené číslo Z***: Reálná část se vynáší vodorovně, imaginární svisle; každé číslo je bod i vektor. Komplexně sdružené číslo Z* = a − j·b vznikne zrcadlením podle reálné osy a násobení e^(jφ) otočí vektor o úhel φ.",
            "**Fázory**: Popisují sinusový ustálený stav při jedné frekvenci pomocí efektivní hodnoty a fáze: U = U_RMS·e^(jφ_u) a I = I_RMS·e^(jφ_i). Podíl fázorů dává impedanci Z = U / I = (U_RMS / I_RMS)·e^(j(φ_u − φ_i)), kde modul udává poměr efektivních hodnot a argument fázový posun napětí vůči proudu."
          ],
          "table": {
            "caption": "Operace s komplexními čísly a vhodné tvary zápisu",
            "headers": [
              "Operace",
              "Vhodný tvar",
              "Pravidlo a výsledek"
            ],
            "rows": [
              [
                "Sčítání",
                "Algebraický",
                "Sčítáme složky: Z₁ + Z₂ = (a + c) + j(b + d)"
              ],
              [
                "Odčítání",
                "Algebraický",
                "Odčítáme složky: Z₁ − Z₂ = (a − c) + j(b − d)"
              ],
              [
                "Násobení",
                "Exponenciální / goniometrický",
                "Velikosti násobíme, úhly sčítáme: Z₁·Z₂ = r₁r₂·e^(j(φ₁ + φ₂))"
              ],
              [
                "Dělení (Z₂ ≠ 0)",
                "Exponenciální / goniometrický",
                "Velikosti dělíme, úhly odčítáme: Z₁ / Z₂ = (r₁/r₂)·e^(j(φ₁ − φ₂))"
              ]
            ]
          }
        },
        {
          "heading": "Impedance prvků a rezonance křemenného krystalu",
          "bullets": [
            "**Impedance Z [Ω]**: Rozšiřuje pojem odporu pro střídavé obvody jako součet rezistance R a reaktance X: Z = R + j·X.",
            "**Impedance ideálních prvků**: Rezistor má Z_R = R; cívka má Z_L = j·X_L = j·ωL (kde X_L = ωL); kondenzátor má Z_C = −j·X_C = −j/(ωC) = 1/(jωC) (kde X_C = 1/(ωC)).",
            "**Mezní frekvenční chování**: Při ω = 0 Hz (DC) má cívka X_L = 0 (zkrat, I = max) a kondenzátor X_C = ∞ (rozpojení, I = 0); při ω → ∞ je cívka rozpojená (X_L = ∞, I = 0) a kondenzátor má X_C = 0 (I = max).",
            "**Křemenný krystal v laboratorní úloze**: Náhradní obvod tvoří sériová větev R_s, L_s, C_s s paralelní kapacitou C_p. Při měření napětí U_r = I·R na sériovém rezistoru odpovídá vrchol sériové rezonanci (minimum |Z| krystalu) a propad paralelní rezonanci (maximum |Z| krystalu)."
          ],
          "callout": {
            "type": "warning",
            "title": "Pozor na interpretaci grafu krystalu",
            "text": "Měřený graf v úloze s křemenným krystalem zobrazuje napětí U_r = I·R na sériovém měřicím rezistoru (úměrné proudu), nikoli přímo |Z|. Vrchol křivky znamená minimum impedance (sériová rezonance) a propad znamená maximum impedance (paralelní rezonance)."
          }
        },
        {
          "heading": "Druhy přizpůsobení, maximální výkon a AC obvody",
          "bullets": [
            "**Maximální přenos výkonu (DC / odporová zátěž)**: Pro zdroj s konstantním napětím U > 0 a vnitřním odporem R_i > 0 je výkon P = R_L·(U / (R_i + R_L))² největší při R_L = R_i (P_max = U² / (4·R_i)), ale účinnost je jen η = R_L / (R_L + R_i) = 50 %.",
            "**Pokles napětí zatížením**: S rostoucím poměrem R_L / R_i klesá chyba zatížením a roste účinnost k 100 %. Pravidlo pro chybu pod 1 % vyžaduje R_L ≥ 100·R_i (přesně −0,99 %).",
            "**Komplexně sdružené přizpůsobení (AC)**: Při zvolené frekvenci f₀ nastává maximum činného výkonu při Z_L(f₀) = Z_i*(f₀), tedy R_L = R_i a X_L = −X_i (reaktance zdroje a zátěže se vyruší, např. Z_i = 50 + j20 Ω a Z_L = 50 − j20 Ω). Protože reaktance závisí na frekvenci, platí přizpůsobení jen v omezeném pásmu.",
            "**Přizpůsobovací obvody**: Transformátory nebo sítě L-, π- a T-článků z cívek a kondenzátorů transformují Z_L tak, aby vstupní impedance byla Z_in = Z_i* (případně Z_in = Z_0). Reálné obvody však mají vlastní ztráty a omezené pracovní pásmo."
          ],
          "table": {
            "caption": "Přehled druhů impedančního přizpůsobení a poklesu napětí zatížením",
            "headers": [
              "Typ přizpůsobení",
              "Podmínka",
              "Vlastnosti a účinnost",
              "Typické použití"
            ],
            "rows": [
              [
                "Výkonové",
                "R_L = R_i",
                "P_max = U²/(4R_i), η = 50 %, pokles napětí −50 %",
                "VF technika, přijímače, energy harvesting, bezdrátový přenos"
              ],
              [
                "Napěťové",
                "R_L ≫ R_i",
                "η → 100 %, výkon klesá; pro chybu < 1 % platí R_L ≥ 100·R_i (−0,99 %)",
                "Audio, měřicí vstupy (osciloskop, voltmetr)"
              ],
              [
                "Proudové",
                "R_L ≪ R_i",
                "Téměř konstantní proud nezávislý na zátěži, napětí dáno Z_L",
                "LED driver, proudová smyčka 4–20 mA, zdroj proudu"
              ],
              [
                "Vlnové",
                "Z_L = Z_0",
                "Přenos výkonu po vedení bez odrazů (Γ = 0, PSV = 1)",
                "VF technika, koaxiální a vysokorychlostní spoje"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Zkoušková klasika: P_max vs. účinnost",
            "text": "Při výkonovém přizpůsobení (R_L = R_i) odebíráme ze zdroje maximální možný výkon P_max = U²/(4·R_i), ale účinnost přenosu je přesně 50 %, protože stejný výkon se ztrácí uvnitř zdroje na R_i. Pro U = 20 V a R_i = 50 Ω je I_L = 0,2 A, U_L = 10 V a P_max = 2 W."
          }
        },
        {
          "heading": "Přenosová vedení, rychlost šíření a charakteristická impedance",
          "bullets": [
            "**Kdy je kabel přenosovým vedením**: Při nízkých kmitočtech je napětí podél drátu v daném okamžiku stejné; u vysokých kmitočtů nebo rychlých hran se šíří vlna a kabel se chová jako vedení, pokud je delší než asi λ/8 (až λ/10), kde λ = v / f. U rychlých impulsů rozhoduje šířka spektra hrany, nikoli opakovací kmitočet.",
            "**Rychlost šíření a vlnová délka**: Ve vakuu c ≈ 300 000 km/s (λ = 300 / f_MHz [m]); v koaxiálním kabelu s polyetylenem (ε_r ≈ 2,3) je v = c / √ε_r ≈ 0,66·c, zpoždění ≈ 5 ns/m a λ ≈ 200 / f_MHz [m]. Například kabel dlouhý 10 m zpozdí signál o ~50 ns.",
            "**Nesymetrická vs. symetrická vedení**: U koaxiálu vede signál střední vodič a vnější vodič tvoří zpětnou cestu i stínění (nemusí být ochrannou zemí); u mikropásku je zpětnou cestou zemní plocha pod páskem. Symetrické vedení (kroucená dvojlinka) má stejné impedance obou vodičů vůči referenci — přímé uzemnění jednoho vodiče symetrii poruší.",
            "**Primární parametry a charakteristická impedance Z_0**: Homogenní vedení modelujeme úseky dx s parametry na metr R', L', C', G'. Charakteristická impedance Z_0 = U⁺ / I⁺ = √((R' + jωL') / (G' + jωC')) pro bezeztrátové vedení (R' = 0, G' = 0) přechází na reálnou hodnotu Z_0 = √(L' / C'), která je dána geometrií a materiály a nezávisí na délce vedení.",
            "**Typické hodnoty Z_0 v praxi**: 50 Ω pro VF a měřicí techniku (kompromis mezi ≈ 77 Ω pro nejmenší útlum a ≈ 30 Ω pro největší výkon koaxu se vzduchovým dielektrikem), 75 Ω pro TV/video a anténní rozvody (nejmenší útlum), 100 Ω diferenciálně pro Ethernet (kroucená dvojlinka) a 90 Ω diferenciálně pro USB na DPS."
          ],
          "table": {
            "caption": "Primární parametry přenosového vedení na jednotku délky",
            "headers": [
              "Parametr",
              "Jednotka",
              "Fyzikální význam"
            ],
            "rows": [
              [
                "R′",
                "Ω/m",
                "Podélný odpor vodičů (ztráty; s kmitočtem roste vlivem skin efektu)"
              ],
              [
                "L′",
                "H/m",
                "Podélná indukčnost (ukládání energie v magnetickém poli kolem vodičů)"
              ],
              [
                "C′",
                "F/m",
                "Příčná kapacita (ukládání energie v elektrickém poli mezi vodiči)"
              ],
              [
                "G′",
                "S/m",
                "Svodová vodivost a ztráty v dielektriku (ztráty)"
              ]
            ]
          }
        },
        {
          "heading": "Odrazy na vedení, koeficient odrazu Γ, útlum odrazu RL a PSV",
          "bullets": [
            "**Přizpůsobené vedení bez odrazu**: Pokud je vedení zakončeno Z_in = Z_0 (např. vysílač–vedení–anténa 50 Ω), nevzniká odražená vlna (Γ = 0, PSV = 1), amplituda podél ideálního vedení je konstantní a vstupní impedance nezávisí na jeho délce.",
            "**Koeficient odrazu Γ a velikost ρ**: Γ = (Z_L − Z_0) / (Z_L + Z_0) je obecně komplexní číslo; velikost ρ = |Γ| ∈ ⟨0, 1⟩ vyjadřuje poměr amplitud odražené a dopadající vlny U_r / U_i. Podíl odraženého výkonu je ρ² = |Γ|² = P_odraž / P_dopad (např. při ρ = 0,2 se odráží 4 %, při ρ = 0,6 je to 36 % a při ρ = 1 nastává úplný odraz a stojatá vlna bez přenosu činného výkonu).",
            "**Útlum odrazu RL (Return Loss)**: RL_dB = −20·log₁₀(ρ) = −10·log₁₀(|Γ|²). Větší RL znamená menší odraz: RL > 20 dB značí odraz méně než 1 % výkonu, RL > 10 dB méně než 10 % výkonu; bez odrazu RL → ∞.",
            "**Poměr stojatých vln PSV (SWR)**: Sčítání dopadající a odražené vlny vytváří podél vedení prostorová maxima a minima amplitudy napětí. PSV = U_AMP,max / U_AMP,min = (U_i + U_r) / (U_i − U_r) = (1 + ρ) / (1 − ρ), inverzně ρ = (PSV − 1) / (PSV + 1). PSV popisuje nepřizpůsobení, nikoli účinnost vysílače nebo antény.",
            "**Důsledky nepřizpůsobení**: Zvýšené napěťové a proudové namáhání součástek (zejména koncového stupně vysílače), přeladění obvodu reaktivní složkou zátěže, zkreslení signálu (překmity a zvonění digitálních hran, „duchové“ v analogovém TV obraze), vznik rezonancí vedení a závislost vstupní impedance na délce kabelu."
          ],
          "table": {
            "caption": "Vztah mezi PSV, velikostí odrazu |Γ|, útlumem odrazu RL a podílem výkonu",
            "headers": [
              "PSV",
              "|Γ| (ρ)",
              "RL [dB]",
              "Odražený výkon [%]",
              "Výkon přijatý zátěží [%]"
            ],
            "rows": [
              [
                "1,2",
                "0,09",
                "20,8",
                "0,8",
                "99,2"
              ],
              [
                "1,5",
                "0,20",
                "14,0",
                "4,0",
                "96,0"
              ],
              [
                "2,0",
                "0,33",
                "9,5",
                "11,1",
                "88,9"
              ],
              [
                "3,0",
                "0,50",
                "6,0",
                "25,0",
                "75,0"
              ],
              [
                "5,0",
                "0,67",
                "3,5",
                "44,4",
                "55,6"
              ],
              [
                "10",
                "0,82",
                "1,7",
                "66,9",
                "33,1"
              ],
              [
                "20",
                "0,90",
                "0,9",
                "81,9",
                "18,1"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Typický výpočet pro Z_0 = 50 Ω a Z_L = 100 Ω",
            "text": "Γ = (100 − 50) / (100 + 50) = 1/3 ≈ 0,33; PSV = (1 + 1/3) / (1 − 1/3) = 2; podíl odraženého výkonu ρ² = (1/3)² = 1/9 ≈ 11,1 %; útlum odrazu RL = −20·log₁₀(1/3) ≈ 9,5 dB."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Efektivní hodnota sinusového napětí U_ef = U_AMP / √2 porovnává tepelný účinek se stejnosměrným napětím (230 V ef. → špička ≈ 325 V).",
        "Výkonové přizpůsobení (R_L = R_i) dává maximum výkonu P_max = U²/(4R_i), ale s účinností pouze η = 50 %.",
        "Napěťové přizpůsobení (R_L ≫ R_i) minimalizuje chybu zatížením: pro chybu pod 1 % musí platit R_L ≥ 100·R_i (−0,99 %).",
        "U střídavých obvodů platí maximální přenos činného výkonu při komplexně sdruženém přizpůsobení Z_L(f₀) = Z_i*(f₀), tedy R_L = R_i a X_L = −X_i.",
        "Kabel se chová jako přenosové vedení při délce > λ/8 (u polyetylenového koaxu v ≈ 0,66·c, zpoždění ≈ 5 ns/m, λ ≈ 200 / f_MHz [m]).",
        "Charakteristická impedance Z_0 = √(L'/C') (bezeztrátově) závisí na geometrii a materiálech, nikdy na délce vedení (50 Ω VF, 75 Ω TV, 100 Ω Ethernet, 90 Ω USB).",
        "Ideální vlnové přizpůsobení (Z_L = Z_0): Γ = 0, PSV = 1, RL → ∞, nulový odraz; odražený podíl výkonu je ρ² = |Γ|²."
      ],
      "keyNumbers": [
        {
          "label": "Špička sítě 230 V",
          "value": "≈ 325 V",
          "note": "U_AMP = 230 · √2; perioda při 50 Hz je 20 ms"
        },
        {
          "label": "Účinnost při R_L = R_i",
          "value": "50 %",
          "note": "Maximální výkon P_max = U²/(4·R_i), polovina výkonu se ztrácí na R_i"
        },
        {
          "label": "Napěťová chyba < 1 %",
          "value": "R_L ≥ 100 · R_i",
          "note": "Přesná relativní chyba při 100 : 1 je −0,99 %"
        },
        {
          "label": "Rychlost v PE koaxiálu",
          "value": "≈ 0,66 c (5 ns/m)",
          "note": "Pro polyetylen ε_r ≈ 2,3; kabel 10 m zpozdí signál o ~50 ns"
        },
        {
          "label": "Hranice vedení",
          "value": "l > λ / 8 (až λ / 10)",
          "note": "Pro 100 MHz v PE koaxu je λ ≈ 1,98 m a λ/8 ≈ 24,7 cm"
        },
        {
          "label": "Z_0 pro VF a měření",
          "value": "50 Ω",
          "note": "Kompromis mezi 77 Ω (min. útlum) a 30 Ω (max. výkon)"
        },
        {
          "label": "Z_0 pro TV / video / USB / Eth",
          "value": "75 / 90 / 100 Ω",
          "note": "75 Ω koax (min. útlum), 90 Ω USB dif., 100 Ω Ethernet"
        },
        {
          "label": "RL > 20 dB vs. > 10 dB",
          "value": "< 1 % vs. < 10 %",
          "note": "Podíl odraženého výkonu ρ² = |Γ|²"
        }
      ],
      "formulas": [
        {
          "name": "Efektivní hodnota sinusového napětí",
          "formula": "U_ef = U_AMP / √2",
          "units": "V",
          "note": "Pro síť 230 V / 50 Hz vychází amplituda ≈ 325 V.",
          "symbols": [
            {
              "sym": "U_ef",
              "meaning": "efektivní hodnota napětí",
              "unit": "V"
            },
            {
              "sym": "U_AMP",
              "meaning": "amplituda (špičková hodnota) napětí",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Maximální přenos výkonu a účinnost (DC)",
          "formula": "P_max = U² / (4 · R_i)   při R_L = R_i,   η = R_L / (R_L + R_i) = 0,5",
          "units": "W, –",
          "note": "Platí pro zdroj se stálým napětím U a vnitřním odporem R_i.",
          "symbols": [
            {
              "sym": "P_max",
              "meaning": "maximální výkon dodaný do zátěže",
              "unit": "W"
            },
            {
              "sym": "U",
              "meaning": "napětí zdroje naprázdno",
              "unit": "V"
            },
            {
              "sym": "R_i",
              "meaning": "vnitřní odpor zdroje",
              "unit": "Ω"
            },
            {
              "sym": "R_L",
              "meaning": "odpor zátěže",
              "unit": "Ω"
            },
            {
              "sym": "η",
              "meaning": "účinnost přenosu výkonu",
              "unit": "– (nebo %)"
            }
          ]
        },
        {
          "name": "Komplexně sdružené přizpůsobení (AC)",
          "formula": "Z_L(f₀) = Z_i*(f₀)   ⇒   R_L = R_i  a  X_L = −X_i",
          "units": "Ω",
          "note": "Reaktance zdroje a zátěže se při f₀ navzájem vyruší.",
          "symbols": [
            {
              "sym": "Z_L",
              "meaning": "komplexní impedance zátěže",
              "unit": "Ω"
            },
            {
              "sym": "Z_i*",
              "meaning": "komplexně sdružená vnitřní impedance zdroje",
              "unit": "Ω"
            },
            {
              "sym": "R_L, R_i",
              "meaning": "reálné složky (rezistance)",
              "unit": "Ω"
            },
            {
              "sym": "X_L, X_i",
              "meaning": "imaginární složky (reaktance)",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Rychlost šíření a vlnová délka ve vedení",
          "formula": "v = c / √ε_r,   λ = v / f",
          "units": "m/s, m",
          "note": "Ve vzduchu λ = 300/f_MHz [m], v PE koaxiálu λ ≈ 200/f_MHz [m].",
          "symbols": [
            {
              "sym": "v",
              "meaning": "rychlost šíření vlny ve vedení",
              "unit": "m/s"
            },
            {
              "sym": "c",
              "meaning": "rychlost světla ve vakuu (≈ 3·10⁸ m/s)",
              "unit": "m/s"
            },
            {
              "sym": "ε_r",
              "meaning": "relativní permitivita dielektrika",
              "unit": "–"
            },
            {
              "sym": "λ",
              "meaning": "vlnová délka",
              "unit": "m"
            },
            {
              "sym": "f",
              "meaning": "kmitočet signálu",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Charakteristická impedance vedení",
          "formula": "Z_0 = √((R′ + jωL′) / (G′ + jωC′)),   bezeztrátově: Z_0 = √(L′ / C′)",
          "units": "Ω",
          "note": "Poměr napětí a proudu jedné postupné vlny U⁺ / I⁺; nezávisí na délce.",
          "symbols": [
            {
              "sym": "Z_0",
              "meaning": "charakteristická impedance vedení",
              "unit": "Ω"
            },
            {
              "sym": "R′",
              "meaning": "měrný podélný odpor",
              "unit": "Ω/m"
            },
            {
              "sym": "L′",
              "meaning": "měrná podélná indukčnost",
              "unit": "H/m"
            },
            {
              "sym": "C′",
              "meaning": "měrná příčná kapacita",
              "unit": "F/m"
            },
            {
              "sym": "G′",
              "meaning": "měrná svodová vodivost",
              "unit": "S/m"
            }
          ]
        },
        {
          "name": "Koeficient odrazu a útlum odrazu (Return Loss)",
          "formula": "Γ = (Z_L − Z_0) / (Z_L + Z_0),   ρ = |Γ|,   RL_dB = −20·log₁₀(ρ)",
          "units": "–, dB",
          "note": "Podíl odraženého výkonu je ρ² = |Γ|² = P_odraž / P_dopad.",
          "symbols": [
            {
              "sym": "Γ",
              "meaning": "komplexní koeficient odrazu",
              "unit": "–"
            },
            {
              "sym": "ρ",
              "meaning": "velikost odrazu (|Γ| ∈ ⟨0, 1⟩)",
              "unit": "–"
            },
            {
              "sym": "RL_dB",
              "meaning": "útlum odrazu (Return Loss)",
              "unit": "dB"
            },
            {
              "sym": "Z_L",
              "meaning": "impedance zátěže v rovině zakončení",
              "unit": "Ω"
            },
            {
              "sym": "Z_0",
              "meaning": "charakteristická impedance vedení",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Poměr stojatých vln (PSV / SWR)",
          "formula": "PSV = U_AMP,max / U_AMP,min = (1 + ρ) / (1 − ρ),   ρ = (PSV − 1) / (PSV + 1)",
          "units": "–",
          "note": "Pro ideální přizpůsobení platí ρ = 0 a PSV = 1; při úplném odrazu ρ = 1 a PSV → ∞.",
          "symbols": [
            {
              "sym": "PSV",
              "meaning": "poměr stojatých vln (SWR)",
              "unit": "–"
            },
            {
              "sym": "U_AMP,max",
              "meaning": "maximální amplituda napětí podél vedení",
              "unit": "V"
            },
            {
              "sym": "U_AMP,min",
              "meaning": "minimální amplituda napětí podél vedení",
              "unit": "V"
            },
            {
              "sym": "ρ",
              "meaning": "velikost koeficientu odrazu |Γ|",
              "unit": "–"
            }
          ]
        }
      ],
      "mnemonics": [
        "Převod z algebraického tvaru a sčítání: Sčítání a odčítání chce Složky (algebraicky), Součin a podíl chce Velikost a úhel (exponenciálně).",
        "„Sto ku jedné pro procento“: Pro chybu napěťového přenosu pod 1 % musí být R_L alespoň 100× větší než R_i (přesně −0,99 %).",
        "Cívka a kondenzátor při DC (ω = 0): Cívka je jen drát (X_L = 0, zkrat), Kondenzátor má mezeru mezi deskami (X_C = ∞, rozpojeno).",
        "Útlum odrazu 10 a 20 dB: RL > 10 dB propustí zpět pod 10 % výkonu, RL > 20 dB pod 1 % výkonu (každých +10 dB sníží odražený výkon 10×)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání čtyř typů přizpůsobení",
        "headers": [
          "Typ",
          "Podmínka",
          "Co maximalizuje / udržuje",
          "Účinnost η"
        ],
        "rows": [
          [
            "Výkonové",
            "R_L = R_i (Z_L = Z_i*)",
            "Maximální činný výkon v zátěži",
            "50 %"
          ],
          [
            "Napěťové",
            "R_L ≫ R_i (min. 100×)",
            "Neporušené napětí zdroje (nízká chyba)",
            "blíží se 100 %"
          ],
          [
            "Proudové",
            "R_L ≪ R_i",
            "Konstantní proud nezávislý na zátěži",
            "nízká (většina ztrát v R_i)"
          ],
          [
            "Vlnové",
            "Z_L = Z_0",
            "Přenos po vedení bez odrazů (Γ = 0, PSV = 1)",
            "bez ztrát odrazem"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-05-oq-1",
        "difficulty": "zaklad",
        "question": "Vysvětlete fyzikální význam efektivní hodnoty střídavého napětí a odvoďte vztah mezi efektivní a špičkovou hodnotou pro síťové napětí 230 V / 50 Hz.",
        "hint": "Porovnejte tepelný účinek na stejném rezistoru a uveďte poměr √2.",
        "answer": "Efektivní hodnota střídavého napětí je rovna takovému stejnosměrnému napětí, které má na stejném rezistoru stejný průměrný tepelný účinek (230 V AC hřeje stejně jako 230 V DC). Pro sinusový průběh platí U_ef = U_AMP / √2, tedy špičková hodnota (amplituda) je U_AMP = √2 · U_ef. Pro síťové napětí 230 V / 50 Hz vychází amplituda přibližně 325 V a perioda T = 1 / 50 Hz = 20 ms.",
        "keyTerms": [
          "efektivní hodnota",
          "tepelný účinek",
          "amplituda",
          "sinusový průběh"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-2",
        "difficulty": "zaklad",
        "question": "Jak jsou definovány impedance ideálního rezistoru, cívky a kondenzátoru a jak se chovají cívka a kondenzátor v mezních případech ω = 0 Hz a ω → ∞?",
        "hint": "Napište vzorce pro Z_R, Z_L, Z_C a vyhodnoťte reaktance X_L = ωL a X_C = 1/(ωC).",
        "answer": "Impedance Z = R + j·X je komplexní veličina rozšiřující odpor pro střídavé obvody. Ideální rezistor má Z_R = R, cívka Z_L = j·ωL (X_L = ωL) a kondenzátor Z_C = −j/(ωC) = 1/(jωC) (X_C = 1/(ωC)). Pro stejnosměrný proud (ω = 0 Hz) má cívka X_L = 0 (maximální proud, zkrat) a kondenzátor X_C = ∞ (nulový proud, rozpojení). Při ω → ∞ se cívka chová jako rozpojená (X_L = ∞, I = 0) a kondenzátor má nulovou reaktanci (X_C = 0, I = max).",
        "keyTerms": [
          "impedance",
          "reaktance",
          "rezistance",
          "mezní frekvence"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-3",
        "difficulty": "chytak",
        "question": "V laboratorní úloze s křemenným krystalem se na grafu objevuje ostrý vrchol a následný ostrý propad. Jaký je jejich fyzikální význam pro impedanci krystalu a proč nelze graf číst přímo jako průběh |Z|?",
        "hint": "Zkontrolujte, co se v obvodu skutečně měří (U_r = I·R na sériovém rezistoru).",
        "answer": "Graf v laboratorní úloze nezobrazuje přímo modul impedance |Z|, ale napětí U_r = I·R na sériovém měřicím rezistoru, které je úměrné proudu procházejícímu krystalem. Proto vrchol křivky znamená maximum proudu, tedy minimum impedance krystalu — nastává sériová rezonance (sériová větev R_s, L_s, C_s). Naopak propad znamená minimum proudu, tedy maximum impedance — nastává paralelní rezonance za účasti paralelní kapacity C_p.",
        "keyTerms": [
          "křemenný krystal",
          "sériová rezonance",
          "paralelní rezonance",
          "měřicí rezistor"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-4",
        "difficulty": "zkouska",
        "question": "Odvoďte nebo uveďte podmínku maximálního přenosu výkonu ze stejnosměrného zdroje (U, R_i) do odporové zátěže R_L a vysvětlete, jaká je přitom účinnost přenosu. Ověřte na příkladu U = 20 V, R_i = 50 Ω.",
        "hint": "Výkon P = R_L·(U / (R_i + R_L))² má maximum při dP/dR_L = 0.",
        "answer": "Výkon na zátěži P = U²·R_L·(R_i + R_L)⁻² dosahuje maxima při splnění podmínky dP/dR_L = 0, což vede k R_L = R_i. Účinnost přenosu je η = P_out / P_in = R_L / (R_L + R_i) = R_L / (2·R_L) = 0,5 (50 %), protože polovina výkonu se ztrácí uvnitř zdroje. Pro U = 20 V a R_i = R_L = 50 Ω teče proud I_L = 20 / 100 = 0,2 A, napětí na zátěži je U_L = 10 V a maximální výkon činí P_max = 50 · 0,2² = 2 W.",
        "keyTerms": [
          "výkonové přizpůsobení",
          "vnitřní odpor",
          "účinnost 50 %",
          "maximální výkon"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-5",
        "difficulty": "zaklad",
        "question": "Porovnejte výkonové, napěťové a proudové přizpůsobení z hlediska poměru R_L a R_i, účinnosti a uveďte příklady jejich praktického využití.",
        "hint": "Vzpomeňte si na pravidlo 100 : 1 u napěťového přizpůsobení a na proudovou smyčku 4–20 mA.",
        "answer": "Výkonové přizpůsobení (R_L = R_i) maximalizuje výkon v zátěži při účinnosti 50 % a používá se u slabých signálů ve VF technice, přijímačích či energy harvestingu. Napěťové přizpůsobení (R_L ≫ R_i) dosahuje účinnosti blížící se 100 % a minimálního poklesu napětí (pro chybu < 1 % musí být R_L ≥ 100·R_i); využívá se v audiu a na vstupech osciloskopů či voltmetrů. Proudové přizpůsobení (R_L ≪ R_i) udržuje téměř konstantní proud nezávislý na zátěži a uplatňuje se u LED driverů nebo v proudové smyčce 4–20 mA.",
        "keyTerms": [
          "napěťové přizpůsobení",
          "proudové přizpůsobení",
          "chyba zatížením",
          "vstupní odpor"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-6",
        "difficulty": "zkouska",
        "question": "Jak zní podmínka maximálního přenosu činného výkonu ve střídavých obvodech a proč závisí na frekvenci? Jaké obvody se k realizaci tohoto přizpůsobení používají?",
        "hint": "Uveďte komplexně sdružené přizpůsobení Z_L(f₀) = Z_i*(f₀) a sítě L, π, T.",
        "answer": "Ve střídavých obvodech nastává maximum činného výkonu při zvolené frekvenci f₀ při tzv. komplexně sdruženém přizpůsobení: Z_L(f₀) = Z_i*(f₀), což znamená rovnost rezistancí R_L = R_i a opačné reaktance X_L = −X_i (reaktance zdroje a zátěže se navzájem vyruší). Protože reaktance cívek a kondenzátorů se s frekvencí mění, přizpůsobení platí jen pro určitou frekvenci či úzké pásmo. K transformaci impedance zátěže se mezi zdroj a zátěž vkládají transformátory nebo přizpůsobovací sítě L, π a T z cívek a kondenzátorů (reálné obvody mají vlastní ztráty).",
        "keyTerms": [
          "komplexně sdružené přizpůsobení",
          "reaktance",
          "L/π/T-článek",
          "transformátor"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-7",
        "difficulty": "chytak",
        "question": "Podle jakého kritéria poznáme, že propojovací kabel již nemůžeme považovat za obyčejný spojovací drát, ale za přenosové vedení? Co rozhoduje u rychlých digitálních impulsů?",
        "hint": "Kritická délka je λ/8 (až λ/10); u impulsů nejde jen o opakovací kmitočet.",
        "answer": "Kabel se začíná chovat jako přenosové vedení, jakmile je jeho délka větší než přibližně λ/8 (až λ/10), kde λ = v / f. Například pro 100 MHz v polyetylenovém koaxiálním kabelu (v ≈ 0,66·c) je λ ≈ 1,98 m, takže hranice λ/8 činí jen asi 24,7 cm a metrový kabel už je jasným vedením. Chytákem u rychlých digitálních impulsů je, že o potřebě uvažovat vedení nerozhoduje nízký opakovací kmitočet impulsů, ale šířka spektra strmé náběžné/sestupné hrany.",
        "keyTerms": [
          "λ/8",
          "vlnová délka",
          "šířka spektra hrany",
          "zpoždění signálu"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-8",
        "difficulty": "zkouska",
        "question": "Vyjmenujte čtyři primární parametry homogenního přenosového vedení, uveďte jejich jednotky a fyzikální význam a napište vzorec pro charakteristickou impedanci Z_0.",
        "hint": "Dva parametry popisují ztráty (R′, G′) a dva ukládání energie (L′, C′).",
        "answer": "Primární parametry na jednotku délky jsou: podélný odpor vodičů R′ [Ω/m] (ztráty, s frekvencí roste vlivem skin efektu), podélná indukčnost L′ [H/m] (energie v magnetickém poli), příčná kapacita C′ [F/m] (energie v elektrickém poli) a příčná svodová vodivost G′ [S/m] (ztráty v dielektriku). Z nich se odvodí charakteristická impedance Z_0 = U⁺/I⁺ = √((R′ + jωL′)/(G′ + jωC′)), která se u bezeztrátového vedení (R′ = 0, G′ = 0) zjednoduší na reálnou hodnotu Z_0 = √(L′/C′), danou geometrií a materiály a nezávislou na délce vedení.",
        "keyTerms": [
          "primární parametry",
          "skin efekt",
          "charakteristická impedance",
          "bezeztrátové vedení"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-9",
        "difficulty": "zkouska",
        "question": "Vypočítejte koeficient odrazu Γ, poměr stojatých vln PSV, útlum odrazu RL [dB] a procento odraženého výkonu pro vedení o Z_0 = 50 Ω zakončené zátěží Z_L = 100 Ω.",
        "hint": "Použijte Γ = (Z_L − Z_0)/(Z_L + Z_0), PSV = (1 + ρ)/(1 − ρ) a ρ² pro odražený výkon.",
        "answer": "Koeficient odrazu je Γ = (100 − 50) / (100 + 50) = 50 / 150 = 1/3 (ρ = |Γ| ≈ 0,33). Poměr stojatých vln vychází PSV = (1 + 1/3) / (1 − 1/3) = (4/3) / (2/3) = 2. Podíl odraženého výkonu je ρ² = (1/3)² = 1/9 ≈ 11,1 % (zátěž přijme 88,9 % výkonu) a útlum odrazu je RL = −20·log₁₀(1/3) ≈ 9,5 dB.",
        "keyTerms": [
          "koeficient odrazu",
          "PSV",
          "útlum odrazu",
          "odražený výkon"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-oq-10",
        "difficulty": "chytak",
        "question": "Jaké praktické důsledky má impedanční nepřizpůsobení vedení a proč může pouhá změna délky kabelu ovlivnit funkci obvodu?",
        "hint": "Rozlišujte mezi přizpůsobeným zakončením Z_in = Z_0 a nepřizpůsobeným vedením.",
        "answer": "Nepřizpůsobení způsobuje napěťové a proudové namáhání součástek (zejména koncového stupně vysílače v maximech stojaté vlny), přeladění laděných obvodů reaktivní složkou zátěže, zkreslení signálu odrazy (překmity a zvonění digitálních hran, „duchy“ v analogové TV), vznik frekvenčně selektivních rezonancí vedení a ztrátu přenášeného výkonu vícenásobnými odrazy. Navíc při nepřizpůsobení závisí vstupní impedance vedení na jeho délce, takže zkrácení či prodloužení kabelu mění impedanci, kterou vidí zdroj (na rozdíl od ideálně zakončeného vedení Z_in = Z_0, kde Z_in na délce nezávisí).",
        "keyTerms": [
          "namáhání součástek",
          "zvonění hran",
          "rezonance vedení",
          "vliv délky kabelu"
        ],
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 35,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-05-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je přibližná špičková hodnota (amplituda) sinusového síťového napětí s efektivní hodnotou 230 V?",
        "options": [
          "325 V",
          "230 V",
          "163 V",
          "460 V"
        ],
        "correct": 0,
        "explanation": "Pro sinusový průběh platí U_AMP = √2 · U_ef ≈ 1,414 · 230 V ≈ 325 V.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Proč se v elektrotechnice místo i používá pro imaginární jednotku písmeno j?",
        "options": [
          "Protože písmeno i je obsazeno pro Eulerovo číslo",
          "Protože písmeno i v elektrotechnice často označuje elektrický proud",
          "Protože j znamená jmenovitou impedanci",
          "Protože i platí pouze pro stejnosměrné obvody"
        ],
        "correct": 1,
        "explanation": "V elektrotechnice se používá j (j² = −1), aby nedocházelo k záměně s označením proudu i.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který tvar zápisu komplexního čísla je nejvhodnější pro jeho sčítání a odčítání?",
        "options": [
          "Exponenciální tvar",
          "Goniometrický tvar",
          "Algebraický tvar",
          "Logaritmický tvar"
        ],
        "correct": 2,
        "explanation": "Při sčítání a odčítání sčítáme či odčítáme reálné a imaginární složky zvlášť, což vyžaduje algebraický tvar Z = a + j·b.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je správný vztah pro impedanci ideálního kondenzátoru Z_C?",
        "options": [
          "Z_C = j·ωC",
          "Z_C = −j·ωC",
          "Z_C = j / (ωC)",
          "Z_C = −j / (ωC) = 1 / (jωC)"
        ],
        "correct": 3,
        "explanation": "Reaktance kondenzátoru je X_C = 1/(ωC) a jeho impedance je Z_C = −j·X_C = −j/(ωC) = 1/(jωC).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-5",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "V laboratorní úloze s křemenným krystalem měříme napětí U_r = I·R na sériovém měřicím rezistoru. Čemu odpovídá ostrý vrchol na tomto grafu?",
        "options": [
          "Sériové rezonanci, kdy má impedance krystalu minimum",
          "Sériové rezonanci, kdy má impedance krystalu maximum",
          "Paralelní rezonanci, kdy má impedance krystalu minimum",
          "Paralelní rezonanci, kdy je proud obvodem nulový"
        ],
        "correct": 0,
        "explanation": "Napětí na sériovém rezistoru je úměrné proudu (U_r = I·R). Vrchol tedy značí maximum proudu a minimum impedance krystalu, což je sériová rezonance.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-6",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je účinnost přenosu výkonu η ze stejnosměrného zdroje (U, R_i) do odporové zátěže při dosažení maximálního výkonu (R_L = R_i)?",
        "options": [
          "100 %",
          "50 %",
          "75 %",
          "25 %"
        ],
        "correct": 1,
        "explanation": "Účinnost je η = R_L / (R_L + R_i); pro R_L = R_i je η = R_L / (2·R_L) = 0,5 = 50 %.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Zdroj má napětí naprázdno U = 20 V a vnitřní odpor R_i = 50 Ω. Jaký maximální výkon může dodat do odporové zátěže R_L?",
        "options": [
          "8 W",
          "4 W",
          "2 W",
          "1 W"
        ],
        "correct": 2,
        "explanation": "Při R_L = R_i = 50 Ω teče proud I_L = 20 / (50 + 50) = 0,2 A a výkon na zátěži je P_max = R_L·I_L² = 50 · 0,04 = 2 W (nebo U²/(4·R_i) = 400/200 = 2 W).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která aplikace je typickým příkladem proudového přizpůsobení (R_L ≪ R_i)?",
        "options": [
          "Vstup digitálního osciloskopu",
          "Připojení mikrofonu k audio předzesilovači",
          "Připojení antény k VF vysílači",
          "Proudová smyčka 4–20 mA a LED driver"
        ],
        "correct": 3,
        "explanation": "Proudové přizpůsobení (R_L ≪ R_i) udržuje téměř konstantní proud nezávislý na zátěži; typicky jde o LED drivery a průmyslovou proudovou smyčku 4–20 mA.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká musí být podle praktického pravidla pro napěťové přizpůsobení velikost R_L vůči R_i, aby chyba zatížením (pokles napětí) byla menší než 1 %?",
        "options": [
          "R_L musí být alespoň 100× větší než R_i",
          "R_L musí být alespoň 10× větší než R_i",
          "R_L musí být rovno R_i",
          "R_L musí být alespoň 1000× menší než R_i"
        ],
        "correct": 0,
        "explanation": "Při poměru R_L / R_i = 100 : 1 je relativní chyba zatížením −0,99 %, což je hranice použitelnosti pro chybu pod 1 %.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Zdroj střídavého signálu má při frekvenci f₀ vnitřní impedanci Z_i = 50 + j20 Ω. Jaká musí být impedance zátěže Z_L pro maximální přenos činného výkonu?",
        "options": [
          "Z_L = 50 + j20 Ω",
          "Z_L = 50 − j20 Ω",
          "Z_L = −50 + j20 Ω",
          "Z_L = 50 Ω"
        ],
        "correct": 1,
        "explanation": "Komplexně sdružené přizpůsobení vyžaduje Z_L(f₀) = Z_i*(f₀), tedy stejnou rezistanci (50 Ω) a opačnou reaktanci (−j20 Ω).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-11",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak se v koaxiálním kabelu s polyetylenem (ε_r ≈ 2,3) pohybuje elektromagnetická vlna a jaké je orientační zpoždění na metr délky?",
        "options": [
          "Přibližně 1,0 c a zpoždění 3,3 ns/m",
          "Přibližně 0,33 c a zpoždění 10 ns/m",
          "Přibližně 0,66 c a zpoždění 5 ns/m",
          "Přibližně 0,50 c a zpoždění 1 ns/m"
        ],
        "correct": 2,
        "explanation": "Rychlost šíření je v = c / √ε_r ≈ 0,66·c, čemuž odpovídá zpoždění signálu zhruba 5 ns/m (10 m kabel zpozdí signál asi o 50 ns).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je přibližná vlnová délka λ a hranice λ/8 pro signál o frekvenci 100 MHz v polyetylenovém koaxiálním kabelu (v ≈ 0,66·c)?",
        "options": [
          "λ ≈ 3 m, λ/8 ≈ 37,5 cm",
          "λ ≈ 19,8 cm, λ/8 ≈ 2,5 cm",
          "λ ≈ 198 m, λ/8 ≈ 24,7 m",
          "λ ≈ 1,98 m, λ/8 ≈ 24,7 cm"
        ],
        "correct": 3,
        "explanation": "Pro koaxiální kabel platí λ ≈ 200 / f_MHz [m], přesněji pro 0,66·c vychází při 100 MHz vlnová délka 1,98 m a hranice λ/8 ≈ 24,7 cm.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Které dva primární parametry přenosového vedení popisují ztráty energie?",
        "options": [
          "R′ [Ω/m] a G′ [S/m]",
          "L′ [H/m] a C′ [F/m]",
          "R′ [Ω/m] a L′ [H/m]",
          "C′ [F/m] a G′ [S/m]"
        ],
        "correct": 0,
        "explanation": "Podélný odpor vodičů R′ a příčná svodová vodivost dielektrika G′ popisují ztráty, zatímco L′ a C′ popisují ukládání energie v polích.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Proč se ve VF a měřicí technice standardně používá charakteristická impedance 50 Ω?",
        "options": [
          "Je to hodnota s absolutně nejmenším možným útlumem kabelu",
          "Je to kompromis mezi nejmenším útlumem (≈ 77 Ω) a největším přenositelným výkonem (≈ 30 Ω)",
          "Odpovídá to impedanci kroucené dvojlinky Ethernetu",
          "Je to maximální impedance, kterou lze vyrobit s polyetylenem"
        ],
        "correct": 1,
        "explanation": "Hodnota 50 Ω u koaxiálního kabelu se vzduchovým dielektrikem představuje technický kompromis mezi minimálním útlumem (≈ 77 Ω) a maximálním přenositelným výkonem (≈ 30 Ω).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vedení o Z_0 = 50 Ω má na konci odraženou vlnu o velikosti ρ = 0,60. Kolik procent dopadajícího výkonu se odráží zpět?",
        "options": [
          "60 %",
          "6 %",
          "36 %",
          "64 %"
        ],
        "correct": 2,
        "explanation": "Podíl odraženého výkonu je ρ² = |Γ|² = 0,60² = 0,36, tedy 36 %.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co znamená, když je útlum odrazu (Return Loss) větší než 20 dB?",
        "options": [
          "Odráží se více než 20 % výkonu",
          "Odráží se přibližně 10 % výkonu",
          "Vedení je v úplném zkratu a PSV → ∞",
          "Odráží se méně než 1 % dopadajícího výkonu"
        ],
        "correct": 3,
        "explanation": "Ze vztahu RL_dB = −10·log₁₀(|Γ|²) vyplývá, že při RL > 20 dB je podíl odraženého výkonu |Γ|² < 10⁻² = 1 %.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Podél vedení naměříme dopadající amplitudu U_i = 2 V a odraženou amplitudu U_r = 1 V (tedy U_AMP,max = 3 V a U_AMP,min = 1 V). Jaký je poměr stojatých vln PSV?",
        "options": [
          "PSV = 3",
          "PSV = 2",
          "PSV = 1,5",
          "PSV = 0,5"
        ],
        "correct": 0,
        "explanation": "PSV = U_AMP,max / U_AMP,min = (U_i + U_r) / (U_i − U_r) = (2 + 1) / (2 − 1) = 3 / 1 = 3 (přitom ρ = U_r / U_i = 0,5).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-18",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jak se změní vstupní impedance Z_in ideálního bezeztrátového vedení, když jej na konci přizpůsobíme (Z_L = Z_0) a zdvojnásobíme jeho délku?",
        "options": [
          "Zdvojnásobí se",
          "Zůstane rovna Z_0 a nezávisí na délce vedení",
          "Klesne na polovinu",
          "Periodicky se mění mezi maximem a minimem s periodou λ/2"
        ],
        "correct": 1,
        "explanation": "Při zakončení Z_L = Z_0 nevzniká odražená vlna (Γ = 0, PSV = 1) a vstupní impedance je rovna Z_in = Z_0 nezávisle na délce vedení. Na délce závisí až při nepřizpůsobení.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Komplexně sdružené číslo Z* vznikne v komplexní rovině zrcadlením čísla Z podle imaginární osy.",
        "correct": false,
        "explanation": "Nepravda. Komplexně sdružené číslo Z* = a − j·b vznikne zrcadlením podle reálné osy (mění se znaménko imaginární části).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Přímé uzemnění jednoho ze dvou vodičů symetrického vedení (např. kroucené dvojlinky) poruší jeho symetrii.",
        "correct": true,
        "explanation": "Pravda. Symetrické vedení vyžaduje stejné impedance obou vodičů vůči referenčnímu potenciálu; přímé uzemnění pouze jednoho vodiče tuto symetrii poruší.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-21",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Charakteristická impedance Z_0 dlouhého koaxiálního kabelu roste přímo úměrně s jeho délkou.",
        "correct": false,
        "explanation": "Nepravda. Charakteristická impedance Z_0 je dána geometrií a materiály vedení (Z_0 = √(L′/C′) u bezeztrátového vedení) a nezávisí na délce vedení.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při úplném odrazu na konci bezeztrátového vedení (ρ = 1) vzniká stojatá vlna s pevnými uzly a zátěž nepřijímá žádný střední činný výkon.",
        "correct": true,
        "explanation": "Pravda. Při ρ = 1 mají dopadající a odražená vlna stejné amplitudy, tvoří stojatou vlnu, PSV → ∞ a zátěž nepřijímá střední činný výkon.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Hodnota PSV přímo vyjadřuje účinnost antény nebo koncového stupně vysílače.",
        "correct": false,
        "explanation": "Nepravda. PSV popisuje pouze míru impedančního nepřizpůsobení vedení a zátěže, nikoli samotnou účinnost vysílače nebo antény.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "U rychlých digitálních impulsů rozhoduje o tom, zda se kabel chová jako přenosové vedení, šířka spektra hrany impulsu, nikoli pouze jeho opakovací kmitočet.",
        "correct": true,
        "explanation": "Pravda. I při nízkém opakovacím kmitočtu obsahují strmé hrany vysokofrekvenční složky, které vyžadují uvažovat kabel jako vedení.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pro bezeztrátové přenosové vedení (R′ = 0, G′ = 0) platí pro charakteristickou impedanci vztah Z_0 = √(L′ / ___).",
        "acceptedAnswers": [
          "C'",
          "C′",
          "C"
        ],
        "displayAnswer": "C′",
        "explanation": "Z obecného vzorce Z_0 = √((R′ + jωL′)/(G′ + jωC′)) se při R′ = G′ = 0 vykrátí jω a zůstane reálná impedance Z_0 = √(L′/C′).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Koaxiální kabely používané ve video, TV a anténních rozvodech pro dosažení nejmenšího útlumu mají standardní charakteristickou impedanci ___ Ω.",
        "acceptedAnswers": [
          "75",
          "75 Ω",
          "75 ohm"
        ],
        "displayAnswer": "75",
        "explanation": "Pro TV, video a anténní rozvody se používá charakteristická impedance 75 Ω (koaxiální kabel s nejmenším útlumem).",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-27",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Diferenciální charakteristická impedance kroucené dvojlinky v sítích Ethernet je ___ Ω (u rozhraní USB na DPS činí 90 Ω).",
        "acceptedAnswers": [
          "100",
          "100 Ω",
          "100 ohm"
        ],
        "displayAnswer": "100",
        "explanation": "Kroucená dvojlinka pro Ethernet má diferenciální charakteristickou impedanci 100 Ω.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při ideálním vlnovém přizpůsobení (Z_L = Z_0) je koeficient odrazu Γ = 0 a poměr stojatých vln PSV = ___.",
        "acceptedAnswers": [
          "1",
          "1,0",
          "1.0"
        ],
        "displayAnswer": "1",
        "explanation": "Pro ρ = |Γ| = 0 vychází PSV = (1 + 0)/(1 − 0) = 1; amplituda podél ideálního vedení je konstantní.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Sériový podélný odpor vodičů R′ v modelu vedení s rostoucím kmitočtem roste vlivem tzv. ___ efektu.",
        "acceptedAnswers": [
          "skin",
          "skinefektu",
          "skin efektu",
          "povrchového"
        ],
        "displayAnswer": "skin",
        "explanation": "Vysokofrekvenční proud se vytlačuje k povrchu vodiče (skin efekt), čímž se zmenšuje účinný průřez a roste měrný odpor R′.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-05-q-30",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Všeobecně používané přizpůsobovací sítě z cívek a kondenzátorů mezi zdrojem a zátěží se kromě transformátorů nazývají články typu L, ___ a T.",
        "acceptedAnswers": [
          "π",
          "pi",
          "Pí"
        ],
        "displayAnswer": "π",
        "explanation": "Mezi základní pasivní přizpůsobovací obvody z cívek a kondenzátorů patří články tvaru L, π a T.",
        "ref": {
          "file": "05__Impedanční_přizpůsobení.pdf",
          "page": 17,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-06",
    "num": 6,
    "code": "MT 6",
    "title": "Operační zesilovače",
    "shortTitle": "Operační zesilovače",
    "sourceFiles": [
      "06. Operační zesilovače.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "opamp_circuits",
    "estimatedMinutes": 35,
    "tags": [
      "operační zesilovač",
      "zpětná vazba",
      "invertující zesilovač",
      "neinvertující zesilovač",
      "integrátor a derivátor",
      "GBW a rychlost přeběhu",
      "CMRR a PSRR",
      "úprava signálu"
    ],
    "summary": {
      "overview": "Operační zesilovač (OZ) je univerzální analogový integrovaný obvod s velmi vysokým diferenčním zesílením, který v měřicí technice slouží především k úpravě slabých signálů ze snímačů před vstupem do A/D převodníku. Záporná zpětná vazba umožňuje nahradit nestálé vlastní zesílení OZ přesně definovaným přenosem daným pouze vnějšími pasivními součástkami. Modul pokrývá princip a idealizovaný model OZ, základní lineární i nelineární zapojení (invertující, neinvertující, sledovač, sčítací, diferenční, komparátor, integrátor, derivátor, logaritmický a další obvody) i klíčové parametry reálných OZ (BW, GBW, SR, offset, šum, CMRR, PSRR) důležité pro jejich volbu v praxi.",
      "sections": [
        {
          "heading": "1. Princip, vývoj a zapojení vývodů operačního zesilovače",
          "bullets": [
            "**Původ názvu „operační“**: OZ původně vznikly pro provádění matematických operací v analogových počítačích (sčítání, odčítání, integrace); cestu k elektronickému zesilování otevřela trioda Lee de Foresta (doplnění řídicí mřížky do elektronky v letech 1906–1907).",
            "**Úloha v měřicím řetězci**: OZ upravuje signál mezi snímačem (např. tenzometrem či termočlánkem s napětím v řádu mV) a A/D převodníkem (např. rozsah 0–5 V) — zajišťuje zesílení, impedanční přizpůsobení, filtraci šumu a posun stejnosměrné úrovně (offset).",
            "**Historické milníky**: Od elektronkové diody (Fleming 1904) a triody (1906–1907), přes křemíkový PN přechod (Ohl 1940), hrotový tranzistor (Bardeen a Brattain 1947), elektronkový OZ GAP/R K2-W (1953) a integrovaný obvod (Kilby a Noyce 1958–1959) až po klasický integrovaný OZ μA741 / LM741 (1968).",
            "**Svorky a napájení**: OZ má diferenční vstup — neinvertující svorku (+) s napětím u_+ a invertující svorku (−) s napětím u_−, jediný výstup u_o (typicky max. 20–25 mA) a symetrické napájení ±U_CC (standardně ±15 V nebo ±5 V) vztažené k operační zemi.",
            "**Zesílení rozdílu napětí a saturace**: Bez zpětné vazby platí u_o = A_o · u_d = A_o · (u_+ − u_−), kde A_o je otevřené napěťové zesílení (např. 10⁵ V/V). Už rozdíl u_d = +10 μV dá na výstupu +1 V; při větším rozdílu (např. u_d = +1000 μV) narazí výstup na saturační meze (např. ±12 V).",
            "**Vývody LM741 (pouzdro DIP-8)**: Pin 2 = invertující vstup (−), pin 3 = neinvertující vstup (+), pin 6 = výstup, piny 7 a 4 = kladné a záporné napájení, piny 1 a 5 = vyvážení vstupního offsetu, pin 8 = nezapojený (NC).",
            "**Přehled kategorií OZ**: Univerzální, přesné (malý offset a drift), vysokorychlostní, výkonové, nízkošumové, s nízkou spotřebou, pro vysoké napájecí napětí a rail-to-rail (práce blízko napájecích mezí); jednotlivé skupiny se v reálných součástkách překrývají."
          ],
          "callout": {
            "type": "tip",
            "title": "Jak číst polaritu výstupu OZ bez zpětné vazby",
            "text": "Označení u_d = u_2 − u_1 = u_+ − u_− znamená, že při u_+ > u_− je výstup kladný (+U_sat) a při u_− > u_+ je výstup záporný (−U_sat). Lineární oblast bez zpětné vazby je extrémně úzká (např. pro A_o = 10⁵ a meze ±12 V jen |u_d| < 120 μV)."
          }
        },
        {
          "heading": "2. Ideální model OZ, zpětná vazba a pravidla analýzy",
          "bullets": [
            "**Šest vlastností ideálního OZ**: Nekonečné zesílení A_o = ∞, nekonečná vstupní impedance Z_in = ∞ Ω (i_+ = i_− = 0 A), nulová výstupní impedance Z_out = 0 Ω, nekonečná šířka pásma BW → ∞ od 0 Hz, nulový vlastní šum (nezhoršuje SNR) a nulový vstupní offset U_io = 0 V.",
            "**Záporná zpětná vazba (ZZV)**: Vrací část výstupního napětí u_f = β · u_o na vstup takovou polaritou, aby potlačovala vstupní odchylku u_s = u_i − u_f. Výsledkem je stabilní lineární zesílení, vyšší linearita, menší citlivost na změny parametrů OZ a širší frekvenční pásmo.",
            "**Kladná zpětná vazba (KZV)**: Podporuje vstupní rozdílový signál a zesiluje odchylky od rovnovážného stavu; vede ke ztrátě lineárního režimu, rychlému překlopení do saturace a možnosti kmitání (klopné obvody, oscilátory).",
            "**Zesílení uzavřené smyčky A_CL**: Z rovnice u_o = A_o · (u_i − β · u_o) plyne A_CL = u_o / u_i = A_o / (1 + β · A_o). Je-li zesílení smyčky β · A_o ≫ 1 (ideálně A_o = ∞), platí A_CL ≈ 1 / β — výsledné zesílení určují pouze vnější pasivní rezistory.",
            "**Dvě zlatá pravidla analýzy obvodů s ideálním OZ**: V lineárním režimu se stabilní zápornou zpětnou vazbou (mimo saturaci) platí: 1) stejná vstupní napětí u_+ = u_− a 2) nulové vstupní proudy i_+ = i_− = 0 A."
          ],
          "table": {
            "caption": "Porovnání ideálního a reálného operačního zesilovače (str. 12–13, 33)",
            "headers": [
              "Parametr / Vlastnost",
              "Ideální OZ",
              "Reálný OZ (bipolární / FET)",
              "Dopad na měření v praxi"
            ],
            "rows": [
              [
                "Zesílení v otevřené smyčce A_o",
                "∞",
                "10⁴ až 10⁶",
                "Omezená přesnost při vysokém A_CL"
              ],
              [
                "Vstupní impedance Z_in",
                "∞ Ω",
                "10⁶ Ω (bipolární), 10¹² Ω (FET)",
                "Proudový odběr ze snímačů (klidový proud I_B)"
              ],
              [
                "Výstupní impedance Z_out",
                "0 Ω",
                "10 Ω až 100 Ω",
                "Pokles napětí při malé zátěži R_L"
              ],
              [
                "Šířka pásma (BW / f_T)",
                "0 až ∞ Hz",
                "f_T ≈ 1 MHz až 100 MHz",
                "Pokles zesílení s rostoucí frekvencí"
              ],
              [
                "Napěťová nesymetrie (offset)",
                "0 V",
                "0,1 mV až 5 mV (drift cca 20 μV/°C)",
                "Chyba stejnosměrného měření (DC drift)"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Podmínka platnosti pravidla u_+ = u_−",
            "text": "Rovnost vstupních napětí u_+ = u_− NEPLATÍ pro každý OZ automaticky! Platí pouze u obvodů se stabilní zápornou zpětnou vazbou v lineárním režimu (mimo saturaci). U komparátoru bez zpětné vazby je mezi vstupy rozdíl napětí a výstup je v saturaci."
          }
        },
        {
          "heading": "3. Základní lineární zapojení: invertující, neinvertující a sledovač",
          "bullets": [
            "**Invertující zesilovač**: Vstupní signál u_1 je připojen přes rezistor R_1 na invertující vstup (−), neinvertující vstup (+) je uzemněn a zpětnovazební rezistor R_2 spojuje výstup se svorkou (−). Na invertujícím vstupu vzniká virtuální zem (u_− = u_+ = 0 V).",
            "**Přenos a impedance invertujícího zapojení**: Z rovnováhy proudů i_1 = u_1 / R_1 = i_2 = −u_o / R_2 plyne A_CL = u_o / u_1 = −R_2 / R_1. Vstupní impedance celého zapojení je Z_in = R_1. Při R_1 = R_2 vzniká invertor (A_CL = −1), fázový posun sinusového signálu je 180°.",
            "**Neinvertující zesilovač**: Vstup u_1 jde přímo na neinvertující vstup (+), zatímco dělič R_1, R_2 vrací část výstupu na (−): u_− = u_o · R_1 / (R_1 + R_2). Protože u_− = u_+ = u_1, platí A_CL = u_o / u_1 = 1 + R_2 / R_1 (vždy ≥ 1).",
            "**Vlastnosti neinvertujícího zapojení**: Zachovává polaritu vstupního signálu (fázový rozdíl 0°). Vstupní impedance odpovídá vstupní impedanci samotného OZ (typicky 1 TΩ až 10 TΩ u FET vstupů) a výstupní impedance je velmi malá.",
            "**Napěťový sledovač**: Získá se z neinvertujícího zesilovače pro R_2 = 0 Ω (zkrat) a R_1 → ∞ (rozpojeno), tedy se 100% zápornou zpětnou vazbou (u_− = u_o). Platí u_o = u_1, A_CL = 1 (0 dB), fázový posun 0°; slouží k impedančnímu oddělení zdroje signálu a zátěže."
          ],
          "table": {
            "caption": "Srovnání tří základních lineárních zapojení OZ (str. 19–22, 26)",
            "headers": [
              "Zapojení",
              "Zesílení A_CL",
              "Fázový posun",
              "Vstupní impedance Z_in",
              "Hlavní použití"
            ],
            "rows": [
              [
                "Invertující zesilovač",
                "−R_2 / R_1",
                "180° (obrací polaritu)",
                "R_1 (virtuální zem na −)",
                "Zesílení/útlum s definovaným Z_in, sčítání"
              ],
              [
                "Neinvertující zesilovač",
                "1 + R_2 / R_1",
                "0° (zachovává polaritu)",
                "Z_in samotného OZ (až TΩ)",
                "Zesílení bez zatížení zdroje signálu"
              ],
              [
                "Napěťový sledovač",
                "1 (0 dB)",
                "0°",
                "Z_in samotného OZ (maximální)",
                "Impedanční oddělení (buffer)"
              ]
            ]
          }
        },
        {
          "heading": "4. Sčítací a diferenční zesilovač, komparátor",
          "bullets": [
            "**Sčítací zesilovač (invertující)**: Proudy z jednotlivých vstupů u_1 až u_N přivedených přes rezistory R_1 až R_N se sečtou ve sčítacím uzlu (virtuální zem) a protékají zpětnovazebním rezistorem R_F: u_o = −R_F · (u_1/R_1 + u_2/R_2 + … + u_N/R_N).",
            "**Speciální případy a využití sčítacího zapojení**: Pro R_1 = R_2 = … = R_N platí u_o = −(R_F/R_1)·(u_1 + … + u_N), pro R_1 = R_F je u_o = −(u_1 + … + u_N). Virtuální zem brání vzájemnému ovlivnění vstupů; využívá se pro součet signálů, nastavení DC offsetu a D/A převod (vážené rezistory nebo síť R–2R).",
            "**Diferenční zesilovač**: Zesiluje rozdíl dvou vstupních napětí u_2 a u_1. Obecný vztah z děliče R_3, R_4 na (+) a KZP v uzlu (−) je u_o = (1/R_1) · [((R_1 + R_2)/(R_3 + R_4))·R_4·u_2 − R_2·u_1].",
            "**Podmínka potlačení souhlasného signálu**: Při splnění podmínky poměrů odporů R_1·R_4 = R_2·R_3 se vztah zjednoduší na u_o = (R_2 / R_1)·(u_2 − u_1) a obvod ideálně potlačuje souhlasnou složku. V praxi závisí potlačení souhlasného rušení hlavně na přesnosti rezistorů; používá se k měření proudu na bočníku, vyhodnocení můstkových snímačů a odečtení reference.",
            "**Komparátor (OZ bez zpětné vazby)**: Porovnává napětí u_+ a u_− (např. neznámé napětí s referenčním). Pro u_+ > u_− přechází do kladné saturace (+u_sat), pro u_− > u_+ do záporné saturace (−u_sat), přičemž u_sat bývá o několik voltů nižší než napájení. Vyžaduje malou napěťovou/proudovou nesymetrii a velkou rychlost přeběhu."
          ],
          "callout": {
            "type": "warning",
            "title": "Pozor na přesnost odporů u diferenčního zesilovače",
            "text": "Diferenční zesilovač potlačí souhlasnou rušivou složku ideálně pouze tehdy, platí-li přesně R_1 · R_4 = R_2 · R_3. I malá tolerance rezistorů v běžném zapojení výrazně zhoršuje skutečné CMRR celého obvodu, proto se pro můstky často volí integrovaný přístrojový zesilovač."
          }
        },
        {
          "heading": "5. Integrátor, derivátor, logaritmický a speciální zapojení",
          "bullets": [
            "**Integrační zesilovač (invertující)**: Rezistor R na vstupu, kondenzátor C ve zpětné vazbě; proud i_1 = u_1/R nabíjí kondenzátor (i_2 = −C · du_o/dt). Výstupní napětí je u_o(t) = u_o(0) − (1/(R·C)) · ∫_0^t u_1(τ) dτ.",
            "**Průběhy u ideálního integrátoru**: Obdélníkový vstup → trojúhelníkový výstup (kladný vstup způsobuje pokles výstupu, záporný vstup růst); trojúhelníkový vstup → parabolické (kvadratické) úseky; sinusový vstup → kosinusový výstup (předbíhá vstup o čtvrt periody / 90° bez DC složky). Použití: dual-slope ADC, dolní propusti, měření el. náboje, generátor trojúhelníku.",
            "**Derivační zesilovač (invertující)**: Kondenzátor C na vstupu (i_1 = C · du_1/dt), rezistor R ve zpětné vazbě (i_2 = −u_o/R). Výstupní napětí je u_o(t) = −R · C · du_1(t)/dt; v praxi pracuje jako filtr typu horní propusť.",
            "**Průběhy u ideálního derivátoru**: Obdélníkový vstup → Diracovy impulzy na hranách (vzestupná hrana dá záporný impulz, sestupná hrana kladný impulz); trojúhelníkový vstup → obdélníkový výstup; sinusový vstup → záporný kosinus (zpožďuje se za vstupem o čtvrt periody / 90°).",
            "**Logaritmický zesilovač**: Dioda ve zpětné vazbě převádí velké změny vstupního napětí na menší změny výstupního napětí podle vztahu u_o = −(k·T/e) · ln(u_1 / (R·I_s)). Při stálé teplotě každé desetinásobné zvýšení u_1 sníží u_o o stejnou napěťovou úroveň; obvod funguje jen pro jednu polaritu a vyžaduje teplotní kompenzaci (využití např. u fotodiod)."
          ],
          "table": {
            "caption": "Další důležitá zapojení OZ v měřicí technice (str. 32)",
            "headers": [
              "Zapojení",
              "Hlavní funkce",
              "Typické použití v praxi"
            ],
            "rows": [
              [
                "Přístrojový zesilovač",
                "Zesiluje malý rozdíl napětí a potlačuje souhlasné rušení",
                "Měření signálu z tenzometrického můstku"
              ],
              [
                "Transimpedanční zesilovač",
                "Převádí vstupní proud na výstupní napětí",
                "Vyhodnocení proudu z fotodiody"
              ],
              [
                "Převodník napětí na proud",
                "Řídí výstupní proud vstupním napětím",
                "Buzení proudové smyčky v měřicí technice"
              ],
              [
                "Přesný usměrňovač",
                "Usměrňuje i malé signály s kompenzací úbytku na diodě",
                "Měření amplitudy střídavého signálu"
              ],
              [
                "Aktivní filtr",
                "Propouští nebo potlačuje zvolená frekvenční pásma",
                "Omezení šumu před A/D převodníkem"
              ],
              [
                "Oscilátor s Wienovým článkem",
                "Vytváří sinusový signál",
                "Testovací signál pro audio obvody"
              ]
            ]
          }
        },
        {
          "heading": "6. Frekvenční charakteristika, GBW a rychlost přeběhu (SR)",
          "bullets": [
            "**Mezní frekvence f_c a šířka pásma BW**: S rostoucí frekvencí zesílení OZ klesá. Na mezní frekvenci f_c klesne velikost napěťového zesílení na cca 70,7 % (−3 dB); šířka pásma je interval od 0 Hz do f_c (BW = f_c). Daleko za f_c charakteristika klesá se sklonem −20 dB/dekádu.",
            "**Logaritmická osa a decibely**: Logaritmická osa frekvence zobrazuje každou dekádu (1, 10, 100, 1000 kHz) stejně širokou, takže nízké frekvence nezaniknou. Osa v dB vyjadřuje logaritmus poměru (0 dB = 100 %, −3 dB ≈ 70,7 %).",
            "**Součin zesílení a šířky pásma GBW**: GBW je parametr samotného OZ (v Hz) a pro jednopólový model zůstává přibližně konstantní bez ohledu na nastavené zesílení zapojení: BW = GBW / A_CL (kde A_CL je zesílení v násobcích, ne v dB). Pro GBW = 1 MHz platí při A = 10 (20 dB) BW ≈ 100 kHz a při A = 100 (40 dB) BW ≈ 10 kHz.",
            "**Tranzitní kmitočet f_T**: Frekvence, na které otevřené zesílení OZ klesne na 1 (0 dB). V jednopólovém modelu platí f_T ≈ GBW.",
            "**Rychlost přeběhu SR (Slew Rate)**: Nejvyšší dosažitelná rychlost změny výstupního napětí [V/μs]. Doba přeběhu je minimálně ΔU / SR — např. pro skok 10 V při SR = 0,5 V/μs je doba přeběhu nejméně 10 / 0,5 = 20 μs; při rychlejších změnách OZ nestíhá a zkresluje tvar signálu."
          ],
          "callout": {
            "type": "exam",
            "title": "Rozdíl mezi BW/GBW a rychlostí přeběhu SR",
            "text": "Mezní frekvence f_c, BW a GBW platí pro malé signály v lineárním režimu (kde zesílení s frekvencí klesá o −20 dB/dekádu). Rychlost přeběhu SR naopak limituje velké a rychlé změny výstupního napětí; i když má OZ dostatečné BW pro malý signál, při velké amplitudě může nelineárně zkreslovat vlivem SR."
          }
        },
        {
          "heading": "7. Přesnost, šum, potlačení rušení (CMRR, PSRR) a výběr OZ",
          "bullets": [
            "**Vstupní napěťový offset a teplotní drift**: Offset je rozdílové vstupní napětí potřebné k vynulování výstupu. Jednobodová kalibrace odstraní počáteční chybu, ale nekompenzuje teplotní drift offsetu (změnu s teplotou, typicky kolem 20 μV/°C).",
            "**Šum a zkreslení THD / THD+N**: Napěťová hustota šumu e_n [nV/√Hz], proudová hustota šumu i_n [pA/√Hz] (význam roste s impedancí zdroje), nízkofrekvenční šum 1/f v pásmu 0,1–10 Hz [μV p-p] (klíčový u pomalých měření) a celkový šum [μV RMS]. THD vyjadřuje podíl vyšších harmonických, THD+N zahrnuje i šum.",
            "**Napěťové rozsahy, proudy a spotřeba**: Vstupní rozsah V_CM [V] udává povolenou společnou úroveň obou vstupů; výstupní rozkmit [V] závisí na napájení a zátěži; I_out [mA] je maximální dodaný/odebraný proud; klidový proud I_q [mA] je vlastní odběr OZ z napájení bez proudu do zátěže.",
            "**CMRR (Common-Mode Rejection Ratio)**: Schopnost potlačit souhlasný signál u_cm = (u_+ + u_−)/2 vůči rozdílovému signálu u_d = u_+ − u_−. Výstup je u_o = A_o·u_d + A_cm·u_cm, CMRR = A_o / A_cm, v dB pak CMRR_dB = 20·log₁₀(CMRR). Např. CMRR = 80 dB znamená poměr 10 000 a změna u_cm o 1 V vyvolá chybu 100 μV.",
            "**PSRR (Power Supply Rejection Ratio)**: Udává schopnost OZ potlačit vliv kolísání napájecího napětí na výstupní signál (vyjadřuje se bezrozměrně nebo v dB).",
            "**Volba OZ pro měřicí techniku**: Pro přesné DC měření volíme nízký offset, drift a 1/f šum; pro rychlé signály dostatečný GBW, SR a krátkou dobu ustálení; pro nezatížení zdroje nízký vstupní klidový proud I_B, nízký proudový šum i_n a nízkou vstupní kapacitu; pro bateriový provoz nízký klidový proud I_Q."
          ],
          "table": {
            "caption": "Katalogové parametry OZ podle měřicí otázky (str. 43)",
            "headers": [
              "Na co se ptám?",
              "Klíčové parametry v katalogu",
              "Technický význam"
            ],
            "rows": [
              [
                "Jak přesně měří?",
                "Offset, teplotní drift, A_o",
                "Stejnosměrná chyba, teplotní změna a přesnost uzavřené smyčky"
              ],
              [
                "Jak rychle pracuje?",
                "f_c, BW, GBW, rychlost přeběhu SR",
                "BW/GBW popisují malé signály; SR omezuje rychlé velké změny"
              ],
              [
                "Jak čistý je výstup?",
                "e_n, i_n, šum 1/f, RMS šum, THD, THD+N",
                "Šum limituje rozlišení slabých signálů, THD nelineární zkreslení"
              ],
              [
                "Jakou zátěž zvládne?",
                "Výstupní rozkmit, I_out, Z_out",
                "Napěťové a proudové meze výstupu a vliv zatížení"
              ],
              [
                "Jaký signál lze připojit?",
                "V_CM, Z_in, I_B",
                "Přípustná souhlasná úroveň vstupů a proudové zatížení zdroje"
              ],
              [
                "Jak potlačuje rušení?",
                "CMRR, PSRR",
                "Potlačení souhlasné složky vstupů (CMRR) a zvlnění napájení (PSRR)"
              ],
              [
                "Jakou má spotřebu?",
                "Klidový proud I_q",
                "Vlastní odběr OZ bez proudu do zátěže"
              ]
            ]
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "V lineárním provozu se stabilní zápornou zpětnou vazbou platí dvě pravidla ideálního OZ: u_+ = u_− a i_+ = i_− = 0 A.",
        "Bez zpětné vazby (komparátor) platí u_o = A_o·(u_+ − u_−); i nepatrný rozdíl v desítkách až stovkách μV přivede výstup do saturace ±u_sat.",
        "Invertující zesilovač má virtuální zem na (−), Z_in = R_1 a A_CL = −R_2/R_1 (fáze 180°); neinvertující má vysoké Z_in a A_CL = 1 + R_2/R_1 (fáze 0°); sledovač má A_CL = 1.",
        "Diferenční zesilovač potlačuje souhlasnou složku při R_1·R_4 = R_2·R_3 (pak u_o = (R_2/R_1)·(u_2 − u_1)); sčítací zesilovač sčítá vážené proudy do virtuální země.",
        "Integrátor má C ve zpětné vazbě (u_o = u_o(0) − (1/RC)∫u_1 dt, z obdélníku dělá trojúhelník), derivátor má C na vstupu (u_o = −RC·du_1/dt, z obdélníku dělá impulzy).",
        "Mezní frekvence f_c odpovídá poklesu zesílení o −3 dB (na 70,7 %), dále klesá o −20 dB/dekádu; pro šířku pásma platí BW = GBW / A_CL.",
        "Rychlost přeběhu SR [V/μs] omezuje velké rychlé změny (t ≥ ΔU / SR); CMRR = A_o/A_cm a PSRR udávají odolnost vůči souhlasnému rušení a změnám napájení."
      ],
      "keyNumbers": [
        {
          "label": "Napájecí napětí ±U_CC",
          "value": "±15 V nebo ±5 V",
          "note": "Standardní symetrické napájení vzhledem k operační zemi (str. 7)"
        },
        {
          "label": "Max. výstupní proud I_out",
          "value": "typicky 20 až 25 mA",
          "note": "Běžný integrovaný OZ (str. 7)"
        },
        {
          "label": "Otevřené zesílení A_o",
          "value": "10⁴ až 10⁶ V/V",
          "note": "U reálných OZ; v příkladech uvažováno např. 10⁵ (str. 9, 33)"
        },
        {
          "label": "Vstupní impedance Z_in",
          "value": "10⁶ Ω (BJT) / 10¹² Ω (FET)",
          "note": "U neinvertujícího zapojení až 1–10 TΩ (str. 21, 33)"
        },
        {
          "label": "Vstupní offset a drift",
          "value": "0,1–5 mV; 20 μV/°C",
          "note": "Typické meze reálných OZ (str. 33)"
        },
        {
          "label": "Pokles na mezní frekvenci f_c",
          "value": "−3 dB (≈ 70,7 %)",
          "note": "Nad f_c sklon poklesu −20 dB/dekádu (str. 34–35)"
        },
        {
          "label": "Tranzitní kmitočet f_T",
          "value": "1 MHz až 100 MHz",
          "note": "Pokles A_o na 1 (0 dB); v jednopólovém modelu f_T ≈ GBW (str. 33, 36)"
        },
        {
          "label": "Pásmo 1/f šumu",
          "value": "0,1–10 Hz [μV p-p]",
          "note": "Rozhodující pro pomalá stejnosměrná měření (str. 39)"
        }
      ],
      "formulas": [
        {
          "name": "Zesílení uzavřené smyčky (záporná ZV)",
          "formula": "A_CL = u_o / u_i = A_o / (1 + β · A_o) ≈ 1 / β",
          "units": "bezrozměrné [V/V]",
          "note": "Přibližný vztah 1/β platí pro β·A_o ≫ 1 (ideálně A_o → ∞).",
          "symbols": [
            {
              "sym": "A_CL",
              "meaning": "zesílení uzavřené smyčky",
              "unit": "−"
            },
            {
              "sym": "A_o",
              "meaning": "zesílení OZ v otevřené smyčce",
              "unit": "−"
            },
            {
              "sym": "β",
              "meaning": "zpětnovazební činitel (podíl výstupu)",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Invertující a neinvertující zesilovač",
          "formula": "A_CL(inv) = −R_2 / R_1 ;   A_CL(neinv) = 1 + R_2 / R_1",
          "units": "bezrozměrné [V/V]",
          "note": "Pro napěťový sledovač R_2 = 0, R_1 → ∞ ⇒ A_CL = 1.",
          "symbols": [
            {
              "sym": "R_1",
              "meaning": "vstupní / uzemněný rezistor děliče",
              "unit": "Ω"
            },
            {
              "sym": "R_2",
              "meaning": "zpětnovazební rezistor",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Sčítací a diferenční zesilovač",
          "formula": "u_o = −R_F · Σ(u_k / R_k) ;   u_o = (R_2 / R_1) · (u_2 − u_1) pro R_1·R_4 = R_2·R_3",
          "units": "V",
          "note": "Virtuální zem odděluje vstupy sčítacího zesilovače; rovnost poměrů odporů zajišťuje potlačení souhlasné složky.",
          "symbols": [
            {
              "sym": "R_F",
              "meaning": "zpětnovazební rezistor sčítacího zesilovače",
              "unit": "Ω"
            },
            {
              "sym": "u_1, u_2",
              "meaning": "vstupní napětí",
              "unit": "V"
            },
            {
              "sym": "R_1..R_4",
              "meaning": "rezistory diferenčního zesilovače",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Integrační a derivační zesilovač",
          "formula": "u_o(t) = u_o(0) − (1 / (R·C)) · ∫_0^t u_1(τ) dτ ;   u_o(t) = −R · C · du_1(t)/dt",
          "units": "V",
          "note": "Oba obvody jsou invertující; R·C je časová konstanta.",
          "symbols": [
            {
              "sym": "R",
              "meaning": "odpor rezistoru",
              "unit": "Ω"
            },
            {
              "sym": "C",
              "meaning": "kapacita kondenzátoru",
              "unit": "F"
            },
            {
              "sym": "u_1",
              "meaning": "vstupní napětí",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Šířka pásma zapojení (GBW) a doba přeběhu",
          "formula": "BW = GBW / A_CL ;   t_přeběhu ≥ ΔU / SR",
          "units": "BW [Hz], t [μs]",
          "note": "A_CL se dosazuje v násobcích (ne v dB); SR v [V/μs] omezuje velké změny ΔU.",
          "symbols": [
            {
              "sym": "GBW",
              "meaning": "součin zesílení a šířky pásma OZ",
              "unit": "Hz"
            },
            {
              "sym": "A_CL",
              "meaning": "zesílení zapojení v násobcích",
              "unit": "−"
            },
            {
              "sym": "SR",
              "meaning": "rychlost přeběhu (Slew Rate)",
              "unit": "V/μs"
            }
          ]
        },
        {
          "name": "Činitel potlačení souhlasného signálu CMRR",
          "formula": "CMRR = A_o / A_cm ;   CMRR_dB = 20 · log₁₀(CMRR)",
          "units": "− nebo dB",
          "note": "Výstup u_o = A_o·u_d + A_cm·u_cm, kde u_cm = (u_+ + u_−)/2.",
          "symbols": [
            {
              "sym": "A_o",
              "meaning": "rozdílové zesílení bez ZV",
              "unit": "−"
            },
            {
              "sym": "A_cm",
              "meaning": "souhlasné zesílení",
              "unit": "−"
            },
            {
              "sym": "u_cm",
              "meaning": "souhlasné napětí na vstupech",
              "unit": "V"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Inverze = R2/R1 se znaménkem mínus; Neinverze = 1 + R2/R1**: Neinvertující zesilovač má vždy jedničku navíc, takže nikdy nemůže zesilovat méně než 1×.",
        "**Integrátor má C nahoře (ve zpětné vazbě), derivátor C na vstupu**: C na vstupu blokuje stejnosměrnou složku a propouští jen změny → derivuje!",
        "**GBW je konstanta pro malé signály, SR je strop rychlosti pro velké skoky**: Chcete-li 10× větší zesílení, šířka pásma BW klesne 10×.",
        "**Piny LM741 (2-3-6)**: 2 = (−), 3 = (+), 6 = výstup, 4 = −U_CC, 7 = +U_CC (čím vyšší pin napájení, tím kladnější napětí: 7 > 4)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání integrátoru a derivátoru (str. 27–30)",
        "headers": [
          "Vlastnost",
          "Integrační zesilovač",
          "Derivační zesilovač"
        ],
        "rows": [
          [
            "Umístění prvků",
            "R na vstupu, C ve zpětné vazbě",
            "C na vstupu, R ve zpětné vazbě"
          ],
          [
            "Matematický vztah",
            "u_o(t) = u_o(0) − (1/RC)∫u_1(τ)dτ",
            "u_o(t) = −R·C·du_1(t)/dt"
          ],
          [
            "Obdélníkový vstup",
            "Trojúhelníkový výstup",
            "Impulzy na hranách (Diracovy)"
          ],
          [
            "Trojúhelníkový vstup",
            "Parabolické úseky",
            "Obdélníkový výstup"
          ],
          [
            "Sinusový vstup",
            "Kosinus (předbíhá o 90°)",
            "Záporný kosinus (zpožďuje se o 90°)"
          ],
          [
            "Chování jako filtr",
            "Dolní propusť",
            "Horní propusť"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-06-oq-1",
        "difficulty": "zaklad",
        "question": "Vyjmenujte šest vlastností ideálního operačního zesilovače a vysvětlete, jak z nich plynou dvě pravidla pro analýzu lineárních obvodů se zpětnou vazbou.",
        "hint": "Zaměřte se na A_o, Z_in, Z_out, BW, šum, U_io a na důsledky nekonečného A_o a Z_in.",
        "answer": "Ideální OZ má nekonečné otevřené zesílení (A_o = ∞), nekonečnou vstupní impedanci (Z_in = ∞ Ω), nulovou výstupní impedanci (Z_out = 0 Ω), nekonečnou šířku pásma od 0 Hz (BW → ∞), nulový vlastní šum a nulový vstupní offset (U_io = 0 V). V lineárním režimu se stabilní zápornou zpětnou vazbou (mimo saturaci) zajišťuje nekonečné zesílení nulový rozdíl vstupních napětí, tedy první pravidlo u_+ = u_−. Nekonečná vstupní impedance zároveň zaručuje, že do vstupů neteče žádný proud, což dává druhé pravidlo i_+ = i_− = 0 A.",
        "keyTerms": [
          "ideální OZ",
          "nekonečné zesílení",
          "nekonečná vstupní impedance",
          "u_+ = u_−",
          "i_+ = i_− = 0"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-2",
        "difficulty": "zaklad",
        "question": "Jaký je principální rozdíl mezi zápornou a kladnou zpětnou vazbou u operačního zesilovače a kde se jednotlivé typy vazby používají?",
        "hint": "Porovnejte polaritu vraceného signálu, stabilitu, linearitu a typické aplikace.",
        "answer": "Záporná zpětná vazba vrací část výstupního signálu na vstup s polaritou, která potlačuje vstupní rozdílový signál. Důsledkem je stabilní činnost v lineárním režimu, přesně definované zesílení určené vnějšími součástkami, vyšší linearita, menší citlivost na změny parametrů OZ a větší šířka pásma; využívá se u lineárních zesilovačů. Kladná zpětná vazba naopak podporuje rozdílový signál a zesiluje odchylky od rovnováhy, což vede ke ztrátě lineárního režimu, rychlému překlopení do saturace a možnosti vzniku kmitání; využívá se u klopných obvodů a oscilátorů.",
        "keyTerms": [
          "záporná zpětná vazba",
          "kladná zpětná vazba",
          "linearita",
          "saturace",
          "klopné obvody"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-3",
        "difficulty": "zkouska",
        "question": "Odvoďte vztah pro zesílení uzavřené smyčky A_CL ze základního blokového schématu se zpětnovazebním členem β a vysvětlete, proč při β·A_o ≫ 1 nezávisí zesílení téměř na vlastním A_o.",
        "hint": "Vyjděte z rovnic u_f = β·u_o, u_s = u_i − u_f a u_o = A_o·u_s.",
        "answer": "V blokovém schématu záporné zpětné vazby platí u_f = β·u_o, odchylka je u_s = u_i − u_f a výstup u_o = A_o·u_s = A_o·(u_i − β·u_o). Po úpravě dostaneme u_o·(1 + β·A_o) = A_o·u_i, z čehož plyne zesílení uzavřené smyčky A_CL = u_o/u_i = A_o / (1 + β·A_o) = 1 / (1/A_o + β). Pokud je zesílení smyčky β·A_o ≫ 1 (ideálně A_o → ∞), člen 1/A_o je zanedbatelně malý a platí A_CL ≈ 1/β. Například pro β = 0,1 se A_CL mění jen z 9,9010 na 9,9999 při změně A_o z 10³ na 10⁶.",
        "keyTerms": [
          "A_CL",
          "zpětnovazební činitel β",
          "zesílení smyčky",
          "otevřené zesílení A_o"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-4",
        "difficulty": "zkouska",
        "question": "Porovnejte invertující zesilovač, neinvertující zesilovač a napěťový sledovač z hlediska zapojení, napěťového zesílení, fázového posunu a vstupní impedance.",
        "hint": "Uveďte vzorce pro A_CL a objasněte pojem virtuální zem.",
        "answer": "Invertující zesilovač přivádí vstup přes R_1 na svorku (−), (+) je uzemněna (na (−) vzniká virtuální zem u_− = 0 V), takže A_CL = −R_2/R_1, fázový posun je 180° a vstupní impedance je rovna Z_in = R_1. Neinvertující zesilovač přivádí vstup přímo na svorku (+), na (−) je dělič R_1, R_2, proto má A_CL = 1 + R_2/R_1, fázový posun 0° a velmi vysokou vstupní impedanci samotného OZ (1 TΩ až 10 TΩ u FET). Napěťový sledovač je speciální případ neinvertujícího zapojení pro R_2 = 0 Ω a R_1 → ∞ (100% ZV), kde A_CL = 1 (0 dB), fázový posun je 0° a slouží k impedančnímu oddělení.",
        "keyTerms": [
          "virtuální zem",
          "invertující zesilovač",
          "neinvertující zesilovač",
          "napěťový sledovač",
          "vstupní impedance"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-5",
        "difficulty": "zkouska",
        "question": "Vysvětlete funkci diferenčního zesilovače, uveďte podmínku pro dokonalé potlačení souhlasné složky a zmiňte jeho hlavní praktické omezení.",
        "hint": "Vycházejte z poměrů rezistorů R_1 až R_4 a aplikací v měřicí technice.",
        "answer": "Diferenční zesilovač zesiluje rozdíl dvou vstupních napětí u_2 a u_1 pomocí vstupního děliče R_3, R_4 na neinvertujícím vstupu a zpětné vazby R_1, R_2 na invertujícím vstupu. Při splnění podmínky poměrů odporů R_1·R_4 = R_2·R_3 (tj. R_2/R_1 = R_4/R_3) platí zjednodušený vztah u_o = (R_2/R_1)·(u_2 − u_1) a souhlasná složka se ideálně odečte na nulu. V praxi však potlačení souhlasného rušení kriticky závisí na přesnosti a teplotní stabilitě použitých rezistorů. Používá se například pro měření proudu na bočníku, vyhodnocení můstkových snímačů nebo odečtení referenčního napětí.",
        "keyTerms": [
          "diferenční zesilovač",
          "R_1·R_4 = R_2·R_3",
          "souhlasná složka",
          "bočník",
          "tolerance rezistorů"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-6",
        "difficulty": "zaklad",
        "question": "Jak pracuje OZ v roli komparátoru a proč u něj neplatí pravidlo u_+ = u_−?",
        "hint": "Všimněte si nepřítomnosti zpětné vazby a saturačních stavů výstupu.",
        "answer": "Komparátor využívá OZ bez zpětné vazby k porovnání napětí na neinvertujícím (+) a invertujícím (−) vstupu (např. měřeného napětí s referenčním). Protože chybí záporná zpětná vazba, nepracuje obvod v lineárním režimu a pravidlo u_+ = u_− zde neplatí; výstup se okamžitě překlápí do jedné ze saturací podle polarity rozdílu vstupů (u_+ > u_− ⇒ +u_sat, u_− > u_+ ⇒ −u_sat). Od OZ v roli komparátoru vyžadujeme malou napěťovou i proudovou nesymetrii a velkou rychlost přeběhu.",
        "keyTerms": [
          "komparátor",
          "bez zpětné vazby",
          "saturace",
          "referenční napětí",
          "rychlost přeběhu"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-7",
        "difficulty": "zkouska",
        "question": "Popište zapojení a chování ideálního invertujícího integrátoru a derivátoru při buzení obdélníkovým, trojúhelníkovým a sinusovým signálem.",
        "hint": "Sledujte, kde leží R a C, jaký je fázový posun u sinu a jaké tvary vznikají.",
        "answer": "Integrátor má rezistor R na vstupu a kondenzátor C ve zpětné vazbě, takže u_o(t) = u_o(0) − (1/(R·C))·∫_0^t u_1(τ) dτ (dolní propusť). Obdélníkový vstup převádí na trojúhelník, trojúhelníkový na parabolické úseky a sinusový na kosinus (výstup bez DC složky předbíhá vstup o 90°). Derivátor má naopak kondenzátor C na vstupu a rezistor R ve zpětné vazbě, tedy u_o(t) = −R·C·du_1(t)/dt (horní propusť). Obdélníkový vstup vytváří na hranách Diracovy impulzy (vzestupná hrana záporný, sestupná kladný impulz), trojúhelníkový vstup dává obdélník a sinusový vstup záporný kosinus (zpoždění o 90°).",
        "keyTerms": [
          "integrátor",
          "derivátor",
          "dolní a horní propusť",
          "fázový posun 90°",
          "Diracovy impulzy"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-8",
        "difficulty": "chytak",
        "question": "Vysvětlete rozdíl mezi parametry BW, GBW a f_T a vypočítejte šířku pásma zapojení s GBW = 1 MHz při nastaveném zesílení A_CL = 40 dB.",
        "hint": "Nezapomeňte převést dB na bezrozměrný poměr napětí před dosazením do vzorce BW = GBW / A_CL.",
        "answer": "GBW (Gain-Bandwidth Product) je konstantní parametr samotného OZ udávající součin zesílení a šířky pásma [Hz], přičemž v jednopólovém modelu se přibližně rovná tranzitnímu kmitočtu f_T, na němž otevřené zesílení klesne na 1 (0 dB). BW je naproti tomu šířka pásma konkrétního zapojení (od 0 Hz po pokles zesílení o −3 dB) a závisí na nastaveném zesílení podle vztahu BW = GBW / A_CL. Zesílení 40 dB odpovídá napěťovému poměru A_CL = 10^(40/20) = 100 (nikoliv 40!), takže šířka pásma bude BW = 1 MHz / 100 = 10 kHz.",
        "keyTerms": [
          "GBW",
          "BW",
          "tranzitní kmitočet f_T",
          "pokles −3 dB",
          "převod dB"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-9",
        "difficulty": "chytak",
        "question": "Proč nestačí pro věrné přenesení velkého rychlého skokového signálu pouze vysoká šířka pásma BW? Uveďte konkrétní výpočet pro skok 10 V a SR = 0,5 V/μs.",
        "hint": "Rozlište omezení pro malé signály (BW) a velkosignálové omezení rychlosti změny výstupu (SR).",
        "answer": "Šířka pásma BW (a GBW) charakterizuje chování OZ pouze pro malé signály v lineárním režimu. Při velkých a rychlých změnách výstupního napětí narazí OZ na nelineární omezení dané rychlostí přeběhu SR (Slew Rate), která vyjadřuje maximální změnu výstupního napětí za jednotku času [V/μs]. Minimální doba přeběhu je t ≥ ΔU / SR; pro skok 10 V a SR = 0,5 V/μs trvá náběh nejméně 10 / 0,5 = 20 μs, přičemž při požadavku na rychlejší změnu OZ nestíhá a signál zkresluje.",
        "keyTerms": [
          "rychlost přeběhu SR",
          "Slew Rate",
          "doba přeběhu",
          "malé signály",
          "zkreslení signálu"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-oq-10",
        "difficulty": "zkouska",
        "question": "Definujte parametr CMRR, uveďte jeho vztah v bezrozměrném tvaru i v decibelech a vysvětlete, jaká kritéria sledujeme při výběru OZ pro přesné stejnosměrné měření ze snímače s velkým vnitřním odporem.",
        "hint": "Spojte výpočet CMRR z A_o a A_cm s volbou parametrů offset, drift, I_B a šum.",
        "answer": "CMRR (Common-Mode Rejection Ratio) je činitel potlačení souhlasného napětí u_cm = (u_+ + u_−)/2, definovaný jako poměr rozdílového a souhlasného zesílení CMRR = A_o / A_cm, v decibelech CMRR_dB = 20·log₁₀(CMRR). Např. CMRR = 80 dB (10 000) znamená, že změna souhlasného napětí o 1 V vyvolá chybu 100 μV. Pro přesné stejnosměrné měření ze snímače s velkým vnitřním odporem musíme zvolit OZ s nízkým vstupním napěťovým offsetem, nízkým teplotním driftem (jednobodová kalibrace drift neodstraní), nízkým šumem v pásmu 1/f (0,1–10 Hz) a především s velmi nízkým vstupním klidovým proudem I_B a proudovým šumem i_n.",
        "keyTerms": [
          "CMRR",
          "teplotní drift",
          "vstupní klidový proud I_B",
          "šum 1/f",
          "proudový šum i_n"
        ],
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 42,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-06-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Proč se těmto obvodům historicky říká „operační“ zesilovače?",
        "options": [
          "Původně prováděly matematické operace v analogových počítačích (sčítání, odčítání, integraci)",
          "Pracují výhradně jako logické operátory v číslicových obvodech",
          "Vyžadují ruční operaci vyvážení před každým měřením",
          "Byly vyvinuty výhradně pro operační paměti prvních počítačů"
        ],
        "correct": 0,
        "explanation": "Název pochází z využití v analogových počítačích, kde prováděly matematické operace jako sčítání, odčítání nebo integraci.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaké čtyři úlohy plní operační zesilovač při úpravě signálu mezi snímačem a A/D převodníkem?",
        "options": [
          "Pouze usměrnění střídavého proudu, modulaci, vzorkování a kvantování",
          "Galvanické oddělení transformátorem, násobení kmitočtu a digitální kódování",
          "Generování hodinového signálu, převod na PWM a ukládání do paměti",
          "Zesílení slabého signálu, impedanční přizpůsobení, filtraci šumu a posun stejnosměrné úrovně (offsetu)"
        ],
        "correct": 3,
        "explanation": "V měřicím řetězci OZ zesiluje slabý signál (mV → volty pro ADC), zajišťuje impedanční přizpůsobení, filtruje šum a posouvá DC úroveň.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který vývod integrovaného OZ LM741 (v pouzdře DIP-8) slouží jako výstup a které piny jako neinvertující (+) a invertující (−) vstup?",
        "options": [
          "Pin 6 je výstup, pin 3 je neinvertující vstup (+) a pin 2 je invertující vstup (−)",
          "Pin 1 je výstup, pin 2 je neinvertující vstup (+) a pin 3 je invertující vstup (−)",
          "Pin 6 je výstup, pin 2 je neinvertující vstup (+) a pin 3 je invertující vstup (−)",
          "Pin 8 je výstup, pin 7 je neinvertující vstup (+) a pin 4 je invertující vstup (−)"
        ],
        "correct": 0,
        "explanation": "U klasického LM741 v DIP-8 je pin 2 invertující vstup (−), pin 3 neinvertující vstup (+), pin 6 výstup, piny 7/4 napájení, 1/5 vyvážení offsetu a pin 8 nezapojený (NC).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "OZ bez zpětné vazby má otevřené zesílení A_o = 10⁵ V/V a meze výstupu ±12 V. Jaké bude výstupní napětí u_o pro vstupní napětí u_1(−) = 50 μV a u_2(+) = 60 μV?",
        "options": [
          "+12 V (kladná saturace)",
          "+1 V",
          "−1 V",
          "+10 V"
        ],
        "correct": 1,
        "explanation": "Rozdílové napětí je u_d = u_2 − u_1 = 60 μV − 50 μV = +10 μV. Výstupní napětí je u_o = A_o · u_d = 10⁵ · 10·10⁻⁶ = +1 V, což leží v lineární oblasti (±12 V).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-5",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je hodnota výstupní impedance Z_out a vstupního napěťového offsetu U_io u ideálního operačního zesilovače?",
        "options": [
          "Z_out = ∞ Ω, U_io = 0 V",
          "Z_out = 50 Ω, U_io = 1 mV",
          "Z_out = 0 Ω, U_io = 0 V",
          "Z_out = 0 Ω, U_io = ∞ V"
        ],
        "correct": 2,
        "explanation": "Ideální OZ se chová jako ideální řízený zdroj napětí (Z_out = 0 Ω) a má nulovou vstupní napěťovou nesymetrii (U_io = 0 V).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U zesilovače se zápornou zpětnou vazbou vracíme desetinu výstupního napětí (β = 0,1). Jaké bude přibližné zesílení uzavřené smyčky A_CL při velmi velkém vlastním zesílení A_o (β·A_o ≫ 1)?",
        "options": [
          "0,1",
          "1",
          "100",
          "10"
        ],
        "correct": 3,
        "explanation": "Při β·A_o ≫ 1 platí A_CL ≈ 1 / β = 1 / 0,1 = 10.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-7",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou vstupní impedanci Z_in má ideální invertující zesilovač se vstupním rezistorem R_1 a zpětnovazebním rezistorem R_2?",
        "options": [
          "R_1 + R_2",
          "R_2",
          "∞ Ω (nekonečnou)",
          "R_1"
        ],
        "correct": 3,
        "explanation": "Protože na invertujícím vstupu (−) vzniká virtuální zem (u_− = u_+ = 0 V), vidí vstupní zdroj napětí u_1 pouze odpor R_1 připojený k virtuální zemi: Z_in = R_1.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Neinvertující zesilovač má zapojené rezistory R_1 = 2 kΩ (od invertujícího vstupu k zemi) a R_2 = 8 kΩ (zpětnovazební). Jaké je jeho napěťové zesílení A_CL?",
        "options": [
          "−4",
          "+4",
          "+5",
          "+0,25"
        ],
        "correct": 2,
        "explanation": "Pro neinvertující zesilovač platí A_CL = 1 + R_2 / R_1 = 1 + 8 kΩ / 2 kΩ = 1 + 4 = +5.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-9",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Chcete ze signálu vytvořit zesilovač s jednotkovým zesílením, fázovým posunem 0° a maximální vstupní impedancí. Jaké hodnoty R_1 a R_2 zvolíte v neinvertujícím zapojení, abyste získali napěťový sledovač?",
        "options": [
          "R_2 = ∞ (rozpojeno) a R_1 = 0 Ω (zkrat)",
          "R_2 = 0 Ω (zkrat) a R_1 → ∞ (rozpojeno)",
          "R_1 = R_2 = 10 kΩ",
          "R_2 = 10 kΩ a R_1 = 0 Ω (zkrat)"
        ],
        "correct": 1,
        "explanation": "V neinvertujícím zapojení A_CL = 1 + R_2/R_1 získáme A_CL = 1 zkratováním R_2 (R_2 = 0 Ω) a rozpojením R_1 (R_1 → ∞), čímž vznikne 100% záporná zpětná vazba.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Proč se ve sčítacím invertujícím zesilovači jednotlivé napěťové vstupy vzájemně neovlivňují?",
        "options": [
          "Díky virtuální zemi na invertujícím vstupu (−), který má u ideálního OZ nulový potenciál",
          "Protože každý vstup je galvanicky oddělen optočlenem",
          "Protože vstupy jsou připojeny na neinvertující vstup (+), kde je nekonečný odpor",
          "Protože kondenzátor ve zpětné vazbě odděluje stejnosměrné složky"
        ],
        "correct": 0,
        "explanation": "Sčítací uzel na svorce (−) je na potenciálu virtuální země (0 V), takže proud každého vstupu i_k = u_k/R_k závisí jen na jeho vlastním napětí a odporu.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká podmínka musí platit pro rezistory diferenčního zesilovače, aby ideálně potlačoval souhlasnou složku a platilo u_o = (R_2/R_1)·(u_2 − u_1)?",
        "options": [
          "R_1 + R_2 = R_3 + R_4",
          "R_1 · R_2 = R_3 · R_4",
          "R_1 · R_4 = R_2 · R_3",
          "R_1 = R_2 = R_3 ≠ R_4"
        ],
        "correct": 2,
        "explanation": "Souhlasná složka se vyruší právě tehdy, jsou-li poměry odporů shodné: R_2/R_1 = R_4/R_3, tedy R_1 · R_4 = R_2 · R_3.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-12",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký průběh výstupního napětí dostaneme na ideálním invertujícím integrátoru, přivedeme-li na vstup obdélníkový signál?",
        "options": [
          "Diracovy impulzy na hranách",
          "Trojúhelníkový signál",
          "Parabolický signál",
          "Obdélníkový signál posunutý o 180°"
        ],
        "correct": 1,
        "explanation": "Integrací konstantního kladného napětí výstup lineárně klesá a při záporném vstupu lineárně roste — z obdélníku tak vzniká trojúhelníkový průběh.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-13",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Co se objeví na výstupu ideálního invertujícího derivačního zesilovače při vzestupné (náběžné) hraně vstupního obdélníkového signálu?",
        "options": [
          "Kladný Diracův impulz",
          "Záporný Diracův impulz",
          "Lineárně rostoucí rampa",
          "Nulové napětí, protože derivace skoku je nula"
        ],
        "correct": 1,
        "explanation": "Pro derivátor platí u_o = −R·C·du_1/dt. Na vzestupné hraně je du_1/dt → +∞, takže zásluhou inverzního znaménka mínus vznikne záporný impulz (na sestupné hraně naopak kladný).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Které zapojení OZ je nejvhodnější pro převod proudu z fotodiody na výstupní napětí?",
        "options": [
          "Převodník napětí na proud",
          "Napěťový sledovač",
          "Transimpedanční zesilovač",
          "Oscilátor s Wienovým článkem"
        ],
        "correct": 2,
        "explanation": "Transimpedanční zesilovač převádí vstupní proud na výstupní napětí a používá se typicky k vyhodnocení proudu z fotodiody.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je sklon poklesu amplitudové frekvenční charakteristiky jednopólového modelu OZ daleko za mezní frekvencí f_c?",
        "options": [
          "−3 dB / dekádu",
          "−6 dB / dekádu",
          "−40 dB / dekádu",
          "−20 dB / dekádu"
        ],
        "correct": 3,
        "explanation": "Na mezní frekvenci f_c je pokles −3 dB (≈ 70,7 %) a daleko za f_c charakteristika klesá se sklonem −20 dB/dekádu.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Operační zesilovač má GBW = 2 MHz. Jaká bude přibližná šířka pásma BW neinvertujícího zapojení se zesílením A_CL = 20?",
        "options": [
          "40 MHz",
          "100 kHz",
          "10 kHz",
          "2 MHz"
        ],
        "correct": 1,
        "explanation": "V jednopólovém modelu platí BW = GBW / A_CL = 2 MHz / 20 = 100 kHz.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-17",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Proč nestačí jednobodová kalibrace nuly k dlouhodobému odstranění chyby způsobené vstupním napěťovým offsetem OZ?",
        "options": [
          "Protože jednobodová kalibrace nekompenzuje teplotní drift offsetu při změně teploty",
          "Protože vstupní offset se mění náhodně pouze podle frekvence 1/f",
          "Protože po kalibraci vzroste klidový proud I_q na dvojnásobek",
          "Protože výstupní impedance OZ po kalibraci stoupne na 1 MΩ"
        ],
        "correct": 0,
        "explanation": "Jednobodová kalibrace odstraní pouze počáteční chybu při dané teplotě, ale nedokáže kompenzovat změny offsetu s teplotou (teplotní drift).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký parametr katalogu OZ udává schopnost obvodu potlačit vliv změn napájecího napětí na výstup?",
        "options": [
          "CMRR",
          "THD+N",
          "PSRR",
          "V_CM"
        ],
        "correct": 2,
        "explanation": "PSRR (Power Supply Rejection Ratio) udává, jak dobře OZ potlačuje změny napájecího napětí na výstupu. CMRR potlačuje souhlasný signál na vstupech.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pravidlo ideálního OZ u_+ = u_− platí i u komparátoru zapojeného bez zpětné vazby.",
        "correct": false,
        "explanation": "Pravidlo u_+ = u_− platí pouze při stabilní záporné zpětné vazbě v lineárním režimu (mimo saturaci). Komparátor pracuje bez zpětné vazby a jeho výstup přechází do saturace.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-20",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "U invertujícího zesilovače se sinusovým signálem odpovídá obrácení polarity fázovému rozdílu 180° mezi výstupem a vstupem.",
        "correct": true,
        "explanation": "V lineárním režimu je A_CL < 0 (u_o(t) = A_CL·u_1(t)), což u sinusového průběhu odpovídá přesně fázovému posunu 180°.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-21",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Logaritmický zesilovač se základní diodou ve zpětné vazbě pracuje spolehlivě pro obě polarity vstupního napětí bez potřeby teplotní kompenzace.",
        "correct": false,
        "explanation": "Základní logaritmický obvod pracuje jen pro jednu polaritu vstupu a v rovnici výstupu vystupuje absolutní teplota T (k·T/e), takže přesnost vyžaduje teplotní kompenzaci.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Čím vyšší zesílení uzavřené smyčky A_CL nastavíme u reálného OZ se zápornou zpětnou vazbou, tím užší bude výsledná šířka pásma BW.",
        "correct": true,
        "explanation": "Pro jednopólový model platí BW = GBW / A_CL při přibližně konstantním GBW, takže zvýšení zesílení A_CL přímo snižuje mezní frekvenci f_c = BW.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Klidový proud I_q operačního zesilovače zahrnuje i proud dodávaný z výstupu OZ do připojené zátěže.",
        "correct": false,
        "explanation": "Klidový proud I_q (quiescent current) představuje vlastní odběr OZ z napájení bez proudu dodávaného do výstupní zátěže. Odběr zátěže se musí započítat zvlášť.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-24",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Význam proudové hustoty šumu i_n [pA/√Hz] při měření roste se zvyšující se impedancí zdroje signálu.",
        "correct": true,
        "explanation": "Šumový proud i_n protékající velkou impedancí zdroje signálu vyvolává větší rušivé šumové napětí (podle Ohmova zákona u_n = i_n · Z_zdroje).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "U ideálního invertujícího zesilovače se zpětnovazebním rezistorem připojeným na uzemněný neinvertující uzel (+) vzniká na invertujícím vstupu (−) tzv. ___ zem.",
        "acceptedAnswers": [
          "virtuální",
          "virtualni"
        ],
        "displayAnswer": "virtuální",
        "explanation": "Protože u_+ = 0 V a OZ udržuje u_− = u_+, má invertující vstup nulové napětí, přestože není přímo spojen se zemí — nazývá se virtuální zem (virtuální zkrat).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Vypočítejte výstupní napětí ideálního invertujícího zesilovače pro R_1 = 1 kΩ, R_2 = 10 kΩ a vstupní napětí u_1 = +0,5 V: u_o = ___ V.",
        "acceptedAnswers": [
          "-5",
          "−5",
          "-5 V",
          "−5 V"
        ],
        "displayAnswer": "−5",
        "explanation": "Zesílení je A_CL = −R_2 / R_1 = −10 kΩ / 1 kΩ = −10, tedy u_o = −10 · 0,5 V = −5 V.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Na mezní frekvenci f_c klesá velikost napěťového zesílení přibližně na 70,7 % původní hodnoty, což odpovídá poklesu o ___ dB.",
        "acceptedAnswers": [
          "3",
          "-3",
          "−3",
          "3 dB"
        ],
        "displayAnswer": "3",
        "explanation": "Poměr 1/√2 ≈ 0,707 (70,7 %) v decibelech odpovídá 20·log₁₀(0,707) ≈ −3 dB (pokles o 3 dB).",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Operační zesilovač má rychlost přeběhu SR = 0,5 V/μs. Minimální doba přeběhu výstupu při skokové změně o 10 V činí ___ μs.",
        "acceptedAnswers": [
          "20",
          "20 μs",
          "20 us"
        ],
        "displayAnswer": "20",
        "explanation": "Doba přeběhu ≥ ΔU / SR = 10 V / (0,5 V/μs) = 20 μs.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-29",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "OZ má CMRR = 80 dB. Změna souhlasného vstupního napětí o 1 V vyvolá na vstup vztaženou chybu Δu_ekv = ___ μV.",
        "acceptedAnswers": [
          "100",
          "100 μV",
          "100 uV"
        ],
        "displayAnswer": "100",
        "explanation": "CMRR = 10^(80/20) = 10⁴ = 10 000. Změna 1 V se potlačí na ekvivalentní chybu Δu_ekv = 1 V / 10 000 = 0,0001 V = 100 μV.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-06-q-30",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Na rozdíl od ukazatele THD, který udává jen podíl vyšších harmonických, zkratka ___ zahrnuje kromě harmonického zkreslení také šum.",
        "acceptedAnswers": [
          "THD+N",
          "THD + N"
        ],
        "displayAnswer": "THD+N",
        "explanation": "THD (Total Harmonic Distortion) udává pouze podíl vyšších harmonických, zatímco THD+N (Total Harmonic Distortion plus Noise) zahrnuje i šum.",
        "ref": {
          "file": "06. Operační zesilovače.pdf",
          "page": 39,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-07",
    "num": 7,
    "code": "MT 7",
    "title": "Zpracování analogových a číslicových signálů, A/D a D/A převodníky",
    "shortTitle": "A/D a D/A převodníky",
    "sourceFiles": [
      "07. AD-DA převodníky.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "adc_dac_arch",
    "estimatedMinutes": 35,
    "tags": [
      "A/D převodník",
      "D/A převodník",
      "Vzorkování a aliasing",
      "Kvantování a dithering",
      "SNR, SINAD a ENOB",
      "Flash, Pipeline a SAR",
      "Sigma-delta a dvojí integrace",
      "R-2R a PWM DAC"
    ],
    "summary": {
      "overview": "Přednáška pokrývá kompletní řetězec převodu mezi spojitým analogovým světem a číslicovým zpracováním pomocí A/D (ADC) a D/A (DAC) převodníků. Podrobně rozebírá vzorkování, Nyquistův–Shannonův teorém, vznik aliasingu, kvantizaci, dithering a statistický model kvantizačního šumu včetně metrik SNR, SINAD a ENOB. Závěrečná část systematicky srovnává hlavní architektury A/D převodníků (Flash, kaskádní, SAR, dvojí integrace, U/f, Σ–Δ) i D/A převodníků (binárně vážený, R–2R, rezistorový řetězec, kapacitní, proudový a PWM).",
      "sections": [
        {
          "heading": "1. Analogový vs. číslicový signál a úloha filtrů v řetězci",
          "bullets": [
            "**Analogový signál**: je spojitý v čase i v hodnotách – je definován v libovolném okamžiku a může nabývat libovolné hodnoty.",
            "**Číslicový signál**: je diskrétní v čase i v hodnotách – nabývá pouze určitého konečného souboru úrovní, a to jen v daných vzorkovacích okamžicích.",
            "**A/D převodník (ADC) při měření**: senzor poskytuje spojitý signál, blok úpravy signálu jej zesílí a přizpůsobí a ADC jej převede na binární číslo pro zobrazení, uložení a vyhodnocení v počítači.",
            "**D/A převodník (DAC) při řízení**: počítač nebo PLC vypočítá požadovanou číselnou hodnotu, DAC ji převede na analogové napětí či proud a výstupní obvod signál zesílí pro řízení akčního členu.",
            "**Antialiasingový filtr (před ADC)**: omezuje frekvenční pásmo vstupního signálu a potlačuje složky nad Nyquistovou mezí, které by se při vzorkování promítly do měřeného pásma.",
            "**Rekonstrukční filtr (za DAC)**: vyhlazuje schodovitý výstup s podržením a potlačuje nežádoucí vysokofrekvenční spektrální složky vzniklé při D/A převodu."
          ],
          "callout": {
            "type": "exam",
            "title": "Dva filtry v převodním řetězci",
            "text": "Před ADC patří antialiasingový filtr (ochrana před záměnou frekvencí před samotným vzorkováním), za DAC patří rekonstrukční filtr (vyhlazení výstupu s podržením). Záměna jejich umístění nebo vynechání antialiasingového filtru je častou zkouškovou otázkou."
          }
        },
        {
          "heading": "2. Vzorkování, Nyquistův–Shannonův teorém a aliasing",
          "bullets": [
            "**Tři kroky A/D převodu**: vzorkování (odečet hodnoty každých T_s sekund – omezuje rozlišení v čase), kvantování (přiřazení nejbližší diskrétní úrovně – omezuje rozlišení hodnoty) a kódování (zápis čísla úrovně jako binárního slova).",
            "**Základní parametry vzorkování**: vzorkovací perioda T_s [s], vzorkovací frekvence f_s = 1 / T_s [Hz] a nejvyšší frekvence vstupního signálu f_max [Hz].",
            "**Obvod vzorkování s podržením (S/H)**: ve fázi sledování (Track) je spínač S sepnutý a napětí na paměťovém kondenzátoru C_h sleduje vstup; ve fázi podržení (Hold) se spínač rozepne a C_h uchová konstantní napětí po dobu převodu, přičemž bufer odděluje kondenzátor od zátěže.",
            "**Nyquistův–Shannonův (Shannonův–Kotelnikovův) teorém**: pro ideální rekonstrukci signálu bez ztráty informace musí platit f_s > 2·f_max; polovina vzorkovací frekvence f_N = f_s / 2 se nazývá Nyquistova frekvence a tvoří horní mez pásma bez aliasingu.",
            "**Aliasing (záměna frekvencí)**: při nedostatečném f_s < 2·f_max se periodické kopie spektra Y_s(f) = (1/T_s)·Σ Y(f − m·f_s) překrývají a vysokofrekvenční složky se jeví jako nižší kmitočty (např. signál 8 Hz vzorkovaný f_s = 10 Hz nelze odlišit od 2 Hz; nebo f = 0,95·f_s se jeví jako 0,05·f_s).",
            "**Časový a prostorový aliasing mimo elektro**: ve videu se projevuje zdánlivým zastavením či opačným otáčením vrtule nebo kola; v optice vzniká moiré efekt, pokud počet bodů snímače na délkovou jednotku není alespoň dvojnásobkem počtu promítaných čar.",
            "**Matematický model ideálního vzorkování**: spojitý signál y(t) násobíme sledem Diracových impulzů i(t) = Σ δ(t − k·T_s), čímž vzniká vážený sled y_s(t) = Σ y(k·T_s)·δ(t − k·T_s) s periodickým spektrem."
          ],
          "table": {
            "caption": "Příklady vzorkovacích frekvencí f_s a period T_s v současné praxi (str. 13)",
            "headers": [
              "Vzorkovací frekvence f_s / perioda T_s",
              "Oblast použití a příklad"
            ],
            "rows": [
              [
                "1 Hz / 1 s",
                "Teplota a vlhkost v IoT (režim měření 1× za sekundu)"
              ],
              [
                "125 Hz až 8 kHz / 8 ms až 125 μs",
                "Záznam EKG (rozsah výstupních datových rychlostí)"
              ],
              [
                "48 kHz / ≈ 20,83 μs",
                "Digitální záznam zvuku"
              ],
              [
                "96 kHz / ≈ 10,42 μs",
                "Digitální záznam zvuku s vyšší vzorkovací frekvencí"
              ],
              [
                "Max. 1,25 GHz / min. 0,8 ns",
                "Měření rychlých elektrických průběhů (např. osciloskop RIGOL DHO800, 1,25 GSa/s)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Aliasing po vzorkování už nelze opravit",
            "text": "Jakmile dojde k podvzorkování bez předchozího omezení pásma, vysokofrekvenční a nízkofrekvenční vzorky jsou totožné (např. 8 Hz a 2 Hz při f_s = 10 Hz). Žádný digitální filtr po ADC je už nedokáže rozdělit – v praxi je nutná rezerva ve f_s a analogový antialiasingový filtr před vzorkováním."
          }
        },
        {
          "heading": "3. Kvantování, kvantizační chyba a dithering",
          "bullets": [
            "**Rozpětí vstupu (FSR) a kódy**: rozsah E = U_max − U_min (např. pro bipolární rozsah −5 V až +5 V je E = 10 V); n-bitový ADC rozlišuje 2^n výstupních kódů od 0 do 2^n − 1.",
            "**Kvantizační krok Q (1 LSB)**: standardně definován jako šířka intervalu Q = E / 2^n; pokud rozpětí E spojuje přímo první a poslední z 2^n reprezentovaných úrovní, leží mezi nimi 2^n − 1 rozestupů a platí Q = E / (2^n − 1).",
            "**Řádová změna kroku s počtem bitů (příklad pro E = 8 V)**: 3bitový ADC má Q = 8/(2³−1) ≈ 1,142 V (resp. 8/8 = 1 V), 8bitový 31 mV, 16bitový 120 μV a 24bitový 477 nV.",
            "**Kvantizační chyba e_Q**: rozdíl mezi kvantovanou a původní hodnotou e_Q[n] = x_Q[n] − x[n]; pro ideální rovnoměrný ADC se zaokrouhlováním a bez přebuzení leží v mezích e_Q(MAX) = ±Q/2.",
            "**Dithering**: záměrné přidání vhodného šumu (např. Gaussův šum se střední hodnotou 0 a σ = 0,5·Q) k signálu před kvantováním, čímž se rozptýlí systematické projevy kvantování (např. pruhování v obraze při redukci z 8 na 2 bity).",
            "**Zlepšení rozlišení průměrováním**: samotný dithering počet bitů ADC nezvyšuje a zhoršuje šum jednotlivých vzorků, ale v kombinaci s průměrováním nebo dolní propustí umožňuje zpřesnit odhad pomalého signálu i pod 1 LSB (za cenu zpoždění a omezení pásma)."
          ],
          "callout": {
            "type": "tip",
            "title": "Kdy dává dithering smysl",
            "text": "Dithering se uplatňuje hlavně u pomalých měření a při následném průměrování či filtraci. Pozor na chyták: počet bitů ADC se ditheringem nemění a jednotlivé vzorky před průměrováním mají šum vyšší."
          }
        },
        {
          "heading": "4. Statistický model kvantizačního šumu, SNR, SINAD a ENOB",
          "bullets": [
            "**Statistický model chyby**: při vhodném buzení bez přebuzení se kvantizační chyba e_Q modeluje jako náhodná veličina s rovnoměrnou hustotou pravděpodobnosti p(e_Q) = 1/Q na intervalu ⟨−Q/2, Q/2) a nulovou střední hodnotou.",
            "**Rozptyl a efektivní hodnota kvantizačního šumu**: integrací e_Q²·p(e_Q) dostáváme rozptyl σ²(e_Q) = Q² / 12 [V²] a efektivní hodnotu napětí kvantizačního šumu U_eQ(RMS) = Q / √12.",
            "**Ideální odstup signál/šum (SNR)**: pro plnorozsahový sinusový signál s amplitudou U_MAX = E/2 = 2^(n−1)·Q a U_SIG(RMS) = U_MAX / √2 vychází SNR_dB = 20·log₁₀(U_SIG(RMS) / U_QN(RMS)) = 6,02·n + 1,76 dB.",
            "**Vliv reálného šumu obvodů**: kromě kvantizace omezuje ADC také tepelný, výstřelový a 1/f šum; u nekorelovaných složek sčítáme kvadráty efektivních napětí: SNR_dB = 20·log₁₀(U_SIG / √(U_QN² + U_EN²)). Je-li U_EN = 100·U_QN, klesne SNR přibližně o 40 dB.",
            "**SINAD a efektivní počet bitů ENOB**: zatímco SNR harmonické zkreslení vynechává, SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)) dává do poměru výkon základní složky k součtu výkonů šumu i zkreslení; z něj se určuje reálná jakost převodníku ENOB = (SINAD_dB − 1,76) / 6,02."
          ],
          "callout": {
            "type": "exam",
            "title": "SNR vs. SINAD a ENOB",
            "text": "Ideální vzorec 6,02·n + 1,76 platí jen pro plnorozsahovou sinusovku bez šumu obvodů a bez harmonického zkreslení. V praxi kvalitu převodníku vyjadřuje ENOB vypočtené ze SINAD (zahrnuje šum P_N i zkreslení P_D), které bývá nižší než jmenovitý počet bitů n."
          }
        },
        {
          "heading": "5. Architektury A/D převodníků: Flash, Pipeline a SAR",
          "bullets": [
            "**Paralelní (Flash) ADC**: všechny komparátory pracují současně; pro n bitů potřebuje odporový dělič a m = 2^n − 1 komparátorů s prahy U_k = k·U_ref/2^n; kodér převádí teploměrový kód na binární slovo. Dosahuje rychlostí GS/s, ale má typicky jen 6–8 bitů kvůli exponenciálnímu růstu plochy a spotřeby (osciloskopy, radary).",
            "**Kaskádní (Pipeline) ADC**: převod je rozdělen do stupňů (např. 6 + 6 bitů); první stupeň určí horních 6 bitů (MSB), interní DAC rekonstruuje hrubý odhad U_DAC, odečtením vznikne reziduum U_r = U_in − U_DAC, které se zesílí 2⁶ = 64× a předá dalšímu stupni pro dolních 6 bitů (LSB).",
            "**Latence vs. propustnost kaskádního ADC**: po počátečním zpoždění několika taktů vydává kaskádní převodník každý hodinový takt jeden kompletní výsledek (typicky 8–16 bitů, desítky MS/s až GS/s).",
            "**A/D převodník s postupnou aproximací (SAR)**: provádí binární hledání od MSB k LSB pomocí jednoho komparátoru, S/H obvodu, interního DAC a registru SAR; pro n bitů vyžaduje přesně n porovnání.",
            "**Princip rozhodování SAR**: zkoušený bit se nastaví na 1; je-li U_DAC ≤ U_in, bit zůstane 1, jinak se vynuluje a testuje se nižší bit (např. pro U_in = 0,66·U_ref u 4bitového SAR: 1000 → 1100 (0) → 1010 → 1011 (0), výsledek 1010₂ = 10). Běžně 12–20 (až 24) bitů, kS/s až desítky MS/s, nízká latence."
          ]
        },
        {
          "heading": "6. Integrační, U/f a Sigma-delta (Σ–Δ) A/D převodníky",
          "bullets": [
            "**Integrační ADC s dvojí integrací (Dual Slope)**: převádí napětí nejprve na čas a pak na počet impulzů ve třech fázích: (1) vynulování kondenzátoru C spínačem S₀, (2) integrace vstupu U_in > 0 po pevnou dobu T₁, (3) připojení opačné reference −U_ref a měření doby návratu na nulu T₂ = T₁·(U_in / U_ref) čítačem s kmitočtem hodin f_H (N = f_H·T₂).",
            "**Výhody dvojí integrace**: hodnoty R a C jsou v obou fázích stejné, takže se ve výsledném poměru vykrátí a neovlivní přesnost; při vhodné volbě T₁ (násobek periody sítě) účinně potlačuje rušení 50/60 Hz (digitální multimetry).",
            "**Převodník U/f s čítačem**: převádí vstupní napětí na kmitočet pulzů f = k·U_in (k [Hz/V]) a čítač sčítá pulzy po dobu měření T_m: N ≈ k·U_in·T_m (při proměnném vstupu měří průměr za T_m). Pulzní výstup usnadňuje galvanické oddělení a telemetrii.",
            "**Sigma-delta (Σ–Δ) modulátor**: pracuje s vysokým převzorkováním a zpětnou vazbou tvořenou rozdílovým členem, integrátorem, komparátorem a 1bitovým DAC (±U_ref); smyčka vyrovnává dlouhodobý průměr a produkuje rychlý tok bitů 0 a 1 (U_in ≈ (2p − 1)·U_ref, kde p je podíl jedniček).",
            "**Tvarování šumu a decimace v Σ–Δ ADC**: integrátor ve zpětné vazbě potlačuje kvantizační šum v užitečném pásmu signálu a přesouvá jej na vyšší frekvence (noise shaping); digitální dolní propust pak mimopásmový šum odstraní a decimace sníží datový tok na f_out = f_mod / M (běžně 16–24 bitů, až 32 bitů, pro zvuk, váhy a pomalé snímače)."
          ],
          "table": {
            "caption": "Souhrnné srovnání hlavních architektur A/D převodníků (str. 52–53)",
            "headers": [
              "Architektura ADC",
              "Rozlišení [bit]",
              "Rychlost",
              "Klíčová vlastnost / omezení",
              "Typické použití"
            ],
            "rows": [
              [
                "Paralelní (Flash)",
                "Obvykle 6–8",
                "Řádově GS/s",
                "2^n − 1 komparátorů, velká plocha a spotřeba",
                "Osciloskopy, radary, rychlé spoje"
              ],
              [
                "Kaskádní (Pipeline)",
                "Obvykle 8–16",
                "Desítky MS/s až GS/s",
                "Počáteční zpoždění více taktů, nároky na hodiny",
                "Komunikační a radarové přijímače"
              ],
              [
                "Aproximační (SAR)",
                "Běžně 12–20 (až 24)",
                "kS/s až desítky MS/s",
                "Nízká latence, 1 komparátor, n kroků na převod",
                "Řízení motorů, automatizace, DAQ moduly"
              ],
              [
                "Sigma-delta (Σ–Δ)",
                "Běžně 16–24 (až 32)",
                "Jednotky S/s až MS/s",
                "Tvarování šumu, filtr tlumí šum za cenu zpoždění",
                "Zvuk, váhy, teplota a tlak"
              ],
              [
                "U/f s čítačem",
                "Dáno T_m a f",
                "Přibližně 1 / T_m",
                "Průměrování za T_m, omezuje linearita a drift",
                "Telemetrie, galvanicky oddělený přenos"
              ],
              [
                "Dvojí integrace",
                "Dáno čítačem a T₁",
                "Nízká",
                "Vykrácení R, C; potlačení 50/60 Hz při vhodné T₁",
                "Digitální multimetry, panelové voltmetry"
              ]
            ]
          }
        },
        {
          "heading": "7. D/A převodníky (DAC) – ideální model a architektury",
          "bullets": [
            "**Klasifikace a ideální model**: DAC dělíme na Nyquistovské (1 vzorek = 1 číslo, rychlé, vyžadují přesné součástky) a převzorkovací (Σ–Δ, PWM); dále podle výstupu (napěťový/proudový, unipolární/bipolární) a rozhraní (paralelní nebo sériové SPI, I²C). Pro nezáporný výstup platí U_out = U_ref · (D / 2^n), kde krok 1 LSB je q = U_ref / 2^n a maximum činí U_ref − q.",
            "**Binárně vážený DAC**: větve s odpory R, 2R, 4R… vedou proudy v poměru 4 : 2 : 1 do invertujícího sčítače s OZ (U_out = −U_ref·(R_f/R)·(B₂ + B₁/2 + B₀/4)); pro více bitů vyžaduje neprakticky velký rozsah přesně sladěných odporů.",
            "**DAC s příčkovou strukturou R–2R**: síť využívá bez ohledu na počet bitů jen dvě hodnoty odporů R a 2R; přepínače směrují binárně vážené proudy (1/2, 1/4, 1/8…) do virtuální země OZ nebo do země, přesnost určuje shoda poměru R : 2R a stabilita U_ref.",
            "**DAC s rezistorovým řetězcem**: řetězec 2^N stejných rezistorů R dělí U_ref na stejné kroky a multiplexer podle kódu D připojuje odbočku na sledovač; zaručuje monotónní výstup, ale počet prvků roste s 2^N (10 bitů = 1024 odporů).",
            "**Kapacitní a proudový DAC**: kapacitní DAC přepíná vážené kondenzátory (8C : 4C : 2C : 1C + pomocný C) a využívá zachování náboje (malý statický odběr, základ SAR ADC); proudový DAC spíná váhové proudové zdroje I_ref/2, I_ref/4… (I_out = I_ref·D/2^n).",
            "**PWM D/A převodník**: přepíná mezi 0 V a U_H se střídou δ = t_on / T, takže střední hodnota za dolní propustí RC je U_avg = δ·U_H; filtr omezuje zvlnění, ale zpomaluje ustálení (po cca 5·τ dosáhne model přes 99 % změny, např. pro R = 10 kΩ, C = 100 nF je τ = 1 ms)."
          ],
          "table": {
            "caption": "Přehled architektur D/A převodníků a jejich hlavních omezení (str. 64)",
            "headers": [
              "Typ D/A převodníku",
              "Princip převodu",
              "Hlavní omezení a vlastnosti"
            ],
            "rows": [
              [
                "Binárně vážený",
                "Odpory R, 2R, 4R… tvoří vážené proudy sčítané OZ",
                "Vyšší počet bitů vyžaduje velký rozsah přesných odporů"
              ],
              [
                "Příčkový R–2R",
                "Síť pouze z hodnot R a 2R vytváří proudy 1/2, 1/4, 1/8…",
                "Přesnost určuje shoda poměru R : 2R a stabilita reference"
              ],
              [
                "Rezistorový řetězec",
                "2^N stejných odporů R + multiplexer (odbočky)",
                "Zaručená monotónnost, počet prvků roste s 2^N, nutný sledovač"
              ],
              [
                "Kapacitní",
                "Přepínání vážených kapacit (zachování náboje)",
                "Malý statický odběr (vhodné pro SAR), vliv parazitních kapacit a svodu"
              ],
              [
                "Proudový",
                "Spínané váhové zdroje I_ref/2, I_ref/4…",
                "Přesnost dána shodou proudů a stabilitou reference"
              ],
              [
                "PWM a Σ–Δ",
                "Rychlý spínaný signál vyhlazuje dolní propust (U_avg = δ·U_H)",
                "Filtr snižuje zvlnění, ale prodlužuje dobu ustálení (~5τ)"
              ]
            ]
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "A/D převod má 3 fáze: vzorkování (čas), kvantování (amplituda) a kódování (binární slovo); před ADC patří antialiasingový filtr, za DAC rekonstrukční filtr.",
        "Nyquistova podmínka f_s > 2·f_max (f_N = f_s / 2) brání aliasingu; jakmile k němu při vzorkování dojde, vysokou a nízkou frekvenci už nelze rozlišit.",
        "Kvantizační krok Q = E / 2^n (1 LSB), mez ideální chyby je ±Q/2, rozptyl Q²/12 a efektivní šum U_eQ(RMS) = Q / √12.",
        "Teoretický SNR ideálního n-bitového ADC pro plnorozsahový sinus je 6,02·n + 1,76 dB; reálnou kvalitu včetně zkreslení určuje ENOB = (SINAD_dB − 1,76) / 6,02.",
        "Výběr ADC: Flash (nejrychlejší GS/s, 6–8 b), Pipeline (8–16 b, latence, 1 vzorek/takt), SAR (12–20 b, nízká latence, n kroků), Σ–Δ (16–24 b, noise shaping + decimace), Dvojí integrace (potlačení 50/60 Hz, multimetry).",
        "Dithering přidá řízený šum před kvantováním; sám počet bitů nemění, ale s průměrováním/filtrací zpřesní odhad pod 1 LSB.",
        "DAC: U_out = U_ref · (D / 2^n), max. výstup je U_ref − q; R–2R stačí dva druhy odporů, řetězcový je vždy monotónní, PWM vyhlazuje RC filtr (ustálení za ~5τ)."
      ],
      "keyNumbers": [
        {
          "label": "Nyquistova podmínka",
          "value": "f_s > 2·f_max",
          "note": "Nyquistova frekvence f_N = f_s / 2 je horní mez pásma bez aliasingu"
        },
        {
          "label": "Mez ideální kvantizační chyby",
          "value": "± Q / 2",
          "note": "Pro rovnoměrný ADC se zaokrouhlováním a bez přebuzení"
        },
        {
          "label": "Efektivní hodnota kvantizačního šumu",
          "value": "Q / √12",
          "note": "Rozptyl rovnoměrné chyby na ⟨−Q/2, Q/2) je σ² = Q² / 12"
        },
        {
          "label": "Konstanty ideálního SNR",
          "value": "6,02·n + 1,76 dB",
          "note": "Platí pro plnorozsahový sinusový signál; každý bit přidá ≈ 6,02 dB"
        },
        {
          "label": "Vliv šumu obvodů U_EN = 100·U_QN",
          "value": "−40 dB",
          "note": "Přibližný pokles SNR při stokrát větším obvodovém šumu oproti kvantizačnímu"
        },
        {
          "label": "Počet komparátorů Flash ADC",
          "value": "2^n − 1",
          "note": "Všech 2^n − 1 komparátorů pracuje současně (např. 255 pro 8 bitů)"
        },
        {
          "label": "Počet kroků SAR ADC",
          "value": "n porovnání",
          "note": "Binární hledání od MSB k LSB s jedním komparátorem"
        },
        {
          "label": "Doba ustálení PWM RC filtru",
          "value": "≈ 5·τ (τ = R·C)",
          "note": "Průměrovaný model dosáhne po 5τ více než 99 % změny"
        }
      ],
      "formulas": [
        {
          "name": "Nyquistova podmínka a frekvence",
          "formula": "f_s > 2·f_max,   f_N = f_s / 2,   f_s = 1 / T_s",
          "units": "Hz, s",
          "note": "Podmínka pro jednoznačnou rekonstrukci pásmově omezeného signálu bez aliasingu.",
          "symbols": [
            {
              "sym": "f_s",
              "meaning": "vzorkovací frekvence",
              "unit": "Hz"
            },
            {
              "sym": "T_s",
              "meaning": "vzorkovací perioda",
              "unit": "s"
            },
            {
              "sym": "f_max",
              "meaning": "nejvyšší frekvence vstupního signálu",
              "unit": "Hz"
            },
            {
              "sym": "f_N",
              "meaning": "Nyquistova frekvence",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Kvantizační krok (1 LSB)",
          "formula": "Q = E / 2^n  (mezi krajními úrovněmi Q = E / (2^n − 1)),   E = U_max − U_min",
          "units": "V",
          "note": "Pro unipolární 0–8 V je E = 8 V; pro bipolární −5 až +5 V je E = 10 V.",
          "symbols": [
            {
              "sym": "Q",
              "meaning": "kvantizační krok (váha 1 LSB)",
              "unit": "V"
            },
            {
              "sym": "E",
              "meaning": "rozpětí vstupu (FSR)",
              "unit": "V"
            },
            {
              "sym": "n",
              "meaning": "rozlišení převodníku v bitech",
              "unit": "bit"
            }
          ]
        },
        {
          "name": "Rozptyl a RMS kvantizační chyby",
          "formula": "σ²(e_Q) = Q² / 12,   U_eQ(RMS) = Q / √12",
          "units": "V², V",
          "note": "Odvozeno pro rovnoměrnou hustotu p(e_Q) = 1/Q na ⟨−Q/2, Q/2).",
          "symbols": [
            {
              "sym": "σ²(e_Q)",
              "meaning": "rozptyl kvantizační chyby",
              "unit": "V²"
            },
            {
              "sym": "U_eQ(RMS)",
              "meaning": "efektivní napětí kvantizačního šumu",
              "unit": "V"
            },
            {
              "sym": "Q",
              "meaning": "kvantizační krok",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Teoretický odstup signál/šum ADC",
          "formula": "SNR_dB = 20·log₁₀(U_SIG(RMS) / U_QN(RMS)) = 6,02·n + 1,76",
          "units": "dB",
          "note": "Pro nekorelovaný šum obvodů U_EN se ve jmenovateli dosazuje √(U_QN² + U_EN²).",
          "symbols": [
            {
              "sym": "SNR_dB",
              "meaning": "odstup signál/šum v decibelech",
              "unit": "dB"
            },
            {
              "sym": "n",
              "meaning": "počet bitů ideálního ADC",
              "unit": "bit"
            },
            {
              "sym": "U_SIG(RMS)",
              "meaning": "efektivní napětí sinusového signálu",
              "unit": "V"
            },
            {
              "sym": "U_QN(RMS)",
              "meaning": "efektivní napětí kvantizačního šumu",
              "unit": "V"
            }
          ]
        },
        {
          "name": "SINAD a efektivní počet bitů (ENOB)",
          "formula": "SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)),   ENOB = (SINAD_dB − 1,76) / 6,02",
          "units": "dB, bit",
          "note": "Na rozdíl od SNR zahrnuje SINAD kromě šumu P_N i harmonické zkreslení P_D.",
          "symbols": [
            {
              "sym": "P₁",
              "meaning": "výkon základní harmonické složky",
              "unit": "W"
            },
            {
              "sym": "P_N",
              "meaning": "výkon šumu v měřicím pásmu",
              "unit": "W"
            },
            {
              "sym": "P_D",
              "meaning": "výkon harmonického zkreslení",
              "unit": "W"
            },
            {
              "sym": "ENOB",
              "meaning": "efektivní počet bitů převodníku",
              "unit": "bit"
            }
          ]
        },
        {
          "name": "Dvojí integrace (Dual Slope)",
          "formula": "T₂ = T₁ · (U_in / U_ref),   N = f_H · T₂",
          "units": "s, −",
          "note": "Stejné R a C v obou fázích integrace se v poměru vykrátí.",
          "symbols": [
            {
              "sym": "T₁",
              "meaning": "pevná doba integrace vstupního napětí",
              "unit": "s"
            },
            {
              "sym": "T₂",
              "meaning": "měřená doba návratu integrátoru k nule",
              "unit": "s"
            },
            {
              "sym": "U_in",
              "meaning": "měřené vstupní napětí",
              "unit": "V"
            },
            {
              "sym": "U_ref",
              "meaning": "velikost referenčního napětí",
              "unit": "V"
            },
            {
              "sym": "f_H",
              "meaning": "kmitočet hodinových impulzů",
              "unit": "Hz"
            },
            {
              "sym": "N",
              "meaning": "číselný výsledek čítače",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Sigma-delta: decimace a výpočet napětí",
          "formula": "f_out = f_mod / M,   U_in ≈ (2p − 1) · U_ref",
          "units": "Hz, V",
          "note": "V modelu se zpětnou vazbou ±U_ref odpovídá p = 0,5 napětí 0 V a p = 0,75 napětí +0,5·U_ref.",
          "symbols": [
            {
              "sym": "f_out",
              "meaning": "výstupní vzorkovací kmitočet po decimaci",
              "unit": "Hz"
            },
            {
              "sym": "f_mod",
              "meaning": "hodinový takt Σ–Δ modulátoru",
              "unit": "Hz"
            },
            {
              "sym": "M",
              "meaning": "decimační faktor",
              "unit": "−"
            },
            {
              "sym": "p",
              "meaning": "podíl jedniček v bitovém toku (0 až 1)",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Ideální model DAC a PWM průměr",
          "formula": "U_out = U_ref · (D / 2^n),   q = U_ref / 2^n,   U_avg = δ · U_H",
          "units": "V",
          "note": "D ∈ ⟨0, 2^n − 1⟩; u PWM je střída δ = t_on / T.",
          "symbols": [
            {
              "sym": "U_out",
              "meaning": "výstupní analogové napětí DAC",
              "unit": "V"
            },
            {
              "sym": "U_ref",
              "meaning": "referenční napětí",
              "unit": "V"
            },
            {
              "sym": "D",
              "meaning": "desítková hodnota vstupního kódu",
              "unit": "−"
            },
            {
              "sym": "q",
              "meaning": "napěťový krok pro 1 LSB",
              "unit": "V"
            },
            {
              "sym": "δ",
              "meaning": "střída PWM signálu (t_on / T)",
              "unit": "−"
            },
            {
              "sym": "U_H",
              "meaning": "horní napěťová úroveň PWM pulzů",
              "unit": "V"
            }
          ]
        }
      ],
      "mnemonics": [
        "F-P-S-Σ-I (rychlost ADC od nejrychlejšího k nejpomalejšímu): Flash (bleskový GS/s) → Pipeline (kaskádní MS/s–GS/s) → SAR (postupná aproximace kS/s–MS/s) → Σ–Δ (převzorkovací) → Integrační (multimetrový).",
        "„Šest krát bity plus necelé dva“: SNR ≈ 6,02·n + 1,76 dB – každý přidaný bit zlepší SNR o zhruba 6 dB.",
        "„Dvanáctka pod odmocninou“: kvantizační šum RMS je Q / √12 (stejně jako u každého rovnoměrného rozdělení šířky Q).",
        "„Řetězec je vždy monotónní, R–2R stačí dva“: DAC s rezistorovým řetězcem nikdy neklesne při růstu kódu, příčková síť R–2R potřebuje jen dvě hodnoty odporů."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání základních typů převodníků podle hlavního kompromisu",
        "headers": [
          "Architektura",
          "Hlavní přednost",
          "Hlavní slabina",
          "Typická oblast"
        ],
        "rows": [
          [
            "Flash ADC",
            "Okamžitý paralelní převod (GS/s)",
            "2^n − 1 komparátorů, velká spotřeba, 6–8 b",
            "Osciloskopy, radary"
          ],
          [
            "Pipeline ADC",
            "1 výsledek každý takt při 8–16 b",
            "Počáteční latence několika taktů",
            "Rychlá komunikace, SDR"
          ],
          [
            "SAR ADC",
            "Nízká latence, 1 komparátor, 12–20 b",
            "Vyžaduje S/H po celou dobu n kroků",
            "Automatizace, řízení motorů"
          ],
          [
            "Σ–Δ ADC",
            "Velmi nízký šum v pásmu (16–24 b)",
            "Zpoždění digitálního decimačního filtru",
            "Audio, váhy, teplota/tlak"
          ],
          [
            "Dvojí integrace",
            "Nezávislost na R, C; potlačení 50/60 Hz",
            "Nízká rychlost převodu",
            "Digitální multimetry"
          ],
          [
            "R–2R DAC",
            "Pouze 2 hodnoty odporů R a 2R",
            "Citlivost na shodu poměru R : 2R",
            "Univerzální rychlé DAC"
          ],
          [
            "PWM DAC",
            "Minimální hardware (1 pin + RC filtr)",
            "Zvlnění výstupu a doba ustálení ~5τ",
            "Jednoduché řízení v MCU"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-07-oq-1",
        "difficulty": "zaklad",
        "question": "Popište tři základní fáze A/D převodu a uveďte, co každá z nich omezuje.",
        "hint": "Zaměřte se na rozlišení v čase, rozlišení v hodnotě a reprezentaci výsledku.",
        "answer": "A/D převod probíhá ve třech fázích: vzorkování, kvantování a kódování. Vzorkování odečítá hodnotu spojitého signálu v pravidelných časových intervalech T_s, čímž omezuje časové rozlišení signálu. Kvantování přiřazuje každému odebranému vzorku nejbližší z konečného počtu 2^n úrovní, čímž omezuje rozlišení hodnoty a zavádí kvantizační chybu. Kódování pak číslo přiřazené úrovně zapíše jako n-bitové binární slovo pro číslicové zpracování.",
        "keyTerms": [
          "vzorkování",
          "kvantování",
          "kódování",
          "kvantizační chyba",
          "binární slovo"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-2",
        "difficulty": "zaklad",
        "question": "Vysvětlete úlohu antialiasingového a rekonstrukčního filtru v měřicím a řídicím řetězci.",
        "hint": "Rozlište, který filtr je před ADC a který za DAC, a jakou nežádoucí vadu každý odstraňuje.",
        "answer": "Antialiasingový filtr se zapojuje před A/D převodník, kde omezuje horní hranici frekvenčního pásma vstupního signálu. Potlačuje vysokofrekvenční složky nad Nyquistovou mezí f_s/2, které by se při vzorkování promítly (zrcadlily) do měřeného pásma a způsobily aliasing. Rekonstrukční filtr se naopak řadí za D/A převodník, kde vyhlazuje schodovitý výstup s podržením a potlačuje vysokofrekvenční spektrální složky vzniklé při D/A převodu.",
        "keyTerms": [
          "antialiasingový filtr",
          "rekonstrukční filtr",
          "aliasing",
          "převodní řetězec"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-3",
        "difficulty": "zaklad",
        "question": "Jak funguje obvod vzorkování s podržením (S/H) a proč je pro některé A/D převodníky nezbytný?",
        "hint": "Vzpomeňte si na dvě fáze (Track a Hold) a roli kondenzátoru C_h s buferem.",
        "answer": "Obvod S/H (Sample-and-Hold) pracuje ve dvou fázích: sledování (Track) a podržení (Hold). Při sepnutém spínači S napětí na paměťovém kondenzátoru C_h sleduje vstupní signál; po rozepnutí spínače kondenzátor podrží zachycené napětí konstantní po dobu převodu, zatímco výstupní bufer odděluje C_h od zátěže. To je klíčové například pro SAR ADC, protože převod trvá n hodinových kroků a vstupní napětí během nich nesmí měnit svou hodnotu.",
        "keyTerms": [
          "Track",
          "Hold",
          "paměťový kondenzátor C_h",
          "bufer",
          "SAR ADC"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-4",
        "difficulty": "zkouska",
        "question": "Formulujte Nyquistův–Shannonův vzorkovací teorém a na spektrálním pohledu vysvětlete vznik aliasingu.",
        "hint": "Uveďte vzorec pro spektrum vzorkovaného signálu Y_s(f) s Diracovými impulzy.",
        "answer": "Nyquistův–Shannonův teorém říká, že pro ideální rekonstrukci pásmově omezeného signálu musí být vzorkovací frekvence větší než dvojnásobek jeho nejvyšší frekvence: f_s > 2·f_max, přičemž f_N = f_s/2 je Nyquistova frekvence. Matematicky lze vzorkování popsat násobením sledem Diracových impulzů, což ve frekvenční oblasti vytváří periodické kopie původního spektra s rozestupem f_s podle vztahu Y_s(f) = (1/T_s)·Σ Y(f − m·f_s). Pokud platí f_s < 2·f_max, sousední kopie spektra se překrývají a původní složky se stanou nerozlišitelnými (vzniká aliasing).",
        "keyTerms": [
          "Nyquistův–Shannonův teorém",
          "Nyquistova frekvence",
          "Diracův impulz",
          "kopie spektra",
          "aliasing"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-5",
        "difficulty": "zkouska",
        "question": "Odvoďte nebo vysvětlete vztah pro efektivní hodnotu kvantizačního šumu U_eQ(RMS) a teoretický SNR ideálního ADC.",
        "hint": "Vyjděte z rovnoměrného rozdělení chyby na ⟨−Q/2, Q/2) a plnorozsahové sinusovky.",
        "answer": "Za předpokladu vhodného buzení bez přebuzení má kvantizační chyba rovnoměrnou hustotu pravděpodobnosti p(e_Q) = 1/Q na intervalu ⟨−Q/2, Q/2) s nulovou střední hodnotou. Integrací e_Q²/Q na tomto intervalu vychází rozptyl σ²(e_Q) = Q²/12 a efektivní hodnota U_eQ(RMS) = Q/√12. Pro maximální sinusový signál s amplitudou U_MAX = E/2 = 2^(n−1)·Q je U_SIG(RMS) = U_MAX/√2, takže poměr 20·log₁₀(U_SIG(RMS)/U_eQ(RMS)) dává SNR_dB = 6,02·n + 1,76 dB.",
        "keyTerms": [
          "hustota pravděpodobnosti",
          "rozptyl Q²/12",
          "U_eQ(RMS)",
          "SNR_dB",
          "sinusový signál"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-6",
        "difficulty": "zkouska",
        "question": "Porovnejte princip činnosti paralelního (Flash), kaskádního (Pipeline) a aproximačního (SAR) A/D převodníku.",
        "hint": "Uveďte počet komparátorů/kroků, rychlost, rozlišení a chování zpoždění (latence).",
        "answer": "Flash ADC porovnává vstup současně na 2^n − 1 komparátorech napájených z odporového děliče a teploměrový kód převádí na binární; dosahuje rychlostí GS/s, ale je omezen na 6–8 bitů kvůli velké ploše a spotřebě. Kaskádní ADC dělí převod do více stupňů (např. 6+6 bitů), kdy se odečte odhad prvního stupně a reziduum se zesílí (2⁶ = 64×) pro další stupeň; po počátečním zpoždění dává každý takt 1 výsledek (8–16 bitů). SAR ADC používá jediný komparátor, interní DAC a registr SAR k binárnímu hledání od MSB k LSB v n krocích, což přináší nízkou latenci a rozlišení běžně 12–20 bitů.",
        "keyTerms": [
          "Flash ADC",
          "teploměrový kód",
          "kaskádní ADC",
          "reziduum",
          "SAR ADC"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-7",
        "difficulty": "zkouska",
        "question": "Vysvětlete princip A/D převodníku s dvojí integrací a zdůvodněte, proč je odolný vůči tolerancím R, C i síťovému rušení.",
        "hint": "Popište tři fáze převodu a vztah mezi dobami T₁ a T₂.",
        "answer": "Převodník s dvojí integrací nejprve spínačem S₀ vybije kondenzátor C (vynulování), poté po pevnou dobu T₁ integruje vstupní napětí U_in > 0 a nakonec připojí opačné referenční napětí −U_ref a čítačem měří dobu T₂ potřebnou k návratu výstupu integrátoru na nulu. Protože se v obou fázích uplatní tentýž rezistor R a kondenzátor C, jejich hodnoty se ve výsledném vztahu T₂ = T₁·(U_in/U_ref) vykrátí a na přesnost nemají vliv. Zvolí-li se doba integrace T₁ jako celočíselný násobek periody sítě (20 ms pro 50 Hz), střední hodnota síťového rušení za T₁ je nulová a účinně se potlačí.",
        "keyTerms": [
          "dvojí integrace",
          "T₁ a T₂",
          "vykrácení R a C",
          "potlačení 50/60 Hz",
          "multimetry"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 46,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-8",
        "difficulty": "zkouska",
        "question": "Jak pracuje Sigma-delta (Σ–Δ) A/D převodník a jakou roli v něm hraje tvarování šumu a decimace?",
        "hint": "Popište bloky zpětnovazební smyčky modulátoru a následnou digitální část.",
        "answer": "Sigma-delta ADC se skládá z analogového modulátoru a digitálního filtru s decimátorem. Modulátor pracuje s vysokým převzorkováním: odečítá zpětnovazební signál 1bitového DAC (±U_ref) od vstupu, odchylku integruje a komparátor v každém taktu rozhoduje 0 nebo 1, takže informaci o napětí nese podíl jedniček v bitovém toku. Integrátor ve smyčce zajišťuje tvarování kvantizačního šumu (potlačuje jej v pásmu signálu a přesouvá k vyšším kmitočtům), načež digitální dolní propust mimopásmový šum odfiltruje a decimace sníží výstupní kmitočet na f_out = f_mod / M.",
        "keyTerms": [
          "převzorkování",
          "1bitový DAC",
          "tvarování šumu",
          "digitální dolní propust",
          "decimace"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 51,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-9",
        "difficulty": "chytak",
        "question": "Proč nestačí udávat u A/D převodníku pouze jmenovitý počet bitů n a v čem se liší metriky SNR a SINAD/ENOB?",
        "hint": "Zaměřte se na reálné zdroje šumu, harmonické zkreslení a vliv frekvence.",
        "answer": "Jmenovitý počet bitů n určuje jen počet výstupních kódů, nikoli skutečnou přesnost převodu, kterou v praxi omezují tepelný, výstřelový a 1/f šum obvodů, nelinearity, offset a chyba reference. Zatímco SNR hodnotí poměr signálu pouze vůči šumu (harmonické zkreslení vynechává), metrika SINAD dává do poměru výkon základní složky k součtu výkonů šumu i harmonického zkreslení (P_N + P_D). Z hodnoty SINAD pak přímo počítáme efektivní počet bitů ENOB = (SINAD_dB − 1,76)/6,02, který bývá nižší než n a závisí na frekvenci signálu i šířce pásma.",
        "keyTerms": [
          "ENOB",
          "SINAD",
          "SNR",
          "harmonické zkreslení",
          "obvodový šum"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-oq-10",
        "difficulty": "chytak",
        "question": "Porovnejte binárně vážený D/A převodník, příčkový R–2R převodník a převodník s rezistorovým řetězcem z hlediska přesnosti, monotónnosti a složitosti pro vyšší počet bitů.",
        "hint": "Sledujte, jak roste rozsah odporů nebo počet prvků s počtem bitů N.",
        "answer": "Binárně vážený DAC potřebuje odpory v poměru R, 2R, 4R…, což při vyšším počtu bitů vyžaduje neprakticky velký rozsah přesně sladěných hodnot odporů. Příčkový DAC R–2R tento problém odstraňuje, protože pro libovolný počet bitů používá pouze dvě hodnoty rezistorů R a 2R a jeho přesnost závisí hlavně na shodě jejich poměru a stabilitě reference. DAC s rezistorovým řetězcem má zaručenou monotónnost výstupu (napětí při růstu kódu nikdy neklesne), ale vyžaduje 2^N rezistorů a multiplexer (např. 1024 pro 10 bitů) a pro oddělení zátěže obvykle potřebuje napěťový sledovač.",
        "keyTerms": [
          "binárně vážený DAC",
          "R–2R",
          "rezistorový řetězec",
          "monotónnost",
          "virtuální země"
        ],
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 64,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-07-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou hlavní úlohu plní antialiasingový filtr v převodním řetězci?",
        "options": [
          "Před ADC omezuje pásmo signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.",
          "Za DAC vyhlazuje schodovitý průběh a odstraňuje vysokofrekvenční složky.",
          "Uvnitř SAR ADC udržuje konstantní napětí na kondenzátoru během převodu.",
          "Převádí teploměrový kód komparátorů na binární výstupní slovo."
        ],
        "correct": 0,
        "explanation": "Antialiasingový filtr se řadí před A/D převodník, aby omezil horní frekvenci vstupního signálu a zabránil vzniku aliasingu při vzorkování.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Které tvrzení přesně vystihuje omezení vnášená prvními dvěma fázemi A/D převodu?",
        "options": [
          "Vzorkování omezuje rozlišení hodnoty a kvantování omezuje rozlišení v čase.",
          "Vzorkování omezuje rozlišení v čase a kvantování omezuje rozlišení hodnoty.",
          "Kódování omezuje rozlišení v čase a vzorkování určuje šířku kvantizačního kroku.",
          "Ani vzorkování, ani kvantování nezavádějí žádné omezení, chybu způsobuje jen kódování."
        ],
        "correct": 1,
        "explanation": "Vzorkování odečítá signál jen v diskrétních okamžicích (omezuje časové rozlišení), zatímco kvantování zaokrouhluje na konečný počet úrovní (omezuje rozlišení hodnoty).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak zní Nyquistův–Shannonův vzorkovací teorém pro ideální rekonstrukci signálu s nejvyšší frekvencí f_max?",
        "options": [
          "Vzorkovací frekvence musí být rovna f_s = f_max / 2.",
          "Vzorkovací perioda musí být T_s > 2 / f_max.",
          "Vzorkovací frekvence musí být vyšší než dvojnásobek nejvyšší frekvence signálu: f_s > 2·f_max.",
          "Vzorkovací frekvence musí být menší než Nyquistova frekvence f_N."
        ],
        "correct": 2,
        "explanation": "Podle Nyquistova–Shannonova (Shannonova–Kotelnikovova) teorému musí platit f_s > 2·f_max, přičemž f_N = f_s / 2 je horní mez pásma bez aliasingu.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Původní sinusový signál o frekvenci 8 Hz vzorkujeme nedostatečnou vzorkovací frekvencí f_s = 10 Hz. Jaké zdánlivé frekvenci budou odebrané vzorky odpovídat?",
        "options": [
          "4 Hz",
          "8 Hz",
          "18 Hz",
          "2 Hz"
        ],
        "correct": 3,
        "explanation": "Při f_s = 10 Hz < 2 · 8 Hz dojde k aliasingu; vzorky 8Hz signálu se přesně shodují se zdánlivým průběhem o frekvenci |10 − 8| = 2 Hz.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-5",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co je důsledkem ideálního rovnoměrného vzorkování v kmitočtové oblasti (spektru Y_s(f))?",
        "options": [
          "Vznikají periodické kopie původního spektra Y(f) posunuté o celočíselné násobky vzorkovací frekvence f_s.",
          "Původní spektrum se zúží na polovinu a posune se kolem stejnosměrné složky.",
          "Všechny frekvence nad f_s/2 automaticky zaniknou bez nutnosti filtrace.",
          "Spektrum se změní na jedinou diskrétní čáru na kmitočtu f_s."
        ],
        "correct": 0,
        "explanation": "Násobení signálu sledem Diracových impulzů s periodou T_s vede ke vzniku periodických kopií spektra Y_s(f) = (1/T_s)·Σ Y(f − m·f_s).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-6",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký je přibližný kvantizační krok Q 16bitového A/D převodníku pro vstupní napěťový rozsah 0 až 8 V?",
        "options": [
          "31 mV",
          "120 μV",
          "477 nV",
          "1,142 V"
        ],
        "correct": 1,
        "explanation": "Podle příkladu v přednášce je pro 16bitový převodník a E = 8 V krok Q = 8 / (65 536 − 1) ≈ 0,00012 V = 120 μV (31 mV platí pro 8 bitů, 477 nV pro 24 bitů).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-7",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Kdy se při výpočtu kvantizačního kroku Q z rozpětí E používá ve jmenovateli (2^n − 1) namísto 2^n?",
        "options": [
          "Vždy u bipolárních A/D převodníků se symetrickým rozsahem.",
          "Pouze tehdy, když převodník používá obvod S/H s kondenzátorem.",
          "Pokud rozpětí E přímo spojuje první a poslední z 2^n reprezentovaných úrovní (mezi nimi je 2^n − 1 rozestupů).",
          "Pouze u Sigma-delta převodníků po provedení decimace."
        ],
        "correct": 2,
        "explanation": "Standardní krok šířky intervalu ADC je Q = E / 2^n; pokud však E představuje vzdálenost mezi první a poslední z 2^n diskrétních úrovní, leží mezi nimi 2^n − 1 rozestupů a Q = E / (2^n − 1).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je mez kvantizační chyby e_Q(MAX) ideálního rovnoměrného A/D převodníku se zaokrouhlováním a bez přebuzení?",
        "options": [
          "± 2·Q",
          "0 až +Q",
          "± Q / √12",
          "± Q / 2"
        ],
        "correct": 3,
        "explanation": "Při zaokrouhlování k nejbližší kvantizační úrovni o rozestupu Q (1 LSB) nepřesáhne chyba polovinu kroku na každou stranu, tedy ±Q/2.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je hlavní účel techniky ditheringu u A/D převodníků?",
        "options": [
          "Záměrné přidání vhodného šumu před kvantováním k rozptýlení systematických projevů kvantování; s průměrováním může zpřesnit odhad i pod 1 LSB.",
          "Zvýšení vzorkovací frekvence nad Nyquistovu mez bez použití hodin.",
          "Odstranění tepelného a 1/f šumu ze senzoru před zesílením.",
          "Kompenzace offsetu operačního zesilovače v obvodu dvojí integrace."
        ],
        "correct": 0,
        "explanation": "Dithering přidá před kvantováním vhodně zvolený šum, čímž potlačí systematické zkreslení (např. pruhování či skokové chyby) a umožní průměrováním odhadnout hodnotu i pod 1 LSB.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je efektivní hodnota kvantizační chyby U_eQ(RMS) pro rovnoměrně rozdělenou chybu v intervalu ⟨−Q/2, Q/2)?",
        "options": [
          "Q / 2",
          "Q / √12",
          "Q² / 12",
          "Q / √2"
        ],
        "correct": 1,
        "explanation": "Rozptyl rovnoměrné chyby s nulovou střední hodnotou na intervalu šířky Q je σ² = Q²/12, z čehož odmocninou plyne efektivní hodnota U_eQ(RMS) = Q / √12.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je maximální teoretický odstup signál/šum (SNR) ideálního 12bitového A/D převodníku při buzení plnorozsahovým sinusovým signálem?",
        "options": [
          "60,2 dB",
          "72,2 dB",
          "74,0 dB",
          "98,1 dB"
        ],
        "correct": 2,
        "explanation": "Dosazením n = 12 do vztahu SNR_dB = 6,02·n + 1,76 získáme 6,02 · 12 + 1,76 = 72,24 + 1,76 = 74,0 dB.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-12",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jaký je zásadní rozdíl mezi metrikami SNR a SINAD při hodnocení reálného A/D převodníku?",
        "options": [
          "SINAD se udává v bitech, zatímco SNR pouze v procentech.",
          "SNR zahrnuje i stejnosměrnou složku signálu, kdežto SINAD ji zesiluje.",
          "SNR platí pouze pro D/A převodníky, SINAD jen pro Flash ADC.",
          "SNR harmonické zkreslení vynechává, zatímco SINAD porovnává základní složku se součtem šumu i harmonického zkreslení."
        ],
        "correct": 3,
        "explanation": "SINAD_dB = 10·log₁₀(P₁ / (P_N + P_D)) zahrnuje jak šum P_N, tak harmonické zkreslení P_D, a slouží proto jako podklad pro výpočet efektivního počtu bitů ENOB.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-13",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik komparátorů potřebuje klasický paralelní (Flash) A/D převodník s rozlišením 8 bitů?",
        "options": [
          "255",
          "256",
          "8",
          "16"
        ],
        "correct": 0,
        "explanation": "Pro n-bitový převod potřebuje klasický Flash ADC m = 2^n − 1 komparátorů; pro n = 8 je to 2⁸ − 1 = 255 komparátorů.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U 12bitového kaskádního (pipelined) A/D převodníku složeného ze dvou 6bitových stupňů se reziduum U_r = U_in − U_DAC před vstupem do druhého stupně zesílí:",
        "options": [
          "12×",
          "64×",
          "6×",
          "4096×"
        ],
        "correct": 1,
        "explanation": "První stupeň určí horních 6 bitů, takže reziduum je třeba zesílit 2⁶ = 64×, aby plně využilo vstupní rozsah druhého 6bitového stupně.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co je výsledkem binárního hledání u 4bitového SAR převodníku pro vstupní napětí U_in = 0,66·U_ref?",
        "options": [
          "1001₂ (9)",
          "1011₂ (11)",
          "1010₂ (10)",
          "1100₂ (12)"
        ],
        "correct": 2,
        "explanation": "Postupně: 1000 (0,50 ≤ 0,66 → 1), 1100 (0,75 > 0,66 → 0), 1010 (0,625 ≤ 0,66 → 1), 1011 (0,6875 > 0,66 → 0), tedy výsledek 1010₂ = 10.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 44,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Proč je integrační A/D převodník s dvojí integrací oblíbený v přesných digitálních multimetrech?",
        "options": [
          "Dosahuje vzorkovací rychlosti v řádu GS/s při nulové latenci.",
          "Nevyžaduje žádné referenční napětí ani hodinový signál.",
          "Převod provádí vždy během jediného hodinového taktu pomocí 2^n komparátorů.",
          "Hodnoty R a C se v poměru dob T₂/T₁ vykrátí a vhodná doba integrace účinně potlačuje rušení 50/60 Hz."
        ],
        "correct": 3,
        "explanation": "U dvojí integrace se R a C v obou fázích vykrátí (T₂ = T₁·U_in/U_ref) a volbou T₁ jako násobku periody sítě se účinně potlačí síťový brum 50/60 Hz.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 46,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-17",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "V modelu Sigma-delta (Σ–Δ) modulátoru s 1bitovým DAC vracejícím −U_ref nebo +U_ref je v dlouhodobém bitovém toku 75 % jedniček. Jakému vstupnímu napětí U_in to odpovídá?",
        "options": [
          "+0,5 · U_ref",
          "+0,75 · U_ref",
          "−0,5 · U_ref",
          "+0,25 · U_ref"
        ],
        "correct": 0,
        "explanation": "Podle vztahu U_in ≈ (2p − 1)·U_ref pro p = 0,75 dostáváme (2·0,75 − 1)·U_ref = +0,5·U_ref (při 50 % jedniček je U_in = 0 V, při 25 % jedniček je −0,5·U_ref).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 50,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-18",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou hlavní předností se vyznačuje D/A převodník s rezistorovým řetězcem (2^N stejných odporů a multiplexer)?",
        "options": [
          "Potřebuje pro 10 bitů pouze 20 rezistorů a žádný oddělovací zesilovač.",
          "Jeho výstup je ze své podstaty zaručeně monotónní.",
          "Převádí vstupní kód pomocí pulzně šířkové modulace bez odporů.",
          "Nevyžaduje referenční napětí U_ref."
        ],
        "correct": 1,
        "explanation": "Odbočky mezi 2^N sériově zapojenými stejnými rezistory mají zaručeně rostoucí potenciál, takže výstup je monotónní; počet prvků však roste s 2^N a zátěž obvykle odděluje sledovač.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 59,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Rekonstrukční filtr za D/A převodníkem potlačuje vysokofrekvenční spektrální složky vzniklé při D/A převodu a vyhlazuje výstupní průběh.",
        "correct": true,
        "explanation": "DAC vytváří schodovitý výstup s podržením; rekonstrukční dolní propust za ním odstraňuje nežádoucí spektrální složky a průběh vyhlazuje.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Dithering zvyšuje počet bitů výstupního kódu A/D převodníku a snižuje šum každého jednotlivého vzorku ještě před průměrováním.",
        "correct": false,
        "explanation": "Nepravda: počet bitů ADC se při ditheringu nemění a jednotlivé vzorky před průměrováním mají naopak vyšší šum; zpřesnění odhadu pod 1 LSB nastává až po průměrování nebo filtraci.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-21",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při výpočtu celkového SNR se nekorelovaná efektivní napětí kvantizačního šumu U_QN a obvodového šumu U_EN sčítají přímo lineárně jako (U_QN + U_EN).",
        "correct": false,
        "explanation": "Nepravda: u nekorelovaných šumových složek se sčítají střední kvadratické hodnoty (výkony), nikoli přímo efektivní napětí: výsledný šum je √(U_QN² + U_EN²).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-22",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "U integračního převodníku s dvojí integrací se stejné hodnoty odporu R a kapacity C použité v obou fázích integrace ve výsledném poměru T₂/T₁ vykrátí.",
        "correct": true,
        "explanation": "Protože oba integrační úseky využívají týž RC integrátor, závisí výsledná doba T₂ = T₁·(U_in/U_ref) pouze na čase T₁ a poměru napětí.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 46,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Maximální výstupní napětí ideálního 3bitového unipolárního D/A převodníku s referenčním napětím U_ref = 8 V je přesně 8 V.",
        "correct": false,
        "explanation": "Nepravda: pro 3 bity jsou kódy D = 0 až 7 a krok q = 8/8 = 1 V; nejvyšší kód 111₂ (D = 7) tedy dává U_out = 7 V = U_ref − q.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 56,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-24",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Kapacitní D/A převodník pracuje na principu zachování náboje, má malý statický odběr a uplatňuje se uvnitř aproximačních (SAR) A/D převodníků.",
        "correct": true,
        "explanation": "Po vynulování spínačem S₀ přepínají bity spodní desky vážených kondenzátorů na U_ref nebo zem a náboj se přerozdělí; díky nízké spotřebě se běžně využívá v SAR ADC.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 60,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Polovina vzorkovací frekvence f_N = f_s / 2, která tvoří horní mez pásma bez aliasingu, se nazývá ___ frekvence.",
        "acceptedAnswers": [
          "Nyquistova",
          "nyquistova"
        ],
        "displayAnswer": "Nyquistova",
        "explanation": "Nyquistova frekvence f_N = f_s / 2 udává horní mez frekvenčního pásma, do které nedochází ke skládání kopií spektra.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Obvod pro vzorkování s podržením, který pomocí spínače a paměťového kondenzátoru C_h uchová napětí po dobu převodu, se označuje mezinárodní zkratkou ___.",
        "acceptedAnswers": [
          "S/H",
          "SH",
          "sample-and-hold",
          "sample and hold"
        ],
        "displayAnswer": "S/H",
        "explanation": "Zkratka S/H (Sample-and-Hold) označuje obvod vzorkování s podržením, který přepíná mezi režimem sledování (Track) a podržení (Hold).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pokud je efektivní napětí obvodového šumu U_EN stokrát větší než efektivní napětí kvantizačního šumu U_QN (U_EN = 100·U_QN), klesne odstup SNR přibližně o ___ dB (uveďte číslo).",
        "acceptedAnswers": [
          "40",
          "40 dB"
        ],
        "displayAnswer": "40",
        "explanation": "Jelikož 20·log₁₀(100) = 40 dB, zvýšení celkového šumu přibližně na 100·U_QN sníží SNR přibližně o 40 dB.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Architektura převodníku využívající převzorkování, 1bitovou zpětnovazební smyčku s integrátorem (tvarování šumu) a následnou digitální filtraci s decimací se nazývá ___ převodník.",
        "acceptedAnswers": [
          "sigma-delta",
          "Sigma-delta",
          "Σ-Δ",
          "Σ–Δ",
          "sigma delta"
        ],
        "displayAnswer": "sigma-delta",
        "explanation": "Sigma-delta (Σ–Δ) modulátor tvaruje kvantizační šum mimo pásmo signálu, kde jej pak odstraní digitální dolní propust před decimací.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 48,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Příčková struktura D/A převodníku vystačí pro libovolný počet bitů pouze se dvěma hodnotami odporů, a proto se označuje jako síť ___.",
        "acceptedAnswers": [
          "R-2R",
          "R–2R",
          "R a 2R",
          "R, 2R"
        ],
        "displayAnswer": "R–2R",
        "explanation": "Příčková síť R–2R vytváří binárně vážené proudy (1/2, 1/4, 1/8…) pouze pomocí rezistorů hodnot R a 2R, což odstraňuje velký rozptyl hodnot u binárně váženého DAC.",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 58,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-07-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "U PWM D/A převodníku s RC dolní propustí o časové konstantě τ = R·C dosáhne průměrovaný model po změně střídy více než 99 % změny přibližně za dobu ___ τ (uveďte číslici).",
        "acceptedAnswers": [
          "5",
          "5τ",
          "5 τ"
        ],
        "displayAnswer": "5",
        "explanation": "Na stránce 63 je uvedeno, že po přibližně 5τ dosáhne průměrovaný model RC filtru více než 99 % změny při přechodu střídy (např. z 25 % na 75 %).",
        "ref": {
          "file": "07. AD-DA převodníky.pdf",
          "page": 63,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-08",
    "num": 8,
    "code": "MT 8",
    "title": "Analogové kmitočtové filtry",
    "shortTitle": "Analogové filtry",
    "sourceFiles": [
      "08. Analogové kmitočtové filtry.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "analog_filters",
    "estimatedMinutes": 30,
    "tags": [
      "kmitočtové filtry",
      "přenosová funkce",
      "RC dolní propust",
      "aproximace filtrů",
      "decibely",
      "anti-aliasing",
      "symbolicko-komplexní metoda"
    ],
    "summary": {
      "overview": "Modul pokrývá základy kmitočtových filtrů v měřicím řetězci (anti-aliasingové a rekonstrukční filtry), rozdělení filtrů podle přenášeného spektra a způsobu realizace, popis pomocí komplexní přenosové funkce, decibelů a logaritmické kmitočtové osy. Dále rozebírá reálné aproximace (Butterworthova, Čebyševova, Besselova, eliptická), toleranční schémata a kompletní odvození RC dolní propusti 1. řádu symbolicko-komplexní metodou.",
      "sections": [
        {
          "heading": "Účel filtrů a jejich role v měřicím řetězci",
          "bullets": [
            "**Kmitočtový filtr**: obvod (analogový) nebo algoritmus (číslicový), který složky signálu různých kmitočtů různě zeslabí nebo zesílí s cílem propustit užitečné kmitočty a potlačit rušení či šum.",
            "**Lineární časově invariantní (LTI) filtr**: každé sinusové složce mění pouze amplitudu a fázi, její kmitočet však zůstává stejný.",
            "**Spektrum a Fourierova řada**: periodický signál lze rozložit na součet harmonických složek `u(t) = c_0/2 + Σ c_n·cos(nω_0t + φ_n)`; filtr pracuje se spektrem tak, že amplitudu každé složky násobí `A(ω)` a k fázi přičítá `φ(ω)`.",
            "**Anti-aliasingový filtr (před ADC)**: omezuje pásmo analogového signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.",
            "**Rekonstrukční filtr (za DAC)**: potlačuje spektrální složky vzniklé při D/A převodu (výstup s podržením) a vyhlazuje výsledný analogový průběh.",
            "**Analogový vs. číslicový filtr**: analogový zpracovává spojitý signál (napětí/proud pomocí R, C, L a OZ), číslicový pracuje s posloupností vzorků (zpoždění, váhování a součet, např. 4bodový klouzavý průměr `b_0 = b_1 = b_2 = b_3 = 1/4`).",
            "**Typická nasazení**: potlačení síťového rušení 50 Hz u EKG/EEG, audio výhybky a korekce, selektivní voltmetry, vyhlazení v usměrňovačích, telekomunikace i odrušovací tlumivky v silnoproudu."
          ],
          "callout": {
            "type": "exam",
            "title": "Dva klíčové filtry v digitálním měřicím řetězci",
            "text": "Před A/D převodník patří vždy analogový anti-aliasingový filtr (brání přeložení vysokých kmitočtů při vzorkování), za D/A převodník naopak rekonstrukční filtr (odstraní vysokofrekvenční složky stupňovitého výstupu)."
          }
        },
        {
          "heading": "Rozdělení filtrů podle spektra a způsobu realizace",
          "bullets": [
            "**Dolní propust (DP, Low-pass)**: propouští nízké kmitočty a potlačuje vysoké kmitočty nad mezním kmitočtem.",
            "**Horní propust (HP, High-pass)**: potlačuje nízké kmitočty (včetně DC) a propouští vysoké kmitočty.",
            "**Pásmová propust (PP, Band-pass)**: propouští pouze zvolené kmitočtové pásmo mezi dvěma mezními kmitočty `ω_c1` a `ω_c2`.",
            "**Pásmová zádrž (PZ, Band-stop)**: potlačuje zvolené úzké nebo širší kmitočtové pásmo mezi `ω_c1` a `ω_c2` (ostatní kmitočty propouští).",
            "**Kmitočtový rozsah struktur**: filtry se soustředěnými parametry sahají od velmi nízkých kmitočtů po stovky MHz; filtry s rozloženými parametry (mikropásky, koaxiální vedení, dutiny) od MHz do GHz a výše, přičemž oblasti se překrývají."
          ],
          "table": {
            "caption": "Porovnání základních způsobů realizace analogových filtrů",
            "headers": [
              "Realizace",
              "Součástky / princip",
              "Hlavní výhody",
              "Omezení a rizika"
            ],
            "rows": [
              [
                "Pasivní RC",
                "Rezistory a kondenzátory",
                "Jednoduché, levné, bez napájení",
                "Při skládání vyšších řádů se články vzájemně zatěžují"
              ],
              [
                "Pasivní RLC",
                "Rezonanční obvody s cívkami",
                "Vhodné pro selektivní obvody bez napájení",
                "Úzká pásma vyžadují nízké ztráty a stabilní součástky"
              ],
              [
                "Aktivní RC (ARC)",
                "Rezistory, kondenzátory a OZ",
                "Bez cívek, oddělené stupně bez vzájemného zatížení",
                "Vyžadují napájení, horní kmitočet omezuje šířka pásma OZ"
              ],
              [
                "Spínané kapacitory (ASC / SC)",
                "Taktované přepínání kapacitorů",
                "Snadná integrace na čip, přeladitelnost hodinami",
                "Riziko aliasingu a průniku hodinového signálu"
              ],
              [
                "Rozložené parametry",
                "Mikropásky, koaxiální vedení, dutiny",
                "Funkční v pásmu MHz až GHz+",
                "Rozhodují geometrické rozměry a parazitní jevy"
              ]
            ]
          }
        },
        {
          "heading": "Přenosová funkce, decibely a logaritmická osa",
          "bullets": [
            "**Komplexní přenosová funkce**: `H(jω) = U_out(jω) / U_in(jω) = a(ω) + jb(ω) = A(ω)·e^(jφ(ω))`, tedy poměr komplexních amplitud výstupního a vstupního napětí v harmonickém ustáleném stavu.",
            "**Amplitudová (modulová) charakteristika**: `A(ω) = |H(jω)| = √(a² + b²)` udává poměr amplitud výstupu a vstupu (zesílení či zeslabení).",
            "**Fázová frekvenční charakteristika**: `φ(ω) = arg H(jω) = atan2(b, a)` udává fázový posun výstupu vůči vstupu (v radiánech nebo stupních); záporná fáze znamená zaostávání výstupní sinusovky za vstupní.",
            "**Logaritmická kmitočtová osa**: stejná geometrická vzdálenost odpovídá stejnému poměru kmitočtů — **dekáda** je desetinásobek (`ω_2/ω_1 = 10`), **oktáva** je dvojnásobek (`ω_2/ω_1 = 2`).",
            "**Číselný příklad přenosu**: pro `H(jω_0) = 0,3 − j0,4` vychází modul `A = 0,5` (`A_dB ≈ −6,02 dB`) a úhel `φ ≈ −53,1°` (`−0,927 rad`)."
          ],
          "table": {
            "caption": "Základní převodní hodnoty mezi poměrem amplitud A a decibely",
            "headers": [
              "Poměr amplitud A [−]",
              "Hodnota v dB",
              "Význam"
            ],
            "rows": [
              [
                "1",
                "0 dB",
                "Beze změny amplitudy (U_out = U_in)"
              ],
              [
                "1/√2 ≈ 0,707",
                "≈ −3 dB",
                "70,7 % amplitudy (hranice mezního kmitočtu ω_c)"
              ],
              [
                "0,5",
                "≈ −6 dB",
                "Polovina vstupní amplitudy"
              ],
              [
                "0,1",
                "−20 dB",
                "Desetina vstupní amplitudy"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Znaménko v decibelech",
            "text": "Vzorec `A_dB = 20·log₁₀(A)` dává pro `A = 1` nulu (`0 dB`). Záporné hodnoty v dB znamenají zeslabení signálu (`A < 1`), kladné hodnoty zesílení (`A > 1`)."
          }
        },
        {
          "heading": "Pásma filtru, ideální vs. reálný filtr a toleranční schéma",
          "bullets": [
            "**Ideální filtr**: v propustném pásmu má `|H| = 1`, v zádržném `|H| = 0` se skokem na mezním kmitočtu; takový obvod nelze fyzikálně realizovat (neexistuje nekonečně strmý přechod).",
            "**Reálný filtr**: má mezi pásmy plynulý přechod a v jednotlivých pásmech určitou odchylku od ideálu; např. RC dolní propust s `f_c = 1 kHz` složku `0,5 kHz` zeslabí na `0,89 V` a složku `2 kHz` zeslabí na `0,45 V`, ale neodstraní ji úplně.",
            "**Propustné pásmo (Pass band)**: modul přenosu se drží v dovolené toleranci (např. zvlnění/pokles do `1 dB` kolem `0 dB`).",
            "**Zádržné pásmo (Stop band)**: filtr splňuje požadovaný minimální útlum nežádoucích složek (např. `A_dB ≤ −20 dB` nebo `−40 dB`).",
            "**Přechodové pásmo (Transition band)**: leží mezi hranicemi `ω_p` a `ω_s` (u DP platí `ω_p < ω_s`, u HP platí `ω_s < ω_p`); užší přechodové pásmo znamená vyšší selektivitu.",
            "**Příklad filtrace složeného signálu**: Butterworthova DP 4. řádu (`f_c = 2,5 Hz`) propustí užitečný signál `1 Hz` (`10 V → ≈ 10 V`, fázový posun `−61,4°`) a rušení `10 Hz` potlačí z `2 V` na `7,8 mV` (útlum `48,2 dB`).",
            "**Návrhové nástroje**: nejprve se zadá toleranční schéma (`ω_p`, `ω_s`, dovolené útlumy), poté se volí realizace — pro aktivní analogové filtry např. Analog Filter Wizard, pro číslicové FIR/IIR filtry MATLAB Filter Designer (`filterDesigner`)."
          ],
          "callout": {
            "type": "warning",
            "title": "Častý omyl: ω_c (−3 dB) vs. ω_p a ω_s",
            "text": "Mezní kmitočet `ω_c`, při kterém modul klesne o `3 dB`, obecně není totožný s hranicí propustného pásma `ω_p` ani s hranicí zádržného pásma `ω_s` ze zadání tolerančního schématu!"
          }
        },
        {
          "heading": "Aproximace kmitočtových filtrů a řád filtru",
          "bullets": [
            "**Aproximace**: matematický popis přenosové funkce, kterým se přibližujeme ideálnímu filtru; volí se kompromis mezi strmostí přechodu, zvlněním amplitudy a zachováním tvaru signálu (fází).",
            "**Přenosová funkce v s-rovině**: racionální lomená funkce `H(s) = (a_m·s^m + … + a_0) / (b_n·s^n + … + b_0)`, kde `s = σ + jω` (v ustáleném harmonickém stavu `σ = 0 → s = jω`).",
            "**Řád filtru n**: nejvyšší mocnina komplexního kmitočtu `s` ve jmenovateli po zkrácení přenosu; vyšší řád umožňuje strmější přechod, ale zvyšuje složitost realizace.",
            "**Asymptotický sklon**: při vysokých kmitočtech klesá modulová charakteristika přibližně se sklonem `−20·(n − m) dB/dekádu`."
          ],
          "table": {
            "caption": "Srovnání hlavních aproximací analogových filtrů",
            "headers": [
              "Aproximace",
              "Zvlnění v pásmech",
              "Strmost přechodu",
              "Fázové / časové vlastnosti"
            ],
            "rows": [
              [
                "Butterworthova",
                "Bez zvlnění (maximálně plochý modul)",
                "Střední (méně strmý)",
                "Vyvážená volba pro běžné aplikace"
              ],
              [
                "Čebyševova I. typu",
                "Zvlnění v propustném pásmu",
                "Strmější než Butterworthova",
                "Horší fázová linearita než Butterworth"
              ],
              [
                "Besselova",
                "Bez zvlnění",
                "Pozvolný přechod",
                "Téměř konstantní zpoždění v části pásma – šetří tvar impulzů"
              ],
              [
                "Eliptická (Cauerova)",
                "Zvlnění v propustném i zádržném pásmu",
                "Velmi úzký přechod při stejném řádu",
                "Největší nelinearita fáze"
              ]
            ]
          }
        },
        {
          "heading": "Symbolicko-komplexní metoda a analýza RC dolní propusti",
          "bullets": [
            "**Postup symbolicko-komplexní metody**: (1) harmonické veličiny zapíšeme fázory `U = U_m·e^(jφ)`, (2) součástky vyjádříme impedancemi `Z_R = R`, `Z_L = jωL`, `Z_C = 1/(jωC)` (derivaci v čase nahradí násobení `jω`), (3) použijeme Ohmův zákon `U = Z·I` a Kirchhoffovy zákony.",
            "**Napěťový přenos RC dolní propusti (výstup na C)**: `H(jω) = Z_C / (R + Z_C) = 1 / (1 + jωRC)`, resp. `H(s) = 1 / (1 + sRC)` (filtr 1. řádu: `a_0 = 1`, `b_0 = 1`, `b_1 = RC`).",
            "**Modulová charakteristika**: z `|H(jω)| = √(H · H*)` nebo po převedení na algebraický tvar `(1 − jωRC) / (1 + (ωRC)²)` získáme `A(ω) = 1 / √(1 + (ωRC)²)`. ",
            "**Fázová charakteristika**: `φ(ω) = arctg(Im H / Re H) = arctg(−ωRC)`.",
            "**Mezní úhlový kmitočet ω_c**: z podmínky `A_dB(ω_c) = −3 dB` plyne `−3 = −10·log₁₀(1 + (ω_c·RC)²)`, tedy `ω_c = √(10^0,3 − 1) / (RC) ≈ √(1,99526 − 1) / (RC) ≈ 1 / (RC)`.",
            "**Fáze při mezním kmitočtu**: dosazením `ω_c ≈ 1/(RC)` je `H(jω_c) = 1 / (1 + j) = 1/2 − j/2`, tedy `φ(ω_c) = arctg(−1) = −π/4 rad (−45°)`."
          ],
          "table": {
            "caption": "Charakteristické body RC dolní propusti 1. řádu",
            "headers": [
              "Úhlový kmitočet",
              "Modul A(ω)",
              "Zeslabení A_dB(ω)",
              "Fázový posun φ(ω)"
            ],
            "rows": [
              [
                "ω = 0 (stejnosměrný)",
                "1",
                "0 dB",
                "0°"
              ],
              [
                "ω = ω_c ≈ 1/(RC)",
                "1/√2 ≈ 0,707",
                "≈ −3 dB",
                "−45° (−π/4 rad)"
              ],
              [
                "ω → ∞ (vysoké kmitočty)",
                "→ 0",
                "klesá −20 dB/dekádu",
                "→ −90°"
              ]
            ]
          }
        },
        {
          "heading": "Strmost charakteristiky RC článku a shrnutí",
          "bullets": [
            "**Rozdíl útlumů pro dva kmitočty**: `ΔA_dB = A_dB(ω_2) − A_dB(ω_1) = 10·log₁₀((1 + (ω_1/ω_c)²) / (1 + (ω_2/ω_c)²))`.",
            "**Asymptotické zjednodušení**: pro kmitočty hluboko v zádržném pásmu (`ω_1, ω_2 ≫ ω_c`) lze jedničky v čitateli i jmenovateli zanedbat a dostaneme `ΔA_dB ≈ 20·log₁₀(ω_1 / ω_2)`.",
            "**Strmost v dB/dekádu**: pro dekádu (`ω_2 / ω_1 = 10`, tedy `ω_1 / ω_2 = 0,1`) vyjde `ΔA_dB = 20·log₁₀(0,1) = −20 dB/dekádu`.",
            "**Strmost v dB/oktávu**: pro oktávu (`ω_2 / ω_1 = 2`, tedy `ω_1 / ω_2 = 0,5`) vyjde `ΔA_dB = 20·log₁₀(0,5) ≈ −6 dB/oktávu`.",
            "**Fyzikální interpretace RC článku**: nízké kmitočty propouští téměř beze změny amplitudy, vysoké kmitočty stále více zeslabuje, přičemž výstupní napětí vždy fázově zaostává za vstupním."
          ],
          "callout": {
            "type": "exam",
            "title": "Zkouškový výpočet strmosti 1. řádu",
            "text": "Při odvození strmosti `−20 dB/dec` a `−6 dB/oct` vždy uveďte nutný předpoklad `ω_1, ω_2 ≫ ω_c`. Pro filtr obecného řádu `n` (bez nul v přenosu, tj. `m = 0`) je asymptotický sklon `−20·n dB/dekádu`, resp. `−6·n dB/oktávu`."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "LTI filtr mění amplitudu a fázi každé harmonické složky (`A(ω) = |H(jω)|`, `φ(ω) = arg H(jω)`), kmitočet složky nemění.",
        "Před ADC je anti-aliasingový filtr (brání přeložení spektra), za DAC rekonstrukční filtr (vyhlazuje stupňovitý signál).",
        "Decibely pro napětí/amplitudu: `A_dB = 20·log₁₀(A)` → `0 dB` (1×), `−3 dB` (0,707×), `−6 dB` (0,5×), `−20 dB` (0,1×).",
        "Dekáda = poměr kmitočtů 10×; oktáva = poměr kmitočtů 2×.",
        "Aproximace: Butterworth (maximálně plochý), Čebyšev I. (zvlnění v propustném pásmu, strmější), Bessel (konstantní zpoždění), Eliptická (nejstrmější, zvlnění v obou pásmech).",
        "RC dolní propust 1. řádu: `H(jω) = 1/(1 + jωRC)`, `ω_c ≈ 1/(RC)`, při `ω_c` je `A ≈ 0,707 (−3 dB)` a `φ = −45°`.",
        "Asymptotická strmost RC dolní propusti pro `ω ≫ ω_c` je `−20 dB/dekádu` (resp. `−6 dB/oktávu`)."
      ],
      "keyNumbers": [
        {
          "label": "0 dB",
          "value": "A = 1",
          "note": "Výstupní amplituda je rovna vstupní (beze změny)"
        },
        {
          "label": "−3 dB",
          "value": "A = 1/√2 ≈ 0,707",
          "note": "70,7 % amplitudy — standardní definice mezního kmitočtu ω_c"
        },
        {
          "label": "≈ −6 dB",
          "value": "A = 0,5",
          "note": "Polovina amplitudy; také přibližná strmost 1. řádu za oktávu"
        },
        {
          "label": "−20 dB",
          "value": "A = 0,1",
          "note": "Desetina amplitudy; také strmost 1. řádu za dekádu"
        },
        {
          "label": "Dekáda",
          "value": "ω_2 / ω_1 = 10",
          "note": "Desetinásobný nárůst kmitočtu na logaritmické ose"
        },
        {
          "label": "Oktáva",
          "value": "ω_2 / ω_1 = 2",
          "note": "Dvojnásobný nárůst kmitočtu na logaritmické ose"
        },
        {
          "label": "Fáze RC DP při ω_c",
          "value": "−45° (−π/4 rad)",
          "note": "Výstup zaostává za vstupem o osminu periody"
        },
        {
          "label": "Limitní fáze RC DP",
          "value": "−90° (pro ω → ∞)",
          "note": "Maximální fázové zpoždění článku 1. řádu"
        }
      ],
      "formulas": [
        {
          "name": "Přenosová funkce LTI filtru",
          "formula": "H(jω) = U_out(jω) / U_in(jω) = a(ω) + jb(ω) = A(ω)·e^(jφ(ω))",
          "units": "bezrozměrné [−]",
          "note": "Poměr fázorů výstupního a vstupního napětí v harmonickém ustáleném stavu",
          "symbols": [
            {
              "sym": "H(jω)",
              "meaning": "komplexní přenosová funkce",
              "unit": "−"
            },
            {
              "sym": "A(ω)",
              "meaning": "modulová charakteristika |H(jω)|",
              "unit": "−"
            },
            {
              "sym": "φ(ω)",
              "meaning": "fázová charakteristika arg H(jω)",
              "unit": "rad, °"
            },
            {
              "sym": "ω",
              "meaning": "úhlový kmitočet (2πf)",
              "unit": "rad/s"
            }
          ]
        },
        {
          "name": "Převod modulu přenosu na decibely",
          "formula": "A_dB(ω) = 20 · log₁₀(A(ω))",
          "units": "dB",
          "note": "Záporná hodnota znamená zeslabení signálu",
          "symbols": [
            {
              "sym": "A_dB",
              "meaning": "modul přenosu v decibelech",
              "unit": "dB"
            },
            {
              "sym": "A(ω)",
              "meaning": "poměr amplitud |H(jω)|",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Asymptotický sklon při vysokých kmitočtech",
          "formula": "S = −20 · (n − m)",
          "units": "dB/dekádu",
          "note": "Platí pro racionální přenosovou funkci s řádem jmenovatele n a stupněm čitatele m",
          "symbols": [
            {
              "sym": "n",
              "meaning": "řád filtru (nejvyšší mocnina s ve jmenovateli)",
              "unit": "−"
            },
            {
              "sym": "m",
              "meaning": "nejvyšší mocnina s v čitateli",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Přenosová funkce RC dolní propusti 1. řádu",
          "formula": "H(jω) = 1 / (1 + jωRC)",
          "units": "bezrozměrné [−]",
          "note": "Odvozeno jako dělič napětí Z_C / (R + Z_C) s výstupem na kondenzátoru",
          "symbols": [
            {
              "sym": "R",
              "meaning": "odpor rezistoru",
              "unit": "Ω"
            },
            {
              "sym": "C",
              "meaning": "kapacita kondenzátoru",
              "unit": "F"
            },
            {
              "sym": "ω",
              "meaning": "úhlový kmitočet",
              "unit": "rad/s"
            }
          ]
        },
        {
          "name": "Modulová charakteristika RC dolní propusti",
          "formula": "A(ω) = 1 / √(1 + (ωRC)²)",
          "units": "bezrozměrné [−]",
          "note": "Pro ω = 0 je A = 1; pro ω → ∞ klesá k nule",
          "symbols": [
            {
              "sym": "A(ω)",
              "meaning": "modul přenosové funkce",
              "unit": "−"
            },
            {
              "sym": "RC",
              "meaning": "časová konstanta obvodu",
              "unit": "s"
            }
          ]
        },
        {
          "name": "Fázová charakteristika RC dolní propusti",
          "formula": "φ(ω) = arctg(−ωRC)",
          "units": "rad (nebo °)",
          "note": "Nabývá hodnot od 0° (ω = 0) přes −45° (ω = ω_c) po −90° (ω → ∞)",
          "symbols": [
            {
              "sym": "φ(ω)",
              "meaning": "fázový posun výstupu vůči vstupu",
              "unit": "rad, °"
            }
          ]
        },
        {
          "name": "Mezní úhlový kmitočet RC dolní propusti",
          "formula": "ω_c = √(10^0,3 − 1) / (RC) ≈ 1 / (RC)",
          "units": "rad/s",
          "note": "Určen z podmínky A_dB(ω_c) = −3 dB; pro mezní kmitočet f_c platí f_c ≈ 1 / (2πRC)",
          "symbols": [
            {
              "sym": "ω_c",
              "meaning": "mezní úhlový kmitočet při −3 dB",
              "unit": "rad/s"
            },
            {
              "sym": "R",
              "meaning": "odpor rezistoru",
              "unit": "Ω"
            },
            {
              "sym": "C",
              "meaning": "kapacita kondenzátoru",
              "unit": "F"
            }
          ]
        }
      ],
      "mnemonics": [
        "**B-Č-B-E podle zvlnění**: Butterworth = Bez zvlnění; Čebyšev I. = Část (zvlnění jen v propustném pásmu); Eliptický = Extrémně strmý (zvlnění v obou pásmech); Bessel = Beze změny tvaru impulzů.",
        "**„Anti-“ před převodníkem, „Re-“ za ním**: Anti-aliasingový filtr čistí vstup PŘED ADC, Rekonstrukční filtr vyhlazuje výstup ZA DAC.",
        "**Tři kouzelné hodnoty RC článku při ω_c**: Pokles −3 dB (0,707×), fáze −45° (−π/4 rad) a vztah ω_c ≈ 1/(RC) — vše vychází z poměru `1/(1 + j)`.",
        "**Dekáda vs. Oktáva**: Dekáda = 10 (jako desetiboj) → −20 dB; Oktáva = 2 (zdvojnásobení tónu v hudbě) → −6 dB."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání čtyř aproximací kmitočtových filtrů",
        "headers": [
          "Vlastnost",
          "Butterworthova",
          "Čebyševova I.",
          "Besselova",
          "Eliptická (Cauerova)"
        ],
        "rows": [
          [
            "Zvlnění v propustném pásmu",
            "Ne (maximálně plochá)",
            "Ano",
            "Ne",
            "Ano"
          ],
          [
            "Zvlnění v zádržném pásmu",
            "Ne",
            "Ne",
            "Ne",
            "Ano"
          ],
          [
            "Strmost přechodu",
            "Střední (vyvážená)",
            "Strmější než Butterworth",
            "Pozvolná",
            "Nejvyšší při stejném řádu"
          ],
          [
            "Hlavní přednost",
            "Hladká amplituda bez zvlnění",
            "Užší přechod než Butterworth",
            "Téměř konstantní zpoždění (šetří tvar impulzů)",
            "Minimální řád pro úzké přechodové pásmo"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-08-oq-1",
        "difficulty": "zaklad",
        "question": "Jakou úlohu plní anti-aliasingový filtr před A/D převodníkem a rekonstrukční filtr za D/A převodníkem v měřicím řetězci?",
        "hint": "Zaměřte se na to, co se děje při vzorkování na vstupu a při D/A převodu s podržením na výstupu.",
        "answer": "Anti-aliasingový filtr před A/D převodníkem omezuje šířku pásma analogového vstupního signálu a potlačuje vysokofrekvenční složky, které by se při vzorkování promítly (aliasovaly) do měřeného pásma. Rekonstrukční filtr za D/A převodníkem naopak potlačuje nežádoucí spektrální složky vzniklé při D/A převodu (stupňovitý výstup s podržením) a vyhlazuje výsledný analogový průběh.",
        "keyTerms": [
          "anti-aliasingový filtr",
          "rekonstrukční filtr",
          "A/D převodník",
          "D/A převodník"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-2",
        "difficulty": "zaklad",
        "question": "Co znamená, že uvažujeme lineární časově invariantní (LTI) filtr, a jak takový filtr změní jednotlivé sinusové složky vstupního signálu?",
        "hint": "Vzpomeňte si, které parametry sinusovky se mohou změnit a který zůstává vždy zachován.",
        "answer": "Lineární časově invariantní (LTI) filtr má vlastnosti, které se nemění v čase a splňují princip superpozice. Každé vstupní sinusové složce mění pouze její amplitudu (násobením modulem přenosu `A(ω)`) a počáteční fázi (přičtením fázového posunu `φ(ω)`). Kmitočet žádné sinusové složky se průchodem LTI filtrem nemění.",
        "keyTerms": [
          "LTI filtr",
          "amplituda",
          "fáze",
          "kmitočet"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-3",
        "difficulty": "zaklad",
        "question": "Co vyjadřují hodnoty 0 dB, −3 dB, −6 dB a −20 dB u napěťového přenosu a jaký je rozdíl mezi dekádou a oktávou na logaritmické ose?",
        "hint": "Použijte vztah `A_dB = 20·log₁₀(A)` a definici poměru kmitočtů.",
        "answer": "Hodnota `0 dB` znamená stejnou amplitudu na vstupu a výstupu (`A = 1`), `−3 dB` odpovídá poklesu na `1/√2 ≈ 0,707` (70,7 % amplitudy), `≈ −6 dB` znamená polovinu amplitudy (`A = 0,5`) a `−20 dB` desetinu amplitudy (`A = 0,1`). Na logaritmické kmitočtové ose odpovídá stejná vzdálenost stejnému poměru kmitočtů: dekáda je desetinásobek kmitočtu a oktáva je dvojnásobek kmitočtu.",
        "keyTerms": [
          "decibely",
          "logaritmická osa",
          "dekáda",
          "oktáva"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-4",
        "difficulty": "zkouska",
        "question": "Porovnejte pět způsobů realizace analogových filtrů podle součástkové základny, výhod a hlavních omezení.",
        "hint": "Zahrňte pasivní RC, pasivní RLC, aktivní RC (ARC), spínané kapacitory (ASC/SC) a filtry s rozloženými parametry.",
        "answer": "Pasivní RC filtry jsou levné a nepotřebují napájení, ale při skládání do vyšších řádů se články vzájemně zatěžují. Pasivní RLC využívají rezonanci s cívkami a pro úzká pásma vyžadují nízké ztráty a stabilní součástky. Aktivní RC (ARC) nahrazují cívky operačními zesilovači, ale vyžadují napájení a jsou omezeny šířkou pásma zesilovače; spínané kapacitory (ASC/SC) se snadno integrují a ladí hodinami, avšak hrozí aliasing a průnik hodin. Od MHz do GHz a výše se pak používají filtry s rozloženými parametry (mikropásky, koaxiální vedení, dutiny), kde rozhoduje geometrie a šíření signálu.",
        "keyTerms": [
          "pasivní RC a RLC",
          "aktivní RC (ARC)",
          "spínané kapacitory",
          "rozložené parametry"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-5",
        "difficulty": "zkouska",
        "question": "Porovnejte Butterworthovu, Čebyševovu I. typu, Besselovu a eliptickou (Cauerovu) aproximaci filtru z hlediska kompromisu vlastností.",
        "hint": "Sledujte zvlnění v propustném a zádržném pásmu, strmost přechodu a chování zpoždění (fáze).",
        "answer": "Butterworthova aproximace má maximálně plochý modul bez zvlnění, takže představuje vyváženou volbu, ale s méně strmým přechodem. Čebyševova aproximace I. typu dosahuje strmějšího přechodu za cenu zvlnění v propustném pásmu, zatímco eliptická (Cauerova) aproximace dává při stejném řádu nejúžší přechod za cenu zvlnění v obou pásmech. Besselova aproximace má nejpozvolnější přechod, ale zajišťuje téměř konstantní skupinové zpoždění v části pásma, čímž šetří tvar impulzů.",
        "keyTerms": [
          "Butterworthova aproximace",
          "Čebyševova aproximace",
          "Besselova aproximace",
          "eliptická aproximace"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-6",
        "difficulty": "chytak",
        "question": "Co určuje toleranční schéma dolní propusti a proč mezní kmitočet ω_c (−3 dB) obecně není roven hranici ω_p ani ω_s?",
        "hint": "Porovnejte zadání dovoleného útlumu v propustném pásmu (např. 1 dB) s definicí poklesu o 3 dB.",
        "answer": "Toleranční schéma vymezuje hranici propustného pásma `ω_p` s maximálním dovoleným útlumem či zvlněním (např. 1 dB) a hranici zádržného pásma `ω_s` s minimálním požadovaným útlumem (např. 40 dB), mezi nimiž leží přechodové pásmo. Protože dovolený pokles na `ω_p` bývá jiný než `−3 dB` (např. právě 1 dB) a požadovaný útlum na `ω_s` je výrazně hlubší (např. 40 dB), leží mezní kmitočet `ω_c` při `−3 dB` zpravidla uvnitř přechodového pásma a obecně není totožný s `ω_p` ani `ω_s`.",
        "keyTerms": [
          "toleranční schéma",
          "ω_p a ω_s",
          "mezní kmitočet ω_c",
          "přechodové pásmo"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-7",
        "difficulty": "zkouska",
        "question": "Popište tři hlavní kroky symbolicko-komplexní metody při výpočtu přenosu analogového filtru.",
        "hint": "Jde o převod diferenciálních rovnic obvodu na algebraické rovnice v harmonickém ustáleném stavu.",
        "answer": "Metoda řeší lineární obvody v harmonickém ustáleném stavu nahrazením diferenciálních rovnic rovnicemi algebraickými. V prvním kroku zapíšeme harmonická napětí a proudy fázory `U = U_m·e^(jφ)`, které nesou amplitudu a počáteční fázi. Ve druhém kroku popíšeme součástky komplexními impedancemi (`Z_R = R`, `Z_L = jωL`, `Z_C = 1/(jωC)`), kde derivaci v čase nahrazuje násobení `jω`, a ve třetím kroku aplikujeme Ohmův a Kirchhoffovy zákony k určení poměru výstupního a vstupního fázoru.",
        "keyTerms": [
          "symbolicko-komplexní metoda",
          "fázor",
          "komplexní impedance",
          "Kirchhoffovy zákony"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-8",
        "difficulty": "zkouska",
        "question": "Odvoďte modulovou A(ω) a fázovou φ(ω) charakteristiku RC dolní propusti 1. řádu z její přenosové funkce H(jω) = 1 / (1 + jωRC).",
        "hint": "Rozšiřte zlomek komplexně sdruženým výrazem `1 − jωRC` a oddělte reálnou a imaginární složku.",
        "answer": "Přenosovou funkci `H(jω) = 1 / (1 + jωRC)` převedeme do algebraického tvaru rozšířením čitatele i jmenovatele komplexně sdruženým výrazem `(1 − jωRC)`: dostaneme `H(jω) = 1 / (1 + (ωRC)²) + j · (−ωRC) / (1 + (ωRC)²)`. Modul určíme buď jako `√(Re² + Im²)` nebo přes `√(H·H*)`, což po zjednodušení dává `A(ω) = 1 / √(1 + (ωRC)²)`. Fázovou charakteristiku dostaneme jako `φ(ω) = arctg(Im H / Re H) = arctg(−ωRC)`.",
        "keyTerms": [
          "algebraický tvar",
          "modulová charakteristika",
          "fázová charakteristika",
          "komplexně sdružený výraz"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-9",
        "difficulty": "chytak",
        "question": "Jak se z podmínky poklesu o 3 dB odvodí vztah pro mezní úhlový kmitočet ω_c RC dolní propusti a proč se v praxi píše ω_c ≈ 1/(RC)?",
        "hint": "Dosaďte `A_dB(ω_c) = −3 dB` do `20·log₁₀(1 / √(1 + (ω_c·RC)²))` a vyčíslete `10^0,3`.",
        "answer": "Z podmínky `A_dB(ω_c) = −3 dB` dostaneme rovnici `−3 = −10·log₁₀(1 + (ω_c·RC)²)`, po vydělení `−10` platí `0,3 = log₁₀(1 + (ω_c·RC)²)`, tedy `10^0,3 = 1 + (ω_c·RC)²`. Přesným vyřešením vychází `ω_c = √(10^0,3 − 1) / (RC)`. Protože `10^0,3 ≈ 1,99526`, je výraz pod odmocninou `1,99526 − 1 ≈ 0,99526 ≈ 1`, a proto se v praxi s minimální odchylkou používá přibližný vztah `ω_c ≈ 1/(RC)`.",
        "keyTerms": [
          "pokles −3 dB",
          "mezní úhlový kmitočet",
          "10^0,3",
          "časová konstanta RC"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-oq-10",
        "difficulty": "zkouska",
        "question": "Za jakého předpokladu a jakým postupem určíte strmost modulové charakteristiky RC dolní propusti 1. řádu v dB/dekádu a dB/oktávu?",
        "hint": "Porovnejte rozdíl `ΔA_dB = A_dB(ω_2) − A_dB(ω_1)` pro `ω_1, ω_2 ≫ ω_c`.",
        "answer": "Rozdíl útlumů mezi dvěma kmitočty je `ΔA_dB = 10·log₁₀((ω_c² + ω_1²) / (ω_c² + ω_2²))`. Za předpokladu, že oba kmitočty leží hluboko nad mezním kmitočtem (`ω_1, ω_2 ≫ ω_c`), lze `ω_c²` oproti `ω_1²` a `ω_2²` zanedbat, čímž dostaneme `ΔA_dB ≈ 20·log₁₀(ω_1 / ω_2)`. Pro dekádu (`ω_2/ω_1 = 10`, tedy `ω_1/ω_2 = 0,1`) vyjde `20·log₁₀(0,1) = −20 dB/dekádu` a pro oktávu (`ω_2/ω_1 = 2`, tedy `ω_1/ω_2 = 0,5`) vyjde `20·log₁₀(0,5) ≈ −6 dB/oktávu`.",
        "keyTerms": [
          "strmost charakteristiky",
          "−20 dB/dekádu",
          "−6 dB/oktávu",
          "asymptotický předpoklad"
        ],
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 28,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-08-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak mění lineární časově invariantní (LTI) kmitočtový filtr jednotlivou sinusovou složku vstupního signálu?",
        "options": [
          "Mění její kmitočet a amplitudu, fázi ponechává beze změny",
          "Mění pouze její kmitočet, amplitudu a fázi zachovává",
          "Mění její amplitudu a fázi, ale její kmitočet zůstává stejný",
          "Přidává k ní nové harmonické složky sudých řádů"
        ],
        "correct": 2,
        "explanation": "LTI filtr každé sinusové složce změní amplitudu a fázi, její kmitočet však zůstává stejný.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 2,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je hlavní úloha anti-aliasingového filtru zařazeného před A/D převodníkem?",
        "options": [
          "Potlačit složky, které by se při vzorkování promítly do měřeného pásma",
          "Vyhladit stupňovitý průběh vzniklý při D/A převodu s podržením",
          "Převést spojitý signál na posloupnost číslicových vzorků",
          "Zvýšit vzorkovací kmitočet A/D převodníku na dvojnásobek"
        ],
        "correct": 0,
        "explanation": "Anti-aliasingový filtr před ADC omezuje pásmo signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak se nazývá filtr zařazený za D/A převodníkem v měřicím řetězci?",
        "options": [
          "Anti-aliasingový filtr",
          "Rekonstrukční filtr",
          "Selektivní voltmetr",
          "Spínaný předfiltr"
        ],
        "correct": 1,
        "explanation": "Za D/A převodníkem je zapojen rekonstrukční filtr, který potlačuje spektrální složky vzniklé při D/A převodu a vyhlazuje výstupní průběh.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V příkladu rozkladu obdélníkového signálu do Fourierovy řady (c_0 = 0, c_n = 4/(nπ), φ_n = −90°) platí pro sudé a liché harmonické složky:",
        "options": [
          "Nenulovou amplitudu mají pouze sudé harmonické složky",
          "Všechny harmonické složky mají stejnou amplitudu c_n = 1",
          "Sudé harmonické složky mají fázi +90° a stejnou amplitudu jako liché",
          "Nenulovou amplitudu mají pouze lichá n; pro sudá n je amplituda nulová"
        ],
        "correct": 3,
        "explanation": "U uvedeného obdélníkového průběhu jsou přítomny pouze liché harmonické složky (1f_0, 3f_0, 5f_0…), zatímco pro sudá n je amplituda nulová.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jak pracuje číslicový filtr popsaný diferenční rovnicí y[n] = b_0·x[n] + b_1·x[n−1] + b_2·x[n−2] + b_3·x[n−3] se stejnými vahami b_0 = b_1 = b_2 = b_3 = 1/4?",
        "options": [
          "Realizuje rezonanční pásmovou zádrž pro odstranění 50 Hz",
          "Vytváří průměr čtyř posledních vzorků, který vyhlazuje rychlé změny signálu",
          "Zesiluje rychlé změny signálu čtyřnásobným diferencováním",
          "Zpracovává přímo spojité napětí bez nutnosti vzorkování"
        ],
        "correct": 1,
        "explanation": "Stejné váhy 1/4 vytvoří klouzavý průměr čtyř posledních vzorků, čímž vyhlazují rychlé změny signálu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je hlavní nevýhoda přímého řazení pasivních RC článků za sebou pro dosažení vyššího řádu filtru?",
        "options": [
          "Jednotlivé články se navzájem zatěžují",
          "Vyžadují symetrické napájecí napětí pro každý článek",
          "Dochází u nich k aliasingu a průniku hodinového signálu",
          "Obsahují cívky s vysokými ztrátami a parazitní rezonancí"
        ],
        "correct": 0,
        "explanation": "U pasivních RC filtrů lze sice skládat vyšší řády, ale jednotlivé články se při přímém propojení vzájemně zatěžují.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co je typickým rizikem u analogových filtrů realizovaných pomocí spínaných kapacitorů (ASC / SC)?",
        "options": [
          "Nutnost použití rozměrných cívek a dutinových rezonátorů",
          "Nemožnost integrace do monolitických integrovaných obvodů",
          "Aliasing a průnik hodinového (taktovacího) signálu",
          "Nemožnost přeladění mezního kmitočtu bez výměny rezistorů"
        ],
        "correct": 2,
        "explanation": "Filtry se spínanými kapacitory se snadno integrují a ladí taktováním, ale jejich rizikem je aliasing a průnik hodin.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-8",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakému poměru amplitud A = U_out / U_in odpovídá hodnota přibližně −3 dB?",
        "options": [
          "A = 0,1 (10 % amplitudy)",
          "A = 0,5 (50 % amplitudy)",
          "A = 1,0 (100 % amplitudy)",
          "A = 1/√2 ≈ 0,707 (70,7 % amplitudy)"
        ],
        "correct": 3,
        "explanation": "Ze vztahu A_dB = 20·log₁₀(1/√2) vychází přibližně −3 dB, což odpovídá 70,7 % vstupní amplitudy.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-9",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký poměr kmitočtů představuje na logaritmické ose jedna oktáva?",
        "options": [
          "Desetinásobek kmitočtu (10×)",
          "Dvojnásobek kmitočtu (2×)",
          "Trojnásobek kmitočtu (3×)",
          "Odmocninu ze dvou (√2×)"
        ],
        "correct": 1,
        "explanation": "Oktáva je dvojnásobek kmitočtu (např. 100 až 200 Hz), zatímco dekáda je desetinásobek kmitočtu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak jsou na kmitočtové ose uspořádány hranice zádržného (ω_s) a propustného (ω_p) pásma u horní propusti (HP)?",
        "options": [
          "ω_s < ω_p, přenos s rostoucí ω v přechodovém pásmu roste",
          "ω_p < ω_s, přenos s rostoucí ω v přechodovém pásmu klesá",
          "ω_s = ω_p, přechodové pásmo u horní propusti neexistuje",
          "ω_c leží vždy pod ω_s v zádržném pásmu"
        ],
        "correct": 0,
        "explanation": "U horní propusti leží zádržné pásmo pod ω_s a propustné pásmo nad ω_p, tedy ω_s < ω_p, a přenos v přechodovém pásmu s rostoucí ω roste.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V příkladu Butterworthovy dolní propusti 4. řádu (f_c = 2,5 Hz) klesla rušivá složka 10 Hz z 2 V na 7,8 mV. Jaký útlum v dB to představuje?",
        "options": [
          "20,0 dB",
          "24,1 dB",
          "48,2 dB",
          "61,4 dB"
        ],
        "correct": 2,
        "explanation": "Poměr amplitud je 7,8 mV / 2 V = 0,0039, což odpovídá útlumu 20·log₁₀(2 / 0,0078) ≈ 48,2 dB.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která z uvedených aproximací zajišťuje téměř konstantní zpoždění v části pásma (šetří tvar impulzů) za cenu pozvolného přechodu?",
        "options": [
          "Čebyševova aproximace I. typu",
          "Besselova aproximace",
          "Eliptická (Cauerova) aproximace",
          "Butterworthova aproximace"
        ],
        "correct": 1,
        "explanation": "Besselova aproximace má pozvolný přechod, ale díky téměř konstantnímu zpoždění v části pásma nejlépe zachovává tvar impulzů.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-13",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Čím je vykoupen velmi úzký přechod (nejvyšší strmost při daném řádu) u eliptické (Cauerovy) aproximace?",
        "options": [
          "Ztrátou stability v zádržném pásmu",
          "Zvlněním pouze v zádržném pásmu při dokonale plochém propustném pásmu",
          "Nutností použít dvojnásobný řád filtru oproti Butterworthovi",
          "Zvlněním amplitudové charakteristiky v obou pásmech (propustném i zádržném)"
        ],
        "correct": 3,
        "explanation": "Eliptická (Cauerova) aproximace dosahuje velmi úzkého přechodu při stejném řádu za cenu zvlnění v propustném i zádržném pásmu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-14",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Co platí v tolerančním schématu reálného filtru pro mezní kmitočet ω_c při poklesu −3 dB?",
        "options": [
          "Obecně není hranicí propustného pásma ω_p ani zádržného pásma ω_s",
          "Musí být vždy přesně roven hranici propustného pásma ω_p",
          "Leží vždy přesně na aritmetickém průměru ω_p a ω_s",
          "Definuje hranici zádržného pásma ω_s při útlumu 40 dB"
        ],
        "correct": 0,
        "explanation": "Mezní kmitočet ω_c při −3 dB obecně není totožný s ω_p ani s ω_s ze zadání tolerančního schématu (např. tolerance v propustném pásmu bývá 1 dB).",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Přenosová funkce filtru má při kmitočtu ω_0 hodnotu H(jω_0) = 0,3 − j0,4. Jaký je modul přenosu a jak se chová fáze výstupní sinusovky?",
        "options": [
          "A = 0,7 (−3,1 dB), výstupní sinusovka předbíhá vstupní o +53,1°",
          "A = 0,1 (−20 dB), výstupní sinusovka je ve fázi se vstupní",
          "A = 0,5 (−6,02 dB), výstupní sinusovka zaostává za vstupní (φ ≈ −53,1°)",
          "A = 0,5 (−6,02 dB), výstupní sinusovka předbíhá vstupní o +53,1°"
        ],
        "correct": 2,
        "explanation": "Modul je √(0,3² + (−0,4)²) = 0,5 (−6,02 dB) a argument atan2(−0,4; 0,3) ≈ −53,1°, takže výstup zaostává za vstupem.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-16",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je asymptotický sklon modulové charakteristiky při vysokých kmitočtech u analogového LTI filtru s nejvyšší mocninou čitatele m a jmenovatele n?",
        "options": [
          "−6 · (n + m) dB/dekádu",
          "−20 · (n − m) dB/dekádu",
          "−20 · (m − n) dB/oktávu",
          "−10 · n dB/dekádu"
        ],
        "correct": 1,
        "explanation": "Pro racionální přenosovou funkci se stupněm čitatele m a řádem jmenovatele n je asymptotický sklon při vysokých kmitočtech −20·(n − m) dB/dekádu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je správná modulová A(ω) a fázová φ(ω) charakteristika RC dolní propusti 1. řádu?",
        "options": [
          "A(ω) = 1 / √(1 + (ωRC)²) a φ(ω) = arctg(−ωRC)",
          "A(ω) = 1 / (1 + (ωRC)²) a φ(ω) = arctg(+ωRC)",
          "A(ω) = ωRC / √(1 + (ωRC)²) a φ(ω) = arctg(1/(ωRC))",
          "A(ω) = 1 / √(1 − (ωRC)²) a φ(ω) = −ωRC"
        ],
        "correct": 0,
        "explanation": "Z přenosu H(jω) = 1/(1 + jωRC) vychází modul A(ω) = 1/√(1 + (ωRC)²) a fáze φ(ω) = arctg(−ωRC).",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-18",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jaký je fázový posun výstupního napětí oproti vstupnímu u RC dolní propusti 1. řádu přesně na mezním kmitočtu ω_c ≈ 1/(RC)?",
        "options": [
          "0° (0 rad)",
          "−90° (−π/2 rad)",
          "+45° (+π/4 rad)",
          "−45° (−π/4 rad)"
        ],
        "correct": 3,
        "explanation": "Dosazením ω_c ≈ 1/(RC) vyjde H(jω_c) = 1/(1 + j) = 1/2 − j/2, odkud φ(ω_c) = arctg(−1) = −π/4 rad (−45°).",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Ideální dolní propust se skokovým přechodem mezi propustným (|H| = 1) a zádržným (|H| = 0) pásmem lze fyzikálně realizovat pasivními součástkami.",
        "correct": false,
        "explanation": "Nepravda. Ideální filtr se skokem na mezním kmitočtu nelze fyzikálně realizovat, protože neexistuje obvod s nekonečně strmým přechodem.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Reálná RC dolní propust 1. řádu s mezním kmitočtem f_c = 1 kHz zcela potlačí (vynuluje) vstupní harmonickou složku o kmitočtu 2 kHz.",
        "correct": false,
        "explanation": "Nepravda. Reálný filtr má plynulý přechod — v uvedeném příkladu složku 2 kHz pouze zeslabí z 1,00 V na 0,45 V, ale neodstraní ji.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-21",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Čebyševova aproximace I. typu nabízí strmější přechod mezi pásmy než Butterworthova aproximace stejného řádu, avšak za cenu zvlnění v propustném pásmu.",
        "correct": true,
        "explanation": "Pravda. Vyšší strmost přechodu oproti Butterworthovi je u Čebyševovy aproximace I. typu vykoupena zvlněním v propustném pásmu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-22",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Vztah ω_c = 1/(RC) pro mezní úhlový kmitočet RC dolní propusti při poklesu −3 dB je matematicky zcela exaktní (bez jakéhokoli zaokrouhlení).",
        "correct": false,
        "explanation": "Nepravda. Přesný výraz z podmínky −3 dB je ω_c = √(10^0,3 − 1)/(RC), kde 10^0,3 ≈ 1,99526; hodnota 1/(RC) je proto velmi těsná aproximace.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-23",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Fázový posun RC dolní propusti 1. řádu se mění od 0° při ω = 0 až k limitní hodnotě −90° pro ω → ∞.",
        "correct": true,
        "explanation": "Pravda. Ze vztahu φ(ω) = arctg(−ωRC) plyne pro ω = 0 hodnota 0° a pro ω → ∞ limita −90°.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-24",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V symbolicko-komplexní metodě nahrazuje derivaci v čase násobení imaginárním kmitočtem jω a pro fázory platí Ohmův i Kirchhoffovy zákony.",
        "correct": true,
        "explanation": "Pravda. Symbolicko-komplexní metoda převádí diferenciální rovnice lineárního obvodu na algebraické rovnice s fázory a komplexními impedancemi.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Zeslabení amplitudy na desetinu původní hodnoty (A = 0,1) odpovídá v decibelech hodnotě ___ dB.",
        "acceptedAnswers": [
          "-20",
          "−20",
          "-20 dB",
          "−20 dB"
        ],
        "displayAnswer": "-20",
        "explanation": "Podle vzorce A_dB = 20·log₁₀(0,1) = 20·(−1) = −20 dB.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "V biomedicínské technice se při měření EKG či EEG běžně používají filtry k potlačení síťového rušení o kmitočtu ___ Hz.",
        "acceptedAnswers": [
          "50",
          "50 Hz"
        ],
        "displayAnswer": "50",
        "explanation": "Síťové napájecí rozvody způsobují v biomedicínských signálech (EKG, EEG) rušení na kmitočtu 50 Hz.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Aproximace, která má maximálně plochý modul v propustném pásmu bez jakéhokoli zvlnění, se nazývá ___ aproximace.",
        "acceptedAnswers": [
          "Butterworthova",
          "butterworthova",
          "Butterworth",
          "butterworth"
        ],
        "displayAnswer": "Butterworthova",
        "explanation": "Butterworthova aproximace se vyznačuje maximálně plochým modulem bez zvlnění a vyváženým kompromisem vlastností.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V symbolicko-komplexní metodě zapisujeme komplexní impedanci kondenzátoru o kapacitě C ve tvaru Z_C = 1 / (___).",
        "acceptedAnswers": [
          "jωC",
          "j*ω*C",
          "jwC",
          "j*w*C"
        ],
        "displayAnswer": "jωC",
        "explanation": "Komplexní impedance kapacity C je Z_C = 1/(jωC), odporu Z_R = R a indukčnosti Z_L = jωL.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu při vysokých kmitočtech (ω ≫ ω_c) činí ___ dB/dekádu.",
        "acceptedAnswers": [
          "-20",
          "−20",
          "-20 dB/dec",
          "−20 dB/dec"
        ],
        "displayAnswer": "-20",
        "explanation": "Pro dekádu (ω_2/ω_1 = 10) vychází ΔA_dB = 20·log₁₀(0,1) = −20 dB/dekádu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-08-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Vyjádřeno na oktávu činí asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu přibližně ___ dB/oktávu.",
        "acceptedAnswers": [
          "-6",
          "−6",
          "-6 dB/oct",
          "−6 dB/oct"
        ],
        "displayAnswer": "-6",
        "explanation": "Pro oktávu (ω_2/ω_1 = 2) vychází ΔA_dB = 20·log₁₀(0,5) ≈ −6 dB/oktávu.",
        "ref": {
          "file": "08. Analogové kmitočtové filtry.pdf",
          "page": 28,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-09",
    "num": 9,
    "code": "MT 9",
    "title": "Multimetry – principy, metody a přesnost měření",
    "shortTitle": "Multimetry",
    "sourceFiles": [
      "09. Multimetry - principy, metody a přesnost měření.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "multimeter_methods",
    "estimatedMinutes": 35,
    "tags": [
      "Multimetry",
      "Efektivní hodnota RMS",
      "Činitel tvaru a výkyvu",
      "Přesnost a nejistota typu B",
      "Zatížení obvodu",
      "Měření odporu 2W/4W",
      "True RMS",
      "Bezpečnost CAT"
    ],
    "summary": {
      "overview": "Přednáška pokrývá parametry střídavých signálů (střední, střední absolutní a efektivní hodnotu U_RMS, činitel tvaru k_t a výkyvu CF), principy analogových a digitálních přístrojů a výpočet mezí chyb a nejistot typu B ze specifikací výrobců. Dále rozebírá zapojení, zatížení obvodu a rozšiřování rozsahů voltmetru, ampérmetru a metody měření odporu (V–A, zdroj proudu, 2W/4W, Wheatstoneův můstek, megaohmmetr). Závěr srovnává metody měření střídavého napětí (průměrovou, špičkovou a True RMS) na třech reálných multimetrech a shrnuje bezpečnostní zásady měření dle ČSN EN 61010.",
      "sections": [
        {
          "heading": "1. Parametry střídavého signálu, výkon a režimy DC / AC / AC+DC",
          "bullets": [
            "**Rovnice harmonického signálu**: Okamžitá hodnota je dána vztahem u(t) = U_0 + U_m·sin(ω·t + φ), kde U_0 = U_AVG je stejnosměrná složka (offset), U_m amplituda od U_0, ω = 2π·f úhlová frekvence a φ počáteční fáze (snímky 3–4).",
            "**Střední a střední absolutní hodnota**: U_AVG = (1/T)·∫u(t)dt udává DC složku (u čistého sinu je 0). Střední absolutní hodnota U_AVG,abs = (1/T)·∫|u(t)|dt odpovídá výstupu dvoucestného usměrňovače; pro sinus platí U_AVG,abs = (2/π)·U_0-P ≈ 0,637·U_0-P (snímky 5–6).",
            "**Efektivní hodnota (U_RMS)**: Odpovídá takovému stejnosměrnému napětí, které na stejném rezistoru vyvine stejný průměrný tepelný výkon. Název Root Mean Square popisuje postup výpočtu: umocni u²(t) → zprůměruj za T → odmocni. Pro sinus platí U_RMS = U_m/√2 ≈ 0,707·U_0-P (snímky 7–8).",
            "**Výkon v AC obvodu**: Střední činný výkon je P = U_RMS·I_RMS·cos φ, kde účiník cos φ zohledňuje fázový posun φ mezi napětím a proudem (pro odpor R je φ = 0° a cos φ = 1; pro ideální L a C je φ = ±90° a P = 0) (snímek 9).",
            "**Režimy DC, AC a AC+DC**: Celková efektivní hodnota se skládá kvadraticky (protože výkon je úměrný U²): U_celk,RMS² = U_0² + U_RMS,AC². V režimu DC měří přístroj U_0, v režimu AC (po odfiltrování DC vazbou) U_RMS,AC a v režimu AC+DC celkovou U_celk,RMS (snímek 10).",
            "**Činitel tvaru (k_t) a činitel výkyvu (CF)**: Činitel tvaru k_t = U_RMS / U_AVG,abs je pro sinus π/(2√2) ≈ 1,111. Činitel výkyvu k_v = CF = U_0-P / U_RMS je pro sinus √2 ≈ 1,414; velký CF vyžaduje dostatečný špičkový rozsah přístroje, aby se vstup nepřebudil (snímky 11–12)."
          ],
          "table": {
            "caption": "Parametry základních průběhů signálu (snímky 8, 11, 12)",
            "headers": [
              "Průběh signálu",
              "U_RMS / U_0-P",
              "U_AVG,abs / U_0-P",
              "Činitel tvaru k_t",
              "Činitel výkyvu CF"
            ],
            "rows": [
              [
                "Sinus (bez DC)",
                "1/√2 ≈ 0,707",
                "2/π ≈ 0,637",
                "1,111",
                "√2 ≈ 1,414"
              ],
              [
                "Symetrický obdélník (±U_0-P, 50 %)",
                "1,000",
                "1,000",
                "1,000",
                "1,000"
              ],
              [
                "Trojúhelník (symetrický)",
                "1/√3 ≈ 0,577",
                "0,500",
                "1,155",
                "√3 ≈ 1,732"
              ],
              [
                "Unipolární pulzy (střída D = 25 %)",
                "√D = 0,500",
                "0,250",
                "2,000",
                "√(T/t_p) = 2,00"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Klasický chyták: Sčítání DC a AC složky",
            "text": "U napětí u(t) = 6 V + 11,3 V·sin(ω·t) ukáže režim DC hodnotu 6,00 V a režim AC hodnotu 8,00 V (11,3/√2). V režimu AC+DC však multimetr neukáže 14 V, ale √(6² + 8²) = 10,00 V! Sčítají se totiž výkony (kvadráty napětí), nikoli samotná napětí (snímek 10)."
          }
        },
        {
          "heading": "2. Analogové a digitální přístroje, displej a rozlišení",
          "bullets": [
            "**Princip analogových přístrojů**: Převádějí elektrickou veličinu na mechanickou výchylku ručičky na základě rovnováhy momentů (M = M_p). Magnetoelektrický systém (M = k·I) má stupnici lineární, zatímco elektromagnetický systém (M ~ I²) má stupnici nelineární (snímek 13).",
            "**Odečet na stupnici a paralaxa**: Výhodou ručičkových přístrojů je snadné sledování pomalých trendů; omezením je setrvačnost, nastavení mechanické nuly a chyba paralaxy při šikmém pohledu (omezuje se zrcátkovou stupnicí). Jemnost odhadu mezi ryskami je ±0,5 dílku u hrubé stupnice až ±0,1 dílku u dobře čitelné stupnice (snímky 13, 15).",
            "**Třída přesnosti (TP)**: Udává mez chyby v procentech z celého měřicího rozsahu (typicky 0,05; 0,1; 0,2; 0,5; 1; 1,5; 2,5; 5). Protože absolutní chyba Δ_max = (TP/100)·rozsah je v celém rozsahu stejná, relativní chyba směrem k začátku stupnice roste — měříme vždy v horní třetině rozsahu (snímek 14).",
            "**Princip digitálních přístrojů**: Vstupní obvody (dělič, bočník) upraví veličinu pro A/D převodník (kvantování), následně mikroprocesor provede filtraci a výsledek zobrazí na displeji v diskrétních obnovovacích intervalech. Odpadá chyba paralaxy, poslední číslice však může kolísat (snímek 16).",
            "**Digity, counts a bity A/D převodníku**: Např. 3½ digitu znamená 3 plné číslice (0–9) a vedoucí číslici 0 nebo 1 (max. 1999, tj. 2 000 counts); 3¾ digitu má vedoucí číslici 0–3 (4 000 counts). Pro stejný počet úrovní platí 2^n = 10^D, tedy n ≈ 3,32·D (např. 4 číslice ≈ 13,3 bitu) (snímky 16–17)."
          ],
          "callout": {
            "type": "warning",
            "title": "Rozlišení displeje není přesnost!",
            "text": "Počet digitů nebo counts udává pouze zobrazovací kapacitu displeje (1 count = krok poslední číslice, označovaný také jako digit nebo LSB). Více číslic samo o sobě nezaručuje vyšší přesnost; tu určuje výhradně specifikace výrobce (snímky 16–17)."
          }
        },
        {
          "heading": "3. Specifikace přesnosti a výpočet nejistoty typu B",
          "bullets": [
            "**Zápis meze chyby digitálních přístrojů**: Výrobci udávají mez chyby ve tvaru ±(% čtené hodnoty + % rozsahu) nebo ±(% čtené hodnoty + n digitů/counts/LSB). Místo procent se u přesných přístrojů používá ppm, kde 1 ppm = 10⁻⁶ = 0,0001 % (snímek 18).",
            "**Rozklad meze chyby Δ_max**: Celková mez chyby je součtem složky úměrné čtené hodnotě X a konstantní složky dané rozsahem M (nebo pevným počtem counts): Δ_max = a·X + b·M. Proto u malých čtených hodnot roste relativní chyba a vyplatí se měřit co nejblíže horní hranici rozsahu (snímky 18–20).",
            "**Standardní nejistota typu B (u_B)**: Při předpokladu rovnoměrného (obdélníkového) rozdělení uvnitř intervalu ±Δ_max se standardní nejistota (k = 1, pokrývá cca 58 % hodnot) určí jako u_B = Δ_max / √3 (snímky 14, 18–20).",
            "**Vliv volby rozsahu v praxi**: Při měření odporu R = 1,750 kΩ na rozsahu 20 kΩ (1 count = 1 Ω) dominuje složka z 2 counts (2 Ω nad 0,875 Ω z čtené hodnoty) a Δ_max = 2,875 Ω; na nižším rozsahu 2 kΩ (1 count = 0,1 Ω) klesne Δ_max na ~1,1 Ω, tedy asi 2,7× méně (snímek 19)."
          ],
          "table": {
            "caption": "Přehled výpočtů meze chyby Δ_max a nejistoty u_B v přednášce (snímky 14, 18, 19, 20)",
            "headers": [
              "Přístroj a specifikace",
              "Měřená veličina a rozsah",
              "Výpočet Δ_max",
              "Nejistota u_B (k = 1)"
            ],
            "rows": [
              [
                "Analogový V, TP 2,5",
                "U = 230 V, rozsah 500 V",
                "0,025 · 500 V = ±12,5 V",
                "12,5 / √3 ≈ 7,2 V (3,1 %)"
              ],
              [
                "DC voltmetr ±(30 ppm + 7 ppm rozsahu)",
                "X = 0,50 V, rozsah 1 V",
                "15 μV + 7 μV = ±22 μV",
                "22 / √3 ≈ 12,7 μV"
              ],
              [
                "Ohmmetr 4½ digitu ±(0,05 % + 2 counts)",
                "R = 1,750 kΩ, rozsah 20 kΩ",
                "0,875 Ω + 2·1 Ω = ±2,875 Ω",
                "2,875 / √3 ≈ 1,66 Ω (0,095 %)"
              ],
              [
                "Multimetr 3½ digitu ±(0,25 % + 2 counts)",
                "U = 18,00 V, rozsah 20 V",
                "0,045 V + 2·0,01 V = ±0,065 V",
                "0,065 / √3 ≈ 0,0375 V (0,21 %)"
              ]
            ]
          }
        },
        {
          "heading": "4. Voltmetr, ampérmetr, zatížení obvodu a rozšíření rozsahů",
          "bullets": [
            "**Blokové schéma multimetru (DC)**: Vstupní veličina prochází měřicí cestou (dělič/zesilovač pro napětí, pojistka a bočník R_b pro proud, zdroj zkušebního proudu I_z pro odpor) na přepínač funkce a následně do A/D převodníku s napěťovou referencí U_ref (snímek 23).",
            "**Voltmetr a chyba zatížení**: Zapojujeme jej paralelně k prvku. Ideální voltmetr má R_V → ∞ (I_V = 0), reálný má typicky R_V = 10 MΩ. Při měření zdroje s vnitřním odporem R_S vzniká relativní chyba δ ≈ −R_S / R_V; např. pro U_0 = 10 V, R_S = 2 kΩ a R_V = 100 kΩ naměříme 9,80 V (δ = −1,96 %) (snímky 22, 24–25).",
            "**Rozšíření rozsahu voltmetru**: Do série s měřidlem se zapojí předřadný rezistor R_p = R_V·(n − 1), kde n = U / U_V je zvětšení rozsahu. Digitální multimetr přepíná odbočky vstupního odporového děliče tak, aby vstupní odpor zůstal 10 MΩ (snímek 26).",
            "**Ampérmetr a chyba zatížení**: Zapojujeme jej do série s obvodem. Ideální ampérmetr má R_A = 0, reálný má malý R_A (úbytek U_A = I·R_A) a vnáší chybu δ ≈ −R_A / R_obvodu. Např. v obvodu 10 V / 2 kΩ (I_0 = 5 mA) s R_A = 100 Ω naměříme 4,76 mA (δ = −4,76 %) (snímky 22, 27–28).",
            "**Rozšíření rozsahu ampérmetru (bočník) a proudové kleště**: Paralelně k měřidlu se zapojí bočník R_b = R_A / (n − 1), kde n = I / I_A. Bezkontaktní proudové kleště obepínají vždy jen jeden vodič (nikoli celý kabel): pro AC využívají princip proudového transformátoru (I/N), pro AC i DC Hallovu sondu (snímek 29)."
          ],
          "callout": {
            "type": "tip",
            "title": "Rychlá kontrola znaménka chyby zatížení",
            "text": "Jak voltmetr (δ ≈ −R_S/R_V), tak ampérmetr (δ ≈ −R_A/R) vnášejí zápornou chybu měření: reálný přístroj vždy naměří o něco méně, než byla původní hodnota nezatíženého obvodu (snímky 25, 28)."
          }
        },
        {
          "heading": "5. Metody měření odporu a vyhodnocení odporových senzorů",
          "bullets": [
            "**Metoda V–A (nepřímá)**: Odpor se vypočte z Ohmova zákona R_x = U/I. Pro velké odpory voltmetr měří i úbytek na ampérmetru (korekce R_x = U/I − R_A), pro malé odpory ampérmetr měří i proud voltmetrem (korekce R_x = U / (I − I_V)) (snímek 30).",
            "**Metoda zdroje konstantního proudu**: Běžný princip v multimetrech – interní zdroj vnutí neznámému odporu konstantní proud I a voltmetr změří úbytek U, z něhož se přímo zobrazí R_x = U/I. Měříme výhradně na obvodu bez napětí (snímek 31).",
            "**Dvouvodičové (2W) vs. čtyřvodičové (4W, Kelvinovo) měření**: U 2W zapojení sdílí proudový i napěťový obvod stejné přívody, takže přístroj změří R_měř = R_x + 2·R_ved. U odporů řádu jednotek Ω a méně je nutné 4W zapojení s oddělenými proudovými a napěťovými vodiči (I_V ≈ 0), např. miliohmmetry až do 10 A (snímek 32).",
            "**Můstková metoda**: Wheatstoneův můstek se vyváží nastavitelným rezistorem R_2 do nulového proudu galvanometrem (I_G = 0), pak R_x = R_2·R_3 / R_4 nezávisle na napětí zdroje a přesnosti G (přesnost až 0,01 %). Pro velmi malé odpory se používá Thomsonův (dvojitý) můstek (snímek 33).",
            "**Megaohmmetr (měření izolace)**: Přivede stejnosměrné zkušební napětí (50 V – 2,5 kV) mezi vodič (L) a plášť či zem (E) a měří svodový proud (nA až μA); ochranná svorka G (guard) odvádí povrchové proudy mimo měřidlo. Po měření je nutné kabel vybít (snímek 34)."
          ],
          "table": {
            "caption": "Volba metody podle velikosti odporu a typu odporového senzoru (snímky 35–36)",
            "headers": [
              "Oblast / Senzor",
              "Typická hodnota a chování",
              "Doporučená metoda",
              "Důvod volby"
            ],
            "rows": [
              [
                "Kontakty, spoje (1 μΩ – 1 Ω)",
                "velmi malé R_x",
                "Mikro-/miliohmmetr 4W, Thomsonův můstek",
                "Eliminace odporu přívodů a kontaktů 2·R_ved"
              ],
              [
                "Běžné rezistory (1 Ω – 10 MΩ)",
                "střední R_x",
                "Ohmmetr 2W, V–A, Wheatstoneův můstek",
                "Jednoduchost; můstek pro přesnost až 0,01 %"
              ],
              [
                "Izolace kabelů (MΩ – TΩ)",
                "velmi velké R_x",
                "Megaohmmetr (50 V – 2,5 kV DC)",
                "Měření malých svodových proudů + ochrana G"
              ],
              [
                "Platinový teploměr Pt100",
                "100 Ω při 0 °C, +0,385 Ω/°C",
                "4W měření",
                "Přívody 2×0,2 Ω by v 2W daly chybu ~1 °C"
              ],
              [
                "Tenzometr (deformace)",
                "120 Ω / 350 Ω, změna ~0,2 %",
                "Wheatstoneův můstek",
                "Detekce nepatrné změny odporu (výstup v mV)"
              ],
              [
                "Termistor NTC",
                "10 kΩ při 25 °C, −4 %/°C",
                "Ohmmetr 2W",
                "Odpor přívodů (~0,4 Ω) je proti 400 Ω/°C zanedbatelný"
              ]
            ]
          }
        },
        {
          "heading": "6. Metody měření střídavého napětí (AC)",
          "bullets": [
            "**Průměrová metoda (average responding)**: Usměrní signál a RC filtrem získá U_AVG,abs, kterou vynásobí činitelem tvaru sinu 1,111 (U_ind = 1,111·U_AVG,abs). U sinu měří přesně, u jiných tvarů vzniká chyba δ = 1,111/k_t − 1 (trojúhelník −3,8 %, obdélník +11,1 %, pulzy 25 % až −44 %) (snímky 37–39).",
            "**Špičková metoda (peak reading)**: Dioda nabije kondenzátor na špičkovou hodnotu U_DC ≈ U_0-P, DC voltmetr ji změří a displej zobrazí U_ind = U_DC / √2. Platí opět jen pro sinus bez offsetu; hlavní využití má jako vysokofrekvenční (VF/RF) sonda k DC voltmetru v pásmu 100 kHz – 500 MHz (snímky 37, 40).",
            "**True RMS – analogové řešení**: Pracuje buď s tepelným převodníkem (ohřev rezistoru), nebo s analogovým RMS-to-DC obvodem realizujícím spojitě postup kvadrát u² → průměr (filtr) → odmocnina (snímky 41, 43).",
            "**True RMS – digitální řešení**: Vzorkuje signál A/D převodníkem a numericky počítá U_RMS = √((1/N)·Σ u_k²) pro k = 1..N. Oba True RMS principy dávají správný výsledek pro libovolný tvar signálu (snímky 41, 43).",
            "**Omezení True RMS přístrojů**: Přesnost platí jen v definovaném frekvenčním pásmu (musí pokrýt harmonické a strmé hrany signálu) a do povoleného činitele výkyvu CF; navíc špička signálu (AC+DC) nesmí překročit špičkový rozsah (např. u Agilent 34410A do 300 % rozsahu a CF < 10) (snímky 37, 42)."
          ],
          "table": {
            "caption": "Srovnání metod měření střídavého napětí (snímek 43)",
            "headers": [
              "Metoda převodu AC",
              "Jak vzniká údaj",
              "Správně pro",
              "Hlavní omezení"
            ],
            "rows": [
              [
                "Průměrová odezva",
                "Usměrňovač + RC filtr, U_ind = 1,111·U_AVG,abs",
                "jen sinus",
                "Chyba u jiných tvarů (−3,8 % až +11 % i více)"
              ],
              [
                "Špičkový detektor (VF sonda)",
                "Dioda + C, U_ind = U_0-P / √2",
                "jen sinus bez DC",
                "Závisí na tvaru a šířce pulzu; offset zkreslí údaj"
              ],
              [
                "True RMS – analogově",
                "Tepelný převodník nebo kvadrátor/filtr/√",
                "libovolný tvar",
                "Omezené kmitočtové pásmo a max. CF"
              ],
              [
                "True RMS – digitálně",
                "Vzorkování A/D, √((1/N)·Σ u_k²)",
                "libovolný tvar",
                "Pásmo, vzorkovací kmitočet a max. CF"
              ]
            ]
          }
        },
        {
          "heading": "7. Multimetry v praxi, výběr přístroje a bezpečnost měření",
          "bullets": [
            "**Srovnání tří reálných přístrojů**: Stolní Agilent 34410A (6½ místa, True RMS 3 Hz – 300 kHz), ruční HP 973A (4 000 bodů, True RMS 40 Hz – 20 kHz) a levný ruční Sinometer M830-B (3½ místa, průměrová odezva 45 – 450 Hz, nejmenší AC rozsah 200 V). Při měření sítě 230 V, 50 Hz se jejich chyba liší až 35× (±0,36 V vs. ±1,9 V vs. ±12,8 V) (snímky 44–47).",
            "**Postup volby přístroje pro daný signál**: Nejprve posoudíme tvar signálu (vyžaduje True RMS?), dále frekvenční spektrum (vejdou se harmonické do pásma?), pak špičku a CF (nepřebudí rozsah?) a teprve nakonec přesnost Δ. Pro obdélník ±5 V, 10 kHz selže nejen M830-B (mimo pásmo i tvar), ale i HP 973A (harmonické nad 20 kHz způsobí chybu asi −10 %) — vyhoví jen Agilent 34410A (snímky 48–49).",
            "**Šest zásad bezpečného měření (ČSN EN 61010)**: (1) Začít na nejvyšším rozsahu a pak snižovat; (2) Ampérmetr zapojovat výhradně do série; (3) Odpor měřit jen bez napájení (vybít kondenzátory); (4) Dodržet kategorii přepětí CAT přístroje i sond; (5) Zkontrolovat izolaci přívodů a pojistku; (6) Po měření proudu vždy přepojit vodič zpět do napěťové zdířky (snímek 50)."
          ],
          "callout": {
            "type": "warning",
            "title": "Kritická chyba obsluhy: Vodič v proudové zdířce",
            "text": "Po dokončení měření proudu vždy přepojte měřicí vodič ze zdířky A/mA zpět do napěťové zdířky V/Ω. Pokud s vodičem v proudové zdířce sáhnete na zdroj napětí, způsobíte přes nízký odpor bočníku přímý zkrat zdroje (snímek 50)."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "U_RMS je stejnosměrný tepelný ekvivalent střídavého napětí; v režimu AC+DC se DC a AC složka sčítají kvadraticky: U_celk,RMS = √(U_0² + U_RMS,AC²).",
        "Činitel tvaru sinu k_t = U_RMS / U_AVG,abs = 1,111; činitel výkyvu sinu CF = U_0-P / U_RMS = √2 ≈ 1,414.",
        "Analogový přístroj má mez chyby danou třídou přesnosti (% z rozsahu) — měřte v horní třetině; u digitálního je Δ_max = a·X + b·M (resp. + n counts) a u_B = Δ_max / √3.",
        "Počet digitů displeje D ≠ přesnost! Počet kroků (counts) je pro 3½ digitu 2 000, pro 3¾ digitu 4 000; ekvivalent v bitech A/D převodníku je n ≈ 3,32·D.",
        "Voltmetr (R_V typicky 10 MΩ) zapojujeme paralelně (δ ≈ −R_S/R_V), ampérmetr sériově (δ ≈ −R_A/R_obvodu); proudové kleště obepínají jen jeden vodič (AC i DC umí Hallova sonda).",
        "Malé odpory (≤ jednotky Ω, Pt100) měříme 4W (Kelvinovým) zapojením bez vlivu přívodů; tenzometry Wheatstoneovým můstkem; izolaci megaohmmetrem se svorkou G a následným vybitím kabelu.",
        "Průměrové multimetry násobí 1,111 a platí jen pro sinus (trojúhelník −3,8 %, obdélník +11,1 %); nesinusové signály měří správně jen True RMS v rámci pásma a limitu CF."
      ],
      "keyNumbers": [
        {
          "label": "Činitel tvaru sinu k_t",
          "value": "1,111",
          "note": "π / (2√2); konstanta násobení u průměrových multimetrů"
        },
        {
          "label": "Činitel výkyvu sinu CF",
          "value": "1,414 (√2)",
          "note": "Poměr U_0-P / U_RMS; pro obdélník 1,00, pro trojúhelník √3 ≈ 1,73"
        },
        {
          "label": "Chyba průměrové metody",
          "value": "−3,8 % / +11,1 %",
          "note": "Trojúhelník (−3,8 %), symetrický obdélník (+11,1 %), pulzy 25 % (−44 %)"
        },
        {
          "label": "Displej 3½ vs. 3¾ digitu",
          "value": "2 000 / 4 000 counts",
          "note": "Max. údaj 1999 resp. 3999; 4 číslice ≈ 13,3 bitu A/D převodníku"
        },
        {
          "label": "Převod 1 ppm na procenta",
          "value": "0,0001 % (10⁻⁶)",
          "note": "Používá se ve specifikacích přesných stolních multimetrů"
        },
        {
          "label": "Typický vstupní odpor DMM",
          "value": "10 MΩ",
          "note": "Zachován na všech rozsazích díky přepínání odboček vstupního děliče"
        },
        {
          "label": "Rozsah VF špičkové sondy",
          "value": "100 kHz – 500 MHz",
          "note": "Diodový špičkový detektor připojený před DC voltmetr"
        },
        {
          "label": "Chyba při 230 V, 50 Hz (3 DMM)",
          "value": "±0,36 V / ±1,9 V / ±12,8 V",
          "note": "Agilent 34410A (0,16 %) vs. HP 973A (0,8 %) vs. M830-B (5,5 %) — rozdíl 35×"
        }
      ],
      "formulas": [
        {
          "name": "Celková efektivní hodnota (režim AC+DC)",
          "formula": "U_celk,RMS = √(U_0² + U_RMS,AC²)",
          "units": "V",
          "note": "Sčítají se kvadráty napětí (úměrné výkonu), nikoli samotné složky DC a AC.",
          "symbols": [
            {
              "sym": "U_celk,RMS",
              "meaning": "celková efektivní hodnota signálu",
              "unit": "V"
            },
            {
              "sym": "U_0",
              "meaning": "stejnosměrná složka (střední hodnota U_AVG)",
              "unit": "V"
            },
            {
              "sym": "U_RMS,AC",
              "meaning": "efektivní hodnota střídavé složky",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Činitel tvaru a činitel výkyvu",
          "formula": "k_t = U_RMS / U_AVG,abs ; CF = U_0-P / U_RMS",
          "units": "bezrozměrný",
          "note": "Pro sinus k_t = 1,111 a CF = √2 ≈ 1,414.",
          "symbols": [
            {
              "sym": "k_t",
              "meaning": "činitel tvaru",
              "unit": "–"
            },
            {
              "sym": "CF (k_v)",
              "meaning": "činitel výkyvu (Crest Factor)",
              "unit": "–"
            },
            {
              "sym": "U_AVG,abs",
              "meaning": "střední absolutní hodnota za periodu",
              "unit": "V"
            },
            {
              "sym": "U_0-P",
              "meaning": "špičková hodnota od nuly",
              "unit": "V"
            }
          ]
        },
        {
          "name": "Mez chyby DMM a standardní nejistota typu B",
          "formula": "Δ_max = a·X + b·M ; u_B = Δ_max / √3",
          "units": "V, A, Ω",
          "note": "Koeficient b·M může být zadán i jako n·(1 count). Dělení √3 odpovídá rovnoměrnému rozdělení (k = 1).",
          "symbols": [
            {
              "sym": "Δ_max",
              "meaning": "maximální dovolená chyba (mez chyby)",
              "unit": "V, A, Ω"
            },
            {
              "sym": "X",
              "meaning": "naměřená (čtená) hodnota",
              "unit": "V, A, Ω"
            },
            {
              "sym": "M",
              "meaning": "měřicí rozsah přístroje",
              "unit": "V, A, Ω"
            },
            {
              "sym": "u_B",
              "meaning": "standardní nejistota typu B",
              "unit": "V, A, Ω"
            }
          ]
        },
        {
          "name": "Přibližná chyba zatížení voltmetru a ampérmetru",
          "formula": "δ_V ≈ −R_S / R_V ; δ_A ≈ −R_A / R_obvodu",
          "units": "bezrozměrný (nebo %)",
          "note": "Chyba je malá při R_V ≫ R_S a R_A ≪ R_obvodu.",
          "symbols": [
            {
              "sym": "R_S",
              "meaning": "vnitřní odpor měřeného zdroje",
              "unit": "Ω"
            },
            {
              "sym": "R_V",
              "meaning": "vstupní odpor voltmetru",
              "unit": "Ω"
            },
            {
              "sym": "R_A",
              "meaning": "vnitřní odpor ampérmetru",
              "unit": "Ω"
            },
            {
              "sym": "R_obvodu",
              "meaning": "odpor měřeného obvodu",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Předřadný rezistor voltmetru a bočník ampérmetru",
          "formula": "R_p = R_V·(n − 1) ; R_b = R_A / (n − 1)",
          "units": "Ω",
          "note": "Předřadník zvětšuje rozsah voltmetru sériově, bočník rozsah ampérmetru paralelně.",
          "symbols": [
            {
              "sym": "R_p",
              "meaning": "odpor předřadného rezistoru",
              "unit": "Ω"
            },
            {
              "sym": "R_b",
              "meaning": "odpor bočníku",
              "unit": "Ω"
            },
            {
              "sym": "n",
              "meaning": "činitel zvětšení rozsahu (U/U_V resp. I/I_A)",
              "unit": "–"
            }
          ]
        },
        {
          "name": "Wheatstoneův můstek (rovnováha) a chyba průměrového DMM",
          "formula": "R_x = R_2·R_3 / R_4 ; δ_AVG = 1,111 / k_t − 1",
          "units": "Ω ; bezrozměrný",
          "note": "Podmínka rovnováhy platí při I_G = 0 nezávisle na napájecím napětí můstku.",
          "symbols": [
            {
              "sym": "R_x",
              "meaning": "neznámý měřený odpor",
              "unit": "Ω"
            },
            {
              "sym": "R_2, R_3, R_4",
              "meaning": "nastavitelný a přesné rezistory můstku",
              "unit": "Ω"
            },
            {
              "sym": "δ_AVG",
              "meaning": "relativní chyba průměrového multimetru",
              "unit": "–"
            }
          ]
        }
      ],
      "mnemonics": [
        "RMS čti zezadu (Root ← Mean ← Square): nejdřív umocni (Square), pak zprůměruj (Mean) a nakonec odmocni (Root).",
        "AC+DC jako Pythagorova věta: U_celk,RMS = √(U_DC² + U_AC²); například 6 V DC + 8 V AC dá přeponu 10 V, nikdy ne 14 V.",
        "„Obdélník tlačí u stropu, trojúhelník špičatí“: při stejné špičce U_0-P má největší RMS obdélník (1,000), pak sinus (0,707) a nejmenší trojúhelník (0,577).",
        "Předřadník do série násobí (n − 1), bočník paralelně dělí (n − 1); oba přístroje zatěžují obvod do mínusu (δ < 0)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání tří reálných multimetrů z přednášky (snímek 47)",
        "headers": [
          "Parametr",
          "Agilent 34410A",
          "HP 973A",
          "Sinometer M830-B"
        ],
        "rows": [
          [
            "Typ a displej",
            "Stolní, 6½ místa",
            "Ruční, 4 000 bodů",
            "Ruční levný, 3½ místa (2 000 b.)"
          ],
          [
            "Princip AC a pásmo",
            "True RMS, 3 Hz – 300 kHz",
            "True RMS, 40 Hz – 20 kHz",
            "Průměrová odezva, 45 – 450 Hz"
          ],
          [
            "Nejmenší AC rozsah",
            "100 mV",
            "40 mV",
            "200 V"
          ],
          [
            "Nejlepší přesnost DC",
            "±(0,0030 % + 0,0005 %)",
            "±(0,1 % + 1 digit)",
            "±(0,5 % + 2 digity)"
          ],
          [
            "Chyba při 230 V, 50 Hz",
            "±0,36 V (0,16 %)",
            "±1,9 V (0,8 %)",
            "±12,8 V (5,5 %)"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-09-oq-1",
        "difficulty": "zaklad",
        "question": "Vysvětlete fyzikální význam efektivní hodnoty střídavého napětí U_RMS a proč je nejčastěji měřenou veličinou u střídavých obvodů.",
        "hint": "Vzpomeňte si na tepelný účinek na rezistoru a na zápis vzorců pro elektrický výkon.",
        "answer": "Efektivní hodnota U_RMS střídavého napětí je rovna takovému stejnosměrnému napětí, které by na stejném rezistoru vyvinulo stejný průměrný tepelný výkon (např. síťových 230 V RMS ohřeje konvici stejně jako 230 V DC). Dvě různá střídavá napětí se stejnou hodnotou U_RMS dodají do téže odporové zátěže stejný výkon, což u špičkových hodnot U_0-P ani rozkmitu U_P-P neplatí. Výkon v AC obvodu pak má stejný tvar zápisu jako v DC (P = U_RMS·I_RMS·cos φ), a proto jsou měřicí přístroje cejchovány právě v efektivních hodnotách.",
        "keyTerms": [
          "efektivní hodnota U_RMS",
          "tepelný výkon",
          "stejnosměrný ekvivalent",
          "cejchování přístrojů"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-2",
        "difficulty": "chytak",
        "question": "Na zátěži je napětí u(t) = 6 V + 11,3 V·sin(ω·t). Jaké hodnoty zobrazí True RMS multimetr v režimech DC, AC a AC+DC, a proč se výsledky režimů DC a AC nesčítají přímo?",
        "hint": "Uvažujte DC vazbu vs. AC vazbu a fakt, že sčítat lze výkony (úměrné U²), nikoli samotná napětí.",
        "answer": "V režimu DC multimetr změří střední hodnotu (DC složku) U_0 = 6,00 V. V režimu AC odfiltruje stejnosměrnou složku a změří efektivní hodnotu samotné sinusovky: U_RMS,AC = 11,3 / √2 = 8,00 V. V režimu AC+DC určí celkovou efektivní hodnotu signálu jako odmocninu ze součtu kvadrátů obou složek: U_celk,RMS = √(6² + 8²) = 10,00 V. Přímo sčítat DC a AC údaje (6 + 8 = 14 V) nelze, protože tepelný výkon P = U²/R je úměrný druhé mocnině napětí.",
        "keyTerms": [
          "režim DC",
          "režim AC",
          "režim AC+DC",
          "kvadratický součet"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-3",
        "difficulty": "zaklad",
        "question": "Co vyjadřuje třída přesnosti (TP) analogového přístroje a proč se doporučuje měřit vždy v horní třetině rozsahu?",
        "hint": "Rozlišujte absolutní mez chyby Δ_max a relativní chybu vůči odečtené hodnotě.",
        "answer": "Třída přesnosti (TP) udává dovolenou mez chyby v procentech z celého měřicího rozsahu přístroje (typicky 0,05 až 5), takže absolutní chyba Δ_max = (TP/100)·rozsah je po celé délce stupnice konstantní. Když ale měříme malou hodnotu na začátku stupnice, tato pevná absolutní chyba se dělí malou naměřenou hodnotou a relativní chyba prudce roste (např. u TP 2,5 na rozsahu 500 V je v polovině rozsahu relativní chyba už 5 %). Měřením v horní třetině stupnice proto udržíme relativní chybu blízkou udávané hodnotě TP.",
        "keyTerms": [
          "třída přesnosti TP",
          "absolutní chyba",
          "relativní chyba",
          "horní třetina rozsahu"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-4",
        "difficulty": "zkouska",
        "question": "Vysvětlete rozdíl mezi počtem digitů (counts) digitálního multimetru a jeho přesností. Jak souvisí počet číslic displeje D s počtem bitů A/D převodníku n?",
        "hint": "Vzpomeňte si na význam 3½ a 3¾ digitu a na rovnost počtu kvantovacích úrovní 2^n = 10^D.",
        "answer": "Počet digitů nebo counts udává pouze rozlišení a zobrazovací kapacitu displeje (např. 3½ digitu = 2 000 counts s vedoucí číslicí 0–1; 3¾ digitu = 4 000 counts s vedoucí číslicí 0–3), přičemž 1 count je nejmenší krok poslední číslice. Vyšší rozlišení samo o sobě nezaručuje vyšší přesnost, kterou určují až chyby děliče, reference a převodníku uvedené ve specifikaci výrobce. Pro stejný počet rozlišitelných úrovní platí vztah 2^n = 10^D, z čehož plyne n ≈ 3,32·D (např. 4 číslice displeje odpovídají zhruba 13,3 bitu).",
        "keyTerms": [
          "counts",
          "3½ a 3¾ digitu",
          "rozlišení vs. přesnost",
          "n ≈ 3,32·D"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-5",
        "difficulty": "zkouska",
        "question": "Jak se ze specifikace ±(0,05 % reading + 2 counts) vypočítá mez chyby Δ_max a standardní nejistota typu B? Uveďte konkrétní postup pro ohmmetr 4½ digitu při měření 1,750 kΩ na rozsahu 20 kΩ a vysvětlete přínos nižšího rozsahu.",
        "hint": "Na rozsahu 20 kΩ má 4½místný displej krok 1 Ω; při rovnoměrném rozdělení dělíme Δ_max odmocninou ze 3.",
        "answer": "Displej se 4½ digity má 20 000 counts (do 19 999), takže na rozsahu 20 kΩ je 1 count = 1 Ω. Složky meze chyby jsou 0,05 %·1750 Ω = 0,875 Ω a 2 counts = 2 Ω, celkem tedy Δ_max = 2,875 Ω. Pro rovnoměrné rozdělení určíme standardní nejistotu typu B jako u_B = Δ_max / √3 ≈ 1,66 Ω (relativně 0,095 %). Protože složka z counts je pevná a zde větší než čtená složka, přepnutí na nižší rozsah 2 kΩ (1 count = 0,1 Ω) sníží Δ_max na 0,875 + 0,2 ≈ 1,1 Ω (zhruba 2,7× méně).",
        "keyTerms": [
          "mez chyby Δ_max",
          "counts",
          "nejistota typu B",
          "volba nižšího rozsahu"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-6",
        "difficulty": "zaklad",
        "question": "Jakým způsobem se rozšiřuje měřicí rozsah voltmetru a ampérmetru? Napište příslušné vztahy a vysvětlete, jak je to řešeno u digitálních multimetrů.",
        "hint": "Předřadný rezistor R_p se zapojuje do série, bočník R_b paralelně.",
        "answer": "Rozsah voltmetru zvětšujeme n-krát (n = U/U_V) zapojením předřadného rezistoru R_p = R_V·(n − 1) do série s měřidlem, aby R_p převzal zbývající napětí. Rozsah ampérmetru zvětšujeme n-krát (n = I/I_A) zapojením bočníku R_b = R_A / (n − 1) paralelně k měřidlu, aby odvedl většinu proudu. Digitální multimetr používá pro napěťové rozsahy vstupní dělič napětí, jehož odbočky volí přepínač rozsahů tak, aby celkový vstupní odpor zůstal typicky 10 MΩ.",
        "keyTerms": [
          "předřadný rezistor R_p",
          "bočník R_b",
          "vstupní dělič",
          "rozšíření rozsahu"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-7",
        "difficulty": "zkouska",
        "question": "Proč se malé odpory řádu jednotek ohmů a méně (např. snímač Pt100) měří čtyřvodičovou (Kelvinovou) metodou místo dvouvodičové? Uveďte konkrétní příklad.",
        "hint": "Porovnejte cestu proudu a měření napětí u 2W a 4W zapojení.",
        "answer": "U dvouvodičového (2W) zapojení sdílí proudový i napěťový obvod tytéž přívody, takže voltmetr změří i úbytky napětí na přívodech a výsledek je R_měř = R_x + 2·R_ved. Například při měření odporu R_x = 50 mΩ s přívody o odporu R_ved = 100 mΩ naměří 2W ohmmetr 250 mΩ, což je chyba +400 % (a u teploměru Pt100 by přívody 2×0,2 Ω vnesly chybu asi 1 °C). Čtyřvodičová (4W) metoda odděluje proudové přívody od napěťových: napěťovými přívody teče zanedbatelný proud (I ≈ 0), úbytky na proudových přívodech se neměří a přístroj určí přesně R_x = 50 mΩ.",
        "keyTerms": [
          "čtyřvodičová metoda 4W",
          "Kelvinovo zapojení",
          "odpor přívodů R_ved",
          "Pt100"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-8",
        "difficulty": "zkouska",
        "question": "Popište princip měření izolačního odporu kabelu megaohmmetrem, význam svorek L, E a G a bezpečnostní povinnost po skončení měření.",
        "hint": "Zkušební napětí je vysoké DC (50 V až 2,5 kV) a svorka G brání zkreslení povrchovým proudem.",
        "answer": "Megaohmmetr přivede mezi vodič (svorka L) a kovový plášť nebo zem (svorka E) stejnosměrné zkušební napětí U v rozsahu 50 V až 2,5 kV a měří velmi malý svodový proud I_svod (řádově nA až μA), z něhož vypočte R_iz = U / I_svod. Ochranná stínicí svorka G (guard) je připojena na prstenec na povrchu izolace a odvádí povrchové svodové proudy přímo mimo měřicí obvod. Měření se provádí výhradně na zařízení bez napětí a po jeho skončení je nutné kabel vybít, protože kapacita kabelu zůstává nabitá na vysoké zkušební napětí.",
        "keyTerms": [
          "megaohmmetr",
          "svorky L, E, G",
          "svodový proud",
          "vybití kabelu"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-9",
        "difficulty": "chytak",
        "question": "Vysvětlete, proč levný průměrový multimetr (bez True RMS) měří nesinusové signály s chybou. Odvoďte vzorec pro relativní chybu δ a uveďte chybu pro trojúhelník a symetrický obdélník.",
        "hint": "Přístroj změří U_AVG,abs a vždy ji vynásobí konstantou 1,111.",
        "answer": "Průměrový multimetr usměrní vstupní signál, RC filtrem získá střední absolutní hodnotu U_AVG,abs a na displeji zobrazí U_ind = 1,111·U_AVG,abs, protože 1,111 je činitel tvaru sinusu. Skutečná efektivní hodnota libovolného signálu je však U_RMS = k_t·U_AVG,abs, takže relativní chyba údaje činí δ = U_ind/U_RMS − 1 = 1,111/k_t − 1. Pro trojúhelníkový signál (k_t = 1,155) tedy přístroj ukáže o −3,8 % méně, zatímco pro symetrický obdélník (k_t = 1,000) o +11,1 % více.",
        "keyTerms": [
          "průměrová metoda",
          "činitel tvaru k_t",
          "kalibrace na sinus 1,111",
          "chyba nesinusových průběhů"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-oq-10",
        "difficulty": "zkouska",
        "question": "Jaký je správný postup výběru multimetru pro měření střídavého signálu? Vysvětlete na příkladu obdélníkového signálu ±5 V o frekvenci 10 kHz, proč nevyhoví nejen Sinometer M830-B, ale ani ruční True RMS přístroj HP 973A.",
        "hint": "Nestačí jen základní kmitočet f = 10 kHz, obdélník obsahuje liché vyšší harmonické.",
        "answer": "Správný postup výběru je: nejprve posoudit tvar signálu (vyžaduje True RMS?), poté frekvenční spektrum (vejdou se harmonické do pásma?), následně špičku a činitel výkyvu CF (nepřebudí rozsah?) a teprve pak přesnost Δ. U obdélníkového signálu ±5 V (U_RMS = 5,00 V) se základní frekvencí 10 kHz nestačí přístroj Sinometer M830-B, protože má průměrovou odezvu (+11 % chyba tvaru) a pásmo jen do 450 Hz. Přestože ruční HP 973A má True RMS a pásmo do 20 kHz, pro obdélník 10 kHz rovněž nevyhoví, protože všechny jeho vyšší harmonické složky (od 30 kHz výše) leží nad hranicí 20 kHz, což vnese chybu asi −10 %; vyhoví až stolní Agilent 34410A s pásmem do 300 kHz.",
        "keyTerms": [
          "výběr multimetru",
          "frekvenční spektrum",
          "vyšší harmonické",
          "Agilent 34410A vs. HP 973A"
        ],
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 49,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-09-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je střední absolutní hodnota U_AVG,abs čistého sinusového signálu o amplitudě U_m?",
        "options": [
          "0,500 · U_m",
          "(2 / π) · U_m ≈ 0,637 · U_m",
          "(1 / √2) · U_m ≈ 0,707 · U_m",
          "(1 / √3) · U_m ≈ 0,577 · U_m"
        ],
        "correct": 1,
        "explanation": "Střední absolutní hodnota usměrněného sinu za periodu je U_AVG,abs = (2/π)·U_m ≈ 0,637·U_m.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Seřaďte symetrické signály se stejnou špičkovou hodnotou U_0-P od nejvyšší efektivní hodnoty U_RMS po nejnižší:",
        "options": [
          "obdélník > sinus > trojúhelník",
          "sinus > obdélník > trojúhelník",
          "trojúhelník > sinus > obdélník",
          "obdélník > trojúhelník > sinus"
        ],
        "correct": 0,
        "explanation": "Čím déle signál setrvává u své špičky, tím vyšší má U_RMS: symetrický obdélník má 1,000·U_0-P, sinus 0,707·U_0-P a trojúhelník 0,577·U_0-P.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-3",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Dvě různá střídavá napětí se stejnou efektivní hodnotou U_RMS vyvinou na stejném rezistoru stejný průměrný tepelný výkon.",
        "correct": true,
        "explanation": "Ano, to je základní vlastnost efektivní hodnoty U_RMS (P = U_RMS² / R). Pro U_0-P ani U_P-P tato rovnost výkonů neplatí.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-4",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Multimetr měří napětí u(t) = 6 V + 11,3 V·sin(ω·t) v režimu AC+DC. Jakou hodnotu zobrazí na displeji?",
        "options": [
          "14,00 V",
          "8,00 V",
          "10,00 V",
          "17,30 V"
        ],
        "correct": 2,
        "explanation": "DC složka je U_0 = 6 V, AC složka je U_RMS,AC = 11,3 / √2 = 8 V. V režimu AC+DC se sčítají kvadráty: √(6² + 8²) = √100 = 10,00 V.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-5",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Činitel tvaru k_t čistého sinusového signálu (poměr U_RMS / U_AVG,abs) je roven hodnotě ___ (uveďte na 3 desetinná místa).",
        "acceptedAnswers": [
          "1.111",
          "1,111"
        ],
        "displayAnswer": "1,111",
        "explanation": "Pro sinusový signál platí k_t = (U_m/√2) / (2·U_m/π) = π / (2·√2) ≈ 1,111.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Proč výrobci True RMS multimetrů zaručují přesnost pouze do určitého činitele výkyvu CF (např. CF ≤ 3)?",
        "options": [
          "Signály s velkým CF mají vždy nulovou stejnosměrnou složku",
          "Displej při velkém CF přepne automaticky na průměrovou metodu",
          "Bočník ampérmetru se při velkém CF chová jako idealizovaný transformátor",
          "Signál s velkým CF má vysokou špičku vůči malé U_RMS a může přebudit vstupní obvody"
        ],
        "correct": 3,
        "explanation": "Napětí s velkým CF vyžaduje velký rozsah, aby špička U_0-P nepřebudila vstup, a zároveň dostatečnou citlivost pro malou hodnotu U_RMS.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-7",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Magnetoelektrický analogový měřicí systém má nelineární stupnici, protože jeho hnací moment závisí na druhé mocnině proudu (M ~ I²).",
        "correct": false,
        "explanation": "Nepravda. Magnetoelektrický systém má M = k·I, tedy lineární stupnici (α ~ I). Nelineární stupnici s M ~ I² má elektromagnetický systém.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-8",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Zrcátková stupnice u analogového multimetru pomáhá odstranit chybu paralaxy tím, že při kolmém pohledu ručička zakrývá svůj odraz.",
        "correct": true,
        "explanation": "Ano, šikmý pohled posouvá odečet o Δ; zrcátko zajistí kolmý pohled, jakmile ručička kryje svůj vlastní obraz.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Analogový voltmetr třídy přesnosti TP 2,5 na rozsahu 500 V ukazuje 230 V. Jaká je jeho mez chyby Δ_max a standardní nejistota typu B (rovnoměrné rozdělení)?",
        "options": [
          "Δ_max = ±5,75 V; u_B ≈ 3,3 V",
          "Δ_max = ±12,5 V; u_B ≈ 12,5 V",
          "Δ_max = ±12,5 V; u_B ≈ 7,2 V",
          "Δ_max = ±2,5 V; u_B ≈ 1,4 V"
        ],
        "correct": 2,
        "explanation": "Mez chyby z TP je Δ_max = 0,025 · 500 V = ±12,5 V. Nejistota typu B je u_B = Δ_max / √3 = 12,5 / √3 ≈ 7,2 V.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-10",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Kolika bitům A/D převodníku n zhruba odpovídá rozlišení displeje se 4 dekadickými číslicemi (D = 4, tedy 10 000 úrovní)?",
        "options": [
          "4 bity",
          "13,3 bitu",
          "10 bitů",
          "16 bitů"
        ],
        "correct": 1,
        "explanation": "Ze vztahu pro stejný počet úrovní 2^n = 10^D vychází n ≈ 3,32 · D; pro D = 4 je to 3,32 · 4 ≈ 13,3 bitu.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-11",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Digitální multimetr s displejem 3¾ digitu (vedoucí číslice 0 až 3) má typicky celkovou zobrazovací kapacitu ___ counts.",
        "acceptedAnswers": [
          "4000",
          "4 000"
        ],
        "displayAnswer": "4 000",
        "explanation": "Displej 3¾ digitu zobrazí údaje 0 až 3999, což odpovídá 4 000 counts (na rozdíl od 3½ digitu s 2 000 counts).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakému procentnímu podílu odpovídá jednotka 1 ppm ve specifikacích přesnosti stolních multimetrů?",
        "options": [
          "0,1 %",
          "0,01 %",
          "0,001 %",
          "0,0001 %"
        ],
        "correct": 3,
        "explanation": "1 ppm (parts per million) znamená 10⁻⁶, což je v procentech 10⁻⁶ · 100 % = 0,0001 %.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Ohmmetr 4½ digitu na rozsahu 20 kΩ má přesnost ±(0,05 % reading + 2 counts). Jaká je mez chyby Δ_max při naměření R = 1,750 kΩ?",
        "options": [
          "±2,875 Ω",
          "±0,875 Ω",
          "±1,075 Ω",
          "±20,875 Ω"
        ],
        "correct": 0,
        "explanation": "Na rozsahu 20 kΩ (20 000 counts) je 1 count = 1 Ω. Složka z čtené hodnoty je 0,05 % · 1750 Ω = 0,875 Ω, plus 2 counts = 2 Ω, celkem 2,875 Ω.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-14",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Měříme-li na rozsahu 20 V multimetrem s přesností ±(0,25 % reading + 2 counts) napětí 2,00 V místo 18,00 V, relativní nejistota měření u_B,rel klesne.",
        "correct": false,
        "explanation": "Nepravda. Složka z 2 counts (0,02 V) zůstává konstantní, takže při poklesu měřené hodnoty na 2,00 V vzroste relativní nejistota z 0,21 % na 0,72 % (3,5× více).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Zdroj U_0 = 10 V s vnitřním odporem R_S = 2 kΩ měříme voltmetrem se vstupním odporem R_V = 100 kΩ. Kolik voltmetr přibližně ukáže?",
        "options": [
          "10,20 V (chyba +2,0 %)",
          "9,80 V (chyba −1,96 %)",
          "9,98 V (chyba −0,20 %)",
          "8,33 V (chyba −16,7 %)"
        ],
        "correct": 1,
        "explanation": "Obvodem teče proud I = 10 V / 102 kΩ ≈ 98 μA, úbytek na R_S je 0,196 V, takže voltmetr změří U_V = 10 − 0,196 ≈ 9,80 V (δ = −1,96 %).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-16",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Měřidlo voltmetru má základní rozsah 1 V a vnitřní odpor R_V = 10 kΩ. Pro rozšíření rozsahu na 10 V potřebujeme předřadný rezistor R_p o hodnotě ___ kΩ.",
        "acceptedAnswers": [
          "90",
          "90 kOhm",
          "90 kΩ"
        ],
        "displayAnswer": "90",
        "explanation": "Činitel zvětšení rozsahu je n = 10 V / 1 V = 10; předřadný rezistor je R_p = R_V·(n − 1) = 10 kΩ · (10 − 1) = 90 kΩ.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V obvodu se zdrojem 10 V a rezistorem R = 2 kΩ (ideálně I_0 = 5 mA) měříme proud ampérmetrem s odporem R_A = 100 Ω. Jaký proud naměříme?",
        "options": [
          "5,25 mA",
          "4,95 mA",
          "4,76 mA",
          "4,50 mA"
        ],
        "correct": 2,
        "explanation": "S ampérmetrem v sérii je celkový odpor 2,1 kΩ a proud I_A = 10 V / 2,1 kΩ ≈ 4,76 mA (chyba zatížení δ = −4,76 %).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Na jakém principu pracují proudové kleště schopné měřit jak střídavý (AC), tak stejnosměrný (DC) proud?",
        "options": [
          "Využívají jen odporový bočník vložený do série",
          "Měří úbytek napětí na izolaci vodiče kapacitní sondou",
          "Pracují pouze na principu proudového transformátoru se železným jádrem",
          "Využívají Hallovu sondu snímající magnetické pole v čelistech"
        ],
        "correct": 3,
        "explanation": "Pro samotné AC proudy stačí princip proudového transformátoru (I/N); pro měření AC i DC proudů je nutná Hallova sonda.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Při měření proudu klešťovým ampérmetrem musíme čelistmi obepnout celý dvoužilový kabel (fázový i nulový vodič najednou).",
        "correct": false,
        "explanation": "Nepravda. Kleště musí obepínat jen jeden vodič, nikoli celý kabel (opačné proudy v obou vodičích by svá magnetická pole navzájem vyrušily).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-20",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U V–A metody měření velmi velkých odporů měří voltmetr napětí na měřeném odporu R_x i na ampérmetru. Jaký je správný vztah s korekcí?",
        "options": [
          "R_x = U / I − R_A",
          "R_x = U / (I − I_V)",
          "R_x = U / I + R_A",
          "R_x = (U − I_V) / I"
        ],
        "correct": 0,
        "explanation": "Pokud voltmetr snímá i malý úbytek napětí na ampérmetru, odečteme vnitřní odpor ampérmetru: R_x = U/I − R_A. Vztah U/(I − I_V) se používá pro malé odpory.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-21",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Dvouvodičovým (2W) ohmmetrem měříme odpor R_x = 50 mΩ, přičemž každý z obou přívodů má odpor R_ved = 100 mΩ. Jakou hodnotu přístroj ukáže?",
        "options": [
          "50 mΩ (bez chyby)",
          "150 mΩ (chyba +200 %)",
          "250 mΩ (chyba +400 %)",
          "100 mΩ (chyba +100 %)"
        ],
        "correct": 2,
        "explanation": "U 2W zapojení se přičítá odpor obou přívodů: R_měř = R_x + 2·R_ved = 50 + 2·100 = 250 mΩ, což představuje chybu +400 %.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-22",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vyvážený Wheatstoneův můstek (I_G = 0) splňuje podmínku rovnováhy pro neznámý odpor R_x = R_2 · R_3 / ___.",
        "acceptedAnswers": [
          "R4",
          "R_4"
        ],
        "displayAnswer": "R_4",
        "explanation": "V rovnováze můstku je napětí na diagonále s galvanometrem nulové (I_G = 0) a platí R_x = R_2·R_3 / R_4 nezávisle na napětí zdroje.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-23",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou funkci má stínicí svorka G (guard) na megaohmmetru při měření izolačního odporu kabelu?",
        "options": [
          "Slouží k automatickému vybití kabelu během měření",
          "Zachytí povrchové svodové proudy a odvede je mimo měřicí obvod",
          "Zvyšuje zkušební stejnosměrné napětí nad 2,5 kV",
          "Kompenzuje indukčnost kovového pláště kabelu"
        ],
        "correct": 1,
        "explanation": "Prstenec připojený ke svorce G odvede povrchové proudy mimo měřidlo, takže se měří pouze skutečný svodový proud procházející objemem izolace.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-24",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Kterou metodu zvolíme pro měření platinového odporového teploměru Pt100 (100 Ω při 0 °C, změna +0,385 Ω/°C) a proč?",
        "options": [
          "Čtyřvodičovou (4W) metodu, protože odpor přívodů 2 × 0,2 Ω by v 2W způsobil chybu ~1 °C",
          "Dvouvodičový (2W) ohmmetr, protože odpor přívodů je proti citlivosti Pt100 zanedbatelný",
          "Megaohmmetr se svorkou G, aby se neohříval senzor",
          "Špičkovou VF sondu s diodou a kondenzátorem"
        ],
        "correct": 0,
        "explanation": "U Pt100 je změna jen 0,385 Ω/°C, takže odpor dvou přívodů (např. 2×0,2 Ω = 0,4 Ω) by způsobil chybu zhruba 1 °C. Proto používáme 4W měření.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-25",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Měření odporu ohmmetrem se smí provádět výhradně na obvodu odpojeném od napájení.",
        "correct": true,
        "explanation": "Ano, cizí napětí v obvodu vnáší do měření chybu a může ohmmetr poškodit.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-26",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Levným průměrovým multimetrem (kalibrovaným na sinus) měříme symetrický obdélníkový signál ±10 V (U_RMS = 10 V). Co zobrazí displej?",
        "options": [
          "10,0 V (chyba 0 %)",
          "9,62 V (chyba −3,8 %)",
          "7,07 V (chyba −29,3 %)",
          "11,1 V (chyba +11,1 %)"
        ],
        "correct": 3,
        "explanation": "U obdélníku ±10 V je U_AVG,abs = 10 V a k_t = 1,000. Průměrový multimetr údaj vynásobí konstantou 1,111 a ukáže 11,1 V (chyba δ = 1,111/1 − 1 = +11,1 %).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vysokofrekvenční (VF) špičková sonda k DC voltmetru pracuje na principu diodového špičkového detektoru v typickém kmitočtovém rozsahu 100 kHz až ___ MHz.",
        "acceptedAnswers": [
          "500",
          "500 MHz"
        ],
        "displayAnswer": "500",
        "explanation": "Špičková VF (RF) sonda rozšiřuje DC voltmetr pro vysoké frekvence v typickém rozsahu 100 kHz – 500 MHz.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-28",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Na stolním multimetru Agilent 34410A (True RMS, limit CF ≤ 10, špička do 300 % rozsahu) měříme na rozsahu 10 V pulzní signál 0 až 20 V se střídou 10 % (U_RMS = 6,32 V, CF = 3,16). Vyhoví rozsah 10 V?",
        "options": [
          "Nevyhoví, protože špička 20 V je větší než rozsah 10 V",
          "Vyhoví, protože špička 20 V nepřesáhne 30 V (300 % rozsahu) a CF = 3,16 < 10",
          "Nevyhoví, protože pulzy obsahují DC složku, kterou True RMS neumí zpracovat",
          "Vyhoví jen tehdy, přepneme-li multimetr na průměrovou odezvu"
        ],
        "correct": 1,
        "explanation": "Agilent 34410A povoluje na AC rozsahu špičku až 300 % rozsahu (zde 30 V pro rozsah 10 V) a bez přídavné chyby měří až do CF < 10.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-29",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Proč ruční True RMS multimetr HP 973A (AC pásmo 40 Hz – 20 kHz) není vhodný pro přesné měření obdélníkového signálu ±5 V o frekvenci 10 kHz?",
        "options": [
          "Nemá True RMS převodník pro obdélníkový signál",
          "Jeho nejmenší AC rozsah je až 200 V",
          "Vyšší harmonické složky obdélníku 10 kHz leží nad jeho horní mezí pásma 20 kHz",
          "Jeho displej má jen 2 000 counts"
        ],
        "correct": 2,
        "explanation": "Obdélník se základní frekvencí 10 kHz má první vyšší harmonickou (3. harmonickou) už na 30 kHz, tedy mimo pásmo 20 kHz přístroje HP 973A (chyba kolem −10 %).",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 49,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-09-q-30",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Bezpečnostní kategorie přepětí CAT pro multimetry a měřicí sondy vycházejí z normy ČSN EN ___.",
        "acceptedAnswers": [
          "61010"
        ],
        "displayAnswer": "61010",
        "explanation": "Přístroj i měřicí sondy musí odpovídat kategorii CAT příslušného prostředí a napětí podle normy ČSN EN 61010.",
        "ref": {
          "file": "09. Multimetry - principy, metody a přesnost měření.pdf",
          "page": 50,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-10",
    "num": 10,
    "code": "MT 10",
    "title": "Generování a analýza elektrických signálů",
    "shortTitle": "Generování a analýza signálů",
    "sourceFiles": [
      "10. Generování a analýza elektrických signálů.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "signal_gen_analysis",
    "estimatedMinutes": 35,
    "tags": [
      "Generátory signálů",
      "DDS a PLL",
      "Výkon v dBm",
      "Spektrální analyzátor",
      "VNA a S-parametry",
      "Reflektometrie TDR",
      "Logický analyzátor"
    ],
    "summary": {
      "overview": "Modul pokrývá kompletní měřicí řetězec od buzení zkoumaného obvodu (DUT) generátory až po vyhodnocení jeho odezvy v časové, kmitočtové, obvodové i logické oblasti. Detailně rozebírá funkční a pulzní generátory, přímou číslicovou syntézu (DDS), fázový závěs (PLL), práci s výkonem v dBm, nastavení spektrálního analyzátoru (RBW, VBW, THD), vektorový obvodový analyzátor (VNA, S-parametry, kalibraci SOLT), reflektometrii v časové oblasti (TDR) i logické analyzátory na příkladu sběrnice SPI a RC dolní propusti.",
      "sections": [
        {
          "heading": "1. Základní měřicí řetězec a volba přístroje",
          "bullets": [
            "**Měřicí řetězec**: Skládá se ze zdroje známého buzení (generátor), měřeného objektu **DUT** (*Device Under Test*, např. filtr, zesilovač, vedení) a analyzátoru, který měří výstupní odezvu a případně ji porovnává se vstupem.",
            "**Referenční roviny**: Místa na vstupu a výstupu DUT, ke kterým vztahujeme měření; propojovací kabely, sondy a konektory mají vlastní útlum, zpoždění a impedanci, jejichž vliv je nutné odstranit kalibrací.",
            "**Volba podle otázky**: Osciloskop zkoumá tvar napětí v čase (překmity, doba náběhu), spektrální analyzátor kmitočtové složky (harmonické, rušení, šum), VNA přenos a odraz (amplitudu i fázi), TDR místo a charakter poruchy na vedení a logický analyzátor digitální stavy mnoha vodičů a protokoly."
          ],
          "callout": {
            "type": "tip",
            "title": "Klíčová otázka před každým měřením",
            "text": "Správný přístroj volíme podle požadované informace: na elektrické vady signálu (zvonění, překmit, šum) bereme osciloskop, na chyby v digitální sekvenci či protokolu logický analyzátor, na kmitočtový obsah spektrální analyzátor a na vlastnosti samotného dvojbranu VNA."
          }
        },
        {
          "heading": "2. Generátory signálů, DDS, PLL a výpočty v dBm",
          "bullets": [
            "**Funkční generátor a AWG**: Poskytuje sinus (lineární obvody), obdélník/pulz (časová odezva, taktování), trojúhelník/rampu (linearita, komparátory) i libovolný průběh **AWG** z tabulky vzorků v paměti; umožňuje nastavit kmitočet, amplitudu, offset a vzájemnou fázi dvou kanálů.",
            "**Amplituda, offset a meze**: Horní a dolní špička leží symetricky kolem stejnosměrného offsetu `U_0` (`U_max = U_0 + U_m`, `U_min = U_0 − U_m`). Střídavá efektivní hodnota sinusu je `U_RMS = U_m / √2`; voltmetr v režimu AC stejnosměrný offset neměří.",
            "**Výstupní impedance 50 Ω vs. Hi-Z**: Výstup generátoru tvoří ideální zdroj `U_0` a sériový odpor `50 Ω`. V režimu 50 Ω generátor zobrazuje polovinu `U_0` (dělič 50 Ω / 50 Ω); při připojení k vysokoimpedančnímu vstupu (např. osciloskop 1 MΩ) dělič téměř nedělí a naměříme dvojnásobek zobrazené hodnoty.",
            "**Pulzy, burst a sweep**: Pulz charakterizuje perioda `T`, šířka `t_p` v 50 % amplitudy, střída `D = (t_p / T) · 100 %` a doba náběhu/poklesu `t_r`, `t_f` (10–90 %), ze které plyne potřebná šířka pásma `BW ≈ 0,35 / t_r` (osciloskop se sondou má mít pásmo 3–5× větší). Režim **burst** vyšle po triggeru přesně `N` pulzů; **sweep** plynule rozmítá kmitočet lineárně (úzká pásma) nebo logaritmicky (stejný čas na dekádu pro Bodeho diagram).",
            "**DDS (přímá číslicová syntéza)**: Akumulátor fáze přičítá v každém taktu `f_clk` ladicí slovo `M`, tabulka LUT převádí fázi na sinus a D/A převodník s dolní propustí vytvoří hladký signál: `f_out = (M · f_clk) / 2^n`, krok `Δf = f_clk / 2^n`. Výhodou je jemné ladění a změna kmitočtu bez skoku fáze, omezením jsou spury, kvantizační šum a zrcadlové složky.",
            "**PLL (fázový závěs) a RF generátor**: Fázový detektor porovnává `f_out / N` s `f_ref / R` a přes smyčkový filtr řídí VCO (`f_out = (N / R) · f_ref`). RF generátor s referencí 10 MHz OCXO, modulátorem (AM, FM, PM, pulzní, I/Q), zesilovačem s ALC a atenuátorem až do `≈ −130 dBm` dodává nemodulovanou nosnou **CW** i modulované signály."
          ],
          "table": {
            "caption": "Přepočet výkonu v dBm na watty a efektivní napětí U_RMS v systému 50 Ω (str. 16)",
            "headers": [
              "Výkon P [dBm]",
              "Výkon P [W]",
              "U_RMS na 50 Ω"
            ],
            "rows": [
              [
                "+30 dBm",
                "1 W",
                "7,07 V"
              ],
              [
                "+20 dBm",
                "100 mW",
                "2,24 V"
              ],
              [
                "+10 dBm",
                "10 mW",
                "707 mV"
              ],
              [
                "0 dBm",
                "1 mW",
                "224 mV"
              ],
              [
                "−30 dBm",
                "1 µW",
                "7,07 mV"
              ],
              [
                "−60 dBm",
                "1 nW",
                "224 µV"
              ],
              [
                "−100 dBm",
                "0,1 pW",
                "2,24 µV"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Pozor na 50 Ω zátěž a maximální vstupní RF výkon",
            "text": "Pokud na funkčním generátoru nastavíte 1 Vpp / 50 Ω a připojíte jej na 1 MΩ vstup osciloskopu, uvidíte ≈ 2 Vpp (přepněte výstup na High Z nebo vstup zakončete 50 Ω). U RF obvodů a spektrálních analyzátorů (typický limit +30 dBm bez DC) vždy začínejte s nízkou úrovní (např. −30 dBm) a vyšším vstupním útlumem."
          }
        },
        {
          "heading": "3. Časová a kmitočtová oblast, spektrální analyzátor",
          "bullets": [
            "**Dva pohledy na týž signál**: Časová oblast (osciloskop) zobrazuje `u(t)` (amplitudu, periodu, fázi), kmitočtová oblast (spektrální analyzátor) zobrazuje spektrální složky v závislosti na kmitočtu `f` – převod obstarává Fourierova transformace bez ztráty informace.",
            "**Spektrum a šumové dno**: Ideální sinus tvoří jedinou spektrální čáru na `f_0`; periodický nesinusový signál má základní složku a harmonické na násobcích `f_0`. Šum má spojité spektrum a vytváří šumové dno; logaritmická svislá osa v dBm umožňuje vidět složky o 60–90 dB slabší než základní.",
            "**Superheterodynní spektrální analyzátor**: Vstupní atenuátor chrání směšovač, předselektor potlačí zrcadlové kmitočty a přelaďovaný lokální oscilátor (LO) směšuje signál na pevnou mezifrekvenci `f_IF` (`f_in = f_LO − f_IF`). Za RBW filtrem následuje detektor, logaritmický zesilovač a DSP s video filtrem VBW.",
            "**Postup nastavení (1–4)**: (1) Kmitočet – `Center` a `Span` (nebo `Start`/`Stop`); (2) Úroveň – `Ref Level` (horní čára mřížky, dílek obvykle 10 dB) a `Attenuation`; (3) Šířky pásma – `RBW` a `VBW`; (4) `Marker` a `Delta Marker` pro odečet kmitočtu, úrovně a rozdílů.",
            "**RBW, VBW a doba sweepu**: `RBW` (šířka IF filtru) určuje rozlišení dvou blízkých čar a propouštěný šum (`ΔN_dB = 10·log₁₀(RBW₁/RBW₂)`). Protože se úzký filtr pomaleji ustaluje (`T_s ≈ k · span / RBW²`), 10× užší RBW sníží šum o 10 dB, ale prodlouží sweep 100×. Video filtr `VBW` pouze vyhlazuje zobrazenou křivku (šumovou „trávu“), rozlišení ani šumové dno nemění.",
            "**Harmonické zkreslení (THD)**: Nelineární zesilovač přidává násobky základní složky (`2f_0`, `3f_0`…), jejichž pokles pod nosnou odečítáme v `dBc`. Relativní amplituda n-té harmonické je `U_n / U_1 = 10^(L/20)` a celkové zkreslení `THD = √(U_2² + U_3² + …) / U_1`."
          ],
          "table": {
            "caption": "Spektrální složení základních periodických průběhů (str. 20)",
            "headers": [
              "Průběh v čase",
              "Přítomné harmonické",
              "Pokles amplitudy s řádem n",
              "Úrovně vybraných harmonických"
            ],
            "rows": [
              [
                "Sinus",
                "žádné (pouze f₀)",
                "jediná čára",
                "—"
              ],
              [
                "Obdélník (střída 50 %)",
                "pouze liché (3f₀, 5f₀…)",
                "∝ 1/n",
                "3f₀: −9,5 dB; 5f₀: −14 dB"
              ],
              [
                "Trojúhelník",
                "pouze liché (3f₀, 5f₀…)",
                "∝ 1/n²",
                "3f₀: −19 dB; 5f₀: −28 dB"
              ],
              [
                "Pila",
                "všechny (2f₀, 3f₀, 4f₀…)",
                "∝ 1/n",
                "2f₀: −6 dB; 3f₀: −9,5 dB"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Zkoušková klasika: RBW vs. VBW a hrany signálu",
            "text": "Čím ostřejší hrana nebo zlom v časovém průběhu, tím pomaleji harmonické klesají a tím širší je spektrum. Na spektrálním analyzátoru rozlišení a šumové dno řídí výhradně RBW (10× užší RBW = −10 dB šum, 100× delší sweep), nikoliv VBW."
          }
        },
        {
          "heading": "4. Analýza obvodů – SNA, VNA, S-parametry a kalibrace",
          "bullets": [
            "**Spektrální vs. obvodový analyzátor**: Spektrální analyzátor nemá vlastní zdroj a ptá se *„Co je v signálu?“* (výsledky v dBm). Obvodový analyzátor generuje vlastní buzení, porovnává odezvu s referencí a ptá se *„Co se signálem udělal DUT?“*.",
            "**SNA vs. VNA**: Skalární obvodový analyzátor (**SNA**) měří diodovými detektory jen velikost přenosu či odrazu `|H(f)|`. Vektorový analyzátor (**VNA**) měří velikost i fázi `φ(f)`, což umožňuje určit skupinové zpoždění, komplexní impedanci a provést vektorovou korekci chyb.",
            "**Architektura VNA**: Směrové odbočnice oddělují vlny jdoucí jedním směrem do přijímačů se společným oscilátorem: **R** měří dopadající referenční vlnu, **A** vlnu odraženou od DUT na bránu 1 a **B** vlnu prošlou na bránu 2. Poměry `S_11 = A/R` a `S_21 = B/R` nezávisí na výkonu zdroje.",
            "**S-parametry dvojbranu**: Na vysokých kmitočtech nelze spolehlivě realizovat stavy naprázdno a nakrátko, proto se měří postupné vlny (`a` vstupující, `b` vystupující) na branách zakončených charakteristickou impedancí `50 Ω` (aby `a_2 = 0` při buzení z brány 1 a `a_1 = 0` při buzení z brány 2). Index `S_ij` znamená: `i` = brána měření, `j` = brána buzení.",
            "**Měření filtru na VNA**: `|S_21|` udává propustné/nepropustné pásmo, vložný útlum, strmost a mezní kmitočet `f_c` (−3 dB); fáze `S_21` a skupinové zpoždění popisují fázové zkreslení; `|S_11|` ukazuje míru přizpůsobení.",
            "**Kalibrace SOLT**: Postupným připojením známých etalonů **Short** (zkrat, `Γ = −1`), **Open** (rozpojeno, `Γ = +1`), **Load** (50 Ω zátěž, `Γ = 0`) a **Through** (přímé propojení, `S_21 = 1`) analyzátor odstraní systematické chyby a posune referenční rovinu ke konektorům DUT. Po kalibraci nelze měnit rozsah, kabely ani adaptéry."
          ],
          "table": {
            "caption": "S-parametry dvojbranu a podmínky jejich měření (str. 30)",
            "headers": [
              "Parametr",
              "Definice",
              "Význam",
              "Podmínka zakončení"
            ],
            "rows": [
              [
                "S₁₁",
                "b₁ / a₁",
                "Vstupní odraz (přizpůsobení vstupu)",
                "Budí brána 1, brána 2 zakončena 50 Ω (a₂ = 0)"
              ],
              [
                "S₂₁",
                "b₂ / a₁",
                "Přenos vpřed (zisk/útlum, fáze)",
                "Budí brána 1, brána 2 zakončena 50 Ω (a₂ = 0)"
              ],
              [
                "S₂₂",
                "b₂ / a₂",
                "Výstupní odraz (přizpůsobení výstupu)",
                "Budí brána 2, brána 1 zakončena 50 Ω (a₁ = 0)"
              ],
              [
                "S₁₂",
                "b₁ / a₂",
                "Přenos vzad (izolace)",
                "Budí brána 2, brána 1 zakončena 50 Ω (a₁ = 0)"
              ]
            ]
          }
        },
        {
          "heading": "5. Reflektometrie, činitel odrazu, PSV a TDR",
          "bullets": [
            "**Vznik odrazu a činitel odrazu Γ**: Odraz vzniká v každém místě změny charakteristické impedance vedení: `Γ = (Z_L − Z_0) / (Z_L + Z_0)`. Pro přizpůsobené vedení (`Z_L = Z_0`) je `Γ = 0`; při rozpojení (`Z_L → ∞`) je `Γ = +1` (kladný odraz, napětí se zdvojí); při zkratu (`Z_L = 0`) je `Γ = −1` (záporný odraz, napětí zanikne).",
            "**Útlum odrazu (RL) a PSV (VSWR)**: Kvalitu přizpůsobení vyjadřují rovnocenné veličiny `RL = −20·log₁₀|Γ|` (kladné číslo v dB, zatímco `|S_11|` v dB je záporné), poměr stojatých vln `PSV = (1 + |Γ|) / (1 − |Γ|)` (ideál `PSV = 1`) a podíl odraženého výkonu `P_odr / P_dop = |Γ|²`. Větší RL a menší PSV znamenají lepší přizpůsobení.",
            "**Princip TDR (Time Domain Reflectometry)**: Generátor vyšle do vedení rychlou napěťovou hranu a vzorkovací osciloskop měří na začátku vedení vracející se odrazy v čase `Δt`. Vzdálenost poruchy je `l = (v_p · Δt) / 2`, kde rychlost šíření `v_p = VF · c` (`VF` je činitel zkrácení kabelu, dělení 2 odpovídá cestě tam a zpět).",
            "**Identifikace nehomogenit na TDR**: Přizpůsobená zátěž úroveň nezmění; rozpojení úroveň zdvojí; zkrat ji srazí na nulu; odpor `R > Z_0` vyvolá trvalé zvýšení; parazitní kapacita způsobí krátký záporný pokles a návrat; parazitní indukčnost vyvolá krátký kladný překmit a návrat."
          ],
          "table": {
            "caption": "Převodní tabulka míry odrazu a přizpůsobení (str. 35)",
            "headers": [
              "|Γ|",
              "S₁₁ [dB]",
              "RL [dB]",
              "PSV (VSWR)",
              "Odražený výkon"
            ],
            "rows": [
              [
                "0",
                "−∞",
                "∞",
                "1,00",
                "0 %"
              ],
              [
                "0,1",
                "−20",
                "20",
                "1,22",
                "1 %"
              ],
              [
                "0,2",
                "−14",
                "14",
                "1,50",
                "4 %"
              ],
              [
                "0,33",
                "−9,6",
                "9,6",
                "2,00",
                "11 %"
              ],
              [
                "1",
                "0",
                "0",
                "∞",
                "100 %"
              ]
            ]
          }
        },
        {
          "heading": "6. Logická analýza a demonstrační úloha s RC filtrem",
          "bullets": [
            "**Princip logického analyzátoru (LA)**: Porovnává vstupní napětí na desítkách až stovkách kanálů s prahovou úrovní `U_th` a ukládá jen 1bitové stavy 0/1 (nikoli analogový tvar hrany). Nabízí velmi dlouhou paměť (až Gvzorků), složité spouštění a protokolové dekodéry.",
            "**Časový (timing) vs. stavový (state) režim**: Časový režim vzorkuje podle vlastního rychlého taktu (ukáže časy změn a délky impulzů s nejistotou 1 periody vzorkování, krátký impulz mezi vzorky může uniknout). Stavový režim vzorkuje při zvolené hraně hodin měřeného systému (`CLK`) a ukazuje přesná data čtená systémem (vyžaduje dodržení `t_setup` a `t_hold`).",
            "**Zachycení sběrnice SPI**: Sleduje se čtveřice signálů `CS` (výběr obvodu v 0), `SCLK` (hodiny), `MOSI` (data z mastera) a `MISO` (data ze slave). Trigger nastavujeme na sestupnou hranu `CS` (1 → 0); dekodér převede bity (MSB první) na bajty v šestnáctkovém zápisu (např. MOSI `0x9A`, MISO `0x3C`).",
            "**Osciloskop vs. LA (a MSO)**: Osciloskop má 2–8 kanálů s 8–16bitovým rozlišením pro integritu signálu (překmity, zvonění, šum); LA má 16 až stovky 1bitových kanálů pro protokoly a sekvence. Přístroj **MSO** (*Mixed Signal Oscilloscope*) kombinuje obojí se společným triggerem.",
            "**Demonstrační úloha RC dolní propust (`R = 1 kΩ`, `C = 100 nF`)**: Mezní kmitočet je `f_c = 1 / (2·π·R·C) ≈ 1,59 kHz` (`|H| = 1 / √(1 + (f/f_c)²)`). Generátor budí sinus 1 kHz a log. sweep 100 Hz–100 kHz; osciloskop ukáže při 1 kHz pokles výstupu na `≈ 0,85` vstupu a fázový posun `≈ −32°`; spektrální analyzátor ukáže potlačení vyšších harmonických obdélníku; VNA změří kompletní `S_21` (−3 dB na `f_c`, sklon −20 dB/dekádu, fáze `0° → −90°`, na `f_c` `−45°`) i vstupní odraz `S_11`."
          ],
          "callout": {
            "type": "tip",
            "title": "Syntéza všech pohledů na jednom RC filtru",
            "text": "Jednoduchá RC dolní propust propojuje celou přednášku: generátor dodá definované buzení (sinus i logaritmický sweep), osciloskop změří okamžitý útlum a fázové zpoždění v čase, spektrální analyzátor potvrdí potlačení vyšších harmonických a VNA vykreslí přesnou Bodeho charakteristiku S₂₁ i odraz S₁₁."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Funkční generátor v režimu 50 Ω ukazuje napětí na 50 Ω zátěži (polovinu U₀); na vstupu osciloskopu 1 MΩ (Hi-Z) naměříte dvojnásobek.",
        "Doba náběhu hrany t_r určuje šířku spektra (BW ≈ 0,35 / t_r); osciloskop i se sondou má mít pásmo 3–5× širší.",
        "0 dBm = 1 mW (≈ 224 mV RMS na 50 Ω); pravidla: +3 dB ≈ 2× výkon, +10 dB = 10× výkon, +20 dB = 10× napětí.",
        "Na spektrálním analyzátoru 10× užší RBW sníží šumové dno o 10 dB, ale prodlouží dobu sweepu 100×; VBW jen vyhlazuje křivku.",
        "VNA měří velikost i fázi pomocí vln R (dopadající), A (odražená), B (prošlá): S₁₁ = A/R, S₂₁ = B/R; před měřením se kalibruje standardy SOLT.",
        "Vzdálenost poruchy na TDR je l = (VF · c · Δt) / 2; rozpojení zdvojí úroveň (Γ = +1), zkrat ji srazí na nulu (Γ = −1).",
        "Logický analyzátor ukládá jen 1bitové stavy podle prahu U_th na desítkách kanálů (časový vs. stavový režim); elektrické vady řeší osciloskop."
      ],
      "keyNumbers": [
        {
          "label": "Poměr Hi-Z / 50 Ω",
          "value": "2× napětí",
          "note": "1 Vpp při 50 Ω na generátoru dá ≈ 2 Vpp na 1 MΩ vstupu osciloskopu"
        },
        {
          "label": "Pásmo osciloskopu vs. hrana",
          "value": "3–5× BW",
          "note": "Pro t_r = 3,5 ns (BW ≈ 100 MHz) je třeba osciloskop 300–500 MHz"
        },
        {
          "label": "0 dBm na 50 Ω",
          "value": "1 mW / 224 mV",
          "note": "+30 dBm = 1 W (7,07 V); −30 dBm = 1 µW (7,07 mV)"
        },
        {
          "label": "Max. vstup spektr. analyzátoru",
          "value": "typicky +30 dBm",
          "note": "Vstup nesnese žádné DC napětí a vysoký výkon jej zničí"
        },
        {
          "label": "Vliv 10× užšího RBW",
          "value": "−10 dB šum, 100× čas",
          "note": "Span 1 MHz: RBW 10 kHz ≈ 20 ms → 1 kHz ≈ 2 s → 100 Hz ≈ 200 s"
        },
        {
          "label": "S₁₁ = −20 dB",
          "value": "|Γ| = 0,1; PSV = 1,22",
          "note": "RL = 20 dB, odráží se pouze 1 % dopadajícího výkonu"
        },
        {
          "label": "RC dolní propust (1 kΩ, 100 nF)",
          "value": "f_c ≈ 1,59 kHz",
          "note": "Pokles −3 dB, fáze −45° na f_c, sklon −20 dB/dekádu"
        }
      ],
      "formulas": [
        {
          "name": "Dělič výstupu generátoru 50 Ω",
          "formula": "U_L = U_0 · R_L / (50 Ω + R_L)",
          "units": "V",
          "note": "Pro R_L = 50 Ω je U_L = U_0 / 2; pro R_L → ∞ (Hi-Z) je U_L ≈ U_0",
          "symbols": [
            {
              "sym": "U_L",
              "meaning": "napětí na připojené zátěži",
              "unit": "V"
            },
            {
              "sym": "U_0",
              "meaning": "napětí vnitřního ideálního zdroje",
              "unit": "V"
            },
            {
              "sym": "R_L",
              "meaning": "impedance zátěže",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Šířka pásma z doby náběhu",
          "formula": "BW ≈ 0,35 / t_r",
          "units": "Hz",
          "note": "t_r se měří mezi 10 % a 90 % amplitudy pulzu",
          "symbols": [
            {
              "sym": "BW",
              "meaning": "šířka pásma (−3 dB)",
              "unit": "Hz"
            },
            {
              "sym": "t_r",
              "meaning": "doba náběhu hrany (10–90 %)",
              "unit": "s"
            }
          ]
        },
        {
          "name": "Kmitočet a krok DDS syntézy",
          "formula": "f_out = (M · f_clk) / 2^n ; Δf = f_clk / 2^n",
          "units": "Hz",
          "note": "Při f_clk = 125 MHz a n = 32 bitů je Δf ≈ 0,029 Hz",
          "symbols": [
            {
              "sym": "f_out",
              "meaning": "výstupní kmitočet DDS",
              "unit": "Hz"
            },
            {
              "sym": "M",
              "meaning": "ladicí slovo akumulátoru fáze",
              "unit": "—"
            },
            {
              "sym": "f_clk",
              "meaning": "referenční hodinový takt",
              "unit": "Hz"
            },
            {
              "sym": "n",
              "meaning": "bitová šířka akumulátoru fáze",
              "unit": "bit"
            }
          ]
        },
        {
          "name": "Výstupní kmitočet PLL syntezátoru",
          "formula": "f_out = (N / R) · f_ref",
          "units": "Hz",
          "note": "Krok ladění je dán porovnávacím kmitočtem f_ref / R",
          "symbols": [
            {
              "sym": "f_out",
              "meaning": "výstupní kmitočet VCO v závěsu",
              "unit": "Hz"
            },
            {
              "sym": "f_ref",
              "meaning": "kmitočet referenčního oscilátoru",
              "unit": "Hz"
            },
            {
              "sym": "R",
              "meaning": "dělicí poměr reference",
              "unit": "—"
            },
            {
              "sym": "N",
              "meaning": "dělicí poměr zpětné vazby",
              "unit": "—"
            }
          ]
        },
        {
          "name": "Výkon v dBm a efektivní napětí",
          "formula": "P_dBm = 10 · log₁₀(P / 1 mW) ; U_RMS = √(P · R)",
          "units": "dBm ; V",
          "note": "Pro R = 50 Ω odpovídá 0 dBm (1 mW) napětí 224 mV",
          "symbols": [
            {
              "sym": "P_dBm",
              "meaning": "výkonová úroveň vůči 1 mW",
              "unit": "dBm"
            },
            {
              "sym": "P",
              "meaning": "činný výkon",
              "unit": "W"
            },
            {
              "sym": "U_RMS",
              "meaning": "efektivní napětí na zátěži",
              "unit": "V"
            },
            {
              "sym": "R",
              "meaning": "impedance zátěže (typicky 50 Ω)",
              "unit": "Ω"
            }
          ]
        },
        {
          "name": "Doba sweepu a šumové dno spektr. analyzátoru",
          "formula": "T_s ≈ k · span / RBW² ; ΔN_dB = 10 · log₁₀(RBW₁ / RBW₂)",
          "units": "s ; dB",
          "note": "Konstanta k ≈ 2 až 3; zúžení RBW 10× prodlouží sweep 100×",
          "symbols": [
            {
              "sym": "T_s",
              "meaning": "doba jednoho rozmítání",
              "unit": "s"
            },
            {
              "sym": "span",
              "meaning": "rozmítaný kmitočtový rozsah",
              "unit": "Hz"
            },
            {
              "sym": "RBW",
              "meaning": "šířka pásma IF filtru",
              "unit": "Hz"
            },
            {
              "sym": "ΔN_dB",
              "meaning": "pokles šumového dna",
              "unit": "dB"
            }
          ]
        },
        {
          "name": "Činitel odrazu, útlum odrazu (RL) a PSV",
          "formula": "Γ = (Z_L − Z_0)/(Z_L + Z_0) ; RL = −20·log₁₀|Γ| ; PSV = (1+|Γ|)/(1−|Γ|)",
          "units": "— ; dB ; —",
          "note": "Podíl odraženého výkonu je |Γ|²",
          "symbols": [
            {
              "sym": "Γ",
              "meaning": "komplexní činitel odrazu",
              "unit": "—"
            },
            {
              "sym": "Z_L",
              "meaning": "impedance zátěže",
              "unit": "Ω"
            },
            {
              "sym": "Z_0",
              "meaning": "charakteristická impedance vedení",
              "unit": "Ω"
            },
            {
              "sym": "RL",
              "meaning": "útlum odrazu (Return Loss)",
              "unit": "dB"
            },
            {
              "sym": "PSV",
              "meaning": "poměr stojatých vln (VSWR)",
              "unit": "—"
            }
          ]
        },
        {
          "name": "Vzdálenost poruchy na vedení (TDR)",
          "formula": "l = (v_p · Δt) / 2 ; v_p = VF · c",
          "units": "m",
          "note": "Dělení 2 zohledňuje cestu vlny k poruše a zpět",
          "symbols": [
            {
              "sym": "l",
              "meaning": "vzdálenost místa odrazu (poruchy)",
              "unit": "m"
            },
            {
              "sym": "v_p",
              "meaning": "rychlost šíření signálu ve vedení",
              "unit": "m/s"
            },
            {
              "sym": "VF",
              "meaning": "činitel zkrácení kabelu (velocity factor)",
              "unit": "—"
            },
            {
              "sym": "Δt",
              "meaning": "čas mezi vysláním hrany a návratem odrazu",
              "unit": "s"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Indexy S_ij**: Čti pozpátku jako směr signálu — `j` je brána buzení (odkud jdeme), `i` je brána měření (kam dojdeme): `S₂₁` jde z 1 do 2.",
        "**Kalibrace SOLT**: **S**hort (zkrat, Γ = −1), **O**pen (rozpojeno, Γ = +1), **L**oad (zátěž 50 Ω, Γ = 0), **T**hrough (propojeno, S₂₁ = 1).",
        "**RBW vs. VBW**: **R**BW = **R**ozlišení a šum (platíš časem na druhou: 10× užší = 100× pomalejší); **V**BW = **V**yhlazení „trávy“ na displeji.",
        "**TDR dvojka**: Signál musí k poruše doběhnout i vrátit se zpět, proto vzdálenost `v_p · Δt` vždy dělíme dvěma."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání analyzátorů podle měřené domény a úlohy (str. 5, 26, 42, 44)",
        "headers": [
          "Přístroj",
          "Doména / otázka",
          "Vlastní buzení",
          "Klíčové parametry",
          "Typická úloha"
        ],
        "rows": [
          [
            "Osciloskop",
            "Časová: Jak vypadá napětí v čase?",
            "Ne (externí)",
            "2–8 kanálů, 8–16 bitů, pásmo BW",
            "Tvar, překmity, zvonění, t_r"
          ],
          [
            "Spektrální analyzátor",
            "Kmitočtová: Co je v signálu?",
            "Ne (jen vstup)",
            "Span, Ref Level, Attenuation, RBW, VBW",
            "Harmonické (THD), šum, rušení EMC"
          ],
          [
            "VNA (obvodový)",
            "Kmitočtová: Co udělal DUT?",
            "Ano (zdroj + R, A, B)",
            "S-parametry (|H| i fáze), kalibrace SOLT",
            "Filtry, zesilovače, přizpůsobení"
          ],
          [
            "Reflektometr (TDR)",
            "Časová (vedení): Kde je porucha?",
            "Ano (rychlá hrana)",
            "VF, Δt, Γ, útlum odrazu RL, PSV",
            "Vzdálenost a typ poruchy kabelu"
          ],
          [
            "Logický analyzátor",
            "Logická: Jaké stavy jsou na vodičích?",
            "Ne (externí)",
            "16–stovky kanálů (1 bit), U_th, timing/state",
            "Časování, sběrnice a protokoly (SPI)"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-10-oq-1",
        "difficulty": "zaklad",
        "question": "Proč funkční generátor nastavený na 1 Vpp / 50 Ω ukáže na vstupu osciloskopu (1 MΩ, Hi-Z) přibližně 2 Vpp?",
        "hint": "Uvažujte náhradní schéma výstupu generátoru jako napěťový dělič.",
        "answer": "Výstup generátoru se modeluje jako ideální zdroj napětí U₀ v sérii s výstupním odporem 50 Ω. V režimu zátěže „50 Ω“ generátor na displeji zobrazuje poloviční napětí U₀/2, které vznikne na 50 Ω děliči při správném zakončení. Při připojení na vstup osciloskopu s impedancí 1 MΩ (Hi-Z) dělič téměř nedělí, takže na vstupu osciloskopu je plné napětí zdroje naprázdno U₀ ≈ 2 Vpp. Pro shodu údajů je třeba na generátoru nastavit Output Load = High Z, nebo vstup osciloskopu zakončit 50 Ω průchozím terminátorem.",
        "keyTerms": [
          "výstupní impedance 50 Ω",
          "dělič napětí",
          "Hi-Z (1 MΩ)",
          "napětí naprázdno U₀"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-2",
        "difficulty": "zaklad",
        "question": "Jaký je rozdíl mezi lineárním a logaritmickým rozmítáním (sweep) a kdy se které z nich používá?",
        "hint": "Porovnejte rozložení času na kmitočtovou osu u úzkopásmových a širokopásmových měření.",
        "answer": "Lineární sweep mění kmitočet rovnoměrně podle vztahu f(t) = f_start + (f_stop − f_start)·(t / T_s), takže za každou sekundu projde stejný počet Hz; hodí se pro úzká pásma a vyšetřování rezonancí. Logaritmický sweep mění kmitočet exponenciálně (f(t) = f_start · (f_stop/f_start)^(t/T_s)) a věnuje každé kmitočtové dekádě stejný čas, což přímo odpovídá logaritmické ose Bodeho diagramu u širokopásmových filtrů. Například při přeladění 100 Hz → 100 kHz za 1 s stráví logaritmický sweep na každé ze tří dekád 0,33 s, zatímco lineární jen 9 ms v nejnižší dekádě.",
        "keyTerms": [
          "lineární sweep",
          "logaritmický sweep",
          "doba sweepu T_s",
          "Bodeho diagram"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-3",
        "difficulty": "zkouska",
        "question": "Vysvětlete princip přímé číslicové syntézy (DDS), uveďte vzorce pro výstupní kmitočet a krok Δf a shrňte její výhody a omezení.",
        "hint": "Popište řetězec akumulátor fáze → tabulka LUT → DAC → rekonstrukční filtr.",
        "answer": "V DDS se v každém taktu referenčních hodin f_clk přičítá do n-bitového akumulátoru fáze ladicí slovo M, čímž vzniká digitální rampa fáze od 0 do 2π. Převodní tabulka (LUT) převede fázi na vzorky sinusu, D/A převodník vytvoří schodovitý signál a rekonstrukční dolní propust jej vyhladí. Výstupní kmitočet je f_out = (M · f_clk) / 2^n a rozlišení Δf = f_clk / 2^n. Hlavními výhodami jsou mimořádně jemné ladění (setiny Hz), okamžité přeladění bez skoku fáze a přesný fázový posun mezi kanály; omezením jsou zrcadlové složky vzorkování, kvantizační šum a spury.",
        "keyTerms": [
          "akumulátor fáze",
          "ladicí slovo M",
          "tabulka LUT",
          "rekonstrukční filtr",
          "spury"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-4",
        "difficulty": "zkouska",
        "question": "Jak se rychlejší hrana obdélníkového signálu projeví v jeho kmitočtovém spektru a jaký požadavek klade na šířku pásma měřicí sestavy?",
        "hint": "Vzpomeňte na vztah BW ≈ 0,35 / t_r a pokles harmonických u obdélníku.",
        "answer": "Obdélník se střídou 50 % obsahuje liché harmonické, jejichž amplituda klesá relativně pomalu (∝ 1/n). Čím ostřejší a rychlejší je hrana (menší doba náběhu t_r mezi 10 % a 90 %), tím více vyšších harmonických má významnou úroveň a spektrum signálu je širší podle přibližného vztahu BW ≈ 0,35 / t_r. Aby osciloskop (včetně sondy a kabelů) hranu nezkreslil a neprodloužil, musí mít šířku pásma 3–5× větší, než odpovídá měřené hraně (např. pro t_r = 3,5 ns je BW ≈ 100 MHz a doporučené pásmo sestavy 300–500 MHz).",
        "keyTerms": [
          "doba náběhu t_r",
          "šířka pásma BW",
          "liché harmonické",
          "pravidlo 3–5×"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-5",
        "difficulty": "zkouska",
        "question": "Co způsobí zmenšení šířky rozlišovacího filtru RBW na spektrálním analyzátoru a jak se jeho účinek liší od filtru VBW?",
        "hint": "Uveďte kvantitativní dopad na šumové dno a dobu sweepu při 10× užším RBW.",
        "answer": "RBW (Resolution Bandwidth) je šířka pásma mezifrekvenčního filtru, která určuje kmitočtové rozlišení: dva signály bližší než RBW splynou v jednu čáru. Zúžení RBW zlepší rozlišení blízkých složek a sníží šumové dno o ΔN_dB = 10·log₁₀(RBW₁/RBW₂), ale výrazně zpomalí měření, protože doba sweepu roste nepřímo úměrně s druhou mocninou RBW (T_s ≈ k·span/RBW² — 10× užší RBW znamená o 10 dB nižší šum a 100× delší sweep). Oproti tomu video filtr VBW pouze vyhlazuje zobrazenou křivku po detektoru (zklidňuje „trávu“ šumu), ale rozlišení ani šumové dno nemění.",
        "keyTerms": [
          "RBW",
          "VBW",
          "doba sweepu",
          "šumové dno"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-6",
        "difficulty": "chytak",
        "question": "Jak pomocí spektrálního analyzátoru a jednotky dBc vypočítáte celkové harmonické zkreslení (THD)? Ilustrujte na příkladu, kdy má 2. harmonická −40 dBc a 3. harmonická −46 dBc.",
        "hint": "Převeďte dBc na poměr napětí U_n / U_1 = 10^(L/20) a sečtěte je kvadraticky.",
        "answer": "Jednotka dBc vyjadřuje útlum harmonické složky v decibelech pod základní složkou (nosnou), kterou přímo změříme pomocí Delta markeru. Poměr napětí n-té harmonické k základní složce vypočteme jako U_n/U_1 = 10^(L/20). Pro L₂ = −40 dBc dostaneme 10^(−40/20) = 0,01 (1 %) a pro L₃ = −46 dBc je to 10^(−46/20) ≈ 0,005 (0,5 %). Celkové harmonické zkreslení je dáno kvadratickým součtem THD = √((U₂/U₁)² + (U₃/U₁)² + …), v tomto příkladu tedy √(1² + 0,5²) % ≈ 1,12 %.",
        "keyTerms": [
          "dBc",
          "Delta marker",
          "THD",
          "harmonické složky"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-7",
        "difficulty": "zkouska",
        "question": "Jaký je rozdíl mezi skalárním (SNA) a vektorovým (VNA) obvodovým analyzátorem a jaký je účel kalibrace SOLT?",
        "hint": "Zaměřte se na měření fáze, interní přijímače a posun referenční roviny.",
        "answer": "Skalární obvodový analyzátor (SNA) používá jednoduché diodové detektory a měří pouze velikost přenosu nebo odrazu |H(f)|, což stačí pro rychlou kontrolu útlumu. Vektorový analyzátor (VNA) má koherentní přijímače R, A, B se společným oscilátorem, měří tedy amplitudu i fázi φ(f), ze kterých lze určit komplexní impedanci, skupinové zpoždění a provést vektorovou korekci chyb. Kalibrace SOLT (Short, Open, Load, Through) na koncích kabelů změří známé etalony, vypočte chybové členy a matematicky posune referenční rovinu přesně ke konektorům DUT.",
        "keyTerms": [
          "SNA",
          "VNA",
          "přijímače R, A, B",
          "kalibrace SOLT",
          "referenční rovina"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-8",
        "difficulty": "zaklad",
        "question": "Co vyjadřují S-parametry S₁₁ a S₂₁ u dvojbranu a proč se měří na branách zakončených 50 Ω? Kolik výkonu se odráží při S₁₁ = −20 dB?",
        "hint": "Vzpomeňte si na vztah mezi S₁₁ v dB, |Γ| a odraženým výkonem |Γ|².",
        "answer": "Parametr S₁₁ = b₁/a₁ vyjadřuje vstupní odraz (míru přizpůsobení vstupu), zatímco S₂₁ = b₂/a₁ vyjadřuje přenos vpřed (zisk nebo útlum a fázový posun z brány 1 na bránu 2). Na vysokých kmitočtech nelze spolehlivě realizovat stavy naprázdno a nakrátko, proto se obě brány zakončují charakteristickou impedancí 50 Ω, která pohltí vycházející vlnu a zajistí nulovou nežádoucí vstupní vlnu z druhého portu (a₂ = 0). Při S₁₁ = −20 dB platí |Γ| = 10^(−20/20) = 0,1, takže se odráží |Γ|² = 0,01 = 1 % výkonu (RL = 20 dB, PSV = 1,22).",
        "keyTerms": [
          "S₁₁ a S₂₁",
          "přizpůsobená brána 50 Ω",
          "činitel odrazu Γ",
          "PSV"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-9",
        "difficulty": "chytak",
        "question": "Jak funguje reflektometrie v časové oblasti (TDR) a jak na jejím záznamu odlišíte rozpojení, zkrat, parazitní kapacitu a parazitní indukčnost?",
        "hint": "Popište změny napěťové úrovně a vzorec l = v_p · Δt / 2.",
        "answer": "TDR vyšle do vedení rychlou napěťovou hranu a vzorkovací osciloskop měří napětí na začátku vedení v čase. Vzdálenost nehomogenity vypočte ze zpoždění odrazu Δt jako l = (VF · c · Δt) / 2, kde faktor 2 zohledňuje cestu tam i zpět. Rozpojení (Z_L → ∞, Γ = +1) způsobí skokové zdvojnásobení napěťové úrovně a zkrat (Z_L = 0, Γ = −1) její pokles na nulu. Lokální parazitní kapacita se projeví jen krátkým záporným poklesem s návratem na původní úroveň, zatímco parazitní indukčnost krátkým kladným překmitem s návratem.",
        "keyTerms": [
          "TDR",
          "činitel zkrácení VF",
          "rozpojení vs. zkrat",
          "kapacita vs. indukčnost"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-oq-10",
        "difficulty": "zkouska",
        "question": "Jak se liší časový (timing) a stavový (state) režim logického analyzátoru a kdy zvolíte logický analyzátor místo osciloskopu?",
        "hint": "Rozlište zdroj vzorkovacích hodin a typ hledané chyby (elektrická vs. logická).",
        "answer": "V časovém režimu (timing) vzorkuje logický analyzátor pravidelně podle vlastního interního taktu, což ukazuje přesné časování hran a délky impulzů (s nejistotou jedné vzorkovací periody), ale krátký impulz mezi vzorky může uniknout. Ve stavovém režimu (state) čte data synchronně při zvolené hraně hodin měřeného systému (CLK) a zobrazuje skutečné hodnoty přenášené sběrnicí (např. hexadecimální bajty), přičemž data musí splňovat časy t_setup a t_hold. Logický analyzátor volíme při hledání logických chyb v sekvencích a protokolech na mnoha linkách (desítky až stovky 1bitových kanálů, dekodéry jako SPI), zatímco pro elektrické problémy tvaru signálu (šum, zvonění, překmit) volíme osciloskop.",
        "keyTerms": [
          "časový režim (timing)",
          "stavový režim (state)",
          "t_setup a t_hold",
          "elektrická vs. logická chyba"
        ],
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 40,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-10-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Co označuje pojem „referenční rovina“ v základním měřicím řetězci?",
        "options": [
          "Napájení generátoru vůči ochrannému vodiči sítě",
          "Místo na vstupu a výstupu DUT, ke kterému vztahujeme měření po zohlednění vlivu kabelů a konektorů",
          "Střední úroveň stejnosměrného offsetu na výstupu generátoru",
          "Horní čára mřížky na displeji spektrálního analyzátoru (Ref Level)"
        ],
        "correct": 1,
        "explanation": "Propojení (kabely, konektory, sondy) má vlastní útlum, zpoždění a impedanci; kalibrace vztáhne měření přesně ke vstupní a výstupní referenční rovině DUT.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Sinusový signál z funkčního generátoru má nastavený offset U₀ = +1 V a amplitudu U_m = 2 V. Jakých špičkových hodnot U_max a U_min dosahuje?",
        "options": [
          "+3 V a −1 V",
          "+2 V a −2 V",
          "+3 V a +1 V",
          "+1 V a −3 V"
        ],
        "correct": 0,
        "explanation": "Špičky leží symetricky kolem offsetu: U_max = U₀ + U_m = +1 + 2 = +3 V a U_min = U₀ − U_m = +1 − 2 = −1 V.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-3",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Generátor v režimu „50 Ω“ je nastaven na výstupní napětí 1 Vpp. Jakou hodnotu naměříte na vstupu osciloskopu s impedancí 1 MΩ (Hi-Z)?",
        "options": [
          "0,5 Vpp",
          "1 Vpp",
          "≈ 2 Vpp",
          "4 Vpp"
        ],
        "correct": 2,
        "explanation": "Generátor v režimu 50 Ω zobrazuje napětí na 50 Ω zátěži (polovinu vnitřního zdroje U₀). Na 1 MΩ vstupu dělič téměř nedělí, takže naměříme dvojnásobek (≈ 2 Vpp).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pulzní signál má dobu náběhu hrany t_r = 3,5 ns (odpovídá šířce pásma ≈ 100 MHz). Jakou šířku pásma by měl mít osciloskop (včetně sondy a kabelů) pro jeho přesné měření?",
        "options": [
          "20 až 50 MHz",
          "Přesně 100 MHz",
          "120 až 150 MHz",
          "300 až 500 MHz (3–5× větší)"
        ],
        "correct": 3,
        "explanation": "Aby měřicí řetězec hranu nezkreslil, doporučuje se šířka pásma osciloskopu, sondy a kabelů 3–5× větší než BW signálu (300–500 MHz).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "K čemu slouží výstup Sync na funkčním nebo pulzním generátoru?",
        "options": [
          "Vydává impulz v okamžiku spuštění pulzu, burstu či sweepu pro stabilní synchronizaci (trigger) osciloskopu",
          "Slouží k napájení měřeného obvodu stejnosměrným offsetem",
          "Připojuje referenční 50 Ω zakončení ke vzdálenému konci koaxiálního kabelu",
          "Převádí výstupní výkon z wattů na jednotky dBm"
        ],
        "correct": 0,
        "explanation": "Výstup Sync (případně Marker u sweepu) generuje synchronizační impulz, na který spouštíme osciloskop pro stabilní zobrazení i u složitých průběhů.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaké kmitočtové rozlišení Δf má syntezátor DDS s hodinovým taktem f_clk = 125 MHz a 32bitovým akumulátorem fáze?",
        "options": [
          "≈ 125 Hz",
          "≈ 2,9 Hz",
          "≈ 0,029 Hz",
          "≈ 0,00029 Hz"
        ],
        "correct": 2,
        "explanation": "Krok ladění DDS je Δf = f_clk / 2^n = 125·10⁶ / 2³² ≈ 0,029 Hz.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký výstupní kmitočet generuje PLL syntezátor ve stavu zavěšení při f_ref = 10 MHz, děliči reference R = 10 a děliči zpětné vazby N = 2400?",
        "options": [
          "240 MHz (krok 10 MHz)",
          "2,4 GHz (krok 1 MHz)",
          "24 GHz (krok 100 kHz)",
          "4,17 MHz (krok 1 MHz)"
        ],
        "correct": 1,
        "explanation": "Podle vztahu f_out = (N / R) · f_ref = (2400 / 10) · 10 MHz = 2 400 MHz = 2,4 GHz s krokem f_ref / R = 1 MHz.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "RF generátor dodává výkon +5 dBm, signál projde kabelem s útlumem 3 dB a zesilovačem se ziskem +20 dB. Jaký je výsledný výkon na výstupu?",
        "options": [
          "+12 dBm (≈ 15,8 mW)",
          "+28 dBm (≈ 631 mW)",
          "+17 dBm (≈ 50 mW)",
          "+22 dBm (≈ 158 mW)"
        ],
        "correct": 3,
        "explanation": "Decibely mění násobení na sčítání: +5 − 3 + 20 = +22 dBm, což odpovídá výkonu 10^(22/10) mW ≈ 158 mW.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-9",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaké efektivní napětí U_RMS odpovídá výkonu 0 dBm (1 mW) na zátěži 50 Ω?",
        "options": [
          "224 mV",
          "707 mV",
          "1,00 V",
          "2,24 V"
        ],
        "correct": 0,
        "explanation": "Ze vztahu U_RMS = √(P · R) = √(0,001 · 50) = √0,05 ≈ 0,224 V = 224 mV.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Které harmonické složky jsou obsaženy ve spektru ideálního obdélníkového průběhu se střídou 50 % a jak rychle klesají?",
        "options": [
          "Všechny harmonické (sudé i liché) s poklesem ∝ 1/n²",
          "Pouze liché harmonické s poklesem ∝ 1/n",
          "Pouze liché harmonické s poklesem ∝ 1/n²",
          "Pouze sudé harmonické s poklesem ∝ 1/n"
        ],
        "correct": 1,
        "explanation": "Obdélník se střídou 50 % má jen liché harmonické (3f₀, 5f₀…) klesající jako 1/n (3f₀ je −9,5 dB, 5f₀ je −14 dB). Pokles 1/n² mají liché harmonické trojúhelníku.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-11",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "V superheterodynním spektrálním analyzátoru je lokální oscilátor přeladěn na f_LO = 1 500 MHz a pevná mezifrekvence činí f_IF = 500 MHz. Jaký vstupní kmitočet f_in = f_LO − f_IF analyzátor právě měří?",
        "options": [
          "500 MHz",
          "2 000 MHz",
          "1 000 MHz",
          "750 MHz"
        ],
        "correct": 2,
        "explanation": "Podle principu směšování v analyzátoru platí f_in = f_LO − f_IF = 1 500 − 500 = 1 000 MHz (případný zrcadlový kmitočet 2 000 MHz potlačí vstupní předselektor).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-12",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Při stejném kmitočtovém rozsahu (Span = 1 MHz) snížíte šířku rozlišovacího filtru RBW 10× (např. z 10 kHz na 1 kHz). Jak se změní šumové dno a doba sweepu?",
        "options": [
          "Šumové dno klesne o 20 dB a doba sweepu vzroste 10×",
          "Šumové dno klesne o 3 dB a doba sweepu vzroste 10×",
          "Šumové dno se nezmění a doba sweepu vzroste 100×",
          "Šumové dno klesne o 10 dB a doba sweepu vzroste 100×"
        ],
        "correct": 3,
        "explanation": "Platí ΔN_dB = 10·log₁₀(10) = 10 dB a doba sweepu T_s ∝ 1/RBW², tedy 10² = 100× delší (z ≈ 20 ms na ≈ 2 s).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co vyjadřuje údaj −40 dBc u druhé harmonické na displeji spektrálního analyzátoru?",
        "options": [
          "Absolutní výkon harmonické je −40 dBm (100 pW)",
          "Harmonická je o 40 dB slabší než základní složka (nosná, carrier)",
          "Vstupní atenuátor analyzátoru je nastaven na útlum 40 dB",
          "Celkové harmonické zkreslení zesilovače je rovno 40 %"
        ],
        "correct": 1,
        "explanation": "Jednotka dBc udává úroveň v decibelech vztaženou k nosné / základní složce (carrier). Hodnota −40 dBc odpovídá poměru napětí 10^(−40/20) = 0,01 = 1 %.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-14",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kterou vlnu měří interní přijímač R uvnitř vektorového obvodového analyzátoru (VNA)?",
        "options": [
          "Vlnu dopadající na DUT ze zdroje (referenci)",
          "Vlnu odraženou zpět z brány 1",
          "Vlnu prošlou přes DUT na bránu 2",
          "Tepelný šum vnějšího prostředí"
        ],
        "correct": 0,
        "explanation": "Přijímač R měří dopadající vlnu ze zdroje jako referenci, A měří vlnu odraženou od DUT a B vlnu prošlou na bránu 2 (S₁₁ = A/R, S₂₁ = B/R).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který S-parametr dvojbranu popisuje přenos vpřed (zisk nebo útlum a fázi z brány 1 na bránu 2)?",
        "options": [
          "S₁₁ = b₁ / a₁",
          "S₁₂ = b₁ / a₂",
          "S₂₁ = b₂ / a₁",
          "S₂₂ = b₂ / a₂"
        ],
        "correct": 2,
        "explanation": "U S_ij udává první index (i = 2) bránu měření a druhý index (j = 1) bránu buzení; S₂₁ = b₂/a₁ je tedy přenos vpřed při 50 Ω zakončené bráně 2.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-16",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Které čtyři kalibrační etalony představuje zkratka SOLT při kalibraci VNA?",
        "options": [
          "Sweep, Offset, Limit, Trigger",
          "Short, Open, Load, Through",
          "Span, Output, Level, Time",
          "Source, Oscillator, Line, Termination"
        ],
        "correct": 1,
        "explanation": "SOLT znamená Short (zkrat, Γ = −1), Open (rozpojení, Γ = +1), Load (50 Ω zátěž, Γ = 0) a Through (přímé propojení bran, S₂₁ = 1).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Reflektometr TDR naměřil u kabelu s činitelem zkrácení VF = 0,66 odraz za Δt = 50 ns. V jaké vzdálenosti od začátku vedení se nachází porucha?",
        "options": [
          "≈ 19,8 m",
          "≈ 9,90 m",
          "≈ 15,0 m",
          "≈ 4,95 m"
        ],
        "correct": 3,
        "explanation": "Ze vztahu l = (VF · c · Δt) / 2 = (0,66 · 3·10⁸ · 50·10⁻⁹) / 2 ≈ 4,95 m.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 48,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Na jaký signál a hranu je nejvhodnější nastavit trigger logického analyzátoru pro spolehlivé zachycení začátku přenosu na sběrnici SPI?",
        "options": [
          "Přechod signálu CS (výběr obvodu) z 1 do 0",
          "Libovolná vzestupná hrana datové linky MISO",
          "Přechod signálu CS z 0 do 1 na konci rámce",
          "Trvale vysoká úroveň hodin SCLK"
        ],
        "correct": 0,
        "explanation": "Signál CS je aktivní v nule (nula značí probíhající přenos), proto trigger na sestupnou hranu CS (1 → 0) zachytí přesně začátek komunikace.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Voltmetr přepnutý do režimu AC změří u sinusového signálu kromě efektivní hodnoty střídavé složky také přidaný stejnosměrný offset.",
        "correct": false,
        "explanation": "Offset přidává stejnosměrnou (DC) složku, kterou voltmetr v režimu AC blokuje a neměří (měří jen U_RMS = U_m / √2).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-20",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Zmenšení šířky video filtru VBW na spektrálním analyzátoru zlepší kmitočtové rozlišení dvou blízkých spektrálních čar a sníží úroveň šumového dna.",
        "correct": false,
        "explanation": "VBW pouze vyhlazuje zobrazenou křivku po detektoru (zklidňuje „trávu“ šumu); kmitočtové rozlišení i úroveň šumového dna určuje filtr RBW.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-21",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Spektrální analyzátor nemá vlastní budicí zdroj a měří obsah přivedeného signálu, zatímco obvodový analyzátor (VNA) si buzení vytváří sám a porovnává je s odezvou DUT.",
        "correct": true,
        "explanation": "Spektrální analyzátor odpovídá na otázku „Co je v signálu?“ (úrovně v dBm), kdežto VNA měří poměrovou odezvu obvodu vůči vlastnímu buzení.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-22",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Po provedení kalibrace SOLT na VNA můžeme podle potřeby přidat propojovací adaptér nebo vyměnit měřicí kabel, protože analyzátor si změnu sám dokoriguje.",
        "correct": false,
        "explanation": "Kalibrace platí výhradně pro daný rozsah, počet bodů, výkon a přesně tu fyzickou sestavu kabelů a adaptérů; jakákoli výměna či hrubé ohýbání kalibraci znehodnotí.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-23",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Na záznamu TDR se parazitní kapacita projeví krátkým poklesem napětí s návratem na původní úroveň, zatímco parazitní indukčnost způsobí krátký překmit s návratem.",
        "correct": true,
        "explanation": "Krátký pokles a návrat značí kapacitní nehomogenitu (dočasně nižší impedance), krátký překmit a návrat značí indukční nehomogenitu.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Osciloskop má méně kanálů (2–8) s vysokým svislým rozlišením (8–16 bitů) pro zkoumání integrity signálu, kdežto logický analyzátor nabízí desítky až stovky 1bitových kanálů pro protokoly a sekvence.",
        "correct": true,
        "explanation": "Přístroje se doplňují: osciloskop řeší analogový tvar, překmity a šum, logický analyzátor digitální časování, sběrnice a dlouhé záznamy (až Gvzorků).",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Přibližný vztah mezi potřebnou šířkou pásma BW a dobou náběhu hrany t_r zní: BW ≈ ___ / t_r.",
        "acceptedAnswers": [
          "0,35",
          "0.35"
        ],
        "displayAnswer": "0,35",
        "explanation": "Ze vztahu BW ≈ 0,35 / t_r vychází např. pro hranu t_r = 3,5 ns šířka pásma BW ≈ 100 MHz.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-26",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Nemodulovaná nosná vlna s přesným kmitočtem a výkonem z RF generátoru se označuje dvoupísmennou zkratkou ___ (z anglického continuous wave).",
        "acceptedAnswers": [
          "CW",
          "cw"
        ],
        "displayAnswer": "CW",
        "explanation": "CW (continuous wave) představuje základní nemodulovaný testovací RF signál.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-27",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Na displeji spektrálního analyzátoru se celková šířka zobrazeného kmitočtového rozsahu kolem středního kmitočtu Center označuje anglickým názvem ___.",
        "acceptedAnswers": [
          "Span",
          "span"
        ],
        "displayAnswer": "Span",
        "explanation": "Vodorovnou kmitočtovou osu nastavujeme buď pomocí Center a Span (šířka rozsahu), nebo krajními body Start a Stop.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-28",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pokud je činitel odrazu |Γ| = 0,1 (S₁₁ = −20 dB), činí poměr stojatých vln PSV (VSWR) na vedení ___.",
        "acceptedAnswers": [
          "1,22",
          "1.22"
        ],
        "displayAnswer": "1,22",
        "explanation": "Dosazením do PSV = (1 + |Γ|) / (1 − |Γ|) = 1,1 / 0,9 ≈ 1,22.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Režim logického analyzátoru, který čte logické hodnoty na vstupech pouze při zvolené hraně hodinového signálu měřeného systému (CLK), se nazývá ___ režim (state).",
        "acceptedAnswers": [
          "stavový",
          "stavovy",
          "state"
        ],
        "displayAnswer": "stavový",
        "explanation": "Stavový režim (state) používá hodiny samotného systému (CLK), a zachycuje tak přesně ta data, která systém skutečně přečetl.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-10-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Mezní kmitočet f_c (−3 dB) RC dolní propusti s odporem R = 2,2 kΩ a kondenzátorem C = 10 nF je přibližně ___ kHz (na dvě desetinná místa).",
        "acceptedAnswers": [
          "7,23",
          "7.23"
        ],
        "displayAnswer": "7,23",
        "explanation": "Výpočet podle kontrolní úlohy: f_c = 1 / (2·π·2 200·10⁻⁸) ≈ 7 234 Hz ≈ 7,23 kHz.",
        "ref": {
          "file": "10. Generování a analýza elektrických signálů.pdf",
          "page": 48,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-11",
    "num": 11,
    "code": "MT 11",
    "title": "Osciloskopy: klasifikace, princip, sondy a parametry",
    "shortTitle": "Osciloskopy",
    "sourceFiles": [
      "11. Osciloskopy.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "oscilloscope_chain",
    "estimatedMinutes": 35,
    "tags": [
      "osciloskop",
      "DSO a DPO",
      "aliasing",
      "vzorkování",
      "šířka pásma",
      "doba náběhu",
      "osciloskopické sondy",
      "kategorie CAT"
    ],
    "summary": {
      "overview": "Přednáška pokrývá principy analogových (CRT) i digitálních osciloskopů (DSO, DPO, MSO), problematiku vzorkování, aliasingu, ekvivalentního vzorkování, paměti, spouštění a FFT analýzy. Dále rozebírá vstupní obvody, šířku pásma, dobu náběhu a kompletní problematiku osciloskopických sond včetně kompenzace, kapacitního zatížení, indukčnosti zemnicího vodiče, bezpečnosti a kategorií měření CAT dle IEC 61010-031.",
      "sections": [
        {
          "heading": "Účel osciloskopu a klasifikace přístrojů",
          "bullets": [
            "**Zobrazení u(t) v čase**: Na rozdíl od multimetru, který ukáže jediné číslo (střední nebo efektivní hodnotu), osciloskop zobrazí celý průběh okamžitých hodnot u(t) v rastru obvykle 10 × 8 dílků (osa Y: napětí k_Y ve V/div, osa X: čas k_X v s/div).",
            "**Odečet základních veličin**: Ze stínítka či displeje odečteme mezivrcholové napětí U_pp = n_Y · k_Y a periodu T = n_X · k_X, dále tvar signálu, zákmity, rušení, jednorázové děje, střídu, zpoždění, fázový posun a dobu náběhu.",
            "**Přesnost amplitudy**: Osciloskop není určen pro přesné měření amplitudy — přesnost zesílení bývá v jednotkách procent, tedy výrazně horší než u multimetru; pomáhá však ověřit, zda je u signálu oprávněné použít průměrový voltmetr.",
            "**Dělení podle šířky pásma a rozlišení**: Výukové a nízkofrekvenční modely mají desítky MHz (laboratorní Agilent DSO3062A má 60 MHz), univerzální stovky MHz a špičkové přístroje až 110 GHz (Keysight UXR); rozlišení A/D převodníku bývá 8 bitů (256 úrovní) nebo dnes běžných 12 bitů (4 096 úrovní).",
            "**Dělení podle kanálů a konstrukce**: Běžné jsou 2 nebo 4 analogové kanály (až 8 u R&S MXO 5), MSO přidávají 8 až 16 logických kanálů (zapnuté kanály často sdílí vzorkovací rychlost f_s); konstrukčně rozlišujeme stolní, USB/modulární a ruční přístroje s izolovanými vstupy a kategorií CAT.",
            "**Historické milníky**: V roce 1897 vznikla Braunova obrazovka (CRT) a v roce 1947 model Tektronix 511 (10 MHz) se spouštěnou časovou základnou, který určil koncepci dalších osciloskopů."
          ],
          "table": {
            "caption": "Klasifikace osciloskopů podle principu činnosti",
            "headers": [
              "Typ",
              "Princip",
              "Typické použití"
            ],
            "rows": [
              [
                "Analogový (ART)",
                "Signál přímo elektrostaticky vychyluje paprsek CRT obrazovky",
                "Historický typ; dnes především výuka principu"
              ],
              [
                "Digitální s pamětí (DSO)",
                "Vzorkování signálu, A/D převod a záznam do akviziční paměti",
                "Univerzální laboratorní standard"
              ],
              [
                "DPO / rychlá akvizice",
                "DSO s obnovou až >4,5 mil. wfm/s; jas/barva vyjadřuje četnost",
                "Občasné jevy (glitche), modulované signály"
              ],
              [
                "Se smíšenými signály (MSO)",
                "Rozšíření DSO: analogové kanály + 8 až 16 logických kanálů",
                "Vestavěné systémy, dekódování sběrnic (I²C, SPI, UART, CAN)"
              ],
              [
                "Smíšené domény (MDO)",
                "Kombinace časové oblasti a spektra (FFT, vestavěný analyzátor)",
                "Rušení, RF technika, spínané napájecí zdroje"
              ],
              [
                "Vzorkovací (sampling)",
                "Ekvivalentní vzorkování pouze pro opakované signály",
                "Desítky GHz, telekomunikace (malý napěťový rozsah)"
              ],
              [
                "Ruční a USB osciloskopy",
                "Bateriové napájení a izolované vstupy / PC jako displej",
                "Servis v terénu, měření na síti, levná měření"
              ]
            ]
          }
        },
        {
          "heading": "Analogový osciloskop (CRT), režim X-Y a spouštění",
          "bullets": [
            "**Katodová trubice (CRT)**: Žhavená katoda K emituje elektrony, Wehneltův válec W řídí jas a anody A₁, A₂ paprsek urychlují a fokusují na stínítko s luminoforem (díky dosvitu vidíme periodický signál jako stálý obraz).",
            "**Elektrostatické vychylování a citlivost**: Destičky Y vychylují paprsek svisle podle y = S · U_Y, kde citlivost S = (l · L) / (2 · d · U_a); vyšší urychlovací napětí U_a zvyšuje jas, ale snižuje citlivost S, proto je nutný zesilovač Y.",
            "**Tři signálové cesty analogového osciloskopu**: Vertikální kanál Y (kompenzovaný dělič, vazba DC/AC/GND, předzesilovač, zpožďovací vedení a koncový zesilovač Y), horizontální kanál X (spouštěcí obvod, generátor pily, zesilovač X) a osa Z (zatemnění paprsku při zpětném běhu pily).",
            "**Role zpožďovacího vedení**: Zpozdí signál v kanálu Y před destičkami Y, aby spouštěcí obvod a generátor pily stihly rozběhnout časovou základnu a zobrazila se i samotná hrana, která spouštění vyvolala.",
            "**Časová základna a režim X-Y**: Přímý běh pily posouvá paprsek rovnoměrně zleva doprava, zpětný běh je rychlý a zatemněný. V režimu X-Y se místo pily přivede na osu X druhý signál a vznikají Lissajousovy obrazce: fázový posun dvou sinusů stejné frekvence dá sin(φ) = y_0 / y_m a poměr frekvencí f_Y / f_X = n_X / n_Y (počty dotyků obrazce s vodorovnou a svislou tečnou).",
            "**Volně běžící vs. spouštěná časová základna**: Pokud pila běží s vlastní periodou bez vazby na signál, každý běh začne v jiné fázi a obraz ubíhá nebo tvoří nečitelnou směť. Spouštěná základna startuje pilu při průchodu signálu nastavenou úrovní se zvolenou strmostí (u DSO spouštění určuje polohu t = 0 v záznamu)."
          ],
          "callout": {
            "type": "exam",
            "title": "Lissajousovy obrazce a zpožďovací vedení",
            "text": "U zkoušky se často objevuje výpočet fázového posunu ze vztahu sin(φ) = y_0 / y_m a určení poměru frekvencí f_Y / f_X = n_X / n_Y (počet dotyků s vodorovnou tečnou n_X dělený počtem dotyků se svislou tečnou n_Y). Nezapomeňte ani na účel zpožďovacího vedení v kanálu Y: zviditelní spouštěcí hranu."
          }
        },
        {
          "heading": "Digitální osciloskopy (DSO, DPO, MSO), vzorkování a aliasing",
          "bullets": [
            "**Blokové schéma DSO**: Analogová vstupní část (dělič, vazba, zesilovač, antialiasingový AA filtr) předává signál A/D převodníku (vzorkuje s f_s řízenou hodinami), dále do akviziční paměti (délka N_záz), procesoru (digitální spouštění, měření, FFT) a na displej.",
            "**Co přináší digitalizace a moderní 12bitové MSO**: Záznam jednorázových dějů včetně pretriggeru, automatická měření, FFT, ukládání na USB a dálkové řízení příkazy SCPI (USB, LAN). Moderní osciloskopy řeší tři slabiny starších DSO: 12bitový ADC (4 096 úrovní, 16× jemnější než 8 bitů), rychlou akvizici (>4,5 mil. wfm/s u R&S MXO) a MSO (4 analogové + 16 logických kanálů s dekódováním sběrnic).",
            "**Vzorkování a aliasing**: Dle Nyquistovy podmínky (Shannonova–Kotělnikovova teorému) musí platit f_s > 2 · f_max. Při jejím porušení vzniká aliasing — složka o frekvenci f se zobrazí jako f_alias = |f − k · f_s| v intervalu ⟨0, f_s/2⟩ (např. 9 MHz při 10 MSa/s dá zdánlivý signál 1 MHz); alias ověříme změnou s/div.",
            "**Praktická doporučení pro vzorkovací rychlost a interpolaci**: Pro věrnou rekonstrukci pomocí interpolace sin(x)/x se vyžaduje f_s ≥ 2,5 · B, pro lineární interpolaci zhruba f_s ≈ 10 · B. Interpolace pouze doplňuje body (nepřidává informaci) a sin(x)/x při aliasingu vytváří falešné zákmity.",
            "**Reálný čas vs. ekvivalentní vzorkování (ETS)**: Vzorkování v reálném čase zachytí celý záznam z jednoho spuštění a je jediným způsobem pro jednorázové děje. ETS skládá obraz pouze opakovaného signálu z mnoha period: sekvenční SETS odebírá vzorky o k · Δt později po spuštění (pretrigger jen se zpožďovací linkou), náhodné RETS měří čas náhodných vzorků vůči spouštění (vidí i pretrigger); f_es = 1 / Δt (např. pro Δt = 10 ps je f_es = 100 GSa/s).",
            "**Paměť a délka záznamu**: Konečná paměť pojme N_záz bodů (pts), proto pro dobu záznamu T_záz = N_díl · k_X platí f_s = N_záz / T_záz. Maximální f_s z datového listu platí jen pro rychlé časové základny; při pomalé základně f_s klesá (např. 10 kpts při 1 ms/div a 10 dílcích dá T_záz = 10 ms a f_s = 1 MSa/s, takže signál 5 MHz bude aliasovaný)."
          ],
          "table": {
            "caption": "Srovnání analogového osciloskopu (ART), DSO a DPO",
            "headers": [
              "Vlastnost",
              "Analogový (ART)",
              "Digitální DSO",
              "Digitální DPO"
            ],
            "rows": [
              [
                "Zpracování signálu",
                "Přímo v reálném čase na stínítko",
                "Sériově: A/D → paměť → procesor",
                "Paralelně: digitální fosfor (databáze četnosti)"
              ],
              [
                "Obnovovací rychlost",
                "100 až 500 tis. průběhů/s, krátká slepá doba",
                "Stovky až tisíce průběhů/s (starší/levné)",
                ">125 000 wfm/s (levné) až >4,5 mil. wfm/s (špička)"
              ],
              [
                "Jednorázové děje",
                "Ne (zachytí jen díky dosvitu)",
                "Ano, s pretriggerem",
                "Ano, s pretriggerem"
              ],
              [
                "Riziko aliasingu",
                "Ne",
                "Ano (chybné nastavení = falešný signál)",
                "Ano"
              ],
              [
                "Četnost výskytu",
                "Jas stopy",
                "Ne",
                "Ano — jas nebo barva jako 3. rozměr"
              ],
              [
                "Měření a zpracování",
                "Rastr, kurzory",
                "Automatická měření, matematika, FFT",
                "Jako DSO + statistika výskytu"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Pozor na pokles f_s při pomalé časové základně!",
            "text": "I osciloskop se špičkovou vzorkovací rychlostí v řádu GSa/s při nastavení pomalé časové základny s/div sníží f_s podle vztahu f_s = N_záz / (N_díl · k_X). Pokud máte podezření na aliasing, změňte s/div — skutečný signál změní počet period na obrazovce úměrně, alias se chová nepředvídatelně."
          }
        },
        {
          "heading": "Vertikální rozlišení, spouštění, akvizice, slepá doba a FFT",
          "bullets": [
            "**Kvantování, rozlišení a ENOB**: Kvantizační krok je Q = E / 2^N = (8 · k_Y) / 2^N (pro 8 bitů a 1 V/div je rozsah obrazovky 8 V a Q ≈ 31 mV). Signál musí zabírat většinu výšky obrazovky (6–8 dílků); režim High-Res průměruje sousední vzorky (+0,5 bitu při každém zdvojnásobení počtu pro bílý šum za cenu nižší efektivní f_s). Efektivní počet bitů ENOB je vlivem šumu a zkreslení vždy nižší než nominální N a klesá s frekvencí.",
            "**Spouštění (trigger) a jeho režimy**: Určuje okamžik t = 0 v záznamu. Zdrojem je kanál, EXT nebo síť; nastavuje se úroveň a strmost (náběžná/sestupná), pretrigger a případně holdoff (pauza po spuštění pro ustálení složitých signálů). Režimy: Auto (kreslí i bez spuštění), Normal (jen po spuštění) a Single (jeden záznam a stop).",
            "**Režimy akvizice**: Sample (výchozí, jeden vzorek na interval), Peak detect (ukládá minimum a maximum z každého intervalu — zachytí úzké špičky i při pomalé s/div) a Average (průměr z M záznamů jen pro opakovaný synchronní signál, šum klesá s √M).",
            "**Slepá doba (dead time)**: Mezi pořízením záznamů přístroj data zpracovává a signál nevidí. Zachycený podíl času je R_wfm · T_záz: např. při 10 ns/div (T_záz = 100 ns) a obnovovací rychlosti 50 000 wfm/s vidí osciloskop signál jen 0,5 % času a 99,5 % času je slepý.",
            "**Kurzory a automatická měření**: Kurzory měří ručně ΔU a Δt (f = 1/Δt). Automatická měření vycházejí z ustálených úrovní V_top a V_base (dvě nejčastější úrovně z histogramu): V_pp = V_max − V_min (zahrnuje překmity a šum), V_amp = V_top − V_base, překmit = (V_max − V_top) / V_amp · 100 %; časové parametry (t_r, t_f na 10–90 %; t_+, t_−, střída D = t_+/T · 100 % a fáze φ = Δt/T · 360° na 50 %).",
            "**Spektrální analýza (FFT)**: Zobrazuje spektrum do f_s / 2 s frekvenčním rozlišením Δf = 1 / T_záz = f_s / N_záz (delší záznam dává jemnější rozlišení, např. T_záz = 10 ms → Δf = 100 Hz). Volba váhovacího okna: Hann (obecné použití), flat-top (přesná amplituda), obdélník (přechodové děje)."
          ]
        },
        {
          "heading": "Vstupní obvody, šířka pásma a doba náběhu",
          "bullets": [
            "**Vstupní impedance 1 MΩ vs. 50 Ω**: Vstup 1 MΩ ‖ C_in (10–20 pF) je univerzální vysokoimpedanční vstup pro sondy s malým zatížením obvodu. Vstup 50 Ω je přizpůsobený koaxiálnímu kabelu (bez odrazů při vf měřeních), ale zatěžuje zdroj a snese jen malé napětí (typicky jednotky V RMS).",
            "**Vazba vstupu DC / AC / GND**: DC přenáší celý signál včetně stejnosměrné složky; GND odpojí vstup a zobrazí nulovou úroveň. Vazba AC vloží sériový kondenzátor C_v, který s R_in tvoří horní propust o mezní frekvenci f_c = 1 / (2π · R_in · C_v) (pokles o 3 dB na f_c) — nízkofrekvenční obdélník se pak zobrazí se skloněnou střechou.",
            "**Šířka pásma B a chyba amplitudy**: Šířka pásma je frekvence, při níž sinusový signál poklesne o 3 dB (na 0,707násobek), tedy s chybou −29,3 %. Podle modelu 1. řádu (Gaussova odezva) A_r = 1 / √(1 + (f/B)²): pro f/B = 0,2 je chyba −1,9 %, pro 0,33 je −5,1 % a pro 0,5 je −10,6 %; proto volíme B ≥ 3–5× nejvyšší měřená frekvence.",
            "**Doba náběhu t_r a frekvence kolena f_knee**: Doba náběhu je čas vzestupu odezvy na ideální skok z 10 % na 90 %. Pro Gaussovu odezvu platí t_r ≈ 0,35 / B (maximálně plochá charakteristika má činitel 0,4–0,45). U digitálních signálů určuje potřebnou šířku pásma strmost hrany: f_knee ≈ 0,5 / t_r.",
            "**Skládání dob náběhu a výběr přístroje**: Měřená doba náběhu je vždy delší než skutečná: t_r,měř ≈ √(t_r,sig² + t_r,osc²), proto by osciloskop měl být 3–5× rychlejší než měřená hrana. Výběr v datovém listu postupuje od signálu: t_r → šířka pásma B → vzorkovací rychlost f_s (pozor na dělení mezi zapnuté kanály!) → délka záznamu."
          ],
          "table": {
            "caption": "Parametry osciloskopu v datovém listu (vstupní a střední třída)",
            "headers": [
              "Parametr",
              "Jednotka",
              "Typická hodnota",
              "Co ovlivňuje"
            ],
            "rows": [
              [
                "Šířka pásma B",
                "MHz",
                "50–500 MHz",
                "Maximální měřitelnou frekvenci a dobu náběhu t_r"
              ],
              [
                "Vzorkovací rychlost f_s",
                "GSa/s",
                "1–5 GSa/s (dělí se mezi kanály)",
                "Aliasing; se 4 kanály často klesá na polovinu"
              ],
              [
                "Délka záznamu N_záz",
                "pts",
                "10 kpts – stovky Mpts",
                "Udržení f_s při pomalé časové základně"
              ],
              [
                "Rozlišení N / ENOB",
                "bit",
                "8 nebo 12 (ENOB vždy < N)",
                "Kvantizační krok Q a skutečnou přesnost"
              ],
              [
                "Koeficient vychylování",
                "V/div",
                "1 mV/div – 10 V/div",
                "Nejmenší a největší měřitelný signál"
              ],
              [
                "Přesnost DC zesílení",
                "%",
                "±(1–3) % z plného rozsahu",
                "Chybu amplitudy (rozsah = 8 dílků × V/div)"
              ],
              [
                "Vstupní impedance",
                "MΩ ‖ pF",
                "1 MΩ ‖ 10–20 pF, příp. 50 Ω",
                "Zatížení měřeného obvodu a odrazy"
              ],
              [
                "Obnovovací rychlost",
                "wfm/s",
                "10⁵ – 4,5 · 10⁶",
                "Slepou dobu a šanci zachytit občasné glitche"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Šířka pásma vs. doba náběhu u digitálních signálů",
            "text": "Potřebnou šířku pásma B u digitálního signálu neurčuje jeho hodinová frekvence, ale strmost hrany t_r (f_knee ≈ 0,5 / t_r)! Pamatujte také, že při f = B je amplituda sinu menší o 29,3 % (−3 dB), a proto vždy volíme B ≥ 3–5× f_max."
          }
        },
        {
          "heading": "Osciloskopické sondy, kompenzace a zatížení obvodu",
          "bullets": [
            "**Sonda v měřicím řetězci**: Impedance sondy a vstupu Z_p = R_p ‖ C_p tvoří s vnitřním odporem zdroje R_s napěťový dělič U_měř = U_s · Z_p / (R_s + Z_p). Výsledek (šířku pásma i dobu náběhu) vždy určuje celý řetězec sonda + osciloskop.",
            "**Pasivní sonda 1:1 vs. 10:1**: Výchozí je sonda 10:1 (R_1 = 9 MΩ v hrotu + R_2 = 1 MΩ vstup = 10 MΩ, kapacita 10–15 pF, pásmo 100–500 MHz). Sonda 1:1 (1 MΩ, 50–100 pF kabel, pásmo ≈ 10 MHz) se hodí jen pro malé signály v mV při nízkých frekvencích. V menu osciloskopu musí být vždy nastaven odpovídající útlum sondy.",
            "**Kompenzace pasivní sondy 10:1**: Aby dělič přenášel všechny frekvence stejně (k = R_2 / (R_1 + R_2) = 0,1), musí platit R_1 · C_1 = R_2 · C_2. NF kompenzace se seřizuje trimrem v těle sondy na kalibrátoru (obdélník ≈ 1 kHz) na rovnou střechu po každém přepojení na jiný kanál či přístroj: podkompenzace zaobluje hrany, překompenzace vytváří překmit (HF kompenzace v konektoru se ladí jen výjimečně).",
            "**Zatížení kapacitou sondy**: Reaktance kapacity X_C = 1 / (2π · f · C_p) s frekvencí klesá — pro 10 pF je při 10 MHz přibližně 1,6 kΩ a při 100 MHz už jen ≈ 160 Ω. S odporem zdroje R_s tvoří C_p dolní propust s mezní frekvencí f_h = 1 / (2π · R_s · C_p) (pro 1 kΩ a 10 pF jen ≈ 16 MHz). Na vf proto zatěžuje obvod kapacita, nikoli odpor 10 MΩ.",
            "**Zemnicí vodič a parazitní rezonance**: Zemnicí vodič má indukčnost ≈ 1 nH/mm (15 cm krokosvorka má L ≈ 150 nH). S kapacitou hrotu C = 10 pF tvoří sériový LC obvod s rezonanční frekvencí f_r = 1 / (2π · √(L · C)) ≈ 130 MHz, což vyvolá falešné zákmity na hranách a smyčka navíc funguje jako anténa. Řešením je krátká zemnicí pružinka přímo u hrotu.",
            "**Aktivní, diferenciální a proudové sondy**: Aktivní sonda má FET zesilovač v hrotu (C_in < 1 pF → při 100 MHz X_C ≈ 1,6 kΩ, pásmo jednotky GHz, ale malý rozsah a citlivost na ESD). Diferenciální sonda měří U_d = U_+ − U_− plovoucích obvodů bez spojení se zemí PE (kvalitu udává CMRR = 20 · log₁₀(A_d / A_cm) dB; metoda CH1 − CH2 má nízký CMRR). Proudové sondy měří magnetické pole v mV/A: proudový transformátor (jen AC), Hallova sonda (DC i AC, před měřením vynulovat a provést degauss) a Rogowského cívka (vzduchové jádro, nesaturuje se, u(t) = M · di/dt → jen AC s integrátorem)."
          ],
          "callout": {
            "type": "warning",
            "title": "Zkrat přes ochranný vodič PE a falešné zákmity",
            "text": "Zemnicí svorka pasivní sondy je přes stínění kabelu a kostru osciloskopu pevně spojena s ochranným vodičem PE sítě! Připojení svorky na fázový nebo plovoucí potenciál způsobí zkrat přes PE — a ochranný vodič PE se NIKDY nesmí odpojovat. Dlouhý 15cm zemnicí vodič navíc při rychlých hranách rezonuje kolem 130 MHz a vytváří falešné zákmity."
          }
        },
        {
          "heading": "Postup měření v praxi, DSO3062A a kategorie CAT",
          "bullets": [
            "**Šest kroků správného měření**: (1) Připravit a zkompenzovat sondu 10:1 a nastavit 10× v menu; (2) zvolit vazbu (DC/AC), impedanci (1 MΩ / 50 Ω) a případně BW limit; (3) nastavit V/div tak, aby signál zabíral 6 až 8 dílků; (4) nastavit s/div na 2 až 5 period a hlídat na displeji f_s; (5) nastavit spouštění (zdroj, hrana, úroveň uprostřed, Normal/Auto); (6) měřit kurzory či automaticky a kontrolovat aliasing.",
            "**Laboratorní Agilent DSO3062A**: Přístroj má šířku pásma 60 MHz, 2 kanály, max. 1 GSa/s a 8bitový ADC. Při nastavení 500 µs/div (10 dílků = záznam 5 ms) klesá na stavovém řádku vzorkovací rychlost na 200 kSa/s (1 000 vzorků), což připomíná nutnost hlídat f_s.",
            "**Kategorie měření CAT dle IEC 61010-031**: Rozhoduje místo měření a energie přechodového jevu, nikoli jen jmenovité napětí — CAT II 1000 V nerovná se CAT III 1000 V. Stolní osciloskopy bývají jen CAT I/II; na síťovou instalaci (CAT III) je nutná diferenciální sonda s CAT III a vždy platí nejnižší kategorie CAT z celého řetězce (osciloskop, sonda, hroty, kabely).",
            "**Šest typických chyb v praxi**: Odpojení PE, připojení zemnicí svorky na jiný potenciál než zem, podcenění kategorie CAT, neshodné nastavení útlumu v menu nebo nekompenzovaná sonda, aliasing při pomalé časové základně a použití AC vazby u nízkofrekvenčního obdélníku (způsobí šikmou střechu)."
          ],
          "table": {
            "caption": "Kategorie měření CAT podle normy IEC 61010-031",
            "headers": [
              "Kategorie",
              "Místo měření",
              "Příklad"
            ],
            "rows": [
              [
                "CAT I (dnes bez kategorie)",
                "Obvody nepřipojené k rozvodné síti",
                "Elektronika za oddělovacím zdrojem"
              ],
              [
                "CAT II",
                "Zařízení připojená do zásuvky",
                "Spotřebiče, stolní napájecí zdroje"
              ],
              [
                "CAT III",
                "Pevná instalace budovy",
                "Rozvaděče, motory, frekvenční měniče"
              ],
              [
                "CAT IV",
                "Přívod instalace",
                "Elektroměr, venkovní vedení"
              ]
            ]
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "Osciloskop zobrazuje okamžitý průběh u(t) (rastr 10 × 8 dílků); přesnost napětí je jen ±(1–3) % z plného rozsahu, proto pro přesnou amplitudu nenahrazuje multimetr.",
        "Pro věrné měření volte šířku pásma B ≥ 3–5× f_max (při f = B je pokles −3 dB, tj. −29,3 %); u digitálních signálů určuje B strmost hrany (t_r ≈ 0,35 / B, f_knee ≈ 0,5 / t_r).",
        "Nyquistova podmínka f_s > 2 · f_max (prakticky ≥ 2,5 · B pro sin(x)/x); při pomalé časové základně s/div f_s klesá (f_s = N_záz / T_záz) a hrozí aliasing.",
        "Výchozí sonda je pasivní 10:1 (10 MΩ ‖ 10–15 pF); musí se nastavit 10× v menu a vykompenzovat na kalibrátoru (R₁·C₁ = R₂·C₂ → rovná střecha obdélníku).",
        "Na vysokých frekvencích zatěžuje obvod kapacita sondy (10 pF při 100 MHz ≈ 160 Ω), dlouhý zemnicí vodič (≈ 1 nH/mm) rezonuje kolem 130 MHz — použijte zemnicí pružinku nebo aktivní sondu (< 1 pF).",
        "Zemnicí svorka pasivní sondy je spojena s PE! Plovoucí napětí měřte diferenciální sondou, PE nikdy neodpojujte a respektujte nejnižší kategorii CAT z celého řetězce."
      ],
      "keyNumbers": [
        {
          "label": "Rastr obrazovky",
          "value": "10 × 8 dílků",
          "note": "10 vodorovných (s/div), 8 svislých (V/div); signál roztáhnout na 6–8 dílků"
        },
        {
          "label": "Chyba při f = B",
          "value": "−29,3 % (−3 dB)",
          "note": "Pokles amplitudy na 0,707; proto volíme B ≥ 3–5× nejvyšší frekvence"
        },
        {
          "label": "Rozlišení 8 vs. 12 bitů",
          "value": "256 vs. 4 096 úrovní",
          "note": "12bitový ADC má 16× jemnější kvantizační krok Q"
        },
        {
          "label": "Přesnost DC zesílení",
          "value": "±(1–3) % z plného rozsahu",
          "note": "Plný rozsah = 8 dílků × V/div; horší než multimetr"
        },
        {
          "label": "Vstupní impedance DSO",
          "value": "1 MΩ ‖ 10–20 pF / 50 Ω",
          "note": "50 Ω pro vf koaxiál bez odrazů, ale snese jen jednotky V RMS"
        },
        {
          "label": "Pasivní sonda 10:1",
          "value": "10 MΩ ‖ 10–15 pF",
          "note": "Pásmo 100–500 MHz; sonda 1:1 má 1 MΩ ‖ 50–100 pF a ≈ 10 MHz"
        },
        {
          "label": "Indukčnost zemnicího vodiče",
          "value": "≈ 1 nH/mm",
          "note": "15 cm vodič (150 nH) s 10 pF rezonuje na f_r ≈ 130 MHz"
        },
        {
          "label": "Aktivní sonda (FET)",
          "value": "C_in < 1 pF",
          "note": "Reaktance při 100 MHz ≈ 1,6 kΩ (10× větší než pasivní 10 pF)"
        },
        {
          "label": "Obnovovací rychlost DPO",
          "value": ">125 tis. až >4,5 mil. wfm/s",
          "note": "Snižuje slepou dobu a zvyšuje šanci zachytit vzácný glitch"
        }
      ],
      "formulas": [
        {
          "name": "Nyquistova podmínka a frekvence aliasu",
          "formula": "f_s > 2 · f_max ;  f_alias = |f − k · f_s|",
          "units": "Hz",
          "note": "Celé číslo k se volí tak, aby f_alias leželo v intervalu ⟨0, f_s/2⟩.",
          "symbols": [
            {
              "sym": "f_s",
              "meaning": "vzorkovací frekvence",
              "unit": "Hz (Sa/s)"
            },
            {
              "sym": "f_max",
              "meaning": "nejvyšší frekvenční složka signálu",
              "unit": "Hz"
            },
            {
              "sym": "f_alias",
              "meaning": "zdánlivá frekvence aliasovaného signálu",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Doba záznamu a vzorkovací rychlost z paměti",
          "formula": "T_záz = N_záz / f_s = N_díl · k_X",
          "units": "s",
          "note": "Při pomalé časové základně k_X a pevné paměti N_záz musí osciloskop snížit f_s.",
          "symbols": [
            {
              "sym": "T_záz",
              "meaning": "celková doba záznamu",
              "unit": "s"
            },
            {
              "sym": "N_záz",
              "meaning": "délka záznamu v paměti",
              "unit": "pts (vzorků)"
            },
            {
              "sym": "N_díl",
              "meaning": "počet vodorovných dílků rastru (obvykle 10)",
              "unit": "div"
            },
            {
              "sym": "k_X",
              "meaning": "nastavení časové základny",
              "unit": "s/div"
            }
          ]
        },
        {
          "name": "Poměrná amplituda a doba náběhu (Gaussův model)",
          "formula": "A_r = 1 / √(1 + (f / B)²) ;  t_r ≈ 0,35 / B",
          "units": "− ; s",
          "note": "Pro maximálně plochou odezvu je činitel 0,4–0,45. U digitální hrany f_knee ≈ 0,5 / t_r.",
          "symbols": [
            {
              "sym": "A_r",
              "meaning": "poměrná amplituda odezvy",
              "unit": "−"
            },
            {
              "sym": "f",
              "meaning": "frekvence sinusového signálu",
              "unit": "Hz"
            },
            {
              "sym": "B",
              "meaning": "šířka pásma osciloskopu (−3 dB)",
              "unit": "Hz"
            },
            {
              "sym": "t_r",
              "meaning": "doba náběhu z 10 % na 90 %",
              "unit": "s"
            }
          ]
        },
        {
          "name": "Celková měřená doba náběhu",
          "formula": "t_r,měř ≈ √(t_r,sig² + t_r,osc²)",
          "units": "s",
          "note": "Osciloskop by měl být 3–5× rychlejší než měřená hrana signálu.",
          "symbols": [
            {
              "sym": "t_r,měř",
              "meaning": "doba náběhu zobrazená osciloskopem",
              "unit": "s"
            },
            {
              "sym": "t_r,sig",
              "meaning": "skutečná doba náběhu signálu",
              "unit": "s"
            },
            {
              "sym": "t_r,osc",
              "meaning": "doba náběhu osciloskopu (příp. řetězce se sondou)",
              "unit": "s"
            }
          ]
        },
        {
          "name": "Kvantizační krok ADC a frekvenční rozlišení FFT",
          "formula": "Q = (8 · k_Y) / 2^N ;  Δf = 1 / T_záz = f_s / N_záz",
          "units": "V ; Hz",
          "note": "Kvantizační krok platí pro rastr s 8 svislými dílky.",
          "symbols": [
            {
              "sym": "Q",
              "meaning": "kvantizační krok A/D převodníku",
              "unit": "V"
            },
            {
              "sym": "k_Y",
              "meaning": "vertikální měřítko",
              "unit": "V/div"
            },
            {
              "sym": "N",
              "meaning": "rozlišení A/D převodníku",
              "unit": "bit"
            },
            {
              "sym": "Δf",
              "meaning": "frekvenční rozlišení spektra FFT",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Kompenzace pasivní sondy 10:1",
          "formula": "R₁ · C₁ = R₂ · C₂ ;  k = R₂ / (R₁ + R₂)",
          "units": "s ; −",
          "note": "R₁ = 9 MΩ v hrotu, R₂ = 1 MΩ vstup osciloskopu → k = 0,1.",
          "symbols": [
            {
              "sym": "R₁, C₁",
              "meaning": "odpor a kapacita v hrotu sondy",
              "unit": "Ω, F"
            },
            {
              "sym": "R₂, C₂",
              "meaning": "vstupní odpor a kapacita osciloskopu s kabelem a trimrem",
              "unit": "Ω, F"
            },
            {
              "sym": "k",
              "meaning": "přenos napěťového děliče sondy",
              "unit": "−"
            }
          ]
        },
        {
          "name": "Rezonance zemnicího vodiče a reaktance kapacity sondy",
          "formula": "f_r = 1 / (2π · √(L · C)) ;  X_C = 1 / (2π · f · C_p)",
          "units": "Hz ; Ω",
          "note": "Indukčnost L ≈ 1 nH/mm délky zemnicího vodiče; s C_p tvoří parazitní LC obvod.",
          "symbols": [
            {
              "sym": "f_r",
              "meaning": "rezonanční frekvence zemnicí smyčky",
              "unit": "Hz"
            },
            {
              "sym": "L",
              "meaning": "indukčnost zemnicího vodiče",
              "unit": "H"
            },
            {
              "sym": "C, C_p",
              "meaning": "vstupní kapacita hrotu sondy",
              "unit": "F"
            },
            {
              "sym": "X_C",
              "meaning": "kapacitní reaktance sondy",
              "unit": "Ω"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Pravidlo 3–5×**: Šířka pásma B má být 3–5× vyšší než f_max signálu a osciloskop má být 3–5× rychlejší než měřená hrana t_r.",
        "**Střecha u kompenzace 10:1**: Podkompenzovaná sonda hrany „podkopne“ (zaoblí dolů), překompenzovaná je „přestřelí“ (udělá překmit nahoru), správná dá rovnou střechu.",
        "**Nejnižší CAT a pevné PE**: Bezpečnostní řetězec je silný jako jeho nejslabší CAT článek a ochranný vodič PE na kostře osciloskopu nikdy neodpojujeme.",
        "**1 nH na 1 mm**: Každý milimetr zemnicího vodiče přidá zhruba 1 nH indukčnosti — proto dlouhá krokosvorka zvoní a na rychlé hrany patří pružinka."
      ],
      "quickCompare": {
        "caption": "Rychlá volba osciloskopické sondy podle měřené úlohy",
        "headers": [
          "Měřená úloha",
          "Doporučená sonda",
          "Klíčový důvod a omezení"
        ],
        "rows": [
          [
            "Běžné signály do ≈ 100 MHz",
            "Pasivní 10:1",
            "Výchozí volba: 10 MΩ ‖ 10–15 pF, B až stovky MHz, vyžaduje kompenzaci"
          ],
          [
            "Malé signály (mV), nízké f",
            "Pasivní 1:1",
            "Bez útlumu (malý šum), ale 50–100 pF a pásmo jen ≈ 10 MHz"
          ],
          [
            "Rychlé hrany, vysokoimpedanční uzly",
            "Aktivní (FET)",
            "C_in < 1 pF, pásmo až GHz; ale malý napěťový rozsah a citlivost na ESD"
          ],
          [
            "Plovoucí napětí, síťové obvody",
            "Diferenciální (HV)",
            "Měří U_+ − U_− bez vazby k zemi, potlačuje souhlasné napětí (CMRR)"
          ],
          [
            "Vysoké napětí proti zemi",
            "Pasivní 100:1 / 1000:1",
            "Rozsah v kV; nutno hlídat kategorii CAT (CAT II ≠ CAT III) a zem na PE"
          ],
          [
            "Měření proudu bez rozpojení",
            "Hallova / Rogowského cívka",
            "Hallova měří DC i AC (nutný degauss); Rogowski jen AC s integrátorem (velké proudy)"
          ],
          [
            "VF signály v 50Ω systému",
            "Vstup 50 Ω / odporová sonda",
            "Impedanční přizpůsobení bez odrazů; max. jednotky V RMS"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-11-oq-1",
        "difficulty": "zaklad",
        "question": "Proč se osciloskop nehodí pro přesné měření amplitudy napětí a jakým pravidlem tento nedostatek v praxi zmírňujeme?",
        "hint": "Zamyslete se nad udáváním přesnosti DC zesílení a využitím rozsahu A/D převodníku.",
        "answer": "Přesnost vertikálního zesílení osciloskopu se pohybuje typicky v rozmezí ±(1–3) % z plného rozsahu obrazovky (tj. 8 dílků × V/div), což je výrazně horší než u digitálního multimetru. Rozlišení A/D převodníku (8 nebo 12 bitů) se navíc dělí mezi celou výšku rastru, takže malý signál využije jen zlomek kvantizačních úrovní a ztratí detaily. V praxi proto nastavujeme koeficient vychylování V/div tak, aby signál zabíral 6 až 8 dílků výšky obrazovky (většinu rozsahu ADC bez oříznutí), a pro přesné měření efektivní či stejnosměrné hodnoty volíme multimetr.",
        "keyTerms": [
          "přesnost DC zesílení",
          "plný rozsah",
          "kvantizační krok",
          "V/div"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-2",
        "difficulty": "zkouska",
        "question": "Vysvětlete funkci tří signálových cest v analogovém osciloskopu (CRT) a uveďte význam zpožďovacího vedení.",
        "hint": "Rozlišujte kanál Y, kanál X a osu Z.",
        "answer": "V analogovém osciloskopu prochází signál třemi cestami: vertikální kanál Y (vstupní dělič, vazba DC/AC/GND, předzesilovač, zpožďovací vedení a koncový zesilovač Y) vychyluje elektronový paprsek svisle úměrně měřenému napětí. Horizontální kanál X obsahuje spouštěcí obvod, generátor pily a zesilovač X, které vytvářejí časovou osu. Osa Z zatemňuje paprsek během rychlého zpětného běhu pily zprava doleva, aby návrat nebyl na stínítku vidět. Zpožďovací vedení v kanálu Y mírně pozdrží příchod měřeného signálu na vychylovací destičky Y, takže se spouštěcí obvod a pila stihnou rozběhnout a zobrazí se i samotná náběžná či sestupná hrana, která spouštění vyvolala.",
        "keyTerms": [
          "kanál Y",
          "kanál X",
          "osa Z",
          "zpožďovací vedení",
          "generátor pily"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-3",
        "difficulty": "zkouska",
        "question": "Jak vzniká aliasing u digitálního osciloskopu, proč může nastat i u přístroje se vzorkovací rychlostí v řádu GSa/s a jak jej při měření odhalíte?",
        "hint": "Vzpomeňte si na vztah mezi pamětí, časovou základnou a Nyquistovou podmínkou.",
        "answer": "Aliasing vzniká při porušení Nyquistovy podmínky f_s > 2 · f_max: frekvenční složka f se pak zobrazí jako zdánlivý signál o frekvenci f_alias = |f − k · f_s| v pásmu 0 až f_s/2, který vypadá věrohodně. U DSO je však velikost akviziční paměti N_záz konečná, takže při nastavení pomalé časové základny s/div musí přístroj snížit vzorkovací rychlost podle vztahu f_s = N_záz / (N_díl · k_X) hluboko pod své katalogové maximum. Přítomnost aliasu odhalíme změnou časové základny s/div: u skutečného signálu se počet zobrazených period změní úměrně nastavení, zatímco alias se chová nepředvídatelně (a na displeji lze zkontrolovat aktuální f_s).",
        "keyTerms": [
          "aliasing",
          "Nyquistova podmínka",
          "délka záznamu",
          "časová základna"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-4",
        "difficulty": "zaklad",
        "question": "Jaký je rozdíl mezi vzorkováním v reálném čase a ekvivalentním vzorkováním (SETS a RETS)?",
        "hint": "Zaměřte se na typ měřeného signálu a možnost zobrazení pretriggeru.",
        "answer": "Vzorkování v reálném čase pořídí celý záznam z jednoho spuštění a je jediným způsobem pro zachycení jednorázových dějů; je však omezeno maximální rychlostí A/D převodníku. Ekvivalentní vzorkování (ETS) skládá obraz z mnoha period, a funguje proto výhradně pro opakované signály. Sekvenční varianta SETS odebírá vzorky vždy o krok k · Δt později po spuštění (pretrigger vyžaduje zpožďovací linku), zatímco náhodná varianta RETS vzorkuje v náhodných okamžicích, přesně změří jejich čas vůči spouštění a dokáže zobrazit i děj před spuštěním (pretrigger).",
        "keyTerms": [
          "reálný čas",
          "ekvivalentní vzorkování",
          "SETS",
          "RETS",
          "pretrigger"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-5",
        "difficulty": "zkouska",
        "question": "Co znamená pojem slepá doba osciloskopu a jak ji řeší moderní přístroje typu DPO?",
        "hint": "Uveďte vzorec pro zachycený podíl času a princip digitálního fosforu.",
        "answer": "Slepá doba je časový interval mezi dvěma po sobě jdoucími akvizicemi, kdy digitální osciloskop ukládá a zpracovává data z paměti a vstupní signál vůbec nesleduje. Zachycený podíl času je dán součinem obnovovací rychlosti a doby záznamu (R_wfm · T_záz), takže pomalý DSO může být slepý i více než 99 % času a vzácný glitch přehlédne. Přístroje DPO a moderní osciloskopy s rychlou akvizicí zpracovávají data paralelně s využitím digitálního fosforu (databáze četnosti výskytu zobrazované jasem nebo barvou) a dosahují obnovovacích rychlostí přes 125 000 až >4,5 mil. wfm/s, čímž slepou dobu drasticky zkracují.",
        "keyTerms": [
          "slepá doba",
          "obnovovací rychlost",
          "DPO",
          "digitální fosfor"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-6",
        "difficulty": "chytak",
        "question": "Potřebujete změřit dobu náběhu hrany digitálního signálu o taktovací frekvenci 10 MHz, přičemž hrany mají dobu náběhu t_r,sig = 2 ns. Stačí osciloskop se šířkou pásma 50 MHz? Odpověď zdůvodněte výpočtem.",
        "hint": "U digitálního signálu nerozhoduje taktovací frekvence, ale strmost hrany a f_knee.",
        "answer": "Osciloskop se šířkou pásma 50 MHz zdaleka nestačí. U digitálních signálů neurčuje potřebnou šířku pásma hodinová frekvence (10 MHz), ale strmost hrany: nejvyšší významná frekvence hrany je f_knee ≈ 0,5 / t_r,sig = 0,5 / 2 ns = 250 MHz. Navíc vlastní doba náběhu 50MHz osciloskopu je t_r,osc ≈ 0,35 / 50 MHz = 7 ns, takže naměřená doba náběhu by byla t_r,měř ≈ √(2² + 7²) ≈ 7,28 ns místo skutečných 2 ns. Pro věrné měření má být osciloskop 3–5× rychlejší než hrana (t_r,osc ≤ 0,4–0,67 ns, tedy B v řádu stovek MHz až nad 500 MHz).",
        "keyTerms": [
          "doba náběhu",
          "šířka pásma",
          "f_knee",
          "strmost hrany"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-7",
        "difficulty": "zkouska",
        "question": "Jak se provádí nízkofrekvenční kompenzace pasivní sondy 10:1 a jak se na obrazovce projeví nesprávné nastavení?",
        "hint": "Uveďte podmínku časových konstant větví děliče a zdroj zkušebního signálu.",
        "answer": "Kompenzace pasivní sondy 10:1 vyrovnává časové konstanty větve v hrotu sondy (R₁ = 9 MΩ ‖ C₁) a vstupní větve osciloskopu včetně kabelu a trimru (R₂ = 1 MΩ ‖ C₂), aby platila podmínka R₁ · C₁ = R₂ · C₂ a přenos děliče k = 0,1 byl kmitočtově nezávislý. Hrot sondy připojíme na vestavěný kalibrátor osciloskopu (obdélník ≈ 1 kHz) a kompenzačním trimrem nastavíme dokonale rovnou střechu impulzu. Podkompenzovaná sonda hrany zaobluje, zatímco překompenzovaná sonda vytváří na hraně překmit; kontrolu je nutné provést po každém přepojení na jiný kanál nebo přístroj.",
        "keyTerms": [
          "kompenzace sondy",
          "časová konstanta",
          "kalibrátor",
          "podkompenzace",
          "překompenzace"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-8",
        "difficulty": "zkouska",
        "question": "Proč na vysokých frekvencích nestačí pasivní sonda 10:1 se vstupním odporem 10 MΩ, i když odpor zdroje R_s je jen 1 kΩ, a jakou sondu zvolit místo ní?",
        "hint": "Spočítejte vliv vstupní kapacity sondy C_p = 10 pF na reaktanci a mezní frekvenci dolní propusti.",
        "answer": "S rostoucí frekvencí klesá kapacitní reaktance vstupní kapacity sondy podle vztahu X_C = 1 / (2π · f · C_p), takže u pasivní sondy s C_p = 10 pF činí při 10 MHz už jen ≈ 1,6 kΩ a při 100 MHz pouhých ≈ 160 Ω — odpor 10 MΩ tedy přestává hrát roli. Navíc tato kapacita tvoří s výstupním odporem zdroje R_s = 1 kΩ dolní propust o mezní frekvenci f_h = 1 / (2π · R_s · C_p) ≈ 16 MHz, což je hluboko pod deklarovanou šířkou pásma sondy. Pro rychlé hrany a vysokoimpedanční uzly proto používáme aktivní sondu s FET zesilovačem v hrotu, která má C_in < 1 pF (10× větší reaktanci).",
        "keyTerms": [
          "kapacitní reaktance",
          "dolní propust",
          "zatížení obvodu",
          "aktivní sonda"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-9",
        "difficulty": "chytak",
        "question": "Proč při měření síťového nebo plovoucího napětí nesmíte připojit zemnicí svorku pasivní sondy na fázový či jiný než zemní potenciál a proč je nepřípustné odpojit ochranný vodič PE osciloskopu?",
        "hint": "Zaměřte se na vnitřní propojení stínění sondy a na důsledky obou chyb.",
        "answer": "Zemnicí svorka pasivní sondy je přes stínění koaxiálního kabelu a kovovou kostru stolního osciloskopu vodivě spojena s ochranným vodičem PE rozvodné sítě. Připojení svorky na bod s jiným než nulovým potenciálem (např. na fázi) tak vyvolá přímý zkrat přes vodič PE a může poškodit obvod i přístroj. Odpojení ochranného vodiče PE (odpojovacím adaptérem) je životně nebezpečné, protože kostra osciloskopu i stínění všech připojených sond se dostanou na měřené nebezpečné napětí. Plovoucí napětí proto měříme diferenciální sondou nebo osciloskopem s galvanicky izolovanými vstupy.",
        "keyTerms": [
          "ochranný vodič PE",
          "zemnicí svorka",
          "diferenciální sonda",
          "plovoucí napětí"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-oq-10",
        "difficulty": "zaklad",
        "question": "Porovnejte tři typy proudových sond (proudový transformátor, Hallova sonda, Rogowského cívka) z hlediska principu a schopnosti měřit stejnosměrný proud.",
        "hint": "Která sonda vyžaduje odmagnetování a která externí integrátor?",
        "answer": "Proudový transformátor je pasivní sonda s vinutím na feritovém jádře, která měří pouze střídavý proud (AC) a pod dolní mezní frekvencí její výstup klesá. Hallova sonda kombinuje Hallův senzor (pro DC a nízké frekvence) s vestavěným transformátorem (pro vyšší frekvence do desítek až stovek MHz), takže měří DC i AC, ale před měřením ji musíme vynulovat a odmagnetovat (degauss). Rogowského cívka je ohebná cívka se vzduchovým jádrem, která se nesaturuje a hodí se pro velké střídavé proudy; protože indukuje napětí u(t) = M · di/dt, vyžaduje integrátor a stejnosměrný proud DC neměří.",
        "keyTerms": [
          "proudový transformátor",
          "Hallova sonda",
          "Rogowského cívka",
          "degauss",
          "integrátor"
        ],
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 37,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-11-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaký je obvyklý počet dílků rastru osciloskopu (vodorovně × svisle)?",
        "options": [
          "10 × 8 dílků",
          "8 × 10 dílků",
          "12 × 8 dílků",
          "10 × 10 dílků"
        ],
        "correct": 0,
        "explanation": "Rastr osciloskopu má obvykle 10 vodorovných dílků (osa X, čas v s/div) a 8 svislých dílků (osa Y, napětí ve V/div).",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 3,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Který typ osciloskopu kombinuje analogové kanály s 8 až 16 logickými kanály a umožňuje dekódování sběrnic (I²C, SPI, UART, CAN)?",
        "options": [
          "ART (analogový osciloskop)",
          "MSO (Mixed Signal Oscilloscope)",
          "Vzorkovací (sampling) osciloskop",
          "DPO bez digitálních vstupů"
        ],
        "correct": 1,
        "explanation": "MSO (osciloskop se smíšenými signály) rozšiřuje DSO o 8 až 16 logických kanálů a dekódování digitálních sběrnic.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-3",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se změní jas a citlivost S klasické CRT obrazovky analogového osciloskopu při zvýšení urychlovacího napětí U_a?",
        "options": [
          "Jas i citlivost S se zvýší",
          "Jas klesne a citlivost S se zvýší",
          "Jas se zvýší, ale citlivost S se sníží",
          "Urychlovací napětí U_a na citlivost S nemá vliv"
        ],
        "correct": 2,
        "explanation": "Podle vztahu S = (l · L) / (2 · d · U_a) vyšší urychlovací napětí U_a zvyšuje jas stopy, ale nepřímo úměrně snižuje vychylovací citlivost S.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je hlavní účel zpožďovacího vedení v kanálu Y analogového osciloskopu?",
        "options": [
          "Umožnit zobrazení i samotné hrany signálu, která spuštění vyvolala",
          "Potlačit zpětný běh paprsku pily",
          "Zvýšit urychlovací napětí obrazovky",
          "Oddělit stejnosměrnou složku signálu (vazba AC)"
        ],
        "correct": 0,
        "explanation": "Zpožďovací vedení zpozdí signál před koncovým zesilovačem Y, aby se spouštěcí obvod a pila stihly rozběhnout a zobrazila se i spouštěcí hrana.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 7,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-5",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V režimu X-Y přivedeme dva sinusové signály stejné frekvence a získáme elipsu s maximální výchylkou y_m = 4 dílky a průsečíkem s osou Y v bodě y_0 = 2 dílky. Jaký je fázový posun φ?",
        "options": [
          "0°",
          "45°",
          "60°",
          "30°"
        ],
        "correct": 3,
        "explanation": "Ze vztahu sin(φ) = y_0 / y_m = 2 / 4 = 0,5 vychází fázový posun φ = 30°.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-6",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Vzorkujeme-li sinusový signál o frekvenci f = 9 MHz vzorkovací frekvencí f_s = 10 MSa/s, jakou zdánlivou frekvenci (alias) zobrazí digitální osciloskop?",
        "options": [
          "1 MHz",
          "9 MHz",
          "4,5 MHz",
          "19 MHz"
        ],
        "correct": 0,
        "explanation": "Nyquistova podmínka je porušena (10 MSa/s není > 18 MHz); f_alias = |f − k · f_s| = |9 − 1 · 10| MHz = 1 MHz.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou minimální vzorkovací rychlost f_s doporučuje přednáška v praxi při použití rekonstrukční interpolace sin(x)/x?",
        "options": [
          "f_s ≥ 1,2 · B",
          "Stačí f_s = B",
          "f_s ≥ 20 · B",
          "f_s ≥ 2,5 · B"
        ],
        "correct": 3,
        "explanation": "Prakticky se pro interpolaci sin(x)/x vyžaduje f_s ≥ 2,5 · B (zatímco pro lineární interpolaci zhruba 10 · B).",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je hlavní rozdíl mezi sekvenčním (SETS) a náhodným (RETS) ekvivalentním vzorkováním?",
        "options": [
          "SETS funguje i pro jednorázové děje, RETS jen pro periodické",
          "RETS dokáže bez zpožďovací linky zobrazit pretrigger a měří čas náhodných vzorků vůči spouštění",
          "SETS má vždy nižší ekvivalentní vzorkovací frekvenci než reálný čas",
          "RETS nepotřebuje spouštění (trigger)"
        ],
        "correct": 1,
        "explanation": "RETS vzorkuje v náhodných okamžicích a měří jejich čas vůči spouštění, takže na rozdíl od SETS vidí i děj před spuštěním (pretrigger) bez zpožďovací linky.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-9",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Osciloskop má pevnou délku záznamu N_záz = 10 kpts (10 000 vzorků) a 10 vodorovných dílků. Jaká bude vzorkovací rychlost f_s při nastavení časové základny na 1 ms/div?",
        "options": [
          "1 GSa/s",
          "10 MSa/s",
          "1 MSa/s",
          "100 kSa/s"
        ],
        "correct": 2,
        "explanation": "Celková doba záznamu je T_záz = 10 dílků × 1 ms/div = 10 ms. Vzorkovací rychlost je pak f_s = N_záz / T_záz = 10 000 / 0,01 s = 1 MSa/s.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-10",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kolik kvantizačních úrovní rozliší 12bitový A/D převodník oproti 8bitovému?",
        "options": [
          "1 024 úrovní (4× jemnější)",
          "4 096 úrovní (16× jemnější než 256 úrovní u 8 bitů)",
          "2 048 úrovní (8× jemnější)",
          "65 536 úrovní (256× jemnější)"
        ],
        "correct": 1,
        "explanation": "2¹² = 4 096 úrovní, což je oproti 2⁸ = 256 úrovním 16× jemnější kvantizační krok.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který režim akvizice slouží k zachycení úzkých napěťových špiček (glitchů) i při pomalé časové základně s/div?",
        "options": [
          "Sample",
          "Average",
          "High-Res",
          "Peak detect"
        ],
        "correct": 3,
        "explanation": "Režim Peak detect ukládá minimální a maximální hodnotu z každého vzorkovacího intervalu, takže zachytí úzké špičky i při pomalé časové základně.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaké frekvenční rozlišení Δf získáme u spektrální analýzy FFT při celkové době záznamu T_záz = 10 ms?",
        "options": [
          "10 Hz",
          "100 Hz",
          "1 kHz",
          "Závisí pouze na počtu kanálů"
        ],
        "correct": 1,
        "explanation": "Frekvenční rozlišení spektra je Δf = 1 / T_záz = 1 / 0,01 s = 100 Hz.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-13",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou chybu amplitudy vykazuje osciloskop (model 1. řádu) při měření sinusového signálu o frekvenci rovné přesně jeho šířce pásma (f = B)?",
        "options": [
          "−29,3 % (−3 dB)",
          "−50 % (−6 dB)",
          "−10,6 % (−1 dB)",
          "−5,1 %"
        ],
        "correct": 0,
        "explanation": "Šířka pásma B je definována poklesem o 3 dB (na 1/√2 ≈ 0,707násobek), což odpovídá amplitudové chybě −29,3 %.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká je přibližná vlastní doba náběhu t_r osciloskopu s Gaussovou odezvou a šířkou pásma B = 100 MHz?",
        "options": [
          "0,35 ns",
          "10 ns",
          "3,5 ns",
          "5 ns"
        ],
        "correct": 2,
        "explanation": "Pro Gaussovu odezvu platí t_r ≈ 0,35 / B = 0,35 / 100 MHz = 3,5 ns.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-15",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jak se na obrazovce projeví podkompenzovaná pasivní sonda 10:1 připojená na kalibrační obdélníkový signál ≈ 1 kHz?",
        "options": [
          "Hrany budou mít výrazný překmit nahoru",
          "Hrany budou zaoblené (střecha klesá směrem k hraně)",
          "Střecha bude dokonale rovná, jen s 10× menší amplitudou",
          "Obraz zmizí vlivem AC vazby"
        ],
        "correct": 1,
        "explanation": "Podkompenzace zaobluje náběžné i sestupné hrany obdélníkového signálu, zatímco překompenzace způsobuje překmit.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-16",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Běžný zemnicí vodič sondy s krokosvorkou dlouhý 15 cm (L ≈ 150 nH) tvoří s kapacitou hrotu C = 10 pF sériový rezonanční obvod. Kolem jaké frekvence f_r se objeví falešné zákmity?",
        "options": [
          "≈ 13 MHz",
          "≈ 1,3 GHz",
          "≈ 50 Hz",
          "≈ 130 MHz"
        ],
        "correct": 3,
        "explanation": "Rezonanční frekvence je f_r = 1 / (2π · √(L · C)) = 1 / (2π · √(150·10⁻⁹ · 10·10⁻¹²)) ≈ 130 MHz.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který typ proudové sondy vyžaduje před měřením vynulování a odmagnetování (degauss) a měří stejnosměrný i střídavý proud?",
        "options": [
          "Hallova sonda",
          "Proudový transformátor",
          "Rogowského cívka",
          "Odporová vf sonda 50 Ω"
        ],
        "correct": 0,
        "explanation": "Hallova sonda kombinuje Hallův senzor (DC a nízké f) s transformátorem (vyšší f) a před měřením se nuluje a odmagnetovává (degauss).",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-18",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Do jaké kategorie měření CAT dle normy IEC 61010-031 spadá pevná instalace budovy (rozvaděče, motory, frekvenční měniče)?",
        "options": [
          "CAT I",
          "CAT II",
          "CAT III",
          "CAT IV"
        ],
        "correct": 2,
        "explanation": "CAT III je určena pro pevnou instalaci budovy (rozvaděče, motory, frekvenční měniče). CAT II platí pro spotřebiče do zásuvky a CAT IV pro přívod instalace.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Vstupní impedance osciloskopu 50 Ω je určena pro vysokofrekvenční měření bez odrazů na koaxiálním kabelu, ale snese jen malé napětí (typicky jednotky V RMS).",
        "correct": true,
        "explanation": "Vstup 50 Ω přizpůsobuje koaxiální vedení, čímž brání odrazům, ale silně zatěžuje zdroj a je výkonově omezen jen na jednotky V RMS.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-20",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Režim spouštění Auto kreslí záznam na obrazovku pouze tehdy, když signál projde nastavenou spouštěcí úrovní.",
        "correct": false,
        "explanation": "Naopak — režim Auto kreslí i bez splnění podmínky spouštění (vhodné při hledání signálu); pouze po spuštění kreslí režim Normal.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-21",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Interpolace sin(x)/x dokáže u digitálního osciloskopu spolehlivě opravit aliasovaný signál, pokud se správně nastaví vyhlazování.",
        "correct": false,
        "explanation": "Interpolace jen doplňuje body mezi vzorky a nepřidává žádnou novou informaci; při porušení Nyquistovy podmínky (aliasingu) vytváří interpolace sin(x)/x falešné zákmity.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Maximální vzorkovací rychlost uvedená v datovém listu osciloskopu se při zapnutí více kanálů často dělí mezi zapnuté kanály.",
        "correct": true,
        "explanation": "Osciloskopy často sdílejí (prokládají) A/D převodníky a paměť mezi kanály, takže při zapnutí všech 4 kanálů může f_s klesnout např. na polovinu.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Sonda s označením CAT II 1000 V je z hlediska odolnosti proti přechodovým jevům rovnocenná sondě s označením CAT III 1000 V.",
        "correct": false,
        "explanation": "Kategorie CAT podle IEC 61010-031 vyjadřuje energii přechodového jevu, kterou izolace vydrží — vyšší kategorie CAT znamená mnohem větší energii, takže CAT II 1000 V ≠ CAT III 1000 V.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Rogowského cívka má vzduchové jádro, díky čemuž se nesaturuje při velkých proudech, ale pro získání průběhu proudu vyžaduje integrátor a neměří stejnosměrný proud.",
        "correct": true,
        "explanation": "Na výstupu Rogowského cívky vzniká napětí u(t) = M · di/dt úměrné derivaci proudu, proto je nutný integrátor a DC proud neměří.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Podmínka správné nízkofrekvenční kompenzace pasivní sondy 10:1 vyžaduje rovnost časových konstant obou větví děliče: R₁ · C₁ = ___.",
        "acceptedAnswers": [
          "R2 · C2",
          "R2*C2",
          "R2C2",
          "R₂ · C₂",
          "R₂C₂"
        ],
        "displayAnswer": "R₂ · C₂",
        "explanation": "Obě větve děliče (v hrotu sondy R₁ ‖ C₁ a na vstupu osciloskopu R₂ ‖ C₂) musí mít stejnou časovou konstantu R₁ · C₁ = R₂ · C₂, aby poměr dělení platil pro DC i VF.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 31,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Efektivní počet bitů A/D převodníku osciloskopu, který je vlivem šumu a zkreslení vždy nižší než nominální rozlišení N, se označuje zkratkou ___.",
        "acceptedAnswers": [
          "ENOB",
          "enob"
        ],
        "displayAnswer": "ENOB",
        "explanation": "ENOB (Effective Number Of Bits) udává skutečné efektivní rozlišení snížené šumem a zkreslením a s rostoucí frekvencí klesá.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 18,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-27",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Vstupní odpor pasivní sondy 10:1 připojené ke standardnímu 1MΩ vstupu osciloskopu činí ___ MΩ.",
        "acceptedAnswers": [
          "10",
          "10 MΩ",
          "10 MOhm"
        ],
        "displayAnswer": "10",
        "explanation": "V hrotu sondy 10:1 je sériový odpor R₁ = 9 MΩ, který se sčítá se vstupním odporem osciloskopu R₂ = 1 MΩ na celkových R_in = 10 MΩ.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Při zapnutí vazby ___ u nízkofrekvenčního obdélníkového signálu se projeví horní propust vstupního obvodu a střecha impulzu bude skloněná.",
        "acceptedAnswers": [
          "AC",
          "ac"
        ],
        "displayAnswer": "AC",
        "explanation": "Vazba AC vloží do cesty signálu vazební kondenzátor C_v, který se vstupním odporem R_in tvoří horní propust s mezní frekvencí f_c = 1 / (2π · R_in · C_v).",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vstupní kapacita aktivní sondy se zesilovačem FET umístěným přímo v hrotu je menší než ___ pF.",
        "acceptedAnswers": [
          "1",
          "1 pF",
          "< 1 pF"
        ],
        "displayAnswer": "1",
        "explanation": "FET zesilovač v hrotu odděluje měřený obvod od kapacity koaxiálního kabelu, takže vstupní kapacita aktivní sondy klesá pod 1 pF.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-11-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Pokud v automatických měřeních potřebujeme určit čistou amplitudu impulzu bez vlivu zákmitů a šumu, použijeme místo V_pp veličinu ___ = V_top − V_base.",
        "acceptedAnswers": [
          "V_amp",
          "Vamp",
          "V amp"
        ],
        "displayAnswer": "V_amp",
        "explanation": "V_pp = V_max − V_min zahrnuje překmity i šum, zatímco V_amp = V_top − V_base je užitečná amplituda určená ze dvou nejčastějších ustálených úrovní histogramu.",
        "ref": {
          "file": "11. Osciloskopy.pdf",
          "page": 22,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-12",
    "num": 12,
    "code": "MT 12",
    "title": "Optická vlákna a přenos dat",
    "shortTitle": "Optická vlákna",
    "sourceFiles": [
      "12. Optická vlákna.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "optical_fiber",
    "estimatedMinutes": 35,
    "tags": [
      "optická vlákna",
      "úplný odraz",
      "numerická apertura",
      "útlum a disperze",
      "přenosová okna",
      "vlnový multiplex WDM",
      "útlumová bilance",
      "optické konektory"
    ],
    "summary": {
      "overview": "Modul pokrývá fyzikální základy vedení světla v optickém vlákně pomocí úplného odrazu, stavbu a výrobu křemenných vláken a rozdělení na mnohovidová a jednovidová vlákna včetně norem OM a ITU-T. Podrobně rozebírá klíčové přenosové parametry (měrný útlum, módovou, chromatickou a polarizační disperzi, šířku pásma), vnitřní i vnější zdroje ztrát a výpočet útlumové bilance optické trasy. Závěr vysvětluje tři klasická přenosová okna (850, 1310 a 1550 nm), vlnový multiplex CWDM/DWDM, optické zdroje a detektory a pravidla bezpečnosti práce s neviditelným laserovým zářením.",
      "sections": [
        {
          "heading": "1. Světlo jako nosič informace a optický přenosový řetězec",
          "bullets": [
            "**Historické milníky**: A. G. Bell (1880, Fotofon), T. Maiman (1960, první laser), C. Kao a G. Hockham (1966, teoretický důkaz, že útlum skla způsobují nečistoty – Nobelova cena 2009; praktická hranice 20 dB/km), firma Corning (1970, první vlákno pod 20 dB/km) a první transatlantický kabel TAT-8 (1988). Dnešní vlákna dosahují 0,2 dB/km a nesou přes 99 % mezikontinentálních dat.",
            "**Optický přenosový řetězec**: Zdroj dat (elektrické bity 0/1) → Vysílač E/O (LED nebo laser + budič) → Optické vlákno (útlum a disperze) → Přijímač O/E (fotodioda + zesilovač + rozhodovací obvod) → Obnovený elektrický signál. Kvalitu určuje celý řetězec.",
            "**Spektrum a základní vztah**: Optické sítě pracují v neviditelné infračervené oblasti přibližně 800–1700 nm (typicky 850, 1310 a 1550 nm). Pro λ = 1550 nm vychází z vztahu λ = c/f frekvence f ≈ 194 THz (~2milionkrát více než FM rádio kolem 100 MHz). Vlnová délka λ se udává ve vakuu, ve skle je kratší (λ/n).",
            "**Srovnání optiky a mědi**: Optické vlákno nabízí obrovskou šířku pásma (desítky THz), nízký útlum (0,2 dB/km při 1550 nm), dosah desítky až stovky km bez zesílení, úplnou odolnost vůči EMI, galvanické oddělení a obtížný odposlech. Měď (např. Cat 6A: 10 Gb/s na 100 m) zůstává na krátké vzdálenosti a tam, kde je třeba napájení PoE.",
            "**Modulace a optické zpracování signálu**: OOK/NRZ (1 bit/symbol, do 25 Gb/s), PAM4 (4 úrovně jasu, 2 bity/symbol, 50–200 Gb/s) a koherentní QAM (amplituda, fáze i polarizace, ≥ 400 Gb/s, dálkové trasy až 1,6 Tb/s na λ). Dříve se na dlouhých trasách používaly regenerátory O/E/O, dnes optické uzly se zesilovačem EDFA (zesílí všechny kanály najednou bez převodu na elektřinu) a přepínačem ROADM (softwarově přidá/vyjme vlnovou délku).",
            "**Oblasti použití**: Páteřní sítě (G.652.D, DWDM pásmo C, EDFA po ~80 km), podmořské kabely (G.654 s velkým efektivním průřezem jádra, trasy přes 10 000 km), FTTH/PON (GPON/XGS-PON, dělení 1:32 až 1:128, do 20 km), datacentra (OM4/OM5 850 nm do 100 m, SMF 1310 nm do 2–10 km), průmysl (POF/PCF) a senzory s Braggovými mřížkami FBG (1550 nm)."
          ],
          "table": {
            "caption": "Srovnání metalického kabelu (mědi) a optického vlákna (str. 7)",
            "headers": [
              "Vlastnost",
              "Metalický kabel (měď)",
              "Optické vlákno"
            ],
            "rows": [
              [
                "Šířka pásma",
                "stovky MHz",
                "desítky THz (teoreticky)"
              ],
              [
                "Útlum",
                "desítky dB na 100 m (při vysokých f)",
                "0,2 dB/km při 1550 nm"
              ],
              [
                "Dosah bez zesílení",
                "desítky až stovky metrů",
                "desítky až stovky km"
              ],
              [
                "Elektromagnetické rušení",
                "citlivý, sám vyzařuje",
                "necitlivý, nevyzařuje"
              ],
              [
                "Galvanické oddělení",
                "ne",
                "ano, sklo je izolant"
              ],
              [
                "Napájení zařízení (PoE)",
                "možné (PoE)",
                "nelze"
              ],
              [
                "Instalace",
                "jednoduchá",
                "náročnější (svářečka, čistota)"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "EDFA a ROADM v moderních sítích",
            "text": "Čím déle zůstane signál ve formě světla, tím je síť rychlejší, levnější a úspornější. Zesilovač EDFA zesílí všechny vlnové délky v pásmu C současně bez konverze O/E/O a ROADM umožňuje softwarově vyjmout či přidat konkrétní λ."
          }
        },
        {
          "heading": "2. Princip vedení světla, stavba a výroba vlákna",
          "bullets": [
            "**Index lomu n = c / v**: Udává, kolikrát pomaleji se světlo šíří látkou než ve vakuu (n ≥ 1). Vakuum má n = 1, vzduch 1,0003, voda 1,33, plášť z křemenného skla 1,444 (~208 000 km/s) a jádro 1,45–1,47 (~205 000 km/s). Signál ve vlákně urazí 1 km asi za 5 µs (Praha–New York ~6500 km znamená fyzikální zpoždění přes 30 ms). Index lomu se zvyšuje dopováním GeO₂ a snižuje fluorem.",
            "**Snellův zákon a Fresnelův odraz**: Na rozhraní prostředí platí n_1·sin(θ_1) = n_2·sin(θ_2), úhly se měří od kolmice. Při přechodu z hustšího jádra do řidšího pláště se paprsek láme od kolmice. Část světla se na rozhraní vždy odrazí (Fresnelův odraz, podstatný např. u konektorů).",
            "**Úplný (totální) odraz**: Dopadá-li paprsek z hustšího prostředí (n_1) do řidšího (n_2) pod úhlem větším než mezní úhel sin(θ_c) = n_2 / n_1, celé světlo se beze ztráty odrazí zpět do jádra. Strmější paprsky (úhel menší než θ_c) pronikají do pláště a unikají.",
            "**Numerická apertura (NA) a akceptanční úhel θ_a**: NA = sin(θ_a) = n_1·cos(θ_c) = √(n_1² − n_2²). Vymezuje akceptanční kužel, v němž světlo vstoupí do čela vlákna tak, aby se uvnitř dále vedlo úplným odrazem. Typické hodnoty: SM 9/125 má NA ≈ 0,13 (θ_a ≈ 7,5°), MM 50/125 má NA = 0,20 (θ_a ≈ 11,5°), MM 62,5/125 má NA = 0,275 (θ_a ≈ 16°). Větší NA usnadňuje navázání levnější LED, ale zvyšuje počet módů a snižuje přenosovou rychlost.",
            "**Stavba optického vlákna (9 : 125 : 250 : 900 µm)**: Jádro (core) má průměr 9 µm (SM) nebo 50 / 62,5 µm (MM) a vyšší index lomu. Plášť (cladding) má průměr 125 µm a o 0,3–1 % nižší index lomu – není to mechanický obal, ale optická součást vlákna! Mechanickou ochranu zajišťuje primární ochrana (akrylátový lak, 250 µm) a sekundární ochrana (plastová trubička 900 µm).",
            "**Výroba a konstrukce kabelu**: Z předlisku zvaného preforma (metody MCVD/OVD) se ve tažné věži (> 20 m) při ~2000 °C táhne vlákno rychlostí desítek m/s (laser kontroluje průměr 125 µm s přesností < 1 µm), ihned se nanese UV vytvrzený akrylát a provede zkouška tahem (proof test 0,7 GPa). V kabelu chrání vlákna volné trubičky (2–24 vláken v gelu, kde je vlákno o něco delší než kabel), centrální sklolaminátový nebo aramidový tahový prvek a vnější plášť (venkovní PE, vnitřní bezhalogenový LSOH); barevné kódování udávají normy IEC 60304 a TIA-598."
          ],
          "callout": {
            "type": "warning",
            "title": "Častý omyl: plášť vs. ochrana",
            "text": "Skleněný plášť (cladding, 125 µm) není ochranný obal vlákna, nýbrž jeho nezbytná optická součást umožňující úplný odraz. Fyzickou ochranu zajišťuje až akrylátový lak (250 µm) a sekundární vrstva (900 µm)."
          }
        },
        {
          "heading": "3. Typy optických vláken a normované kategorie",
          "bullets": [
            "**Módy (vidy)**: Povolené dráhy, po kterých se světlo v jádře šíří. Počet módů roste s průměrem jádra a numerickou aperturou a klesá s rostoucí vlnovou délkou. Každý mód urazí jinou dráhu a dorazí v jiném čase.",
            "**Mnohovidové vlákno se skokovým indexem**: Index lomu je v celém jádře konstantní a na rozhraní s pláštěm skokově klesne. Průměr jádra 50 µm až 1 mm (plastová POF), NA 0,2–0,5, šířka pásma jen 20–100 MHz·km, zdroj LED. Velká módová disperze (rozdíl drah desítky ns/km) omezuje dosah na desítky až stovky metrů; dnes se používají hlavně POF v autech a průmyslu.",
            "**Mnohovidové vlákno s gradientním indexem**: Index lomu je nejvyšší v ose jádra a k okraji plynule klesá. Paprsky letící delší dráhou při okraji se pohybují v prostředí s nižším n rychleji, čímž se doby průchodu téměř vyrovnají. Průměr 50 nebo 62,5 µm, NA 0,20–0,275, šířka pásma 500–4700 MHz·km (10 Gb/s až 550 m), zdroj VCSEL 850 nm.",
            "**Jednovidové vlákno (SM)**: Úzké jádro (8–10 µm) vede pouze jediný základní mód, čímž zcela odpadá módová disperze. Průměr módového pole MFD ≈ 9,2 µm (světlo částečně zasahuje i do pláště), NA ≈ 0,13, útlum 0,35 dB/km (1310 nm) a 0,2 dB/km (1550 nm), dosah desítky až tisíce km se zdroji laser DFB a FP.",
            "**Kategorie OM (ISO/IEC 11801) a OS / ITU-T**: OM1 (62,5 µm, oranžová, 200 MHz·km, 33 m @ 10 Gb/s), OM2 (50 µm, oranžová, 500 MHz·km, 82 m), OM3 (50 µm, tyrkysová, 2000 MHz·km, 300 m), OM4 (50 µm, tyrkysová/fialová, 4700 MHz·km, 400 m) a OM5 (50 µm, limetková, 4700 MHz·km širokopásmové, 400 m). Jednovidové kabely jsou žluté (OS1 vnitřní, OS2 venkovní). Dle ITU-T: G.652.D (nejrozšířenější standardní SM bez vodního píku u 1383 nm), G.655 (posunutá disperze pro dálkové DWDM) a G.657 (odolné proti ohybu, FTTH a budovy)."
          ],
          "table": {
            "caption": "Přehled kategorií mnohovidových vláken OM1–OM5 při 850 nm (str. 24)",
            "headers": [
              "Kategorie",
              "Jádro",
              "Efektivní modální šířka pásma (EMB)",
              "Dosah 10 Gb/s Ethernet",
              "Barva propojky"
            ],
            "rows": [
              [
                "OM1",
                "62,5 µm",
                "200 MHz·km",
                "33 m",
                "oranžová"
              ],
              [
                "OM2",
                "50 µm",
                "500 MHz·km",
                "82 m",
                "oranžová"
              ],
              [
                "OM3",
                "50 µm",
                "2000 MHz·km",
                "300 m",
                "tyrkysová"
              ],
              [
                "OM4",
                "50 µm",
                "4700 MHz·km",
                "400 m",
                "tyrkysová / fialová"
              ],
              [
                "OM5",
                "50 µm",
                "4700 MHz·km (širokopásmové)",
                "400 m",
                "limetková"
              ]
            ]
          }
        },
        {
          "heading": "4. Parametry vlákna: útlum, disperze, šířka pásma a mechanika",
          "bullets": [
            "**Měrný útlum α**: Udává ztrátu výkonu na 1 km vlákna v dB/km: α = (10 / L)·log₁₀(P_vst / P_výst). Příklad: na 20 km klesne výkon z 1 mW na 0,4 mW → útlum 3,98 dB, α ≈ 0,2 dB/km. Zatímco v mW je pokles exponenciální, v dBm je lineární. Typické hodnoty: 850 nm (MM) 2,5–3,5 dB/km; 1300 nm (MM) 0,6–1,5 dB/km; 1310 nm (SM) 0,32–0,40 dB/km; 1550 nm (SM) 0,18–0,25 dB/km.",
            "**Disperze a mezisymbolová interference (ISI)**: Zatímco útlum omezuje vzdálenost (lze jej vyrovnat zesílením), disperze impulzy časově rozšiřuje, způsobuje překryv sousedních bitů (ISI) a omezuje přenosovou rychlost – zesílením ji odstranit nelze.",
            "**Tři druhy disperze**: (1) Módová disperze – jen u MM vláken (skokový index ~50 ns/km, gradientní 0,1–1 ns/km, tj. 100×–1000× méně; v SM nevzniká). (2) Chromatická disperze – různé vlnové délky spektra Δλ se šíří různou rychlostí: Δτ = D · Δλ · L; skládá se z materiálové a vlnovodové složky, které se u G.652 vyruší při 1310 nm (D = 0), při 1550 nm je D ≈ 17 ps/(nm·km). Potlačuje se úzkospektrým laserem DFB, kompenzací nebo koherentním přijímačem. (3) Polarizační vidová disperze (PMD) – vzniká nesymetrií jádra, udává se v ps/√km a projevuje se nad 10 Gb/s na dlouhých trasách.",
            "**Šířka pásma a součin B · L**: Šířka pásma B klesá nepřímo úměrně s délkou L: B = (B · L) / L. Pro OM3 (B·L = 2000 MHz·km) vychází na 300 m pásmo B ≈ 6,7 GHz, na 1 km jen 2 GHz. Orientačně je přenosová rychlost v Gb/s řádově srovnatelná s šířkou pásma v GHz.",
            "**Mechanické a provozní vlastnosti**: Minimální poloměr ohybu kabelu je 10–20× vnější průměr (holé vlákno G.652.D ~30 mm, ohybově odolné G.657 jen 5–10 mm). Provozní teplota −40 až +70 °C (limitují plasty), ochrana proti vlhkosti gelem nebo bobtnavými pásky, životnost kabelu ≥ 25 let, hmotnost kabelu s 96 vlákny je zlomkem měděného."
          ],
          "callout": {
            "type": "exam",
            "title": "Zkoušková klasika: Útlum vs. Disperze",
            "text": "Útlum zmenšuje amplitudu impulzu a omezuje dosah (lze jej vyřešit optickým zesilovačem). Disperze impulz časově rozmazává (vzniká ISI), omezuje přenosovou rychlost a pouhým zesílením ji odstranit nelze."
          }
        },
        {
          "heading": "5. Ztráty v optických vláknech, spoje, konektory a útlumová bilance",
          "bullets": [
            "**Vnitřní ztráty (určuje výrobce)**: (1) Vlastní absorpce křemenného skla v UV oblasti a v IR oblasti nad 1600 nm (vibrace vazeb Si–O) + absorpce na nečistotách: ionty kovů (Fe, Cu, Cr) a hlavně ionty OH⁻ (stopy vody způsobující vodní pík u 1383 nm, menší u 1240 a 950 nm; potlačeno u G.652.D). (2) Rayleighův rozptyl na drobných nehomogenitách hustoty skla: α_R ~ 1/λ⁴. Při 1550 nm je asi 11× menší než při 850 nm. Jde o dominantní neodstranitelnou ztrátu moderních vláken, jejíž zpětný rozptyl využívá přístroj OTDR. (3) Nedokonalosti vlnovodu.",
            "**Vnější ztráty – ohyby (určuje instalace)**: Makroohyb (zalomená propojka, utažená páska, malá smyčka) a mikroohyb (tlak, nerovnost podložky, mráz) porušují podmínku úplného odrazu a světlo uniká z jádra. Vlnová délka 1550 nm je na ohyby výrazně citlivější než 1310 nm (diagnostika!); ostrý ohyb odhalí i červený laser VFL.",
            "**Spoje vláken**: Příčinami ztrát jsou osové posunutí, úhlová odchylka, vzduchová mezera a spojování rozdílných vláken (přechod z většího jádra do menšího, např. 62,5 → 50 µm, znamená ztrátu > 1 dB). Fúzní svár má útlum 0,02–0,1 dB, mechanická spojka (drážka s imerzním gelem) 0,1–0,5 dB a konektorový spoj 0,2–0,5 dB.",
            "**Konektory a typy broušení**: LC (ferule 1,25 mm, datacentra, SFP), SC (2,5 mm, telekomunikace, FTTH), FC (2,5 mm, závit, měřicí přístroje), ST (2,5 mm, bajonet, starší sítě) a MPO/MTP (12–24 vláken, paralelní přenos). PC/UPC (modrý, kolmé čelo, zpětný odraz < −50 dB) vs. APC (zelený, čelo zkosené pod úhlem 8°, zpětný odraz < −60 dB pro FTTH a CATV). UPC a APC se nikdy nesmí spojovat navzájem. Nejslabším článkem trasy je znečištěný konektor (jediné zrnko prachu zakryje jádro SM vlákna).",
            "**Útlumová bilance trasy**: A = α·L + n_s·a_s + n_k·a_k + R, kde R je provozní rezerva (obvykle 3 dB). Podmínka funkce spoje zní: P_přij = P_vys − A ≥ P_citl. Na příliš krátkých trasách se vkládá atenuátor, aby silný signál nezahltil přijímač. Pigtail (krátké vlákno s konektorem na jednom konci) vnáší do bilance 1 konektor + 1 svár."
          ],
          "table": {
            "caption": "Typy spojů a nejpoužívanějších optických konektorů (str. 36–37)",
            "headers": [
              "Prvek / Konektor",
              "Parametr / Ferule",
              "Útlum / Zpětný odraz",
              "Typické použití"
            ],
            "rows": [
              [
                "Fúzní svár",
                "vyrovnání kamerami",
                "0,02–0,1 dB",
                "trvalé spoje na trasách"
              ],
              [
                "Mechanická spojka",
                "drážka + imerzní gel",
                "0,1–0,5 dB",
                "rychlé opravy"
              ],
              [
                "LC",
                "1,25 mm",
                "0,2–0,5 dB",
                "datacentra, SFP moduly, nejrozšířenější"
              ],
              [
                "SC",
                "2,5 mm",
                "0,2–0,5 dB",
                "telekomunikace, FTTH"
              ],
              [
                "FC / ST",
                "2,5 mm (závit / bajonet)",
                "0,2–0,5 dB",
                "měřicí přístroje (FC) / starší sítě (ST)"
              ],
              [
                "MPO / MTP",
                "12–24 vláken",
                "—",
                "datacentra, paralelní přenos"
              ],
              [
                "PC / UPC vs. APC",
                "modrá (0°) vs. zelená (8°)",
                "< −50 dB vs. < −60 dB",
                "běžná data vs. FTTH/CATV (nikdy nespojovat!)"
              ]
            ]
          }
        },
        {
          "heading": "6. Přenosová okna a vlnový multiplex WDM",
          "bullets": [
            "**Význam přenosových oken**: Oblasti vlnových délek s nízkým útlumem a dostupnými zdroji a detektory. Jejich číslování odráží historii vývoje (70., 80., 90. léta), nikoli kvalitu – nejnižší útlum má 3. okno.",
            "**1. okno (850 nm, 70. léta)**: Útlum ≈ 2,5 dB/km (vysoký Rayleighův rozptyl), mnohovidová vlákna, zdroj LED/VCSEL (GaAs) a křemíkový detektor Si, nejlevnější technika, dosah stovky metrů v budovách a datacentrech.",
            "**2. okno (1310 nm, 80. léta)**: Útlum ≈ 0,35 dB/km, jednovidová vlákna s nulovou chromatickou disperzí (D = 0 u G.652), laser FP nebo DFB a detektor InGaAs, dosah desítky km (metropolitní sítě, upstream FTTH).",
            "**3. okno (1550 nm, 90. léta)**: Absolutní minimum útlumu křemenného vlákna (≈ 0,2 dB/km, špičková vlákna až 0,15 dB/km), ale chromatická disperze ≈ 17 ps/(nm·km); laser DFB, detektor InGaAs, optické zesilovače EDFA, dosah stovky až tisíce km (páteřní a podmořské sítě, DWDM).",
            "**Vlnový multiplex WDM**: Optická obdoba frekvenčního multiplexu – více nezávislých kanálů různých vlnových délek se přenáší jediným vláknem současně (MUX na vstupu, DEMUX na výstupu). CWDM (hrubý multiplex): rozestup 20 nm, 18 kanálů (1271–1611 nm), levné nechlazené lasery, desítky km, nelze zesílit EDFA v celém rozsahu. DWDM (hustý multiplex): rozestup 0,8 nm (100 GHz) i méně, 40–96 kanálů (každý 100–800 Gb/s), stabilizované lasery, zesílení EDFA, kapacita desítky Tb/s na vlákno."
          ],
          "table": {
            "caption": "Porovnání tří klasických přenosových oken (str. 40–41)",
            "headers": [
              "Okno",
              "Vlnová délka",
              "Typický útlum",
              "Zdroj / Detektor",
              "Klíčová vlastnost a použití"
            ],
            "rows": [
              [
                "1. okno (70. léta)",
                "850 nm",
                "≈ 2,5 dB/km",
                "VCSEL, LED / Si",
                "nejlevnější technika, MM vlákna, budovy a datacentra (stovky m)"
              ],
              [
                "2. okno (80. léta)",
                "1310 nm",
                "≈ 0,35 dB/km",
                "FP, DFB / InGaAs",
                "nulová chromatická disperze, metropolitní sítě a FTTH (desítky km)"
              ],
              [
                "3. okno (90. léta)",
                "1550 nm",
                "≈ 0,2 dB/km",
                "DFB / InGaAs",
                "minimum útlumu, EDFA zesilovače, páteřní a podmořské sítě (stovky–tisíce km)"
              ]
            ]
          }
        },
        {
          "heading": "7. Optické komponenty (zdroje, detektory) a bezpečnost práce",
          "bullets": [
            "**Zdroje světla (E/O převod)**: LED (široké spektrum 30–100 nm, POF a nízké rychlosti), VCSEL (úzké spektrum < 1 nm, 850 nm, MM vlákna v datacentrech), Fabry-Pérotův laser FP (spektrum několik nm, 1310 nm, kratší SM trasy) a laser DFB (velmi úzké spektrum, 1310/1550 nm, dálkové spoje a DWDM).",
            "**Detektory světla (O/E převod)**: PIN fotodioda (jednoduchá, levná, rychlá, citlivost −18 až −26 dBm) a lavinová fotodioda APD (vnitřní lavinové zesílení, citlivost −28 až −34 dBm, tedy o 5–10 dB lepší než PIN, ale dražší a vyžaduje vyšší napětí). Materiál: Si pro 850 nm, InGaAs pro 1310 a 1550 nm.",
            "**Ochrana zraku před neviditelným zářením**: Záření 850–1550 nm není vidět, takže oko nezareaguje mrknutím ani zúžením zornice; zdroje třídy 1M až 3B dle IEC 60825 a systémy s EDFA (stovky mW) poškodí sítnici. Nikdy se nedívat do vlákna ani přes mikroskop, dokud není ověřeno odpojení signálu; výkon kontrolovat měřičem (dBm) nebo detekční kartou.",
            "**Manipulace se sklem a čistota**: Úlomky křemenného vlákna (Ø 125 µm) snadno pronikají kůží a hrozí jejich spolknutí – používat sběrnou podložku a odpadní nádobu, na pracovišti nejíst a nepít, po práci umýt ruce. Ferule čistit IPA ubrousky nebo speciálním čističem a ihned vracet ochranné krytky; dodržovat poloměry ohybu (G.652.D ≈ 30 mm, G.657 5–10 mm)."
          ],
          "callout": {
            "type": "warning",
            "title": "Bezpečnost práce s laserem a skleněným odpadem",
            "text": "Do konektoru ani optického vlákna se nikdy nedívejte přímo ani optickým mikroskopem bez předchozího ověření, že je linka bez signálu – infračervené záření (850–1550 nm) je neviditelné a systémy s EDFA dosahují výkonů stovek mW. Odstřižené úlomky 125µm vlákna ukládejte výhradně do uzavřené odpadní nádoby."
          }
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "**Úplný odraz**: Jádro má vyšší index lomu (n_1 ≈ 1,45–1,47) než plášť (n_2 ≈ 1,444); paprsky dopadající pod úhlem > θ_c se beze ztráty odrážejí zpět do jádra.",
        "**Stavba a typy**: Průměry 9 : 125 : 250 : 900 µm; plášť (125 µm) je optická součást, nikoli ochrana. MM (50/62,5 µm) do budov (OM1–OM5), SM (9 µm) na dlouhé trasy a FTTH.",
        "**Útlum vs. disperze**: Útlum (dB/km) snižuje výkon a omezuje vzdálenost (řeší EDFA); disperze rozšiřuje impulzy (ISI) a omezuje rychlost (zesílením ji nelze odstranit).",
        "**Ztráty a diagnostika**: Rayleighův rozptyl roste s 1/λ⁴ (při 850 nm je 11× větší než při 1550 nm, zpětný rozptyl měří OTDR). Ohyby jsou výraznější při 1550 nm než při 1310 nm.",
        "**Konektory a spoje**: Svár 0,02–0,1 dB, konektor 0,2–0,5 dB. Modrý UPC (kolmé čelo, < −50 dB) a zelený APC (8° zkosení, < −60 dB) nikdy nespojovat navzájem.",
        "**Tři přenosová okna**: 850 nm (2,5 dB/km, MM, levné), 1310 nm (0,35 dB/km, nulová chromatická disperze), 1550 nm (0,2 dB/km, minimum útlumu, EDFA + DWDM).",
        "**Útlumová bilance**: A = α·L + n_s·a_s + n_k·a_k + R; musí platit P_přij = P_vys − A ≥ P_citl (pigtail = 1 konektor + 1 svár)."
      ],
      "keyNumbers": [
        {
          "label": "Rychlost šíření světla ve vlákně",
          "value": "≈ 205 000 km/s (5 µs/km)",
          "note": "n_jádra = 1,45–1,47; n_pláště = 1,444"
        },
        {
          "label": "Geometrie SM vlákna",
          "value": "9 / 125 / 250 / 900 µm",
          "note": "jádro / plášť / primární lak / sekundární trubička; MFD ≈ 9,2 µm"
        },
        {
          "label": "Numerická apertura NA",
          "value": "0,13 (SM) | 0,20 (50/125) | 0,275 (62,5/125)",
          "note": "akceptanční poloviční úhel θ_a ≈ 7,5° | 11,5° | 16°"
        },
        {
          "label": "Měrný útlum v oknech (SM/MM)",
          "value": "2,5 (850) | 0,35 (1310) | 0,2 dB/km (1550)",
          "note": "špičková vlákna až 0,15 dB/km; vodní pík OH⁻ u 1383 nm"
        },
        {
          "label": "Typické ztráty spojů",
          "value": "svár 0,02–0,1 dB | spojka 0,1–0,5 dB | konektor 0,2–0,5 dB",
          "note": "nespojovat odlišná vlákna (ztráta > 1 dB)"
        },
        {
          "label": "Zpětný odraz konektorů",
          "value": "UPC < −50 dB | APC < −60 dB",
          "note": "UPC modrá (0°), APC zelená (8°)"
        },
        {
          "label": "Chromatická disperze G.652",
          "value": "0 (1310 nm) | ≈ 17 ps/(nm·km) (1550 nm)",
          "note": "módová disperze: desítky ns/km (skokový), 0,1–1 ns/km (gradientní)"
        },
        {
          "label": "Citlivost detektorů",
          "value": "PIN −18 až −26 dBm | APD −28 až −34 dBm",
          "note": "APD je o 5–10 dB citlivější, ale dražší a vyžaduje vyšší napětí"
        }
      ],
      "formulas": [
        {
          "name": "Vlnová délka a frekvence",
          "formula": "λ = c / f",
          "units": "λ [m], f [Hz]",
          "note": "Vlnová délka se udává ve vakuu (ve skle je λ/n); pro 1550 nm je f ≈ 194 THz.",
          "symbols": [
            {
              "sym": "λ",
              "meaning": "vlnová délka ve vakuu",
              "unit": "m (nm)"
            },
            {
              "sym": "c",
              "meaning": "rychlost světla ve vakuu (≈ 300 000 km/s)",
              "unit": "m/s"
            },
            {
              "sym": "f",
              "meaning": "frekvence elektromagnetického vlnění",
              "unit": "Hz (THz)"
            }
          ]
        },
        {
          "name": "Index lomu prostředí",
          "formula": "n = c / v",
          "units": "bezrozměrná (n ≥ 1)",
          "note": "Udává, kolikrát pomaleji se světlo šíří v látce oproti vakuu.",
          "symbols": [
            {
              "sym": "n",
              "meaning": "index lomu prostředí",
              "unit": "1"
            },
            {
              "sym": "v",
              "meaning": "rychlost světla v látce",
              "unit": "m/s"
            }
          ]
        },
        {
          "name": "Snellův zákon a mezní úhel úplného odrazu",
          "formula": "n_1 · sin(θ_1) = n_2 · sin(θ_2);   sin(θ_c) = n_2 / n_1",
          "units": "θ [°]",
          "note": "Úplný odraz nastává při přechodu z hustšího jádra (n_1) do řidšího pláště (n_2) pro θ_1 > θ_c.",
          "symbols": [
            {
              "sym": "n_1, n_2",
              "meaning": "index lomu jádra a pláště (n_1 > n_2)",
              "unit": "1"
            },
            {
              "sym": "θ_1, θ_2",
              "meaning": "úhel dopadu a lomu měřený od kolmice",
              "unit": "°"
            },
            {
              "sym": "θ_c",
              "meaning": "mezní úhel úplného odrazu",
              "unit": "°"
            }
          ]
        },
        {
          "name": "Numerická apertura a akceptanční úhel",
          "formula": "NA = sin(θ_a) = n_1 · cos(θ_c) = √(n_1² − n_2²)",
          "units": "NA [1], θ_a [°]",
          "note": "Určuje poloviční vrcholový úhel akceptančního kužele pro navázání světla do vlákna.",
          "symbols": [
            {
              "sym": "NA",
              "meaning": "numerická apertura vlákna",
              "unit": "1"
            },
            {
              "sym": "θ_a",
              "meaning": "poloviční akceptanční úhel",
              "unit": "°"
            }
          ]
        },
        {
          "name": "Měrný útlum optického vlákna",
          "formula": "α = (10 / L) · log₁₀(P_vst / P_výst)",
          "units": "dB/km",
          "note": "Celkový útlum samotného vlákna je α · L.",
          "symbols": [
            {
              "sym": "α",
              "meaning": "měrný útlum vlákna",
              "unit": "dB/km"
            },
            {
              "sym": "L",
              "meaning": "délka vlákna",
              "unit": "km"
            },
            {
              "sym": "P_vst, P_výst",
              "meaning": "vstupní a výstupní optický výkon",
              "unit": "mW (W)"
            }
          ]
        },
        {
          "name": "Chromatická disperze a šířka pásma",
          "formula": "Δτ = D · Δλ · L;   B = (B · L) / L",
          "units": "Δτ [ps], B [GHz]",
          "note": "Překročí-li Δτ trvání bitu, vzniká mezisymbolová interference (ISI).",
          "symbols": [
            {
              "sym": "Δτ",
              "meaning": "časové rozšíření impulzu",
              "unit": "ps"
            },
            {
              "sym": "D",
              "meaning": "koeficient chromatické disperze",
              "unit": "ps/(nm·km)"
            },
            {
              "sym": "Δλ",
              "meaning": "spektrální šířka zdroje",
              "unit": "nm"
            },
            {
              "sym": "B · L",
              "meaning": "součin šířky pásma a délky vlákna",
              "unit": "MHz·km"
            }
          ]
        },
        {
          "name": "Útlumová bilance optické trasy",
          "formula": "A = α·L + n_s·a_s + n_k·a_k + R;   P_přij = P_vys − A ≥ P_citl",
          "units": "A [dB], P [dBm]",
          "note": "Pigtail přispívá jedním konektorem a jedním svárem; rezerva R bývá 3 dB.",
          "symbols": [
            {
              "sym": "A",
              "meaning": "celkový útlum trasy včetně rezervy",
              "unit": "dB"
            },
            {
              "sym": "n_s, a_s",
              "meaning": "počet svárů a útlum jednoho svaru",
              "unit": "1, dB"
            },
            {
              "sym": "n_k, a_k",
              "meaning": "počet konektorů a útlum jednoho konektoru",
              "unit": "1, dB"
            },
            {
              "sym": "R",
              "meaning": "provozní rezerva (stárnutí, opravy)",
              "unit": "dB"
            },
            {
              "sym": "P_vys, P_přij, P_citl",
              "meaning": "výkon vysílače, výkon na přijímači, citlivost přijímače",
              "unit": "dBm"
            }
          ]
        }
      ],
      "mnemonics": [
        "**Průměry vláken 9 : 125 : 250 : 900**: „Devět vede, stopětadvacet odráží, dvěstěpadesát lakuje a devětset trubičkuje“ – pomáhá nezaměnit optický plášť (125 µm) za mechanickou ochranu.",
        "**Příměsi pro index lomu**: Germánium (**G**eO₂) index lomu **G**raduje nahoru (jádro), **F**luor jej snižuje (**F**all dolů, plášť).",
        "**Barvy konektorů a broušení**: **A**PC = **Z**elená (úhel 8° pro náročné analogové/FTTH sítě), **U**PC = **M**odrá (kolmé čelo). „Modrou se zelenou nikdy nekamarádí.“",
        "**Tři okna (850 – 1310 – 1550 nm)**: 1. okno = první pokus (levné), 2. okno = nula disperze (1310), 3. okno = třetí nejlepší a nejúspornější (0,2 dB/km + EDFA)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání typů optických vláken (str. 23)",
        "headers": [
          "Vlastnost",
          "MM skokový index",
          "MM gradientní index",
          "Jednovidové (SM)"
        ],
        "rows": [
          [
            "Jádro / plášť",
            "50 µm – 1 mm / ≥ 125 µm",
            "50 nebo 62,5 / 125 µm",
            "9 / 125 µm"
          ],
          [
            "Počet módů",
            "stovky až tisíce",
            "stovky",
            "jeden"
          ],
          [
            "Šířka pásma",
            "malá (MHz·km)",
            "střední (GHz·km)",
            "velmi velká"
          ],
          [
            "Typický dosah",
            "do 100 m",
            "do 500 m",
            "desítky až tisíce km"
          ],
          [
            "Vlnové délky",
            "650, 850 nm",
            "850, (1300) nm",
            "1310, 1550 nm"
          ],
          [
            "Zdroj světla",
            "LED",
            "VCSEL",
            "laser DFB, FP"
          ],
          [
            "Barva propojky",
            "—",
            "oranžová, tyrkysová, fialová",
            "žlutá"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-12-oq-1",
        "difficulty": "zaklad",
        "question": "Vysvětlete fyzikální princip vedení světla v optickém vlákně pomocí indexu lomu, Snellova zákona a úplného odrazu. Jaká je při tom role jádra a pláště?",
        "hint": "Zaměřte se na poměr indexů lomu n_1 > n_2, mezní úhel θ_c a dopování křemenného skla.",
        "answer": "Jádro vlákna má o něco vyšší index lomu n_1 (křemenné sklo 1,45–1,47, zvyšuje se dopováním GeO₂) než okolní skleněný plášť n_2 (1,444, o 0,3–1 % nižší, případně snížený fluorem). Podle Snellova zákona se paprsek při přechodu z opticky hustšího jádra do řidšího pláště láme od kolmice. Překročí-li úhel dopadu na rozhraní mezní úhel θ_c daný vztahem sin(θ_c) = n_2 / n_1, nastává úplný (totální) odraz beze ztráty energie a světlo zůstává uzavřeno v jádře i při milionech odrazů. Plášť tedy není mechanický obal, ale nezbytná optická součást vlákna.",
        "keyTerms": [
          "úplný odraz",
          "Snellův zákon",
          "mezní úhel",
          "index lomu",
          "jádro a plášť"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-2",
        "difficulty": "zaklad",
        "question": "Co vyjadřuje numerická apertura (NA) optického vlákna, jak souvisí s akceptančním úhlem a jaké výhody a nevýhody přináší její vysoká hodnota?",
        "hint": "Uveďte vzorec NA = sin(θ_a) = √(n_1² − n_2²) a dopad na zdroj světla i počet módů.",
        "answer": "Numerická apertura NA = sin(θ_a) = n_1·cos(θ_c) = √(n_1² − n_2²) udává poloviční vrcholový úhel θ_a akceptančního kužele, v němž musí světlo vstoupit do čela vlákna, aby se v něm udrželo úplným odrazem. Paprsky vstupující mimo tento kužel dopadají na rozhraní jádro–plášť příliš strmě a unikají do pláště. Větší NA (např. 0,275 u MM 62,5/125 oproti 0,13 u SM 9/125) usnadňuje navázání světla a umožňuje použít levnější zdroj (LED), ale zároveň zvyšuje počet módů a snižuje přenosovou rychlost v důsledku módové disperze.",
        "keyTerms": [
          "numerická apertura",
          "akceptanční kužel",
          "akceptanční úhel",
          "navázání světla",
          "módy"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-3",
        "difficulty": "zaklad",
        "question": "Popište rozdíly mezi mnohovidovým vláknem se skokovým indexem, mnohovidovým vláknem s gradientním indexem a jednovidovým vláknem.",
        "hint": "Porovnejte profil indexu lomu, průměr jádra, módy, disperzi, zdroje světla a typické nasazení.",
        "answer": "Mnohovidové vlákno se skokovým indexem má konstantní index lomu v širokém jádře (50 µm až 1 mm u POF), vede stovky až tisíce módů s velkou módovou disperzí (desítky ns/km), používá LED a má dosah jen desítky až stovky metrů. Mnohovidové vlákno s gradientním indexem (50 nebo 62,5 µm, kategorie OM2–OM5) má plynule klesající index lomu od osy k okraji, takže okrajové paprsky se pohybují rychleji a doba průchodu se vyrovnává (disperze 0,1–1 ns/km, zdroj VCSEL 850 nm, dosah stovky metrů). Jednovidové vlákno (jádro 8–10 µm, MFD ≈ 9,2 µm) vede jediný mód, nemá módovou disperzi a s lasery DFB/FP dosahuje desítek až tisíců km.",
        "keyTerms": [
          "skokový index",
          "gradientní index",
          "jednovidové vlákno",
          "módová disperze",
          "MFD"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-4",
        "difficulty": "zkouska",
        "question": "Jaký je zásadní rozdíl mezi vlivem útlumu a vlivem disperze na přenos optického signálu? Jaké tři druhy disperze znáte a jak je lze omezit?",
        "hint": "Rozlište omezení dosahu vs. rychlosti, možnost zesílení, ISI a uveďte módovou, chromatickou a polarizační disperzi.",
        "answer": "Útlum zmenšuje amplitudu světelných impulzů a omezuje vzdálenost, ale lze jej vyrovnat optickým zesilovačem. Naproti tomu disperze impulzy časově rozšiřuje, způsobuje mezisymbolovou interferenci (ISI), omezuje přenosovou rychlost a pouhým zesílením ji odstranit nelze. Módová disperze (různé dráhy módů) se vyskytuje jen u mnohovidových vláken a omezuje ji gradientní profil či přechod na jednovidové vlákno. Chromatická disperze (Δτ = D·Δλ·L) plyne z konečné spektrální šířky zdroje a potlačuje se úzkospektrým laserem DFB, prací u 1310 nm nebo kompenzací; polarizační PMD (ps/√km) vzniká nesymetrií jádra nad 10 Gb/s.",
        "keyTerms": [
          "útlum",
          "disperze",
          "mezisymbolová interference",
          "chromatická disperze",
          "PMD"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-5",
        "difficulty": "zkouska",
        "question": "Rozdělte ztráty v optické trase na vnitřní a vnější a vysvětlete fyzikální podstatu Rayleighova rozptylu a absorpce (včetně vodního píku).",
        "hint": "Zmiňte závislost Rayleighova rozptylu na vlnové délce, pásmo Si–O vazeb, ionty OH⁻ a OTDR.",
        "answer": "Vnitřní ztráty jsou dány materiálem a výrobou vlákna (absorpce, Rayleighův rozptyl, nedokonalosti vlnovodu), zatímco vnější ztráty vznikají při instalaci a provozu (makroohyby, mikroohyby, sváry, spojky a konektory). Rayleighův rozptyl vzniká na drobných nehomogenitách hustoty skla, je dominantní neodstranitelnou ztrátou moderních vláken a řídí se zákonem α_R ~ 1/λ⁴ (při 1550 nm je ~11× slabší než při 850 nm; část zpětného rozptylu využívá OTDR). Absorpce mění světlo na teplo: vlastní absorpce křemenného skla omezuje pásmo v UV a v IR nad 1600 nm (vibrace Si–O), zatímco nečistoty OH⁻ tvoří výrazný vodní pík u 1383 nm (potlačený u vláken G.652.D).",
        "keyTerms": [
          "Rayleighův rozptyl",
          "absorpce",
          "vodní pík",
          "OTDR",
          "vnější a vnitřní ztráty"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-6",
        "difficulty": "chytak",
        "question": "Proč se při hledání ostrého ohybu na optické trase měří útlum na dvou vlnových délkách (1310 nm a 1550 nm) a jaký problém nastane při spojení odlišných vláken či konektorů UPC a APC?",
        "hint": "Porovnejte citlivost 1550 nm a 1310 nm na makroohyb, rozdílný průměr jader a geometrii čela konektorů.",
        "answer": "Delší vlnová délka 1550 nm je méně těsně vázána v jádře a je na porušení podmínky úplného odrazu při ohybu mnohem citlivější než 1310 nm; výrazně vyšší útlum při 1550 nm oproti 1310 nm tak spolehlivě indikuje makroohyb či mikroohyb (případně lze použít viditelný červený laser VFL). Nesmíme spojovat vlákna s různým průměrem jádra či NA (např. 62,5 µm do 50 µm), protože světlo mimo menší jádro uniká a ztráta přesáhne 1 dB. Stejně tak se nikdy nesmí spojit konektor UPC (kolmé čelo, modrý) s konektorem APC (čelo zkosené pod 8°, zelený), protože vznikne vzduchová mezera, velký útlum, silný zpětný odraz a riziko poškození ferulí.",
        "keyTerms": [
          "makroohyb",
          "1550 nm vs 1310 nm",
          "VFL",
          "UPC a APC",
          "rozdílná vlákna"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-7",
        "difficulty": "zkouska",
        "question": "Popište postup výpočtu útlumové bilance optické trasy. Jakou roli v ní hraje provozní rezerva, pigtail a případný atenuátor?",
        "hint": "Uveďte rovnice pro celkový útlum A a přijímaný výkon P_přij, význam R = 3 dB a počet prvků u pigtailu.",
        "answer": "Útlumová bilance sečte všechny ztráty podél trasy podle vztahu A = α·L + n_s·a_s + n_k·a_k + R, kde α·L je útlum vlákna, n_s·a_s ztráty na svárech, n_k·a_k ztráty na konektorech a R provozní rezerva (obvykle 3 dB na stárnutí a budoucí opravy). Spoj spolehlivě funguje, pokud přijímaný výkon P_přij = P_vys − A neklesne pod citlivost přijímače P_citl. Každý pigtail na konci trasy přispívá do bilance jedním konektorem i jedním svárem. Na velmi krátkých trasách může být přijímaný výkon příliš vysoký a zahltil by přijímač, proto se do cesty záměrně vkládá optický atenuátor.",
        "keyTerms": [
          "útlumová bilance",
          "provozní rezerva",
          "citlivost přijímače",
          "pigtail",
          "atenuátor"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 38,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-8",
        "difficulty": "zkouska",
        "question": "Zdůvodněte existenci tří klasických přenosových oken (850, 1310 a 1550 nm) a porovnejte technologie CWDM a DWDM.",
        "hint": "Propojte okna s útlumovou křivkou, disperzí, cenou komponent, rozestupem kanálů a zesilovačem EDFA.",
        "answer": "Přenosová okna jsou oblasti s lokálně nízkým útlumem a dostupnými zdroji/detektory (číslování je historické): 1. okno (850 nm, ~2,5 dB/km) využívá levné VCSEL/LED a křemíkové detektory pro MM spoje v budovách; 2. okno (1310 nm, ~0,35 dB/km) vyniká nulovou chromatickou disperzí; 3. okno (1550 nm, ~0,2 dB/km) leží v absolutním minimu útlumu a umožňuje nasazení zesilovačů EDFA. Vlnový multiplex WDM násobí kapacitu vlákna paralelním přenosem více vlnových délek: CWDM má široký rozestup 20 nm (18 kanálů, levné nechlazené lasery, nelze v celém rozsahu zesílit EDFA), zatímco DWDM má hustý rozestup ≤ 0,8 nm (40–96 kanálů po 100–800 Gb/s, stabilizované lasery a plná podpora EDFA).",
        "keyTerms": [
          "přenosová okna",
          "nulová disperze",
          "minimum útlumu",
          "CWDM",
          "DWDM"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-9",
        "difficulty": "chytak",
        "question": "Porovnejte optické vysílače (LED, VCSEL, FP, DFB) a přijímače (PIN, APD). Proč se u dálkových DWDM spojů nepoužívá LED ani FP laser?",
        "hint": "Zaměřte se na spektrální šířku Δλ v souvislosti s chromatickou disperzí při 1550 nm a na citlivost PIN vs. APD.",
        "answer": "LED má velmi široké spektrum (30–100 nm) a FP laser několik nm, takže při 1550 nm (kde D ≈ 17 ps/(nm·km)) by podle Δτ = D·Δλ·L způsobily obrovskou chromatickou disperzi a navíc by se nevešly do hustého kanálového rastru DWDM (0,8 nm). Proto se pro dálkové a DWDM trasy používá úzkospektrý laser DFB (a pro 850nm MM spoje v datacentrech úzkospektrý VCSEL < 1 nm). Na straně přijímače převádí světlo na proud PIN fotodioda (citlivost −18 až −26 dBm, levná) nebo lavinová APD (−28 až −34 dBm, o 5–10 dB citlivější díky vnitřnímu zesílení, ale dražší a vyžaduje vyšší napětí), přičemž pro 850 nm je materiál Si a pro 1310/1550 nm InGaAs.",
        "keyTerms": [
          "laser DFB",
          "VCSEL",
          "spektrální šířka",
          "PIN fotodioda",
          "lavinová APD"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-oq-10",
        "difficulty": "chytak",
        "question": "Jaké specifické zdravotní hrozby jsou spojeny s prací na optických vláknech a jakých šest základních bezpečnostních zásad je nutné dodržovat?",
        "hint": "Rozdělte hrozby na neviditelné IR záření (reakce oka, EDFA) a skleněné úlomky (125 µm).",
        "answer": "Infračervené záření v oknech 850–1550 nm je neviditelné, takže lidské oko nespustí obranný reflex (nemrkne ani nezúží zornici) a laser třídy 1M až 3B (IEC 60825) či systém s EDFA (výkony stovek mW) může trvale poškodit sítnici. Druhým rizikem jsou tenké úlomky skla (125 µm), které pronikají kůží nebo mohou být spolknuty. Proto platí zásady: (1) nedívat se do vlákna, (2) kontrolovat výkon měřičem v dBm či detekční kartou (mikroskop jen při vypnutém signálu), (3) odpad ukládat do nádoby na sběrné podložce, (4) na pracovišti nejíst a nepít a umýt si ruce, (5) čistit ferule IPA ubrousky a vracet krytky, (6) dodržovat minimální poloměr ohybu.",
        "keyTerms": [
          "neviditelné záření",
          "IEC 60825",
          "detekční karta",
          "úlomky skla",
          "IPA čištění"
        ],
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 44,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-12-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je přibližná doba zpoždění (doba šíření) optického signálu na 1 km délky standardního křemenného vlákna?",
        "options": [
          "asi 5 µs",
          "asi 3,3 µs",
          "asi 50 ns",
          "asi 30 ms"
        ],
        "correct": 0,
        "explanation": "Index lomu jádra křemenného vlákna je 1,45–1,47, což odpovídá rychlosti světla ≈ 205 000 km/s. Jeden kilometr tak světlo urazí přibližně za 5 µs.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kdy nastává úplný (totální) odraz světla na rozhraní dvou prostředí s indexy lomu n_1 a n_2?",
        "options": [
          "Při přechodu z řidšího prostředí do hustšího (n_1 < n_2) pod úhlem menším než θ_c.",
          "Při přechodu z hustšího prostředí do řidšího (n_1 > n_2) pod úhlem větším než mezní úhel θ_c (sin θ_c = n_2/n_1).",
          "Při jakémkoli úhlu dopadu, pokud je rozdíl indexů lomu menší než 0,3 %.",
          "Pouze tehdy, když světlo dopadá přesně kolmo k rozhraní (θ_1 = 0°)."
        ],
        "correct": 1,
        "explanation": "Úplný odraz vzniká pouze při přechodu z opticky hustšího jádra (n_1) do opticky řidšího pláště (n_2), pokud úhel dopadu od kolmice převýší mezní úhel θ_c daný vztahem sin(θ_c) = n_2 / n_1.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-3",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaké jsou standardní vnější průměry skleněného pláště (cladding) a primární akrylátové ochrany u komunikačních optických vláken?",
        "options": [
          "50 µm plášť a 125 µm primární ochrana",
          "62,5 µm plášť a 250 µm primární ochrana",
          "125 µm plášť a 250 µm primární ochrana",
          "250 µm plášť a 900 µm primární ochrana"
        ],
        "correct": 2,
        "explanation": "Standardní posloupnost průměrů u jednovidového vlákna je 9 µm (jádro) : 125 µm (skleněný plášť) : 250 µm (primární akrylátový lak) : 900 µm (sekundární ochrana).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-4",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co vyjadřuje numerická apertura (NA) optického vlákna a jaký má vliv na parametry přenosu?",
        "options": [
          "Udává maximální poloměr ohybu vlákna před jeho mechanickým zlomením.",
          "Vyjadřuje poměr ztráty výkonu k délce trasy; vyšší NA vždy snižuje útlum.",
          "Udává počet vlnových délek v systému DWDM; vyšší NA znamená menší rozestup kanálů.",
          "Vymezuje poloviční úhel akceptančního kužele θ_a; větší NA usnadňuje navázání světla (levnější zdroj), ale zvyšuje počet módů a snižuje rychlost."
        ],
        "correct": 3,
        "explanation": "Platí NA = sin(θ_a) = √(n_1² − n_2²). Větší NA pojme širší kužel světla (hodí se pro levné LED), ale zároveň umožní šíření více módů, což zvyšuje módovou disperzi.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 16,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jakou přelomovou myšlenku ukázali Charles Kao a George Hockham v roce 1966 a jakou praktickou hranici útlumu stanovili?",
        "options": [
          "Že vysoký útlum skla způsobují nečistoty (nikoli sklo samotné) a hranicí pro praktické telekomunikační použití je 20 dB/km.",
          "Že pro přenos světla stačí pouze plastové jádro bez jakéhokoli pláště s útlumem 1000 dB/km.",
          "Že jednovidové vlákno musí pracovat výhradně v pásmu 850 nm s útlumem pod 0,01 dB/km.",
          "Že světlo lze ve skle zesilovat pouze elektrickými regenerátory každých 100 m."
        ],
        "correct": 0,
        "explanation": "Charles Kao (Nobelova cena za fyziku 2009) v roce 1966 prokázal, že za vysoký útlum tehdejších skel (1000 dB/km) mohou nečistoty, a stanovil hranici použitelnosti 20 dB/km, které dosáhla firma Corning v roce 1970.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-6",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Čím se vyznačuje optická modulace PAM4 oproti základní modulaci OOK / NRZ?",
        "options": [
          "Využívá pouze dvě úrovně jasu, ale zdvojnásobuje frekvenci nosného laseru.",
          "Využívá čtyři úrovně jasu (2 bity na symbol), čímž zdvojnásobuje přenosovou rychlost při stejné šířce pásma (typicky 50–200 Gb/s na kanál).",
          "Mění výhradně polarizaci světla bez změny intenzity a používá se jen u plastových vláken.",
          "Je to koherentní modulace se 16 stavy fáze určená jen pro podmořské kabely nad 10 000 km."
        ],
        "correct": 1,
        "explanation": "OOK/NRZ přenáší 1 bit na symbol (svítí/nesvítí), zatímco PAM4 má čtyři úrovně výkonu (2 bity na symbol), což zdvojnásobuje datovou rychlost bez nároku na dvojnásobnou šířku pásma.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 9,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou funkci plní v moderním optickém uzlu prvky EDFA a ROADM?",
        "options": [
          "EDFA převádí světlo na elektrický signál a ROADM jej zpětně kóduje do NRZ.",
          "EDFA slouží k mechanickému svařování vláken a ROADM k měření zpětného rozptylu.",
          "EDFA opticky zesiluje všechny přítomné kanály najednou bez převodu na elektřinu; ROADM softwarově přidává nebo vyjímá konkrétní vlnové délky.",
          "EDFA filtruje vodní pík u 1383 nm a ROADM převádí jednovidový signál na mnohovidový."
        ],
        "correct": 2,
        "explanation": "EDFA (Erbium-Doped Fiber Amplifier) zesiluje všechny kanály najednou čistě v optické doméně bez O/E/O konverze a ROADM (Reconfigurable Optical Add-Drop Multiplexer) umožňuje softwarově vyjmout či přidat vybrané vlnové délky.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 10,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-8",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Proč má mnohovidové vlákno s gradientním indexem lomu mnohonásobně menší módovou disperzi než vlákno se skokovým indexem?",
        "options": [
          "Protože má průměr jádra pouze 9 µm a vede jen jediný základní mód.",
          "Protože pracuje výhradně na vlnové délce 1550 nm, kde disperze neexistuje.",
          "Protože zcela pohlcuje všechny šikmé paprsky v plášti a propouští jen osový paprsek.",
          "Protože index lomu od osy k okraji plynule klesá – paprsky na delší dráze u okraje se v prostředí s nižším n šíří rychleji, což vyrovnává dobu průchodu."
        ],
        "correct": 3,
        "explanation": "V gradientním vlákně je n nejvyšší v ose a směrem k okraji plynule klesá. Paprsky se plynule ohýbají zpět k ose a na okrajích s nižším n letí rychleji (v = c/n), takže dorazí téměř současně s osovým paprskem.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 21,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která z následujících kombinací norem a kategorií vláken je uvedena správně?",
        "options": [
          "OM3 má jádro 50 µm, tyrkysovou barvu a B·L = 2000 MHz·km; G.657 je jednovidové vlákno odolné proti ohybu.",
          "OM1 má jádro 50 µm, žlutou barvu a dosah 400 m na 10 Gb/s; G.652.D má vysoký vodní pík.",
          "OM4 má jádro 9 µm, limetkovou barvu a nulovou chromatickou disperzi při 1550 nm.",
          "OS2 je mnohovidové vnitřní vlákno s oranžovou propojkou a jádrem 62,5 µm."
        ],
        "correct": 0,
        "explanation": "OM3 (50 µm, tyrkysová) nabízí efektivní modální šířku pásma 2000 MHz·km (dosah 300 m při 10 Gb/s) a G.657 označuje ohybově odolná jednovidová vlákna pro FTTH a budovy (poloměr ohybu 5–10 mm).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Do optického vlákna délky L = 20 km vstupuje výkon P_vst = 1 mW a na výstupu je naměřen výkon P_výst = 0,4 mW. Jaký je přibližný měrný útlum α tohoto vlákna?",
        "options": [
          "0,40 dB/km",
          "0,20 dB/km",
          "3,98 dB/km",
          "0,02 dB/km"
        ],
        "correct": 1,
        "explanation": "Celkový útlum je 10·log₁₀(1 / 0,4) ≈ 3,98 dB. Po vydělení délkou L = 20 km získáme měrný útlum α = 3,98 / 20 ≈ 0,20 dB/km.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 25,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-11",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Které tvrzení přesně vystihuje rozdíl mezi útlumem a disperzí v optickém vlákně?",
        "options": [
          "Disperze snižuje pouze výkon signálu a lze ji odstranit zařazením optického zesilovače EDFA.",
          "Útlum omezuje maximální přenosovou rychlost, zatímco disperze omezuje pouze maximální délku trasy.",
          "Útlum zmenšuje impulzy a omezuje vzdálenost (lze jej vyrovnat zesílením), kdežto disperze impulzy rozmazává, omezuje rychlost a zesílením ji odstranit nelze.",
          "V jednovidových vláknech při 1550 nm neexistuje ani útlum, ani žádný druh disperze."
        ],
        "correct": 2,
        "explanation": "Zesilovač obnoví amplitudu zeslabeného signálu (řeší útlum), ale již časově rozmazané a překrývající se impulzy (disperze / ISI) zesílením nezúží.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Standardní jednovidové vlákno má na vlnové délce 1550 nm koeficient chromatické disperze D = 17 ps/(nm·km). Jaké bude časové rozšíření impulzu Δτ na trase délky L = 80 km při použití zdroje se spektrální šířkou Δλ = 0,1 nm?",
        "options": [
          "1,36 ps",
          "13,6 ps",
          "1360 ps",
          "136 ps"
        ],
        "correct": 3,
        "explanation": "Podle vztahu Δτ = D · Δλ · L = 17 · 0,1 · 80 = 136 ps. Pro přenos 10 Gb/s (kde jeden bit trvá 100 ps) je toto rozšíření již příliš velké.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-13",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Mnohovidové vlákno OM3 má garantovaný součin šířky pásma a délky B·L = 2000 MHz·km. Jakou šířku pásma B nabídne toto vlákno na trase dlouhé 300 m?",
        "options": [
          "přibližně 6,7 GHz",
          "přibližně 0,6 GHz",
          "přibližně 2,0 GHz",
          "přibližně 60 GHz"
        ],
        "correct": 0,
        "explanation": "Ze vztahu B = (B · L) / L = 2000 MHz·km / 0,3 km = 6667 MHz ≈ 6,7 GHz.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 29,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Co způsobuje tzv. vodní pík v útlumové křivce křemenného vlákna kolem vlnové délky 1383 nm?",
        "options": [
          "Rayleighův rozptyl na krystalických zrnech oxidu germaničitého.",
          "Absorpce na stopových nečistotách hydroxylových iontů OH⁻ zachycených ve skle.",
          "Vlastní infračervená absorpce vyvolaná vibracemi vazeb Si–O.",
          "Mikroohyby kabelu způsobené zamrznutím gelu v sekundární trubičce."
        ],
        "correct": 1,
        "explanation": "Stopy vody ve formě iontů OH⁻ způsobují silný absorpční pík u 1383 nm (a menší u 1240 a 950 nm). Moderní vlákna G.652.D mají tento vodní pík potlačený.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 32,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-15",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Jak závisí Rayleighův rozptyl α_R na vlnové délce λ a kolikrát je přibližně silnější při 850 nm oproti 1550 nm?",
        "options": [
          "α_R ~ 1/λ; při 850 nm je přibližně 1,8× silnější.",
          "α_R ~ 1/λ²; při 850 nm je přibližně 3,3× silnější.",
          "α_R ~ 1/λ⁴; při 850 nm je přibližně 11× silnější.",
          "α_R ~ λ⁴; při 850 nm je přibližně 11× slabší."
        ],
        "correct": 2,
        "explanation": "Rayleighův rozptyl klesá se čtvrtou mocninou vlnové délky (α_R ~ 1/λ⁴). Poměr činí (1550 / 850)⁴ ≈ 11, což vysvětluje výrazně vyšší útlum prvního okna (850 nm).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-16",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Který jev spolehlivě odhalí porovnávací měření útlumu optické trasy na 1310 nm a 1550 nm, jestliže je útlum při 1550 nm výrazně vyšší než při 1310 nm?",
        "options": [
          "Zvýšený Rayleighův rozptyl v důsledku stárnutí preformy.",
          "Přítomnost vodního píku OH⁻ u vlákna G.652.D.",
          "Použití konektoru LC místo konektoru SC na straně přijímače.",
          "Ostrý ohyb vlákna (makroohyb nebo mikroohyb), protože 1550 nm je na ohyb citlivější než 1310 nm."
        ],
        "correct": 3,
        "explanation": "U zdravého vlákna je útlum nižší na 1550 nm (0,2 dB/km) než na 1310 nm (0,35 dB/km). Obrácený poměr s výrazně vyšším útlumem při 1550 nm je typickým znakem ohybových ztrát.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-17",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký je hlavní rozdíl mezi optickými konektory s broušením UPC a APC?",
        "options": [
          "UPC (modrá) má kolmé čelo se zpětným odrazem < −50 dB; APC (zelená) má čelo zkosené pod 8° se zpětným odrazem < −60 dB a nikdy se nesmí spojovat navzájem.",
          "UPC (zelená) je pro vícevidová vlákna a APC (modrá) výhradně pro plastová vlákna POF.",
          "UPC má feruli 2,5 mm (SC) a APC označuje výhradně feruli 1,25 mm (LC).",
          "UPC a APC se liší jen barvou krytky a lze je bez jakékoli ztráty libovolně propojovat."
        ],
        "correct": 0,
        "explanation": "Zkosení čela o 8° u zeleného konektoru APC odkloní odražené světlo do pláště, takže zpětný odraz klesne pod −60 dB (vhodné pro FTTH a kabelovou TV). Spojení UPC a APC způsobí velkou ztrátu a poškození čel.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "V čem se liší lavinová fotodioda (APD) od běžné PIN fotodiody při O/E převodu?",
        "options": [
          "APD pracuje pouze na 850 nm, zatímco PIN pouze na 1550 nm.",
          "APD má vnitřní zesílení, je o 5–10 dB citlivější (−28 až −34 dBm), ale vyžaduje vyšší napětí a je dražší.",
          "APD je o 5–10 dB méně citlivá než PIN, ale nevyžaduje žádné napájecí napětí.",
          "APD slouží jako vysílač v systémech DWDM, zatímco PIN jako přijímač v systémech CWDM."
        ],
        "correct": 1,
        "explanation": "PIN fotodioda je jednoduchá, levná a rychlá (citlivost −18 až −26 dBm). Lavinová APD využívá vnitřní lavinové zesílení, dosahuje citlivosti −28 až −34 dBm, ale potřebuje vyšší napětí a je dražší.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 43,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Skleněný plášť (cladding) o průměru 125 µm slouží pouze jako mechanická ochrana jádra před vlhkostí a otěrem.",
        "correct": false,
        "explanation": "Nepravda. Plášť je nezbytnou optickou součástí vlákna s o 0,3–1 % nižším indexem lomu, která vytváří rozhraní pro úplný odraz. Mechanickou ochranu zajišťuje až primární akrylátová vrstva (250 µm) a sekundární ochrana (900 µm).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "U jednovidového vlákna světlo částečně proniká i do pláště, takže průměr módového pole (MFD ≈ 9,2 µm) je větší než fyzický průměr jádra.",
        "correct": true,
        "explanation": "Pravda. Jádro jednovidového vlákna má průměr kolem 8–10 µm (schematicky ~8 µm), ale rozložení intenzity základního módu zasahuje částečně i do pláště, proto je efektivní světelná stopa (MFD ≈ 9,2 µm) širší než samotné jádro.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-21",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "První přenosové okno (850 nm) nese označení „první“, protože vykazuje ze všech tří oken nejnižší měrný útlum.",
        "correct": false,
        "explanation": "Nepravda. Číslování přenosových oken odpovídá historii vývoje (70., 80., 90. léta), nikoli kvalitě. Nejnižší útlum (≈ 0,2 dB/km) má třetí okno na 1550 nm, zatímco 1. okno (850 nm) má útlum ≈ 2,5 dB/km.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 40,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pokud je optická trasa na koncích zakončena navařenými pigtaily, započítá se do útlumové bilance každý pigtail jako jeden konektor a jeden svár.",
        "correct": true,
        "explanation": "Pravda. Pigtail je krátký kus vlákna s továrním konektorem na jednom konci a holým vláknem na druhém konci, které se přivaří ke kabelu trasy – do bilance tedy přidá 1 konektor + 1 svár.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Hrubý vlnový multiplex CWDM lze v celém jeho rozsahu (1271–1611 nm) zesilovat standardním optickým zesilovačem EDFA.",
        "correct": false,
        "explanation": "Nepravda. V celém rozsahu CWDM nelze optické zesilovače EDFA použít; EDFA zesiluje v pásmu C okolo 1550 nm, kde pracuje hustý multiplex DWDM.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Záření v komunikačních pásmech 850–1550 nm je neviditelné, takže lidské oko nespustí mrkací reflex ani zúžení zornice a hrozí poškození sítnice.",
        "correct": true,
        "explanation": "Pravda. Právě proto, že oko infračervené záření nevnímá a nereaguje reflexivně, je přísně zakázáno dívat se do konce vlákna nebo do konektoru (i přes mikroskop) bez ověření vypnutého signálu.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 44,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Dopováním křemenného skla oxidem germanatým (GeO₂) se index lomu zvyšuje, zatímco příměs ___ index lomu snižuje.",
        "acceptedAnswers": [
          "fluor",
          "fluoru",
          "F"
        ],
        "displayAnswer": "fluor",
        "explanation": "GeO₂ zvyšuje index lomu (typicky pro jádro vlákna), zatímco dopování fluorem index lomu snižuje (využívá se při úpravě pláště).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 11,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-26",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Rozšíří-li disperze světelný impulz natolik, že zasáhne do sousedního bitu a přijímač nerozliší 1 a 0, vzniká tzv. mezisymbolová interference se zkratkou ___.",
        "acceptedAnswers": [
          "ISI",
          "isi"
        ],
        "displayAnswer": "ISI",
        "explanation": "Mezisymbolová interference (angl. Inter-Symbol Interference) se standardně označuje zkratkou ISI a představuje hlavní limitaci přenosové rychlosti danou disperzí.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Nejmenší typický útlum (0,02–0,1 dB) vykazuje trvalé spojení dvou vláken vyrovnaných kamerami zvané fúzní ___.",
        "acceptedAnswers": [
          "svár",
          "svar"
        ],
        "displayAnswer": "svár",
        "explanation": "Fúzní svár má ztrátu pouhých 0,02–0,1 dB (oproti 0,1–0,5 dB u mechanické spojky a 0,2–0,5 dB u konektoru), protože svářečka přesně vyrovná jádra kamerami.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Nejrozšířenější optický konektor s ferulí o průměru 1,25 mm, používaný v datacentrech a modulech SFP, má dvoupísmenné označení ___.",
        "acceptedAnswers": [
          "LC",
          "lc"
        ],
        "displayAnswer": "LC",
        "explanation": "Konektor LC má zmenšenou feruli 1,25 mm (polovina oproti SC/FC/ST s 2,5 mm), což umožňuje vysokou hustotu portů na modulech SFP a v datacentrech.",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-29",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Optická trasa dlouhá 40 km má vlákno s měrným útlumem 0,22 dB/km (8,8 dB), 11 svárů po 0,05 dB (0,55 dB), 2 konektory po 0,5 dB (1,0 dB) a provozní rezervu 3,0 dB. Při výkonu vysílače 0 dBm bude výkon na přijímači ___ dBm (včetně znaménka).",
        "acceptedAnswers": [
          "-13,35",
          "-13.35",
          "−13,35",
          "−13.35"
        ],
        "displayAnswer": "-13,35",
        "explanation": "Celkový útlum A = 8,8 + 0,55 + 1,0 + 3,0 = 13,35 dB. Výkon na přijímači je P_přij = 0 − 13,35 = −13,35 dBm (při citlivosti −24 dBm zbývá ještě 10,65 dB rezervy navíc).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 39,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-12-q-30",
        "type": "fill",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Druhé přenosové okno okolo vlnové délky ___ nm má u standardního jednovidového vlákna G.652 nulovou chromatickou disperzi.",
        "acceptedAnswers": [
          "1310",
          "1 310"
        ],
        "displayAnswer": "1310",
        "explanation": "U vlákna G.652 se materiálová a vlnovodová složka chromatické disperze vzájemně vyruší právě kolem vlnové délky 1310 nm (2. přenosové okno, útlum ≈ 0,35 dB/km).",
        "ref": {
          "file": "12. Optická vlákna.pdf",
          "page": 28,
          "kind": "pdf"
        }
      }
    ]
  },
  {
    "id": "mt-13",
    "num": 13,
    "code": "MT 13",
    "title": "Lasery – konstrukce, princip, klasifikace a použití",
    "shortTitle": "Lasery",
    "sourceFiles": [
      "13. Lasery.pdf"
    ],
    "pptSupplement": false,
    "diagramId": "laser_physics",
    "estimatedMinutes": 30,
    "tags": [
      "Lasery",
      "Stimulovaná emise",
      "Inverze populace",
      "Optický rezonátor",
      "Pulzní režim",
      "Laserová bezpečnost",
      "Metrologie"
    ],
    "summary": {
      "overview": "Přednáška seznamuje s fyzikálním principem laseru jako kvantového generátoru a zesilovače koherentního optického záření založeného na stimulované emisi a inverzi populace. Detailně rozebírá stavbu laseru, chování optického rezonátoru, parametry svazku, kontinuální i pulzní režimy a energetickou účinnost jednotlivých typů zdrojů. Závěr je věnován klasifikaci a bezpečnosti práce s lasery podle ČSN EN 60825-1 a jejich aplikacím v průmyslu, metrologii, komunikacích, medicíně a vědě.",
      "sections": [
        {
          "heading": "Úvod, historie a vlastnosti laserového záření",
          "bullets": [
            "**Definice laseru**: Zkratka **LASER** znamená *Light Amplification by Stimulated Emission of Radiation* (zesilování světla pomocí stimulované emise záření); jde o kvantový generátor a zesilovač koherentního optického záření pokrývající UV, VIS i IR oblast od mW (ukazovátka) po kW (průmysl) a až PW ve špičce ultrakrátkých pulzů.",
            "**Klíčové historické milníky**: 1917 Albert Einstein teoreticky předpověděl stimulovanou emisi; 1954 Townes, Basov a Prochorov sestrojili mikrovlnný MASER (Nobelova cena 1964); 1960 Theodore Maiman zprovoznil první rubínový laser (694 nm, pulzní provoz, článek vyšel v Nature poté, co jej Physical Review Letters odmítl).",
            "**Další vývoj a Nobelova cena 2018**: V letech 1960–1964 vznikly lasery He-Ne (1960), polovodičový (1962), Nd:YAG a CO₂ (1964); v 80.–90. letech nastoupila masová technika (CD, tiskárny, optické sítě); Nobelova cena za fyziku 2018 byla udělena za optickou pinzetu (využití hybnosti světla) a zesilování čirpovaných pulzů CPA.",
            "**Vlnová a částicová povaha světla**: Při šíření a interferenci se světlo chová jako elektromagnetická vlna (`c = λ · f`, v látce `v = c / n`, kde se zkracuje vlnová délka λ, ale frekvence f zůstává stejná); při interakci s látkou si vyměňuje energii po kvantech – fotonech o energii `E = h · f = h · c / λ` (`P = Φ · E`).",
            "**Čtyři typické vlastnosti laseru**: Monochromatičnost (úzké spektrální pásmo, není absolutní – kratší pulz vyžaduje širší spektrum), koherence (časová i prostorová korelace fáze, není absolutní), směrovost (malá divergence θ, průměr stopy roste jako `Δd ≈ θ · L`) a vysoká intenzita po zaostření."
          ],
          "table": {
            "caption": "Srovnání laseru s běžnými zdroji světla (snímek 7)",
            "headers": [
              "Zdroj světla",
              "Mechanismus vzniku",
              "Směrovost vyzařování",
              "Koherence"
            ],
            "rows": [
              [
                "Žárovka",
                "Tepelné záření vlákna (spojité spektrum)",
                "Do všech směrů",
                "Nekoherentní"
              ],
              [
                "LED",
                "Spontánní rekombinace nosičů v polovodiči",
                "Široký úhel",
                "Omezená"
              ],
              [
                "Laser",
                "Stimulovaná emise v rezonátoru",
                "Úzký směrovaný svazek",
                "Vysoká (závisí na šířce čáry)"
              ]
            ]
          },
          "callout": {
            "type": "exam",
            "title": "Pozor na zkratku a absolutnost vlastností",
            "text": "Ani monochromatičnost, ani koherence laseru nejsou absolutní. Časová koherence omezuje maximální rozdíl optických drah při interferenci a je dána počtem, šířkou a stabilitou podélných módů. Navíc čím kratší je transformačně omezený pulz, tím širší spektrum vyžaduje."
          }
        },
        {
          "heading": "Fyzikální princip činnosti: emise, inverze populace a práh",
          "bullets": [
            "**Energetické hladiny a pásy**: Atomy, molekuly a ionty mají diskrétní stacionární stavy (mezi nimi neleží dovolený stav), pevné látky a polovodiče tvoří energetické pásy. Pro rezonanční přechod platí `E_2 - E_1 = h · f`.",
            "**Tři základní interakce**: Při **absorpci** atom pohltí foton a přejde z `E_1` na `E_2` (na čerpací λ dodává energii, na laserové λ svazek zeslabuje). Při **spontánní emisi** excitovaný atom po uplynutí statistické doby života `τ = 1 / (A_zář + A_nezář)` samovolně vyzáří foton s náhodným směrem i fází (zdroj optického šumu, ale i iniciátor oscilací). Při **stimulované emisi** dopadající foton vyvolá přechod dolů a vzniknou dva totožné fotony (shodná frekvence, směr i polarizace).",
            "**Inverze populace (`N_2 > N_1`)**: V termodynamické rovnováze je většina atomů v základním stavu (`N_1 > N_2`) a převažuje absorpce. Pro zesilování světla je nutné dosáhnout inverze populace (`N_2 > N_1`), kdy převažuje stimulovaná emise nad absorpcí.",
            "**Tříhladinový a čtyřhladinový systém**: V uzavřeném dvouhladinovém systému s rezonančním nekoherentním čerpáním lze docílit nejvýše vyrovnání populací. Tříhladinový laser (např. rubín) čerpá do `E_3`, rychle nezářivě přechází na metastabilní `E_2` a svítí přechodem na základní hladinu `E_1`. Čtyřhladinový laser (Nd:YAG, He-Ne, CO₂) má dolní laserovou hladinu `E_2` nad základním stavem `E_1`, z níž se atomy rychle vyprazdňují, takže inverze se udržuje podstatně snáze.",
            "**Iniciace a práh laseru**: Laser funguje jako optický oscilátor (zesilovač + kladná zpětná vazba zrcadly). Oscilace odstartuje spontánně emitovaný foton podél osy. **Prahová podmínka** nastává, když se zesílení za oběh vyrovná ztrátám za oběh (pohlcení, rozptyl, výstup zrcadly). Pod prahem převládá spontánní emise (režim LED), nad prahem výstupní výkon prudce roste."
          ],
          "table": {
            "caption": "Čtyři základní způsoby čerpání aktivního prostředí (snímek 14)",
            "headers": [
              "Způsob čerpání",
              "Fyzikální princip",
              "Typické lasery"
            ],
            "rows": [
              [
                "Optické čerpání",
                "Excitace pohlcením světla výbojky nebo čerpacího laseru (diody)",
                "Pevnolátkové, vláknové, barvivové"
              ],
              [
                "Elektrický výboj",
                "Urychlené elektrony ve výboji narážejí do atomů plynu",
                "He-Ne, CO₂, argonový, excimerový"
              ],
              [
                "Elektrický proud",
                "Přímá injekce elektronů a děr v propustném směru PN přechodu",
                "Polovodičové laserové diody"
              ],
              [
                "Chemická reakce",
                "Energie se uvolňuje přímo chemickou reakcí plynů v prostředí",
                "Chemické lasery (výzkum, vojenství)"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Metastabilní stav jako klíč k inverzi",
            "text": "Aby se podařilo udržet dostatečný počet atomů na horní laserové hladině, musí jít o metastabilní stav: zatímco běžná doba života excitovaného stavu je řádově `10^-8 s` (10 ns), na metastabilní hladině atom setrvá zhruba `10^-3 s` (1 ms) – tedy 100 000× déle."
          }
        },
        {
          "heading": "Stavba laseru, optický rezonátor a parametry svazku",
          "bullets": [
            "**Tři hlavní části laseru**: Aktivní prostředí (určuje vlnovou délku, výkon, způsob čerpání, režim i účinnost), zdroj čerpání a optický rezonátor (dvě zrcadla – koncové vysoce odrazné a výstupní polopropustné; u polovodičových diod jej tvoří čela čipu nebo distribuované struktury, u vláken Braggovy mřížky).",
            "**Hostitelská matrice a dopant**: U pevnolátkových laserů dodávají zesílení příměsové ionty (`Nd^3+`, `Cr^3+`, `Yb^3+`, `Er^3+`), například u Nd:YAG jsou ionty `Nd^3+` v krystalu yttrito-hlinitého granátu `Y_3Al_5O_12`. U polovodičů vzniká zesílení přímo mezi energetickými pásy bez dopovaných krystalů.",
            "**Stojatá vlna v rezonátoru**: Protiběžné vlny v lineárním rezonátoru délky L vytvářejí stojaté pole. Podélné módy splňují rezonanční podmínku `L = q · λ / 2`, kde celé číslo q udává řád podélného módu (např. pro `L = 0,30 m` a `λ = 632,8 nm` vychází `q ≈ 9,48 · 10^5`).",
            "**Parametry svazku**: Profil intenzity má zpravidla Gaussův tvar zvonu; úhlové rozšiřování popisuje divergence θ (`d ≈ d_0 + z · θ`), přičemž příčné módy a nižší kvalita svazku divergenci zvětšují a omezují fokusaci. Důležitým parametrem je také polarizace a šířka spektrální čáry."
          ]
        },
        {
          "heading": "Provozní režimy, generace krátkých pulzů a chlazení",
          "bullets": [
            "**Kontinuální (CW) vs. pulzní režim**: CW laser vyzařuje nepřetržitě (např. He-Ne v interferometrii), zatímco pulzní laser emituje oddělené pulzy charakterizované energií `E_p`, délkou τ a opakovací frekvencí f.",
            "**Špičkový a střední výkon**: Pro pravidelnou sérii shodných obdélníkových pulzů platí špičkový výkon `P_š = E_p / τ` a střední výkon `P_stř = E_p · f`. Například při `E_p = 1 mJ`, `τ = 10 ns` a `f = 1 kHz` dosahuje `P_š = 100 kW`, zatímco `P_stř` je jen `1 W`.",
            "**Tři techniky generace krátkých pulzů**: Modulace čerpání (µs až ns, např. proudem u diod pro komunikace a dálkoměry), Q-spínání (dočasně vysoké ztráty akumulují excitace, následné rychlé snížení ztrát uvolní ns/MW pulz pro značení či odstraňování tetování) a synchronizace módů (pevné fáze podélných módů dávají ps až fs pulzy; `1 fs = 10^-15 s` odpovídá dráze světla ve vakuu ~0,30 µm).",
            "**Celková účinnost a tepelné jevy**: Účinnost `η = P_opt / P_el` se pohybuje od ~0,1 % u He-Ne přes 1–3 % (Nd:YAG čerpaný výbojkou), 10–20 % (Nd:YAG čerpaný diodami a CO₂) a 30–50 % (vláknový laser) až po 30–70 % u laserových diod. Neodvedené ztráty vytvářejí tepelné gradienty, které mění index lomu a způsobují efekt **tepelné čočky**, posun vlnové délky či poškození součástek.",
            "**Způsoby chlazení**: Vzduchové chlazení (konvekce/chladiče pro nízkovýkonové diody), kapalinové chlazení vodním uzavřeným okruhem s chillerem (průmyslové lasery) a přesná termoelektrická stabilizace Peltierovým článkem (metrologické a telekomunikační diody)."
          ],
          "callout": {
            "type": "warning",
            "title": "Tepelná čočka a ztrátový výkon",
            "text": "Při optickém výkonu průmyslového vláknového laseru 2 kW a celkové účinnosti 40 % činí elektrický příkon 5 kW a plné 3 kW se mění na odpadní teplo. Bez účinného chlazení vzniká tepelná čočka deformující svazek."
          }
        },
        {
          "heading": "Rozdělení a přehled druhů laserů podle aktivního prostředí",
          "bullets": [
            "**Plynové lasery**: Čerpají se elektrickým výbojem; patří sem He-Ne (632,8 nm, mW, CW – interferometrie a seřizování), CO₂ (10,6 µm, W až desítky kW – řezání, gravírování, chirurgie), argonový (488 a 514,5 nm) a UV pulzní excimerové lasery ArF (193 nm) a KrF (248 nm) pro litografii čipů a oční chirurgii.",
            "**Pevnolátkové lasery (dnes převážně DPSS)**: Rubínový (`Cr^3+` v `Al_2O_3`, 694 nm, tříhladinový), Nd:YAG (1064 nm; zdvojením frekvence SHG v nelineárním krystalu při fázovém přizpůsobení vzniká zelených 532 nm), Ti:safír (650–1100 nm, laditelný, fs pulzy) a diskový Yb:YAG (1030 nm, kW – tenký disk omezuje tepelné gradienty).",
            "**Vláknové lasery**: Aktivní ionty Yb, Er nebo Tm v jádru vlákna, čerpané diodami; mají velký poměr povrchu k objemu (snadný odvod tepla), vysokou účinnost 30–50 %, svařené spoje bez seřizování a rezonátor tvořený vláknovými Braggovými mřížkami (periodická změna indexu lomu jako vlnově selektivní zrcadlo). Erbiové zesilovače pracují na 1550 nm v optických sítích.",
            "**Polovodičové lasery (laserové diody)**: Stimulovaná rekombinace elektronů a děr po překročení prahového proudu; mají kompaktní čip, vysokou účinnost a rychlou proudovou modulaci. Omezením je rozdílná (eliptická) divergence u hranových diod, teplotní posun λ a citlivost na proudové špičky a ESD.",
            "**Barvivové (kapalinové) a speciální lasery**: Roztoky organických barviv (Rhodamin, Fluorescein, Alizarin, Kumarin) v etanolu či vodě umožňují spojité přelaďování difrakční mřížkou nebo ladicím hranolem pro spektroskopii. Mezi speciální patří kvantové kaskádové lasery (střední IR mezi podhladinami), chemické lasery a lasery na volných elektronech FEL (svazek z urychlovače v periodickém magnetickém poli, laditelný až do RTG, např. European XFEL)."
          ],
          "table": {
            "caption": "Srovnání parametrů nejvýznamnějších laserů (snímky 33 a 38)",
            "headers": [
              "Typ laseru",
              "Vlnová délka",
              "Typický výkon / režim",
              "Hlavní použití"
            ],
            "rows": [
              [
                "Excimerový ArF / KrF",
                "193 / 248 nm (UV)",
                "W až stovky W, pulzní",
                "Litografie čipů, ablace rohovky (LASIK)"
              ],
              [
                "He-Ne",
                "632,8 nm (červená)",
                "0,5–50 mW, CW",
                "Interferometrie, seřizování, výuka"
              ],
              [
                "Nd:YAG",
                "1064 nm (SHG 532 nm)",
                "W až kW, CW i pulzní",
                "Svařování, značení, medicína"
              ],
              [
                "Ti:safír",
                "650–1100 nm",
                "W, fs pulzy",
                "Spektroskopie, ultrarychlý výzkum"
              ],
              [
                "Vláknový (Yb)",
                "≈ 1070 nm (NIR)",
                "W až desítky kW, CW/pulzní",
                "Řezání a svařování kovů, 3D tisk"
              ],
              [
                "Laserová dioda",
                "405–1550 nm",
                "mW až W, CW / modulovaný",
                "Optické sítě, disky, čerpání, ukazovátka"
              ],
              [
                "CO₂",
                "10,6 µm (IR)",
                "10 W až 20 kW, CW/pulzní",
                "Řezání a gravírování nekovů/kovů, chirurgie"
              ]
            ]
          }
        },
        {
          "heading": "Bezpečnost práce s lasery a klasifikace (ČSN EN 60825-1)",
          "bullets": [
            "**Biologické účinky podle vlnové délky**: UV-C (180–280 nm) a UV-B (280–315 nm) poškozují rohovku (zánět), UV-A (315–400 nm) způsobuje fotochemický zákal čočky. Viditelné světlo (400–780 nm) a blízké IR-A (780–1400 nm) pronikají až na sítnici, kde je oční optika fokusuje do malé stopy a hrozí trvalé popálení sítnice. IR-B (1,4–3 µm) a IR-C (3 µm–1 mm) pohlcuje hlavně rohovka a čočka.",
            "**Skryté riziko neviditelného IR-A a odrazů**: Záření např. Nd:YAG (1064 nm) dopadá na sítnici, ale nevyvolává ochrannou averzní reakci (mrkací reflex na jas). Nebezpečný je přímý svazek i zrcadlový odraz; u laserů třídy 4 ohrožuje zrak i difúzní odraz a vzniká riziko požáru.",
            "**Další provozní rizika**: Vysoké napětí v napájecích zdrojích, toxické aerosoly a plyny uvolňované při zpracování materiálů a zapálení hořlavin.",
            "**Hierarchie ochranných opatření**: 1. Technická (kryty, blokování dveří – interlock, klíčový spínač, nouzové vypnutí, vedení svazku mimo úroveň očí), 2. Organizační (školení, vymezený prostor, odpovědná osoba), 3. Značení (výstražný trojúhelník a štítek s třídou, λ a výkonem), 4. Ochranné brýle (doplněk podle λ, expozice a odolnosti filtru; optická hustota `OD = 5` znamená propustnost `10^-5`, avšak samotná OD nezaručuje vhodnost ochrany)."
          ],
          "table": {
            "caption": "Klasifikace laserů podle ČSN EN 60825-1 (snímek 36)",
            "headers": [
              "Třída",
              "Orientační mez (VIS CW)",
              "Charakteristika rizika a příklady"
            ],
            "rows": [
              [
                "1 / 1M",
                "V mezích třídy 1",
                "Bezpečný při běžném použití; u 1M může pozorování optikou zvýšit riziko (tiskárny, CD/DVD, optické spoje)"
              ],
              [
                "2 / 2M",
                "Do 1 mW",
                "Viditelný svazek, oko chrání krátká averzní reakce; u 2M optické pomůcky zvyšují riziko (čtečky, ukazovátka, nivelace)"
              ],
              [
                "3R",
                "Do 5 mW",
                "Přímé pozorování svazku je nebezpečné (výkonnější ukazovátka, stavební lasery)"
              ],
              [
                "3B",
                "Do 500 mW",
                "Nebezpečný přímý svazek i zrcadlový odraz (laboratorní lasery, laserové show)"
              ],
              [
                "4",
                "Nad 500 mW",
                "Ohrožuje oko i kůži, nebezpečný i difúzní odraz a riziko požáru (řezací, svařovací a chirurgické lasery)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Ochranné brýle a samotná hodnota OD",
            "text": "Optická hustota udává zeslabení filtru (`OD = 5` znamená propustnost `10^-5`). Při výběru brýlí ale nestačí kontrolovat jen OD – rozhodující je přesné pásmo vlnových délek, režim (CW vs. pulzní) a tepelná/mechanická odolnost filtru proti propálení."
          }
        },
        {
          "heading": "Použití laserů v průmyslu, metrologii, komunikacích, medicíně a vědě",
          "bullets": [
            "**Průmyslové technologie**: Tavné řezání (asistenční plyn vyfukuje taveninu), svařování (tepelný vs. hluboký průvarový režim), značení/gravírování, 3D tisk kovů tavením prášku po vrstvách (SLM), kalení a čištění povrchů, litografie čipů (excimerové lasery a EUV zdroje).",
            "**Metrologie vzdálenosti**: Časová metoda ToF (`d = c · t / 2`, nutná korekce na index lomu prostředí; pro `t = 66,7 ns` je `d ≈ 10 m`), fázová metoda (více modulačních frekvencí potlačuje nejednoznačnost vzdálenosti) a laserová triangulace (geometrie vysílače a kamery).",
            "**Interferometrie a speciální měření**: Interferometrie využívá koherenci ke sčítání rozdělených svazků; počet prošlých proužků N určuje posunutí `Δx = N · λ / 2` (např. při `λ = 632,8 nm` a `N = 1000` je `Δx ≈ 316,4 µm`). Dále LiDAR (3D mapování), laserová Dopplerovská anemometrie/vibrometrie, stavební lasery a absorpční spektroskopie.",
            "**Komunikace a běžný život**: Optické sítě na 1310 a 1550 nm s vlnovým multiplexem (WDM), optické disky (CD 780 nm, DVD 650 nm, Blu-ray 405 nm), laserové tiskárny (nabití fotoválce, toner, tepelná fixace), čtečky kódů a pole VCSEL laserů v mobilech (rozpoznávání obličeje, ToF ostření).",
            "**Medicína a špičková věda**: LASIK (193 nm), chirurgie CO₂ laserem (silná absorpce ve vodě tkáně), odstraňování tetování pulzními lasery a diagnostika OCT (řezy sítnicí s µm rozlišením). Ve vědě atomové/optické hodiny, detektor gravitačních vln LIGO se 4km rameny (Nobelova cena 2017) a laser L4 ATON v ELI Beamlines v Dolních Břežanech (v roce 2025 doložen špičkový výkon 5,1 PW při pulzu 154 fs)."
          ]
        }
      ]
    },
    "cheatSheet": {
      "oneMinute": [
        "**LASER** = Light Amplification by Stimulated Emission of Radiation; vzniká stimulovanou emisí při inverzi populace (`N_2 > N_1`) v rezonátoru.",
        "**Vlastnosti**: monochromatičnost, koherence, malá divergence a vysoká hustota výkonu – ani monochromatičnost, ani koherence nejsou absolutní.",
        "**Tři součásti**: aktivní prostředí + zdroj čerpání + optický rezonátor; kmitá při prahové podmínce `zesílení za oběh = ztráty za oběh`.",
        "**Hladiny**: dvouhladinový systém nestačí (max. vyrovnání populací); praktické lasery jsou tříhladinové (rubín) nebo výhodnější čtyřhladinové (Nd:YAG, He-Ne, CO₂).",
        "**Režimy**: u pulzů rozlišuj špičkový výkon `P_š = E_p / τ` (až MW–PW) a střední `P_stř = E_p · f`; krátké pulzy vznikají modulací čerpání, Q-spínáním nebo synchronizací módů.",
        "**Účinnost**: He-Ne ~0,1 %, CO₂ 10–20 %, vláknový 30–50 %, diodový 30–70 %; ztrátové teplo tvoří tepelnou čočku.",
        "**Bezpečnost (ČSN EN 60825-1)**: třídy 1 až 4; neviditelné IR-A (1064 nm) proniká na sítnici bez mrkacího reflexu; `OD = 5` znamená propustnost `10^-5`.",
        "**Metrologie**: ToF dálkoměr `d = c · t / 2`, interferometr `Δx = N · λ / 2`, LiDAR a Dopplerovská vibrometrie."
      ],
      "keyNumbers": [
        {
          "label": "Viditelná oblast spektra",
          "value": "380–780 nm",
          "note": "Orientační meze závislé na pozorovateli; pod ní UV, nad ní IR (snímek 5)"
        },
        {
          "label": "Doba života metastabilního stavu",
          "value": "≈ 10⁻³ s (1 ms)",
          "note": "Běžný excitovaný stav trvá jen ~10⁻⁸ s (10 ns), tedy 100 000× kratší dobu (snímek 19)"
        },
        {
          "label": "1 femtosekunda (dráha světla)",
          "value": "1 fs = 10⁻¹⁵ s → ≈ 0,30 µm",
          "note": "Vzdálenost, kterou světlo urazí ve vakuu během 1 fs (snímek 23)"
        },
        {
          "label": "He-Ne laser (červená čára)",
          "value": "632,8 nm",
          "note": "Kontinuální výkon 0,5–50 mW, účinnost ≈ 0,1 % (snímky 24, 33)"
        },
        {
          "label": "Nd:YAG a zdvojení frekvence (SHG)",
          "value": "1064 nm → 532 nm",
          "note": "NIR základní čára a zelená druhá harmonická (snímky 27, 38)"
        },
        {
          "label": "CO₂ laser",
          "value": "10,6 µm",
          "note": "Střední IR, výkon 10 W až desítky kW, účinnost 10–20 % (snímky 26, 33)"
        },
        {
          "label": "Optické sítě a disky",
          "value": "1310 / 1550 nm | 780 / 650 / 405 nm",
          "note": "Sítě (1310/1550 nm); CD (780 nm), DVD (650 nm), Blu-ray (405 nm) (snímek 43)"
        },
        {
          "label": "Třídy 2 / 3R / 3B (orientačně VIS CW)",
          "value": "1 mW / 5 mW / 500 mW",
          "note": "Nad 500 mW třída 4 (nebezpečný i difúzní odraz a požár) (snímek 36)"
        },
        {
          "label": "Laser L4 ATON (ELI Beamlines)",
          "value": "5,1 PW při 154 fs",
          "note": "Doložený špičkový výkon v Dolních Břežanech v roce 2025 (snímek 44)"
        }
      ],
      "formulas": [
        {
          "name": "Energie fotonu a optický výkon",
          "formula": "E = h · f = (h · c) / λ;   P = Φ · E",
          "units": "E [J], P [W], Φ [s⁻¹]",
          "note": "Přepočet na elektronvolty: 1 eV = 1,602176634 · 10⁻¹⁹ J (snímek 6).",
          "symbols": [
            {
              "sym": "h",
              "meaning": "Planckova konstanta (6,62607015 · 10⁻³⁴)",
              "unit": "J·s"
            },
            {
              "sym": "f",
              "meaning": "Frekvence záření",
              "unit": "Hz"
            },
            {
              "sym": "λ",
              "meaning": "Vlnová délka ve vakuu",
              "unit": "m"
            },
            {
              "sym": "Φ",
              "meaning": "Tok fotonů (počet fotonů za sekundu)",
              "unit": "s⁻¹"
            }
          ]
        },
        {
          "name": "Podmínka stojaté vlny v lineárním rezonátoru",
          "formula": "L = q · (λ / 2)",
          "units": "L [m], λ [m], q [bezrozměrné]",
          "note": "Platí pro dutinu ve vakuu při zanedbání fázových posunů na zrcadlech (snímek 20).",
          "symbols": [
            {
              "sym": "L",
              "meaning": "Délka optického rezonátoru",
              "unit": "m"
            },
            {
              "sym": "q",
              "meaning": "Celé číslo – řád podélného módu",
              "unit": "–"
            },
            {
              "sym": "λ",
              "meaning": "Vlnová délka laserového záření",
              "unit": "m"
            }
          ]
        },
        {
          "name": "Průměr laserového svazku ve vzdálenosti z",
          "formula": "d ≈ d_0 + z · θ",
          "units": "d [m], θ [rad]",
          "note": "Pro velkou vzdálenost dominuje člen Δd ≈ θ · L (snímky 8 a 21).",
          "symbols": [
            {
              "sym": "d_0",
              "meaning": "Počáteční průměr svazku u výstupu",
              "unit": "m"
            },
            {
              "sym": "z",
              "meaning": "Vzdálenost od zdroje",
              "unit": "m"
            },
            {
              "sym": "θ",
              "meaning": "Divergence (úhlové rozšíření) svazku",
              "unit": "rad"
            }
          ]
        },
        {
          "name": "Špičkový a střední výkon pulzního laseru",
          "formula": "P_š = E_p / τ;   P_stř = E_p · f",
          "units": "P [W], E_p [J], τ [s], f [Hz]",
          "note": "Vztah pro P_š platí pro obdélníkový pulz; pro jiné tvary nutný tvarový faktor (snímek 22).",
          "symbols": [
            {
              "sym": "E_p",
              "meaning": "Energie jednoho pulzu",
              "unit": "J"
            },
            {
              "sym": "τ",
              "meaning": "Délka (trvání) pulzu",
              "unit": "s"
            },
            {
              "sym": "f",
              "meaning": "Opakovací frekvence pulzů",
              "unit": "Hz"
            }
          ]
        },
        {
          "name": "Celková účinnost laseru",
          "formula": "η = P_opt / P_el",
          "units": "η [bezrozměrné / %]",
          "note": "Zbytek příkonu P_el - P_opt se mění na teplo a vyžaduje chlazení (snímek 24).",
          "symbols": [
            {
              "sym": "P_opt",
              "meaning": "Výstupní optický výkon laseru",
              "unit": "W"
            },
            {
              "sym": "P_el",
              "meaning": "Elektrický příkon napájecího zdroje",
              "unit": "W"
            }
          ]
        },
        {
          "name": "Měření vzdálenosti (ToF) a posunutí (interferometrie)",
          "formula": "d = (c · t) / 2;   Δx = N · (λ / 2)",
          "units": "d, Δx [m], t [s]",
          "note": "Dělení dvěma reflektuje cestu paprsku k cíli/zrcadlu a zpět (snímky 41 a 42).",
          "symbols": [
            {
              "sym": "t",
              "meaning": "Doba letu pulzu k cíli a zpět",
              "unit": "s"
            },
            {
              "sym": "N",
              "meaning": "Počet napočítaných interferenčních proužků",
              "unit": "–"
            },
            {
              "sym": "λ",
              "meaning": "Vlnová délka laseru v interferometru",
              "unit": "m"
            }
          ]
        }
      ],
      "mnemonics": [
        "**3 pilíře laseru (A-Č-R)**: **A**ktivní prostředí + **Č**erpání + **R**ezonátor = koherentní zesilovač se zpětnou vazbou.",
        "**Tři pulzní rychlosti (M-Q-S)**: **M**odulace čerpání (µs–ns) → **Q**-spínání (ns, vysoká energie) → **S**ynchronizace módů (ps–fs, nejrychlejší).",
        "**Cesta světlem v oku**: **UV-B/C a IR-B/C** spálí povrch (**rohovku**), **UV-A** zkalí **čočku**, ale **VIS a IR-A** (včetně neviditelných 1064 nm!) projdou až na **sítnici**.",
        "**Třídy 2–3R–3B–4**: **1 – 5 – 500** mW (pro viditelný CW: 2 do 1 mW, 3R do 5 mW, 3B do 500 mW, 4 nad 500 mW)."
      ],
      "quickCompare": {
        "caption": "Rychlé srovnání tříhladinového a čtyřhladinového laserového systému (snímek 15)",
        "headers": [
          "Vlastnost",
          "Tříhladinový systém",
          "Čtyřhladinový systém"
        ],
        "rows": [
          [
            "Dolní laserová hladina",
            "Základní stav E_1 (plně obsazený)",
            "Vybuzená hladina E_2 nad E_1 (rychle se vyprazdňuje)"
          ],
          [
            "Čerpací přechod",
            "E_1 → E_3 (rychlý přechod na metastabilní E_2)",
            "E_1 → E_4 (rychlý přechod na horní E_3)"
          ],
          [
            "Dosažení inverze populace",
            "Náročnější (nutno vyčerpat > 50 % atomů z E_1)",
            "Snadnější (dolní laserová hladina E_2 téměř prázdná)"
          ],
          [
            "Typický zástupce",
            "Rubínový laser (694 nm)",
            "Nd:YAG, He-Ne, CO₂"
          ]
        ]
      }
    },
    "openQuestions": [
      {
        "id": "mt-13-oq-1",
        "difficulty": "zaklad",
        "question": "Rozlište absorpci, spontánní emisi a stimulovanou emisi a vysvětlete, proč je stimulovaná emise základem funkce laseru.",
        "hint": "Zaměřte se na počet fotonů před a po ději a na jejich směr, frekvenci a fázi.",
        "answer": "Při absorpci atom v základním stavu pohltí foton o energii E_2 - E_1 a přejde na vyšší hladinu (svazek slábne). Při spontánní emisi excitovaný atom po statistické době života samovolně vyzáří foton s náhodným směrem a náhodnou fází. Při stimulované emisi dopadající foton vyvolá přechod excitovaného atomu dolů, přičemž vznikne druhý foton jako dokonalá kopie původního – se shodnou frekvencí, směrem i polarizací. Právě tato fázová a směrová shoda (jeden foton dovnitř, dva stejné ven) zajišťuje zesilování světla i koherenci laserového záření.",
        "keyTerms": [
          "absorpce",
          "spontánní emise",
          "stimulovaná emise",
          "koherence"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-2",
        "difficulty": "zaklad",
        "question": "Co je inverze populace a proč k jejímu dosažení nestačí uzavřený dvouhladinový systém s rezonančním nekoherentním čerpáním?",
        "hint": "Porovnejte pravděpodobnosti absorpce a stimulované emise při vyrovnání populací a roli dalších hladin.",
        "answer": "Inverze populace je nerovnovážný stav aktivního prostředí, kdy je na horní laserové hladině více atomů než na dolní (N_2 > N_1), takže stimulovaná emise převáží nad absorpcí a látka světlo zesiluje. V uzavřeném dvouhladinovém systému čerpaném rezonančním nekoherentním zářením působí čerpání oběma směry stejně a vede nejvýše k vyrovnání populací (N_2 = N_1), nikoli k inverzi. Proto lasery využívají tříhladinová nebo čtyřhladinová schémata s rychlým mezilehlým přechodem a metastabilní horní hladinou.",
        "keyTerms": [
          "inverze populace",
          "dvouhladinový model",
          "metastabilní stav",
          "čerpání"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-3",
        "difficulty": "zkouska",
        "question": "Vysvětlete rozdíl mezi tříhladinovým a čtyřhladinovým laserovým systémem a zdůvodněte, proč je čtyřhladinový systém energeticky výhodnější.",
        "hint": "Sledujte, která hladina tvoří dolní laserovou hladinu a jak je obsazena před spuštěním laseru.",
        "answer": "V tříhladinovém systému (např. rubín) se atomy čerpají z E_1 na E_3, rychle nezářivě relaxují na metastabilní hladinu E_2 a laserový přechod probíhá na základní stav E_1. Protože E_1 je v rovnováze plně obsazena, je k dosažení inverze nutné vyčerpat více než polovinu všech atomů. Ve čtyřhladinovém systému (Nd:YAG, He-Ne, CO₂) probíhá laserový přechod mezi E_3 a hladinou E_2 ležící nad základním stavem E_1, odkud se atomy velmi rychle vyprazdňují na E_1; dolní laserová hladina E_2 tak zůstává téměř prázdná a inverze se dosáhne při mnohem nižším čerpacím prahu.",
        "keyTerms": [
          "tříhladinový systém",
          "čtyřhladinový systém",
          "dolní laserová hladina",
          "prahové čerpání"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-4",
        "difficulty": "zkouska",
        "question": "Popište práh laseru z hlediska zesílení a ztrát a vysvětlete, jak se mění charakter vyzařování pod prahem a nad prahem.",
        "hint": "Uvažujte laser jako optický oscilátor se zrcadlovou zpětnou vazbou.",
        "answer": "Laser je optický oscilátor složený ze zesilovače (aktivní prostředí) a kladné zpětné vazby (optický rezonátor). Prahová podmínka laseru nastává tehdy, když se optické zesílení získané za jeden oběh rezonátorem přesně vyrovná ztrátám za oběh (absorpce, rozptyl a záření propuštěné výstupním zrcadlem). Pod prahem převládá spontánní emise a zdroj svítí s nízkým výkonem podobně jako LED; po překročení prahu převládne stimulovaná emise, vzniknou laserové oscilace a výstupní výkon s čerpáním prudce roste.",
        "keyTerms": [
          "práh laseru",
          "optický oscilátor",
          "ztráty za oběh",
          "spontánní emise"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-5",
        "difficulty": "zaklad",
        "question": "Vyjmenujte čtyři základní způsoby čerpání aktivního prostředí a uveďte ke každému alespoň jeden konkrétní typ laseru.",
        "hint": "Rozlišujte čerpání světlem, výbojem v plynu, proudem v polovodiči a chemickou reakcí.",
        "answer": "1. Optické čerpání (světlem výbojky nebo čerpací laserové diody) se používá u pevnolátkových (Nd:YAG, Ti:safír), vláknových a barvivových laserů. 2. Elektrický výboj v plynu (srážky urychlených elektronů s atomy) čerpá plynové lasery jako He-Ne, CO₂, argonový či excimerový laser. 3. Přímá injekce elektrického proudu do PN přechodu slouží k čerpání polovodičových laserových diod. 4. Chemická reakce uvolňující energii přímo při slučování plynů je základem chemických laserů.",
        "keyTerms": [
          "optické čerpání",
          "elektrický výboj",
          "injekce nosičů",
          "chemické čerpání"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 14,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-6",
        "difficulty": "zkouska",
        "question": "Vysvětlete princip tří metod generace krátkých laserových pulzů a uveďte dosažitelný řád jejich trvání.",
        "hint": "Porovnejte modulaci čerpání, Q-spínání a synchronizaci podélných módů.",
        "answer": "První metodou je modulace čerpání (např. injekčního proudu laserové diody), která dává pulzy v řádu µs až ns pro komunikace a dálkoměry. Druhou metodou je Q-spínání: zavedením vysokých ztrát se dočasně potlačí oscilace, v prostředí se nahromadí velké množství excitací a rychlé snížení ztrát pak vyvolá krátký obří pulz v řádu ns o špičkovém výkonu MW. Třetí metodou je synchronizace podélných módů (mode-locking), kdy pevné relativní fáze mezi módy vytvářejí periodickou sérii ultrakrátkých pulzů délky ps až fs (omezenou šířkou spektra).",
        "keyTerms": [
          "modulace čerpání",
          "Q-spínání",
          "synchronizace módů",
          "femtosekundový pulz"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-7",
        "difficulty": "chytak",
        "question": "Proč mají vláknové a diskové lasery oproti klasickým tyčovým pevnolátkovým laserům výrazně lepší odvod tepla a proč je tepelná čočka v laseru problém?",
        "hint": "Uvažujte poměr povrchu k objemu, tepelné gradienty a závislost indexu lomu na teplotě.",
        "answer": "Neodvedená ztrátová energie vytváří v aktivním prostředí teplotní gradienty, které mění index lomu materiálu; prostředí se pak chová jako parazitní tepelná čočka, zhoršuje kvalitu a fokusaci svazku, posouvá emisi a může vést až k poškození krystalu. Vláknový laser má extrémně velký poměr povrchu vlákna k jeho objemu, takže teplo snadno odvádí do okolí a dosahuje účinnosti 30–50 %. Obdobně u diskových laserů (např. Yb:YAG) tenký aktivní disk chlazený přes velkou zadní plochu výrazně potlačuje příčné tepelné gradienty.",
        "keyTerms": [
          "tepelná čočka",
          "tepelné gradienty",
          "vláknový laser",
          "diskový laser"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-8",
        "difficulty": "zkouska",
        "question": "Které části lidského oka jsou ohroženy laserovým zářením v oblastech UV, VIS, IR-A a IR-B/C a proč je záření 1064 nm zvlášť zrádné?",
        "hint": "Rozdělte spektrum na záření pohlcené přední částí oka a záření fokusované na sítnici.",
        "answer": "Záření UV-C (180–280 nm) a UV-B (280–315 nm) se pohlcuje v rohovce a způsobuje její zánět, UV-A (315–400 nm) proniká k čočce (fotochemický zákal) a pásma IR-B/IR-C (1,4 µm–1 mm) ohrožují rohovku a čočku popálením. Viditelné světlo (400–780 nm) i blízké infračervené IR-A (780–1400 nm) však procházejí oční optikou, která svazek zaostří do malé stopy na sítnici. Vlnová délka 1064 nm (Nd:YAG) spadá do IR-A – je tedy neviditelná, nevyvolá ochranný mrkací reflex na jas, a přesto dokáže nevratně popálit sítnici.",
        "keyTerms": [
          "sítnice",
          "rohovka",
          "IR-A",
          "averzní reakce"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 34,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-9",
        "difficulty": "chytak",
        "question": "Jaký je rozdíl mezi třídami laserů 3R, 3B a 4 podle ČSN EN 60825-1 a proč při výběru ochranných brýlí nestačí sledovat pouze optickou hustotu OD?",
        "hint": "Porovnejte nebezpečnost přímého svazku, zrcadlového a difúzního odrazu a vlastnosti filtru brýlí.",
        "answer": "U viditelných CW laserů má třída 3R orientační mez do 5 mW a nebezpečné je přímé pozorování svazku; třída 3B (do 500 mW) je nebezpečná při přímém zásahu i zrcadlovém odrazu; třída 4 (nad 500 mW) ohrožuje oko i kůži navíc difúzním odrazem a nese riziko požáru. Ochranné brýle zeslabují svazek podle optické hustoty (např. OD = 5 odpovídá propustnosti 10⁻⁵), ale samotná hodnota OD nezaručuje bezpečnost – filtr musí být určen přesně pro danou vlnovou délku a musí mít dostatečnou odolnost proti propálení při dané expozici a režimu (CW vs. pulzní).",
        "keyTerms": [
          "ČSN EN 60825-1",
          "difúzní odraz",
          "optická hustota OD",
          "ochranné brýle"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-oq-10",
        "difficulty": "zkouska",
        "question": "Porovnejte principy laserového měření vzdálenosti (ToF, fázová metoda, triangulace) a vysvětlete princip laserového interferometru.",
        "hint": "Uveďte vzorce pro ToF a interferometrii a důvod použití více frekvencí u fázové metody.",
        "answer": "Časová metoda (ToF) měří dobu letu krátkého pulzu tam a zpět podle vztahu d = c · t / 2 (s korekcí na index lomu prostředí) a hodí se pro dálkoměry či LiDAR. Fázová metoda vyhodnocuje fázový posun modulovaného signálu a využívá více modulačních frekvencí k potlačení nejednoznačnosti vzdálenosti. Triangulace určuje vzdálenost z polohy obrazu laserové stopy na kameře při známé geometrii. Laserový interferometr využívá koherence: rozdělí paprsek na pevné a pohyblivé zrcadlo, po spojení se střídají světlé a tmavé proužky a z jejich počtu N určíme posunutí Δx = N · λ / 2.",
        "keyTerms": [
          "ToF",
          "fázová metoda",
          "triangulace",
          "laserová interferometrie"
        ],
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 41,
          "kind": "pdf"
        }
      }
    ],
    "quiz": [
      {
        "id": "mt-13-q-1",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Kdo v roce 1917 teoreticky předpověděl stimulovanou emisi a kdo v roce 1960 sestrojil první rubínový laser?",
        "options": [
          "Albert Einstein (1917) a Theodore Maiman (1960)",
          "Charles Townes (1917) a Nikolaj Basov (1960)",
          "Theodore Maiman (1917) a Albert Einstein (1960)",
          "Alexandr Prochorov (1917) a Charles Townes (1960)"
        ],
        "correct": 0,
        "explanation": "Stimulovanou emisi předpověděl A. Einstein v roce 1917, mikrovlnný MASER vznikl v roce 1954 (Townes, Basov, Prochorov) a první rubínový laser (694 nm) zprovoznil T. Maiman v roce 1960.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 4,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-2",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Co se stane s vlnovou délkou λ a frekvencí f laserového světla při vstupu z vakua do skla s indexem lomu n > 1?",
        "options": [
          "Vlnová délka se prodlouží a frekvence klesne",
          "Vlnová délka se zkrátí a frekvence zůstane stejná",
          "Obě veličiny zůstanou nezměněny",
          "Frekvence se zvýší a vlnová délka zůstane stejná"
        ],
        "correct": 1,
        "explanation": "Rychlost šíření v látce klesá na v = c / n; při vstupu do prostředí se zkracuje vlnová délka λ, zatímco frekvence f zůstává zachována.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 5,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-3",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou přibližnou energii má jeden foton červeného laserového světla o vlnové délce λ = 650 nm?",
        "options": [
          "0,65 eV",
          "1,91 eV",
          "3,06 eV",
          "4,61 eV"
        ],
        "correct": 1,
        "explanation": "Ze vztahu E = h · c / λ dostaneme E ≈ 3,06 · 10⁻¹⁹ J, což po vydělení nábojem elektronu (1 eV ≈ 1,602 · 10⁻¹⁹ J) dává přibližně 1,91 eV.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 6,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-4",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Které tvrzení o vlastnostech laserového záření je správné?",
        "options": [
          "Laserové světlo je absolutně monochromatické i při femtosekundových pulzech",
          "Časová koherence laseru je nekonečná pro libovolný rozdíl optických drah",
          "Kratší (transformačně omezený) laserový pulz vyžaduje širší spektrum",
          "Divergence svazku se s přibývajícími příčnými módy zmenšuje"
        ],
        "correct": 2,
        "explanation": "Monochromatičnost ani koherence nejsou absolutní; kratší transformačně omezený pulz vyžaduje širší spektrum a příčné módy divergenci naopak zvětšují.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-5",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je přibližná šířka laserové stopy ve vzdálenosti L = 100 m, má-li svazek divergenci θ = 1 mrad (při zanedbání počátečního průměru)?",
        "options": [
          "1 mm",
          "1 cm",
          "10 cm (0,1 m)",
          "1 m"
        ],
        "correct": 2,
        "explanation": "Podle vztahu Δd ≈ θ · L vychází Δd ≈ 0,001 rad · 100 m = 0,1 m (10 cm).",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 8,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-6",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Co vznikne při stimulované emisi vyvolané jedním dopadajícím fotonem na excitovaný atom?",
        "options": [
          "Jeden foton s dvojnásobnou energií",
          "Dva fotony se shodnou frekvencí, směrem i polarizací",
          "Jeden foton letící náhodným směrem s náhodnou fází",
          "Excitovaný atom přejde na ještě vyšší energetickou hladinu"
        ],
        "correct": 1,
        "explanation": "Při stimulované emisi původní foton vyvolá přechod atomu dolů a vyzáří se druhý foton jako jeho kopie – dva stejné fotony se shodnou frekvencí, směrem i polarizací.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 12,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-7",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaký stav musí nastat v aktivním prostředí, aby látka světlo zesilovala místo jeho zeslabování?",
        "options": [
          "N_1 > N_2 (většina atomů v základním stavu)",
          "N_2 = 0 (úplné vyprázdnění horní hladiny)",
          "N_1 = N_2 (vyrovnání populací)",
          "N_2 > N_1 (inverze populace)"
        ],
        "correct": 3,
        "explanation": "Světlo se zesiluje při inverzi populace (N_2 > N_1), kdy je v horním stavu více atomů než v dolním a stimulovaná emise převládne nad absorpcí.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 13,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-8",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Který typ laseru je typickým zástupcem tříhladinového systému?",
        "options": [
          "Nd:YAG laser",
          "CO₂ laser",
          "He-Ne laser",
          "Rubínový laser"
        ],
        "correct": 3,
        "explanation": "Rubínový laser je klasickým příkladem tříhladinového systému (laserový přechod končí na základní hladině E_1), zatímco Nd:YAG, He-Ne a CO₂ jsou systémy čtyřhladinové.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-9",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Zhruba o kolik řádů déle setrvává atom na metastabilní hladině (~1 ms) oproti běžnému excitovanému stavu (~10 ns)?",
        "options": [
          "10krát déle",
          "1 000krát déle",
          "100 000krát déle",
          "10 000 000krát déle"
        ],
        "correct": 2,
        "explanation": "Běžná doba života excitovaného stavu je ~10⁻⁸ s (10 ns), zatímco na metastabilní hladině atom setrvá ~10⁻³ s (1 ms), tedy 100 000krát déle.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-10",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jaká podmínka platí pro délku L lineárního optického rezonátoru (ve vakuu) a podélný mód řádu q?",
        "options": [
          "L = q · λ / 2",
          "L = q · λ",
          "L = q · λ / 4",
          "L = 2 · q · λ"
        ],
        "correct": 0,
        "explanation": "Protiběžné vlny vytvářejí stojatou vlnu tehdy, když se na délku dutiny L vejde celočíselný počet půlvln: L = q · λ / 2.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 20,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-11",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Pulzní laser vyzařuje obdélníkové pulzy o energii E_p = 1 mJ, délce τ = 10 ns a opakovací frekvenci f = 1 kHz. Jaký je jeho špičkový a střední výkon?",
        "options": [
          "P_š = 1 kW, P_stř = 100 W",
          "P_š = 100 kW, P_stř = 1 W",
          "P_š = 10 MW, P_stř = 10 mW",
          "P_š = 100 W, P_stř = 1 kW"
        ],
        "correct": 1,
        "explanation": "Špičkový výkon P_š = E_p / τ = 10⁻³ J / (10 · 10⁻⁹ s) = 100 kW; střední výkon P_stř = E_p · f = 10⁻³ J · 1000 Hz = 1 W.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 22,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-12",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Která metoda generace krátkých pulzů nejprve potlačí oscilace vysokými ztrátami a po akumulaci excitací ztráty rychle sníží, čímž vznikne ns pulz o výkonu MW?",
        "options": [
          "Modulace čerpacího proudu",
          "Synchronizace podélných módů",
          "Optické chlazení",
          "Q-spínání (Q-switching)"
        ],
        "correct": 3,
        "explanation": "Q-spínání nejprve zavede vysoké ztráty pro akumulaci energie v aktivním prostředí a jejich náhlým snížením uvolní intenzivní nanosekundový pulz.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 23,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-13",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Které dva typy laserů dosahují nejvyšší celkové účinnosti přeměny elektrického příkonu na optický výkon?",
        "options": [
          "He-Ne (0,1 %) a rubínový laser",
          "Laserová dioda (30–70 %) a vláknový laser (30–50 %)",
          "Nd:YAG čerpaný výbojkou (1–3 %) a He-Ne",
          "Excimerový a barvivový laser"
        ],
        "correct": 1,
        "explanation": "Nejvyšší celkovou účinnost mají polovodičové laserové diody (30–70 %) a vláknové lasery (30–50 %).",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 24,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-14",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou funkci plní v nelineárním krystalu u laseru Nd:YAG generování druhé harmonické (SHG)?",
        "options": [
          "Převádí záření 1064 nm na zelené světlo 532 nm (zdvojení frekvence)",
          "Zvyšuje vlnovou délku z 1064 nm na 10,6 µm",
          "Slouží k chlazení krystalu Peltierovým článkem",
          "Nahrazuje výstupní polopropustné zrcadlo v He-Ne laseru"
        ],
        "correct": 0,
        "explanation": "Generování druhé harmonické (SHG) v nelineárním krystalu při fázovém přizpůsobení převádí část infračerveného záření 1064 nm na poloviční vlnovou délku 532 nm (zelené světlo).",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 27,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-15",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Která z následujících nevýhod je typická pro hranové polovodičové laserové diody?",
        "options": [
          "Nemožnost přímé proudové modulace",
          "Celková účinnost pod 1 %",
          "Rozdílná (asymetrická) divergence svazku v obou osách a citlivost na ESD",
          "Nutnost vodního chlazení chillerem i při výkonech pod 5 mW"
        ],
        "correct": 2,
        "explanation": "Hranové laserové diody mají eliptický svazek s rozdílnou divergencí v obou osách, teplotní závislost λ a prahu a vyžadují ochranu proti proudovým špičkám a ESD.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 30,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-16",
        "type": "mcq",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Která vlnová délka z níže uvedených dokáže projít oční optikou až na sítnici, ale nevyvolává ochrannou averzní reakci na jas?",
        "options": [
          "193 nm (excimer ArF)",
          "532 nm (zelený DPSS)",
          "1064 nm (Nd:YAG)",
          "10,6 µm (CO₂)"
        ],
        "correct": 2,
        "explanation": "Záření 1064 nm leží v oblasti IR-A (780–1400 nm), takže dopadá na sítnici a čočku, ale lidské oko jej nevnímá a neaktivuje mrkací reflex; 193 nm a 10,6 µm pohlcuje rohovka.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-17",
        "type": "mcq",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Jaká je orientační horní mez výkonu pro viditelný kontinuální (CW) laser třídy 2 a třídy 3B podle ČSN EN 60825-1?",
        "options": [
          "Třída 2 do 0,1 mW; třída 3B do 5 mW",
          "Třída 2 do 5 mW; třída 3B do 50 mW",
          "Třída 2 do 1 mW; třída 3B do 50 mW",
          "Třída 2 do 1 mW; třída 3B do 500 mW"
        ],
        "correct": 3,
        "explanation": "Orientační meze pro viditelný CW laser jsou: třída 2 do 1 mW, třída 3R do 5 mW, třída 3B do 500 mW a třída 4 nad 500 mW.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 36,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-18",
        "type": "mcq",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Jakou propustnost má ochranný filtr laserových brýlí s optickou hustotou OD = 5?",
        "options": [
          "10⁻⁵ (tj. 0,001 %)",
          "5 %",
          "10⁻³ (tj. 0,1 %)",
          "2 · 10⁻¹ (tj. 20 %)"
        ],
        "correct": 0,
        "explanation": "Optická hustota OD = 5 odpovídá zeslabení na propustnost 10⁻⁵ (s tím, že samotná OD ještě nezaručuje vhodnost brýlí pro danou vlnovou délku a výkon).",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-19",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Pod prahovou hodnotou čerpání převládá v laseru spontánní emise a zdroj vyzařuje podobně jako LED dioda.",
        "correct": true,
        "explanation": "Pravda. Teprve po překročení prahu, kdy zesílení za oběh převýší ztráty za oběh, nastoupí stimulovaná emise a výkon prudce roste.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 17,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-20",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "V uzavřeném dvouhladinovém modelu s rezonančním nekoherentním čerpáním lze zvýšením výkonu čerpání snadno dosáhnout silné inverze populace.",
        "correct": false,
        "explanation": "Nepravda. V uzavřeném dvouhladinovém modelu s rezonančním nekoherentním čerpáním nastává nejvýše vyrovnání populací (N_2 = N_1), nikoli inverze.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 15,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-21",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Vláknová Braggova mřížka je úsek optického vlákna s periodicky změněným indexem lomu, který v rezonátoru funguje jako vlnově selektivní zrcadlo.",
        "correct": true,
        "explanation": "Pravda. U lineárních vláknových laserů často uzavírají rezonátor právě vláknové Braggovy mřížky místo klasických objemových zrcadel.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 28,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-22",
        "type": "tf",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U laseru třídy 4 je nebezpečný pouze přímý svazek a zrcadlový odraz; difúzní odraz od matného povrchu je pro oko bezpečný.",
        "correct": false,
        "explanation": "Nepravda. Právě u laserů třídy 4 může být nebezpečný také difúzní odraz a navíc hrozí poškození kůže i zapálení materiálu.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 35,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-23",
        "type": "tf",
        "difficulty": "chytak",
        "source": "PDF",
        "question": "Fázová metoda laserového měření vzdálenosti používá více modulačních frekvencí proto, aby omezila nejednoznačnost měřené vzdálenosti.",
        "correct": true,
        "explanation": "Pravda. Fáze se opakuje každých 2π (jedna perioda modulace), takže kombinace více modulačních frekvencí rozšiřuje rozsah jednoznačného měření.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-24",
        "type": "tf",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Při výběru ochranných brýlí proti laseru stačí zkontrolovat, zda mají dostatečně vysokou optickou hustotu OD, bez ohledu na vlnovou délku a odolnost filtru.",
        "correct": false,
        "explanation": "Nepravda. Brýle se musí volit podle vlnové délky, expozice a odolnosti filtru proti poškození; samotná hodnota OD vhodnost ochrany nezaručuje.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 37,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-25",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Typický plynový He-Ne laser vyzařuje v červené oblasti spektra na vlnové délce ___ nm.",
        "acceptedAnswers": [
          "632,8",
          "632.8"
        ],
        "displayAnswer": "632,8",
        "explanation": "He-Ne laser pracuje kontinuálně s výkonem 0,5 až 50 mW typicky na červené čáře 632,8 nm.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 33,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-26",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Výkonný plynový CO₂ laser emituje ve střední infračervené oblasti na vlnové délce ___ µm.",
        "acceptedAnswers": [
          "10,6",
          "10.6"
        ],
        "displayAnswer": "10,6",
        "explanation": "CO₂ laser má základní vlnovou délku 10,6 µm, účinnost 10–20 % a široké využití při řezání, gravírování i v chirurgii.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 26,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-27",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U pevnolátkového laseru Nd:YAG jsou aktivní ionty Nd³⁺ umístěny v krystalové matrici yttrito-hlinitého ___.",
        "acceptedAnswers": [
          "granátu",
          "granatu"
        ],
        "displayAnswer": "granátu",
        "explanation": "Zkratka YAG znamená yttrito-hlinitý granát se vzorcem Y₃Al₅O₁₂.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 19,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-28",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "Laserový dálkoměr pracující časovou metodou (ToF) naměřil dobu letu pulzu tam a zpět t = 66,7 ns (ve vakuu). Vypočtená vzdálenost cíle je přibližně ___ m.",
        "acceptedAnswers": [
          "10"
        ],
        "displayAnswer": "10",
        "explanation": "Ze vztahu d = c · t / 2 = (3 · 10⁸ · 66,7 · 10⁻⁹) / 2 vychází přibližně 10 m.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 41,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-29",
        "type": "fill",
        "difficulty": "zkouska",
        "source": "PDF",
        "question": "U laserového interferometru s He-Ne laserem (λ = 632,8 nm) se při posunu zrcadla napočítalo N = 1000 proužků. Změřené posunutí Δx činí ___ µm.",
        "acceptedAnswers": [
          "316,4",
          "316.4"
        ],
        "displayAnswer": "316,4",
        "explanation": "Platí Δx = N · λ / 2 = 1000 · 632,8 nm / 2 = 316,4 µm.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 42,
          "kind": "pdf"
        }
      },
      {
        "id": "mt-13-q-30",
        "type": "fill",
        "difficulty": "zaklad",
        "source": "PDF",
        "question": "Čtecí a zapisovací mechaniky optických disků používají vlnové délky 780 nm pro CD, 650 nm pro DVD a ___ nm pro Blu-ray.",
        "acceptedAnswers": [
          "405"
        ],
        "displayAnswer": "405",
        "explanation": "Fialová laserová dioda GaN/InGaN na 405 nm umožňuje díky kratší vlnové délce zaostření do menší stopy pro disky Blu-ray.",
        "ref": {
          "file": "13. Lasery.pdf",
          "page": 43,
          "kind": "pdf"
        }
      }
    ]
  }
];
