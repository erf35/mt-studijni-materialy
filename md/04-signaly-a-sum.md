# MT 4 — Signály a šum v měření

> **Zdroje:** 04. Signály a šum v měření.pdf  
> **Klíčová slova:** Signály, Šum, Fourierova řada, Spektrum signálu, PSD, Tepelný šum, Výstřelový šum, SNR a šumové číslo

Modul shrnuje základy teorie signálů a šumu v měřicí technice. Pokrývá klasifikaci signálů (deterministické vs. stochastické, spojité vs. diskrétní, periodické), harmonický signál, Fourierovu řadu a Fourierovo spektrum i popis náhodného šumu pomocí spektrální výkonové hustoty (PSD). Podrobně rozebírá fyzikální mechanismy vnějšího a vnitřního šumu (tepelný, výstřelový a blikavý 1/f), odstup signál–šum (SNR), šumové číslo zesilovače a základní metody potlačování šumu.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Význam šumu, jeho fyzikální příčiny a rozdělení
  - 2. 2. Pojem signál a klasifikace signálů
  - 3. 3. Harmonický signál a Fourierova řada
  - 4. 4. Spektrum signálu a Fourierova transformace
  - 5. 5. Spektrální výkonová hustota (PSD) a bílý šum
  - 6. 6. Vnitřní šumy součástek: tepelný, výstřelový a blikavý (1/f)
  - 7. 7. Šumová analýza, SNR, šumové číslo a potlačování šumu
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Význam šumu, jeho fyzikální příčiny a rozdělení

- **Role šumu v měření**: Šum je realizace náhodného procesu projevující se jako náhodné fluktuace v signálu (jeho střední hodnota i rozptyl se mohou v čase měnit, nemusí být stacionární). Omezuje nejmenší spolehlivě rozpoznatelnou změnu, detekci slabých signálů, využitelný dynamický rozsah, zhoršuje opakovatelnost měření a může zakrýt projev poruchy či vyvolat falešnou detekci.

- **Posouzení v celém řetězci**: Výsledný šum musíme vždy hodnotit v celém měřicím řetězci, nikoli pouze v samotném přístroji. Například při měření slabého světla fotodiodou se šum přidává už v přicházejícím signálu (kolísání okolního osvětlení), při samotné detekci (fotonový výstřelový šum) i při následném zpracování (tepelný šum rezistoru v předzesilovači).

- **Fyzikální příčiny šumu**: Tepelný pohyb částic způsobuje akustický i elektronický tepelný šum; diskrétní povaha náboje a světla vede k elektronickému výstřelovému šumu; kvantové fluktuace související s kvantovou neurčitostí způsobují kvantový šum (např. kolísání počtu detekovaných fotonů).

- **Vnější vs. vnitřní šum**: Vnější šum a rušení pocházejí z okolí (síťové vedení, vysílače, jiskření motorů a zapalování, atmosférické výboje, kosmické rádiové záření) a omezují se odstupem od zdroje, stíněním, filtrací a správným zemněním. Vnitřní šumy (tepelný, výstřelový, blikavý 1/f) vznikají náhodnými procesy přímo v součástkách, nelze je zcela odstranit a tlumí se použitím nízkošumových součástek a zúžením měřicího pásma.

**Rozdělení šumů podle původu a způsobu omezení (str. 5)**

| Kategorie | Typické zdroje | Možnost odstranění | Opatření v praxi |
| --- | --- | --- | --- |
| Vnější šum a rušení | Síťové vedení, vysílače, jiskření motorů/zapalování, atmosférické výboje, kosmické záření | Úplné potlačení nelze vždy zaručit | Odstup od zdroje, vhodné stínění, filtrace, správné zemnění |
| Vnitřní šum součástek | Náhodné procesy v součástkách: tepelný, výstřelový a blikavý (1/f) šum | Zcela odstranit nelze | Nízkošumové součástky, užší měřicí pásmo B |

> [!IMPORTANT] **Kde všude vzniká šum v měřicím řetězci**
> U zkoušky nestačí říct, že „šumí zesilovač“. Šum je nutné posuzovat v celém měřicím řetězci: v přicházejícím signálu (pozadí), při detekci/převodu (např. fotonový šum) i při elektronickém zpracování.

### 1.2 2. Pojem signál a klasifikace signálů

- **Užitečný signál a šum**: Signál nese informaci o měřené veličině (teplota, síla, zvuk, EEG, EKG, obraz, data) a snímač ji obvykle převádí na elektrický signál. Při měření platí aditivní model: `naměřený signál = užitečný signál + šum`.

- **Deterministické vs. stochastické signály**: U deterministického signálu je při známém modelu hodnota v každém čase jednoznačně určena funkcí, algoritmem nebo tabulkou. Stochastický (náhodný) signál má v daném čase hodnotu náhodné veličiny a popisuje se pravděpodobnostním modelem, střední hodnotou, rozptylem a časovými souvislostmi.

- **Spojitost v čase a hodnotách**: Kombinací spojitosti či diskrétnosti času a hodnot vznikají 4 základní třídy signálů — analogový, kvantovaný, vzorkovaný (`t = n·T_s`) a číslicový (kódovaný do bitů).

- **Periodicita a další vlastnosti**: Periodický signál splňuje `x(t + T) = x(t)` pro `T > 0` se základní periodou `T_0` a frekvencí `f_0 = 1/T_0` (diskrétně `x[n + N] = x[n]`); aperiodický signál (např. jednotlivý impulz) může být stále deterministický. Signály dále dělíme podle symetrie (sudý `x(−t) = x(t)`, lichý `x(−t) = −x(t)`), oboru hodnot (reálný `x(t) ∈ ℝ`, komplexní `z(t) = I(t) + jQ(t)`) a tvaru průběhu (harmonický vs. neharmonický).

**Čtyři základní typy signálů podle spojitosti času a hodnot (str. 8)**

| Typ signálu | Časová osa | Obor hodnot | Charakteristika |
| --- | --- | --- | --- |
| Analogový | Spojitý čas t | Spojité hodnoty | Hodnota existuje v každém časovém okamžiku bez omezení úrovní |
| Kvantovaný | Spojitý čas t | Diskrétní hodnoty | Kvantování přiřadí každé hodnotě jednu z dovolených úrovní |
| Vzorkovaný | Diskrétní čas n | Spojité hodnoty | Vzorky existují jen v okamžicích t = n·T_s, amplituda není omezena |
| Číslicový | Diskrétní čas n | Diskrétní hodnoty | Kvantované vzorky v diskrétních časech, kódovatelné např. do bitů |

### 1.3 3. Harmonický signál a Fourierova řada

- **Harmonický signál**: Nejjednodušší periodický signál tvořený jedinou frekvenční složkou: `s(t) = A·cos(ωt + φ_c) = A·cos(2πft + φ_c)`, kde `ω = 2πf = 2π/T` a `f = 1/T`. Při zápisu pomocí funkce sinus `s(t) = A·sin(2πft + φ_s)` platí pro tentýž signál fázový vztah `φ_s = φ_c + π/2`.

