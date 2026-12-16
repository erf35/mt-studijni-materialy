# MT 13 — Lasery – konstrukce, princip, klasifikace a použití

> **Zdroje:** 13. Lasery.pdf  
> **Klíčová slova:** Lasery, Stimulovaná emise, Inverze populace, Optický rezonátor, Pulzní režim, Laserová bezpečnost, Metrologie

Přednáška seznamuje s fyzikálním principem laseru jako kvantového generátoru a zesilovače koherentního optického záření založeného na stimulované emisi a inverzi populace. Detailně rozebírá stavbu laseru, chování optického rezonátoru, parametry svazku, kontinuální i pulzní režimy a energetickou účinnost jednotlivých typů zdrojů. Závěr je věnován klasifikaci a bezpečnosti práce s lasery podle ČSN EN 60825-1 a jejich aplikacím v průmyslu, metrologii, komunikacích, medicíně a vědě.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. Úvod, historie a vlastnosti laserového záření
  - 2. Fyzikální princip činnosti: emise, inverze populace a práh
  - 3. Stavba laseru, optický rezonátor a parametry svazku
  - 4. Provozní režimy, generace krátkých pulzů a chlazení
  - 5. Rozdělení a přehled druhů laserů podle aktivního prostředí
  - 6. Bezpečnost práce s lasery a klasifikace (ČSN EN 60825-1)
  - 7. Použití laserů v průmyslu, metrologii, komunikacích, medicíně a vědě
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 Úvod, historie a vlastnosti laserového záření

- **Definice laseru**: Zkratka **LASER** znamená *Light Amplification by Stimulated Emission of Radiation* (zesilování světla pomocí stimulované emise záření); jde o kvantový generátor a zesilovač koherentního optického záření pokrývající UV, VIS i IR oblast od mW (ukazovátka) po kW (průmysl) a až PW ve špičce ultrakrátkých pulzů.

- **Klíčové historické milníky**: 1917 Albert Einstein teoreticky předpověděl stimulovanou emisi; 1954 Townes, Basov a Prochorov sestrojili mikrovlnný MASER (Nobelova cena 1964); 1960 Theodore Maiman zprovoznil první rubínový laser (694 nm, pulzní provoz, článek vyšel v Nature poté, co jej Physical Review Letters odmítl).

- **Další vývoj a Nobelova cena 2018**: V letech 1960–1964 vznikly lasery He-Ne (1960), polovodičový (1962), Nd:YAG a CO₂ (1964); v 80.–90. letech nastoupila masová technika (CD, tiskárny, optické sítě); Nobelova cena za fyziku 2018 byla udělena za optickou pinzetu (využití hybnosti světla) a zesilování čirpovaných pulzů CPA.

- **Vlnová a částicová povaha světla**: Při šíření a interferenci se světlo chová jako elektromagnetická vlna (`c = λ · f`, v látce `v = c / n`, kde se zkracuje vlnová délka λ, ale frekvence f zůstává stejná); při interakci s látkou si vyměňuje energii po kvantech – fotonech o energii `E = h · f = h · c / λ` (`P = Φ · E`).

- **Čtyři typické vlastnosti laseru**: Monochromatičnost (úzké spektrální pásmo, není absolutní – kratší pulz vyžaduje širší spektrum), koherence (časová i prostorová korelace fáze, není absolutní), směrovost (malá divergence θ, průměr stopy roste jako `Δd ≈ θ · L`) a vysoká intenzita po zaostření.

**Srovnání laseru s běžnými zdroji světla (snímek 7)**

| Zdroj světla | Mechanismus vzniku | Směrovost vyzařování | Koherence |
| --- | --- | --- | --- |
| Žárovka | Tepelné záření vlákna (spojité spektrum) | Do všech směrů | Nekoherentní |
| LED | Spontánní rekombinace nosičů v polovodiči | Široký úhel | Omezená |
| Laser | Stimulovaná emise v rezonátoru | Úzký směrovaný svazek | Vysoká (závisí na šířce čáry) |

> [!IMPORTANT] **Pozor na zkratku a absolutnost vlastností**
> Ani monochromatičnost, ani koherence laseru nejsou absolutní. Časová koherence omezuje maximální rozdíl optických drah při interferenci a je dána počtem, šířkou a stabilitou podélných módů. Navíc čím kratší je transformačně omezený pulz, tím širší spektrum vyžaduje.

### 1.2 Fyzikální princip činnosti: emise, inverze populace a práh

- **Energetické hladiny a pásy**: Atomy, molekuly a ionty mají diskrétní stacionární stavy (mezi nimi neleží dovolený stav), pevné látky a polovodiče tvoří energetické pásy. Pro rezonanční přechod platí `E_2 - E_1 = h · f`.

- **Tři základní interakce**: Při **absorpci** atom pohltí foton a přejde z `E_1` na `E_2` (na čerpací λ dodává energii, na laserové λ svazek zeslabuje). Při **spontánní emisi** excitovaný atom po uplynutí statistické doby života `τ = 1 / (A_zář + A_nezář)` samovolně vyzáří foton s náhodným směrem i fází (zdroj optického šumu, ale i iniciátor oscilací). Při **stimulované emisi** dopadající foton vyvolá přechod dolů a vzniknou dva totožné fotony (shodná frekvence, směr i polarizace).

- **Inverze populace (`N_2 > N_1`)**: V termodynamické rovnováze je většina atomů v základním stavu (`N_1 > N_2`) a převažuje absorpce. Pro zesilování světla je nutné dosáhnout inverze populace (`N_2 > N_1`), kdy převažuje stimulovaná emise nad absorpcí.

- **Tříhladinový a čtyřhladinový systém**: V uzavřeném dvouhladinovém systému s rezonančním nekoherentním čerpáním lze docílit nejvýše vyrovnání populací. Tříhladinový laser (např. rubín) čerpá do `E_3`, rychle nezářivě přechází na metastabilní `E_2` a svítí přechodem na základní hladinu `E_1`. Čtyřhladinový laser (Nd:YAG, He-Ne, CO₂) má dolní laserovou hladinu `E_2` nad základním stavem `E_1`, z níž se atomy rychle vyprazdňují, takže inverze se udržuje podstatně snáze.

- **Iniciace a práh laseru**: Laser funguje jako optický oscilátor (zesilovač + kladná zpětná vazba zrcadly). Oscilace odstartuje spontánně emitovaný foton podél osy. **Prahová podmínka** nastává, když se zesílení za oběh vyrovná ztrátám za oběh (pohlcení, rozptyl, výstup zrcadly). Pod prahem převládá spontánní emise (režim LED), nad prahem výstupní výkon prudce roste.

**Čtyři základní způsoby čerpání aktivního prostředí (snímek 14)**

