# MT 1 — Automatizovaná měřicí pracoviště

> **Zdroje:** 01. Automatizovaná měřicí pracoviště.pdf  
> **Klíčová slova:** Automatizace měření, PXIe a AXIe, GPIB, USB, LAN, RS-232, VISA a IO Libraries, SCPI příkazy, Direct I/O vs. IVI ovladače, VEE Pro a LabVIEW

Modul pokrývá architekturu moderních automatizovaných měřicích systémů, od modulárních standardů PXIe a AXIe přes komunikační sběrnice (RS-232, GPIB, USB, LAN/LXI) až po softwarovou vrstvu VISA, příkazový jazyk SCPI a přístrojové ovladače IVI. Součástí je také srovnání přímého řízení (Direct I/O) s ovladači, analýza rychlosti přenosu dat v ASCII a binárním formátu a základy grafického programování v prostředích Keysight VEE Pro a NI LabVIEW.

### Obsah tématu
- **1. Strukturované shrnutí**
  - 1. 1. Důvody automatizace a architektura měřicích systémů
  - 2. 2. Historie řízení přístrojů a vývojová prostředí
  - 3. 3. Direct I/O vs. přístrojové ovladače a standard IVI
  - 4. 4. I/O software: VISA a Keysight IO Libraries Suite
  - 5. 5. Komunikační rozhraní (sběrnice) a rychlost přenosu
  - 6. 6. Jazyk SCPI: syntaxe, IEEE 488.2 příkazy a synchronizace
  - 7. 7. Grafická vývojová prostředí: Keysight VEE Pro a NI LabVIEW
- **2. Rychlá nápověda (Tahák za 60 sekund)**
- **3. Zkouškové otevřené otázky (10)**
- **4. Kvíz (30 otázek)**

---

## 1. Strukturované shrnutí

### 1.1 1. Důvody automatizace a architektura měřicích systémů

- **Přínosy automatizace (s. 2)**: Rychlejší provádění měření, opakovatelnost bez lidské chyby, eliminace vlivu obsluhy a zajištění stabilních podmínek měření.

- **Flexibilita a zpracování dat (s. 2, 6)**: Snadná změna parametrů (amplituda, tvar signálu, frekvenční rozsah), možnost vzdáleného ovládání, přímé propojení s výpočetními systémy, průběžné vykreslování grafů a ukládání dat do souborů (např. měření frekvenční charakteristiky piezokrystalu).

- **Tři základní přístupy k měřicímu systému (s. 3)**: A) samostatný měřicí hardware + externí PC (RS-232, USB, LAN, LXI, PCIe); B) rám + zásuvný měřicí hardware + externí PC (VXI, PXI, AXIe); C) rám + měřicí hardware + PC integrované přímo v rámu (VXI, PXI, AXIe).

- **Modulární systémy PXI a PXIe (s. 4)**: Nejrozšířenější modulární systém v měřicí technice; využívá sběrnici PCI nebo PCI Express (řádově vyšší přenosové rychlosti a nižší latence). Skládá se z rámu (sběrnice, napájení, chlazení), kontroleru (zásuvné PC nebo PCI/PCIe adaptér k externímu PC) a zásuvných přístrojových modulů.

- **Modulární standard AXIe (s. 5)**: Mladší otevřený standard z roku 2009 postavený rovněž na PCI Express. Oproti PXIe nabízí 5,6× větší prostor pro zásuvné karty a výrazně vyšší kapacitu napájení a chlazení (až 200 W na slot oproti typickým 38 W na slot u PXIe). Hodí se pro výkonné rychlé digitizéry, generátory AWG a logické analyzátory (např. rám Keysight M9505A).

**Srovnání modulárních platforem PXIe a AXIe (s. 4–5)**

| Parametr | PXI / PXIe | AXIe |
| --- | --- | --- |
| Rok uvedení / pozice | Nejrozšířenější modulární standard | Mladší otevřený standard (od 2009) |
| Sběrnice | PCI / PCI Express | PCI Express |
| Prostor pro zásuvné karty | Kompaktní (rám velikosti stolního přístroje) | 5,6× více místa než PXIe |
| Napájení a chlazení na slot | Typicky 38 W na slot | Až 200 W na slot |
| Typické nasazení | Univerzální flexibilní měřicí sestavy | Výkonné rychlé digitizéry, AWG, logické analyzátory |

> [!IMPORTANT] **Rozdíl mezi PXIe a AXIe u zkoušky**
> Zapamatujte si konkrétní čísla: AXIe (od r. 2009) dává 5,6× více místa pro kartu a zvládne až 200 W na slot oproti typickým 38 W na slot u PXIe.

### 1.2 2. Historie řízení přístrojů a vývojová prostředí

- **GPIB / IEEE-488 (s. 7)**: První standardizované rozhraní pro automatizaci měření, vyvinuté firmou Hewlett-Packard v roce 1965 jako HPIB. Standardizováno jako IEEE-488.1 v roce 1975 (až 1 MB/s), rozšířeno o IEEE-488.2 v roce 1987 (datové formáty, protokol, společné příkazy `*IDN?`, `*RST`), v roce 1990 navázal jazyk SCPI a v roce 1993 představila firma NI vysokorychlostní rozšíření HS488 (až 8 MB/s).

- **Vývoj komunikačního jazyka (s. 8)**: V 70. letech nestandardizovaný tzv. R2D2 kód (krátké textové příkazy odlišné dle výrobce); v 80. letech strukturovaný jazyk TMSL (Test and Measurement Systems Language) od HP; od roku 1990 otevřený standard SCPI (Standard Commands for Programmable Instruments) s hierarchickou syntaxí a částečnou záměnností kódu.

- **Specializovaná vývojová prostředí (s. 11–12)**: Vysokoúrovňové (často grafické) programování zaměřené na rychlou tvorbu funkční měřicí aplikace bez hlubokých znalostí obecného programování a se snadnou komunikací s hardwarem – např. NI LabVIEW (jazyk G), Keysight VEE Pro, Matlab/Simulink.

- **Obecné programovací nástroje (s. 11–12)**: Např. C/C++, .NET nebo MS Excel (VB). Vyžadují větší znalosti a více času na vývoj, ale umožňují lépe optimalizované programy a u složitějších aplikací může být jejich struktura ve výsledku přehlednější.

### 1.3 3. Direct I/O vs. přístrojové ovladače a standard IVI

- **Direct I/O (s. 14, 20)**: Přímé zasílání textových SCPI příkazů přes I/O software (VISA). Nabízí přístup ke všem softwarovým funkcím přístroje, bývá rychlejší, nevyžaduje instalaci ovladače a dává jasnou kontrolu nad reakcí přístroje. Nevýhodou je nutnost vyhledávat příkazy v manuálu a ručně ošetřovat chyby; navíc některé přístroje (např. vybrané PXIe karty) SCPI nepodporují a vyžadují ovladač.

