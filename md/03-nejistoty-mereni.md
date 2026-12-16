# MT 3 — Chyby a nejistoty měření

> **Zdroje:** 03a. Nejistoty měření.pdf  
> **Klíčová slova:** Chyby měření, Nejistota typu A, Nejistota typu B, Kombinovaná nejistota, Rozšířená nejistota, Zákon šíření nejistot, Zaokrouhlování výsledků

Přednáška vysvětluje rozdíl mezi chybou měření, korekcí a nejistotou měření a představuje ucelený postup vyhodnocení výsledků přímých i nepřímých měření. Rozebírá dělení chyb (náhodné, systematické, hrubé), pravděpodobnostní modely (normální a rovnoměrné rozdělení), vyhodnocení standardní nejistoty metodami typu A a B, Gaussův zákon šíření nejistot, stanovení rozšířené nejistoty i pravidla zaokrouhlování a korektního zápisu výsledku.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Chyba, korekce a nejistota měření
  - 2. 2. Zdroje a klasifikace chyb měření
  - 3. 3. Pravděpodobnost a modely rozdělení
  - 4. 4. Vyhodnocení standardních nejistot typu A a B
  - 5. 5. Nepřímá měření a zákon šíření nejistot
  - 6. 6. Rozšířená nejistota, zaokrouhlování a zápis výsledku
  - 7. 7. Pracovní postup vyhodnocení a souhrn normativních zdrojů
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Chyba, korekce a nejistota měření

- **Chyba měření (Δx)**: rozdíl mezi naměřenou a referenční hodnotou `Δx = x_m − x_ref`; může být kladná, záporná nebo nulová. Pokud známe systematickou složku chyby, provedeme korekci opačného znaménka (např. teploměr ukazuje `20,4 °C` při referenci `20,0 °C` → chyba `+0,4 °C`, korekce `−0,4 °C`).

- **Nejistota měření**: parametr vyjadřující rozptýlení hodnot, které lze na základě měření odůvodněně přisoudit měřené veličině. Nejistotu vyhodnocujeme vždy, a to i po korekci známých systematických vlivů (např. kvůli nejistotě samotného referenčního etalonu).

- **Proč nestačí samotná číselná hodnota**: nejistota umožňuje rozhodnout, zda se dva naměřené výsledky skutečně liší, nebo zda měřená hodnota vyhovuje požadovanému tolerančnímu limitu.

- **Úplný výsledek měření**: sestává z nejlepšího odhadu hodnoty veličiny, údaje o nejistotě (a způsobu jejího určení, resp. činiteli `k`) a příslušné fyzikální jednotky.

- **Oblasti využití v praxi**: výzkum (ověřování zákonů, fyzikální konstanty), realizace jednotek a primární etalony, kalibrace (návaznost), zkoušky měřidel, zkoušení a kontrola kvality, regulovaná (úřední) měření a technická či obchodní praxe (přejímací a garanční zkoušky).

> [!WARNING] **Průměrování neodstraní systematický posun**
> Opakování a průměrování nezávislých měření za stabilních podmínek omezuje pouze náhodné kolísání. Stálou systematickou chybu nelze průměrováním odstranit – je nutné ji odhadnout porovnáním s etalonem a odstranit korekcí, kompenzací nebo seřízením měřidla.

### 1.2 2. Zdroje a klasifikace chyb měření

- **Zdroje chyb podle původu**: chyby přístroje (nedokonalost konstrukce, opotřebení, stárnutí, posun nuly, změna citlivosti, omezené rozlišení), chyby instalace (nesprávné zapojení, umístění či nastavení), chyby metody (zjednodušený model, zanedbání zpětného vlivu měřidla), chyby pozorování (paralaxa při odečtu stupnice, nepozornost), vlivy prostředí (teplota, tlak, vlhkost, znečištění) a chyby vyhodnocení (chybný převod jednotek, předčasné zaokrouhlení, nevhodná interpolace či extrapolace).

- **Náhodné chyby**: projevují se nepředvídatelným kolísáním odečtů při opakovaném měření za stejných podmínek; souvisejí s pojmem **preciznost (precision)**. Omezujeme je průměrováním a jejich rozptýlení kolem průměru `x̄` popisuje výběrová směrodatná odchylka `s(x)`.

- **Systematické chyby**: při opakovaných měřeních zůstávají stálé nebo se mění předvídatelně; souvisejí s pojmem **pravdivost (trueness)**. Odhadujeme je porovnáním s referencí jako `e_syst = x̄ − x_ref` a omezujeme korekcí výsledku, kompenzací nebo seřízením měřidla.

- **Hrubé chyby (odlehlé hodnoty, outliers)**: vznikají např. chybným odečtem, překlepem při zápisu dat nebo poruchou přístroje. Podezřelou hodnotu nikdy nevyřazujeme automaticky – nejprve prověříme průběh měření a podmínky; statistické testy odlehlosti (např. Grubbsův test) používáme jen při splnění jejich předpokladů a příčinu vyřazení vždy zdůvodníme a zaznamenáme.

**Srovnání druhů chyb měření podle jejich charakteru**

| Druh chyby | Metrologický pojem | Chování při opakování | Způsob omezení / řešení |
| --- | --- | --- | --- |
| Náhodná chyba | Preciznost (precision) | Nepředvídatelně kolísá kolem průměru | Opakování měření, průměrování, vyhodnocení typu A |
| Systematická chyba | Pravdivost (trueness) | Stálá nebo předvídatelně se měnící | Kalibrace vůči etalonu, korekce, kompenzace, seřízení |
| Hrubá chyba | Odlehlé hodnoty (outliers) | Výrazně vybočuje z ostatních odečtů | Kontrola záznamu a podmínek, oprávněné vyřazení (např. Grubbsův test), opakování měření |

### 1.3 3. Pravděpodobnost a modely rozdělení

- **Náhodný pokus, veličina a realizace**: opakované měření za stejných podmínek je náhodný pokus; předpis přiřazující výsledkům číslo je náhodná veličina `X` a konkrétní naměřená hodnota (např. `x_1 = 9,98 V`) je realizace `x_i`.

- **Diskrétní vs. spojitá veličina**: diskrétní nabývá konečně nebo spočetně mnoha hodnot s pravděpodobností `p_i = P(X = x_i)`. Spojitá nabývá libovolné hodnoty z intervalu; pro jednotlivý bod platí `P(X = x) = 0` a pravděpodobnost intervalu určujeme plochou pod hustotou pravděpodobnosti `f(x)` nebo rozdílem distribuční funkce `F(x) = P(X ≤ x)`: `P(a < X ≤ b) = ∫_a^b f(t) dt = F(b) − F(a)`.

- **Normální (Gaussovo) rozdělení**: symetrické rozdělení kolem střední hodnoty `μ` se směrodatnou odchylkou `σ` (rozptylem `σ²`). Podle centrální limitní věty dobře modeluje náhodnou chybu vzniklou součtem velkého počtu malých nezávislých příspěvků, z nichž žádný výrazně nepřevládá. Interval `μ ± 1σ` pokrývá `68,3 %`, `μ ± 2σ` pokrývá `95,5 %` a `μ ± 3σ` pokrývá `99,7 %` hodnot.