- **Vliv parametrů na průběh**: Amplituda `A` mění svislou velikost signálu, frekvence `f` určuje počet period za sekundu (rychlost opakování) a počáteční fáze `φ` posouvá průběh vodorovně v čase, aniž by měnila jeho frekvenci.

- **Fourierova řada a skládání sinusovek**: Libovolný periodický průběh (např. obdélníkový) lze rozložit na součet harmonických složek, jejichž frekvence jsou celočíselnými násobky základní frekvence `f_0 = 1/T_0`. Obdélníkový průběh se střídou 50 % a nulovou střední hodnotou je složen pouze z lichých harmonických (`f_0, 3f_0, 5f_0, ...`); v místech skoků přitom zůstává překmit i při přidávání dalších složek.

- **Tři matematické tvary Fourierovy řady**: Trigonometrický tvar používá složky `a_0/2 + Σ[a_n·sin(nω_0·t) + b_n·cos(nω_0·t)]`, kosínový tvar sdružuje amplitudu a fázi do `c_0/2 + Σ c_n·cos(nω_0·t + φ_n)` a komplexní tvar zapisuje řadu jako `Σ c_dot_n · e^(j·nω_0·t)`.

> [!WARNING] **Pozor na převod sin/cos a chování u skoků**
> Při porovnávání kosinového a sinového zápisu stejného harmonického signálu nezapomeňte na posun φ_s = φ_c + π/2. U nespojitých skoků (obdélníkový signál) navíc zůstává při rekonstrukci Fourierovou řadou překmit bez ohledu na počet přidaných harmonických.

### 1.4 4. Spektrum signálu a Fourierova transformace

- **Časová a spektrální oblast**: Spektrum signálu (Fourierovo spektrum) je rozklad signálu na jednotlivé frekvenční složky. Přechod z časové oblasti do spektrální provádí Fourierova transformace `S(jω) = ∫ s(t)·e^(−jωt) dt` (od `−∞` do `∞`), zpětný návrat pak inverzní Fourierova transformace `s(t) = (1/2π)·∫ S(ω)·e^(jωt) dω`.

- **Eulerova identita**: Vazbu mezi komplexní exponenciálou a goniometrickými funkcemi popisuje vztah `e^(±jφ) = cos(φ) ± j·sin(φ)`, tedy `e^(−jωt) = cos(ωt) − j·sin(ωt)` a `e^(jωt) = cos(ωt) + j·sin(ωt)`.

- **Reprezentace komplexního spektra**: Spektrum `S(jω)` je obecně komplexní funkcí frekvence. Lze jej zapsat pomocí reálné a imaginární části `S_Re(ω) + j·S_Im(ω)`, ale v praxi se podstatně častěji vyjadřuje v polárním tvaru `S(jω) = |S(jω)|·e^(jφ(ω))`, kde `|S(jω)| ≥ 0` je amplitudové spektrum (modul) a `−π < φ(ω) ≤ π` je fázové spektrum (argument popisující časové posuny složek).

- **Interpretace amplitudového spektra**: Sinusový signál má ve spektru jedinou čáru na frekvenci `f_0 = 1/T`. Periodický obdélníkový signál se střídou 50 % má čáry na lichých násobcích `f_0, 3f_0, 5f_0, ...`. Náhodný šum obsahuje velké množství frekvencí rozprostřených v širokém spojitém pásmu.

### 1.5 5. Spektrální výkonová hustota (PSD) a bílý šum

- **Proč potřebujeme PSD**: U periodického signálu určíme diskrétní amplitudy jednotlivých harmonických složek. U náhodného šumu se však výkon rozprostírá do spojitého širokého pásma, proto používáme spektrální výkonovou hustotu `G(f)` (jednostrannou `G⁺(f)`), která udává výkon na jednotku frekvence `[W/Hz]`, případně pro napětí `[V²/Hz]`.

- **Výkon a efektivní napětí v pásmu**: Plocha pod křivkou PSD v intervalu `[f_1, f_2]` udává celkový výkon `P[f_1, f_2] = ∫ G⁺(f) df` (resp. střední kvadrát napětí `U_n,RMS²`). Odmocnina z napěťové PSD je amplitudová spektrální hustota napěťového šumu `e_n(f) = √G⁺(f)` s jednotkou `V/√Hz` (v katalogových listech často `nV/√Hz`).

- **Statistický popis šumu**: Šum popisujeme časovým průběhem, rozdělením okamžitých hodnot a PSD. Má-li šum nulovou střední hodnotu, pak jeho efektivní hodnota `U_RMS` přímo odpovídá směrodatné odchylce `σ`.

- **Bílý šum a AWGN**: Bílý šum má konstantní PSD v uvažovaném frekvenčním pásmu (nekonečné frekvenční pásmo je jen teoretický model). Rozložení amplitud je na plochosti spektra nezávislé: nejčastěji se používá bílý Gaussův šum s normálním rozdělením (`AWGN`), zatímco rovnoměrné rozdělení amplitud aproximuje kvantizační šum ideálního A/D převodníku při nekorelovanosti se signálem.

> [!TIP] **Jednotky PSD vs. katalogové listy (str. 23)**
> Vždy rozlišujte PSD napětí v [V²/Hz] a katalogovou napěťovou šumovou hustotu e_n(f) = √G⁺(f) v [V/√Hz] (často nV/√Hz). Pro výpočet U_n,RMS přes pásmo B integrujete G(f) a výsledek odmocníte — při konstantní hustotě tedy U_n,RMS = e_n · √B.

### 1.6 6. Vnitřní šumy součástek: tepelný, výstřelový a blikavý (1/f)

- **Frekvenční průběh vnitřních šumů**: Na nízkých frekvencích dominuje blikavý (`1/f`) šum. S rostoucí frekvencí `1/f` složka klesá a nad mezní frekvencí převládne téměř frekvenčně stálý tepelný a výstřelový šum.

- **Tepelný šum (Johnson–Nyquist, 1928)**: Vzniká náhodným tepelným pohybem nosičů náboje a existuje i bez přiloženého napětí; má přibližně normální rozdělení amplitud. Klasický vztah `u_n,rms = √(4kTRB)` [V] a `G_u(f) = 4kTR` [V²/Hz] platí pro `hf ≪ kT` (při `T = 300 K` je `kT/h ≈ 6,25 THz`; do `10 GHz` je kvantový pokles pod `0,08 %`, při `6,25 THz` klesne PSD na cca `58 %`). Do přizpůsobené zátěže `R` dodá rezistor dostupný výkon `P_n = u_n,rms²/(4R) = kTB` [W], tedy `G_p(f) = kT` [W/Hz].

- **Výstřelový šum (Shot noise, W. Schottky, 1918)**: Vzniká při náhodném diskrétním přenosu jednotlivých nábojů (např. přes přechod diody). Při nekorelovaném přenosu (Poissonův model) má konstantní proudovou PSD; efektivní proud je `i_N = √(2eIB)` [A], výkon na rezistoru `R` je `P_N = 2eIBR` [W] a `G_N = 2eIR` [W/Hz], kde `e = 1,6·10⁻¹⁹ C`.