- **Přístrojové ovladače (s. 15–16, 20)**: Poskytují API pro konkrétní vývojové prostředí (uvnitř komunikují nejčastěji přes SCPI a I/O software). Starší generace byly proprietární (dnes zastaralé VEE Panel Drivers, v LabVIEW stále běžné LabVIEW Plug&Play), novější jsou použitelné napříč prostředími (VXIplug&play, IVI-C, IVI-COM, IVI.NET).

- **Standard IVI (s. 17)**: Interchangeable Virtual Instruments – specifikace vzniklá v roce 1998 v konsorciu IVI Foundation. Přináší 5 klíčových výhod: konzistence (jednotný model funkcí), zaměnitelnost přístrojů s minimální úpravou kódu, simulace nedostupného přístroje, ověřování rozsahu (Range Checking) a ukládání stavu (State Caching), které odstraňuje redundantní komunikaci a zrychluje měření.

- **Rozdělení IVI ovladačů (s. 18)**: Všechny IVI ovladače musí podporovat sadu základních funkcí „Inherent Capabilities“ (např. inicializace). Dělí se na IVI Class Driver (pouze pro IVI-C, mezivrstva mezi prostředím a ovladačem přístroje) a IVI Specific Driver (pro konkrétní model), který může být buď Class-Compliant (plní alespoň Base Class Capabilities, případně Class Extension Capabilities), nebo Custom (neplní žádnou třídu).

- **Třináct IVI tříd přístrojů (s. 19)**: `IviDmm`, `IviScope`, `IviFgen`, `IviDCPwr`, `IviACPwr`, `IviSwtch`, `IviPwrMeter`, `IviSpecAn`, `IviRFSigGen`, `IviUpconverter`, `IviDownconverter`, `IviDigitizer`, `IviCounter`.

**Porovnání přístupů Direct I/O a přístrojového ovladače (s. 20)**

| Kritérium | Direct I/O (SCPI) | Přístrojový ovladač |
| --- | --- | --- |
| Pokrytí funkcí přístroje | Typicky všechny SW funkce přístroje | Často jen základní funkce (nepokrývá vše) |
| Rychlost a režie | Většinou rychlejší, bez mezivrstvy | Pomalejší (komunikace navíc; výjimkou State Caching) |
| Instalace a náročnost | Bez instalace ovladače, nutné hledat příkazy | Nutná instalace ovladače, stromová struktura API |
| Ošetření chyb a kontrola | Ruční ošetření chyb, vysoká kontrola reakcí | Automatizované ošetření, riziko chyb v ovladači |
| Povinné použití | Nelze použít u vybraných PXIe karet bez SCPI | Jediná možnost pro karty bez podpory SCPI |

> [!TIP] **Kdy Direct I/O a kdy ovladač**
> Pro rychlý přístup ke všem funkcím stolního přístroje volte Direct I/O (SCPI); pro vybrané PXIe moduly bez SCPI nebo při potřebě simulace hardwaru v laboratoři sáhněte po IVI ovladači.

### 1.4 4. I/O software: VISA a Keysight IO Libraries Suite

- **Role vrstvy VISA (s. 22)**: Virtual Instrument Software Architecture sjednocuje komunikaci mezi PC a přístroji bez ohledu na fyzické rozhraní (USB, GPIB, LAN, RS-232). Poskytuje standardizované API (Keysight, National Instruments) a zvyšuje přenositelnost aplikací.

- **VISA adresace podle rozhraní (s. 23)**: Každý přístroj má jednoznačný řetězec – GPIB (`GPIB0::6::INSTR`), sériový port RS-232 (`ASRL1::INSTR`), USBTMC (`USB0::0x0957::0x8E18::MY51140159::0::INSTR`), LAN přes VXI-11/HiSLIP (`TCPIP0::192.168.2.105::inst0::INSTR` či `hislip0::INSTR`) a LAN socket (`TCPIP0::192.168.2.105::5025::SOCKET`).

- **VISA přezdívky / aliases (s. 24)**: Uživatelsky volitelné názvy mapované na konkrétní VISA adresu. Kód v programu se odkazuje na pevnou přezdívku a při výměně přístroje stačí změnit mapování v I/O softwaru.

- **Koexistence NI-VISA a Keysight VISA (s. 25–26)**: Problém s koexistencí se týkal jen starších 32bitových knihoven. Dnes lze obě používat současně: doporučuje se nejprve nainstalovat NI-VISA (lze instalovat jen jako primární) a poté Keysight VISA (umí být primární i sekundární) v režimu „side-by-side“. V aplikaci se připojují staticky nebo dynamicky.

- **Nástroje Keysight IO Libraries Suite (s. 27–29)**: Balík obsahující knihovny SICL, VISA, VISA COM a VISA .NET spolu se třemi utilitami: Connection Expert (vyhledání a konfigurace, Remote IO Server), Interactive IO (ruční zasílání SCPI příkazů jako `*IDN?`, `*RST`, `*TST?`, `:SYST:ERR?`, nastavení Timeoutu v Options) a IO Monitor (logování komunikace pro ladění chyb).

### 1.5 5. Komunikační rozhraní (sběrnice) a rychlost přenosu

- **RS-232 (s. 31–32, 45)**: Sériové rozhraní point-to-point (1 přístroj na port) s asynchronním přenosem synchronizovaným start bitem. Vysoká odolnost proti rušení díky bipolárnímu napětí až ±15 V (typicky ±12 V; log. 0 je +5 až +15 V na vysílači / +3 až +15 V na přijímači, log. 1 je −5 až −15 V / −3 až −15 V, pásmo −3 až +3 V je nedefinované). Délka kabelu závisí na rychlosti: při 19 200 Bd max. 15 m, při 2 400 Bd až 900 m. Výhody: šroubem aretované konektory DB9/DB25, jednoduchost (často servisní port); nevýhody: pomalé (typicky do 115,2 kbit/s), jen parita bez plné kontroly chyb, bez autodetekce, nutné ruční nastavení parametrů a často převodník USB-RS232.

- **GPIB / IEEE-488 (s. 33–34, 45)**: Paralelní sběrnice se stohovatelnými 24pinovými aretovanými konektory (max. 15 zařízení, celková délka kabelů max. 20 m / 2 m na přístroj). Využívá TTL úrovně se zápornou logikou: L (< 0,8 V) znamená log. 1 (TRUE) a H (> 2 V) znamená log. 0 (FALSE). Vysoká spolehlivost díky handshake protokolu, ale vysoká cena a masivní kabely. Připojuje se přes PCI/PCIe karty (např. 82350B) nebo převodníky USB–GPIB (82357B) a brány LAN–GPIB (E5810B).

