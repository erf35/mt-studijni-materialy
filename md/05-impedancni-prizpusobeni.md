# MT 5 — Impedanční přizpůsobení

> **Zdroje:** 05__Impedanční_přizpůsobení.pdf  
> **Klíčová slova:** Impedance, Komplexní čísla, Fázory, Výkonové přizpůsobení, Přenosové vedení, Koeficient odrazu, PSV (SWR), Útlum odrazu

Modul pokrývá základy střídavých obvodů od efektivní hodnoty, komplexních čísel a fázorů přes impedanci pasivních prvků a rezonanci křemenného krystalu až po teorii impedančního přizpůsobení zdrojů a zátěží. Druhá část se věnuje vysokofrekvenčním přenosovým vedením, primárním parametrům a charakteristické impedanci Z_0, vlnovým odrazům, koeficientu odrazu Γ, útlumu odrazu RL a poměru stojatých vln (PSV).

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. Stejnosměrný vs. střídavý signál a efektivní hodnota
  - 2. Komplexní čísla, komplexní rovina a fázory
  - 3. Impedance prvků a rezonance křemenného krystalu
  - 4. Druhy přizpůsobení, maximální výkon a AC obvody
  - 5. Přenosová vedení, rychlost šíření a charakteristická impedance
  - 6. Odrazy na vedení, koeficient odrazu Γ, útlum odrazu RL a PSV
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 Stejnosměrný vs. střídavý signál a efektivní hodnota

- **Stejnosměrný proud a napětí (DC)**: Proud teče jedním směrem a napětí má stálou polaritu (+ nebo −); příkladem jsou baterie, akumulátory nebo napájení elektroniky.

- **Střídavý proud a napětí (AC)**: Proud periodicky mění směr a napětí mění polaritu (např. elektrická síť nebo signál z generátoru); označení AC a DC se běžně používá i pro napětí, přestože původně označují druh proudu.

- **Efektivní hodnota (U_ef)**: Porovnává tepelný účinek střídavého a stejnosměrného napětí na stejném rezistoru — střídavé napětí 230 V má na rezistoru stejný průměrný tepelný účinek jako 230 V stejnosměrných.

- **Síťové napětí 230 V / 50 Hz**: Pro sinusový průběh platí U_ef = U_AMP / √2; efektivní hodnotě 230 V odpovídá amplituda (špička) přibližně 325 V a perioda 20 ms.

> [!TIP] **Efektivní hodnota vs. amplituda**
> Multimetry a štítky spotřebičů udávají efektivní hodnotu U_ef (230 V), ale izolace součástek musí vydržet špičkovou hodnotu U_AMP = √2 · U_ef ≈ 325 V (mezi špičkami ~650 V).

### 1.2 Komplexní čísla, komplexní rovina a fázory

- **Komplexní číslo**: Z = a + j·b spojuje reálnou část Re(Z) = a a imaginární část Im(Z) = b do jednoho matematického objektu, přičemž imaginární jednotka splňuje j² = −1 (v elektrotechnice se píše j, protože i označuje proud).

- **Tři rovnocenné zápisy**: Algebraický (Z = a + j·b), goniometrický (Z = |Z|·(cos φ + j·sin φ)) a exponenciální (Z = |Z|·e^(jφ)), kde modul |Z| = √(a² + b²) a argument φ = atan2(b, a).

- **Komplexní rovina a sdružené číslo Z***: Reálná část se vynáší vodorovně, imaginární svisle; každé číslo je bod i vektor. Komplexně sdružené číslo Z* = a − j·b vznikne zrcadlením podle reálné osy a násobení e^(jφ) otočí vektor o úhel φ.

- **Fázory**: Popisují sinusový ustálený stav při jedné frekvenci pomocí efektivní hodnoty a fáze: U = U_RMS·e^(jφ_u) a I = I_RMS·e^(jφ_i). Podíl fázorů dává impedanci Z = U / I = (U_RMS / I_RMS)·e^(j(φ_u − φ_i)), kde modul udává poměr efektivních hodnot a argument fázový posun napětí vůči proudu.

**Operace s komplexními čísly a vhodné tvary zápisu**

| Operace | Vhodný tvar | Pravidlo a výsledek |
| --- | --- | --- |
| Sčítání | Algebraický | Sčítáme složky: Z₁ + Z₂ = (a + c) + j(b + d) |
| Odčítání | Algebraický | Odčítáme složky: Z₁ − Z₂ = (a − c) + j(b − d) |
| Násobení | Exponenciální / goniometrický | Velikosti násobíme, úhly sčítáme: Z₁·Z₂ = r₁r₂·e^(j(φ₁ + φ₂)) |
| Dělení (Z₂ ≠ 0) | Exponenciální / goniometrický | Velikosti dělíme, úhly odčítáme: Z₁ / Z₂ = (r₁/r₂)·e^(j(φ₁ − φ₂)) |

### 1.3 Impedance prvků a rezonance křemenného krystalu

- **Impedance Z [Ω]**: Rozšiřuje pojem odporu pro střídavé obvody jako součet rezistance R a reaktance X: Z = R + j·X.

- **Impedance ideálních prvků**: Rezistor má Z_R = R; cívka má Z_L = j·X_L = j·ωL (kde X_L = ωL); kondenzátor má Z_C = −j·X_C = −j/(ωC) = 1/(jωC) (kde X_C = 1/(ωC)).

- **Mezní frekvenční chování**: Při ω = 0 Hz (DC) má cívka X_L = 0 (zkrat, I = max) a kondenzátor X_C = ∞ (rozpojení, I = 0); při ω → ∞ je cívka rozpojená (X_L = ∞, I = 0) a kondenzátor má X_C = 0 (I = max).

- **Křemenný krystal v laboratorní úloze**: Náhradní obvod tvoří sériová větev R_s, L_s, C_s s paralelní kapacitou C_p. Při měření napětí U_r = I·R na sériovém rezistoru odpovídá vrchol sériové rezonanci (minimum |Z| krystalu) a propad paralelní rezonanci (maximum |Z| krystalu).

> [!WARNING] **Pozor na interpretaci grafu krystalu**
> Měřený graf v úloze s křemenným krystalem zobrazuje napětí U_r = I·R na sériovém měřicím rezistoru (úměrné proudu), nikoli přímo |Z|. Vrchol křivky znamená minimum impedance (sériová rezonance) a propad znamená maximum impedance (paralelní rezonance).

### 1.4 Druhy přizpůsobení, maximální výkon a AC obvody