- **Rovnoměrné rozdělení**: konstantní hustota `f(x) = 1/(2a)` na intervalu `(μ − a, μ + a)` o celkové šířce `2a` (mimo interval nulová). Typicky modeluje zaokrouhlovací chybu či chybu rozlišení v mezích `±Δ/2` (`μ = 0`, `a = Δ/2`). Směrodatná odchylka je `σ = a / √3 = (2a) / √12` a pravděpodobnost výskytu v intervalu `μ ± 1σ` činí přibližně `57,7 %` (`≈ 58 %`).

**Porovnání normálního a rovnoměrného rozdělení pravděpodobnosti**

| Vlastnost | Normální (Gaussovo) rozdělení | Rovnoměrné rozdělení |
| --- | --- | --- |
| Definiční obor / parametry | Celá reálná osa; poloha `μ`, rozptýlení `σ` | Interval `(μ − a, μ + a)` o šířce `2a` |
| Hustota pravděpodobnosti f(x) | `(1/(σ√(2π))) · exp(−(x − μ)²/(2σ²))` | `1/(2a)` pro `\|x − μ\| ≤ a`, jinak `0` |
| Směrodatná odchylka σ | Parametr rozdělení `σ` (odhad `s(x)`) | `σ = a / √3 = (2a) / √12` |
| Pravděpodobnost v intervalu μ ± 1σ | `68,3 %` (`±2σ`: `95,5 %`, `±3σ`: `99,7 %`) | `57,7 %` (`≈ 58 %`) |
| Typické použití v metrologii | Náhodné chyby, kalibrační nejistoty | Zaokrouhlování, rozlišení měřidla, meze specifikace |

### 1.4 4. Vyhodnocení standardních nejistot typu A a B

- **Kombinovaná standardní nejistota**: slučuje oba druhy příspěvků do jedné veličiny vztahem `u_c(x) = √(u_A²(x) + u_B²(x))`.

- **Metoda typu A (`u_A`)**: vyhodnocuje se statisticky z `n > 1` nezávislých, stejně přesných opakovaných měření za stejných podmínek. Nejprve určíme průměr `x̄ = (1/n)∑x_i`, poté výběrovou směrodatnou odchylku jednotlivých odečtů `s(x) = √(∑(x_i − x̄)² / (n − 1))` a následně standardní nejistotu průměru `u_A(x̄) = s(x)/√n = √(∑(x_k − x̄)² / (n(n − 1)))`.

- **Vliv počtu měření**: z malé série (např. `n = 5`) poznáme rozptýlení hodnot hůře, takže odhad nejistoty je méně spolehlivý a samotná volba `k = 2` u malého `n` nezaručuje 95% pokrytí.

- **Metoda typu B (`u_B`)**: vyhodnocuje nejistotu na základě všech dostupných nestatistických podkladů (přístroje, kalibrace, rozlišení, specifikace, okolní prostředí – teplota, tlak, vlhkost, elmag. pole, prašnost aj.). Jednotlivé nekorelované příspěvky se slučují kvadraticky: `u_B(x) = √(u_B²(z_1) + ... + u_B²(z_N))`.

- **Typ B z kalibračního certifikátu**: známe-li rozšířenou nejistotu `U` a činitel `k`, platí `u_B(z_j) = U / k`.

- **Typ B ze známých mezí odchylek `±Δz_j_max`**: `u_B,lim(z_j) = Δz_j_max / k`, kde pro normální rozdělení volíme `k = 2` nebo `3` a pro rovnoměrné rozdělení `k = √3`.

- **Typ B z rozlišení měřidla (`res`)**: analogové měřidlo má `res` rovno nejmenšímu dílku (nebo spolehlivě rozlišitelnému zlomku), digitální měřidlo má `res` rovno 1 kroku posledního místa (digit, LSB, count). Při předpokladu rovnoměrného rozdělení v mezích `±res/2` platí `u_B,res(x) = res/√12 = (res/2)/√3`.

- **Typ B ze specifikace přístroje**: u analogového přístroje s normalizovanou třídou přesnosti `TP` (`0,1; 0,2; 0,5; 1; 1,5; 2,5; 5` v % rozsahu) je `u_B,spec(x) = ((rozsah · TP)/100) / √3`. U digitálního přístroje s mezí chyby `p % z naměřené hodnoty + n digitů` platí `u_B,spec(x) = (p % z naměřené hodnoty + n digitů) / √3`.

> [!IMPORTANT] **Pozor na nulový rozptyl a kolísání displeje**
> Pokud při opakovaném měření odečteme pokaždé stejnou hodnotu, vyjde sice nejistota typu A nulová (`u_A = 0`), ale nejistota z rozlišení měřidla `u_B,res` zůstává a musí se započítat! Naopak ani mírné kolísání posledního místa displeje samo o sobě nestačí k automatickému vynechání `u_B,res`.

### 1.5 5. Nepřímá měření a zákon šíření nejistot

- **Přímé vs. nepřímé měření**: u přímého měření odečteme hodnotu přímo z měřidla; u nepřímého měření veličinu `Y` vypočítáme ze známé funkční závislosti `Y = f(X_1, X_2, ..., X_N)` z odhadů přímo měřených vstupů (`y = f(x_1, ..., x_N)`), např. objem válce `V = πd²h/4`.

- **Gaussův zákon šíření nejistot**: pro nekorelované vstupní veličiny určíme kombinovanou standardní nejistotu výstupu vztahem `u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²)`, kde `A_i = ∂f / ∂x_i` je parciální derivace (koeficient citlivosti) vyhodnocená v odhadech `x_i`.

- **Aproximační charakter zákona**: vztah vychází z Taylorovy aproximace prvního řádu, proto je pro nelineární funkce `f` přibližný. Obdobně se šíří i jednotlivé nekorelované zdroje typu B přes model `Y = f(Z_1, ..., Z_N)`.

- **Příklad součet a rozdíl veličin**: u součtu `z = x + y` (`(10 000 ± 1) Pa` a `(100 ± 5) Pa`) jsou citlivosti `+1` a `+1`, `u_c(z) = √(1² + 5²) ≈ 6 Pa`, takže `z = (10 100 ± 6) Pa` (`u_c,rel ≈ 0,06 %`). U rozdílu `z = x − y` (`(100 ± 2) Pa` a `(96 ± 2) Pa`) jsou citlivosti `+1` a `−1`, `u_c(z) = √(2² + (−2)²) = √8 ≈ 2,9 Pa`, tedy `z = (4,0 ± 2,9) Pa` (`u_c,rel ≈ 72,5 %`).

- **Příklad objem pingpongového míčku**: ze 7 měření průměru posuvným měřidlem (`Δ = 0,02 mm`) vyjde `d̄ = 37,7314286 mm`, `u_A(d) = 0,00594762 mm`, `u_B,res(d) = 0,02/√12 = 0,00577350 mm`, kombinovaně `u_c(d) = 0,008289 mm`. Pro `V = (1/6)πd³` je `∂V/∂d = (1/2)πd²`, tedy `u_c(V) = 18,53653 mm³` a výsledek `V = (28 126 ± 19) mm³` (`u_c,rel ≈ 0,066 %`).

