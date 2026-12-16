# MT 6 — Operační zesilovače

> **Zdroje:** 06. Operační zesilovače.pdf  
> **Klíčová slova:** operační zesilovač, zpětná vazba, invertující zesilovač, neinvertující zesilovač, integrátor a derivátor, GBW a rychlost přeběhu, CMRR a PSRR, úprava signálu

Operační zesilovač (OZ) je univerzální analogový integrovaný obvod s velmi vysokým diferenčním zesílením, který v měřicí technice slouží především k úpravě slabých signálů ze snímačů před vstupem do A/D převodníku. Záporná zpětná vazba umožňuje nahradit nestálé vlastní zesílení OZ přesně definovaným přenosem daným pouze vnějšími pasivními součástkami. Modul pokrývá princip a idealizovaný model OZ, základní lineární i nelineární zapojení (invertující, neinvertující, sledovač, sčítací, diferenční, komparátor, integrátor, derivátor, logaritmický a další obvody) i klíčové parametry reálných OZ (BW, GBW, SR, offset, šum, CMRR, PSRR) důležité pro jejich volbu v praxi.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Princip, vývoj a zapojení vývodů operačního zesilovače
  - 2. 2. Ideální model OZ, zpětná vazba a pravidla analýzy
  - 3. 3. Základní lineární zapojení: invertující, neinvertující a sledovač
  - 4. 4. Sčítací a diferenční zesilovač, komparátor
  - 5. 5. Integrátor, derivátor, logaritmický a speciální zapojení
  - 6. 6. Frekvenční charakteristika, GBW a rychlost přeběhu (SR)
  - 7. 7. Přesnost, šum, potlačení rušení (CMRR, PSRR) a výběr OZ
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Princip, vývoj a zapojení vývodů operačního zesilovače

- **Původ názvu „operační“**: OZ původně vznikly pro provádění matematických operací v analogových počítačích (sčítání, odčítání, integrace); cestu k elektronickému zesilování otevřela trioda Lee de Foresta (doplnění řídicí mřížky do elektronky v letech 1906–1907).

- **Úloha v měřicím řetězci**: OZ upravuje signál mezi snímačem (např. tenzometrem či termočlánkem s napětím v řádu mV) a A/D převodníkem (např. rozsah 0–5 V) — zajišťuje zesílení, impedanční přizpůsobení, filtraci šumu a posun stejnosměrné úrovně (offset).

- **Historické milníky**: Od elektronkové diody (Fleming 1904) a triody (1906–1907), přes křemíkový PN přechod (Ohl 1940), hrotový tranzistor (Bardeen a Brattain 1947), elektronkový OZ GAP/R K2-W (1953) a integrovaný obvod (Kilby a Noyce 1958–1959) až po klasický integrovaný OZ μA741 / LM741 (1968).

- **Svorky a napájení**: OZ má diferenční vstup — neinvertující svorku (+) s napětím u_+ a invertující svorku (−) s napětím u_−, jediný výstup u_o (typicky max. 20–25 mA) a symetrické napájení ±U_CC (standardně ±15 V nebo ±5 V) vztažené k operační zemi.

- **Zesílení rozdílu napětí a saturace**: Bez zpětné vazby platí u_o = A_o · u_d = A_o · (u_+ − u_−), kde A_o je otevřené napěťové zesílení (např. 10⁵ V/V). Už rozdíl u_d = +10 μV dá na výstupu +1 V; při větším rozdílu (např. u_d = +1000 μV) narazí výstup na saturační meze (např. ±12 V).

- **Vývody LM741 (pouzdro DIP-8)**: Pin 2 = invertující vstup (−), pin 3 = neinvertující vstup (+), pin 6 = výstup, piny 7 a 4 = kladné a záporné napájení, piny 1 a 5 = vyvážení vstupního offsetu, pin 8 = nezapojený (NC).

- **Přehled kategorií OZ**: Univerzální, přesné (malý offset a drift), vysokorychlostní, výkonové, nízkošumové, s nízkou spotřebou, pro vysoké napájecí napětí a rail-to-rail (práce blízko napájecích mezí); jednotlivé skupiny se v reálných součástkách překrývají.

> [!TIP] **Jak číst polaritu výstupu OZ bez zpětné vazby**
> Označení u_d = u_2 − u_1 = u_+ − u_− znamená, že při u_+ > u_− je výstup kladný (+U_sat) a při u_− > u_+ je výstup záporný (−U_sat). Lineární oblast bez zpětné vazby je extrémně úzká (např. pro A_o = 10⁵ a meze ±12 V jen |u_d| < 120 μV).

### 1.2 2. Ideální model OZ, zpětná vazba a pravidla analýzy

- **Šest vlastností ideálního OZ**: Nekonečné zesílení A_o = ∞, nekonečná vstupní impedance Z_in = ∞ Ω (i_+ = i_− = 0 A), nulová výstupní impedance Z_out = 0 Ω, nekonečná šířka pásma BW → ∞ od 0 Hz, nulový vlastní šum (nezhoršuje SNR) a nulový vstupní offset U_io = 0 V.

- **Záporná zpětná vazba (ZZV)**: Vrací část výstupního napětí u_f = β · u_o na vstup takovou polaritou, aby potlačovala vstupní odchylku u_s = u_i − u_f. Výsledkem je stabilní lineární zesílení, vyšší linearita, menší citlivost na změny parametrů OZ a širší frekvenční pásmo.

- **Kladná zpětná vazba (KZV)**: Podporuje vstupní rozdílový signál a zesiluje odchylky od rovnovážného stavu; vede ke ztrátě lineárního režimu, rychlému překlopení do saturace a možnosti kmitání (klopné obvody, oscilátory).

- **Zesílení uzavřené smyčky A_CL**: Z rovnice u_o = A_o · (u_i − β · u_o) plyne A_CL = u_o / u_i = A_o / (1 + β · A_o). Je-li zesílení smyčky β · A_o ≫ 1 (ideálně A_o = ∞), platí A_CL ≈ 1 / β — výsledné zesílení určují pouze vnější pasivní rezistory.

- **Dvě zlatá pravidla analýzy obvodů s ideálním OZ**: V lineárním režimu se stabilní zápornou zpětnou vazbou (mimo saturaci) platí: 1) stejná vstupní napětí u_+ = u_− a 2) nulové vstupní proudy i_+ = i_− = 0 A.

**Porovnání ideálního a reálného operačního zesilovače (str. 12–13, 33)**

| Parametr / Vlastnost | Ideální OZ | Reálný OZ (bipolární / FET) | Dopad na měření v praxi |
| --- | --- | --- | --- |
| Zesílení v otevřené smyčce A_o | ∞ | 10⁴ až 10⁶ | Omezená přesnost při vysokém A_CL |
| Vstupní impedance Z_in | ∞ Ω | 10⁶ Ω (bipolární), 10¹² Ω (FET) | Proudový odběr ze snímačů (klidový proud I_B) |
| Výstupní impedance Z_out | 0 Ω | 10 Ω až 100 Ω | Pokles napětí při malé zátěži R_L |
| Šířka pásma (BW / f_T) | 0 až ∞ Hz | f_T ≈ 1 MHz až 100 MHz | Pokles zesílení s rostoucí frekvencí |
| Napěťová nesymetrie (offset) | 0 V | 0,1 mV až 5 mV (drift cca 20 μV/°C) | Chyba stejnosměrného měření (DC drift) |