- **Blikavý šum (1/f, flicker, pink)**: Souvisí se zachycováním a uvolňováním nosičů v defektech materiálu a na rozhraních (polovodiče i rezistory). Jeho proudová PSD je `G_i(f) = K · I^m / f^n`, kde `n` bývá blízko `1` a konstanty `K, m, n` závisí na součástce a pracovním bodu.

**Přehled hlavních typů vnitřního šumu (str. 27–32)**

| Typ šumu | Fyzikální podstata | Základní vztah | Závislost na f a I |
| --- | --- | --- | --- |
| Tepelný (Johnson–Nyquist) | Náhodný pohyb nosičů náboje vlivem teploty T | u_n,rms = √(4kTRB), P_n = kTB | Bílý pro hf ≪ kT; nezávisí na stejnosměrném proudu I |
| Výstřelový (Shot) | Diskrétní náhodný přenos jednotlivých nábojů přes bariéru | i_N = √(2eIB), P_N = 2eIBR | Bílý v pásmu; roste s √I (výkonově lineárně s I) |
| Blikavý (1/f, flicker) | Záchyt a uvolňování nosičů na defektech a rozhraních | G_i(f) = K · I^m / f^n (n ≈ 1) | Klesá s frekvencí (~1/f), dominuje na nízkých f; závisí na I |

### 1.7 7. Šumová analýza, SNR, šumové číslo a potlačování šumu

- **Výkonová podstata šumové analýzy**: Šumovou analýzu provádíme na úrovni výkonů (`P = U_rms²/R = I_rms²·R`), protože střední kvadrát napětí `[V²]` a proudu `[A²]` nejsou totožné veličiny. Při porovnání užitečného signálu a šumu na témže odporu `R` se `R` v poměru výkonů vykrátí a můžeme použít poměr čtverců efektivních napětí.

- **Odstup signál–šum (SNR)**: Poměr výkonu užitečného signálu a celkového šumu ve stejném pásmu: `SNR = P_signál / P_šum` [-], v decibelech `SNR_dB = 10·log₁₀(P_signál / P_šum)`. Výkony jednotlivých nekorelovaných šumů se jednoduše sčítají.

- **Šumový činitel F a šumové číslo F_dB (NF)**: Vlastní šum lineárního zesilovače zhoršuje SNR mezi vstupem a výstupem (ve stejném pásmu a za definovaných podmínek). Šumový činitel je `F = SNR_in / SNR_out` [-] a šumové číslo `F_dB = 10·log₁₀(SNR_in / SNR_out)`; nízkošumové zesilovače dosahují `F_dB < 1 dB`. Závisí na frekvenci, impedanci zdroje a pracovním bodu.

- **Metody potlačování šumu**: Klouzavý průměr nahrazuje každý bod průměrem několika sousedních bodů — vyhladí náhodné kolísání, ale může rozmazat rychlé změny signálu. Frekvenční filtrace propouští užitečné frekvence a tlumí šum mimo ně, avšak neodstraní šum ležící přímo v pásmu užitečného signálu.

> [!IMPORTANT] **Sčítání nekorelovaných šumů a výpočet SNR / F**
> Nekorelované šumy se sčítají ve výkonech (P_celk = P_1 + P_2), tedy v kvadrátech efektivních napětí (U_celk = √(U_1² + U_2²)), nikoli lineárním součtem napětí! U výkonového poměru SNR či F je v dB před logaritmem vždy koeficient 10 (při dosazení napětí na stejném R vznikne 20·log₁₀ díky druhé mocnině).

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Šum posuzujeme v celém měřicím řetězci (přicházející signál → detekce → zpracování); vnější rušení tlumíme stíněním, filtrací a zemněním, vnitřní šumy nelze zcela odstranit.
- Klasifikace signálů podle času a hodnot: analogový (spojitý/spojité), kvantovaný (spojitý/diskrétní), vzorkovaný (diskrétní/spojité), číslicový (diskrétní/diskrétní).
- Harmonický signál: ω = 2πf = 2π/T, pro stejný průběh platí φ_s = φ_c + π/2; obdélník (střída 50 %, nulová střední hodnota) obsahuje jen liché harmonické f_0, 3f_0, 5f_0, ...
- PSD G⁺(f) má jednotku [W/Hz] nebo [V²/Hz]; plocha pod křivkou je výkon v pásmu [f_1, f_2] a odmocnina z napěťové PSD je e_n(f) v [V/√Hz].
- Pro šum s nulovou střední hodnotou platí U_RMS = σ; bílý šum má plochou PSD (nezávisle na rozdělení amplitud — normální AWGN vs. rovnoměrné u kvantování).
- Tepelný šum u_n,rms = √(4kTRB), P_n = kTB (bílý pro f ≪ 6,25 THz při 300 K); výstřelový i_N = √(2eIB); blikavý G_i(f) = K·I^m / f^n převládá na nízkých frekvencích.
- SNR = P_s/P_n (v dB: 10·log₁₀), nekorelované šumy se sčítají výkonově; šumový činitel F = SNR_in / SNR_out (nízkošumové zesilovače F_dB < 1 dB).

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Boltzmannova konstanta k | **1,38·10⁻²³ J/K** | Přesněji 1,380649·10⁻²³ J/K (str. 29, 33) |
| Planckova konstanta h | **6,6·10⁻³⁴ J·s** | Vyskytuje se v kvantové korekci tepelného šumu (str. 29) |
| Elementární elektrický náboj e | **1,6·10⁻¹⁹ C** | Konstanta ve vzorci pro výstřelový šum (str. 31) |
| Kvantová mez kT/h při 300 K | **≈ 6,25 THz** | Zde tepelná PSD klesne na ~58 %; do 10 GHz pokles < 0,08 % (str. 29–30) |
| Dostupný tepelný výkon (27 °C, 1 Hz) | **4,14·10⁻²¹ W (−173,8 dBm)** | P_n = kTB pro T = 300,15 K a B = 1 Hz (str. 33) |
| Příklad tepelného šumu (1 kΩ, 20 °C, 20 kHz) | **≈ 0,57 µV** | Efektivní šumové napětí naprázdno u_n,rms (str. 33) |
| Šumové číslo nízkošumových zesilovačů | **< 1 dB** | Typická hodnota F_dB kvalitních nízkošumových stupňů (str. 36) |
| Příklad zesilovače s mikrofonem | **F = 4 (F_dB = 6 dB)** | SNR_in = 60 dB (10⁶), SNR_out = 54 dB (2,5·10⁵) (str. 37) |

### Důležité vzorce

- **Harmonický signál a vztah fází**: `s(t) = A·cos(2πft + φ_c) = A·sin(2πft + φ_s),  φ_s = φ_c + π/2,  ω = 2πf = 2π/T` *(jednotky: V, rad/s, Hz)* — Kosinová a sinová reprezentace téhož signálu (str. 11)
  - *Symboly:* `A` = amplituda signálu (V); `f, ω` = frekvence a úhlová frekvence (Hz, rad/s); `φ_c, φ_s` = počáteční fáze pro cos a sin (rad)