| Způsob čerpání | Fyzikální princip | Typické lasery |
| --- | --- | --- |
| Optické čerpání | Excitace pohlcením světla výbojky nebo čerpacího laseru (diody) | Pevnolátkové, vláknové, barvivové |
| Elektrický výboj | Urychlené elektrony ve výboji narážejí do atomů plynu | He-Ne, CO₂, argonový, excimerový |
| Elektrický proud | Přímá injekce elektronů a děr v propustném směru PN přechodu | Polovodičové laserové diody |
| Chemická reakce | Energie se uvolňuje přímo chemickou reakcí plynů v prostředí | Chemické lasery (výzkum, vojenství) |

> [!TIP] **Metastabilní stav jako klíč k inverzi**
> Aby se podařilo udržet dostatečný počet atomů na horní laserové hladině, musí jít o metastabilní stav: zatímco běžná doba života excitovaného stavu je řádově `10^-8 s` (10 ns), na metastabilní hladině atom setrvá zhruba `10^-3 s` (1 ms) – tedy 100 000× déle.

### 1.3 Stavba laseru, optický rezonátor a parametry svazku

- **Tři hlavní části laseru**: Aktivní prostředí (určuje vlnovou délku, výkon, způsob čerpání, režim i účinnost), zdroj čerpání a optický rezonátor (dvě zrcadla – koncové vysoce odrazné a výstupní polopropustné; u polovodičových diod jej tvoří čela čipu nebo distribuované struktury, u vláken Braggovy mřížky).

- **Hostitelská matrice a dopant**: U pevnolátkových laserů dodávají zesílení příměsové ionty (`Nd^3+`, `Cr^3+`, `Yb^3+`, `Er^3+`), například u Nd:YAG jsou ionty `Nd^3+` v krystalu yttrito-hlinitého granátu `Y_3Al_5O_12`. U polovodičů vzniká zesílení přímo mezi energetickými pásy bez dopovaných krystalů.

- **Stojatá vlna v rezonátoru**: Protiběžné vlny v lineárním rezonátoru délky L vytvářejí stojaté pole. Podélné módy splňují rezonanční podmínku `L = q · λ / 2`, kde celé číslo q udává řád podélného módu (např. pro `L = 0,30 m` a `λ = 632,8 nm` vychází `q ≈ 9,48 · 10^5`).

- **Parametry svazku**: Profil intenzity má zpravidla Gaussův tvar zvonu; úhlové rozšiřování popisuje divergence θ (`d ≈ d_0 + z · θ`), přičemž příčné módy a nižší kvalita svazku divergenci zvětšují a omezují fokusaci. Důležitým parametrem je také polarizace a šířka spektrální čáry.

### 1.4 Provozní režimy, generace krátkých pulzů a chlazení

- **Kontinuální (CW) vs. pulzní režim**: CW laser vyzařuje nepřetržitě (např. He-Ne v interferometrii), zatímco pulzní laser emituje oddělené pulzy charakterizované energií `E_p`, délkou τ a opakovací frekvencí f.

- **Špičkový a střední výkon**: Pro pravidelnou sérii shodných obdélníkových pulzů platí špičkový výkon `P_š = E_p / τ` a střední výkon `P_stř = E_p · f`. Například při `E_p = 1 mJ`, `τ = 10 ns` a `f = 1 kHz` dosahuje `P_š = 100 kW`, zatímco `P_stř` je jen `1 W`.

- **Tři techniky generace krátkých pulzů**: Modulace čerpání (µs až ns, např. proudem u diod pro komunikace a dálkoměry), Q-spínání (dočasně vysoké ztráty akumulují excitace, následné rychlé snížení ztrát uvolní ns/MW pulz pro značení či odstraňování tetování) a synchronizace módů (pevné fáze podélných módů dávají ps až fs pulzy; `1 fs = 10^-15 s` odpovídá dráze světla ve vakuu ~0,30 µm).

- **Celková účinnost a tepelné jevy**: Účinnost `η = P_opt / P_el` se pohybuje od ~0,1 % u He-Ne přes 1–3 % (Nd:YAG čerpaný výbojkou), 10–20 % (Nd:YAG čerpaný diodami a CO₂) a 30–50 % (vláknový laser) až po 30–70 % u laserových diod. Neodvedené ztráty vytvářejí tepelné gradienty, které mění index lomu a způsobují efekt **tepelné čočky**, posun vlnové délky či poškození součástek.

- **Způsoby chlazení**: Vzduchové chlazení (konvekce/chladiče pro nízkovýkonové diody), kapalinové chlazení vodním uzavřeným okruhem s chillerem (průmyslové lasery) a přesná termoelektrická stabilizace Peltierovým článkem (metrologické a telekomunikační diody).

> [!WARNING] **Tepelná čočka a ztrátový výkon**
> Při optickém výkonu průmyslového vláknového laseru 2 kW a celkové účinnosti 40 % činí elektrický příkon 5 kW a plné 3 kW se mění na odpadní teplo. Bez účinného chlazení vzniká tepelná čočka deformující svazek.

### 1.5 Rozdělení a přehled druhů laserů podle aktivního prostředí

- **Plynové lasery**: Čerpají se elektrickým výbojem; patří sem He-Ne (632,8 nm, mW, CW – interferometrie a seřizování), CO₂ (10,6 µm, W až desítky kW – řezání, gravírování, chirurgie), argonový (488 a 514,5 nm) a UV pulzní excimerové lasery ArF (193 nm) a KrF (248 nm) pro litografii čipů a oční chirurgii.

- **Pevnolátkové lasery (dnes převážně DPSS)**: Rubínový (`Cr^3+` v `Al_2O_3`, 694 nm, tříhladinový), Nd:YAG (1064 nm; zdvojením frekvence SHG v nelineárním krystalu při fázovém přizpůsobení vzniká zelených 532 nm), Ti:safír (650–1100 nm, laditelný, fs pulzy) a diskový Yb:YAG (1030 nm, kW – tenký disk omezuje tepelné gradienty).

- **Vláknové lasery**: Aktivní ionty Yb, Er nebo Tm v jádru vlákna, čerpané diodami; mají velký poměr povrchu k objemu (snadný odvod tepla), vysokou účinnost 30–50 %, svařené spoje bez seřizování a rezonátor tvořený vláknovými Braggovými mřížkami (periodická změna indexu lomu jako vlnově selektivní zrcadlo). Erbiové zesilovače pracují na 1550 nm v optických sítích.

- **Polovodičové lasery (laserové diody)**: Stimulovaná rekombinace elektronů a děr po překročení prahového proudu; mají kompaktní čip, vysokou účinnost a rychlou proudovou modulaci. Omezením je rozdílná (eliptická) divergence u hranových diod, teplotní posun λ a citlivost na proudové špičky a ESD.

- **Barvivové (kapalinové) a speciální lasery**: Roztoky organických barviv (Rhodamin, Fluorescein, Alizarin, Kumarin) v etanolu či vodě umožňují spojité přelaďování difrakční mřížkou nebo ladicím hranolem pro spektroskopii. Mezi speciální patří kvantové kaskádové lasery (střední IR mezi podhladinami), chemické lasery a lasery na volných elektronech FEL (svazek z urychlovače v periodickém magnetickém poli, laditelný až do RTG, např. European XFEL).