> [!IMPORTANT] **Podmínka platnosti pravidla u_+ = u_−**
> Rovnost vstupních napětí u_+ = u_− NEPLATÍ pro každý OZ automaticky! Platí pouze u obvodů se stabilní zápornou zpětnou vazbou v lineárním režimu (mimo saturaci). U komparátoru bez zpětné vazby je mezi vstupy rozdíl napětí a výstup je v saturaci.

### 1.3 3. Základní lineární zapojení: invertující, neinvertující a sledovač

- **Invertující zesilovač**: Vstupní signál u_1 je připojen přes rezistor R_1 na invertující vstup (−), neinvertující vstup (+) je uzemněn a zpětnovazební rezistor R_2 spojuje výstup se svorkou (−). Na invertujícím vstupu vzniká virtuální zem (u_− = u_+ = 0 V).

- **Přenos a impedance invertujícího zapojení**: Z rovnováhy proudů i_1 = u_1 / R_1 = i_2 = −u_o / R_2 plyne A_CL = u_o / u_1 = −R_2 / R_1. Vstupní impedance celého zapojení je Z_in = R_1. Při R_1 = R_2 vzniká invertor (A_CL = −1), fázový posun sinusového signálu je 180°.

- **Neinvertující zesilovač**: Vstup u_1 jde přímo na neinvertující vstup (+), zatímco dělič R_1, R_2 vrací část výstupu na (−): u_− = u_o · R_1 / (R_1 + R_2). Protože u_− = u_+ = u_1, platí A_CL = u_o / u_1 = 1 + R_2 / R_1 (vždy ≥ 1).

- **Vlastnosti neinvertujícího zapojení**: Zachovává polaritu vstupního signálu (fázový rozdíl 0°). Vstupní impedance odpovídá vstupní impedanci samotného OZ (typicky 1 TΩ až 10 TΩ u FET vstupů) a výstupní impedance je velmi malá.

- **Napěťový sledovač**: Získá se z neinvertujícího zesilovače pro R_2 = 0 Ω (zkrat) a R_1 → ∞ (rozpojeno), tedy se 100% zápornou zpětnou vazbou (u_− = u_o). Platí u_o = u_1, A_CL = 1 (0 dB), fázový posun 0°; slouží k impedančnímu oddělení zdroje signálu a zátěže.

**Srovnání tří základních lineárních zapojení OZ (str. 19–22, 26)**

| Zapojení | Zesílení A_CL | Fázový posun | Vstupní impedance Z_in | Hlavní použití |
| --- | --- | --- | --- | --- |
| Invertující zesilovač | −R_2 / R_1 | 180° (obrací polaritu) | R_1 (virtuální zem na −) | Zesílení/útlum s definovaným Z_in, sčítání |
| Neinvertující zesilovač | 1 + R_2 / R_1 | 0° (zachovává polaritu) | Z_in samotného OZ (až TΩ) | Zesílení bez zatížení zdroje signálu |
| Napěťový sledovač | 1 (0 dB) | 0° | Z_in samotného OZ (maximální) | Impedanční oddělení (buffer) |

### 1.4 4. Sčítací a diferenční zesilovač, komparátor

- **Sčítací zesilovač (invertující)**: Proudy z jednotlivých vstupů u_1 až u_N přivedených přes rezistory R_1 až R_N se sečtou ve sčítacím uzlu (virtuální zem) a protékají zpětnovazebním rezistorem R_F: u_o = −R_F · (u_1/R_1 + u_2/R_2 + … + u_N/R_N).

- **Speciální případy a využití sčítacího zapojení**: Pro R_1 = R_2 = … = R_N platí u_o = −(R_F/R_1)·(u_1 + … + u_N), pro R_1 = R_F je u_o = −(u_1 + … + u_N). Virtuální zem brání vzájemnému ovlivnění vstupů; využívá se pro součet signálů, nastavení DC offsetu a D/A převod (vážené rezistory nebo síť R–2R).

- **Diferenční zesilovač**: Zesiluje rozdíl dvou vstupních napětí u_2 a u_1. Obecný vztah z děliče R_3, R_4 na (+) a KZP v uzlu (−) je u_o = (1/R_1) · [((R_1 + R_2)/(R_3 + R_4))·R_4·u_2 − R_2·u_1].

- **Podmínka potlačení souhlasného signálu**: Při splnění podmínky poměrů odporů R_1·R_4 = R_2·R_3 se vztah zjednoduší na u_o = (R_2 / R_1)·(u_2 − u_1) a obvod ideálně potlačuje souhlasnou složku. V praxi závisí potlačení souhlasného rušení hlavně na přesnosti rezistorů; používá se k měření proudu na bočníku, vyhodnocení můstkových snímačů a odečtení reference.

- **Komparátor (OZ bez zpětné vazby)**: Porovnává napětí u_+ a u_− (např. neznámé napětí s referenčním). Pro u_+ > u_− přechází do kladné saturace (+u_sat), pro u_− > u_+ do záporné saturace (−u_sat), přičemž u_sat bývá o několik voltů nižší než napájení. Vyžaduje malou napěťovou/proudovou nesymetrii a velkou rychlost přeběhu.

> [!WARNING] **Pozor na přesnost odporů u diferenčního zesilovače**
> Diferenční zesilovač potlačí souhlasnou rušivou složku ideálně pouze tehdy, platí-li přesně R_1 · R_4 = R_2 · R_3. I malá tolerance rezistorů v běžném zapojení výrazně zhoršuje skutečné CMRR celého obvodu, proto se pro můstky často volí integrovaný přístrojový zesilovač.

### 1.5 5. Integrátor, derivátor, logaritmický a speciální zapojení

- **Integrační zesilovač (invertující)**: Rezistor R na vstupu, kondenzátor C ve zpětné vazbě; proud i_1 = u_1/R nabíjí kondenzátor (i_2 = −C · du_o/dt). Výstupní napětí je u_o(t) = u_o(0) − (1/(R·C)) · ∫_0^t u_1(τ) dτ.

- **Průběhy u ideálního integrátoru**: Obdélníkový vstup → trojúhelníkový výstup (kladný vstup způsobuje pokles výstupu, záporný vstup růst); trojúhelníkový vstup → parabolické (kvadratické) úseky; sinusový vstup → kosinusový výstup (předbíhá vstup o čtvrt periody / 90° bez DC složky). Použití: dual-slope ADC, dolní propusti, měření el. náboje, generátor trojúhelníku.

- **Derivační zesilovač (invertující)**: Kondenzátor C na vstupu (i_1 = C · du_1/dt), rezistor R ve zpětné vazbě (i_2 = −u_o/R). Výstupní napětí je u_o(t) = −R · C · du_1(t)/dt; v praxi pracuje jako filtr typu horní propusť.

- **Průběhy u ideálního derivátoru**: Obdélníkový vstup → Diracovy impulzy na hranách (vzestupná hrana dá záporný impulz, sestupná hrana kladný impulz); trojúhelníkový vstup → obdélníkový výstup; sinusový vstup → záporný kosinus (zpožďuje se za vstupem o čtvrt periody / 90°).

- **Logaritmický zesilovač**: Dioda ve zpětné vazbě převádí velké změny vstupního napětí na menší změny výstupního napětí podle vztahu u_o = −(k·T/e) · ln(u_1 / (R·I_s)). Při stálé teplotě každé desetinásobné zvýšení u_1 sníží u_o o stejnou napěťovou úroveň; obvod funguje jen pro jednu polaritu a vyžaduje teplotní kompenzaci (využití např. u fotodiod).