> [!WARNING] **Zrádnost rozdílu dvou blízkých hodnot**
> Při odčítání dvou podobně velkých hodnot (`z = x − y`) se absolutní nejistoty obou vstupů kvadraticky sčítají (`√(u²(x) + u²(y))`), zatímco samotný výsledek `z` se zmenšuje. Relativní nejistota rozdílu proto může dramaticky vzrůst (v přednáškovém příkladu na `72,5 %`).

### 1.6 6. Rozšířená nejistota, zaokrouhlování a zápis výsledku

- **Rozšířená nejistota (`U`)**: v praxi chceme vyšší úroveň pokrytí než u jedné standardní nejistoty, proto definujeme `U = k · u_c(x)`. Činitel rozšíření `k` musíme u výsledku vždy uvést; pro normální rozdělení odpovídá `k = 1 → 68,3 %`, `k = 2 → 95,5 %`, `k = 3 → 99,7 %`.

- **Relativní nejistota**: je bezrozměrná a vyjadřuje poměr nejistoty k absolutní hodnotě odhadu: `u_c,rel(x) = u_c(x)/|x|` a `U_rel = U/|x|` (často v `%`). Pro `x = 0` ji nelze definovat; přepočet vychází z již zaokrouhlené hodnoty `U` a nemění `k` ani pravděpodobnost pokrytí.

- **Platné číslice**: počítáme je od první nenulové číslice zleva; úvodní nuly nepočítáme, nuly mezi platnými číslicemi a koncové nuly za desetinnou čárkou počítáme; mocnina `10^n` počet platných číslic nemění (např. `1,00 × 10⁵` má 3 platné číslice).

- **Pravidla zaokrouhlování**: v mezivýpočtech ponecháváme více číslic a zaokrouhlujeme až konečnou nejistotu, a to **vždy nahoru**. Je-li první platná číslice nejistoty **1 nebo 2**, ponecháme **dvě** platné číslice (např. `0,0111 → 0,012`, `1,257 → 1,3`). Je-li první platná číslice **3 až 9**, ponecháme **jednu** platnou číslici (např. `0,0038342 → 0,004`, `34,1 → 4 × 10¹`). Odhad hodnoty pak zaokrouhlíme na **stejné desetinné místo (řád)** jako `U` a případné koncové nuly zachováme (např. `21,800 ± 0,004`).

- **Korektní zápis výsledku**: např. `l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %` nebo `l = 2,35 mm ± 0,15 mm`. Chybné je vynechání závorek a jednotky u odhadu (`2,35 ± 0,15 mm`), míchání absolutní hodnoty a bezrozměrného podílu (`2,35 mm ± 0,6`), nebo neuvedení, zda jde o `u` či `U` a jaké je `k`.

**Příklady zaokrouhlování nejistot (nahoru) a zápisu výsledku**

| Vypočtená nejistota | První platná číslice | Počet platných číslic | Zaokrouhlená nejistota |
| --- | --- | --- | --- |
| `0,0111` | `1` (skupina 1–2) | 2 platné číslice | `0,012` (`1,2 × 10⁻²`) |
| `1,257` | `1` (skupina 1–2) | 2 platné číslice | `1,3` |
| `1715` | `1` (skupina 1–2) | 2 platné číslice | `1,8 × 10³` |
| `0,0038342` | `3` (skupina 3–9) | 1 platná číslice | `0,004` |
| `0,0572` | `5` (skupina 3–9) | 1 platná číslice | `0,06` (`6 × 10⁻²`) |
| `34,1` | `3` (skupina 3–9) | 1 platná číslice | `4 × 10¹` |

> [!TIP] **Tříkrokový postup zaokrouhlení**
> (1) V mezivýpočtech nikdy nezaokrouhluj. (2) Nejprve zaokrouhli konečnou nejistotu nahoru podle pravidla 1–2 (dvě platné číslice) nebo 3–9 (jedna platná číslice). (3) Nakonec zaokrouhli samotný odhad měřené hodnoty na stejné desetinné místo jako nejistotu a dopiš jednotku a `k`.

### 1.7 7. Pracovní postup vyhodnocení a souhrn normativních zdrojů

- **Pět kroků vyhodnocení nejistoty (str. 38)**: (1) identifikace všech zdrojů nejistoty (přístroj, metoda, prostředí, obsluha), (2) určení standardní nejistoty každého zdroje (typ A z opakovaných měření, typ B z kalibrace, specifikace, rozlišení apod.), (3) posouzení korelací (vzájemných závislostí), (4) sestavení matematického modelu měření `Y = f(Z_1, ..., Z_N)` a (5) aplikace zákona šíření nejistot, rozšíření pomocí `k` a správné zaokrouhlení.

- **Kontrolní úlohy z přednášky**: 5 měření délky → `X = (10,10 ± 0,07) mm, k = 2`; 10 měření délky (průměr a `u_A`) → `L = (5,300 ± 0,006) mm`; objem válečku (`d = (5,000 ± 0,002) cm`, `h = (25,00 ± 0,01) cm`, `P = 95 %`) → `V = (490,9 ± 0,4) cm³` (pro neovlivnění výsledku nutno dosadit `π` min. na 4 des. místa, tj. `3,1415`, `u(π) = 0,000125`); průřez drátu (`d = (1,26 ± 0,02) mm`) → `S = (1,247 ± 0,040) mm² = 1,247 mm² ± 3,2 %`.