- **USB / USBTMC (s. 35–37, 45)**: Prakticky u všech moderních přístrojů díky třídě USBTMC (USB Test and Measurement Class). Stromová topologie (až 127 zařízení přes hub), autodetekce, velmi levné, umožňuje i napájení (5 V, 0,5–3 A; s USB PD až 240 W). Přenosové rychlosti od USB 1.1 (12 Mbit/s) a USB 2.0 (480 Mbit/s) po USB 3.2 (až 20 Gbit/s) a USB 4 v2 (80 Gbit/s). Nevýhody: nearetované konektory a krátký dosah (max. 5 m u USB 2.0, 3 m u USB 3.x), řešitelný aktivním kabelem nebo LAN-USB bránou.

- **LAN / Ethernet a LXI (s. 38–41, 45)**: Síťové rozhraní s RJ-45 aretovanými konektory, dosahem až 100 m (CAT5e/CAT6), rychlostmi 100 Mbps–10 Gbps (běžně 1 Gbps) a spolehlivostí TCP/IP. Používá protokoly VXI-11, modernější HiSLIP (High Speed LAN Instrument Protocol) či nízkoúrovňový socket/telnet (i bez VISA). Standard LXI (LAN eXtensions for Instrumentation, 2005, Agilent/Keysight a VXI Technology) vyžaduje u přístrojů IVI ovladač a vestavěný webový server (např. Keysight 34470A). Nevýhodou je konfigurace IP adres a možné kolize s firemní sítí.

- **Rychlost přenosu dat a formát ASCII vs. binární (s. 42–44)**: U krátkých interakcí (změna funkce ~99–100 ms, změna frekvence 2–4 ms) limituje rychlost samotný přístroj a GPIB může být srovnatelné s USB/LAN. Rozdíly vyniknou až při přenosu velkých bloků dat: binární formát (`FORMat:DATA REAL`) přenáší 10 000 bodů z Keysight B2912A přibližně 5–10× rychleji než ASCII a suverénně nejrychlejší je protokol LAN HiSLIP (9,0 ms binárně oproti 480 ms přes GPIB či 4 535 ms přes GPIB v ASCII).

**Naměřená doba přenosu 10 000 bodů z přístroje Keysight B2912A (s. 44)**

| Rozhraní / protokol | Binární data [ms] | ASCII text [ms] |
| --- | --- | --- |
| GPIB | 480,0 ± 0,1 | 4 535 ± 1 |
| USB 2.0 | 90,0 ± 0,4 | 500 ± 7 |
| LAN (VXI-11) | 144 ± 18 | 783 ± 286 |
| LAN (HiSLIP) | 9,0 ± 0,3 | 54 ± 1 |
| LAN (socket) | 94 ± 1 | 485 ± 8 |

> [!WARNING] **Pozor na inverzní logiku u GPIB**
> Na rozdíl od běžné pozitivní TTL logiky má sběrnice GPIB negativní logické úrovně: nízké napětí L (< 0,8 V) představuje logickou 1 (TRUE) a vysoké napětí H (> 2 V) představuje logickou 0 (FALSE).

### 1.6 6. Jazyk SCPI: syntaxe, IEEE 488.2 příkazy a synchronizace

- **Hierarchická struktura SCPI (s. 46)**: Textové příkazy podobné angličtině uspořádané do stromu (např. `MEASure:VOLTage:DC?`, `MEASure:CURRent:AC?`, `MEASure:RESistance?`).

- **Pravidla syntaxe SCPI (s. 47–48)**: Hranaté závorky `[ ]` označují volitelnou část příkazu; dvojtečka `:` posouvá na nižší úroveň stromu; špičaté závorky `<>` označují parametry; složené závorky `{}` výběr nebo opakování 0× i vícekrát; svislítko `|` alternativu; středník `;` řetězení více příkazů; otazník `?` dotaz. Malá písmena lze vynechat (`FORMat[:DATA]` zkrátíme na `FORM`). Vícekanálové přístroje používají `(@<chanlist>)`, např. `(@1,2,4)` nebo rozsah `(@2:4)`.

- **Binární blok IEEE 488.2 (s. 43)**: Definován tvarem `#<počet_následujících_číslic><počet_bytů><data>`. Pět 32bitových čísel (20 bytů) se zapíše hlavičkou `#220<B1><B2>...<B20>` (číslice `2` značí, že délka `20` má dva znaky).

- **Společné příkazy IEEE 488.2 (s. 49)**: Začínají hvězdičkou: registry stavu (`*CLS`, `*ESE`, `*ESR?`, `*SRE`, `*STB?`), synchronizace (`*OPC`, `*OPC?`, `*WAI`) a základní správa (`*TST?` self-test, `*RST` reset do základního stavu, `*IDN?` unikátní identifikace přístroje).

- **Synchronizace měření – sequential vs. overlapped (s. 50–51)**: Řídicí PC posílá příkazy do vstupní fronty přístroje a zastavuje se pouze při čekání na odpověď dotazového příkazu (`?`). IEEE 488.2 rozlišuje příkazy `sequential` (další nezačne před dokončením) a `overlapped` (během čekání mohou běžet další). Příkaz `*WAI` přikazuje přístroji vyčkat na dokončení všech overlapped příkazů (nebrání PC v odesílání dalších příkazů), zatímco `*OPC?` funguje jako dotaz – pozastaví i PC a po dokončení všech overlapped příkazů vrátí `"1"`.

> [!IMPORTANT] **Rozdíl mezi *WAI a *OPC?**
> *WAI pozastavuje vykonávání dalších příkazů pouze uvnitř přístroje (PC může dál plnit frontu a hrozí timeout dotazu); *OPC? je dotazový příkaz, který pozastaví i řídicí PC, dokud přístroj nevrátí "1" po dokončení všech overlapped operací.

### 1.7 7. Grafická vývojová prostředí: Keysight VEE Pro a NI LabVIEW

- **Koncept Keysight VEE Pro (s. 53–55)**: Visual Engineering Environment (původně HP) je grafické prostředí pro měřicí a řídicí aplikace založené na blokovém diagramu objektů propojených cestami signálových toků. Výrazně zrychluje vývoj a ladění oproti jazyku C. Existuje ve třech edicích: VEE Pro (plné vývojové prostředí), VEE Pro Runtime (pouze spouštění hotových programů) a VEE Express (omezená verze dodávaná s DAQ jednotkami).

- **Anatomie objektu ve VEE Pro (s. 56)**: Každý objekt lze zobrazit rozvinutý nebo jako ikonu. Má datové vstupy (vlevo) a datové výstupy (vpravo), které přenášejí data a zároveň řídí běh programu; dále řídicí asynchronní vstupy (mění stav objektu bez vlivu na tok programu) a sekvenční vstupy (nahoře) a výstupy (dole), jež určují pouze pořadí aktivace objektů.