- **Fourierova transformace (FT) a Eulerova identita**: `S(jω) = ∫₋∞^∞ s(t)·e^(−jωt) dt,   e^(±jφ) = cos(φ) ± j·sin(φ)` *(jednotky: komplexní spektrum)* — Inverzní transformace: s(t) = (1/2π)·∫₋∞^∞ S(ω)·e^(jωt) dω (str. 18)
  - *Symboly:* `S(jω)` = komplexní spektrum signálu (V·s); `s(t)` = časový průběh signálu (V); `ω` = úhlová frekvence (rad/s)
- **Výkon a efektivní šumové napětí z PSD**: `P[f₁, f₂] = ∫_f₁^f₂ G⁺(f) df,   U_n,RMS = √(∫_f₁^f₂ G(f) df),   e_n(f) = √G⁺(f)` *(jednotky: W, V, V/√Hz)* — G⁺(f) má jednotku W/Hz (výkon) nebo V²/Hz (napětí) (str. 22–23)
  - *Symboly:* `G⁺(f)` = jednostranná spektrální výkonová hustota (W/Hz nebo V²/Hz); `e_n(f)` = amplitudová spektrální hustota napěťového šumu (V/√Hz); `U_n,RMS` = efektivní hodnota šumového napětí v pásmu (V)
- **Tepelný šum (Johnson–Nyquist, klasická aproximace hf ≪ kT)**: `u_n,rms = √(4kTRB),   G_u(f) = 4kTR,   P_n = u_n,rms²/(4R) = kTB` *(jednotky: V, V²/Hz, W)* — P_n platí pro výkon dodaný do přizpůsobené zátěže R (str. 30)
  - *Symboly:* `k` = Boltzmannova konstanta (1,38·10⁻²³) (J/K); `T` = termodynamická teplota rezistoru (K); `R` = elektrický odpor (Ω); `B` = ekvivalentní šumová šířka pásma (Hz)
- **Výstřelový šum (Schottky)**: `i_N = √(2eIB),   P_N = 2eIBR,   G_N = 2eIR` *(jednotky: A, W, W/Hz)* — Poissonův model nekorelovaného přenosu nábojů (str. 31)
  - *Symboly:* `e` = elementární elektrický náboj (1,6·10⁻¹⁹) (C); `I` = střední hodnota proudu polovodičem (A); `B` = šířka měřicího pásma (Hz); `R` = odpor zátěže, kterým proud protéká (Ω)
- **Blikavý šum (1/f)**: `G_i(f) = (K · I^m) / f^n` *(jednotky: A²/Hz)* — Exponent n bývá blízko 1; K a m závisí na součástce a pracovním bodu (str. 32)
  - *Symboly:* `G_i(f)` = proudová spektrální výkonová hustota (A²/Hz); `I` = stejnosměrný proud součástkou (A); `K, m, n` = parametry součástky určené měřením (n ≈ 1) (—)
- **Odstup signál–šum (SNR) a šumový činitel (F)**: `SNR = P_signál / P_šum,   SNR_dB = 10·log₁₀(P_signál / P_šum),   F = SNR_in / SNR_out,   F_dB = 10·log₁₀(F)` *(jednotky: —, dB)* — Na stejném odporu R platí P_signál/P_šum = U_sig² / U_n² (str. 34–37)
  - *Symboly:* `P_signál, P_šum` = výkon užitečného signálu a šumu ve stejném pásmu (W); `SNR_in, SNR_out` = odstup signál–šum na vstupu a výstupu zesilovače (—); `F, F_dB` = šumový činitel [-] a šumové číslo [dB] (—, dB)

### Mnemotechnické pomůcky

- 4 druhy signálů: Analog = spojitý čas + spojité hodnoty; Kvantovaný = „K“ jako kroky v hodnotách; Vzorkovaný = „V“ jako výběr v čase; Číslicový = obojí diskrétní.
- Tepelný vs. výstřelový šum: Tepelný = 4kTRB (čtyři písmena k-T-R-B bez proudu I, existuje i bez napětí); výstřelový = 2eIB (dvě písmena e-I krát B, potřebuje tekoucí proud I).
- Fáze sin a cos: „Sinus zaostává za kosinem“ → abychom dosáhli stejné hodnoty sinusem jako kosinem, musíme k argumentu sinu přičíst +π/2 (φ_s = φ_c + π/2).
- Sčítání šumů a dB: Šumy se sčítají jako výkony (čtverce napětí), nikdy přímo jako napětí; proto také před logaritmem výkonového poměru SNR stojí vždy 10.

### Rychlé srovnání

**Rychlé srovnání časových a spektrálních vlastností signálů a šumů (str. 20, 25–32)**

| Průběh / proces | Časová oblast | Spektrum / PSD | Klíčová poznámka |
| --- | --- | --- | --- |
| Harmonický signál | Jednoduchá sinusovka/kosinovka | Jediná čára na f_0 = 1/T | Tři parametry: A, f, φ |
| Obdélníkový signál (50 %) | Periodické skoky | Liché harmonické f_0, 3f_0, 5f_0, ... | Nulová střední hodnota; u skoků zůstává překmit |
| Tepelný / výstřelový šum | Náhodné kolísání (stacionární model) | Téměř plochá PSD v měřicím pásmu | Tepelný závisí na T, R, B; výstřelový na I, B |
| Blikavý šum (1/f) | Pomalé drifty a nízkofrekvenční fluktuace | PSD klesá ~ 1/f^n (n ≈ 1) | Převládá při nízkých frekvencích |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 04. Signály a šum v měření.pdf, s. 5)*

**Jaký je rozdíl mezi vnějším a vnitřním šumem v měřicím řetězci a jakými způsoby omezujeme jejich vliv?**

<details><summary>Nápověda</summary>

Zaměřte se na zdroje v okolí vs. zdroje přímo v součástkách a na možnost jejich úplného odstranění.

</details>

<details><summary>Vzorová odpověď</summary>

Vnější šum a rušení přicházejí z okolí měřicího systému, například ze síťového vedení, vysílačů, jiskření motorů či zapalování, atmosférických výbojů nebo kosmického rádiového záření. Jejich vliv omezujeme zvětšením odstupu od zdroje, vhodným stíněním, filtrací a správným zemněním, přičemž úplné potlačení nelze vždy zaručit. Vnitřní šumy vznikají náhodnými fyzikálními procesy přímo uvnitř součástek (tepelný, výstřelový a blikavý 1/f šum). Tyto šumy nelze zcela odstranit nikdy a jejich vliv minimalizujeme použitím nízkošumových součástek a zúžením měřicího pásma.

**Klíčové pojmy:** `vnější rušení`, `stínění a zemnění`, `vnitřní šum`, `nízkošumové součástky`, `měřicí pásmo`

</details>

### Otázka 2 `[Základ]` *(zdroj: 04. Signály a šum v měření.pdf, s. 8)*

**Vysvětlete rozdíl mezi analogovým, kvantovaným, vzorkovaným a číslicovým signálem.**

<details><summary>Nápověda</summary>

Rozdělte je podle dvou os: spojitost v čase a spojitost v hodnotách.

</details>

<details><summary>Vzorová odpověď</summary>