**Další důležitá zapojení OZ v měřicí technice (str. 32)**

| Zapojení | Hlavní funkce | Typické použití v praxi |
| --- | --- | --- |
| Přístrojový zesilovač | Zesiluje malý rozdíl napětí a potlačuje souhlasné rušení | Měření signálu z tenzometrického můstku |
| Transimpedanční zesilovač | Převádí vstupní proud na výstupní napětí | Vyhodnocení proudu z fotodiody |
| Převodník napětí na proud | Řídí výstupní proud vstupním napětím | Buzení proudové smyčky v měřicí technice |
| Přesný usměrňovač | Usměrňuje i malé signály s kompenzací úbytku na diodě | Měření amplitudy střídavého signálu |
| Aktivní filtr | Propouští nebo potlačuje zvolená frekvenční pásma | Omezení šumu před A/D převodníkem |
| Oscilátor s Wienovým článkem | Vytváří sinusový signál | Testovací signál pro audio obvody |

### 1.6 6. Frekvenční charakteristika, GBW a rychlost přeběhu (SR)

- **Mezní frekvence f_c a šířka pásma BW**: S rostoucí frekvencí zesílení OZ klesá. Na mezní frekvenci f_c klesne velikost napěťového zesílení na cca 70,7 % (−3 dB); šířka pásma je interval od 0 Hz do f_c (BW = f_c). Daleko za f_c charakteristika klesá se sklonem −20 dB/dekádu.

- **Logaritmická osa a decibely**: Logaritmická osa frekvence zobrazuje každou dekádu (1, 10, 100, 1000 kHz) stejně širokou, takže nízké frekvence nezaniknou. Osa v dB vyjadřuje logaritmus poměru (0 dB = 100 %, −3 dB ≈ 70,7 %).

- **Součin zesílení a šířky pásma GBW**: GBW je parametr samotného OZ (v Hz) a pro jednopólový model zůstává přibližně konstantní bez ohledu na nastavené zesílení zapojení: BW = GBW / A_CL (kde A_CL je zesílení v násobcích, ne v dB). Pro GBW = 1 MHz platí při A = 10 (20 dB) BW ≈ 100 kHz a při A = 100 (40 dB) BW ≈ 10 kHz.

- **Tranzitní kmitočet f_T**: Frekvence, na které otevřené zesílení OZ klesne na 1 (0 dB). V jednopólovém modelu platí f_T ≈ GBW.

- **Rychlost přeběhu SR (Slew Rate)**: Nejvyšší dosažitelná rychlost změny výstupního napětí [V/μs]. Doba přeběhu je minimálně ΔU / SR — např. pro skok 10 V při SR = 0,5 V/μs je doba přeběhu nejméně 10 / 0,5 = 20 μs; při rychlejších změnách OZ nestíhá a zkresluje tvar signálu.

> [!IMPORTANT] **Rozdíl mezi BW/GBW a rychlostí přeběhu SR**
> Mezní frekvence f_c, BW a GBW platí pro malé signály v lineárním režimu (kde zesílení s frekvencí klesá o −20 dB/dekádu). Rychlost přeběhu SR naopak limituje velké a rychlé změny výstupního napětí; i když má OZ dostatečné BW pro malý signál, při velké amplitudě může nelineárně zkreslovat vlivem SR.

### 1.7 7. Přesnost, šum, potlačení rušení (CMRR, PSRR) a výběr OZ

- **Vstupní napěťový offset a teplotní drift**: Offset je rozdílové vstupní napětí potřebné k vynulování výstupu. Jednobodová kalibrace odstraní počáteční chybu, ale nekompenzuje teplotní drift offsetu (změnu s teplotou, typicky kolem 20 μV/°C).

- **Šum a zkreslení THD / THD+N**: Napěťová hustota šumu e_n [nV/√Hz], proudová hustota šumu i_n [pA/√Hz] (význam roste s impedancí zdroje), nízkofrekvenční šum 1/f v pásmu 0,1–10 Hz [μV p-p] (klíčový u pomalých měření) a celkový šum [μV RMS]. THD vyjadřuje podíl vyšších harmonických, THD+N zahrnuje i šum.

- **Napěťové rozsahy, proudy a spotřeba**: Vstupní rozsah V_CM [V] udává povolenou společnou úroveň obou vstupů; výstupní rozkmit [V] závisí na napájení a zátěži; I_out [mA] je maximální dodaný/odebraný proud; klidový proud I_q [mA] je vlastní odběr OZ z napájení bez proudu do zátěže.

- **CMRR (Common-Mode Rejection Ratio)**: Schopnost potlačit souhlasný signál u_cm = (u_+ + u_−)/2 vůči rozdílovému signálu u_d = u_+ − u_−. Výstup je u_o = A_o·u_d + A_cm·u_cm, CMRR = A_o / A_cm, v dB pak CMRR_dB = 20·log₁₀(CMRR). Např. CMRR = 80 dB znamená poměr 10 000 a změna u_cm o 1 V vyvolá chybu 100 μV.

- **PSRR (Power Supply Rejection Ratio)**: Udává schopnost OZ potlačit vliv kolísání napájecího napětí na výstupní signál (vyjadřuje se bezrozměrně nebo v dB).

- **Volba OZ pro měřicí techniku**: Pro přesné DC měření volíme nízký offset, drift a 1/f šum; pro rychlé signály dostatečný GBW, SR a krátkou dobu ustálení; pro nezatížení zdroje nízký vstupní klidový proud I_B, nízký proudový šum i_n a nízkou vstupní kapacitu; pro bateriový provoz nízký klidový proud I_Q.

**Katalogové parametry OZ podle měřicí otázky (str. 43)**