**Srovnání parametrů nejvýznamnějších laserů (snímky 33 a 38)**

| Typ laseru | Vlnová délka | Typický výkon / režim | Hlavní použití |
| --- | --- | --- | --- |
| Excimerový ArF / KrF | 193 / 248 nm (UV) | W až stovky W, pulzní | Litografie čipů, ablace rohovky (LASIK) |
| He-Ne | 632,8 nm (červená) | 0,5–50 mW, CW | Interferometrie, seřizování, výuka |
| Nd:YAG | 1064 nm (SHG 532 nm) | W až kW, CW i pulzní | Svařování, značení, medicína |
| Ti:safír | 650–1100 nm | W, fs pulzy | Spektroskopie, ultrarychlý výzkum |
| Vláknový (Yb) | ≈ 1070 nm (NIR) | W až desítky kW, CW/pulzní | Řezání a svařování kovů, 3D tisk |
| Laserová dioda | 405–1550 nm | mW až W, CW / modulovaný | Optické sítě, disky, čerpání, ukazovátka |
| CO₂ | 10,6 µm (IR) | 10 W až 20 kW, CW/pulzní | Řezání a gravírování nekovů/kovů, chirurgie |

### 1.6 Bezpečnost práce s lasery a klasifikace (ČSN EN 60825-1)

- **Biologické účinky podle vlnové délky**: UV-C (180–280 nm) a UV-B (280–315 nm) poškozují rohovku (zánět), UV-A (315–400 nm) způsobuje fotochemický zákal čočky. Viditelné světlo (400–780 nm) a blízké IR-A (780–1400 nm) pronikají až na sítnici, kde je oční optika fokusuje do malé stopy a hrozí trvalé popálení sítnice. IR-B (1,4–3 µm) a IR-C (3 µm–1 mm) pohlcuje hlavně rohovka a čočka.

- **Skryté riziko neviditelného IR-A a odrazů**: Záření např. Nd:YAG (1064 nm) dopadá na sítnici, ale nevyvolává ochrannou averzní reakci (mrkací reflex na jas). Nebezpečný je přímý svazek i zrcadlový odraz; u laserů třídy 4 ohrožuje zrak i difúzní odraz a vzniká riziko požáru.

- **Další provozní rizika**: Vysoké napětí v napájecích zdrojích, toxické aerosoly a plyny uvolňované při zpracování materiálů a zapálení hořlavin.

- **Hierarchie ochranných opatření**: 1. Technická (kryty, blokování dveří – interlock, klíčový spínač, nouzové vypnutí, vedení svazku mimo úroveň očí), 2. Organizační (školení, vymezený prostor, odpovědná osoba), 3. Značení (výstražný trojúhelník a štítek s třídou, λ a výkonem), 4. Ochranné brýle (doplněk podle λ, expozice a odolnosti filtru; optická hustota `OD = 5` znamená propustnost `10^-5`, avšak samotná OD nezaručuje vhodnost ochrany).

**Klasifikace laserů podle ČSN EN 60825-1 (snímek 36)**

| Třída | Orientační mez (VIS CW) | Charakteristika rizika a příklady |
| --- | --- | --- |
| 1 / 1M | V mezích třídy 1 | Bezpečný při běžném použití; u 1M může pozorování optikou zvýšit riziko (tiskárny, CD/DVD, optické spoje) |
| 2 / 2M | Do 1 mW | Viditelný svazek, oko chrání krátká averzní reakce; u 2M optické pomůcky zvyšují riziko (čtečky, ukazovátka, nivelace) |
| 3R | Do 5 mW | Přímé pozorování svazku je nebezpečné (výkonnější ukazovátka, stavební lasery) |
| 3B | Do 500 mW | Nebezpečný přímý svazek i zrcadlový odraz (laboratorní lasery, laserové show) |
| 4 | Nad 500 mW | Ohrožuje oko i kůži, nebezpečný i difúzní odraz a riziko požáru (řezací, svařovací a chirurgické lasery) |

> [!WARNING] **Ochranné brýle a samotná hodnota OD**
> Optická hustota udává zeslabení filtru (`OD = 5` znamená propustnost `10^-5`). Při výběru brýlí ale nestačí kontrolovat jen OD – rozhodující je přesné pásmo vlnových délek, režim (CW vs. pulzní) a tepelná/mechanická odolnost filtru proti propálení.

### 1.7 Použití laserů v průmyslu, metrologii, komunikacích, medicíně a vědě

- **Průmyslové technologie**: Tavné řezání (asistenční plyn vyfukuje taveninu), svařování (tepelný vs. hluboký průvarový režim), značení/gravírování, 3D tisk kovů tavením prášku po vrstvách (SLM), kalení a čištění povrchů, litografie čipů (excimerové lasery a EUV zdroje).

- **Metrologie vzdálenosti**: Časová metoda ToF (`d = c · t / 2`, nutná korekce na index lomu prostředí; pro `t = 66,7 ns` je `d ≈ 10 m`), fázová metoda (více modulačních frekvencí potlačuje nejednoznačnost vzdálenosti) a laserová triangulace (geometrie vysílače a kamery).

- **Interferometrie a speciální měření**: Interferometrie využívá koherenci ke sčítání rozdělených svazků; počet prošlých proužků N určuje posunutí `Δx = N · λ / 2` (např. při `λ = 632,8 nm` a `N = 1000` je `Δx ≈ 316,4 µm`). Dále LiDAR (3D mapování), laserová Dopplerovská anemometrie/vibrometrie, stavební lasery a absorpční spektroskopie.

- **Komunikace a běžný život**: Optické sítě na 1310 a 1550 nm s vlnovým multiplexem (WDM), optické disky (CD 780 nm, DVD 650 nm, Blu-ray 405 nm), laserové tiskárny (nabití fotoválce, toner, tepelná fixace), čtečky kódů a pole VCSEL laserů v mobilech (rozpoznávání obličeje, ToF ostření).

