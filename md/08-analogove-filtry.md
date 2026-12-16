# MT 8 — Analogové kmitočtové filtry

> **Zdroje:** 08. Analogové kmitočtové filtry.pdf  
> **Klíčová slova:** kmitočtové filtry, přenosová funkce, RC dolní propust, aproximace filtrů, decibely, anti-aliasing, symbolicko-komplexní metoda

Modul pokrývá základy kmitočtových filtrů v měřicím řetězci (anti-aliasingové a rekonstrukční filtry), rozdělení filtrů podle přenášeného spektra a způsobu realizace, popis pomocí komplexní přenosové funkce, decibelů a logaritmické kmitočtové osy. Dále rozebírá reálné aproximace (Butterworthova, Čebyševova, Besselova, eliptická), toleranční schémata a kompletní odvození RC dolní propusti 1. řádu symbolicko-komplexní metodou.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. Účel filtrů a jejich role v měřicím řetězci
  - 2. Rozdělení filtrů podle spektra a způsobu realizace
  - 3. Přenosová funkce, decibely a logaritmická osa
  - 4. Pásma filtru, ideální vs. reálný filtr a toleranční schéma
  - 5. Aproximace kmitočtových filtrů a řád filtru
  - 6. Symbolicko-komplexní metoda a analýza RC dolní propusti
  - 7. Strmost charakteristiky RC článku a shrnutí
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 Účel filtrů a jejich role v měřicím řetězci

- **Kmitočtový filtr**: obvod (analogový) nebo algoritmus (číslicový), který složky signálu různých kmitočtů různě zeslabí nebo zesílí s cílem propustit užitečné kmitočty a potlačit rušení či šum.

- **Lineární časově invariantní (LTI) filtr**: každé sinusové složce mění pouze amplitudu a fázi, její kmitočet však zůstává stejný.

- **Spektrum a Fourierova řada**: periodický signál lze rozložit na součet harmonických složek `u(t) = c_0/2 + Σ c_n·cos(nω_0t + φ_n)`; filtr pracuje se spektrem tak, že amplitudu každé složky násobí `A(ω)` a k fázi přičítá `φ(ω)`.

- **Anti-aliasingový filtr (před ADC)**: omezuje pásmo analogového signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.

- **Rekonstrukční filtr (za DAC)**: potlačuje spektrální složky vzniklé při D/A převodu (výstup s podržením) a vyhlazuje výsledný analogový průběh.

- **Analogový vs. číslicový filtr**: analogový zpracovává spojitý signál (napětí/proud pomocí R, C, L a OZ), číslicový pracuje s posloupností vzorků (zpoždění, váhování a součet, např. 4bodový klouzavý průměr `b_0 = b_1 = b_2 = b_3 = 1/4`).

- **Typická nasazení**: potlačení síťového rušení 50 Hz u EKG/EEG, audio výhybky a korekce, selektivní voltmetry, vyhlazení v usměrňovačích, telekomunikace i odrušovací tlumivky v silnoproudu.

> [!IMPORTANT] **Dva klíčové filtry v digitálním měřicím řetězci**
> Před A/D převodník patří vždy analogový anti-aliasingový filtr (brání přeložení vysokých kmitočtů při vzorkování), za D/A převodník naopak rekonstrukční filtr (odstraní vysokofrekvenční složky stupňovitého výstupu).

### 1.2 Rozdělení filtrů podle spektra a způsobu realizace

- **Dolní propust (DP, Low-pass)**: propouští nízké kmitočty a potlačuje vysoké kmitočty nad mezním kmitočtem.

- **Horní propust (HP, High-pass)**: potlačuje nízké kmitočty (včetně DC) a propouští vysoké kmitočty.

- **Pásmová propust (PP, Band-pass)**: propouští pouze zvolené kmitočtové pásmo mezi dvěma mezními kmitočty `ω_c1` a `ω_c2`.

- **Pásmová zádrž (PZ, Band-stop)**: potlačuje zvolené úzké nebo širší kmitočtové pásmo mezi `ω_c1` a `ω_c2` (ostatní kmitočty propouští).

- **Kmitočtový rozsah struktur**: filtry se soustředěnými parametry sahají od velmi nízkých kmitočtů po stovky MHz; filtry s rozloženými parametry (mikropásky, koaxiální vedení, dutiny) od MHz do GHz a výše, přičemž oblasti se překrývají.

**Porovnání základních způsobů realizace analogových filtrů**

| Realizace | Součástky / princip | Hlavní výhody | Omezení a rizika |
| --- | --- | --- | --- |
| Pasivní RC | Rezistory a kondenzátory | Jednoduché, levné, bez napájení | Při skládání vyšších řádů se články vzájemně zatěžují |
| Pasivní RLC | Rezonanční obvody s cívkami | Vhodné pro selektivní obvody bez napájení | Úzká pásma vyžadují nízké ztráty a stabilní součástky |
| Aktivní RC (ARC) | Rezistory, kondenzátory a OZ | Bez cívek, oddělené stupně bez vzájemného zatížení | Vyžadují napájení, horní kmitočet omezuje šířka pásma OZ |
| Spínané kapacitory (ASC / SC) | Taktované přepínání kapacitorů | Snadná integrace na čip, přeladitelnost hodinami | Riziko aliasingu a průniku hodinového signálu |
| Rozložené parametry | Mikropásky, koaxiální vedení, dutiny | Funkční v pásmu MHz až GHz+ | Rozhodují geometrické rozměry a parazitní jevy |

### 1.3 Přenosová funkce, decibely a logaritmická osa

- **Komplexní přenosová funkce**: `H(jω) = U_out(jω) / U_in(jω) = a(ω) + jb(ω) = A(ω)·e^(jφ(ω))`, tedy poměr komplexních amplitud výstupního a vstupního napětí v harmonickém ustáleném stavu.

- **Amplitudová (modulová) charakteristika**: `A(ω) = |H(jω)| = √(a² + b²)` udává poměr amplitud výstupu a vstupu (zesílení či zeslabení).

- **Fázová frekvenční charakteristika**: `φ(ω) = arg H(jω) = atan2(b, a)` udává fázový posun výstupu vůči vstupu (v radiánech nebo stupních); záporná fáze znamená zaostávání výstupní sinusovky za vstupní.

- **Logaritmická kmitočtová osa**: stejná geometrická vzdálenost odpovídá stejnému poměru kmitočtů — **dekáda** je desetinásobek (`ω_2/ω_1 = 10`), **oktáva** je dvojnásobek (`ω_2/ω_1 = 2`).