| Na co se ptám? | Klíčové parametry v katalogu | Technický význam |
| --- | --- | --- |
| Jak přesně měří? | Offset, teplotní drift, A_o | Stejnosměrná chyba, teplotní změna a přesnost uzavřené smyčky |
| Jak rychle pracuje? | f_c, BW, GBW, rychlost přeběhu SR | BW/GBW popisují malé signály; SR omezuje rychlé velké změny |
| Jak čistý je výstup? | e_n, i_n, šum 1/f, RMS šum, THD, THD+N | Šum limituje rozlišení slabých signálů, THD nelineární zkreslení |
| Jakou zátěž zvládne? | Výstupní rozkmit, I_out, Z_out | Napěťové a proudové meze výstupu a vliv zatížení |
| Jaký signál lze připojit? | V_CM, Z_in, I_B | Přípustná souhlasná úroveň vstupů a proudové zatížení zdroje |
| Jak potlačuje rušení? | CMRR, PSRR | Potlačení souhlasné složky vstupů (CMRR) a zvlnění napájení (PSRR) |
| Jakou má spotřebu? | Klidový proud I_q | Vlastní odběr OZ bez proudu do zátěže |

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- V lineárním provozu se stabilní zápornou zpětnou vazbou platí dvě pravidla ideálního OZ: u_+ = u_− a i_+ = i_− = 0 A.
- Bez zpětné vazby (komparátor) platí u_o = A_o·(u_+ − u_−); i nepatrný rozdíl v desítkách až stovkách μV přivede výstup do saturace ±u_sat.
- Invertující zesilovač má virtuální zem na (−), Z_in = R_1 a A_CL = −R_2/R_1 (fáze 180°); neinvertující má vysoké Z_in a A_CL = 1 + R_2/R_1 (fáze 0°); sledovač má A_CL = 1.
- Diferenční zesilovač potlačuje souhlasnou složku při R_1·R_4 = R_2·R_3 (pak u_o = (R_2/R_1)·(u_2 − u_1)); sčítací zesilovač sčítá vážené proudy do virtuální země.
- Integrátor má C ve zpětné vazbě (u_o = u_o(0) − (1/RC)∫u_1 dt, z obdélníku dělá trojúhelník), derivátor má C na vstupu (u_o = −RC·du_1/dt, z obdélníku dělá impulzy).
- Mezní frekvence f_c odpovídá poklesu zesílení o −3 dB (na 70,7 %), dále klesá o −20 dB/dekádu; pro šířku pásma platí BW = GBW / A_CL.
- Rychlost přeběhu SR [V/μs] omezuje velké rychlé změny (t ≥ ΔU / SR); CMRR = A_o/A_cm a PSRR udávají odolnost vůči souhlasnému rušení a změnám napájení.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Napájecí napětí ±U_CC | **±15 V nebo ±5 V** | Standardní symetrické napájení vzhledem k operační zemi (str. 7) |
| Max. výstupní proud I_out | **typicky 20 až 25 mA** | Běžný integrovaný OZ (str. 7) |
| Otevřené zesílení A_o | **10⁴ až 10⁶ V/V** | U reálných OZ; v příkladech uvažováno např. 10⁵ (str. 9, 33) |
| Vstupní impedance Z_in | **10⁶ Ω (BJT) / 10¹² Ω (FET)** | U neinvertujícího zapojení až 1–10 TΩ (str. 21, 33) |
| Vstupní offset a drift | **0,1–5 mV; 20 μV/°C** | Typické meze reálných OZ (str. 33) |
| Pokles na mezní frekvenci f_c | **−3 dB (≈ 70,7 %)** | Nad f_c sklon poklesu −20 dB/dekádu (str. 34–35) |
| Tranzitní kmitočet f_T | **1 MHz až 100 MHz** | Pokles A_o na 1 (0 dB); v jednopólovém modelu f_T ≈ GBW (str. 33, 36) |
| Pásmo 1/f šumu | **0,1–10 Hz [μV p-p]** | Rozhodující pro pomalá stejnosměrná měření (str. 39) |

### Důležité vzorce

- **Zesílení uzavřené smyčky (záporná ZV)**: `A_CL = u_o / u_i = A_o / (1 + β · A_o) ≈ 1 / β` *(jednotky: bezrozměrné [V/V])* — Přibližný vztah 1/β platí pro β·A_o ≫ 1 (ideálně A_o → ∞).
  - *Symboly:* `A_CL` = zesílení uzavřené smyčky (−); `A_o` = zesílení OZ v otevřené smyčce (−); `β` = zpětnovazební činitel (podíl výstupu) (−)
- **Invertující a neinvertující zesilovač**: `A_CL(inv) = −R_2 / R_1 ;   A_CL(neinv) = 1 + R_2 / R_1` *(jednotky: bezrozměrné [V/V])* — Pro napěťový sledovač R_2 = 0, R_1 → ∞ ⇒ A_CL = 1.
  - *Symboly:* `R_1` = vstupní / uzemněný rezistor děliče (Ω); `R_2` = zpětnovazební rezistor (Ω)
- **Sčítací a diferenční zesilovač**: `u_o = −R_F · Σ(u_k / R_k) ;   u_o = (R_2 / R_1) · (u_2 − u_1) pro R_1·R_4 = R_2·R_3` *(jednotky: V)* — Virtuální zem odděluje vstupy sčítacího zesilovače; rovnost poměrů odporů zajišťuje potlačení souhlasné složky.
  - *Symboly:* `R_F` = zpětnovazební rezistor sčítacího zesilovače (Ω); `u_1, u_2` = vstupní napětí (V); `R_1..R_4` = rezistory diferenčního zesilovače (Ω)
- **Integrační a derivační zesilovač**: `u_o(t) = u_o(0) − (1 / (R·C)) · ∫_0^t u_1(τ) dτ ;   u_o(t) = −R · C · du_1(t)/dt` *(jednotky: V)* — Oba obvody jsou invertující; R·C je časová konstanta.
  - *Symboly:* `R` = odpor rezistoru (Ω); `C` = kapacita kondenzátoru (F); `u_1` = vstupní napětí (V)
- **Šířka pásma zapojení (GBW) a doba přeběhu**: `BW = GBW / A_CL ;   t_přeběhu ≥ ΔU / SR` *(jednotky: BW [Hz], t [μs])* — A_CL se dosazuje v násobcích (ne v dB); SR v [V/μs] omezuje velké změny ΔU.
  - *Symboly:* `GBW` = součin zesílení a šířky pásma OZ (Hz); `A_CL` = zesílení zapojení v násobcích (−); `SR` = rychlost přeběhu (Slew Rate) (V/μs)
- **Činitel potlačení souhlasného signálu CMRR**: `CMRR = A_o / A_cm ;   CMRR_dB = 20 · log₁₀(CMRR)` *(jednotky: − nebo dB)* — Výstup u_o = A_o·u_d + A_cm·u_cm, kde u_cm = (u_+ + u_−)/2.
  - *Symboly:* `A_o` = rozdílové zesílení bez ZV (−); `A_cm` = souhlasné zesílení (−); `u_cm` = souhlasné napětí na vstupech (V)

### Mnemotechnické pomůcky

- **Inverze = R2/R1 se znaménkem mínus; Neinverze = 1 + R2/R1**: Neinvertující zesilovač má vždy jedničku navíc, takže nikdy nemůže zesilovat méně než 1×.
- **Integrátor má C nahoře (ve zpětné vazbě), derivátor C na vstupu**: C na vstupu blokuje stejnosměrnou složku a propouští jen změny → derivuje!
- **GBW je konstanta pro malé signály, SR je strop rychlosti pro velké skoky**: Chcete-li 10× větší zesílení, šířka pásma BW klesne 10×.
- **Piny LM741 (2-3-6)**: 2 = (−), 3 = (+), 6 = výstup, 4 = −U_CC, 7 = +U_CC (čím vyšší pin napájení, tím kladnější napětí: 7 > 4).

### Rychlé srovnání

**Rychlé srovnání integrátoru a derivátoru (str. 27–30)**

| Vlastnost | Integrační zesilovač | Derivační zesilovač |
| --- | --- | --- |
| Umístění prvků | R na vstupu, C ve zpětné vazbě | C na vstupu, R ve zpětné vazbě |
| Matematický vztah | u_o(t) = u_o(0) − (1/RC)∫u_1(τ)dτ | u_o(t) = −R·C·du_1(t)/dt |
| Obdélníkový vstup | Trojúhelníkový výstup | Impulzy na hranách (Diracovy) |
| Trojúhelníkový vstup | Parabolické úseky | Obdélníkový výstup |
| Sinusový vstup | Kosinus (předbíhá o 90°) | Záporný kosinus (zpožďuje se o 90°) |
| Chování jako filtr | Dolní propusť | Horní propusť |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 06. Operační zesilovače.pdf, s. 12)*

**Vyjmenujte šest vlastností ideálního operačního zesilovače a vysvětlete, jak z nich plynou dvě pravidla pro analýzu lineárních obvodů se zpětnou vazbou.**

<details><summary>Nápověda</summary>