Signály klasifikujeme podle spojitosti v čase a v hodnotách (amplitudě). Analogový signál má spojitý čas i spojité hodnoty (existuje v každém okamžiku bez omezení úrovní). Kvantovaný signál má spojitý čas, ale diskrétní hodnoty přiřazené do dovolených úrovní. Vzorkovaný signál je definován jen v diskrétních časech t = n·T_s, ale jeho hodnoty zůstávají spojité; konečně číslicový signál je diskrétní v čase i v hodnotách a jeho kvantované vzorky lze přímo kódovat do bitů.

**Klíčové pojmy:** `analogový signál`, `kvantování`, `vzorkování`, `číslicový signál`, `perioda vzorkování T_s`

</details>

### Otázka 3 `[Základ]` *(zdroj: 04. Signály a šum v měření.pdf, s. 19)*

**Co vyjadřuje spektrum signálu a jaký je vztah mezi amplitudovým a fázovým spektrem?**

<details><summary>Nápověda</summary>

Vzpomeňte si na komplexní zápis S(jω) v polárním tvaru a význam modulu a argumentu.

</details>

<details><summary>Vzorová odpověď</summary>

Spektrum signálu (Fourierovo spektrum) představuje rozklad signálu z časové oblasti na jednotlivé frekvenční složky pomocí Fourierovy transformace. Obecně je komplexní funkcí frekvence S(jω) = |S(jω)|·e^(jφ(ω)). Její modul |S(jω)| ≥ 0 tvoří amplitudové spektrum, které udává zastoupení (velikost) jednotlivých frekvenčních složek. Argument φ(ω) ∈ (−π, π] tvoří fázové spektrum a popisuje vzájemné časové posuny těchto frekvenčních složek.

**Klíčové pojmy:** `Fourierova transformace`, `amplitudové spektrum`, `fázové spektrum`, `modul a argument`, `komplexní funkce`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 04. Signály a šum v měření.pdf, s. 23)*

**Proč u náhodného šumu nestačí klasické amplitudové spektrum a používá se spektrální výkonová hustota (PSD)? Jak z PSD určíme efektivní šumové napětí?**

<details><summary>Nápověda</summary>

Rozlišujte energii diskrétních harmonických složek a spojitě rozprostřený výkon šumu a jednotky [V²/Hz] vs. [V/√Hz].

</details>

<details><summary>Vzorová odpověď</summary>

U periodických signálů lze určit amplitudu jednotlivých diskrétních harmonických složek, zatímco u náhodného šumu se energie rozprostírá spojitě do širokého pásma frekvencí. Proto používáme spektrální výkonovou hustotu G⁺(f) (PSD), která popisuje rozdělení středního výkonu na jednotku frekvence [W/Hz], resp. pro napětí [V²/Hz]. Integrací PSD přes zájmové pásmo [f_1, f_2] získáme celkový výkon, resp. střední kvadrát šumového napětí, jehož odmocněním dostaneme efektivní šumové napětí U_n,RMS. Odmocnina ze samotné napěťové PSD se označuje e_n(f) v jednotkách V/√Hz (často nV/√Hz) a slouží k porovnání součástek v katalozích.

**Klíčové pojmy:** `spektrální výkonová hustota`, `PSD`, `amplitudová hustota e_n(f)`, `efektivní šumové napětí`, `integrace přes pásmo`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 04. Signály a šum v měření.pdf, s. 26)*

**Jaký je rozdíl mezi pojmy „bílý šum“ a „normální (Gaussovo) rozdělení“ u modelu AWGN?**

<details><summary>Nápověda</summary>

Jedna vlastnost se týká frekvenční osy, druhá osy hodnot (amplitud). Uveďte i jiný příklad bílého šumu.

</details>

<details><summary>Vzorová odpověď</summary>

Bílý šum popisuje chování ve frekvenční oblasti — znamená konstantní (plochou) výkonovou spektrální hustotu v uvažovaném pásmu (analogie bílého světla). Normální (Gaussovo) rozdělení naproti tomu popisuje statistické rozdělení okamžitých amplitud v čase, tedy jak často se vyskytují jednotlivé hodnoty napětí. Obě vlastnosti jsou na sobě nezávislé a jejich kombinací vzniká nejpoužívanější model AWGN (Additive White Gaussian Noise). Bílý šum může mít i jiné rozdělení amplitud — například rovnoměrné rozdělení přibližuje kvantizační šum ideálního A/D převodníku.

**Klíčové pojmy:** `bílý šum`, `normální rozdělení`, `AWGN`, `rovnoměrné rozdělení`, `kvantizační šum`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 04. Signály a šum v měření.pdf, s. 29)*

**Vysvětlete fyzikální původ tepelného šumu a kdy přestává platit klasický Johnson–Nyquistův vztah u_n,rms = √(4kTRB).**

<details><summary>Nápověda</summary>

Zmiňte pohyb nosičů bez přiloženého napětí, kvantovou energii hf vs. tepelnou energii kT a hodnotu mezní frekvence při 300 K.

</details>

<details><summary>Vzorová odpověď</summary>

Tepelný (Johnson–Nyquistův) šum vzniká náhodným tepelným pohybem nosičů náboje ve vodiči či rezistoru a existuje i bez přiloženého vnějšího napětí. Klasická aproximace u_n,rms = √(4kTRB) a konstantní PSD G_u = 4kTR platí pouze tehdy, pokud je energie kvanta mnohem menší než tepelná energetická škála (hf ≪ kT). Při teplotě T = 300 K odpovídá kT/h frekvenci přibližně 6,25 THz, kde již skutečná PSD vlivem kvantové korekce klesá zhruba na 58 % klasické hodnoty. Do běžných elektronických frekvencí kolem 10 GHz je však odchylka menší než 0,08 % a klasický vztah dobře platí.

**Klíčové pojmy:** `tepelný šum`, `Johnson–Nyquist`, `kvantová korekce`, `6,25 THz`, `4kTRB`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 04. Signály a šum v měření.pdf, s. 31)*

**Porovnejte výstřelový šum a blikavý (1/f) šum z hlediska jejich příčin, matematického popisu a frekvenční závislosti.**

<details><summary>Nápověda</summary>

Zahrňte diskrétní přenos nábojů (Schottky, 1918) vs. defekty a rozhraní, a závislost proudové PSD na frekvenci.

</details>

<details><summary>Vzorová odpověď</summary>

Výstřelový šum (W. Schottky, 1918) vzniká při náhodném diskrétním přenosu jednotlivých nosičů náboje, například přes přechod diody. Při nekorelovaném Poissonově přenosu má v příslušném pásmu konstantní proudovou PSD a jeho efektivní proud je i_N = √(2eIB). Blikavý šum (1/f, flicker) naproti tomu souvisí se zachycováním a uvolňováním nosičů v defektech materiálu a na rozhraních polovodičů i rezistorů. Jeho proudová PSD klesá s frekvencí podle vztahu G_i(f) = K·I^m / f^n (s n ≈ 1), takže dominuje při nízkých frekvencích, zatímco výstřelový šum vytváří frekvenčně stálé pozadí na vyšších frekvencích.