- **Pravidlo aktivace objektu ve VEE Pro (s. 56)**: Objekt se při normálním běhu aktivuje v okamžiku, kdy jsou na všech jeho připojených datových i sekvenčních vstupech k dispozici platná data.

- **Praktické příklady ve VEE Pro a LabVIEW (s. 54, 57–60)**: Využití pro zpracování signálů (generování sinu, přičtení šumu a vyhlazení filtrem klouzavého průměru) i pro přímou komunikaci s přístroji (např. čtení z digitálního multimetru přes USB v Keysight VEE Pro nebo realizace obdobných měřicích úloh v NI LabVIEW).

---

## 2. Rychlá nápověda (Tahák za 60 sekund)

### Za 60 sekund

- Tři architektury měřicího systému: A (přístroj + PC), B (rám PXI/VXI/AXIe + externí PC), C (rám + PC přímo v rámu).
- AXIe (2009, PCIe) má 5,6× větší prostor pro kartu a až 200 W na slot oproti typickým 38 W na slot u PXIe.
- Historie komunikace: HPIB (1965) → IEEE-488.1 (1975, 1 MB/s) → IEEE-488.2 (1987, *IDN?) → SCPI (1990) → HS488 (1993, 8 MB/s).
- Direct I/O posílá přímo SCPI (rychlejší, všechny funkce), ovladač dává API (IVI od 1998: konzistence, zaměnitelnost, simulace, Range Checking, State Caching; 13 tříd).
- VISA sjednocuje rozhraní (GPIB, ASRL, USB, TCPIP); při instalaci obou knihoven nejprve NI-VISA (vždy primární), pak Keysight VISA v režimu side-by-side.
- Pro velké bloky dat volte binární přenos (FORMat:DATA REAL) a protokol LAN HiSLIP (až řádově rychlejší než GPIB nebo ASCII).
- SCPI syntaxe: [ ] volitelné, <> parametry, {} výběr/opakování, | alternativa, ; řetězení, ? dotaz; *WAI blokuje přístroj, *OPC? pozastaví i PC a vrátí "1".
- VEE Pro objekt: datové vstupy/výstupy (vlevo/vpravo), sekvenční piny (nahoře/dole), asynchronní řídicí vstupy bez vlivu na tok běhu.

### Klíčová čísla a parametry

| Parametr | Hodnota | Poznámka |
| --- | --- | --- |
| Napájení slotu PXIe vs. AXIe | **38 W vs. 200 W** | AXIe navíc nabízí 5,6× více prostoru pro kartu (standard od 2009) |
| Rychlost GPIB (IEEE-488.1 / HS488) | **1 MB/s / až 8 MB/s** | Max. 15 zařízení, celkem max. 20 m (2 m na přístroj) |
| Počet IVI tříd přístrojů | **13 tříd** | Organizace IVI Foundation založena v roce 1998 |
| RS-232 délka kabelu | **15 m (19 200 Bd) až 900 m (2 400 Bd)** | Napětí až ±15 V (typicky ±12 V); typicky do 115,2 kbit/s |
| USB max. počet zařízení a dosah | **127 zařízení / 5 m (USB 2.0)** | USB 3.x dosah 3 m; USB PD výkon až 240 W (USB 4 až 80 Gbit/s) |
| LAN (Ethernet) dosah a rychlost | **max. 100 m (CAT5e/6) / 100 Mbps–10 Gbps** | Běžně 1 Gbps; standard LXI od roku 2005 |
| Přenos 10 000 bodů (B2912A): HiSLIP bin. | **9,0 ± 0,3 ms** | Oproti 480 ms (GPIB bin.) a 4 535 ms (GPIB ASCII) |
| GPIB TTL logické úrovně | **L < 0,8 V (log. 1) / H > 2 V (log. 0)** | Inverzní (záporná) logika |

### Důležité vzorce

- **Struktura binárního bloku IEEE 488.2 (binblock)**: `#<D><N><data>` *(jednotky: byty (ASCII hlavička + binární data))* — Příklad pro pět 32bitových čísel (20 bytů): #220<B1><B2>...<B20>
  - *Symboly:* `#` = Úvodní znak definující začátek binárního bloku (-); `<D>` = Počet následujících číslic udávajících velikost bloku (znaky); `<N>` = Celkový počet přenášených datových bytů (B); `<data>` = Samotná binární data (např. při FORMat:DATA REAL) (B)
- **VISA adresa pro rozhraní LAN (VXI-11 / LXI / HiSLIP)**: `TCPIP[board]::IP[::LAN device name][::INSTR]` *(jednotky: řetězec VISA)* — Příklad: TCPIP0::192.168.2.105::inst0::INSTR nebo hislip0::INSTR; pro socket: ...::port::SOCKET
  - *Symboly:* `board` = Index síťového rozhraní v systému (volitelný, např. 0) (-); `IP` = IP adresa nebo hostitelské jméno přístroje (-); `LAN device name` = Název zařízení na síti (typicky inst0 nebo hislip0) (-)
- **VISA adresa pro rozhraní USBTMC**: `USB[board]::manufacturer ID::model code::serial number[::USB interface]::INSTR` *(jednotky: řetězec VISA)* — Příklad: USB0::0x0957::0x8E18::MY51140159::0::INSTR
  - *Symboly:* `manufacturer ID` = Hexadecimální identifikátor výrobce (např. 0x0957 Keysight) (-); `model code` = Hexadecimální kód konkrétního modelu přístroje (-); `serial number` = Sériové číslo konkrétního přístroje (-)
- **Napěťové prahy RS-232 (vysílač / přijímač)**: `Log. 0: +5 až +15 V (+3 až +15 V) | Log. 1: −5 až −15 V (−3 až −15 V)` *(jednotky: V)* — Pásmo −3 V až +3 V na přijímači je nedefinované
  - *Symboly:* `Log. 0` = Kladná napěťová úroveň (vysílač min. +5 V, přijímač min. +3 V) (V); `Log. 1` = Záporná napěťová úroveň (vysílač max. −5 V, přijímač max. −3 V) (V)

### Mnemotechnické pomůcky

- Historie sběrnice: H-I-S-H = HPIB (1965) → IEEE-488.1 (1975) → IEEE-488.2 (1987) → SCPI (1990) → HS488 (1993).
- Instalace VISA: „NI je Nepřemožitelná (vždy Primární), Keysight je Kamarádská (umí Side-by-Side)“ → instalovat nejprve NI-VISA, pak Keysight VISA.
- VEE Pro piny objektu: „Dole a Nahoře běží Sekvence, Vlevo a Vpravo proudí Data“ (horní/dolní = sekvenční, levý/pravý = datový).
- RS-232 a GPIB logika jsou obráceně než obvykle: u RS-232 je log. 1 záporné napětí (−5 až −15 V) a u GPIB je log. 1 nízké TTL napětí (< 0,8 V).