Zaměřte se na A_o, Z_in, Z_out, BW, šum, U_io a na důsledky nekonečného A_o a Z_in.

</details>

<details><summary>Vzorová odpověď</summary>

Ideální OZ má nekonečné otevřené zesílení (A_o = ∞), nekonečnou vstupní impedanci (Z_in = ∞ Ω), nulovou výstupní impedanci (Z_out = 0 Ω), nekonečnou šířku pásma od 0 Hz (BW → ∞), nulový vlastní šum a nulový vstupní offset (U_io = 0 V). V lineárním režimu se stabilní zápornou zpětnou vazbou (mimo saturaci) zajišťuje nekonečné zesílení nulový rozdíl vstupních napětí, tedy první pravidlo u_+ = u_−. Nekonečná vstupní impedance zároveň zaručuje, že do vstupů neteče žádný proud, což dává druhé pravidlo i_+ = i_− = 0 A.

**Klíčové pojmy:** `ideální OZ`, `nekonečné zesílení`, `nekonečná vstupní impedance`, `u_+ = u_−`, `i_+ = i_− = 0`

</details>

### Otázka 2 `[Základ]` *(zdroj: 06. Operační zesilovače.pdf, s. 14)*

**Jaký je principální rozdíl mezi zápornou a kladnou zpětnou vazbou u operačního zesilovače a kde se jednotlivé typy vazby používají?**

<details><summary>Nápověda</summary>

Porovnejte polaritu vraceného signálu, stabilitu, linearitu a typické aplikace.

</details>

<details><summary>Vzorová odpověď</summary>

Záporná zpětná vazba vrací část výstupního signálu na vstup s polaritou, která potlačuje vstupní rozdílový signál. Důsledkem je stabilní činnost v lineárním režimu, přesně definované zesílení určené vnějšími součástkami, vyšší linearita, menší citlivost na změny parametrů OZ a větší šířka pásma; využívá se u lineárních zesilovačů. Kladná zpětná vazba naopak podporuje rozdílový signál a zesiluje odchylky od rovnováhy, což vede ke ztrátě lineárního režimu, rychlému překlopení do saturace a možnosti vzniku kmitání; využívá se u klopných obvodů a oscilátorů.

**Klíčové pojmy:** `záporná zpětná vazba`, `kladná zpětná vazba`, `linearita`, `saturace`, `klopné obvody`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 06. Operační zesilovače.pdf, s. 16)*

**Odvoďte vztah pro zesílení uzavřené smyčky A_CL ze základního blokového schématu se zpětnovazebním členem β a vysvětlete, proč při β·A_o ≫ 1 nezávisí zesílení téměř na vlastním A_o.**

<details><summary>Nápověda</summary>

Vyjděte z rovnic u_f = β·u_o, u_s = u_i − u_f a u_o = A_o·u_s.

</details>

<details><summary>Vzorová odpověď</summary>

V blokovém schématu záporné zpětné vazby platí u_f = β·u_o, odchylka je u_s = u_i − u_f a výstup u_o = A_o·u_s = A_o·(u_i − β·u_o). Po úpravě dostaneme u_o·(1 + β·A_o) = A_o·u_i, z čehož plyne zesílení uzavřené smyčky A_CL = u_o/u_i = A_o / (1 + β·A_o) = 1 / (1/A_o + β). Pokud je zesílení smyčky β·A_o ≫ 1 (ideálně A_o → ∞), člen 1/A_o je zanedbatelně malý a platí A_CL ≈ 1/β. Například pro β = 0,1 se A_CL mění jen z 9,9010 na 9,9999 při změně A_o z 10³ na 10⁶.

**Klíčové pojmy:** `A_CL`, `zpětnovazební činitel β`, `zesílení smyčky`, `otevřené zesílení A_o`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 06. Operační zesilovače.pdf, s. 19)*

**Porovnejte invertující zesilovač, neinvertující zesilovač a napěťový sledovač z hlediska zapojení, napěťového zesílení, fázového posunu a vstupní impedance.**

<details><summary>Nápověda</summary>

Uveďte vzorce pro A_CL a objasněte pojem virtuální zem.

</details>

<details><summary>Vzorová odpověď</summary>

Invertující zesilovač přivádí vstup přes R_1 na svorku (−), (+) je uzemněna (na (−) vzniká virtuální zem u_− = 0 V), takže A_CL = −R_2/R_1, fázový posun je 180° a vstupní impedance je rovna Z_in = R_1. Neinvertující zesilovač přivádí vstup přímo na svorku (+), na (−) je dělič R_1, R_2, proto má A_CL = 1 + R_2/R_1, fázový posun 0° a velmi vysokou vstupní impedanci samotného OZ (1 TΩ až 10 TΩ u FET). Napěťový sledovač je speciální případ neinvertujícího zapojení pro R_2 = 0 Ω a R_1 → ∞ (100% ZV), kde A_CL = 1 (0 dB), fázový posun je 0° a slouží k impedančnímu oddělení.

**Klíčové pojmy:** `virtuální zem`, `invertující zesilovač`, `neinvertující zesilovač`, `napěťový sledovač`, `vstupní impedance`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 06. Operační zesilovače.pdf, s. 24)*

**Vysvětlete funkci diferenčního zesilovače, uveďte podmínku pro dokonalé potlačení souhlasné složky a zmiňte jeho hlavní praktické omezení.**

<details><summary>Nápověda</summary>

Vycházejte z poměrů rezistorů R_1 až R_4 a aplikací v měřicí technice.

</details>

<details><summary>Vzorová odpověď</summary>

Diferenční zesilovač zesiluje rozdíl dvou vstupních napětí u_2 a u_1 pomocí vstupního děliče R_3, R_4 na neinvertujícím vstupu a zpětné vazby R_1, R_2 na invertujícím vstupu. Při splnění podmínky poměrů odporů R_1·R_4 = R_2·R_3 (tj. R_2/R_1 = R_4/R_3) platí zjednodušený vztah u_o = (R_2/R_1)·(u_2 − u_1) a souhlasná složka se ideálně odečte na nulu. V praxi však potlačení souhlasného rušení kriticky závisí na přesnosti a teplotní stabilitě použitých rezistorů. Používá se například pro měření proudu na bočníku, vyhodnocení můstkových snímačů nebo odečtení referenčního napětí.

**Klíčové pojmy:** `diferenční zesilovač`, `R_1·R_4 = R_2·R_3`, `souhlasná složka`, `bočník`, `tolerance rezistorů`

</details>

### Otázka 6 `[Základ]` *(zdroj: 06. Operační zesilovače.pdf, s. 25)*

**Jak pracuje OZ v roli komparátoru a proč u něj neplatí pravidlo u_+ = u_−?**

<details><summary>Nápověda</summary>

Všimněte si nepřítomnosti zpětné vazby a saturačních stavů výstupu.

</details>

<details><summary>Vzorová odpověď</summary>

Komparátor využívá OZ bez zpětné vazby k porovnání napětí na neinvertujícím (+) a invertujícím (−) vstupu (např. měřeného napětí s referenčním). Protože chybí záporná zpětná vazba, nepracuje obvod v lineárním režimu a pravidlo u_+ = u_− zde neplatí; výstup se okamžitě překlápí do jedné ze saturací podle polarity rozdílu vstupů (u_+ > u_− ⇒ +u_sat, u_− > u_+ ⇒ −u_sat). Od OZ v roli komparátoru vyžadujeme malou napěťovou i proudovou nesymetrii a velkou rychlost přeběhu.