- **Medicína a špičková věda**: LASIK (193 nm), chirurgie CO₂ laserem (silná absorpce ve vodě tkáně), odstraňování tetování pulzními lasery a diagnostika OCT (řezy sítnicí s µm rozlišením). Ve vědě atomové/optické hodiny, detektor gravitačních vln LIGO se 4km rameny (Nobelova cena 2017) a laser L4 ATON v ELI Beamlines v Dolních Břežanech (v roce 2025 doložen špičkový výkon 5,1 PW při pulzu 154 fs).

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- **LASER** = Light Amplification by Stimulated Emission of Radiation; vzniká stimulovanou emisí při inverzi populace (`N_2 > N_1`) v rezonátoru.
- **Vlastnosti**: monochromatičnost, koherence, malá divergence a vysoká hustota výkonu – ani monochromatičnost, ani koherence nejsou absolutní.
- **Tři součásti**: aktivní prostředí + zdroj čerpání + optický rezonátor; kmitá při prahové podmínce `zesílení za oběh = ztráty za oběh`.
- **Hladiny**: dvouhladinový systém nestačí (max. vyrovnání populací); praktické lasery jsou tříhladinové (rubín) nebo výhodnější čtyřhladinové (Nd:YAG, He-Ne, CO₂).
- **Režimy**: u pulzů rozlišuj špičkový výkon `P_š = E_p / τ` (až MW–PW) a střední `P_stř = E_p · f`; krátké pulzy vznikají modulací čerpání, Q-spínáním nebo synchronizací módů.
- **Účinnost**: He-Ne ~0,1 %, CO₂ 10–20 %, vláknový 30–50 %, diodový 30–70 %; ztrátové teplo tvoří tepelnou čočku.
- **Bezpečnost (ČSN EN 60825-1)**: třídy 1 až 4; neviditelné IR-A (1064 nm) proniká na sítnici bez mrkacího reflexu; `OD = 5` znamená propustnost `10^-5`.
- **Metrologie**: ToF dálkoměr `d = c · t / 2`, interferometr `Δx = N · λ / 2`, LiDAR a Dopplerovská vibrometrie.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Viditelná oblast spektra | **380–780 nm** | Orientační meze závislé na pozorovateli; pod ní UV, nad ní IR (snímek 5) |
| Doba života metastabilního stavu | **≈ 10⁻³ s (1 ms)** | Běžný excitovaný stav trvá jen ~10⁻⁸ s (10 ns), tedy 100 000× kratší dobu (snímek 19) |
| 1 femtosekunda (dráha světla) | **1 fs = 10⁻¹⁵ s → ≈ 0,30 µm** | Vzdálenost, kterou světlo urazí ve vakuu během 1 fs (snímek 23) |
| He-Ne laser (červená čára) | **632,8 nm** | Kontinuální výkon 0,5–50 mW, účinnost ≈ 0,1 % (snímky 24, 33) |
| Nd:YAG a zdvojení frekvence (SHG) | **1064 nm → 532 nm** | NIR základní čára a zelená druhá harmonická (snímky 27, 38) |
| CO₂ laser | **10,6 µm** | Střední IR, výkon 10 W až desítky kW, účinnost 10–20 % (snímky 26, 33) |
| Optické sítě a disky | **1310 / 1550 nm | 780 / 650 / 405 nm** | Sítě (1310/1550 nm); CD (780 nm), DVD (650 nm), Blu-ray (405 nm) (snímek 43) |
| Třídy 2 / 3R / 3B (orientačně VIS CW) | **1 mW / 5 mW / 500 mW** | Nad 500 mW třída 4 (nebezpečný i difúzní odraz a požár) (snímek 36) |
| Laser L4 ATON (ELI Beamlines) | **5,1 PW při 154 fs** | Doložený špičkový výkon v Dolních Břežanech v roce 2025 (snímek 44) |

### Důležité vzorce

- **Energie fotonu a optický výkon**: `E = h · f = (h · c) / λ;   P = Φ · E` *(jednotky: E [J], P [W], Φ [s⁻¹])* — Přepočet na elektronvolty: 1 eV = 1,602176634 · 10⁻¹⁹ J (snímek 6).
  - *Symboly:* `h` = Planckova konstanta (6,62607015 · 10⁻³⁴) (J·s); `f` = Frekvence záření (Hz); `λ` = Vlnová délka ve vakuu (m); `Φ` = Tok fotonů (počet fotonů za sekundu) (s⁻¹)
- **Podmínka stojaté vlny v lineárním rezonátoru**: `L = q · (λ / 2)` *(jednotky: L [m], λ [m], q [bezrozměrné])* — Platí pro dutinu ve vakuu při zanedbání fázových posunů na zrcadlech (snímek 20).
  - *Symboly:* `L` = Délka optického rezonátoru (m); `q` = Celé číslo – řád podélného módu (–); `λ` = Vlnová délka laserového záření (m)
- **Průměr laserového svazku ve vzdálenosti z**: `d ≈ d_0 + z · θ` *(jednotky: d [m], θ [rad])* — Pro velkou vzdálenost dominuje člen Δd ≈ θ · L (snímky 8 a 21).
  - *Symboly:* `d_0` = Počáteční průměr svazku u výstupu (m); `z` = Vzdálenost od zdroje (m); `θ` = Divergence (úhlové rozšíření) svazku (rad)
- **Špičkový a střední výkon pulzního laseru**: `P_š = E_p / τ;   P_stř = E_p · f` *(jednotky: P [W], E_p [J], τ [s], f [Hz])* — Vztah pro P_š platí pro obdélníkový pulz; pro jiné tvary nutný tvarový faktor (snímek 22).
  - *Symboly:* `E_p` = Energie jednoho pulzu (J); `τ` = Délka (trvání) pulzu (s); `f` = Opakovací frekvence pulzů (Hz)
- **Celková účinnost laseru**: `η = P_opt / P_el` *(jednotky: η [bezrozměrné / %])* — Zbytek příkonu P_el - P_opt se mění na teplo a vyžaduje chlazení (snímek 24).
  - *Symboly:* `P_opt` = Výstupní optický výkon laseru (W); `P_el` = Elektrický příkon napájecího zdroje (W)
- **Měření vzdálenosti (ToF) a posunutí (interferometrie)**: `d = (c · t) / 2;   Δx = N · (λ / 2)` *(jednotky: d, Δx [m], t [s])* — Dělení dvěma reflektuje cestu paprsku k cíli/zrcadlu a zpět (snímky 41 a 42).
  - *Symboly:* `t` = Doba letu pulzu k cíli a zpět (s); `N` = Počet napočítaných interferenčních proužků (–); `λ` = Vlnová délka laseru v interferometru (m)

### Mnemotechnické pomůcky

- **3 pilíře laseru (A-Č-R)**: **A**ktivní prostředí + **Č**erpání + **R**ezonátor = koherentní zesilovač se zpětnou vazbou.
- **Tři pulzní rychlosti (M-Q-S)**: **M**odulace čerpání (µs–ns) → **Q**-spínání (ns, vysoká energie) → **S**ynchronizace módů (ps–fs, nejrychlejší).
- **Cesta světlem v oku**: **UV-B/C a IR-B/C** spálí povrch (**rohovku**), **UV-A** zkalí **čočku**, ale **VIS a IR-A** (včetně neviditelných 1064 nm!) projdou až na **sítnici**.
- **Třídy 2–3R–3B–4**: **1 – 5 – 500** mW (pro viditelný CW: 2 do 1 mW, 3R do 5 mW, 3B do 500 mW, 4 nad 500 mW).

### Rychlé srovnání

**Rychlé srovnání tříhladinového a čtyřhladinového laserového systému (snímek 15)**