- **Klíčové mezinárodní dokumenty**: metodika vychází z dokumentů **JCGM 100:2008 (GUM)** a jeho novějších částí **JCGM GUM-1:2023** (úvod) a **JCGM GUM-6:2020** (tvorba měřicích modelů), slovníku metrologie **JCGM 200:2012 (VIM, 3. vydání)** a kalibračního předpisu **EA-4/02 M:2022**.

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- **Chyba `Δx = x_m − x_ref`** popisuje odchylku od reference (lze ji korigovat opačným znaménkem); **nejistota** zůstává i po korekci a udává rozptýlení přisouzené veličině.
- **Průměrování** potlačuje pouze náhodné kolísání (`u_A = s(x)/√n`), ale **neodstraní** stálou systematickou chybu.
- **Typ A** = statistika z opakovaných měření (`n > 1`); **Typ B** = kalibrace (`U/k`), meze (`Δz_max/k`), rozlišení (`res/√12`) a specifikace přístroje (`TP` či `% + digity` děleno `√3`).
- **Při stejných opakovaných odečtech** je `u_A = 0`, ale nejistota z rozlišení `u_B,res = res/√12` **vždy zůstává**.
- **Zákon šíření nejistot** pro nekorelované vstupy: `u_c(y) ≈ √(∑((∂f/∂x_i)·u(x_i))²)` – pozor na rozdíl blízkých hodnot (`z = x − y`), kde relativní nejistota dramaticky roste.
- **Rozšířená nejistota `U = k · u_c`**: pro normální rozdělení `k = 1` (68,3 %), `k = 2` (95,5 %), `k = 3` (99,7 %); u malého `n` samotné `k = 2` nezaručuje 95 % pokrytí.
- **Zaokrouhlování nejistoty**: vždy **nahoru**; první platná číslice `1` nebo `2` → **2 platné číslice**; `3` až `9` → **1 platná číslice**; hodnotu pak zarovnat na stejné desetinné místo.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Pokrytí normálního rozdělení (k = 1, 2, 3) | **68,3 % / 95,5 % / 99,7 %** | Pro intervaly μ ± 1σ, μ ± 2σ, μ ± 3σ |
| Pokrytí rovnoměrného rozdělení (±1σ) | **57,7 % (≈ 58 %)** | Kde σ = a / √3 pro interval (μ − a, μ + a) |
| Dělitel pro rozlišení měřidla (res) | **√12 (≈ 3,464)** | Rovnoměrná chyba v mezích ±res/2: u_B,res = res / √12 |
| Normalizované třídy přesnosti (TP) | **0,1; 0,2; 0,5; 1; 1,5; 2,5; 5** | Udávají mez chyby analogového přístroje v % rozsahu |
| Pravidlo zaokrouhlení nejistoty | **1–2 → 2 číslice; 3–9 → 1 číslice** | Nejistotu zaokrouhlujeme vždy nahoru až na konci výpočtu |
| Relativní nejistota rozdílu (příklad) | **72,5 %** | z = (100 ± 2) − (96 ± 2) = (4,0 ± 2,9) Pa |
| Požadovaná přesnost π (úloha váleček) | **min. 4 des. místa (3,1415)** | Aby u(π) = 0,000125 neovlivnilo V = (490,9 ± 0,4) cm³ |
| Příklad objem pingpongového míčku | **V = (28 126 ± 19) mm³** | u_c,rel(V) ≈ 0,066 % ze 7 měření d a res = 0,02 mm |

### Důležité vzorce

- **Chyba měření a odhad systematické chyby**: `Δx = x_m − x_ref;  e_syst = x̄ − x_ref` *(jednotky: jednotka měřené veličiny)* — Korekce má opačné znaménko než chyba (−Δx).
  - *Symboly:* `Δx` = chyba měření (jednotka veličiny); `x_m` = naměřená hodnota (jednotka veličiny); `x_ref` = referenční hodnota (etalon) (jednotka veličiny); `e_syst` = odhad systematické chyby z průměru odečtů (jednotka veličiny)
- **Standardní nejistota typu A (nejistota průměru)**: `s(x) = √(∑(x_i − x̄)² / (n − 1));  u_A(x̄) = s(x) / √n` *(jednotky: jednotka měřené veličiny)* — Platí pro n > 1 nezávislých, stejně přesných odečtů za stejných podmínek.
  - *Symboly:* `s(x)` = výběrová směrodatná odchylka odečtů (jednotka veličiny); `x_i` = i-tý odečet (realizovaná hodnota) (jednotka veličiny); `x̄` = aritmetický průměr odečtů (jednotka veličiny); `n` = počet opakovaných měření (bezrozměrné); `u_A(x̄)` = standardní nejistota aritmetického průměru (jednotka veličiny)
- **Nejistota typu B z rozlišení měřidla**: `u_B,res(x) = res / √12 = (res / 2) / √3` *(jednotky: jednotka měřené veličiny)* — Předpokládá rovnoměrné rozdělení chyby odečtu v mezích ±res/2.
  - *Symboly:* `u_B,res(x)` = standardní nejistota z rozlišení (jednotka veličiny); `res` = krok rozlišení při odečtu (dílek nebo 1 digit/LSB) (jednotka veličiny)
- **Nejistota typu B ze specifikace přístroje**: `analog: u_B,spec = ((rozsah · TP) / 100) / √3;  digitální: u_B,spec = (p % z hodnoty + n digitů) / √3` *(jednotky: jednotka měřené veličiny)* — TP je třída přesnosti v % rozsahu; obě meze se dělí √3 (rovnoměrné rozdělení).
  - *Symboly:* `u_B,spec` = standardní nejistota ze specifikace výrobce (jednotka veličiny); `TP` = třída přesnosti analogového přístroje (%); `p` = procentní složka chyby digitálního přístroje (%); `n` = počet digitů (LSB, counts) (bezrozměrné)
- **Kombinovaná standardní nejistota**: `u_c(x) = √(u_A²(x) + u_B²(x))` *(jednotky: jednotka měřené veličiny)* — Slučuje statistické příspěvky typu A a nestatistické příspěvky typu B.
  - *Symboly:* `u_c(x)` = kombinovaná standardní nejistota (jednotka veličiny); `u_A(x)` = standardní nejistota vyhodnocená metodou A (jednotka veličiny); `u_B(x)` = standardní nejistota vyhodnocená metodou B (jednotka veličiny)
- **Gaussův zákon šíření nejistot (nepřímá měření)**: `u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²),  kde A_i = ∂f / ∂x_i` *(jednotky: jednotka výstupní veličiny Y)* — Platí pro nekorelované vstupy; vychází z Taylorovy aproximace 1. řádu.
  - *Symboly:* `u_c(y)` = kombinovaná standardní nejistota odhadu y (jednotka Y); `A_i` = koeficient citlivosti i-tého vstupu (parciální derivace) (jednotka Y / jednotka X_i); `u(x_i)` = standardní nejistota odhadu i-tého vstupu (jednotka X_i)
- **Rozšířená a relativní nejistota**: `U = k · u_c(x);  U_rel = U / |x|  (u_c,rel = u_c / |x|)` *(jednotky: U: jednotka veličiny; U_rel: bezrozměrná nebo %)* — Pro x = 0 relativní nejistotu nedefinujeme; U_rel počítáme ze zaokrouhleného U.
  - *Symboly:* `U` = rozšířená nejistota (jednotka veličiny); `k` = činitel (koeficient) rozšíření (bezrozměrné); `U_rel` = relativní rozšířená nejistota (bezrozměrné / %); `x` = odhad hodnoty měřené veličiny (jednotka veličiny)

### Mnemotechnické pomůcky

- **Nejistota „1–2 bere 2, 3–9 bere 1“ a VŽDY nahoru**: začíná-li zaokrouhlovaná nejistota jedničkou nebo dvojkou, necháš dvě platné číslice; začíná-li trojkou až devítkou, necháš jen jednu – a zaokrouhluješ vždy směrem nahoru.
- **„Rozlišení děl dvanáctkou v odmocnině“**: pro krok `res` platí `u_B,res = res / √12` (protože polovina kroku `res/2` se dělí `√3` a `2·√3 = √12`).
- **„Dělit √n patří k průměru, dělit (n−1) k rozptylu“**: `s(x)` má ve jmenovateli `n − 1`, zatímco nejistota průměru `u_A(x̄)` jej ještě vydělí `√n`.
- **„Pravda vs. Preciznost“**: **Trueness (pravdivost)** hlídá systematickou chybu (střed terče), **Precision (preciznost)** hlídá náhodnou chybu (shluk bodů u sebe).

### Rychlé srovnání

**Rychlé srovnání vyhodnocení nejistot typu A a typu B**