**Klíčové pojmy:** `komparátor`, `bez zpětné vazby`, `saturace`, `referenční napětí`, `rychlost přeběhu`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 06. Operační zesilovače.pdf, s. 28)*

**Popište zapojení a chování ideálního invertujícího integrátoru a derivátoru při buzení obdélníkovým, trojúhelníkovým a sinusovým signálem.**

<details><summary>Nápověda</summary>

Sledujte, kde leží R a C, jaký je fázový posun u sinu a jaké tvary vznikají.

</details>

<details><summary>Vzorová odpověď</summary>

Integrátor má rezistor R na vstupu a kondenzátor C ve zpětné vazbě, takže u_o(t) = u_o(0) − (1/(R·C))·∫_0^t u_1(τ) dτ (dolní propusť). Obdélníkový vstup převádí na trojúhelník, trojúhelníkový na parabolické úseky a sinusový na kosinus (výstup bez DC složky předbíhá vstup o 90°). Derivátor má naopak kondenzátor C na vstupu a rezistor R ve zpětné vazbě, tedy u_o(t) = −R·C·du_1(t)/dt (horní propusť). Obdélníkový vstup vytváří na hranách Diracovy impulzy (vzestupná hrana záporný, sestupná kladný impulz), trojúhelníkový vstup dává obdélník a sinusový vstup záporný kosinus (zpoždění o 90°).

**Klíčové pojmy:** `integrátor`, `derivátor`, `dolní a horní propusť`, `fázový posun 90°`, `Diracovy impulzy`

</details>

### Otázka 8 `[Chyták]` *(zdroj: 06. Operační zesilovače.pdf, s. 36)*

**Vysvětlete rozdíl mezi parametry BW, GBW a f_T a vypočítejte šířku pásma zapojení s GBW = 1 MHz při nastaveném zesílení A_CL = 40 dB.**

<details><summary>Nápověda</summary>

Nezapomeňte převést dB na bezrozměrný poměr napětí před dosazením do vzorce BW = GBW / A_CL.

</details>

<details><summary>Vzorová odpověď</summary>

GBW (Gain-Bandwidth Product) je konstantní parametr samotného OZ udávající součin zesílení a šířky pásma [Hz], přičemž v jednopólovém modelu se přibližně rovná tranzitnímu kmitočtu f_T, na němž otevřené zesílení klesne na 1 (0 dB). BW je naproti tomu šířka pásma konkrétního zapojení (od 0 Hz po pokles zesílení o −3 dB) a závisí na nastaveném zesílení podle vztahu BW = GBW / A_CL. Zesílení 40 dB odpovídá napěťovému poměru A_CL = 10^(40/20) = 100 (nikoliv 40!), takže šířka pásma bude BW = 1 MHz / 100 = 10 kHz.

**Klíčové pojmy:** `GBW`, `BW`, `tranzitní kmitočet f_T`, `pokles −3 dB`, `převod dB`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 06. Operační zesilovače.pdf, s. 37)*

**Proč nestačí pro věrné přenesení velkého rychlého skokového signálu pouze vysoká šířka pásma BW? Uveďte konkrétní výpočet pro skok 10 V a SR = 0,5 V/μs.**

<details><summary>Nápověda</summary>

Rozlište omezení pro malé signály (BW) a velkosignálové omezení rychlosti změny výstupu (SR).

</details>

<details><summary>Vzorová odpověď</summary>

Šířka pásma BW (a GBW) charakterizuje chování OZ pouze pro malé signály v lineárním režimu. Při velkých a rychlých změnách výstupního napětí narazí OZ na nelineární omezení dané rychlostí přeběhu SR (Slew Rate), která vyjadřuje maximální změnu výstupního napětí za jednotku času [V/μs]. Minimální doba přeběhu je t ≥ ΔU / SR; pro skok 10 V a SR = 0,5 V/μs trvá náběh nejméně 10 / 0,5 = 20 μs, přičemž při požadavku na rychlejší změnu OZ nestíhá a signál zkresluje.

**Klíčové pojmy:** `rychlost přeběhu SR`, `Slew Rate`, `doba přeběhu`, `malé signály`, `zkreslení signálu`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 06. Operační zesilovače.pdf, s. 42)*

**Definujte parametr CMRR, uveďte jeho vztah v bezrozměrném tvaru i v decibelech a vysvětlete, jaká kritéria sledujeme při výběru OZ pro přesné stejnosměrné měření ze snímače s velkým vnitřním odporem.**

<details><summary>Nápověda</summary>

Spojte výpočet CMRR z A_o a A_cm s volbou parametrů offset, drift, I_B a šum.

</details>

<details><summary>Vzorová odpověď</summary>

CMRR (Common-Mode Rejection Ratio) je činitel potlačení souhlasného napětí u_cm = (u_+ + u_−)/2, definovaný jako poměr rozdílového a souhlasného zesílení CMRR = A_o / A_cm, v decibelech CMRR_dB = 20·log₁₀(CMRR). Např. CMRR = 80 dB (10 000) znamená, že změna souhlasného napětí o 1 V vyvolá chybu 100 μV. Pro přesné stejnosměrné měření ze snímače s velkým vnitřním odporem musíme zvolit OZ s nízkým vstupním napěťovým offsetem, nízkým teplotním driftem (jednobodová kalibrace drift neodstraní), nízkým šumem v pásmu 1/f (0,1–10 Hz) a především s velmi nízkým vstupním klidovým proudem I_B a proudovým šumem i_n.

**Klíčové pojmy:** `CMRR`, `teplotní drift`, `vstupní klidový proud I_B`, `šum 1/f`, `proudový šum i_n`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Proč se těmto obvodům historicky říká „operační“ zesilovače? *(s. 3)*

- A) Původně prováděly matematické operace v analogových počítačích (sčítání, odčítání, integraci)
- B) Pracují výhradně jako logické operátory v číslicových obvodech
- C) Vyžadují ruční operaci vyvážení před každým měřením
- D) Byly vyvinuty výhradně pro operační paměti prvních počítačů

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Původně prováděly matematické operace v analogových počítačích (sčítání, odčítání, integraci)  
Název pochází z využití v analogových počítačích, kde prováděly matematické operace jako sčítání, odčítání nebo integraci.

</details>

**2. [Základ]** Jaké čtyři úlohy plní operační zesilovač při úpravě signálu mezi snímačem a A/D převodníkem? *(s. 4)*

- A) Pouze usměrnění střídavého proudu, modulaci, vzorkování a kvantování
- B) Galvanické oddělení transformátorem, násobení kmitočtu a digitální kódování
- C) Generování hodinového signálu, převod na PWM a ukládání do paměti
- D) Zesílení slabého signálu, impedanční přizpůsobení, filtraci šumu a posun stejnosměrné úrovně (offsetu)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Zesílení slabého signálu, impedanční přizpůsobení, filtraci šumu a posun stejnosměrné úrovně (offsetu)  
V měřicím řetězci OZ zesiluje slabý signál (mV → volty pro ADC), zajišťuje impedanční přizpůsobení, filtruje šum a posouvá DC úroveň.

</details>

**3. [Základ]** Který vývod integrovaného OZ LM741 (v pouzdře DIP-8) slouží jako výstup a které piny jako neinvertující (+) a invertující (−) vstup? *(s. 8)*