- **Číselný příklad přenosu**: pro `H(jω_0) = 0,3 − j0,4` vychází modul `A = 0,5` (`A_dB ≈ −6,02 dB`) a úhel `φ ≈ −53,1°` (`−0,927 rad`).

**Základní převodní hodnoty mezi poměrem amplitud A a decibely**

| Poměr amplitud A [−] | Hodnota v dB | Význam |
| --- | --- | --- |
| 1 | 0 dB | Beze změny amplitudy (U_out = U_in) |
| 1/√2 ≈ 0,707 | ≈ −3 dB | 70,7 % amplitudy (hranice mezního kmitočtu ω_c) |
| 0,5 | ≈ −6 dB | Polovina vstupní amplitudy |
| 0,1 | −20 dB | Desetina vstupní amplitudy |

> [!TIP] **Znaménko v decibelech**
> Vzorec `A_dB = 20·log₁₀(A)` dává pro `A = 1` nulu (`0 dB`). Záporné hodnoty v dB znamenají zeslabení signálu (`A < 1`), kladné hodnoty zesílení (`A > 1`).

### 1.4 Pásma filtru, ideální vs. reálný filtr a toleranční schéma

- **Ideální filtr**: v propustném pásmu má `|H| = 1`, v zádržném `|H| = 0` se skokem na mezním kmitočtu; takový obvod nelze fyzikálně realizovat (neexistuje nekonečně strmý přechod).

- **Reálný filtr**: má mezi pásmy plynulý přechod a v jednotlivých pásmech určitou odchylku od ideálu; např. RC dolní propust s `f_c = 1 kHz` složku `0,5 kHz` zeslabí na `0,89 V` a složku `2 kHz` zeslabí na `0,45 V`, ale neodstraní ji úplně.

- **Propustné pásmo (Pass band)**: modul přenosu se drží v dovolené toleranci (např. zvlnění/pokles do `1 dB` kolem `0 dB`).

- **Zádržné pásmo (Stop band)**: filtr splňuje požadovaný minimální útlum nežádoucích složek (např. `A_dB ≤ −20 dB` nebo `−40 dB`).

- **Přechodové pásmo (Transition band)**: leží mezi hranicemi `ω_p` a `ω_s` (u DP platí `ω_p < ω_s`, u HP platí `ω_s < ω_p`); užší přechodové pásmo znamená vyšší selektivitu.

- **Příklad filtrace složeného signálu**: Butterworthova DP 4. řádu (`f_c = 2,5 Hz`) propustí užitečný signál `1 Hz` (`10 V → ≈ 10 V`, fázový posun `−61,4°`) a rušení `10 Hz` potlačí z `2 V` na `7,8 mV` (útlum `48,2 dB`).

- **Návrhové nástroje**: nejprve se zadá toleranční schéma (`ω_p`, `ω_s`, dovolené útlumy), poté se volí realizace — pro aktivní analogové filtry např. Analog Filter Wizard, pro číslicové FIR/IIR filtry MATLAB Filter Designer (`filterDesigner`).

> [!WARNING] **Častý omyl: ω_c (−3 dB) vs. ω_p a ω_s**
> Mezní kmitočet `ω_c`, při kterém modul klesne o `3 dB`, obecně není totožný s hranicí propustného pásma `ω_p` ani s hranicí zádržného pásma `ω_s` ze zadání tolerančního schématu!

### 1.5 Aproximace kmitočtových filtrů a řád filtru

- **Aproximace**: matematický popis přenosové funkce, kterým se přibližujeme ideálnímu filtru; volí se kompromis mezi strmostí přechodu, zvlněním amplitudy a zachováním tvaru signálu (fází).

- **Přenosová funkce v s-rovině**: racionální lomená funkce `H(s) = (a_m·s^m + … + a_0) / (b_n·s^n + … + b_0)`, kde `s = σ + jω` (v ustáleném harmonickém stavu `σ = 0 → s = jω`).

- **Řád filtru n**: nejvyšší mocnina komplexního kmitočtu `s` ve jmenovateli po zkrácení přenosu; vyšší řád umožňuje strmější přechod, ale zvyšuje složitost realizace.

- **Asymptotický sklon**: při vysokých kmitočtech klesá modulová charakteristika přibližně se sklonem `−20·(n − m) dB/dekádu`.

**Srovnání hlavních aproximací analogových filtrů**

| Aproximace | Zvlnění v pásmech | Strmost přechodu | Fázové / časové vlastnosti |
| --- | --- | --- | --- |
| Butterworthova | Bez zvlnění (maximálně plochý modul) | Střední (méně strmý) | Vyvážená volba pro běžné aplikace |
| Čebyševova I. typu | Zvlnění v propustném pásmu | Strmější než Butterworthova | Horší fázová linearita než Butterworth |
| Besselova | Bez zvlnění | Pozvolný přechod | Téměř konstantní zpoždění v části pásma – šetří tvar impulzů |
| Eliptická (Cauerova) | Zvlnění v propustném i zádržném pásmu | Velmi úzký přechod při stejném řádu | Největší nelinearita fáze |

### 1.6 Symbolicko-komplexní metoda a analýza RC dolní propusti

- **Postup symbolicko-komplexní metody**: (1) harmonické veličiny zapíšeme fázory `U = U_m·e^(jφ)`, (2) součástky vyjádříme impedancemi `Z_R = R`, `Z_L = jωL`, `Z_C = 1/(jωC)` (derivaci v čase nahradí násobení `jω`), (3) použijeme Ohmův zákon `U = Z·I` a Kirchhoffovy zákony.

- **Napěťový přenos RC dolní propusti (výstup na C)**: `H(jω) = Z_C / (R + Z_C) = 1 / (1 + jωRC)`, resp. `H(s) = 1 / (1 + sRC)` (filtr 1. řádu: `a_0 = 1`, `b_0 = 1`, `b_1 = RC`).

- **Modulová charakteristika**: z `|H(jω)| = √(H · H*)` nebo po převedení na algebraický tvar `(1 − jωRC) / (1 + (ωRC)²)` získáme `A(ω) = 1 / √(1 + (ωRC)²)`. 

- **Fázová charakteristika**: `φ(ω) = arctg(Im H / Re H) = arctg(−ωRC)`.