| Vlastnost | Tříhladinový systém | Čtyřhladinový systém |
| --- | --- | --- |
| Dolní laserová hladina | Základní stav E_1 (plně obsazený) | Vybuzená hladina E_2 nad E_1 (rychle se vyprazdňuje) |
| Čerpací přechod | E_1 → E_3 (rychlý přechod na metastabilní E_2) | E_1 → E_4 (rychlý přechod na horní E_3) |
| Dosažení inverze populace | Náročnější (nutno vyčerpat > 50 % atomů z E_1) | Snadnější (dolní laserová hladina E_2 téměř prázdná) |
| Typický zástupce | Rubínový laser (694 nm) | Nd:YAG, He-Ne, CO₂ |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 13. Lasery.pdf, s. 12)*

**Rozlište absorpci, spontánní emisi a stimulovanou emisi a vysvětlete, proč je stimulovaná emise základem funkce laseru.**

<details><summary>Nápověda</summary>

Zaměřte se na počet fotonů před a po ději a na jejich směr, frekvenci a fázi.

</details>

<details><summary>Vzorová odpověď</summary>

Při absorpci atom v základním stavu pohltí foton o energii E_2 - E_1 a přejde na vyšší hladinu (svazek slábne). Při spontánní emisi excitovaný atom po statistické době života samovolně vyzáří foton s náhodným směrem a náhodnou fází. Při stimulované emisi dopadající foton vyvolá přechod excitovaného atomu dolů, přičemž vznikne druhý foton jako dokonalá kopie původního – se shodnou frekvencí, směrem i polarizací. Právě tato fázová a směrová shoda (jeden foton dovnitř, dva stejné ven) zajišťuje zesilování světla i koherenci laserového záření.

**Klíčové pojmy:** `absorpce`, `spontánní emise`, `stimulovaná emise`, `koherence`

</details>

### Otázka 2 `[Základ]` *(zdroj: 13. Lasery.pdf, s. 15)*

**Co je inverze populace a proč k jejímu dosažení nestačí uzavřený dvouhladinový systém s rezonančním nekoherentním čerpáním?**

<details><summary>Nápověda</summary>

Porovnejte pravděpodobnosti absorpce a stimulované emise při vyrovnání populací a roli dalších hladin.

</details>

<details><summary>Vzorová odpověď</summary>

Inverze populace je nerovnovážný stav aktivního prostředí, kdy je na horní laserové hladině více atomů než na dolní (N_2 > N_1), takže stimulovaná emise převáží nad absorpcí a látka světlo zesiluje. V uzavřeném dvouhladinovém systému čerpaném rezonančním nekoherentním zářením působí čerpání oběma směry stejně a vede nejvýše k vyrovnání populací (N_2 = N_1), nikoli k inverzi. Proto lasery využívají tříhladinová nebo čtyřhladinová schémata s rychlým mezilehlým přechodem a metastabilní horní hladinou.

**Klíčové pojmy:** `inverze populace`, `dvouhladinový model`, `metastabilní stav`, `čerpání`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 15)*

**Vysvětlete rozdíl mezi tříhladinovým a čtyřhladinovým laserovým systémem a zdůvodněte, proč je čtyřhladinový systém energeticky výhodnější.**

<details><summary>Nápověda</summary>

Sledujte, která hladina tvoří dolní laserovou hladinu a jak je obsazena před spuštěním laseru.

</details>

<details><summary>Vzorová odpověď</summary>

V tříhladinovém systému (např. rubín) se atomy čerpají z E_1 na E_3, rychle nezářivě relaxují na metastabilní hladinu E_2 a laserový přechod probíhá na základní stav E_1. Protože E_1 je v rovnováze plně obsazena, je k dosažení inverze nutné vyčerpat více než polovinu všech atomů. Ve čtyřhladinovém systému (Nd:YAG, He-Ne, CO₂) probíhá laserový přechod mezi E_3 a hladinou E_2 ležící nad základním stavem E_1, odkud se atomy velmi rychle vyprazdňují na E_1; dolní laserová hladina E_2 tak zůstává téměř prázdná a inverze se dosáhne při mnohem nižším čerpacím prahu.

**Klíčové pojmy:** `tříhladinový systém`, `čtyřhladinový systém`, `dolní laserová hladina`, `prahové čerpání`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 17)*

**Popište práh laseru z hlediska zesílení a ztrát a vysvětlete, jak se mění charakter vyzařování pod prahem a nad prahem.**

<details><summary>Nápověda</summary>

Uvažujte laser jako optický oscilátor se zrcadlovou zpětnou vazbou.

</details>

<details><summary>Vzorová odpověď</summary>

Laser je optický oscilátor složený ze zesilovače (aktivní prostředí) a kladné zpětné vazby (optický rezonátor). Prahová podmínka laseru nastává tehdy, když se optické zesílení získané za jeden oběh rezonátorem přesně vyrovná ztrátám za oběh (absorpce, rozptyl a záření propuštěné výstupním zrcadlem). Pod prahem převládá spontánní emise a zdroj svítí s nízkým výkonem podobně jako LED; po překročení prahu převládne stimulovaná emise, vzniknou laserové oscilace a výstupní výkon s čerpáním prudce roste.

**Klíčové pojmy:** `práh laseru`, `optický oscilátor`, `ztráty za oběh`, `spontánní emise`

</details>

### Otázka 5 `[Základ]` *(zdroj: 13. Lasery.pdf, s. 14)*

**Vyjmenujte čtyři základní způsoby čerpání aktivního prostředí a uveďte ke každému alespoň jeden konkrétní typ laseru.**

<details><summary>Nápověda</summary>

Rozlišujte čerpání světlem, výbojem v plynu, proudem v polovodiči a chemickou reakcí.

</details>

<details><summary>Vzorová odpověď</summary>

1. Optické čerpání (světlem výbojky nebo čerpací laserové diody) se používá u pevnolátkových (Nd:YAG, Ti:safír), vláknových a barvivových laserů. 2. Elektrický výboj v plynu (srážky urychlených elektronů s atomy) čerpá plynové lasery jako He-Ne, CO₂, argonový či excimerový laser. 3. Přímá injekce elektrického proudu do PN přechodu slouží k čerpání polovodičových laserových diod. 4. Chemická reakce uvolňující energii přímo při slučování plynů je základem chemických laserů.

**Klíčové pojmy:** `optické čerpání`, `elektrický výboj`, `injekce nosičů`, `chemické čerpání`

</details>

### Otázka 6 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 23)*

**Vysvětlete princip tří metod generace krátkých laserových pulzů a uveďte dosažitelný řád jejich trvání.**

<details><summary>Nápověda</summary>

Porovnejte modulaci čerpání, Q-spínání a synchronizaci podélných módů.

</details>

<details><summary>Vzorová odpověď</summary>

První metodou je modulace čerpání (např. injekčního proudu laserové diody), která dává pulzy v řádu µs až ns pro komunikace a dálkoměry. Druhou metodou je Q-spínání: zavedením vysokých ztrát se dočasně potlačí oscilace, v prostředí se nahromadí velké množství excitací a rychlé snížení ztrát pak vyvolá krátký obří pulz v řádu ns o špičkovém výkonu MW. Třetí metodou je synchronizace podélných módů (mode-locking), kdy pevné relativní fáze mezi módy vytvářejí periodickou sérii ultrakrátkých pulzů délky ps až fs (omezenou šířkou spektra).