- **Maximální přenos výkonu (DC / odporová zátěž)**: Pro zdroj s konstantním napětím U > 0 a vnitřním odporem R_i > 0 je výkon P = R_L·(U / (R_i + R_L))² největší při R_L = R_i (P_max = U² / (4·R_i)), ale účinnost je jen η = R_L / (R_L + R_i) = 50 %.

- **Pokles napětí zatížením**: S rostoucím poměrem R_L / R_i klesá chyba zatížením a roste účinnost k 100 %. Pravidlo pro chybu pod 1 % vyžaduje R_L ≥ 100·R_i (přesně −0,99 %).

- **Komplexně sdružené přizpůsobení (AC)**: Při zvolené frekvenci f₀ nastává maximum činného výkonu při Z_L(f₀) = Z_i*(f₀), tedy R_L = R_i a X_L = −X_i (reaktance zdroje a zátěže se vyruší, např. Z_i = 50 + j20 Ω a Z_L = 50 − j20 Ω). Protože reaktance závisí na frekvenci, platí přizpůsobení jen v omezeném pásmu.

- **Přizpůsobovací obvody**: Transformátory nebo sítě L-, π- a T-článků z cívek a kondenzátorů transformují Z_L tak, aby vstupní impedance byla Z_in = Z_i* (případně Z_in = Z_0). Reálné obvody však mají vlastní ztráty a omezené pracovní pásmo.

**Přehled druhů impedančního přizpůsobení a poklesu napětí zatížením**

| Typ přizpůsobení | Podmínka | Vlastnosti a účinnost | Typické použití |
| --- | --- | --- | --- |
| Výkonové | R_L = R_i | P_max = U²/(4R_i), η = 50 %, pokles napětí −50 % | VF technika, přijímače, energy harvesting, bezdrátový přenos |
| Napěťové | R_L ≫ R_i | η → 100 %, výkon klesá; pro chybu < 1 % platí R_L ≥ 100·R_i (−0,99 %) | Audio, měřicí vstupy (osciloskop, voltmetr) |
| Proudové | R_L ≪ R_i | Téměř konstantní proud nezávislý na zátěži, napětí dáno Z_L | LED driver, proudová smyčka 4–20 mA, zdroj proudu |
| Vlnové | Z_L = Z_0 | Přenos výkonu po vedení bez odrazů (Γ = 0, PSV = 1) | VF technika, koaxiální a vysokorychlostní spoje |

> [!IMPORTANT] **Zkoušková klasika: P_max vs. účinnost**
> Při výkonovém přizpůsobení (R_L = R_i) odebíráme ze zdroje maximální možný výkon P_max = U²/(4·R_i), ale účinnost přenosu je přesně 50 %, protože stejný výkon se ztrácí uvnitř zdroje na R_i. Pro U = 20 V a R_i = 50 Ω je I_L = 0,2 A, U_L = 10 V a P_max = 2 W.

### 1.5 Přenosová vedení, rychlost šíření a charakteristická impedance

- **Kdy je kabel přenosovým vedením**: Při nízkých kmitočtech je napětí podél drátu v daném okamžiku stejné; u vysokých kmitočtů nebo rychlých hran se šíří vlna a kabel se chová jako vedení, pokud je delší než asi λ/8 (až λ/10), kde λ = v / f. U rychlých impulsů rozhoduje šířka spektra hrany, nikoli opakovací kmitočet.

- **Rychlost šíření a vlnová délka**: Ve vakuu c ≈ 300 000 km/s (λ = 300 / f_MHz [m]); v koaxiálním kabelu s polyetylenem (ε_r ≈ 2,3) je v = c / √ε_r ≈ 0,66·c, zpoždění ≈ 5 ns/m a λ ≈ 200 / f_MHz [m]. Například kabel dlouhý 10 m zpozdí signál o ~50 ns.

- **Nesymetrická vs. symetrická vedení**: U koaxiálu vede signál střední vodič a vnější vodič tvoří zpětnou cestu i stínění (nemusí být ochrannou zemí); u mikropásku je zpětnou cestou zemní plocha pod páskem. Symetrické vedení (kroucená dvojlinka) má stejné impedance obou vodičů vůči referenci — přímé uzemnění jednoho vodiče symetrii poruší.

- **Primární parametry a charakteristická impedance Z_0**: Homogenní vedení modelujeme úseky dx s parametry na metr R', L', C', G'. Charakteristická impedance Z_0 = U⁺ / I⁺ = √((R' + jωL') / (G' + jωC')) pro bezeztrátové vedení (R' = 0, G' = 0) přechází na reálnou hodnotu Z_0 = √(L' / C'), která je dána geometrií a materiály a nezávisí na délce vedení.

- **Typické hodnoty Z_0 v praxi**: 50 Ω pro VF a měřicí techniku (kompromis mezi ≈ 77 Ω pro nejmenší útlum a ≈ 30 Ω pro největší výkon koaxu se vzduchovým dielektrikem), 75 Ω pro TV/video a anténní rozvody (nejmenší útlum), 100 Ω diferenciálně pro Ethernet (kroucená dvojlinka) a 90 Ω diferenciálně pro USB na DPS.

**Primární parametry přenosového vedení na jednotku délky**

| Parametr | Jednotka | Fyzikální význam |
| --- | --- | --- |
| R′ | Ω/m | Podélný odpor vodičů (ztráty; s kmitočtem roste vlivem skin efektu) |
| L′ | H/m | Podélná indukčnost (ukládání energie v magnetickém poli kolem vodičů) |
| C′ | F/m | Příčná kapacita (ukládání energie v elektrickém poli mezi vodiči) |
| G′ | S/m | Svodová vodivost a ztráty v dielektriku (ztráty) |

### 1.6 Odrazy na vedení, koeficient odrazu Γ, útlum odrazu RL a PSV

- **Přizpůsobené vedení bez odrazu**: Pokud je vedení zakončeno Z_in = Z_0 (např. vysílač–vedení–anténa 50 Ω), nevzniká odražená vlna (Γ = 0, PSV = 1), amplituda podél ideálního vedení je konstantní a vstupní impedance nezávisí na jeho délce.

- **Koeficient odrazu Γ a velikost ρ**: Γ = (Z_L − Z_0) / (Z_L + Z_0) je obecně komplexní číslo; velikost ρ = |Γ| ∈ ⟨0, 1⟩ vyjadřuje poměr amplitud odražené a dopadající vlny U_r / U_i. Podíl odraženého výkonu je ρ² = |Γ|² = P_odraž / P_dopad (např. při ρ = 0,2 se odráží 4 %, při ρ = 0,6 je to 36 % a při ρ = 1 nastává úplný odraz a stojatá vlna bez přenosu činného výkonu).