### Rychlé srovnání

**Souhrnné porovnání komunikačních sběrnic (s. 45)**

| Vlastnost | RS-232 | USB | LAN (Ethernet) | GPIB (IEEE-488) |
| --- | --- | --- | --- | --- |
| Typ sběrnice | Sériová | Sériová | Síťová (paketová) | Paralelní |
| Rychlost přenosu | Typicky až 115,2 kbit/s | USB 2.0: 480 Mbps; USB 3.x: až 20 Gbps | 100 Mbps – 10 Gbps (běžně 1 Gbps) | 1 MB/s (HS488 až 8 MB/s) |
| Spolehlivost | Střední (jen parita) | Vysoká (kontrola chyb) | Vysoká (TCP/IP) | Vysoká (handshake) |
| Max. délka kabelu | Max. 15 m (při 19 200 Bd) | USB 2.0: 5 m; USB 3.x: 3 m | Až 100 m (CAT5e/CAT6) | Max. 20 m celkem (2 m/přístroj) |
| Konektory | DB9, DB25 (šroubovací) | USB-A, USB-B, USB-C | RJ-45 (aretovaný) | 24pin GPIB (stohovatelný) |
| Topologie | Point-to-point (1:1) | Stromová (až 127 zař.) | Peer-to-peer, klient–server | Sběrnice, řetězení (max. 15 zař.) |
| Napájení po sběrnici | Ne | Ano (5 V / 0,5–3 A; PD až 240 W) | Ne (pouze data) | Ne |

---

## 3. Zkouškové otevřené otázky (10)

### Otázka 1 `[Základ]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 3)*

**Jaké jsou tři základní hardwarové přístupy k sestavení moderního automatizovaného měřicího systému?**

<details><summary>Nápověda</summary>

Rozlište umístění řídicího PC a použití modulárního rámu.

</details>

<details><summary>Vzorová odpověď</summary>

Moderní měřicí systém lze realizovat třemi základními přístupy: A) samostatný stolní měřicí hardware připojený k externímu PC přes rozhraní RS-232, USB, LAN, LXI nebo PCIe; B) modulární rám (VXI, PXI, AXIe) osazený měřicími moduly a připojený k externímu PC; C) modulární rám s měřicími moduly, v němž je řídicí počítač integrován přímo jako zásuvný modul v rámu.

**Klíčové pojmy:** `Měřicí hardware + PC`, `Modulární rám`, `PXI`, `AXIe`, `VXI`

</details>

### Otázka 2 `[Základ]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 5)*

**Z jakých tří hlavních částí se skládá modulární systém PXI(e) a v čem jej překonává standard AXIe?**

<details><summary>Nápověda</summary>

Porovnejte sběrnici, prostor pro moduly a výkon napájení/chlazení.

</details>

<details><summary>Vzorová odpověď</summary>

Systém PXI(e) tvoří rám (zajišťuje sběrnici PCI či PCI Express, napájení a chlazení), kontroler (zásuvné PC nebo adaptér pro externí PC) a zásuvné přístrojové moduly. Mladší otevřený standard AXIe (od r. 2009) rovněž používá sběrnici PCI Express, ale poskytuje 5,6× více místa pro jednotlivé zásuvné karty a podstatně vyšší napájecí a chladicí kapacitu (až 200 W na slot oproti typickým 38 W u PXIe), takže se hodí pro výkonné digitizéry, generátory AWG a logické analyzátory.

**Klíčové pojmy:** `PXIe rám`, `PXIe kontroler`, `AXIe`, `PCI Express`, `200 W na slot`

</details>

### Otázka 3 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 7)*

**Popište historický vývoj standardizace sběrnice GPIB a přístrojových příkazů od 60. do 90. let.**

<details><summary>Nápověda</summary>

Uveďte milníky z let 1965, 1975, 1987, 1990 a 1993 a vývoj jazyka od R2D2 přes TMSL po SCPI.

</details>

<details><summary>Vzorová odpověď</summary>

Sběrnici vyvinula firma Hewlett-Packard v roce 1965 pod názvem HPIB; v roce 1975 byla standardizována jako IEEE-488.1 (přenos až 1 MB/s), v roce 1987 rozšířena o IEEE-488.2 (formáty dat, protokol a společné příkazy *IDN?, *RST) a v roce 1993 ji NI rozšířila na HS488 (až 8 MB/s). Souběžně se vyvíjel příkazový jazyk od nestandardizovaného R2D2 kódu (70. léta) přes strukturovaný jazyk TMSL od HP (80. léta) až po jeho uvolnění a převzetí jako otevřeného hierarchického jazyka SCPI v roce 1990.

**Klíčové pojmy:** `HPIB`, `IEEE-488.1`, `IEEE-488.2`, `HS488`, `TMSL a SCPI`

</details>

### Otázka 4 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 20)*

**Porovnejte přístup Direct I/O a použití přístrojového ovladače z hlediska rychlosti, pokrytí funkcí a vývoje aplikace.**

<details><summary>Nápověda</summary>

Zmiňte i případ, kdy je použití ovladače jedinou možností.

</details>

<details><summary>Vzorová odpověď</summary>

Direct I/O komunikuje přímo textovými příkazy SCPI, což umožňuje ovládat všechny softwarové funkce přístroje, bývá rychlejší, nevyžaduje instalaci ovladače a poskytuje jasnou kontrolu nad reakcí přístroje, avšak vyžaduje hledání příkazů a ruční ošetření chyb. Přístrojový ovladač nabízí přehledné stromové API a automatické ošetření chyb, ale často nepokrývá všechny funkce přístroje, přidává komunikační režii a vyžaduje instalaci. Pro některé moduly, například vybrané PXIe karty bez podpory SCPI, je však ovladač jedinou možností.

**Klíčové pojmy:** `Direct I/O`, `SCPI`, `Přístrojový ovladač`, `API`, `PXIe karty`

</details>

### Otázka 5 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 17)*

**Jakých pět hlavních výhod nabízejí ovladače standardu IVI a jak se dělí podle obecnosti?**

<details><summary>Nápověda</summary>

Uveďte anglické termíny jako Range Checking a State Caching a rozdíl mezi Class a Specific Driverem.

</details>

<details><summary>Vzorová odpověď</summary>

Standard IVI (od r. 1998) přináší pět hlavních výhod: konzistenci (jednotný přístup k funkcím), zaměnitelnost modelů s minimální úpravou kódu, simulaci fyzicky nedostupného přístroje, ověřování rozsahu (Range Checking) proti poslání neplatného požadavku a ukládání stavu (State Caching), které odstraňuje redundantní příkazy a zrychluje měření. Všechny IVI ovladače podporují Inherent Capabilities a dělí se na IVI Class Driver (pouze pro IVI-C) a IVI Specific Driver, který je buď Class-Compliant (plní specifikaci některé ze 13 tříd), nebo Custom Specific Driver.