| Kritérium | Vyhodnocení typu A (u_A) | Vyhodnocení typu B (u_B) |
| --- | --- | --- |
| Zdroj informací | Statistická analýza řady opakovaných měření | Kalibrační certifikát, dokumentace výrobce, rozlišení, známé meze, fyzikální podklady |
| Typický výpočet | `u_A(x̄) = s(x) / √n` (`n > 1`) | `U/k`, `Δz_max/k`, `res/√12`, `((rozsah·TP)/100)/√3` |
| Model rozdělení | Výběrová statistika (často normální aproximace při velkém `n`) | Podle zdroje: nejčastěji rovnoměrné (`√3`) nebo normální (`k = 2` či `3`) |
| Co se stane při stejných odečtech | Vyjde nulová (`u_A = 0`) | Zůstává nenulová (např. `u_B,res` z rozlišení, kalibrace) |
| Slučování do kombinované nejistoty | Kvadratický součet `u_c = √(u_A² + u_B²)` | Kvadratický součet všech nekorelovaných složek `√(∑u_B²(z_j))` |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 03a. Nejistoty měření.pdf, s. 2)*

**Jaký je zásadní rozdíl mezi chybou měření a nejistotou měření? Uveďte příklad korekce a vysvětlete, proč po ní nejistota nemizí.**

<details><summary>Nápověda</summary>

Vzpomeňte si na porovnání teploměru s referencí na začátku přednášky.

</details>

<details><summary>Vzorová odpověď</summary>

Chyba měření je konkrétní rozdíl mezi naměřenou a referenční hodnotou (`Δx = x_m − x_ref`), který může být kladný, záporný nebo nulový. Nejistota měření naproti tomu vyjadřuje rozptýlení hodnot, které lze naměřené veličině odůvodněně přisoudit. Například pokud teploměr ukazuje `20,4 °C` při referenční teplotě `20,0 °C`, je chyba `+0,4 °C` a korekce `−0,4 °C`; i po aplikaci korekce však zůstává nejistota, například v důsledku nejistoty samotného referenčního etalonu a rozlišení měřidla.

**Klíčové pojmy:** `chyba měření`, `nejistota měření`, `korekce`, `referenční hodnota`

</details>

### Otázka 2 `[Základ]` *(zdroj: 03a. Nejistoty měření.pdf, s. 8)*

**Porovnejte náhodné, systematické a hrubé chyby a vysvětlete, jakým způsobem jednotlivé druhy chyb v praxi omezujeme nebo řešíme.**

<details><summary>Nápověda</summary>

Zaměřte se na pojmy preciznost, pravdivost, průměrování, kalibraci a zacházení s odlehlými hodnotami.

</details>

<details><summary>Vzorová odpověď</summary>

Náhodné chyby (spojené s precizností) způsobují nepředvídatelné kolísání odečtů při opakování za stejných podmínek; omezujeme je opakováním a průměrováním měření a vyhodnocujeme je metodou typu A. Systematické chyby (spojené s pravdivostí) zůstávají stálé nebo se mění předvídatelně; nelze je odstranit průměrováním, ale odhadujeme je porovnáním s etalonem (`e_syst = x̄ − x_ref`) a omezujeme korekcí, kompenzací či seřízením. Hrubé chyby (odlehlé hodnoty) vznikají např. chybným odečtem či poruchou; podezřelou hodnotu nevyřazujeme automaticky, ale prověříme podmínky měření, případně použijeme statistický test (např. Grubbsův) při splnění předpokladů a každé vyřazení řádně zdůvodníme.

**Klíčové pojmy:** `náhodná chyba`, `systematická chyba`, `hrubá chyba`, `preciznost`, `pravdivost`

</details>

### Otázka 3 `[Základ]` *(zdroj: 03a. Nejistoty měření.pdf, s. 24)*

**Jaký je rozdíl mezi výběrovou směrodatnou odchylkou jednotlivých odečtů `s(x)` a standardní nejistotou aritmetického průměru `u_A(x̄)`?**

<details><summary>Nápověda</summary>

Porovnejte jejich vzorce a fyzikální význam u opakovaných měření.

</details>

<details><summary>Vzorová odpověď</summary>

Výběrová směrodatná odchylka `s(x) = √(∑(x_i − x̄)²/(n − 1))` popisuje, jak moc jsou jednotlivé naměřené odečty rozptýlené kolem svého průměru. Standardní nejistota aritmetického průměru `u_A(x̄) = s(x)/√n` vyjadřuje nejistotu samotného odhadu střední hodnoty (průměru) získaného z `n > 1` nezávislých opakovaných měření. S rostoucím počtem měření `n` tak `u_A(x̄)` klesá úměrně `1/√n`, zatímco `s(x)` konverguje ke skutečné směrodatné odchylce měření.

**Klíčové pojmy:** `směrodatná odchylka`, `nejistota typu A`, `aritmetický průměr`, `počet měření`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 34)*

**Jak vyhodnotíme standardní nejistotu typu B ze specifikace analogového a digitálního měřicího přístroje? Uveďte oba vztahy a význam proměnných.**

<details><summary>Nápověda</summary>

Analogové měřidlo používá třídu přesnosti TP a rozsah, digitální procento z naměřené hodnoty a počet digitů.

</details>

<details><summary>Vzorová odpověď</summary>

U analogového měřicího přístroje udává třída přesnosti `TP` mez chyby v procentech rozsahu přístroje; při předpokladu rovnoměrného rozdělení určíme standardní nejistotu jako `u_B,spec(x) = ((rozsah přístroje · TP)/100) / √3`. U digitálního přístroje udává výrobce mez chyby ve tvaru `p % z naměřené hodnoty + n digitů` (kde `n` je násobek rozlišovací schopnosti – LSB/counts); standardní nejistota pak činí `u_B,spec(x) = (p % z naměřené hodnoty + n digitů) / √3`. V obou případech je mezní chyba vydělena číslem `√3` odpovídajícím rovnoměrnému rozdělení.

**Klíčové pojmy:** `třída přesnosti`, `digitální měřidlo`, `digit (LSB)`, `nejistota typu B`

</details>

### Otázka 5 `[Chyták]` *(zdroj: 03a. Nejistoty měření.pdf, s. 33)*

**Při pěti opakovaných měřeních digitálním měřidlem s rozlišením `0,01 mm` jsme pokaždé odečetli stejnou hodnotu `12,34 mm`. Je standardní nejistota měření nulová? Zdůvodněte.**

<details><summary>Nápověda</summary>

Zamyslete se nad složkami typu A a typu B pro rozlišení měřidla.

</details>

<details><summary>Vzorová odpověď</summary>

Ne, standardní nejistota není nulová. Protože jsou všechny odečty shodné, vyjde sice statistická složka typu A nulová (`u_A = 0`), ale konečné rozlišení měřidla `res = 0,01 mm` stále vnáší zaokrouhlovací nejistotu typu B v mezích `±res/2`. Její velikost určíme pomocí rovnoměrného rozdělení jako `u_B,res = res/√12 ≈ 0,00289 mm` (a navíc mohou přistupovat další složky typu B ze specifikace nebo kalibrace přístroje).