- **Útlum odrazu RL (Return Loss)**: RL_dB = −20·log₁₀(ρ) = −10·log₁₀(|Γ|²). Větší RL znamená menší odraz: RL > 20 dB značí odraz méně než 1 % výkonu, RL > 10 dB méně než 10 % výkonu; bez odrazu RL → ∞.

- **Poměr stojatých vln PSV (SWR)**: Sčítání dopadající a odražené vlny vytváří podél vedení prostorová maxima a minima amplitudy napětí. PSV = U_AMP,max / U_AMP,min = (U_i + U_r) / (U_i − U_r) = (1 + ρ) / (1 − ρ), inverzně ρ = (PSV − 1) / (PSV + 1). PSV popisuje nepřizpůsobení, nikoli účinnost vysílače nebo antény.

- **Důsledky nepřizpůsobení**: Zvýšené napěťové a proudové namáhání součástek (zejména koncového stupně vysílače), přeladění obvodu reaktivní složkou zátěže, zkreslení signálu (překmity a zvonění digitálních hran, „duchové“ v analogovém TV obraze), vznik rezonancí vedení a závislost vstupní impedance na délce kabelu.

**Vztah mezi PSV, velikostí odrazu |Γ|, útlumem odrazu RL a podílem výkonu**

| PSV | |Γ| (ρ) | RL [dB] | Odražený výkon [%] | Výkon přijatý zátěží [%] |
| --- | --- | --- | --- | --- |
| 1,2 | 0,09 | 20,8 | 0,8 | 99,2 |
| 1,5 | 0,20 | 14,0 | 4,0 | 96,0 |
| 2,0 | 0,33 | 9,5 | 11,1 | 88,9 |
| 3,0 | 0,50 | 6,0 | 25,0 | 75,0 |
| 5,0 | 0,67 | 3,5 | 44,4 | 55,6 |
| 10 | 0,82 | 1,7 | 66,9 | 33,1 |
| 20 | 0,90 | 0,9 | 81,9 | 18,1 |

> [!IMPORTANT] **Typický výpočet pro Z_0 = 50 Ω a Z_L = 100 Ω**
> Γ = (100 − 50) / (100 + 50) = 1/3 ≈ 0,33; PSV = (1 + 1/3) / (1 − 1/3) = 2; podíl odraženého výkonu ρ² = (1/3)² = 1/9 ≈ 11,1 %; útlum odrazu RL = −20·log₁₀(1/3) ≈ 9,5 dB.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Efektivní hodnota sinusového napětí U_ef = U_AMP / √2 porovnává tepelný účinek se stejnosměrným napětím (230 V ef. → špička ≈ 325 V).
- Výkonové přizpůsobení (R_L = R_i) dává maximum výkonu P_max = U²/(4R_i), ale s účinností pouze η = 50 %.
- Napěťové přizpůsobení (R_L ≫ R_i) minimalizuje chybu zatížením: pro chybu pod 1 % musí platit R_L ≥ 100·R_i (−0,99 %).
- U střídavých obvodů platí maximální přenos činného výkonu při komplexně sdruženém přizpůsobení Z_L(f₀) = Z_i*(f₀), tedy R_L = R_i a X_L = −X_i.
- Kabel se chová jako přenosové vedení při délce > λ/8 (u polyetylenového koaxu v ≈ 0,66·c, zpoždění ≈ 5 ns/m, λ ≈ 200 / f_MHz [m]).
- Charakteristická impedance Z_0 = √(L'/C') (bezeztrátově) závisí na geometrii a materiálech, nikdy na délce vedení (50 Ω VF, 75 Ω TV, 100 Ω Ethernet, 90 Ω USB).
- Ideální vlnové přizpůsobení (Z_L = Z_0): Γ = 0, PSV = 1, RL → ∞, nulový odraz; odražený podíl výkonu je ρ² = |Γ|².

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Špička sítě 230 V | **≈ 325 V** | U_AMP = 230 · √2; perioda při 50 Hz je 20 ms |
| Účinnost při R_L = R_i | **50 %** | Maximální výkon P_max = U²/(4·R_i), polovina výkonu se ztrácí na R_i |
| Napěťová chyba < 1 % | **R_L ≥ 100 · R_i** | Přesná relativní chyba při 100 : 1 je −0,99 % |
| Rychlost v PE koaxiálu | **≈ 0,66 c (5 ns/m)** | Pro polyetylen ε_r ≈ 2,3; kabel 10 m zpozdí signál o ~50 ns |
| Hranice vedení | **l > λ / 8 (až λ / 10)** | Pro 100 MHz v PE koaxu je λ ≈ 1,98 m a λ/8 ≈ 24,7 cm |
| Z_0 pro VF a měření | **50 Ω** | Kompromis mezi 77 Ω (min. útlum) a 30 Ω (max. výkon) |
| Z_0 pro TV / video / USB / Eth | **75 / 90 / 100 Ω** | 75 Ω koax (min. útlum), 90 Ω USB dif., 100 Ω Ethernet |
| RL > 20 dB vs. > 10 dB | **< 1 % vs. < 10 %** | Podíl odraženého výkonu ρ² = |Γ|² |

### Důležité vzorce

- **Efektivní hodnota sinusového napětí**: `U_ef = U_AMP / √2` *(jednotky: V)* — Pro síť 230 V / 50 Hz vychází amplituda ≈ 325 V.
  - *Symboly:* `U_ef` = efektivní hodnota napětí (V); `U_AMP` = amplituda (špičková hodnota) napětí (V)
- **Maximální přenos výkonu a účinnost (DC)**: `P_max = U² / (4 · R_i)   při R_L = R_i,   η = R_L / (R_L + R_i) = 0,5` *(jednotky: W, –)* — Platí pro zdroj se stálým napětím U a vnitřním odporem R_i.
  - *Symboly:* `P_max` = maximální výkon dodaný do zátěže (W); `U` = napětí zdroje naprázdno (V); `R_i` = vnitřní odpor zdroje (Ω); `R_L` = odpor zátěže (Ω); `η` = účinnost přenosu výkonu (– (nebo %))