- A) Pin 6 je výstup, pin 3 je neinvertující vstup (+) a pin 2 je invertující vstup (−)
- B) Pin 1 je výstup, pin 2 je neinvertující vstup (+) a pin 3 je invertující vstup (−)
- C) Pin 6 je výstup, pin 2 je neinvertující vstup (+) a pin 3 je invertující vstup (−)
- D) Pin 8 je výstup, pin 7 je neinvertující vstup (+) a pin 4 je invertující vstup (−)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Pin 6 je výstup, pin 3 je neinvertující vstup (+) a pin 2 je invertující vstup (−)  
U klasického LM741 v DIP-8 je pin 2 invertující vstup (−), pin 3 neinvertující vstup (+), pin 6 výstup, piny 7/4 napájení, 1/5 vyvážení offsetu a pin 8 nezapojený (NC).

</details>

**4. [Zkouška]** OZ bez zpětné vazby má otevřené zesílení A_o = 10⁵ V/V a meze výstupu ±12 V. Jaké bude výstupní napětí u_o pro vstupní napětí u_1(−) = 50 μV a u_2(+) = 60 μV? *(s. 9)*

- A) +12 V (kladná saturace)
- B) +1 V
- C) −1 V
- D) +10 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) +1 V  
Rozdílové napětí je u_d = u_2 − u_1 = 60 μV − 50 μV = +10 μV. Výstupní napětí je u_o = A_o · u_d = 10⁵ · 10·10⁻⁶ = +1 V, což leží v lineární oblasti (±12 V).

</details>

**5. [Zkouška]** Jaká je hodnota výstupní impedance Z_out a vstupního napěťového offsetu U_io u ideálního operačního zesilovače? *(s. 12)*

- A) Z_out = ∞ Ω, U_io = 0 V
- B) Z_out = 50 Ω, U_io = 1 mV
- C) Z_out = 0 Ω, U_io = 0 V
- D) Z_out = 0 Ω, U_io = ∞ V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Z_out = 0 Ω, U_io = 0 V  
Ideální OZ se chová jako ideální řízený zdroj napětí (Z_out = 0 Ω) a má nulovou vstupní napěťovou nesymetrii (U_io = 0 V).

</details>

**6. [Zkouška]** U zesilovače se zápornou zpětnou vazbou vracíme desetinu výstupního napětí (β = 0,1). Jaké bude přibližné zesílení uzavřené smyčky A_CL při velmi velkém vlastním zesílení A_o (β·A_o ≫ 1)? *(s. 17)*

- A) 0,1
- B) 1
- C) 100
- D) 10

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) 10  
Při β·A_o ≫ 1 platí A_CL ≈ 1 / β = 1 / 0,1 = 10.

</details>

**7. [Základ]** Jakou vstupní impedanci Z_in má ideální invertující zesilovač se vstupním rezistorem R_1 a zpětnovazebním rezistorem R_2? *(s. 19)*

- A) R_1 + R_2
- B) R_2
- C) ∞ Ω (nekonečnou)
- D) R_1

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) R_1  
Protože na invertujícím vstupu (−) vzniká virtuální zem (u_− = u_+ = 0 V), vidí vstupní zdroj napětí u_1 pouze odpor R_1 připojený k virtuální zemi: Z_in = R_1.

</details>

**8. [Zkouška]** Neinvertující zesilovač má zapojené rezistory R_1 = 2 kΩ (od invertujícího vstupu k zemi) a R_2 = 8 kΩ (zpětnovazební). Jaké je jeho napěťové zesílení A_CL? *(s. 21)*

- A) −4
- B) +4
- C) +5
- D) +0,25

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) +5  
Pro neinvertující zesilovač platí A_CL = 1 + R_2 / R_1 = 1 + 8 kΩ / 2 kΩ = 1 + 4 = +5.

</details>

**9. [Chyták]** Chcete ze signálu vytvořit zesilovač s jednotkovým zesílením, fázovým posunem 0° a maximální vstupní impedancí. Jaké hodnoty R_1 a R_2 zvolíte v neinvertujícím zapojení, abyste získali napěťový sledovač? *(s. 26)*

- A) R_2 = ∞ (rozpojeno) a R_1 = 0 Ω (zkrat)
- B) R_2 = 0 Ω (zkrat) a R_1 → ∞ (rozpojeno)
- C) R_1 = R_2 = 10 kΩ
- D) R_2 = 10 kΩ a R_1 = 0 Ω (zkrat)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) R_2 = 0 Ω (zkrat) a R_1 → ∞ (rozpojeno)  
V neinvertujícím zapojení A_CL = 1 + R_2/R_1 získáme A_CL = 1 zkratováním R_2 (R_2 = 0 Ω) a rozpojením R_1 (R_1 → ∞), čímž vznikne 100% záporná zpětná vazba.

</details>

**10. [Zkouška]** Proč se ve sčítacím invertujícím zesilovači jednotlivé napěťové vstupy vzájemně neovlivňují? *(s. 23)*

- A) Díky virtuální zemi na invertujícím vstupu (−), který má u ideálního OZ nulový potenciál
- B) Protože každý vstup je galvanicky oddělen optočlenem
- C) Protože vstupy jsou připojeny na neinvertující vstup (+), kde je nekonečný odpor
- D) Protože kondenzátor ve zpětné vazbě odděluje stejnosměrné složky

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Díky virtuální zemi na invertujícím vstupu (−), který má u ideálního OZ nulový potenciál  
Sčítací uzel na svorce (−) je na potenciálu virtuální země (0 V), takže proud každého vstupu i_k = u_k/R_k závisí jen na jeho vlastním napětí a odporu.

</details>

**11. [Zkouška]** Jaká podmínka musí platit pro rezistory diferenčního zesilovače, aby ideálně potlačoval souhlasnou složku a platilo u_o = (R_2/R_1)·(u_2 − u_1)? *(s. 24)*

- A) R_1 + R_2 = R_3 + R_4
- B) R_1 · R_2 = R_3 · R_4
- C) R_1 · R_4 = R_2 · R_3
- D) R_1 = R_2 = R_3 ≠ R_4

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) R_1 · R_4 = R_2 · R_3  
Souhlasná složka se vyruší právě tehdy, jsou-li poměry odporů shodné: R_2/R_1 = R_4/R_3, tedy R_1 · R_4 = R_2 · R_3.

</details>

**12. [Základ]** Jaký průběh výstupního napětí dostaneme na ideálním invertujícím integrátoru, přivedeme-li na vstup obdélníkový signál? *(s. 28)*

- A) Diracovy impulzy na hranách
- B) Trojúhelníkový signál
- C) Parabolický signál
- D) Obdélníkový signál posunutý o 180°

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Trojúhelníkový signál  
Integrací konstantního kladného napětí výstup lineárně klesá a při záporném vstupu lineárně roste — z obdélníku tak vzniká trojúhelníkový průběh.

</details>

**13. [Chyták]** Co se objeví na výstupu ideálního invertujícího derivačního zesilovače při vzestupné (náběžné) hraně vstupního obdélníkového signálu? *(s. 30)*

- A) Kladný Diracův impulz
- B) Záporný Diracův impulz
- C) Lineárně rostoucí rampa
- D) Nulové napětí, protože derivace skoku je nula

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Záporný Diracův impulz  
Pro derivátor platí u_o = −R·C·du_1/dt. Na vzestupné hraně je du_1/dt → +∞, takže zásluhou inverzního znaménka mínus vznikne záporný impulz (na sestupné hraně naopak kladný).

</details>