**Klíčové pojmy:** `rozlišení měřidla`, `stejné odečty`, `rovnoměrné rozdělení`, `u_B,res`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 37)*

**Vysvětlete Gaussův zákon šíření nejistot pro nepřímá měření, jeho předpoklady a význam koeficientů citlivosti.**

<details><summary>Nápověda</summary>

Jak souvisí koeficienty citlivosti s derivací modelu a z jaké aproximace vztah vychází?

</details>

<details><summary>Vzorová odpověď</summary>

U nepřímého měření `Y = f(X_1, ..., X_N)` s nekorelovanými vstupními veličinami vypočítáme kombinovanou standardní nejistotu odhadu `y` vztahem `u_c(y) ≈ √(∑_{i=1}^N (A_i · u(x_i))²)`. Koeficient citlivosti `A_i = ∂f / ∂x_i` (parciální derivace vyhodnocená v odhadech `x_i`) vyjadřuje, jak silně se změna či nejistota daného vstupu promítne do výstupní veličiny `y`. Zákon vychází z Taylorovy aproximace prvního řádu, takže pro nelineární modely je výsledek pouze přibližný.

**Klíčové pojmy:** `nepřímé měření`, `zákon šíření nejistot`, `koeficient citlivosti`, `Taylorova aproximace`

</details>

### Otázka 7 `[Chyták]` *(zdroj: 03a. Nejistoty měření.pdf, s. 45)*

**Proč má rozdíl dvou blízkých veličin se stejnou absolutní nejistotou (např. `x = (100 ± 2) Pa` a `y = (96 ± 2) Pa`) tak vysokou relativní nejistotu? Uveďte přesný výpočet z přednášky.**

<details><summary>Nápověda</summary>

Jak se sčítají nejistoty při odčítání a čím se dělí při výpočtu relativní nejistoty?

</details>

<details><summary>Vzorová odpověď</summary>

Pro model `z = x − y` jsou koeficienty citlivosti `A_x = +1` a `A_y = −1`. Proto se absolutní nejistoty vstupů v zákoně šíření nejistot umocní a sečtou: `u_c(z) = √((1·2)² + (−1·2)²) = √8 ≈ 2,9 Pa` (po zaokrouhlení nahoru). Zatímco absolutní nejistota vzrostla na `2,9 Pa`, samotný rozdíl veličin klesl na `z = 100 − 96 = 4 Pa`. Relativní standardní nejistota pak činí `u_c,rel(z) = 2,9 / 4 ≈ 72,5 %`, což ukazuje na zásadní ztrátu relativní přesnosti při odečítání blízkých hodnot.

**Klíčové pojmy:** `rozdíl veličin`, `relativní nejistota`, `koeficient citlivosti`, `kvadratický součet`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 41)*

**Popište pravidla pro správné zaokrouhlování konečné nejistoty a naměřené hodnoty a uveďte postup na příkladu `x̄ = 21,0876212` a `U = 0,0038342`.**

<details><summary>Nápověda</summary>

Rozlišujte, zda je první platná číslice nejistoty 1–2 nebo 3–9, a jakým směrem se nejistota zaokrouhluje.

</details>

<details><summary>Vzorová odpověď</summary>

V mezivýpočtech ponecháváme více číslic a zaokrouhlujeme až konečnou nejistotu, a to vždy směrem nahoru na jednu nebo maximálně dvě platné číslice. Je-li první platná číslice nejistoty `1` nebo `2`, ponecháme dvě platné číslice; je-li `3` až `9`, ponecháme jednu platnou číslici. U hodnoty `U = 0,0038342` je první platná číslice `3`, proto ponecháme jednu platnou číslici a zaokrouhlíme nahoru na `U = 0,004` (tisíciny). Poté zaokrouhlíme odhad hodnoty na stejné desetinné místo (tisíciny), tedy `x̄ = 21,088`, a zapíšeme `21,088 ± 0,004` (s jednotkou a `k`).

**Klíčové pojmy:** `zaokrouhlování nahoru`, `platné číslice`, `desetinné místo`, `mezivýpočty`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 03a. Nejistoty měření.pdf, s. 28)*

**V příkladu z přednášky bylo provedeno 5 měření délky a rozšířená nejistota byla vypočtena pomocí `k = 2`. Proč u takto malého počtu měření nelze volbu `k = 2` automaticky spojovat s 95% pravděpodobností pokrytí?**

<details><summary>Nápověda</summary>

Jak souvisí spolehlivost odhadu rozptýlení hodnot s počtem měření v sérii?

</details>

<details><summary>Vzorová odpověď</summary>

Hodnota `k = 2` odpovídá přibližně 95,5% pokrytí pouze za předpokladu normálního rozdělení se známou směrodatnou odchylkou. Z malé série pouhých 5 měření však rozptýlení hodnot poznáme méně přesně, takže vypočtený odhad standardní nejistoty `u_A` je méně spolehlivý (má vyšší nejistotu odhadu). K určení intervalu s garantovaným 95% pokrytím u malého `n` je proto nutné zohlednit rozdělení odhadu a malý počet měření (např. volbou většího koeficientu dle Studentova t-rozdělení).

**Klíčové pojmy:** `činitel rozšíření k`, `pravděpodobnost pokrytí`, `malý počet měření`, `normální rozdělení`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 03a. Nejistoty měření.pdf, s. 42)*

**Jaký je postup při zápisu výsledku měření s rozšířenou nejistotou a kterých častých chyb v zápisu se musíme vyvarovat?**

<details><summary>Nápověda</summary>

Zkontrolujte závorky, jednotky, rozlišení standardní a rozšířené nejistoty a míchání relativní hodnoty.

</details>

<details><summary>Vzorová odpověď</summary>

Doporučený úplný zápis uvádí odhad i rozšířenou nejistotu ve stejném řádu, se společnou jednotkou za závorkou, činitelem rozšíření `k` a případně přibližným pokrytím, např. `l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %` (případně `l = 2,35 mm ± 0,15 mm`). Častými chybami jsou zápisy bez závorek a jednotky u odhadu (`2,35 ± 0,15 mm`), sčítání rozměrové hodnoty s bezrozměrnou relativní nejistotou (`2,35 mm ± 0,6` bez znaku `%`) nebo opomenutí informace, zda jde o standardní (`u`) či rozšířenou (`U`) nejistotu a s jakým `k`.

**Klíčové pojmy:** `zápis výsledku`, `rozšířená nejistota`, `činitel rozšíření`, `jednotka`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jak je definována chyba měření Δx při porovnání naměřené hodnoty x_m s referenční hodnotou x_ref? *(s. 2)*

- A) Δx = x_m − x_ref
- B) Δx = x_ref − x_m
- C) Δx = |x_m − x_ref| / x_ref
- D) Δx = (x_m + x_ref) / 2

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Δx = x_m − x_ref  
Chyba měření je definována jako rozdíl naměřené a referenční hodnoty Δx = x_m − x_ref; může být kladná, záporná nebo nulová.

</details>

**2. [Základ]** Teploměr naměřil 20,4 °C při referenční teplotě 20,0 °C. Jaká je chyba a jaká korekce výsledku? *(s. 2)*