**Klíčové pojmy:** `IVI Foundation`, `Range Checking`, `State Caching`, `IVI Class Driver`, `IVI Specific Driver`

</details>

### Otázka 6 `[Chyták]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 25)*

**Jaký je doporučený postup při instalaci knihoven NI-VISA a Keysight VISA na jeden počítač a proč?**

<details><summary>Nápověda</summary>

Zaměřte se na pořadí instalace a schopnost knihoven běžet jako primární či sekundární.

</details>

<details><summary>Vzorová odpověď</summary>

Pokud jsou na jednom počítači potřeba obě knihovny, doporučuje se nainstalovat nejprve NI-VISA od National Instruments a teprve poté VISA od Keysight Technologies v režimu „side-by-side“. Důvodem je, že NI-VISA lze nainstalovat výhradně jako primární VISA knihovnu, zatímco Keysight VISA podporuje instalaci v roli primární i sekundární knihovny. V programech pak lze potřebnou knihovnu připojit buď staticky, nebo dynamicky.

**Klíčové pojmy:** `NI-VISA`, `Keysight VISA`, `side-by-side`, `Primární knihovna`, `Dynamické připojení`

</details>

### Otázka 7 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 51)*

**Vysvětlete rozdíl mezi příkazy *WAI a *OPC? při synchronizaci měření v jazyce SCPI.**

<details><summary>Nápověda</summary>

Opřete se o kategorie sequential/overlapped a o to, zda se pozastaví i řídicí PC.

</details>

<details><summary>Vzorová odpověď</summary>

Řídicí PC ukládá příkazy do vstupní fronty přístroje bez ohledu na dobu jejich vykonání a čeká pouze na odpověď dotazových příkazů. Příkaz *WAI (Wait to Continue) přikazuje přístroji vyčkat s dalším příkazem na dokončení všech rozpracovaných „overlapped“ operací, avšak nebrání PC v dalším odesílání příkazů (pro sekvenční příkazy nemá smysl). Naproti tomu *OPC? (Operation Complete Query) funguje jako dotaz, takže pozastaví i samotný řídicí počítač až do dokončení všech rozpracovaných overlapped příkazů, kdy přístroj vrátí odpověď "1".

**Klíčové pojmy:** `sequential`, `overlapped`, `*WAI`, `*OPC?`, `Vstupní fronta`

</details>

### Otázka 8 `[Chyták]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 42)*

**Proč u krátké interakce „příkaz – krátká odpověď“ často nepoznáme vyšší přenosovou rychlost USB 2.0 nebo LAN oproti GPIB, a jak situaci ovlivní formát dat při přenosu velkého bloku?**

<details><summary>Nápověda</summary>

Zvažte úzké hrdlo uvnitř přístroje a porovnejte ASCII text s binárním formátem (např. u Keysight B2912A).

</details>

<details><summary>Vzorová odpověď</summary>

U krátkých příkazů (např. změna funkce trvá cca 99–100 ms a změna frekvence 2–4 ms na všech rozhraních) je rychlost limitována dobou zpracování uvnitř samotného přístroje, takže se rychlejší sběrnice neprojeví. Vyšší propustnost USB 2.0 a zejména LAN HiSLIP vynikne až při přenosu velkých bloků dat, kde navíc zásadně rozhoduje formát: binární přenos (FORMat:DATA REAL) je mnohonásobně rychlejší než ASCII text (např. u 10 000 bodů z B2912A trvá USB 2.0 binárně 90 ms vs. 500 ms ASCII, a LAN HiSLIP dokonce jen 9,0 ms vs. 54 ms ASCII).

**Klíčové pojmy:** `Limitace přístrojem`, `FORMat:DATA REAL`, `ASCII vs. binární blok`, `LAN HiSLIP`, `IEEE 488.2 binblock`

</details>

### Otázka 9 `[Základ]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 39)*

**Jaké požadavky musí splňovat přístroj podporující standard LXI a jaké protokoly lze pro komunikaci po LAN použít?**

<details><summary>Nápověda</summary>

Zmiňte rok vzniku LXI, ovladače, webové rozhraní a protokoly VXI-11, HiSLIP a socket.

</details>

<details><summary>Vzorová odpověď</summary>

Standard LXI (LAN eXtensions for Instrumentation, uveden v r. 2005 firmami Agilent/Keysight a VXI Technology) definuje požadavky na síťové přístroje: každý LXI přístroj musí mít k dispozici IVI ovladač a umožňovat přístup přes vestavěné webové rozhraní (webový server). Pro samotnou komunikaci po LAN lze využít protokoly VXI-11, modernější a výrazně rychlejší HiSLIP, případně nízkoúrovňovou komunikaci přes síťový socket nebo telnet (i bez vrstvy VISA).

**Klíčové pojmy:** `LXI`, `Webový server`, `IVI ovladač`, `VXI-11`, `HiSLIP`

</details>

### Otázka 10 `[Zkouška]` *(zdroj: 01. Automatizovaná měřicí pracoviště.pdf, s. 56)*

**Popište typy vstupů a výstupů objektu v grafickém prostředí Keysight VEE Pro a podmínku jeho aktivace.**

<details><summary>Nápověda</summary>

Rozlište umístění datových a sekvenčních pinů a roli asynchronních řídicích vstupů.

</details>

<details><summary>Vzorová odpověď</summary>

Objekt v Keysight VEE Pro (zobrazený rozvinutý nebo jako ikona) může mít datové vstupy vlevo a datové výstupy vpravo, které předávají data a zároveň řídí běh programu. Dále má řídicí asynchronní vstupy, jež mění stav objektu bez vlivu na tok programu, a sekvenční vstupy nahoře a výstupy dole, které slouží čistě k určení posloupnosti aktivace. Při normálním běhu se objekt aktivuje v okamžiku, kdy jsou na všech jeho připojených datových i sekvenčních vstupech platná data.

**Klíčové pojmy:** `Keysight VEE Pro`, `Datové vstupy/výstupy`, `Sekvenční vstupy/výstupy`, `Asynchronní řídicí vstupy`, `Aktivace objektu`

</details>

---

## 4. Kvíz (30 otázek)

**1. [Základ]** Jakou komunikační sběrnici využívá moderní modulární standard AXIe (od roku 2009)? *(s. 5)*

- A) PCI Express
- B) GPIB (IEEE-488)
- C) RS-232
- D) VXI-11

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) PCI Express  
Stejně jako PXIe využívá modulární standard AXIe sběrnici PCI Express, ale nabízí větší prostor a výkon napájení.