**Klíčové pojmy:** `modulace čerpání`, `Q-spínání`, `synchronizace módů`, `femtosekundový pulz`

</details>

### Otázka 7 `[Chyták]` *(zdroj: 13. Lasery.pdf, s. 24)*

**Proč mají vláknové a diskové lasery oproti klasickým tyčovým pevnolátkovým laserům výrazně lepší odvod tepla a proč je tepelná čočka v laseru problém?**

<details><summary>Nápověda</summary>

Uvažujte poměr povrchu k objemu, tepelné gradienty a závislost indexu lomu na teplotě.

</details>

<details><summary>Vzorová odpověď</summary>

Neodvedená ztrátová energie vytváří v aktivním prostředí teplotní gradienty, které mění index lomu materiálu; prostředí se pak chová jako parazitní tepelná čočka, zhoršuje kvalitu a fokusaci svazku, posouvá emisi a může vést až k poškození krystalu. Vláknový laser má extrémně velký poměr povrchu vlákna k jeho objemu, takže teplo snadno odvádí do okolí a dosahuje účinnosti 30–50 %. Obdobně u diskových laserů (např. Yb:YAG) tenký aktivní disk chlazený přes velkou zadní plochu výrazně potlačuje příčné tepelné gradienty.

**Klíčové pojmy:** `tepelná čočka`, `tepelné gradienty`, `vláknový laser`, `diskový laser`

</details>

### Otázka 8 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 34)*

**Které části lidského oka jsou ohroženy laserovým zářením v oblastech UV, VIS, IR-A a IR-B/C a proč je záření 1064 nm zvlášť zrádné?**

<details><summary>Nápověda</summary>

Rozdělte spektrum na záření pohlcené přední částí oka a záření fokusované na sítnici.

</details>

<details><summary>Vzorová odpověď</summary>

Záření UV-C (180–280 nm) a UV-B (280–315 nm) se pohlcuje v rohovce a způsobuje její zánět, UV-A (315–400 nm) proniká k čočce (fotochemický zákal) a pásma IR-B/IR-C (1,4 µm–1 mm) ohrožují rohovku a čočku popálením. Viditelné světlo (400–780 nm) i blízké infračervené IR-A (780–1400 nm) však procházejí oční optikou, která svazek zaostří do malé stopy na sítnici. Vlnová délka 1064 nm (Nd:YAG) spadá do IR-A – je tedy neviditelná, nevyvolá ochranný mrkací reflex na jas, a přesto dokáže nevratně popálit sítnici.

**Klíčové pojmy:** `sítnice`, `rohovka`, `IR-A`, `averzní reakce`

</details>

### Otázka 9 `[Chyták]` *(zdroj: 13. Lasery.pdf, s. 37)*

**Jaký je rozdíl mezi třídami laserů 3R, 3B a 4 podle ČSN EN 60825-1 a proč při výběru ochranných brýlí nestačí sledovat pouze optickou hustotu OD?**

<details><summary>Nápověda</summary>

Porovnejte nebezpečnost přímého svazku, zrcadlového a difúzního odrazu a vlastnosti filtru brýlí.

</details>

<details><summary>Vzorová odpověď</summary>

U viditelných CW laserů má třída 3R orientační mez do 5 mW a nebezpečné je přímé pozorování svazku; třída 3B (do 500 mW) je nebezpečná při přímém zásahu i zrcadlovém odrazu; třída 4 (nad 500 mW) ohrožuje oko i kůži navíc difúzním odrazem a nese riziko požáru. Ochranné brýle zeslabují svazek podle optické hustoty (např. OD = 5 odpovídá propustnosti 10⁻⁵), ale samotná hodnota OD nezaručuje bezpečnost – filtr musí být určen přesně pro danou vlnovou délku a musí mít dostatečnou odolnost proti propálení při dané expozici a režimu (CW vs. pulzní).

**Klíčové pojmy:** `ČSN EN 60825-1`, `difúzní odraz`, `optická hustota OD`, `ochranné brýle`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 13. Lasery.pdf, s. 41)*

**Porovnejte principy laserového měření vzdálenosti (ToF, fázová metoda, triangulace) a vysvětlete princip laserového interferometru.**

<details><summary>Nápověda</summary>

Uveďte vzorce pro ToF a interferometrii a důvod použití více frekvencí u fázové metody.

</details>

<details><summary>Vzorová odpověď</summary>

Časová metoda (ToF) měří dobu letu krátkého pulzu tam a zpět podle vztahu d = c · t / 2 (s korekcí na index lomu prostředí) a hodí se pro dálkoměry či LiDAR. Fázová metoda vyhodnocuje fázový posun modulovaného signálu a využívá více modulačních frekvencí k potlačení nejednoznačnosti vzdálenosti. Triangulace určuje vzdálenost z polohy obrazu laserové stopy na kameře při známé geometrii. Laserový interferometr využívá koherence: rozdělí paprsek na pevné a pohyblivé zrcadlo, po spojení se střídají světlé a tmavé proužky a z jejich počtu N určíme posunutí Δx = N · λ / 2.

**Klíčové pojmy:** `ToF`, `fázová metoda`, `triangulace`, `laserová interferometrie`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Kdo v roce 1917 teoreticky předpověděl stimulovanou emisi a kdo v roce 1960 sestrojil první rubínový laser? *(s. 4)*

- A) Albert Einstein (1917) a Theodore Maiman (1960)
- B) Charles Townes (1917) a Nikolaj Basov (1960)
- C) Theodore Maiman (1917) a Albert Einstein (1960)
- D) Alexandr Prochorov (1917) a Charles Townes (1960)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Albert Einstein (1917) a Theodore Maiman (1960)  
Stimulovanou emisi předpověděl A. Einstein v roce 1917, mikrovlnný MASER vznikl v roce 1954 (Townes, Basov, Prochorov) a první rubínový laser (694 nm) zprovoznil T. Maiman v roce 1960.

</details>

**2. [Základ]** Co se stane s vlnovou délkou λ a frekvencí f laserového světla při vstupu z vakua do skla s indexem lomu n > 1? *(s. 5)*

- A) Vlnová délka se prodlouží a frekvence klesne
- B) Vlnová délka se zkrátí a frekvence zůstane stejná
- C) Obě veličiny zůstanou nezměněny
- D) Frekvence se zvýší a vlnová délka zůstane stejná

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Vlnová délka se zkrátí a frekvence zůstane stejná  
Rychlost šíření v látce klesá na v = c / n; při vstupu do prostředí se zkracuje vlnová délka λ, zatímco frekvence f zůstává zachována.

</details>

**3. [Zkouška]** Jakou přibližnou energii má jeden foton červeného laserového světla o vlnové délce λ = 650 nm? *(s. 6)*

- A) 0,65 eV
- B) 1,91 eV
- C) 3,06 eV
- D) 4,61 eV

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) 1,91 eV  
Ze vztahu E = h · c / λ dostaneme E ≈ 3,06 · 10⁻¹⁹ J, což po vydělení nábojem elektronu (1 eV ≈ 1,602 · 10⁻¹⁹ J) dává přibližně 1,91 eV.