- **Mezní úhlový kmitočet ω_c**: z podmínky `A_dB(ω_c) = −3 dB` plyne `−3 = −10·log₁₀(1 + (ω_c·RC)²)`, tedy `ω_c = √(10^0,3 − 1) / (RC) ≈ √(1,99526 − 1) / (RC) ≈ 1 / (RC)`.

- **Fáze při mezním kmitočtu**: dosazením `ω_c ≈ 1/(RC)` je `H(jω_c) = 1 / (1 + j) = 1/2 − j/2`, tedy `φ(ω_c) = arctg(−1) = −π/4 rad (−45°)`.

**Charakteristické body RC dolní propusti 1. řádu**

| Úhlový kmitočet | Modul A(ω) | Zeslabení A_dB(ω) | Fázový posun φ(ω) |
| --- | --- | --- | --- |
| ω = 0 (stejnosměrný) | 1 | 0 dB | 0° |
| ω = ω_c ≈ 1/(RC) | 1/√2 ≈ 0,707 | ≈ −3 dB | −45° (−π/4 rad) |
| ω → ∞ (vysoké kmitočty) | → 0 | klesá −20 dB/dekádu | → −90° |

### 1.7 Strmost charakteristiky RC článku a shrnutí

- **Rozdíl útlumů pro dva kmitočty**: `ΔA_dB = A_dB(ω_2) − A_dB(ω_1) = 10·log₁₀((1 + (ω_1/ω_c)²) / (1 + (ω_2/ω_c)²))`.

- **Asymptotické zjednodušení**: pro kmitočty hluboko v zádržném pásmu (`ω_1, ω_2 ≫ ω_c`) lze jedničky v čitateli i jmenovateli zanedbat a dostaneme `ΔA_dB ≈ 20·log₁₀(ω_1 / ω_2)`.

- **Strmost v dB/dekádu**: pro dekádu (`ω_2 / ω_1 = 10`, tedy `ω_1 / ω_2 = 0,1`) vyjde `ΔA_dB = 20·log₁₀(0,1) = −20 dB/dekádu`.

- **Strmost v dB/oktávu**: pro oktávu (`ω_2 / ω_1 = 2`, tedy `ω_1 / ω_2 = 0,5`) vyjde `ΔA_dB = 20·log₁₀(0,5) ≈ −6 dB/oktávu`.

- **Fyzikální interpretace RC článku**: nízké kmitočty propouští téměř beze změny amplitudy, vysoké kmitočty stále více zeslabuje, přičemž výstupní napětí vždy fázově zaostává za vstupním.

> [!IMPORTANT] **Zkouškový výpočet strmosti 1. řádu**
> Při odvození strmosti `−20 dB/dec` a `−6 dB/oct` vždy uveďte nutný předpoklad `ω_1, ω_2 ≫ ω_c`. Pro filtr obecného řádu `n` (bez nul v přenosu, tj. `m = 0`) je asymptotický sklon `−20·n dB/dekádu`, resp. `−6·n dB/oktávu`.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- LTI filtr mění amplitudu a fázi každé harmonické složky (`A(ω) = |H(jω)|`, `φ(ω) = arg H(jω)`), kmitočet složky nemění.
- Před ADC je anti-aliasingový filtr (brání přeložení spektra), za DAC rekonstrukční filtr (vyhlazuje stupňovitý signál).
- Decibely pro napětí/amplitudu: `A_dB = 20·log₁₀(A)` → `0 dB` (1×), `−3 dB` (0,707×), `−6 dB` (0,5×), `−20 dB` (0,1×).
- Dekáda = poměr kmitočtů 10×; oktáva = poměr kmitočtů 2×.
- Aproximace: Butterworth (maximálně plochý), Čebyšev I. (zvlnění v propustném pásmu, strmější), Bessel (konstantní zpoždění), Eliptická (nejstrmější, zvlnění v obou pásmech).
- RC dolní propust 1. řádu: `H(jω) = 1/(1 + jωRC)`, `ω_c ≈ 1/(RC)`, při `ω_c` je `A ≈ 0,707 (−3 dB)` a `φ = −45°`.
- Asymptotická strmost RC dolní propusti pro `ω ≫ ω_c` je `−20 dB/dekádu` (resp. `−6 dB/oktávu`).

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| 0 dB | **A = 1** | Výstupní amplituda je rovna vstupní (beze změny) |
| −3 dB | **A = 1/√2 ≈ 0,707** | 70,7 % amplitudy — standardní definice mezního kmitočtu ω_c |
| ≈ −6 dB | **A = 0,5** | Polovina amplitudy; také přibližná strmost 1. řádu za oktávu |
| −20 dB | **A = 0,1** | Desetina amplitudy; také strmost 1. řádu za dekádu |
| Dekáda | **ω_2 / ω_1 = 10** | Desetinásobný nárůst kmitočtu na logaritmické ose |
| Oktáva | **ω_2 / ω_1 = 2** | Dvojnásobný nárůst kmitočtu na logaritmické ose |
| Fáze RC DP při ω_c | **−45° (−π/4 rad)** | Výstup zaostává za vstupem o osminu periody |
| Limitní fáze RC DP | **−90° (pro ω → ∞)** | Maximální fázové zpoždění článku 1. řádu |

### Důležité vzorce

- **Přenosová funkce LTI filtru**: `H(jω) = U_out(jω) / U_in(jω) = a(ω) + jb(ω) = A(ω)·e^(jφ(ω))` *(jednotky: bezrozměrné [−])* — Poměr fázorů výstupního a vstupního napětí v harmonickém ustáleném stavu
  - *Symboly:* `H(jω)` = komplexní přenosová funkce (−); `A(ω)` = modulová charakteristika |H(jω)| (−); `φ(ω)` = fázová charakteristika arg H(jω) (rad, °); `ω` = úhlový kmitočet (2πf) (rad/s)
- **Převod modulu přenosu na decibely**: `A_dB(ω) = 20 · log₁₀(A(ω))` *(jednotky: dB)* — Záporná hodnota znamená zeslabení signálu
  - *Symboly:* `A_dB` = modul přenosu v decibelech (dB); `A(ω)` = poměr amplitud |H(jω)| (−)
- **Asymptotický sklon při vysokých kmitočtech**: `S = −20 · (n − m)` *(jednotky: dB/dekádu)* — Platí pro racionální přenosovou funkci s řádem jmenovatele n a stupněm čitatele m
  - *Symboly:* `n` = řád filtru (nejvyšší mocnina s ve jmenovateli) (−); `m` = nejvyšší mocnina s v čitateli (−)