**14. [Zkouška]** Které zapojení OZ je nejvhodnější pro převod proudu z fotodiody na výstupní napětí? *(s. 32)*

- A) Převodník napětí na proud
- B) Napěťový sledovač
- C) Transimpedanční zesilovač
- D) Oscilátor s Wienovým článkem

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Transimpedanční zesilovač  
Transimpedanční zesilovač převádí vstupní proud na výstupní napětí a používá se typicky k vyhodnocení proudu z fotodiody.

</details>

**15. [Zkouška]** Jaký je sklon poklesu amplitudové frekvenční charakteristiky jednopólového modelu OZ daleko za mezní frekvencí f_c? *(s. 35)*

- A) −3 dB / dekádu
- B) −6 dB / dekádu
- C) −40 dB / dekádu
- D) −20 dB / dekádu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) −20 dB / dekádu  
Na mezní frekvenci f_c je pokles −3 dB (≈ 70,7 %) a daleko za f_c charakteristika klesá se sklonem −20 dB/dekádu.

</details>

**16. [Zkouška]** Operační zesilovač má GBW = 2 MHz. Jaká bude přibližná šířka pásma BW neinvertujícího zapojení se zesílením A_CL = 20? *(s. 36)*

- A) 40 MHz
- B) 100 kHz
- C) 10 kHz
- D) 2 MHz

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 100 kHz  
V jednopólovém modelu platí BW = GBW / A_CL = 2 MHz / 20 = 100 kHz.

</details>

**17. [Chyták]** Proč nestačí jednobodová kalibrace nuly k dlouhodobému odstranění chyby způsobené vstupním napěťovým offsetem OZ? *(s. 38)*

- A) Protože jednobodová kalibrace nekompenzuje teplotní drift offsetu při změně teploty
- B) Protože vstupní offset se mění náhodně pouze podle frekvence 1/f
- C) Protože po kalibraci vzroste klidový proud I_q na dvojnásobek
- D) Protože výstupní impedance OZ po kalibraci stoupne na 1 MΩ

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Protože jednobodová kalibrace nekompenzuje teplotní drift offsetu při změně teploty  
Jednobodová kalibrace odstraní pouze počáteční chybu při dané teplotě, ale nedokáže kompenzovat změny offsetu s teplotou (teplotní drift).

</details>

**18. [Zkouška]** Jaký parametr katalogu OZ udává schopnost obvodu potlačit vliv změn napájecího napětí na výstup? *(s. 41)*

- A) CMRR
- B) THD+N
- C) PSRR
- D) V_CM

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) PSRR  
PSRR (Power Supply Rejection Ratio) udává, jak dobře OZ potlačuje změny napájecího napětí na výstupu. CMRR potlačuje souhlasný signál na vstupech.

</details>

**19. [Základ]** Pravidlo ideálního OZ u_+ = u_− platí i u komparátoru zapojeného bez zpětné vazby. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Pravidlo u_+ = u_− platí pouze při stabilní záporné zpětné vazbě v lineárním režimu (mimo saturaci). Komparátor pracuje bez zpětné vazby a jeho výstup přechází do saturace.

</details>

**20. [Základ]** U invertujícího zesilovače se sinusovým signálem odpovídá obrácení polarity fázovému rozdílu 180° mezi výstupem a vstupem. *(s. 20)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
V lineárním režimu je A_CL < 0 (u_o(t) = A_CL·u_1(t)), což u sinusového průběhu odpovídá přesně fázovému posunu 180°.

</details>

**21. [Zkouška]** Logaritmický zesilovač se základní diodou ve zpětné vazbě pracuje spolehlivě pro obě polarity vstupního napětí bez potřeby teplotní kompenzace. *(s. 31)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Základní logaritmický obvod pracuje jen pro jednu polaritu vstupu a v rovnici výstupu vystupuje absolutní teplota T (k·T/e), takže přesnost vyžaduje teplotní kompenzaci.

</details>

**22. [Zkouška]** Čím vyšší zesílení uzavřené smyčky A_CL nastavíme u reálného OZ se zápornou zpětnou vazbou, tím užší bude výsledná šířka pásma BW. *(s. 36)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pro jednopólový model platí BW = GBW / A_CL při přibližně konstantním GBW, takže zvýšení zesílení A_CL přímo snižuje mezní frekvenci f_c = BW.

</details>

**23. [Chyták]** Klidový proud I_q operačního zesilovače zahrnuje i proud dodávaný z výstupu OZ do připojené zátěže. *(s. 40)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Klidový proud I_q (quiescent current) představuje vlastní odběr OZ z napájení bez proudu dodávaného do výstupní zátěže. Odběr zátěže se musí započítat zvlášť.

</details>

**24. [Zkouška]** Význam proudové hustoty šumu i_n [pA/√Hz] při měření roste se zvyšující se impedancí zdroje signálu. *(s. 39)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Šumový proud i_n protékající velkou impedancí zdroje signálu vyvolává větší rušivé šumové napětí (podle Ohmova zákona u_n = i_n · Z_zdroje).

</details>

**25. [Základ]** U ideálního invertujícího zesilovače se zpětnovazebním rezistorem připojeným na uzemněný neinvertující uzel (+) vzniká na invertujícím vstupu (−) tzv. ___ zem. *(s. 19)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** virtuální  
Protože u_+ = 0 V a OZ udržuje u_− = u_+, má invertující vstup nulové napětí, přestože není přímo spojen se zemí — nazývá se virtuální zem (virtuální zkrat).

</details>

**26. [Základ]** Vypočítejte výstupní napětí ideálního invertujícího zesilovače pro R_1 = 1 kΩ, R_2 = 10 kΩ a vstupní napětí u_1 = +0,5 V: u_o = ___ V. *(s. 19)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** −5  
Zesílení je A_CL = −R_2 / R_1 = −10 kΩ / 1 kΩ = −10, tedy u_o = −10 · 0,5 V = −5 V.

</details>

**27. [Zkouška]** Na mezní frekvenci f_c klesá velikost napěťového zesílení přibližně na 70,7 % původní hodnoty, což odpovídá poklesu o ___ dB. *(s. 34)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 3  
Poměr 1/√2 ≈ 0,707 (70,7 %) v decibelech odpovídá 20·log₁₀(0,707) ≈ −3 dB (pokles o 3 dB).

</details>

**28. [Zkouška]** Operační zesilovač má rychlost přeběhu SR = 0,5 V/μs. Minimální doba přeběhu výstupu při skokové změně o 10 V činí ___ μs. *(s. 37)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 20  
Doba přeběhu ≥ ΔU / SR = 10 V / (0,5 V/μs) = 20 μs.

</details>

**29. [Chyták]** OZ má CMRR = 80 dB. Změna souhlasného vstupního napětí o 1 V vyvolá na vstup vztaženou chybu Δu_ekv = ___ μV. *(s. 42)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 100  
CMRR = 10^(80/20) = 10⁴ = 10 000. Změna 1 V se potlačí na ekvivalentní chybu Δu_ekv = 1 V / 10 000 = 0,0001 V = 100 μV.

</details>

**30. [Základ]** Na rozdíl od ukazatele THD, který udává jen podíl vyšších harmonických, zkratka ___ zahrnuje kromě harmonického zkreslení také šum. *(s. 39)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** THD+N  
THD (Total Harmonic Distortion) udává pouze podíl vyšších harmonických, zatímco THD+N (Total Harmonic Distortion plus Noise) zahrnuje i šum.

</details>