</details>

**4. [Chyták]** Které tvrzení o vlastnostech laserového záření je správné? *(s. 8)*

- A) Laserové světlo je absolutně monochromatické i při femtosekundových pulzech
- B) Časová koherence laseru je nekonečná pro libovolný rozdíl optických drah
- C) Kratší (transformačně omezený) laserový pulz vyžaduje širší spektrum
- D) Divergence svazku se s přibývajícími příčnými módy zmenšuje

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Kratší (transformačně omezený) laserový pulz vyžaduje širší spektrum  
Monochromatičnost ani koherence nejsou absolutní; kratší transformačně omezený pulz vyžaduje širší spektrum a příčné módy divergenci naopak zvětšují.

</details>

**5. [Základ]** Jaká je přibližná šířka laserové stopy ve vzdálenosti L = 100 m, má-li svazek divergenci θ = 1 mrad (při zanedbání počátečního průměru)? *(s. 8)*

- A) 1 mm
- B) 1 cm
- C) 10 cm (0,1 m)
- D) 1 m

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 10 cm (0,1 m)  
Podle vztahu Δd ≈ θ · L vychází Δd ≈ 0,001 rad · 100 m = 0,1 m (10 cm).

</details>

**6. [Základ]** Co vznikne při stimulované emisi vyvolané jedním dopadajícím fotonem na excitovaný atom? *(s. 12)*

- A) Jeden foton s dvojnásobnou energií
- B) Dva fotony se shodnou frekvencí, směrem i polarizací
- C) Jeden foton letící náhodným směrem s náhodnou fází
- D) Excitovaný atom přejde na ještě vyšší energetickou hladinu

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Dva fotony se shodnou frekvencí, směrem i polarizací  
Při stimulované emisi původní foton vyvolá přechod atomu dolů a vyzáří se druhý foton jako jeho kopie – dva stejné fotony se shodnou frekvencí, směrem i polarizací.

</details>

**7. [Zkouška]** Jaký stav musí nastat v aktivním prostředí, aby látka světlo zesilovala místo jeho zeslabování? *(s. 13)*

- A) N_1 > N_2 (většina atomů v základním stavu)
- B) N_2 = 0 (úplné vyprázdnění horní hladiny)
- C) N_1 = N_2 (vyrovnání populací)
- D) N_2 > N_1 (inverze populace)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) N_2 > N_1 (inverze populace)  
Světlo se zesiluje při inverzi populace (N_2 > N_1), kdy je v horním stavu více atomů než v dolním a stimulovaná emise převládne nad absorpcí.

</details>

**8. [Zkouška]** Který typ laseru je typickým zástupcem tříhladinového systému? *(s. 15)*

- A) Nd:YAG laser
- B) CO₂ laser
- C) He-Ne laser
- D) Rubínový laser

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Rubínový laser  
Rubínový laser je klasickým příkladem tříhladinového systému (laserový přechod končí na základní hladině E_1), zatímco Nd:YAG, He-Ne a CO₂ jsou systémy čtyřhladinové.

</details>

**9. [Zkouška]** Zhruba o kolik řádů déle setrvává atom na metastabilní hladině (~1 ms) oproti běžnému excitovanému stavu (~10 ns)? *(s. 19)*

- A) 10krát déle
- B) 1 000krát déle
- C) 100 000krát déle
- D) 10 000 000krát déle

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 100 000krát déle  
Běžná doba života excitovaného stavu je ~10⁻⁸ s (10 ns), zatímco na metastabilní hladině atom setrvá ~10⁻³ s (1 ms), tedy 100 000krát déle.

</details>

**10. [Zkouška]** Jaká podmínka platí pro délku L lineárního optického rezonátoru (ve vakuu) a podélný mód řádu q? *(s. 20)*

- A) L = q · λ / 2
- B) L = q · λ
- C) L = q · λ / 4
- D) L = 2 · q · λ

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) L = q · λ / 2  
Protiběžné vlny vytvářejí stojatou vlnu tehdy, když se na délku dutiny L vejde celočíselný počet půlvln: L = q · λ / 2.

</details>

**11. [Zkouška]** Pulzní laser vyzařuje obdélníkové pulzy o energii E_p = 1 mJ, délce τ = 10 ns a opakovací frekvenci f = 1 kHz. Jaký je jeho špičkový a střední výkon? *(s. 22)*

- A) P_š = 1 kW, P_stř = 100 W
- B) P_š = 100 kW, P_stř = 1 W
- C) P_š = 10 MW, P_stř = 10 mW
- D) P_š = 100 W, P_stř = 1 kW

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) P_š = 100 kW, P_stř = 1 W  
Špičkový výkon P_š = E_p / τ = 10⁻³ J / (10 · 10⁻⁹ s) = 100 kW; střední výkon P_stř = E_p · f = 10⁻³ J · 1000 Hz = 1 W.

</details>

**12. [Zkouška]** Která metoda generace krátkých pulzů nejprve potlačí oscilace vysokými ztrátami a po akumulaci excitací ztráty rychle sníží, čímž vznikne ns pulz o výkonu MW? *(s. 23)*

- A) Modulace čerpacího proudu
- B) Synchronizace podélných módů
- C) Optické chlazení
- D) Q-spínání (Q-switching)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Q-spínání (Q-switching)  
Q-spínání nejprve zavede vysoké ztráty pro akumulaci energie v aktivním prostředí a jejich náhlým snížením uvolní intenzivní nanosekundový pulz.

</details>

**13. [Základ]** Které dva typy laserů dosahují nejvyšší celkové účinnosti přeměny elektrického příkonu na optický výkon? *(s. 24)*

- A) He-Ne (0,1 %) a rubínový laser
- B) Laserová dioda (30–70 %) a vláknový laser (30–50 %)
- C) Nd:YAG čerpaný výbojkou (1–3 %) a He-Ne
- D) Excimerový a barvivový laser

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Laserová dioda (30–70 %) a vláknový laser (30–50 %)  
Nejvyšší celkovou účinnost mají polovodičové laserové diody (30–70 %) a vláknové lasery (30–50 %).

</details>

**14. [Zkouška]** Jakou funkci plní v nelineárním krystalu u laseru Nd:YAG generování druhé harmonické (SHG)? *(s. 27)*

- A) Převádí záření 1064 nm na zelené světlo 532 nm (zdvojení frekvence)
- B) Zvyšuje vlnovou délku z 1064 nm na 10,6 µm
- C) Slouží k chlazení krystalu Peltierovým článkem
- D) Nahrazuje výstupní polopropustné zrcadlo v He-Ne laseru

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) Převádí záření 1064 nm na zelené světlo 532 nm (zdvojení frekvence)  
Generování druhé harmonické (SHG) v nelineárním krystalu při fázovém přizpůsobení převádí část infračerveného záření 1064 nm na poloviční vlnovou délku 532 nm (zelené světlo).