- **Přenosová funkce RC dolní propusti 1. řádu**: `H(jω) = 1 / (1 + jωRC)` *(jednotky: bezrozměrné [−])* — Odvozeno jako dělič napětí Z_C / (R + Z_C) s výstupem na kondenzátoru
  - *Symboly:* `R` = odpor rezistoru (Ω); `C` = kapacita kondenzátoru (F); `ω` = úhlový kmitočet (rad/s)
- **Modulová charakteristika RC dolní propusti**: `A(ω) = 1 / √(1 + (ωRC)²)` *(jednotky: bezrozměrné [−])* — Pro ω = 0 je A = 1; pro ω → ∞ klesá k nule
  - *Symboly:* `A(ω)` = modul přenosové funkce (−); `RC` = časová konstanta obvodu (s)
- **Fázová charakteristika RC dolní propusti**: `φ(ω) = arctg(−ωRC)` *(jednotky: rad (nebo °))* — Nabývá hodnot od 0° (ω = 0) přes −45° (ω = ω_c) po −90° (ω → ∞)
  - *Symboly:* `φ(ω)` = fázový posun výstupu vůči vstupu (rad, °)
- **Mezní úhlový kmitočet RC dolní propusti**: `ω_c = √(10^0,3 − 1) / (RC) ≈ 1 / (RC)` *(jednotky: rad/s)* — Určen z podmínky A_dB(ω_c) = −3 dB; pro mezní kmitočet f_c platí f_c ≈ 1 / (2πRC)
  - *Symboly:* `ω_c` = mezní úhlový kmitočet při −3 dB (rad/s); `R` = odpor rezistoru (Ω); `C` = kapacita kondenzátoru (F)

### Mnemotechnické pomůcky

- **B-Č-B-E podle zvlnění**: Butterworth = Bez zvlnění; Čebyšev I. = Část (zvlnění jen v propustném pásmu); Eliptický = Extrémně strmý (zvlnění v obou pásmech); Bessel = Beze změny tvaru impulzů.
- **„Anti-“ před převodníkem, „Re-“ za ním**: Anti-aliasingový filtr čistí vstup PŘED ADC, Rekonstrukční filtr vyhlazuje výstup ZA DAC.
- **Tři kouzelné hodnoty RC článku při ω_c**: Pokles −3 dB (0,707×), fáze −45° (−π/4 rad) a vztah ω_c ≈ 1/(RC) — vše vychází z poměru `1/(1 + j)`.
- **Dekáda vs. Oktáva**: Dekáda = 10 (jako desetiboj) → −20 dB; Oktáva = 2 (zdvojnásobení tónu v hudbě) → −6 dB.

### Rychlé srovnání

**Rychlé srovnání čtyř aproximací kmitočtových filtrů**

| Vlastnost | Butterworthova | Čebyševova I. | Besselova | Eliptická (Cauerova) |
| --- | --- | --- | --- | --- |
| Zvlnění v propustném pásmu | Ne (maximálně plochá) | Ano | Ne | Ano |
| Zvlnění v zádržném pásmu | Ne | Ne | Ne | Ano |
| Strmost přechodu | Střední (vyvážená) | Strmější než Butterworth | Pozvolná | Nejvyšší při stejném řádu |
| Hlavní přednost | Hladká amplituda bez zvlnění | Užší přechod než Butterworth | Téměř konstantní zpoždění (šetří tvar impulzů) | Minimální řád pro úzké přechodové pásmo |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 3)*

**Jakou úlohu plní anti-aliasingový filtr před A/D převodníkem a rekonstrukční filtr za D/A převodníkem v měřicím řetězci?**

<details><summary>Nápověda</summary>

Zaměřte se na to, co se děje při vzorkování na vstupu a při D/A převodu s podržením na výstupu.

</details>

<details><summary>Vzorová odpověď</summary>

Anti-aliasingový filtr před A/D převodníkem omezuje šířku pásma analogového vstupního signálu a potlačuje vysokofrekvenční složky, které by se při vzorkování promítly (aliasovaly) do měřeného pásma. Rekonstrukční filtr za D/A převodníkem naopak potlačuje nežádoucí spektrální složky vzniklé při D/A převodu (stupňovitý výstup s podržením) a vyhlazuje výsledný analogový průběh.

**Klíčové pojmy:** `anti-aliasingový filtr`, `rekonstrukční filtr`, `A/D převodník`, `D/A převodník`

</details>

### Otázka 2 `[Základ]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 2)*

**Co znamená, že uvažujeme lineární časově invariantní (LTI) filtr, a jak takový filtr změní jednotlivé sinusové složky vstupního signálu?**

<details><summary>Nápověda</summary>

Vzpomeňte si, které parametry sinusovky se mohou změnit a který zůstává vždy zachován.

</details>

<details><summary>Vzorová odpověď</summary>

Lineární časově invariantní (LTI) filtr má vlastnosti, které se nemění v čase a splňují princip superpozice. Každé vstupní sinusové složce mění pouze její amplitudu (násobením modulem přenosu `A(ω)`) a počáteční fázi (přičtením fázového posunu `φ(ω)`). Kmitočet žádné sinusové složky se průchodem LTI filtrem nemění.

**Klíčové pojmy:** `LTI filtr`, `amplituda`, `fáze`, `kmitočet`

</details>

### Otázka 3 `[Základ]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 10)*

**Co vyjadřují hodnoty 0 dB, −3 dB, −6 dB a −20 dB u napěťového přenosu a jaký je rozdíl mezi dekádou a oktávou na logaritmické ose?**

<details><summary>Nápověda</summary>

Použijte vztah `A_dB = 20·log₁₀(A)` a definici poměru kmitočtů.

</details>

<details><summary>Vzorová odpověď</summary>

Hodnota `0 dB` znamená stejnou amplitudu na vstupu a výstupu (`A = 1`), `−3 dB` odpovídá poklesu na `1/√2 ≈ 0,707` (70,7 % amplitudy), `≈ −6 dB` znamená polovinu amplitudy (`A = 0,5`) a `−20 dB` desetinu amplitudy (`A = 0,1`). Na logaritmické kmitočtové ose odpovídá stejná vzdálenost stejnému poměru kmitočtů: dekáda je desetinásobek kmitočtu a oktáva je dvojnásobek kmitočtu.

**Klíčové pojmy:** `decibely`, `logaritmická osa`, `dekáda`, `oktáva`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 8)*