**Klíčové pojmy:** `výstřelový šum`, `Poissonův model`, `blikavý šum 1/f`, `defekty a rozhraní`, `proudová PSD`

</details>

### Otázka 8 `[Chyták]` *(zdroj: 04. Signály a šum v měření.pdf, s. 30)*

**Proč se při výpočtu dostupného výkonu tepelného šumu rezistoru do přizpůsobené zátěže P_n = kTB objevuje ve jmenovateli faktor 4R (P_n = u_n,rms² / 4R) místo pouhého R?**

<details><summary>Nápověda</summary>

Představte si zdroj napětí naprázdno u_n,rms s vnitřním odporem R připojený na zátěž téže hodnoty R.

</details>

<details><summary>Vzorová odpověď</summary>

Veličina u_n,rms = √(4kTRB) představuje efektivní šumové napětí měřené na svorkách rezistoru R naprázdno. Při připojení výkonově přizpůsobené zátěže o stejném odporu R vytvoří vnitřní odpor zdroje R a zátěž R dělič napětí 1:2, takže na zátěž připadne právě polovina napětí naprázdno (u_zátěž = u_n,rms / 2). Výkon na zátěži je pak P_n = u_zátěž² / R = (u_n,rms / 2)² / R = u_n,rms² / (4R) = 4kTRB / (4R) = kTB, přičemž tato hodnota nezávisí na velikosti odporu R.

**Klíčové pojmy:** `přizpůsobená zátěž`, `napětí naprázdno`, `dělič napětí`, `dostupný šumový výkon`, `kTB`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 04. Signály a šum v měření.pdf, s. 34)*

**Může být výsledné šumové číslo lineárního zesilovače menší než 0 dB (nebo F < 1), a proč můžeme SNR často počítat jen z poměru napětí, i když je definováno přes výkony?**

<details><summary>Nápověda</summary>

Zvažte, co zesilovač přidává ke vstupnímu šumu, a co se stane s odporem R v poměru P_signál / P_šum.

</details>

<details><summary>Vzorová odpověď</summary>

Běžný lineární zesilovač vždy přidává vlastní vnitřní šum, takže výstupní odstup signál–šum je horší než vstupní (SNR_out < SNR_in), což znamená šumový činitel F > 1 a šumové číslo F_dB > 0 dB (kvalitní nízkošumové zesilovače mají F_dB < 1 dB, nikoli záporné). Odstup SNR je definován jako poměr výkonů ve stejném pásmu, ale protože výkon na rezistoru R je P = U_rms² / R, při porovnání užitečného signálu a šumu na témže odporu R se hodnota R v čitateli a jmenovateli vykrátí. Díky tomu lze použít poměr čtverců jejich efektivních napětí U_sig² / U_n².

**Klíčové pojmy:** `šumový činitel F`, `šumové číslo NF`, `SNR`, `poměr výkonů`, `vykrácení odporu R`

</details>

### Otázka 10 `[Chyták]` *(zdroj: 04. Signály a šum v měření.pdf, s. 38)*

**Jaké jsou hlavní limity klouzavého průměru a frekvenční filtrace při potlačování šumu v naměřeném signálu?**

<details><summary>Nápověda</summary>

Zamyslete se, co se stane s rychlou změnou užitečného signálu při průměrování a co se šumem uvnitř užitečného pásma při filtraci.

</details>

<details><summary>Vzorová odpověď</summary>

Klouzavý průměr nahrazuje každý naměřený bod průměrem několika sousedních bodů, čímž účinně vyhladí rychlé náhodné kolísání, ale zároveň funguje jako dolní propust a může rozmazat či zkreslit strmé, rychlé změny užitečného signálu. Frekvenční filtrace selektivně propouští frekvenční pásmo užitečného signálu a tlumí šum mimo něj. Její zásadní nevýhodou však je, že nedokáže odstranit šumovou složku, která leží přímo uvnitř frekvenčního pásma užitečného signálu.

**Klíčové pojmy:** `klouzavý průměr`, `frekvenční filtrace`, `rozmazání rychlých změn`, `šum v užitečném pásmu`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Kde je nutné posuzovat výsledný šum při hodnocení kvality měření? *(s. 2)*

- A) V celém měřicím řetězci (od přicházejícího signálu přes detekci po zpracování)
- B) Pouze na vstupních svorkách koncového měřicího přístroje
- C) Výhradně v A/D převodníku při kvantování signálu
- D) Pouze na výstupu zesilovače po filtraci

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) V celém měřicím řetězci (od přicházejícího signálu přes detekci po zpracování)  
Přednáška výslovně zdůrazňuje, že výsledný šum je nutné posuzovat v celém měřicím řetězci, nikoli pouze v přístroji (např. pozadí signálu, detekce fotonů i elektronika zpracování).

</details>

**2. [Základ]** Jaká fyzikální příčina stojí za vznikem fotonového výstřelového šumu při detekci slabého světla? *(s. 3)*

- A) Tepelný pohyb molekul vzduchu před fotodiodou
- B) Síťové rušení ze zásuvek 50 Hz
- C) Defekty krystalové mřížky v kovovém stínění
- D) Kvantové fluktuace a diskrétní kvantová povaha světla

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Kvantové fluktuace a diskrétní kvantová povaha světla  
I při stálém osvětlení kolísá počet zachycených fotonů v důsledku diskrétní kvantové povahy světla a kvantových fluktuací.

</details>

**3. [Základ]** Který z následujících prostředků slouží typicky k omezení vnějšího šumu a rušení? *(s. 5)*

- A) Stínění, filtrace, správné zemnění a odstup od zdroje
- B) Zvýšení teploty rezistoru v předzesilovači
- C) Zvýšení stejnosměrného proudu diodou
- D) Rozšíření měřicího pásma na nekonečno

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Stínění, filtrace, správné zemnění a odstup od zdroje  
Vliv vnějšího šumu a rušení (síťové vedení, vysílače, jiskření) omezí odstup od zdroje, vhodné stínění, filtrace a správné zemnění.

</details>

**4. [Základ]** Jak charakterizujeme vzorkovaný signál podle spojitosti času a hodnot? *(s. 8)*

- A) Spojitý čas a spojité hodnoty
- B) Spojitý čas a diskrétní hodnoty
- C) Diskrétní čas (t = n·T_s) a spojité hodnoty
- D) Diskrétní čas a diskrétní hodnoty

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Diskrétní čas (t = n·T_s) a spojité hodnoty  
Vzorkování vybírá diskrétní časové okamžiky t = n·T_s, ale samotné hodnoty vzorků ještě neomezuje na diskrétní úrovně (to dělá až kvantování).

</details>

**5. [Základ]** Co znamená komplexní zápis signálu z(t) = I(t) + j·Q(t) v měřicí technice? *(s. 10)*