- **Komplexně sdružené přizpůsobení (AC)**: `Z_L(f₀) = Z_i*(f₀)   ⇒   R_L = R_i  a  X_L = −X_i` *(jednotky: Ω)* — Reaktance zdroje a zátěže se při f₀ navzájem vyruší.
  - *Symboly:* `Z_L` = komplexní impedance zátěže (Ω); `Z_i*` = komplexně sdružená vnitřní impedance zdroje (Ω); `R_L, R_i` = reálné složky (rezistance) (Ω); `X_L, X_i` = imaginární složky (reaktance) (Ω)
- **Rychlost šíření a vlnová délka ve vedení**: `v = c / √ε_r,   λ = v / f` *(jednotky: m/s, m)* — Ve vzduchu λ = 300/f_MHz [m], v PE koaxiálu λ ≈ 200/f_MHz [m].
  - *Symboly:* `v` = rychlost šíření vlny ve vedení (m/s); `c` = rychlost světla ve vakuu (≈ 3·10⁸ m/s) (m/s); `ε_r` = relativní permitivita dielektrika (–); `λ` = vlnová délka (m); `f` = kmitočet signálu (Hz)
- **Charakteristická impedance vedení**: `Z_0 = √((R′ + jωL′) / (G′ + jωC′)),   bezeztrátově: Z_0 = √(L′ / C′)` *(jednotky: Ω)* — Poměr napětí a proudu jedné postupné vlny U⁺ / I⁺; nezávisí na délce.
  - *Symboly:* `Z_0` = charakteristická impedance vedení (Ω); `R′` = měrný podélný odpor (Ω/m); `L′` = měrná podélná indukčnost (H/m); `C′` = měrná příčná kapacita (F/m); `G′` = měrná svodová vodivost (S/m)
- **Koeficient odrazu a útlum odrazu (Return Loss)**: `Γ = (Z_L − Z_0) / (Z_L + Z_0),   ρ = |Γ|,   RL_dB = −20·log₁₀(ρ)` *(jednotky: –, dB)* — Podíl odraženého výkonu je ρ² = |Γ|² = P_odraž / P_dopad.
  - *Symboly:* `Γ` = komplexní koeficient odrazu (–); `ρ` = velikost odrazu (|Γ| ∈ ⟨0, 1⟩) (–); `RL_dB` = útlum odrazu (Return Loss) (dB); `Z_L` = impedance zátěže v rovině zakončení (Ω); `Z_0` = charakteristická impedance vedení (Ω)
- **Poměr stojatých vln (PSV / SWR)**: `PSV = U_AMP,max / U_AMP,min = (1 + ρ) / (1 − ρ),   ρ = (PSV − 1) / (PSV + 1)` *(jednotky: –)* — Pro ideální přizpůsobení platí ρ = 0 a PSV = 1; při úplném odrazu ρ = 1 a PSV → ∞.
  - *Symboly:* `PSV` = poměr stojatých vln (SWR) (–); `U_AMP,max` = maximální amplituda napětí podél vedení (V); `U_AMP,min` = minimální amplituda napětí podél vedení (V); `ρ` = velikost koeficientu odrazu |Γ| (–)

### Mnemotechnické pomůcky

- Převod z algebraického tvaru a sčítání: Sčítání a odčítání chce Složky (algebraicky), Součin a podíl chce Velikost a úhel (exponenciálně).
- „Sto ku jedné pro procento“: Pro chybu napěťového přenosu pod 1 % musí být R_L alespoň 100× větší než R_i (přesně −0,99 %).
- Cívka a kondenzátor při DC (ω = 0): Cívka je jen drát (X_L = 0, zkrat), Kondenzátor má mezeru mezi deskami (X_C = ∞, rozpojeno).
- Útlum odrazu 10 a 20 dB: RL > 10 dB propustí zpět pod 10 % výkonu, RL > 20 dB pod 1 % výkonu (každých +10 dB sníží odražený výkon 10×).

### Rychlé srovnání

**Rychlé srovnání čtyř typů přizpůsobení**

| Typ | Podmínka | Co maximalizuje / udržuje | Účinnost η |
| --- | --- | --- | --- |
| Výkonové | R_L = R_i (Z_L = Z_i*) | Maximální činný výkon v zátěži | 50 % |
| Napěťové | R_L ≫ R_i (min. 100×) | Neporušené napětí zdroje (nízká chyba) | blíží se 100 % |
| Proudové | R_L ≪ R_i | Konstantní proud nezávislý na zátěži | nízká (většina ztrát v R_i) |
| Vlnové | Z_L = Z_0 | Přenos po vedení bez odrazů (Γ = 0, PSV = 1) | bez ztrát odrazem |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 3)*

**Vysvětlete fyzikální význam efektivní hodnoty střídavého napětí a odvoďte vztah mezi efektivní a špičkovou hodnotou pro síťové napětí 230 V / 50 Hz.**

<details><summary>Nápověda</summary>

Porovnejte tepelný účinek na stejném rezistoru a uveďte poměr √2.

</details>

<details><summary>Vzorová odpověď</summary>

Efektivní hodnota střídavého napětí je rovna takovému stejnosměrnému napětí, které má na stejném rezistoru stejný průměrný tepelný účinek (230 V AC hřeje stejně jako 230 V DC). Pro sinusový průběh platí U_ef = U_AMP / √2, tedy špičková hodnota (amplituda) je U_AMP = √2 · U_ef. Pro síťové napětí 230 V / 50 Hz vychází amplituda přibližně 325 V a perioda T = 1 / 50 Hz = 20 ms.

**Klíčové pojmy:** `efektivní hodnota`, `tepelný účinek`, `amplituda`, `sinusový průběh`

</details>

### Otázka 2 `[Základ]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 9)*

**Jak jsou definovány impedance ideálního rezistoru, cívky a kondenzátoru a jak se chovají cívka a kondenzátor v mezních případech ω = 0 Hz a ω → ∞?**

<details><summary>Nápověda</summary>

Napište vzorce pro Z_R, Z_L, Z_C a vyhodnoťte reaktance X_L = ωL a X_C = 1/(ωC).

</details>

<details><summary>Vzorová odpověď</summary>

Impedance Z = R + j·X je komplexní veličina rozšiřující odpor pro střídavé obvody. Ideální rezistor má Z_R = R, cívka Z_L = j·ωL (X_L = ωL) a kondenzátor Z_C = −j/(ωC) = 1/(jωC) (X_C = 1/(ωC)). Pro stejnosměrný proud (ω = 0 Hz) má cívka X_L = 0 (maximální proud, zkrat) a kondenzátor X_C = ∞ (nulový proud, rozpojení). Při ω → ∞ se cívka chová jako rozpojená (X_L = ∞, I = 0) a kondenzátor má nulovou reaktanci (X_C = 0, I = max).