**Porovnejte pět způsobů realizace analogových filtrů podle součástkové základny, výhod a hlavních omezení.**

<details><summary>Nápověda</summary>

Zahrňte pasivní RC, pasivní RLC, aktivní RC (ARC), spínané kapacitory (ASC/SC) a filtry s rozloženými parametry.

</details>

<details><summary>Vzorová odpověď</summary>

Pasivní RC filtry jsou levné a nepotřebují napájení, ale při skládání do vyšších řádů se články vzájemně zatěžují. Pasivní RLC využívají rezonanci s cívkami a pro úzká pásma vyžadují nízké ztráty a stabilní součástky. Aktivní RC (ARC) nahrazují cívky operačními zesilovači, ale vyžadují napájení a jsou omezeny šířkou pásma zesilovače; spínané kapacitory (ASC/SC) se snadno integrují a ladí hodinami, avšak hrozí aliasing a průnik hodin. Od MHz do GHz a výše se pak používají filtry s rozloženými parametry (mikropásky, koaxiální vedení, dutiny), kde rozhoduje geometrie a šíření signálu.

**Klíčové pojmy:** `pasivní RC a RLC`, `aktivní RC (ARC)`, `spínané kapacitory`, `rozložené parametry`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 17)*

**Porovnejte Butterworthovu, Čebyševovu I. typu, Besselovu a eliptickou (Cauerovu) aproximaci filtru z hlediska kompromisu vlastností.**

<details><summary>Nápověda</summary>

Sledujte zvlnění v propustném a zádržném pásmu, strmost přechodu a chování zpoždění (fáze).

</details>

<details><summary>Vzorová odpověď</summary>

Butterworthova aproximace má maximálně plochý modul bez zvlnění, takže představuje vyváženou volbu, ale s méně strmým přechodem. Čebyševova aproximace I. typu dosahuje strmějšího přechodu za cenu zvlnění v propustném pásmu, zatímco eliptická (Cauerova) aproximace dává při stejném řádu nejúžší přechod za cenu zvlnění v obou pásmech. Besselova aproximace má nejpozvolnější přechod, ale zajišťuje téměř konstantní skupinové zpoždění v části pásma, čímž šetří tvar impulzů.

**Klíčové pojmy:** `Butterworthova aproximace`, `Čebyševova aproximace`, `Besselova aproximace`, `eliptická aproximace`

</details>

### Otázka 6 `[Chyták]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 18)*

**Co určuje toleranční schéma dolní propusti a proč mezní kmitočet ω_c (−3 dB) obecně není roven hranici ω_p ani ω_s?**

<details><summary>Nápověda</summary>

Porovnejte zadání dovoleného útlumu v propustném pásmu (např. 1 dB) s definicí poklesu o 3 dB.

</details>

<details><summary>Vzorová odpověď</summary>

Toleranční schéma vymezuje hranici propustného pásma `ω_p` s maximálním dovoleným útlumem či zvlněním (např. 1 dB) a hranici zádržného pásma `ω_s` s minimálním požadovaným útlumem (např. 40 dB), mezi nimiž leží přechodové pásmo. Protože dovolený pokles na `ω_p` bývá jiný než `−3 dB` (např. právě 1 dB) a požadovaný útlum na `ω_s` je výrazně hlubší (např. 40 dB), leží mezní kmitočet `ω_c` při `−3 dB` zpravidla uvnitř přechodového pásma a obecně není totožný s `ω_p` ani `ω_s`.

**Klíčové pojmy:** `toleranční schéma`, `ω_p a ω_s`, `mezní kmitočet ω_c`, `přechodové pásmo`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 21)*

**Popište tři hlavní kroky symbolicko-komplexní metody při výpočtu přenosu analogového filtru.**

<details><summary>Nápověda</summary>

Jde o převod diferenciálních rovnic obvodu na algebraické rovnice v harmonickém ustáleném stavu.

</details>

<details><summary>Vzorová odpověď</summary>

Metoda řeší lineární obvody v harmonickém ustáleném stavu nahrazením diferenciálních rovnic rovnicemi algebraickými. V prvním kroku zapíšeme harmonická napětí a proudy fázory `U = U_m·e^(jφ)`, které nesou amplitudu a počáteční fázi. Ve druhém kroku popíšeme součástky komplexními impedancemi (`Z_R = R`, `Z_L = jωL`, `Z_C = 1/(jωC)`), kde derivaci v čase nahrazuje násobení `jω`, a ve třetím kroku aplikujeme Ohmův a Kirchhoffovy zákony k určení poměru výstupního a vstupního fázoru.

**Klíčové pojmy:** `symbolicko-komplexní metoda`, `fázor`, `komplexní impedance`, `Kirchhoffovy zákony`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 23)*

**Odvoďte modulovou A(ω) a fázovou φ(ω) charakteristiku RC dolní propusti 1. řádu z její přenosové funkce H(jω) = 1 / (1 + jωRC).**

<details><summary>Nápověda</summary>

Rozšiřte zlomek komplexně sdruženým výrazem `1 − jωRC` a oddělte reálnou a imaginární složku.

</details>

<details><summary>Vzorová odpověď</summary>

Přenosovou funkci `H(jω) = 1 / (1 + jωRC)` převedeme do algebraického tvaru rozšířením čitatele i jmenovatele komplexně sdruženým výrazem `(1 − jωRC)`: dostaneme `H(jω) = 1 / (1 + (ωRC)²) + j · (−ωRC) / (1 + (ωRC)²)`. Modul určíme buď jako `√(Re² + Im²)` nebo přes `√(H·H*)`, což po zjednodušení dává `A(ω) = 1 / √(1 + (ωRC)²)`. Fázovou charakteristiku dostaneme jako `φ(ω) = arctg(Im H / Re H) = arctg(−ωRC)`.

**Klíčové pojmy:** `algebraický tvar`, `modulová charakteristika`, `fázová charakteristika`, `komplexně sdružený výraz`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 25)*

**Jak se z podmínky poklesu o 3 dB odvodí vztah pro mezní úhlový kmitočet ω_c RC dolní propusti a proč se v praxi píše ω_c ≈ 1/(RC)?**

<details><summary>Nápověda</summary>

Dosaďte `A_dB(ω_c) = −3 dB` do `20·log₁₀(1 / √(1 + (ω_c·RC)²))` a vyčíslete `10^0,3`.

</details>

<details><summary>Vzorová odpověď</summary>