- A) Sdružuje dvě reálné složky (I = Re{z}, Q = Im{z}), např. pro I/Q data z měření
- B) Představuje výhradně imaginární šum bez reálné složky
- C) Znamená signál s neperiodickým obdélníkovým průběhem
- D) Označuje součet dvou nekorelovaných tepelných šumů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Sdružuje dvě reálné složky (I = Re{z}, Q = Im{z}), např. pro I/Q data z měření  
Komplexní zápis sdružuje dvě reálné složky I = Re{z} a Q = Im{z} (kde j² = −1), typicky u I/Q dat z měření.

</details>

**6. [Zkouška]** Jaký vztah platí mezi počáteční fází φ_s v sinovém zápisu A·sin(ωt + φ_s) a fází φ_c v kosinovém zápisu A·cos(ωt + φ_c) pro tentýž harmonický signál? *(s. 11)*

- A) φ_s = φ_c − π
- B) φ_s = φ_c + π/2
- C) φ_s = φ_c − π/2
- D) φ_s = 2·φ_c

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) φ_s = φ_c + π/2  
Jelikož sin(α + π/2) = cos(α), platí pro stejný harmonický signál vztah φ_s = φ_c + π/2.

</details>

**7. [Zkouška]** Které frekvenční složky obsahuje amplitudové spektrum periodického obdélníkového signálu se střídou 50 % a nulovou střední hodnotou? *(s. 20)*

- A) Pouze základní frekvenci f_0
- B) Všechny celočíselné násobky f_0, 2f_0, 3f_0, 4f_0, ...
- C) Pouze sudé harmonické 2f_0, 4f_0, 6f_0, ...
- D) Pouze liché harmonické f_0, 3f_0, 5f_0, ...

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Pouze liché harmonické f_0, 3f_0, 5f_0, ...  
Symetrický obdélníkový signál se střídou 50 % a nulovou střední hodnotou se skládá výhradně z lichých harmonických složek f_0, 3f_0, 5f_0, ...

</details>

**8. [Zkouška]** V jakých jednotkách se v katalogových listech součástek nejčastěji uvádí amplitudová spektrální hustota napěťového šumu e_n(f)? *(s. 23)*

- A) V²/Hz
- B) W/Hz
- C) nV/√Hz
- D) dBm/s

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) nV/√Hz  
Napěťová PSD G⁺(f) má jednotku V²/Hz, zatímco její odmocnina — amplitudová spektrální hustota e_n(f) — má jednotku V/√Hz a v katalozích se běžně uvádí v nV/√Hz.

</details>

**9. [Zkouška]** Co je pravda o souvislosti mezi efektivní hodnotou napětí šumu U_RMS a jeho směrodatnou odchylkou σ? *(s. 24)*

- A) U_RMS = σ vždy, bez ohledu na střední hodnotu šumu
- B) U_RMS = σ², pokud je střední hodnota nulová
- C) U_RMS = σ, pokud je střední hodnota šumu nulová
- D) U_RMS a σ spolu nesouvisí, protože σ je frekvenční veličina

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) U_RMS = σ, pokud je střední hodnota šumu nulová  
Efektivní hodnota napětí šumu U_RMS odpovídá směrodatné odchylce σ právě tehdy, má-li šum nulovou střední hodnotu.

</details>

**10. [Zkouška]** Jaký typ šumu dobře aproximuje kvantizační šum ideálního A/D převodníku při splnění předpokladu nekorelovanosti se signálem? *(s. 25)*

- A) Bílý šum s rovnoměrným rozložením amplitud
- B) Blikavý šum (1/f) s exponenciálním rozdělením
- C) Růžový šum s normálním rozdělením
- D) Výstřelový šum s Poissonovým spektrem úměrným f²

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Bílý šum s rovnoměrným rozložením amplitud  
Bílý šum s rovnoměrným rozložením amplitud aproximuje kvantizační šum ideálního A/D převodníku za předpokladu nekorelovanosti šumu se signálem.

</details>

**11. [Zkouška]** Co popisuje zkratka AWGN (Additive White Gaussian Noise)? *(s. 26)*

- A) Šum, který se sčítá s užitečným signálem, má ploché frekvenční spektrum a normální rozdělení amplitud
- B) Šum s frekvenční závislostí 1/f a rovnoměrným rozdělením amplitud
- C) Multiplikativní šum vznikající výhradně na diodových přechodech
- D) Deterministický harmonický signál s proměnnou fází

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Šum, který se sčítá s užitečným signálem, má ploché frekvenční spektrum a normální rozdělení amplitud  
AWGN znamená aditivní bílý Gaussův šum: „White“ určuje ploché spektrum ve frekvenci a „Gaussian“ normální rozdělení pravděpodobnosti okamžitých amplitud.

</details>

**12. [Chyták]** Při pokojové teplotě T = 300 K je mezní kvantová frekvence kT/h ≈ 6,25 THz. Jaký je pokles tepelné PSD oproti klasickému Johnson–Nyquistovu vztahu v pásmu do 10 GHz? *(s. 29)*

- A) Klesne na přibližně 58 % klasické hodnoty
- B) Klesne přibližně o 10 %
- C) Pokles je menší než 0,08 %, křivky se prakticky překrývají
- D) Tepelný šum při 10 GHz zcela vymizí

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Pokles je menší než 0,08 %, křivky se prakticky překrývají  
10 GHz = 0,01 THz ≪ 6,25 THz, takže v pásmu 0–10 GHz je pokles menší než 0,08 % (na 58 % klesne tepelná PSD při 300 K až na frekvenci 6,25 THz).

</details>

**13. [Zkouška]** Jaký je dostupný výkon tepelného šumu rezistoru do přizpůsobené zátěže při teplotě 27 °C (300,15 K) a šířce pásma B = 1 Hz? *(s. 33)*

- A) 4,14·10⁻¹³ W (≈ −93,8 dBm)
- B) 0,57 µW
- C) 1,38·10⁻²³ W
- D) 4,14·10⁻²¹ W (≈ −173,8 dBm)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 4,14·10⁻²¹ W (≈ −173,8 dBm)  
Ze vzorce P_n = kTB pro T = 300,15 K a B = 1 Hz vychází P_n = 4,14·10⁻²¹ W ≈ −173,8 dBm (hodnota −93,8 dBm platí až pro B = 100 MHz).

</details>

**14. [Chyták]** Jak se změní efektivní hodnota výstřelového šumového proudu i_N = √(2eIB), jestliže střední proud polovodičem I vzroste 4× při nezměněné šířce pásma B? *(s. 31)*

- A) Vzroste 4×
- B) Vzroste 2×
- C) Klesne na polovinu
- D) Zůstane stejná, protože výstřelový šum nezávisí na proudu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vzroste 2×  
Protože i_N = √(2eIB) je úměrné odmocnině ze středního proudu I, čtyřnásobné zvýšení proudu I zvýší efektivní šumový proud i_N právě dvakrát (zatímco výkon P_N vzroste 4×).

</details>

**15. [Zkouška]** Jak se změní celkový dominantní charakter vnitřního šumu polovodičové součástky při přechodu od velmi nízkých frekvencí k vyšším frekvencím? *(s. 27)*