**Klíčové pojmy:** `impedance`, `reaktance`, `rezistance`, `mezní frekvence`

</details>

### Otázka 3 `[Chyták]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 10)*

**V laboratorní úloze s křemenným krystalem se na grafu objevuje ostrý vrchol a následný ostrý propad. Jaký je jejich fyzikální význam pro impedanci krystalu a proč nelze graf číst přímo jako průběh |Z|?**

<details><summary>Nápověda</summary>

Zkontrolujte, co se v obvodu skutečně měří (U_r = I·R na sériovém rezistoru).

</details>

<details><summary>Vzorová odpověď</summary>

Graf v laboratorní úloze nezobrazuje přímo modul impedance |Z|, ale napětí U_r = I·R na sériovém měřicím rezistoru, které je úměrné proudu procházejícímu krystalem. Proto vrchol křivky znamená maximum proudu, tedy minimum impedance krystalu — nastává sériová rezonance (sériová větev R_s, L_s, C_s). Naopak propad znamená minimum proudu, tedy maximum impedance — nastává paralelní rezonance za účasti paralelní kapacity C_p.

**Klíčové pojmy:** `křemenný krystal`, `sériová rezonance`, `paralelní rezonance`, `měřicí rezistor`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 11)*

**Odvoďte nebo uveďte podmínku maximálního přenosu výkonu ze stejnosměrného zdroje (U, R_i) do odporové zátěže R_L a vysvětlete, jaká je přitom účinnost přenosu. Ověřte na příkladu U = 20 V, R_i = 50 Ω.**

<details><summary>Nápověda</summary>

Výkon P = R_L·(U / (R_i + R_L))² má maximum při dP/dR_L = 0.

</details>

<details><summary>Vzorová odpověď</summary>

Výkon na zátěži P = U²·R_L·(R_i + R_L)⁻² dosahuje maxima při splnění podmínky dP/dR_L = 0, což vede k R_L = R_i. Účinnost přenosu je η = P_out / P_in = R_L / (R_L + R_i) = R_L / (2·R_L) = 0,5 (50 %), protože polovina výkonu se ztrácí uvnitř zdroje. Pro U = 20 V a R_i = R_L = 50 Ω teče proud I_L = 20 / 100 = 0,2 A, napětí na zátěži je U_L = 10 V a maximální výkon činí P_max = 50 · 0,2² = 2 W.

**Klíčové pojmy:** `výkonové přizpůsobení`, `vnitřní odpor`, `účinnost 50 %`, `maximální výkon`

</details>

### Otázka 5 `[Základ]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 14)*

**Porovnejte výkonové, napěťové a proudové přizpůsobení z hlediska poměru R_L a R_i, účinnosti a uveďte příklady jejich praktického využití.**

<details><summary>Nápověda</summary>

Vzpomeňte si na pravidlo 100 : 1 u napěťového přizpůsobení a na proudovou smyčku 4–20 mA.

</details>

<details><summary>Vzorová odpověď</summary>

Výkonové přizpůsobení (R_L = R_i) maximalizuje výkon v zátěži při účinnosti 50 % a používá se u slabých signálů ve VF technice, přijímačích či energy harvestingu. Napěťové přizpůsobení (R_L ≫ R_i) dosahuje účinnosti blížící se 100 % a minimálního poklesu napětí (pro chybu < 1 % musí být R_L ≥ 100·R_i); využívá se v audiu a na vstupech osciloskopů či voltmetrů. Proudové přizpůsobení (R_L ≪ R_i) udržuje téměř konstantní proud nezávislý na zátěži a uplatňuje se u LED driverů nebo v proudové smyčce 4–20 mA.

**Klíčové pojmy:** `napěťové přizpůsobení`, `proudové přizpůsobení`, `chyba zatížením`, `vstupní odpor`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 16)*

**Jak zní podmínka maximálního přenosu činného výkonu ve střídavých obvodech a proč závisí na frekvenci? Jaké obvody se k realizaci tohoto přizpůsobení používají?**

<details><summary>Nápověda</summary>

Uveďte komplexně sdružené přizpůsobení Z_L(f₀) = Z_i*(f₀) a sítě L, π, T.

</details>

<details><summary>Vzorová odpověď</summary>

Ve střídavých obvodech nastává maximum činného výkonu při zvolené frekvenci f₀ při tzv. komplexně sdruženém přizpůsobení: Z_L(f₀) = Z_i*(f₀), což znamená rovnost rezistancí R_L = R_i a opačné reaktance X_L = −X_i (reaktance zdroje a zátěže se navzájem vyruší). Protože reaktance cívek a kondenzátorů se s frekvencí mění, přizpůsobení platí jen pro určitou frekvenci či úzké pásmo. K transformaci impedance zátěže se mezi zdroj a zátěž vkládají transformátory nebo přizpůsobovací sítě L, π a T z cívek a kondenzátorů (reálné obvody mají vlastní ztráty).

**Klíčové pojmy:** `komplexně sdružené přizpůsobení`, `reaktance`, `L/π/T-článek`, `transformátor`

</details>

### Otázka 7 `[Chyták]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 22)*

**Podle jakého kritéria poznáme, že propojovací kabel již nemůžeme považovat za obyčejný spojovací drát, ale za přenosové vedení? Co rozhoduje u rychlých digitálních impulsů?**

<details><summary>Nápověda</summary>

Kritická délka je λ/8 (až λ/10); u impulsů nejde jen o opakovací kmitočet.

</details>

<details><summary>Vzorová odpověď</summary>

Kabel se začíná chovat jako přenosové vedení, jakmile je jeho délka větší než přibližně λ/8 (až λ/10), kde λ = v / f. Například pro 100 MHz v polyetylenovém koaxiálním kabelu (v ≈ 0,66·c) je λ ≈ 1,98 m, takže hranice λ/8 činí jen asi 24,7 cm a metrový kabel už je jasným vedením. Chytákem u rychlých digitálních impulsů je, že o potřebě uvažovat vedení nerozhoduje nízký opakovací kmitočet impulsů, ale šířka spektra strmé náběžné/sestupné hrany.

**Klíčové pojmy:** `λ/8`, `vlnová délka`, `šířka spektra hrany`, `zpoždění signálu`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 24)*