Z podmínky `A_dB(ω_c) = −3 dB` dostaneme rovnici `−3 = −10·log₁₀(1 + (ω_c·RC)²)`, po vydělení `−10` platí `0,3 = log₁₀(1 + (ω_c·RC)²)`, tedy `10^0,3 = 1 + (ω_c·RC)²`. Přesným vyřešením vychází `ω_c = √(10^0,3 − 1) / (RC)`. Protože `10^0,3 ≈ 1,99526`, je výraz pod odmocninou `1,99526 − 1 ≈ 0,99526 ≈ 1`, a proto se v praxi s minimální odchylkou používá přibližný vztah `ω_c ≈ 1/(RC)`.

**Klíčové pojmy:** `pokles −3 dB`, `mezní úhlový kmitočet`, `10^0,3`, `časová konstanta RC`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 08. Analogové kmitočtové filtry.pdf, s. 28)*

**Za jakého předpokladu a jakým postupem určíte strmost modulové charakteristiky RC dolní propusti 1. řádu v dB/dekádu a dB/oktávu?**

<details><summary>Nápověda</summary>

Porovnejte rozdíl `ΔA_dB = A_dB(ω_2) − A_dB(ω_1)` pro `ω_1, ω_2 ≫ ω_c`.

</details>

<details><summary>Vzorová odpověď</summary>

Rozdíl útlumů mezi dvěma kmitočty je `ΔA_dB = 10·log₁₀((ω_c² + ω_1²) / (ω_c² + ω_2²))`. Za předpokladu, že oba kmitočty leží hluboko nad mezním kmitočtem (`ω_1, ω_2 ≫ ω_c`), lze `ω_c²` oproti `ω_1²` a `ω_2²` zanedbat, čímž dostaneme `ΔA_dB ≈ 20·log₁₀(ω_1 / ω_2)`. Pro dekádu (`ω_2/ω_1 = 10`, tedy `ω_1/ω_2 = 0,1`) vyjde `20·log₁₀(0,1) = −20 dB/dekádu` a pro oktávu (`ω_2/ω_1 = 2`, tedy `ω_1/ω_2 = 0,5`) vyjde `20·log₁₀(0,5) ≈ −6 dB/oktávu`.

**Klíčové pojmy:** `strmost charakteristiky`, `−20 dB/dekádu`, `−6 dB/oktávu`, `asymptotický předpoklad`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jak mění lineární časově invariantní (LTI) kmitočtový filtr jednotlivou sinusovou složku vstupního signálu? *(s. 2)*

- A) Mění její kmitočet a amplitudu, fázi ponechává beze změny
- B) Mění pouze její kmitočet, amplitudu a fázi zachovává
- C) Mění její amplitudu a fázi, ale její kmitočet zůstává stejný
- D) Přidává k ní nové harmonické složky sudých řádů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Mění její amplitudu a fázi, ale její kmitočet zůstává stejný  
LTI filtr každé sinusové složce změní amplitudu a fázi, její kmitočet však zůstává stejný.

</details>

**2. [Základ]** Jaká je hlavní úloha anti-aliasingového filtru zařazeného před A/D převodníkem? *(s. 3)*

- A) Potlačit složky, které by se při vzorkování promítly do měřeného pásma
- B) Vyhladit stupňovitý průběh vzniklý při D/A převodu s podržením
- C) Převést spojitý signál na posloupnost číslicových vzorků
- D) Zvýšit vzorkovací kmitočet A/D převodníku na dvojnásobek

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Potlačit složky, které by se při vzorkování promítly do měřeného pásma  
Anti-aliasingový filtr před ADC omezuje pásmo signálu a potlačuje složky, které by se při vzorkování promítly do měřeného pásma.

</details>

**3. [Základ]** Jak se nazývá filtr zařazený za D/A převodníkem v měřicím řetězci? *(s. 3)*

- A) Anti-aliasingový filtr
- B) Rekonstrukční filtr
- C) Selektivní voltmetr
- D) Spínaný předfiltr

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Rekonstrukční filtr  
Za D/A převodníkem je zapojen rekonstrukční filtr, který potlačuje spektrální složky vzniklé při D/A převodu a vyhlazuje výstupní průběh.

</details>

**4. [Zkouška]** V příkladu rozkladu obdélníkového signálu do Fourierovy řady (c_0 = 0, c_n = 4/(nπ), φ_n = −90°) platí pro sudé a liché harmonické složky: *(s. 4)*

- A) Nenulovou amplitudu mají pouze sudé harmonické složky
- B) Všechny harmonické složky mají stejnou amplitudu c_n = 1
- C) Sudé harmonické složky mají fázi +90° a stejnou amplitudu jako liché
- D) Nenulovou amplitudu mají pouze lichá n; pro sudá n je amplituda nulová

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Nenulovou amplitudu mají pouze lichá n; pro sudá n je amplituda nulová  
U uvedeného obdélníkového průběhu jsou přítomny pouze liché harmonické složky (1f_0, 3f_0, 5f_0…), zatímco pro sudá n je amplituda nulová.

</details>

**5. [Základ]** Jak pracuje číslicový filtr popsaný diferenční rovnicí y[n] = b_0·x[n] + b_1·x[n−1] + b_2·x[n−2] + b_3·x[n−3] se stejnými vahami b_0 = b_1 = b_2 = b_3 = 1/4? *(s. 6)*

- A) Realizuje rezonanční pásmovou zádrž pro odstranění 50 Hz
- B) Vytváří průměr čtyř posledních vzorků, který vyhlazuje rychlé změny signálu
- C) Zesiluje rychlé změny signálu čtyřnásobným diferencováním
- D) Zpracovává přímo spojité napětí bez nutnosti vzorkování

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vytváří průměr čtyř posledních vzorků, který vyhlazuje rychlé změny signálu  
Stejné váhy 1/4 vytvoří klouzavý průměr čtyř posledních vzorků, čímž vyhlazují rychlé změny signálu.

</details>

**6. [Zkouška]** Jaká je hlavní nevýhoda přímého řazení pasivních RC článků za sebou pro dosažení vyššího řádu filtru? *(s. 8)*

- A) Jednotlivé články se navzájem zatěžují
- B) Vyžadují symetrické napájecí napětí pro každý článek
- C) Dochází u nich k aliasingu a průniku hodinového signálu
- D) Obsahují cívky s vysokými ztrátami a parazitní rezonancí

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Jednotlivé články se navzájem zatěžují  
U pasivních RC filtrů lze sice skládat vyšší řády, ale jednotlivé články se při přímém propojení vzájemně zatěžují.