</details>

**15. [Chyták]** Která z následujících nevýhod je typická pro hranové polovodičové laserové diody? *(s. 30)*

- A) Nemožnost přímé proudové modulace
- B) Celková účinnost pod 1 %
- C) Rozdílná (asymetrická) divergence svazku v obou osách a citlivost na ESD
- D) Nutnost vodního chlazení chillerem i při výkonech pod 5 mW

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Rozdílná (asymetrická) divergence svazku v obou osách a citlivost na ESD  
Hranové laserové diody mají eliptický svazek s rozdílnou divergencí v obou osách, teplotní závislost λ a prahu a vyžadují ochranu proti proudovým špičkám a ESD.

</details>

**16. [Chyták]** Která vlnová délka z níže uvedených dokáže projít oční optikou až na sítnici, ale nevyvolává ochrannou averzní reakci na jas? *(s. 35)*

- A) 193 nm (excimer ArF)
- B) 532 nm (zelený DPSS)
- C) 1064 nm (Nd:YAG)
- D) 10,6 µm (CO₂)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1064 nm (Nd:YAG)  
Záření 1064 nm leží v oblasti IR-A (780–1400 nm), takže dopadá na sítnici a čočku, ale lidské oko jej nevnímá a neaktivuje mrkací reflex; 193 nm a 10,6 µm pohlcuje rohovka.

</details>

**17. [Základ]** Jaká je orientační horní mez výkonu pro viditelný kontinuální (CW) laser třídy 2 a třídy 3B podle ČSN EN 60825-1? *(s. 36)*

- A) Třída 2 do 0,1 mW; třída 3B do 5 mW
- B) Třída 2 do 5 mW; třída 3B do 50 mW
- C) Třída 2 do 1 mW; třída 3B do 50 mW
- D) Třída 2 do 1 mW; třída 3B do 500 mW

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Třída 2 do 1 mW; třída 3B do 500 mW  
Orientační meze pro viditelný CW laser jsou: třída 2 do 1 mW, třída 3R do 5 mW, třída 3B do 500 mW a třída 4 nad 500 mW.

</details>

**18. [Zkouška]** Jakou propustnost má ochranný filtr laserových brýlí s optickou hustotou OD = 5? *(s. 37)*

- A) 10⁻⁵ (tj. 0,001 %)
- B) 5 %
- C) 10⁻³ (tj. 0,1 %)
- D) 2 · 10⁻¹ (tj. 20 %)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 10⁻⁵ (tj. 0,001 %)  
Optická hustota OD = 5 odpovídá zeslabení na propustnost 10⁻⁵ (s tím, že samotná OD ještě nezaručuje vhodnost brýlí pro danou vlnovou délku a výkon).

</details>

**19. [Základ]** Pod prahovou hodnotou čerpání převládá v laseru spontánní emise a zdroj vyzařuje podobně jako LED dioda. *(s. 17)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Teprve po překročení prahu, kdy zesílení za oběh převýší ztráty za oběh, nastoupí stimulovaná emise a výkon prudce roste.

</details>

**20. [Chyták]** V uzavřeném dvouhladinovém modelu s rezonančním nekoherentním čerpáním lze zvýšením výkonu čerpání snadno dosáhnout silné inverze populace. *(s. 15)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. V uzavřeném dvouhladinovém modelu s rezonančním nekoherentním čerpáním nastává nejvýše vyrovnání populací (N_2 = N_1), nikoli inverze.

</details>

**21. [Zkouška]** Vláknová Braggova mřížka je úsek optického vlákna s periodicky změněným indexem lomu, který v rezonátoru funguje jako vlnově selektivní zrcadlo. *(s. 28)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. U lineárních vláknových laserů často uzavírají rezonátor právě vláknové Braggovy mřížky místo klasických objemových zrcadel.

</details>

**22. [Zkouška]** U laseru třídy 4 je nebezpečný pouze přímý svazek a zrcadlový odraz; difúzní odraz od matného povrchu je pro oko bezpečný. *(s. 35)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Právě u laserů třídy 4 může být nebezpečný také difúzní odraz a navíc hrozí poškození kůže i zapálení materiálu.

</details>

**23. [Chyták]** Fázová metoda laserového měření vzdálenosti používá více modulačních frekvencí proto, aby omezila nejednoznačnost měřené vzdálenosti. *(s. 41)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Fáze se opakuje každých 2π (jedna perioda modulace), takže kombinace více modulačních frekvencí rozšiřuje rozsah jednoznačného měření.

</details>

**24. [Základ]** Při výběru ochranných brýlí proti laseru stačí zkontrolovat, zda mají dostatečně vysokou optickou hustotu OD, bez ohledu na vlnovou délku a odolnost filtru. *(s. 37)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Brýle se musí volit podle vlnové délky, expozice a odolnosti filtru proti poškození; samotná hodnota OD vhodnost ochrany nezaručuje.

</details>

**25. [Základ]** Typický plynový He-Ne laser vyzařuje v červené oblasti spektra na vlnové délce ___ nm. *(s. 33)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 632,8  
He-Ne laser pracuje kontinuálně s výkonem 0,5 až 50 mW typicky na červené čáře 632,8 nm.

</details>

**26. [Základ]** Výkonný plynový CO₂ laser emituje ve střední infračervené oblasti na vlnové délce ___ µm. *(s. 26)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 10,6  
CO₂ laser má základní vlnovou délku 10,6 µm, účinnost 10–20 % a široké využití při řezání, gravírování i v chirurgii.

</details>

**27. [Zkouška]** U pevnolátkového laseru Nd:YAG jsou aktivní ionty Nd³⁺ umístěny v krystalové matrici yttrito-hlinitého ___. *(s. 19)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** granátu  
Zkratka YAG znamená yttrito-hlinitý granát se vzorcem Y₃Al₅O₁₂.

</details>

**28. [Zkouška]** Laserový dálkoměr pracující časovou metodou (ToF) naměřil dobu letu pulzu tam a zpět t = 66,7 ns (ve vakuu). Vypočtená vzdálenost cíle je přibližně ___ m. *(s. 41)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 10  
Ze vztahu d = c · t / 2 = (3 · 10⁸ · 66,7 · 10⁻⁹) / 2 vychází přibližně 10 m.

</details>

**29. [Zkouška]** U laserového interferometru s He-Ne laserem (λ = 632,8 nm) se při posunu zrcadla napočítalo N = 1000 proužků. Změřené posunutí Δx činí ___ µm. *(s. 42)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 316,4  
Platí Δx = N · λ / 2 = 1000 · 632,8 nm / 2 = 316,4 µm.

</details>

**30. [Základ]** Čtecí a zapisovací mechaniky optických disků používají vlnové délky 780 nm pro CD, 650 nm pro DVD a ___ nm pro Blu-ray. *(s. 43)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** 405  
Fialová laserová dioda GaN/InGaN na 405 nm umožňuje díky kratší vlnové délce zaostření do menší stopy pro disky Blu-ray.

</details>