- A) Chyba −0,4 °C, korekce +0,4 °C
- B) Chyba +0,4 °C, korekce −0,4 °C
- C) Chyba +0,4 °C, korekce +0,4 °C
- D) Chyba 0,4 °C, nejistota je po korekci nulová

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Chyba +0,4 °C, korekce −0,4 °C  
Δx = 20,4 − 20,0 = +0,4 °C; korekce má opačné znaménko (−0,4 °C). I po korekci zůstává nejistota (např. z nejistoty reference).

</details>

**3. [Základ]** Který z následujících jevů patří mezi chyby instalace (nikoli vlastní konstrukce měřidla)? *(s. 6)*

- A) Opotřebení a stárnutí měřidla
- B) Paralaxa při odečtu stupnice ze strany
- C) Nesprávné zapojení, umístění nebo nastavení měřidla při konkrétním měření
- D) Předčasné zaokrouhlení během výpočtu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Nesprávné zapojení, umístění nebo nastavení měřidla při konkrétním měření  
Chyby instalace jsou způsobeny způsobem zapojení, umístění nebo nastavení měřidla při měření, nikoli jeho konstrukcí.

</details>

**4. [Základ]** S jakým metrologickým pojmem souvisejí systematické chyby měření? *(s. 8)*

- A) Preciznost (precision)
- B) Odlehlé hodnoty (outliers)
- C) Rozlišovací schopnost
- D) Pravdivost (trueness)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Pravdivost (trueness)  
Náhodné chyby souvisejí s precizností (precision), systematické chyby s pravdivostí (trueness) a hrubé chyby s odlehlými hodnotami (outliers).

</details>

**5. [Zkouška]** Jaká pravděpodobnost přísluší jednotlivému konkrétnímu bodu P(X = x) u spojité náhodné veličiny? *(s. 14)*

- A) P(X = x) = 0
- B) P(X = x) = f(x)
- C) P(X = x) = 1
- D) P(X = x) = F(x)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) P(X = x) = 0  
U spojité náhodné veličiny je pravděpodobnost jedné konkrétní hodnoty nulová P(X = x) = 0; nenulová je pouze pravděpodobnost intervalu P(a < X ≤ b).

</details>

**6. [Základ]** Kolik procent hodnot normálního rozdělení leží přibližně v intervalu (μ − 2σ, μ + 2σ)? *(s. 17)*

- A) 57,7 %
- B) 95,5 %
- C) 68,3 %
- D) 99,7 %

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 95,5 %  
Pro normální rozdělení pokrývá ±1σ přibližně 68,3 %, ±2σ přibližně 95,5 % a ±3σ přibližně 99,7 % hodnot.

</details>

**7. [Zkouška]** Jaká je směrodatná odchylka σ spojitého rovnoměrného rozdělení na intervalu (μ − a, μ + a)? *(s. 21)*

- A) σ = a / 2
- B) σ = a / √2
- C) σ = a / √3
- D) σ = 2a / √3

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) σ = a / √3  
Směrodatná odchylka rovnoměrného rozdělení na intervalu o poloviční šířce a je σ = (2a)/√12 = a/√3.

</details>

**8. [Zkouška]** Jakou pravděpodobnost má rovnoměrně rozdělená veličina v intervalu (μ − σ, μ + σ)? *(s. 21)*

- A) 68,3 %
- B) 95,5 %
- C) 50,0 %
- D) 57,7 % (≈ 58 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 57,7 % (≈ 58 %)  
Na rozdíl od normálního rozdělení (68,3 %) je u rovnoměrného rozdělení pravděpodobnost odchylky do ±1σ rovna 1/√3 ≈ 57,7 % (≈ 58 %).

</details>

**9. [Zkouška]** Jak vypočteme kombinovanou standardní nejistotu u_c(x) ze složek u_A(x) a u_B(x)? *(s. 23)*

- A) u_c(x) = √(u_A²(x) + u_B²(x))
- B) u_c(x) = u_A(x) + u_B(x)
- C) u_c(x) = (u_A(x) + u_B(x)) / 2
- D) u_c(x) = max(u_A(x), u_B(x))

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) u_c(x) = √(u_A²(x) + u_B²(x))  
Kombinovaná standardní nejistota vzniká kvadratickým sloučením příspěvků typu A a typu B: u_c(x) = √(u_A²(x) + u_B²(x)).

</details>

**10. [Základ]** Jak určíme standardní nejistotu typu B zdroje Z_j, máme-li v kalibračním certifikátu uvedenou rozšířenou nejistotu U a koeficient k? *(s. 31)*

- A) u_B(z_j) = U · k
- B) u_B(z_j) = U / k
- C) u_B(z_j) = U / √12
- D) u_B(z_j) = U / √3

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) u_B(z_j) = U / k  
Protože v certifikátu je uvedena rozšířená nejistota U = k · u_B, získáme standardní nejistotu vydělením činitelem rozšíření: u_B(z_j) = U / k.

</details>

**11. [Zkouška]** Digitální multimetr má na zvoleném rozsahu krok rozlišení res = 0,01 V. Jaká je standardní nejistota typu B z rozlišení u_B,res? *(s. 33)*

- A) 0,01 / 2 = 0,005 V
- B) 0,01 / √3 ≈ 0,00577 V
- C) 0,01 / √12 ≈ 0,00289 V
- D) 0,01 / √2 ≈ 0,00707 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 0,01 / √12 ≈ 0,00289 V  
Chyba rozlišení je v mezích ±res/2 s rovnoměrným rozdělením, proto u_B,res = (res/2)/√3 = res/√12 = 0,01/√12 ≈ 0,00289 V.

</details>

**12. [Zkouška]** Analogový voltmetr s rozsahem 100 V má třídu přesnosti TP = 1,5. Jaká je standardní nejistota typu B ze specifikace přístroje u_B,spec? *(s. 34)*

- A) 1,5 V
- B) 1,5 / 2 = 0,75 V
- C) 1,5 / √12 ≈ 0,433 V
- D) ((100 · 1,5) / 100) / √3 = 1,5 / √3 ≈ 0,866 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) ((100 · 1,5) / 100) / √3 = 1,5 / √3 ≈ 0,866 V  
Mez chyby analogového přístroje je (rozsah · TP) / 100 = 1,5 V; pro standardní nejistotu dělíme √3: 1,5 / √3 ≈ 0,866 V.

</details>

**13. [Chyták]** Jaký je koeficient citlivosti A_d = ∂V / ∂d pro objem koule V(d) = (1/6)·π·d³? *(s. 47)*

- A) (1/2) · π · d²
- B) (1/6) · π · d²
- C) π · d²
- D) (1/3) · π · d³

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) (1/2) · π · d²  
Derivací V(d) = (1/6)·π·d³ podle průměru d dostaneme ∂V/∂d = (3/6)·π·d² = (1/2)·π·d² (jak je použito i v příkladu pingpongového míčku).

</details>

**14. [Základ]** Kolik platných číslic má zápis 0,0100? *(s. 39)*