</details>

**7. [Zkouška]** Co je typickým rizikem u analogových filtrů realizovaných pomocí spínaných kapacitorů (ASC / SC)? *(s. 8)*

- A) Nutnost použití rozměrných cívek a dutinových rezonátorů
- B) Nemožnost integrace do monolitických integrovaných obvodů
- C) Aliasing a průnik hodinového (taktovacího) signálu
- D) Nemožnost přeladění mezního kmitočtu bez výměny rezistorů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Aliasing a průnik hodinového (taktovacího) signálu  
Filtry se spínanými kapacitory se snadno integrují a ladí taktováním, ale jejich rizikem je aliasing a průnik hodin.

</details>

**8. [Základ]** Jakému poměru amplitud A = U_out / U_in odpovídá hodnota přibližně −3 dB? *(s. 10)*

- A) A = 0,1 (10 % amplitudy)
- B) A = 0,5 (50 % amplitudy)
- C) A = 1,0 (100 % amplitudy)
- D) A = 1/√2 ≈ 0,707 (70,7 % amplitudy)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) A = 1/√2 ≈ 0,707 (70,7 % amplitudy)  
Ze vztahu A_dB = 20·log₁₀(1/√2) vychází přibližně −3 dB, což odpovídá 70,7 % vstupní amplitudy.

</details>

**9. [Základ]** Jaký poměr kmitočtů představuje na logaritmické ose jedna oktáva? *(s. 10)*

- A) Desetinásobek kmitočtu (10×)
- B) Dvojnásobek kmitočtu (2×)
- C) Trojnásobek kmitočtu (3×)
- D) Odmocninu ze dvou (√2×)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Dvojnásobek kmitočtu (2×)  
Oktáva je dvojnásobek kmitočtu (např. 100 až 200 Hz), zatímco dekáda je desetinásobek kmitočtu.

</details>

**10. [Zkouška]** Jak jsou na kmitočtové ose uspořádány hranice zádržného (ω_s) a propustného (ω_p) pásma u horní propusti (HP)? *(s. 12)*

- A) ω_s < ω_p, přenos s rostoucí ω v přechodovém pásmu roste
- B) ω_p < ω_s, přenos s rostoucí ω v přechodovém pásmu klesá
- C) ω_s = ω_p, přechodové pásmo u horní propusti neexistuje
- D) ω_c leží vždy pod ω_s v zádržném pásmu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) ω_s < ω_p, přenos s rostoucí ω v přechodovém pásmu roste  
U horní propusti leží zádržné pásmo pod ω_s a propustné pásmo nad ω_p, tedy ω_s < ω_p, a přenos v přechodovém pásmu s rostoucí ω roste.

</details>

**11. [Zkouška]** V příkladu Butterworthovy dolní propusti 4. řádu (f_c = 2,5 Hz) klesla rušivá složka 10 Hz z 2 V na 7,8 mV. Jaký útlum v dB to představuje? *(s. 16)*

- A) 20,0 dB
- B) 24,1 dB
- C) 48,2 dB
- D) 61,4 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 48,2 dB  
Poměr amplitud je 7,8 mV / 2 V = 0,0039, což odpovídá útlumu 20·log₁₀(2 / 0,0078) ≈ 48,2 dB.

</details>

**12. [Zkouška]** Která z uvedených aproximací zajišťuje téměř konstantní zpoždění v části pásma (šetří tvar impulzů) za cenu pozvolného přechodu? *(s. 17)*

- A) Čebyševova aproximace I. typu
- B) Besselova aproximace
- C) Eliptická (Cauerova) aproximace
- D) Butterworthova aproximace

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Besselova aproximace  
Besselova aproximace má pozvolný přechod, ale díky téměř konstantnímu zpoždění v části pásma nejlépe zachovává tvar impulzů.

</details>

**13. [Chyták]** Čím je vykoupen velmi úzký přechod (nejvyšší strmost při daném řádu) u eliptické (Cauerovy) aproximace? *(s. 17)*

- A) Ztrátou stability v zádržném pásmu
- B) Zvlněním pouze v zádržném pásmu při dokonale plochém propustném pásmu
- C) Nutností použít dvojnásobný řád filtru oproti Butterworthovi
- D) Zvlněním amplitudové charakteristiky v obou pásmech (propustném i zádržném)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Zvlněním amplitudové charakteristiky v obou pásmech (propustném i zádržném)  
Eliptická (Cauerova) aproximace dosahuje velmi úzkého přechodu při stejném řádu za cenu zvlnění v propustném i zádržném pásmu.

</details>

**14. [Chyták]** Co platí v tolerančním schématu reálného filtru pro mezní kmitočet ω_c při poklesu −3 dB? *(s. 18)*

- A) Obecně není hranicí propustného pásma ω_p ani zádržného pásma ω_s
- B) Musí být vždy přesně roven hranici propustného pásma ω_p
- C) Leží vždy přesně na aritmetickém průměru ω_p a ω_s
- D) Definuje hranici zádržného pásma ω_s při útlumu 40 dB

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Obecně není hranicí propustného pásma ω_p ani zádržného pásma ω_s  
Mezní kmitočet ω_c při −3 dB obecně není totožný s ω_p ani s ω_s ze zadání tolerančního schématu (např. tolerance v propustném pásmu bývá 1 dB).

</details>

**15. [Zkouška]** Přenosová funkce filtru má při kmitočtu ω_0 hodnotu H(jω_0) = 0,3 − j0,4. Jaký je modul přenosu a jak se chová fáze výstupní sinusovky? *(s. 19)*

- A) A = 0,7 (−3,1 dB), výstupní sinusovka předbíhá vstupní o +53,1°
- B) A = 0,1 (−20 dB), výstupní sinusovka je ve fázi se vstupní
- C) A = 0,5 (−6,02 dB), výstupní sinusovka zaostává za vstupní (φ ≈ −53,1°)
- D) A = 0,5 (−6,02 dB), výstupní sinusovka předbíhá vstupní o +53,1°

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) A = 0,5 (−6,02 dB), výstupní sinusovka zaostává za vstupní (φ ≈ −53,1°)  
Modul je √(0,3² + (−0,4)²) = 0,5 (−6,02 dB) a argument atan2(−0,4; 0,3) ≈ −53,1°, takže výstup zaostává za vstupem.

</details>