**Vyjmenujte čtyři primární parametry homogenního přenosového vedení, uveďte jejich jednotky a fyzikální význam a napište vzorec pro charakteristickou impedanci Z_0.**

<details><summary>Nápověda</summary>

Dva parametry popisují ztráty (R′, G′) a dva ukládání energie (L′, C′).

</details>

<details><summary>Vzorová odpověď</summary>

Primární parametry na jednotku délky jsou: podélný odpor vodičů R′ [Ω/m] (ztráty, s frekvencí roste vlivem skin efektu), podélná indukčnost L′ [H/m] (energie v magnetickém poli), příčná kapacita C′ [F/m] (energie v elektrickém poli) a příčná svodová vodivost G′ [S/m] (ztráty v dielektriku). Z nich se odvodí charakteristická impedance Z_0 = U⁺/I⁺ = √((R′ + jωL′)/(G′ + jωC′)), která se u bezeztrátového vedení (R′ = 0, G′ = 0) zjednoduší na reálnou hodnotu Z_0 = √(L′/C′), danou geometrií a materiály a nezávislou na délce vedení.

**Klíčové pojmy:** `primární parametry`, `skin efekt`, `charakteristická impedance`, `bezeztrátové vedení`

</details>

### Otázka 9 `[Zkouška]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 33)*

**Vypočítejte koeficient odrazu Γ, poměr stojatých vln PSV, útlum odrazu RL [dB] a procento odraženého výkonu pro vedení o Z_0 = 50 Ω zakončené zátěží Z_L = 100 Ω.**

<details><summary>Nápověda</summary>

Použijte Γ = (Z_L − Z_0)/(Z_L + Z_0), PSV = (1 + ρ)/(1 − ρ) a ρ² pro odražený výkon.

</details>

<details><summary>Vzorová odpověď</summary>

Koeficient odrazu je Γ = (100 − 50) / (100 + 50) = 50 / 150 = 1/3 (ρ = |Γ| ≈ 0,33). Poměr stojatých vln vychází PSV = (1 + 1/3) / (1 − 1/3) = (4/3) / (2/3) = 2. Podíl odraženého výkonu je ρ² = (1/3)² = 1/9 ≈ 11,1 % (zátěž přijme 88,9 % výkonu) a útlum odrazu je RL = −20·log₁₀(1/3) ≈ 9,5 dB.

**Klíčové pojmy:** `koeficient odrazu`, `PSV`, `útlum odrazu`, `odražený výkon`

</details>

### Otázka 10 `[Chyták]` *(zdroj: 05__Impedanční_přizpůsobení.pdf, s. 35)*

**Jaké praktické důsledky má impedanční nepřizpůsobení vedení a proč může pouhá změna délky kabelu ovlivnit funkci obvodu?**

<details><summary>Nápověda</summary>

Rozlišujte mezi přizpůsobeným zakončením Z_in = Z_0 a nepřizpůsobeným vedením.

</details>

<details><summary>Vzorová odpověď</summary>

Nepřizpůsobení způsobuje napěťové a proudové namáhání součástek (zejména koncového stupně vysílače v maximech stojaté vlny), přeladění laděných obvodů reaktivní složkou zátěže, zkreslení signálu odrazy (překmity a zvonění digitálních hran, „duchy“ v analogové TV), vznik frekvenčně selektivních rezonancí vedení a ztrátu přenášeného výkonu vícenásobnými odrazy. Navíc při nepřizpůsobení závisí vstupní impedance vedení na jeho délce, takže zkrácení či prodloužení kabelu mění impedanci, kterou vidí zdroj (na rozdíl od ideálně zakončeného vedení Z_in = Z_0, kde Z_in na délce nezávisí).

**Klíčové pojmy:** `namáhání součástek`, `zvonění hran`, `rezonance vedení`, `vliv délky kabelu`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jaká je přibližná špičková hodnota (amplituda) sinusového síťového napětí s efektivní hodnotou 230 V? *(s. 3)*

- A) 325 V
- B) 230 V
- C) 163 V
- D) 460 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 325 V  
Pro sinusový průběh platí U_AMP = √2 · U_ef ≈ 1,414 · 230 V ≈ 325 V.

</details>

**2. [Základ]** Proč se v elektrotechnice místo i používá pro imaginární jednotku písmeno j? *(s. 4)*

- A) Protože písmeno i je obsazeno pro Eulerovo číslo
- B) Protože písmeno i v elektrotechnice často označuje elektrický proud
- C) Protože j znamená jmenovitou impedanci
- D) Protože i platí pouze pro stejnosměrné obvody

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Protože písmeno i v elektrotechnice často označuje elektrický proud  
V elektrotechnice se používá j (j² = −1), aby nedocházelo k záměně s označením proudu i.

</details>

**3. [Základ]** Který tvar zápisu komplexního čísla je nejvhodnější pro jeho sčítání a odčítání? *(s. 6)*

- A) Exponenciální tvar
- B) Goniometrický tvar
- C) Algebraický tvar
- D) Logaritmický tvar

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Algebraický tvar  
Při sčítání a odčítání sčítáme či odčítáme reálné a imaginární složky zvlášť, což vyžaduje algebraický tvar Z = a + j·b.

</details>

**4. [Zkouška]** Jaký je správný vztah pro impedanci ideálního kondenzátoru Z_C? *(s. 9)*

- A) Z_C = j·ωC
- B) Z_C = −j·ωC
- C) Z_C = j / (ωC)
- D) Z_C = −j / (ωC) = 1 / (jωC)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Z_C = −j / (ωC) = 1 / (jωC)  
Reaktance kondenzátoru je X_C = 1/(ωC) a jeho impedance je Z_C = −j·X_C = −j/(ωC) = 1/(jωC).

</details>

**5. [Chyták]** V laboratorní úloze s křemenným krystalem měříme napětí U_r = I·R na sériovém měřicím rezistoru. Čemu odpovídá ostrý vrchol na tomto grafu? *(s. 10)*

- A) Sériové rezonanci, kdy má impedance krystalu minimum
- B) Sériové rezonanci, kdy má impedance krystalu maximum
- C) Paralelní rezonanci, kdy má impedance krystalu minimum
- D) Paralelní rezonanci, kdy je proud obvodem nulový

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Sériové rezonanci, kdy má impedance krystalu minimum  
Napětí na sériovém rezistoru je úměrné proudu (U_r = I·R). Vrchol tedy značí maximum proudu a minimum impedance krystalu, což je sériová rezonance.