- A) 2 platné číslice
- B) 3 platné číslice
- C) 4 platné číslice
- D) 5 platných číslic

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 3 platné číslice  
Úvodní nuly (0,0) se nepočítají; začínáme první nenulovou číslicí zleva (1) a koncové nuly za desetinnou čárkou počítáme – celkem tedy 3 platné číslice (1, 0, 0).

</details>

**15. [Zkouška]** Jak správně zaokrouhlíme vypočtenou nejistotu 0,0111 podle pravidel uvedených v přednášce? *(s. 40)*

- A) 0,01
- B) 0,02
- C) 0,012
- D) 0,011

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 0,012  
První platná číslice je 1 (patří do skupiny 1–2), proto ponecháme dvě platné číslice a zaokrouhlíme nahoru: 0,0111 → 0,012.

</details>

**16. [Zkouška]** Jak správně zaokrouhlíme vypočtenou nejistotu 34,1 podle pravidel uvedených v přednášce? *(s. 40)*

- A) 34
- B) 35
- C) 3 × 10¹
- D) 4 × 10¹

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 4 × 10¹  
První platná číslice je 3 (skupina 3–9), proto ponecháme jednu platnou číslici a zaokrouhlíme nahoru: 34,1 → 40 = 4 × 10¹.

</details>

**17. [Chyták]** Který z následujících zápisů výsledku měření je v přednášce označen jako nejednoznačný nebo neúplný? *(s. 42)*

- A) l = 2,35 mm ± 0,6
- B) l = (2,35 ± 0,15) mm, k = 2, P ≈ 95 %
- C) l = 2,35 mm ± 0,15 mm, k = 2
- D) l = 2,35 mm ± 150 μm, k = 2

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) l = 2,35 mm ± 0,6  
Zápis „l = 2,35 mm ± 0,6“ je chybný, protože nelze sčítat délku v mm a bezrozměrnou relativní nejistotu (chybí znak % i údaj o U a k).

</details>

**18. [Zkouška]** V domácí úloze o objemu válečku V = (490,9 ± 0,4) cm³ na kolik desetinných míst musíme dosadit konstantu π, abychom neovlivnili výsledek? *(s. 48)*

- A) stačí 2 desetinná místa (3,14)
- B) minimálně 4 desetinná místa (3,1415)
- C) stačí 3 desetinná místa (3,141)
- D) minimálně 1 desetinné místo (3,1)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) minimálně 4 desetinná místa (3,1415)  
V přednášce je na str. 48 explicitně ukázáno, že při π = 3,14 vyjde 490,6 cm³ a při π = 3,141 vyjde 490,8 cm³; pro neovlivnění výsledku 490,9 cm³ je nutné min. π = 3,1415 (4 desetinná místa).

</details>

**19. [Základ]** Stálou systematickou chybu lze při měření odstranit dostatečně velkým počtem opakování a aritmetickým průměrováním. *(s. 9)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Opakování a průměrování omezuje pouze náhodné kolísání; stálý systematický posun tím nelze odstranit.

</details>

**20. [Chyták]** Nápadně odlehlý odečet (outlier) musíme z datového souboru automaticky vyřadit dříve, než provedeme jakékoliv další vyhodnocení. *(s. 11)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Podezřelé hodnoty nikdy nevyřazujeme automaticky; nejprve prověříme průběh měření a záznamy, protože odlehlá hodnota může zachycovat skutečnou změnu veličiny či podmínek.

</details>

**21. [Základ]** Relativní nejistotu definovanou podílem u_c(x)/|x| nelze pro odhad hodnoty x = 0 definovat. *(s. 29)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Relativní nejistota je bezrozměrný podíl vůči |x|, takže pro x = 0 by docházelo k dělení nulou.

</details>

**22. [Chyták]** Pokud při opakovaných odečtech na digitálním měřidle údaje mírně kolísají, můžeme nejistotu z rozlišení u_B,res vždy automaticky zanedbat. *(s. 33)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Různé odečty ani samotné kolísání displeje nestačí k automatickému vynechání nejistoty z rozlišení; vždy musíme ověřit, zda ji již zachycuje vyhodnocení opakovaných měření nebo specifikace výrobce.

</details>

**23. [Zkouška]** Gaussův zákon šíření nejistot vychází z Taylorovy aproximace prvního řádu a pro nelineární modely měření je přibližný. *(s. 37)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Parciální derivace vyhodnocujeme v odhadech vstupů na základě lineární (1. řád) Taylorovy aproximace, proto je u nelineárních modelů přibližný.

</details>

**24. [Zkouška]** Pokud je zaokrouhlený odhad hodnoty x̄ = 21,8002 a zaokrouhlená nejistota U = 0,004, koncové nuly u hodnoty x̄ zachováme a zapíšeme x = 21,800 ± 0,004. *(s. 41)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Hodnota i nejistota U musí končit na stejném desetinném místě (zde na tisícinách), proto se koncové nuly zachovávají.

</details>

**25. [Základ]** Nepřesný odečet analogové stupnice způsobený pohledem ze strany se označuje jako chyba pozorování zvaná ___. *(s. 7)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** paralaxa  
Paralaxa je typická chyba pozorování při odečtu ručkového či stupnicového měřidla pod nesprávným úhlem pohledu.

</details>

**26. [Zkouška]** Fakt, že součet velkého počtu malých nezávislých náhodných příspěvků lze přibližně popsat normálním rozdělením, vyjadřuje ___ limitní věta. *(s. 17)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** centrální  
Podle centrální limitní věty lze za určitých podmínek součet velkého počtu nezávislých náhodných příspěvků aproximovat normálním (Gaussovým) rozdělením.

</details>

**27. [Zkouška]** Pro určení standardní nejistoty typu B ze známých mezí odchylek ±Δz_j,max s předpokladem rovnoměrného rozdělení dělíme mez odchylky koeficientem k = ___ (zapište jako číslo nebo výraz s odmocninou). *(s. 32)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** √3  
Pro rovnoměrné rozdělení v mezích ±Δz_j,max platí u_B,lim = Δz_j,max / √3 (na rozdíl od k = 2 nebo 3 u normálního rozdělení).

</details>

**28. [Zkouška]** Parciální derivace A_i = ∂f / ∂x_i v Gaussově zákoně šíření nejistot se nazývá ___ citlivosti i-tého vstupu. *(s. 37)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** koeficient  
Veličina A_i = ∂f / ∂x_i se v přednášce nazývá koeficient citlivosti i-tého vstupu.

</details>

**29. [Základ]** Všechny konečné nejistoty měření zaokrouhlujeme podle pravidel v přednášce vždy směrem ___. *(s. 40)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** nahoru  
Konečnou nejistotu zaokrouhlujeme vždy nahoru (konzervativně, abychom nejistotu nepodhodnotili) na 1 nebo max. 2 platné číslice.

</details>

**30. [Chyták]** Zápis 100 000 neumožňuje jednoznačně určit počet platných číslic; chceme-li vyjádřit právě tři platné číslice, zapíšeme hodnotu jako ___ × 10⁵. *(s. 39)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 1,00  
Činitel 10ⁿ počet platných číslic nemění a koncové nuly za desetinnou čárkou se počítají; tři platné číslice proto jednoznačně vyjadřuje zápis 1,00 × 10⁵.

</details>