</details>

**2. [Zkouška]** Jakou maximální napájecí a chladicí kapacitu na jeden slot nabízí standard AXIe oproti PXIe? *(s. 5)*

- A) Až 100 W oproti 25 W u PXIe
- B) Až 200 W oproti typickým 38 W u PXIe
- C) Až 240 W oproti 15 W u PXIe
- D) Až 500 W oproti 100 W u PXIe

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) Až 200 W oproti typickým 38 W u PXIe  
AXIe poskytuje až 200 W na slot (proti typickým 38 W na slot u PXIe) a 5,6× více místa pro zásuvnou kartu.

</details>

**3. [Základ]** V jakém roce bylo rozhraní HPIB standardizováno jako IEEE-488 (IEEE-488.1)? *(s. 7)*

- A) 1965
- B) 1987
- C) 1975
- D) 1990

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 1975  
HP vyvinula HPIB v roce 1965, standard IEEE-488.1 vznikl v roce 1975 (1 MB/s), IEEE-488.2 v roce 1987 a SCPI v roce 1990.

</details>

**4. [Zkouška]** Jak se nazýval strukturovaný komunikační jazyk vyvinutý společností HP v 80. letech, z něhož v roce 1990 vznikl standard SCPI? *(s. 8)*

- A) R2D2
- B) USBTMC
- C) HiSLIP
- D) TMSL

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) TMSL  
TMSL (Test and Measurement Systems Language) navrhla firma HP koncem 80. let a v roce 1990 jej uvolnila konsorciu SCPI.

</details>

**5. [Základ]** Kolik tříd přístrojů je definováno v rámci specifikace IVI ovladačů? *(s. 19)*

- A) 13
- B) 8
- C) 10
- D) 16

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) 13  
V rámci IVI je definováno 13 tříd přístrojů (od IviDmm a IviScope až po IviDigitizer a IviCounter).

</details>

**6. [Zkouška]** Která vlastnost IVI ovladačů odstraňuje redundantní komunikaci ukládáním aktuálního nastavení přístroje a urychluje tím měření? *(s. 17)*

- A) Range Checking
- B) State Caching
- C) Inherent Capabilities
- D) Class Extension

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) State Caching  
State Caching (ukládání stavu) uchovává stav přístroje v ovladači, takže neposílá nadbytečné příkazy a urychluje měření.

</details>

**7. [Chyták]** Která varianta IVI ovladače existuje pouze pro rozhraní IVI-C jako mezivrstva mezi vývojovým prostředím a ovladačem konkrétního přístroje? *(s. 18)*

- A) IVI Custom Specific Driver
- B) IVI Class-Compliant Specific Driver
- C) IVI Class Driver
- D) VEE Panel Driver

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) IVI Class Driver  
IVI Class Driver je dostupný pouze pro IVI-C a tvoří vrstvu mezi vývojovým prostředím a ovladačem pro konkrétní přístroj.

</details>

**8. [Základ]** Jaký tvar má VISA adresa pro přístroj připojený přes sériové rozhraní RS-232? *(s. 23)*

- A) GPIB0::1::INSTR
- B) USB0::1::INSTR
- C) TCPIP0::1::INSTR
- D) ASRL1::INSTR

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) ASRL1::INSTR  
Pro RS-232 používá VISA formát ASRLboard[::INSTR], například ASRL1::INSTR.

</details>

**9. [Zkouška]** Který nástroj v balíku Keysight IO Libraries Suite slouží k logování komunikace s přístroji pro vyhledávání chyb? *(s. 27)*

- A) IO Monitor
- B) Connection Expert
- C) Interactive IO
- D) Remote IO Server

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) IO Monitor  
IO Monitor loguje komunikaci s přístroji; Connection Expert vyhledává/konfiguruje přístroje a Interactive IO posílá jednotlivé SCPI příkazy.

</details>

**10. [Zkouška]** Jaké je napěťové pásmo pro logickou 1 na straně vysílače u rozhraní RS-232? *(s. 31)*

- A) +5 V až +15 V
- B) −5 V až −15 V
- C) −3 V až +3 V
- D) 0 V až +0,8 V

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) −5 V až −15 V  
U RS-232 odpovídá logická 1 zápornému napětí: −5 V až −15 V na vysílači (−3 V až −15 V na přijímači); +5 až +15 V je logická 0.

</details>

**11. [Chyták]** Jaká maximální délka kabelu je podle tabulky přípustná pro RS-232 při přenosové rychlosti 19 200 Bd (a při 2 400 Bd)? *(s. 31)*

- A) 5 m (při 2 400 Bd až 100 m)
- B) 20 m (při 2 400 Bd až 300 m)
- C) 15 m (při 2 400 Bd až 900 m)
- D) 100 m (při 2 400 Bd až 1 500 m)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) 15 m (při 2 400 Bd až 900 m)  
Pro 19 200 Bd je maximální délka 15 m (50 ft), pro 9 600 Bd je 150 m, pro 4 800 Bd 300 m a pro 2 400 Bd až 900 m (3 000 ft).

</details>

**12. [Zkouška]** Kolik zařízení lze maximálně připojit na jednu sběrnici GPIB a jaká je celková maximální délka kabelů? *(s. 45)*

- A) Max. 127 zařízení, celkem 5 m
- B) Max. 8 zařízení, celkem 15 m
- C) Max. 32 zařízení, celkem 100 m
- D) Max. 15 zařízení, celkem 20 m (2 m na přístroj)

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Max. 15 zařízení, celkem 20 m (2 m na přístroj)  
Sběrnice GPIB dovoluje řetězit maximálně 15 zařízení při celkové délce kabelu nejvýše 20 m (2 m na jeden přístroj).

</details>

**13. [Základ]** Jaký standard definuje komunikaci měřicích přístrojů přes rozhraní USB? *(s. 35)*

- A) USBTMC
- B) LXI
- C) HiSLIP
- D) VXI-11

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) USBTMC  
Většina moderních měřicích přístrojů podporuje standard USBTMC (USB Test and Measurement Class).

</details>

**14. [Zkouška]** Který komunikační protokol po rozhraní LAN dosáhl v testu přenosu 10 000 bodů (Keysight B2912A) nejrychlejšího času 9,0 ms? *(s. 44)*

- A) LAN (VXI-11)
- B) LAN (HiSLIP)
- C) LAN (socket)
- D) USB 2.0

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) LAN (HiSLIP)  
LAN (HiSLIP) přenesl 10 000 bodů v binární podobě za 9,0 ± 0,3 ms (proti 90 ms u USB 2.0, 94 ms u LAN socket a 144 ms u VXI-11).

</details>

**15. [Chyták]** Co přesně vyjadřuje hlavička binárního bloku `#220` podle standardu IEEE 488.2? *(s. 43)*