</details>

**6. [Základ]** Jaká je účinnost přenosu výkonu η ze stejnosměrného zdroje (U, R_i) do odporové zátěže při dosažení maximálního výkonu (R_L = R_i)? *(s. 11)*

- A) 100 %
- B) 50 %
- C) 75 %
- D) 25 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 50 %  
Účinnost je η = R_L / (R_L + R_i); pro R_L = R_i je η = R_L / (2·R_L) = 0,5 = 50 %.

</details>

**7. [Zkouška]** Zdroj má napětí naprázdno U = 20 V a vnitřní odpor R_i = 50 Ω. Jaký maximální výkon může dodat do odporové zátěže R_L? *(s. 12)*

- A) 8 W
- B) 4 W
- C) 2 W
- D) 1 W

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 2 W  
Při R_L = R_i = 50 Ω teče proud I_L = 20 / (50 + 50) = 0,2 A a výkon na zátěži je P_max = R_L·I_L² = 50 · 0,04 = 2 W (nebo U²/(4·R_i) = 400/200 = 2 W).

</details>

**8. [Zkouška]** Která aplikace je typickým příkladem proudového přizpůsobení (R_L ≪ R_i)? *(s. 14)*

- A) Vstup digitálního osciloskopu
- B) Připojení mikrofonu k audio předzesilovači
- C) Připojení antény k VF vysílači
- D) Proudová smyčka 4–20 mA a LED driver

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Proudová smyčka 4–20 mA a LED driver  
Proudové přizpůsobení (R_L ≪ R_i) udržuje téměř konstantní proud nezávislý na zátěži; typicky jde o LED drivery a průmyslovou proudovou smyčku 4–20 mA.

</details>

**9. [Zkouška]** Jaká musí být podle praktického pravidla pro napěťové přizpůsobení velikost R_L vůči R_i, aby chyba zatížením (pokles napětí) byla menší než 1 %? *(s. 15)*

- A) R_L musí být alespoň 100× větší než R_i
- B) R_L musí být alespoň 10× větší než R_i
- C) R_L musí být rovno R_i
- D) R_L musí být alespoň 1000× menší než R_i

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) R_L musí být alespoň 100× větší než R_i  
Při poměru R_L / R_i = 100 : 1 je relativní chyba zatížením −0,99 %, což je hranice použitelnosti pro chybu pod 1 %.

</details>

**10. [Zkouška]** Zdroj střídavého signálu má při frekvenci f₀ vnitřní impedanci Z_i = 50 + j20 Ω. Jaká musí být impedance zátěže Z_L pro maximální přenos činného výkonu? *(s. 16)*

- A) Z_L = 50 + j20 Ω
- B) Z_L = 50 − j20 Ω
- C) Z_L = −50 + j20 Ω
- D) Z_L = 50 Ω

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Z_L = 50 − j20 Ω  
Komplexně sdružené přizpůsobení vyžaduje Z_L(f₀) = Z_i*(f₀), tedy stejnou rezistanci (50 Ω) a opačnou reaktanci (−j20 Ω).

</details>

**11. [Základ]** Jak se v koaxiálním kabelu s polyetylenem (ε_r ≈ 2,3) pohybuje elektromagnetická vlna a jaké je orientační zpoždění na metr délky? *(s. 21)*

- A) Přibližně 1,0 c a zpoždění 3,3 ns/m
- B) Přibližně 0,33 c a zpoždění 10 ns/m
- C) Přibližně 0,66 c a zpoždění 5 ns/m
- D) Přibližně 0,50 c a zpoždění 1 ns/m

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Přibližně 0,66 c a zpoždění 5 ns/m  
Rychlost šíření je v = c / √ε_r ≈ 0,66·c, čemuž odpovídá zpoždění signálu zhruba 5 ns/m (10 m kabel zpozdí signál asi o 50 ns).

</details>

**12. [Zkouška]** Jaká je přibližná vlnová délka λ a hranice λ/8 pro signál o frekvenci 100 MHz v polyetylenovém koaxiálním kabelu (v ≈ 0,66·c)? *(s. 22)*

- A) λ ≈ 3 m, λ/8 ≈ 37,5 cm
- B) λ ≈ 19,8 cm, λ/8 ≈ 2,5 cm
- C) λ ≈ 198 m, λ/8 ≈ 24,7 m
- D) λ ≈ 1,98 m, λ/8 ≈ 24,7 cm

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) λ ≈ 1,98 m, λ/8 ≈ 24,7 cm  
Pro koaxiální kabel platí λ ≈ 200 / f_MHz [m], přesněji pro 0,66·c vychází při 100 MHz vlnová délka 1,98 m a hranice λ/8 ≈ 24,7 cm.

</details>

**13. [Zkouška]** Které dva primární parametry přenosového vedení popisují ztráty energie? *(s. 24)*

- A) R′ [Ω/m] a G′ [S/m]
- B) L′ [H/m] a C′ [F/m]
- C) R′ [Ω/m] a L′ [H/m]
- D) C′ [F/m] a G′ [S/m]

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) R′ [Ω/m] a G′ [S/m]  
Podélný odpor vodičů R′ a příčná svodová vodivost dielektrika G′ popisují ztráty, zatímco L′ a C′ popisují ukládání energie v polích.

</details>

**14. [Zkouška]** Proč se ve VF a měřicí technice standardně používá charakteristická impedance 50 Ω? *(s. 26)*

- A) Je to hodnota s absolutně nejmenším možným útlumem kabelu
- B) Je to kompromis mezi nejmenším útlumem (≈ 77 Ω) a největším přenositelným výkonem (≈ 30 Ω)
- C) Odpovídá to impedanci kroucené dvojlinky Ethernetu
- D) Je to maximální impedance, kterou lze vyrobit s polyetylenem

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Je to kompromis mezi nejmenším útlumem (≈ 77 Ω) a největším přenositelným výkonem (≈ 30 Ω)  
Hodnota 50 Ω u koaxiálního kabelu se vzduchovým dielektrikem představuje technický kompromis mezi minimálním útlumem (≈ 77 Ω) a maximálním přenositelným výkonem (≈ 30 Ω).

</details>

**15. [Zkouška]** Vedení o Z_0 = 50 Ω má na konci odraženou vlnu o velikosti ρ = 0,60. Kolik procent dopadajícího výkonu se odráží zpět? *(s. 30)*