**16. [Zkouška]** Jaký je asymptotický sklon modulové charakteristiky při vysokých kmitočtech u analogového LTI filtru s nejvyšší mocninou čitatele m a jmenovatele n? *(s. 20)*

- A) −6 · (n + m) dB/dekádu
- B) −20 · (n − m) dB/dekádu
- C) −20 · (m − n) dB/oktávu
- D) −10 · n dB/dekádu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) −20 · (n − m) dB/dekádu  
Pro racionální přenosovou funkci se stupněm čitatele m a řádem jmenovatele n je asymptotický sklon při vysokých kmitočtech −20·(n − m) dB/dekádu.

</details>

**17. [Zkouška]** Jaká je správná modulová A(ω) a fázová φ(ω) charakteristika RC dolní propusti 1. řádu? *(s. 23)*

- A) A(ω) = 1 / √(1 + (ωRC)²) a φ(ω) = arctg(−ωRC)
- B) A(ω) = 1 / (1 + (ωRC)²) a φ(ω) = arctg(+ωRC)
- C) A(ω) = ωRC / √(1 + (ωRC)²) a φ(ω) = arctg(1/(ωRC))
- D) A(ω) = 1 / √(1 − (ωRC)²) a φ(ω) = −ωRC

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) A(ω) = 1 / √(1 + (ωRC)²) a φ(ω) = arctg(−ωRC)  
Z přenosu H(jω) = 1/(1 + jωRC) vychází modul A(ω) = 1/√(1 + (ωRC)²) a fáze φ(ω) = arctg(−ωRC).

</details>

**18. [Chyták]** Jaký je fázový posun výstupního napětí oproti vstupnímu u RC dolní propusti 1. řádu přesně na mezním kmitočtu ω_c ≈ 1/(RC)? *(s. 26)*

- A) 0° (0 rad)
- B) −90° (−π/2 rad)
- C) +45° (+π/4 rad)
- D) −45° (−π/4 rad)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) −45° (−π/4 rad)  
Dosazením ω_c ≈ 1/(RC) vyjde H(jω_c) = 1/(1 + j) = 1/2 − j/2, odkud φ(ω_c) = arctg(−1) = −π/4 rad (−45°).

</details>

**19. [Základ]** Ideální dolní propust se skokovým přechodem mezi propustným (|H| = 1) a zádržným (|H| = 0) pásmem lze fyzikálně realizovat pasivními součástkami. *(s. 13)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Ideální filtr se skokem na mezním kmitočtu nelze fyzikálně realizovat, protože neexistuje obvod s nekonečně strmým přechodem.

</details>

**20. [Chyták]** Reálná RC dolní propust 1. řádu s mezním kmitočtem f_c = 1 kHz zcela potlačí (vynuluje) vstupní harmonickou složku o kmitočtu 2 kHz. *(s. 14)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Reálný filtr má plynulý přechod — v uvedeném příkladu složku 2 kHz pouze zeslabí z 1,00 V na 0,45 V, ale neodstraní ji.

</details>

**21. [Zkouška]** Čebyševova aproximace I. typu nabízí strmější přechod mezi pásmy než Butterworthova aproximace stejného řádu, avšak za cenu zvlnění v propustném pásmu. *(s. 17)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Vyšší strmost přechodu oproti Butterworthovi je u Čebyševovy aproximace I. typu vykoupena zvlněním v propustném pásmu.

</details>

**22. [Chyták]** Vztah ω_c = 1/(RC) pro mezní úhlový kmitočet RC dolní propusti při poklesu −3 dB je matematicky zcela exaktní (bez jakéhokoli zaokrouhlení). *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Přesný výraz z podmínky −3 dB je ω_c = √(10^0,3 − 1)/(RC), kde 10^0,3 ≈ 1,99526; hodnota 1/(RC) je proto velmi těsná aproximace.

</details>

**23. [Základ]** Fázový posun RC dolní propusti 1. řádu se mění od 0° při ω = 0 až k limitní hodnotě −90° pro ω → ∞. *(s. 24)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Ze vztahu φ(ω) = arctg(−ωRC) plyne pro ω = 0 hodnota 0° a pro ω → ∞ limita −90°.

</details>

**24. [Zkouška]** V symbolicko-komplexní metodě nahrazuje derivaci v čase násobení imaginárním kmitočtem jω a pro fázory platí Ohmův i Kirchhoffovy zákony. *(s. 21)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Symbolicko-komplexní metoda převádí diferenciální rovnice lineárního obvodu na algebraické rovnice s fázory a komplexními impedancemi.

</details>

**25. [Základ]** Zeslabení amplitudy na desetinu původní hodnoty (A = 0,1) odpovídá v decibelech hodnotě ___ dB. *(s. 10)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** -20  
Podle vzorce A_dB = 20·log₁₀(0,1) = 20·(−1) = −20 dB.

</details>

**26. [Základ]** V biomedicínské technice se při měření EKG či EEG běžně používají filtry k potlačení síťového rušení o kmitočtu ___ Hz. *(s. 5)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 50  
Síťové napájecí rozvody způsobují v biomedicínských signálech (EKG, EEG) rušení na kmitočtu 50 Hz.

</details>

**27. [Zkouška]** Aproximace, která má maximálně plochý modul v propustném pásmu bez jakéhokoli zvlnění, se nazývá ___ aproximace. *(s. 17)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Butterworthova  
Butterworthova aproximace se vyznačuje maximálně plochým modulem bez zvlnění a vyváženým kompromisem vlastností.

</details>

**28. [Zkouška]** V symbolicko-komplexní metodě zapisujeme komplexní impedanci kondenzátoru o kapacitě C ve tvaru Z_C = 1 / (___). *(s. 21)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** jωC  
Komplexní impedance kapacity C je Z_C = 1/(jωC), odporu Z_R = R a indukčnosti Z_L = jωL.

</details>

**29. [Zkouška]** Asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu při vysokých kmitočtech (ω ≫ ω_c) činí ___ dB/dekádu. *(s. 28)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** -20  
Pro dekádu (ω_2/ω_1 = 10) vychází ΔA_dB = 20·log₁₀(0,1) = −20 dB/dekádu.

</details>

**30. [Chyták]** Vyjádřeno na oktávu činí asymptotická strmost modulové charakteristiky RC dolní propusti 1. řádu přibližně ___ dB/oktávu. *(s. 28)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** -6  
Pro oktávu (ω_2/ω_1 = 2) vychází ΔA_dB = 20·log₁₀(0,5) ≈ −6 dB/oktávu.

</details>