- A) 220 datových bytů
- B) 20 prvků po 2 bytech (celkem 40 bytů)
- C) Následuje 2ciferné číslo udávající délku bloku 20 bytů
- D) Verzi protokolu 2 a 20 bitů na vzorek

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** C) Následuje 2ciferné číslo udávající délku bloku 20 bytů  
Formát je #<počet_následujících_číslic><počet_bytů><data>: číslice 2 znamená, že délka bloku (20 bytů, např. pět 32bitových čísel) je zapsána dvěma číslicemi.

</details>

**16. [Zkouška]** Co označují složené závorky `{ }` v dokumentaci syntaxe příkazů SCPI? *(s. 47)*

- A) Volitelnou část příkazu, kterou lze vynechat
- B) Číselnou hodnotu parametru
- C) Oddělení dvou příkazů na jednom řádku
- D) Výběr z možností nebo část, kterou lze opakovat 0× i vícekrát

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** D) Výběr z možností nebo část, kterou lze opakovat 0× i vícekrát  
Složené závorky { } označují výběr z možností (např. {<range>|MIN|MAX}) nebo opakovatelnou část (0× i vícekrát); volitelná část se zapisuje v [ ].

</details>

**17. [Základ]** Který společný příkaz IEEE 488.2 slouží ke spuštění základního vnitřního testu přístroje (self-test query)? *(s. 49)*

- A) *TST?
- B) *RST
- C) *IDN?
- D) *CLS

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** A) *TST?  
*TST? vrátí výsledek základního self-testu; *RST resetuje přístroj, *IDN? vrací identifikaci a *CLS maže stavové registry.

</details>

**18. [Zkouška]** Která edice prostředí Keysight VEE Pro je určena výhradně ke spouštění již navržených ovládacích programů? *(s. 53)*

- A) VEE Express
- B) VEE Pro Runtime
- C) VEE Panel Driver
- D) VEE Plug&Play

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** B) VEE Pro Runtime  
VEE Pro Runtime slouží pouze ke spouštění navržených programů; VEE Pro je plné vývojové prostředí a VEE Express je omezená verze k DAQ jednotkám.

</details>

**19. [Základ]** K jednomu sériovému portu RS-232 počítače lze standardně připojit současně až 15 měřicích přístrojů zřetězením konektorů. *(s. 32)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. RS-232 má topologii point-to-point (k jednomu portu jen jeden přístroj). Řetězení až 15 přístrojů je vlastností sběrnice GPIB.

</details>

**20. [Zkouška]** U rozhraní GPIB odpovídá logické úrovni 1 (TRUE) nízké napětí L (< 0,8 V) a logické úrovni 0 (FALSE) vysoké napětí H (> 2 V). *(s. 33)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Sběrnice GPIB využívá TTL úrovně se zápornou (inverzní) logikou: log. 1 ~ L (< 0,8 V) a log. 0 ~ H (> 2 V).

</details>

**21. [Chyták]** Příkaz *WAI pozastaví řídicí počítač v odesílání dalších příkazů až do dokončení všech rozpracovaných „overlapped“ operací v přístroji. *(s. 51)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. *WAI nebrání počítači v posílání dalších příkazů – pouze říká přístroji, aby počkal se zpracováním dalších příkazů. Počítač pozastaví až dotaz *OPC?.

</details>

**22. [Zkouška]** Všech LXI přístrojů se týká požadavek na dostupnost IVI ovladače a možnost přístupu přes vestavěné webové rozhraní. *(s. 39)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Pravda  
Pravda. Standard LXI z roku 2005 definuje, že ke všem LXI přístrojům je k dispozici IVI ovladač a všechny umožňují přístup přes webový server.

</details>

**23. [Chyták]** Při současné instalaci NI-VISA a Keysight VISA je nutné nainstalovat nejprve Keysight VISA a poté NI-VISA v režimu „side-by-side“. *(s. 25)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Je to přesně naopak: NI-VISA lze instalovat jen jako primární, proto se instaluje jako první, a poté se instaluje Keysight VISA v režimu „side-by-side“.

</details>

**24. [Základ]** V grafickém prostředí Keysight VEE Pro mají řídicí asynchronní vstupy přímý vliv na řízení pořadí běhu programu. *(s. 56)*

- Pravda / Nepravda

<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** Nepravda  
Nepravda. Řídicí asynchronní vstupy mění stav objektu, ale na řízení běhu programu nemají vliv; k řízení toku slouží datové a sekvenční vstupy/výstupy.

</details>

**25. [Základ]** Rozšíření sběrnice GPIB představené v roce 1993 firmou National Instruments s přenosovou rychlostí až 8 MB/s se označuje zkratkou ___. *(s. 7)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** HS488  
Rozšíření HS488 (High Speed) z roku 1993 zvýšilo maximální přenosovou rychlost GPIB z 1 MB/s až na 8 MB/s.

</details>

**26. [Základ]** Softwarová vrstva sjednocující komunikaci mezi počítačem a měřicími přístroji bez ohledu na použité fyzické rozhraní se nazývá ___. *(s. 22)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** VISA  
VISA (Virtual Instrument Software Architecture) poskytuje jednotné API pro komunikaci přes USB, GPIB, LAN i RS-232.

</details>

**27. [Zkouška]** Uživatelsky volitelné označení přístroje ve vrstvě VISA, které lze v programu použít místo pevné adresy, se nazývá VISA přezdívka neboli ___. *(s. 24)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** alias  
VISA aliases (přezdívky) umožňují v programu odkazovat na logické jméno a snadno mu v I/O softwaru přiřadit jiný fyzický přístroj.

</details>

**28. [Zkouška]** Pro přepnutí formátu přenášených dat na binární podobu místo textu se u většiny přístrojů používá SCPI příkaz FORMat:DATA ___. *(s. 43)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** REAL  
Příkaz má syntaxi FORMat[:DATA] ASCII|REAL; volba REAL přepíná přenos dat do binárního formátu.

</details>

**29. [Chyták]** Příkazy podle IEEE 488.2, během jejichž zpracování mohou být paralelně zpracovávány další příkazy, se označují anglickým termínem ___. *(s. 50)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** overlapped  
IEEE 488.2 definuje příkazy „sequential“ (musí být dokončeny před dalším) a „overlapped“ (další příkazy lze zpracovávat již během čekání).

</details>

**30. [Zkouška]** Společný příkaz IEEE 488.2, který vrací unikátní identifikační řetězec daného měřicího přístroje, má tvar ___. *(s. 49)*


<details><summary>Správná odpověď a vysvětlení</summary>

**Odpověď:** *IDN?  
Dotazový příkaz *IDN? vrací identifikační řetězec přístroje (výrobce, model, sériové číslo, verzi firmwaru).

</details>