- A) 60 %
- B) 6 %
- C) 36 %
- D) 64 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 36 %  
Podíl odraženého výkonu je ρ² = |Γ|² = 0,60² = 0,36, tedy 36 %.

</details>

**16. [Zkouška]** Co znamená, když je útlum odrazu (Return Loss) větší než 20 dB? *(s. 28)*

- A) Odráží se více než 20 % výkonu
- B) Odráží se přibližně 10 % výkonu
- C) Vedení je v úplném zkratu a PSV → ∞
- D) Odráží se méně než 1 % dopadajícího výkonu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Odráží se méně než 1 % dopadajícího výkonu  
Ze vztahu RL_dB = −10·log₁₀(|Γ|²) vyplývá, že při RL > 20 dB je podíl odraženého výkonu |Γ|² < 10⁻² = 1 %.

</details>

**17. [Zkouška]** Podél vedení naměříme dopadající amplitudu U_i = 2 V a odraženou amplitudu U_r = 1 V (tedy U_AMP,max = 3 V a U_AMP,min = 1 V). Jaký je poměr stojatých vln PSV? *(s. 32)*

- A) PSV = 3
- B) PSV = 2
- C) PSV = 1,5
- D) PSV = 0,5

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) PSV = 3  
PSV = U_AMP,max / U_AMP,min = (U_i + U_r) / (U_i − U_r) = (2 + 1) / (2 − 1) = 3 / 1 = 3 (přitom ρ = U_r / U_i = 0,5).

</details>

**18. [Chyták]** Jak se změní vstupní impedance Z_in ideálního bezeztrátového vedení, když jej na konci přizpůsobíme (Z_L = Z_0) a zdvojnásobíme jeho délku? *(s. 34)*

- A) Zdvojnásobí se
- B) Zůstane rovna Z_0 a nezávisí na délce vedení
- C) Klesne na polovinu
- D) Periodicky se mění mezi maximem a minimem s periodou λ/2

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Zůstane rovna Z_0 a nezávisí na délce vedení  
Při zakončení Z_L = Z_0 nevzniká odražená vlna (Γ = 0, PSV = 1) a vstupní impedance je rovna Z_in = Z_0 nezávisle na délce vedení. Na délce závisí až při nepřizpůsobení.

</details>

**19. [Základ]** Komplexně sdružené číslo Z* vznikne v komplexní rovině zrcadlením čísla Z podle imaginární osy. *(s. 5)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Komplexně sdružené číslo Z* = a − j·b vznikne zrcadlením podle reálné osy (mění se znaménko imaginární části).

</details>

**20. [Chyták]** Přímé uzemnění jednoho ze dvou vodičů symetrického vedení (např. kroucené dvojlinky) poruší jeho symetrii. *(s. 20)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Symetrické vedení vyžaduje stejné impedance obou vodičů vůči referenčnímu potenciálu; přímé uzemnění pouze jednoho vodiče tuto symetrii poruší.

</details>

**21. [Chyták]** Charakteristická impedance Z_0 dlouhého koaxiálního kabelu roste přímo úměrně s jeho délkou. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Charakteristická impedance Z_0 je dána geometrií a materiály vedení (Z_0 = √(L′/C′) u bezeztrátového vedení) a nezávisí na délce vedení.

</details>

**22. [Zkouška]** Při úplném odrazu na konci bezeztrátového vedení (ρ = 1) vzniká stojatá vlna s pevnými uzly a zátěž nepřijímá žádný střední činný výkon. *(s. 31)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Při ρ = 1 mají dopadající a odražená vlna stejné amplitudy, tvoří stojatou vlnu, PSV → ∞ a zátěž nepřijímá střední činný výkon.

</details>

**23. [Chyták]** Hodnota PSV přímo vyjadřuje účinnost antény nebo koncového stupně vysílače. *(s. 32)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. PSV popisuje pouze míru impedančního nepřizpůsobení vedení a zátěže, nikoli samotnou účinnost vysílače nebo antény.

</details>

**24. [Základ]** U rychlých digitálních impulsů rozhoduje o tom, zda se kabel chová jako přenosové vedení, šířka spektra hrany impulsu, nikoli pouze jeho opakovací kmitočet. *(s. 22)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. I při nízkém opakovacím kmitočtu obsahují strmé hrany vysokofrekvenční složky, které vyžadují uvažovat kabel jako vedení.

</details>

**25. [Základ]** Pro bezeztrátové přenosové vedení (R′ = 0, G′ = 0) platí pro charakteristickou impedanci vztah Z_0 = √(L′ / ___). *(s. 25)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C′  
Z obecného vzorce Z_0 = √((R′ + jωL′)/(G′ + jωC′)) se při R′ = G′ = 0 vykrátí jω a zůstane reálná impedance Z_0 = √(L′/C′).

</details>

**26. [Základ]** Koaxiální kabely používané ve video, TV a anténních rozvodech pro dosažení nejmenšího útlumu mají standardní charakteristickou impedanci ___ Ω. *(s. 26)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 75  
Pro TV, video a anténní rozvody se používá charakteristická impedance 75 Ω (koaxiální kabel s nejmenším útlumem).

</details>

**27. [Základ]** Diferenciální charakteristická impedance kroucené dvojlinky v sítích Ethernet je ___ Ω (u rozhraní USB na DPS činí 90 Ω). *(s. 26)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 100  
Kroucená dvojlinka pro Ethernet má diferenciální charakteristickou impedanci 100 Ω.

</details>

**28. [Zkouška]** Při ideálním vlnovém přizpůsobení (Z_L = Z_0) je koeficient odrazu Γ = 0 a poměr stojatých vln PSV = ___. *(s. 29)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1  
Pro ρ = |Γ| = 0 vychází PSV = (1 + 0)/(1 − 0) = 1; amplituda podél ideálního vedení je konstantní.

</details>

**29. [Zkouška]** Sériový podélný odpor vodičů R′ v modelu vedení s rostoucím kmitočtem roste vlivem tzv. ___ efektu. *(s. 24)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** skin  
Vysokofrekvenční proud se vytlačuje k povrchu vodiče (skin efekt), čímž se zmenšuje účinný průřez a roste měrný odpor R′.

</details>

**30. [Zkouška]** Všeobecně používané přizpůsobovací sítě z cívek a kondenzátorů mezi zdrojem a zátěží se kromě transformátorů nazývají články typu L, ___ a T. *(s. 17)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** π  
Mezi základní pasivní přizpůsobovací obvody z cívek a kondenzátorů patří články tvaru L, π a T.

</details>