- A) Na nízkých frekvencích převládá tepelný šum, na vysokých roste 1/f šum
- B) Na nízkých frekvencích převládá blikavý (1/f) šum, s rostoucí frekvencí klesá a převládne téměř stálý tepelný a výstřelový šum
- C) Šumová hustota je na všech frekvencích nulová kromě mezní frekvence
- D) Výstřelový šum klesá jako 1/f², takže na vysokých frekvencích zůstává jen blikavý šum

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Na nízkých frekvencích převládá blikavý (1/f) šum, s rostoucí frekvencí klesá a převládne téměř stálý tepelný a výstřelový šum  
Blikavý (1/f) šum dominuje při nízkých frekvencích; se vzrůstající frekvencí slábne a nad mezní frekvencí převládne téměř konstantní tepelný a výstřelový šum.

</details>

**16. [Chyták]** Na stejném rezistoru působí dva vzájemně nekorelované šumy s efektivními napětími U_1 = 3 µV a U_2 = 4 µV. Jaké je výsledné efektivní šumové napětí? *(s. 35)*

- A) 7 µV
- B) 5 µV
- C) 3,5 µV
- D) 12 µV

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 5 µV  
Nekorelované šumy se sčítají ve výkonech (kvadrátech efektivních napětí): U_celk = √(3² + 4²) = √(9 + 16) = 5 µV.

</details>

**17. [Zkouška]** Jaký je šumový činitel F a šumové číslo F_dB zesilovače, má-li na vstupu SNR_in = 10⁶ (60 dB) a na výstupu SNR_out = 2,5·10⁵ (54 dB)? *(s. 37)*

- A) F = 0,25 a F_dB = −6 dB
- B) F = 2 a F_dB = 3 dB
- C) F = 6 a F_dB = 10 dB
- D) F = 4 a F_dB = 6 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) F = 4 a F_dB = 6 dB  
Šumový činitel je F = SNR_in / SNR_out = 10⁶ / (2,5·10⁵) = 4, což v decibelech dává F_dB = 10·log₁₀(4) = 6 dB (rozdíl 60 dB − 54 dB = 6 dB).

</details>

**18. [Chyták]** Které tvrzení o změně frekvence na vyšší hodnotu za účelem potlačení šumu v měření je přesné? *(s. 27)*

- A) Vyšší frekvence úplně odstraní veškeré vnitřní šumy součástky
- B) Vyšší frekvence může omezit blikavý (1/f) šum, ale neodstraní bílé šumové pozadí (tepelný a výstřelový šum)
- C) Vyšší frekvence zvýší 1/f šum a potlačí tepelný šum
- D) Frekvence nemá na žádný typ vnitřního šumu vliv

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vyšší frekvence může omezit blikavý (1/f) šum, ale neodstraní bílé šumové pozadí (tepelný a výstřelový šum)  
Jak uvádí přehled vnitřních šumů na str. 27, vyšší frekvence může omezit 1/f šum, ale neodstraní šumové pozadí tvořené tepelným a výstřelovým šumem.

</details>

**19. [Základ]** Šum je realizace náhodného procesu, jehož průměrná hodnota i velikost kolísání jsou v čase vždy nutně stacionární (konstantní). *(s. 2)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Průměrná hodnota šumu i velikost jeho kolísání se mohou v čase měnit — šum tedy nemusí být nutně stacionární.

</details>

**20. [Základ]** Aperiodický signál (například jednotlivý impulz) může být deterministický. *(s. 9)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Deterministické dělení závisí na předvídatelnosti průběhu podle modelu či funkce, nikoli na periodicitě — jednotlivý deterministický impulz je aperiodický a zároveň deterministický.

</details>

**21. [Zkouška]** Tepelný šum rezistoru vzniká pouze tehdy, když rezistorem protéká nenulový stejnosměrný proud z vnějšího zdroje. *(s. 28)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Tepelný šum vzniká náhodným tepelným pohybem nosičů náboje a existuje na svorkách rezistoru i bez přiloženého napětí a bez protékajícího proudu.

</details>

**22. [Chyták]** Bílý šum s nekonečným frekvenčním rozsahem je reálný fyzikální signál měřitelný běžným osciloskopem. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Bílý šum s nekonečným frekvenčním rozsahem by měl nekonečný celkový výkon a je pouze teoretickým modelem; v praxi považujeme šum za bílý v pásmu, kde má přibližně konstantní PSD.

</details>

**23. [Zkouška]** Dostupný výkon tepelného šumu do přizpůsobené zátěže P_n = kTB závisí na termodynamické teplotě T a šířce pásma B, nikoli však na odporu R. *(s. 30)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
V poměru P_n = u_n,rms² / (4R) = 4kTRB / (4R) se odpor R vykrátí, takže dostupný výkon do přizpůsobené zátěže činí P_n = kTB.

</details>

**24. [Chyták]** Frekvenční filtrace dokáže spolehlivě odstranit i tu část šumu, která leží přímo ve stejném frekvenčním pásmu jako užitečný signál. *(s. 38)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Frekvenční filtr propouští užitečné frekvence a tlumí šum mimo toto pásmo; šum ležící uvnitř pásma užitečného signálu odstranit nedokáže.

</details>

**25. [Základ]** Při měření obvykle uvažujeme aditivní model: naměřený signál = užitečný signál + ___. *(s. 7)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** šum  
Naměřený signál bývá v praxi součtem užitečného signálu a nežádoucího náhodného kolísání — šumu.

</details>

**26. [Základ]** Signál, který je diskrétní v čase i v hodnotách (kódovatelný do bitů), se nazývá ___ signál. *(s. 8)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** číslicový  
V tabulce na str. 8 je signál s diskrétním časem n a diskrétními hodnotami definován jako číslicový signál.

</details>

**27. [Základ]** Vztah e^(±jφ) = cos(φ) ± j·sin(φ) mezi komplexní exponenciálou a goniometrickými funkcemi se nazývá ___ identita. *(s. 18)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Eulerova  
Jde o Eulerovu identitu, která tvoří základ Fourierovy transformace a komplexního zápisu spektra.

</details>

**28. [Zkouška]** Plocha pod křivkou jednostranné spektrální výkonové hustoty G⁺(f) v intervalu [f_1, f_2] udává celkový ___ v daném pásmu. *(s. 22)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** výkon  
PSD udává výkon na jednotku frekvence [W/Hz], takže integrál G⁺(f) přes pásmo [f_1, f_2] je celkový výkon P[f_1, f_2] (pro napěťovou PSD pak střední kvadrát napětí).

</details>

**29. [Zkouška]** Blikavý šum se jinak označuje jako flicker šum, růžový (pink) šum nebo ___ šum. *(s. 32)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1/f  
Blikavý šum má proudovou PSD přibližně nepřímo úměrnou frekvenci (G_i(f) = K·I^m / f^n s n ≈ 1), proto se označuje jako 1/f šum.

</details>

**30. [Zkouška]** Šumový ___ F je bezrozměrný poměr vstupního a výstupního odstupu signál–šum (F = SNR_in / SNR_out). *(s. 36)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** činitel  
Šumový činitel F je bezrozměrný poměr SNR_in / SNR_out, zatímco jeho vyjádření v decibelech F_dB = 10·log₁₀(F) se nazývá šumové číslo (NF).

</details>
