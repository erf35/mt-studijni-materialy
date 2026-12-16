/* Clean, theme-aware inline SVG engineering diagrams for Měřicí technika (MT 00–13) */
window.MT_DIAGRAMS = {
  mt_overview: {
    title: "Mapa měřicího řetězce a okruhů předmětu Měřicí technika",
    caption: "Čtyři pilíře kurzu MT: metrologie a nejistoty, analogové zpracování signálů, digitalizace a přístroje, a optoelektronické měření (vlákna a lasery).",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Mapa okruhů Měřicí techniky" class="mt-svg">
      <rect x="215" y="10" width="330" height="36" rx="10" class="svg-card"/>
      <text x="380" y="33" text-anchor="middle" class="svg-title">MĚŘICÍ TECHNIKA (FAI UTB · MT 1–13)</text>
      <path d="M380 46 V64 M100 64 H660 M100 64 V80 M286 64 V80 M474 64 V80 M660 64 V80" fill="none" class="svg-edge"/>
      <g transform="translate(14,80)">
        <rect x="0" y="0" width="172" height="156" rx="12" class="svg-card"/>
        <text x="86" y="24" text-anchor="middle" class="svg-title">1. Základy &amp; Metrologie</text>
        <text x="86" y="44" text-anchor="middle" class="svg-meta">MT 1–3</text>
        <text x="86" y="68" text-anchor="middle" class="svg-sub">• GPIB, PXIe, LXI, SCPI</text>
        <text x="86" y="86" text-anchor="middle" class="svg-sub">• 7 jednotek SI &amp; etalony</text>
        <text x="86" y="104" text-anchor="middle" class="svg-sub">• Nejistoty u_A, u_B, U</text>
        <text x="86" y="132" text-anchor="middle" class="svg-meta">Přesnost · kalibrace</text>
      </g>
      <g transform="translate(200,80)">
        <rect x="0" y="0" width="172" height="156" rx="12" class="svg-card"/>
        <text x="86" y="24" text-anchor="middle" class="svg-title">2. Signály &amp; Analog</text>
        <text x="86" y="44" text-anchor="middle" class="svg-meta">MT 4–6, 8</text>
        <text x="86" y="68" text-anchor="middle" class="svg-sub">• Šum, SNR, stínění</text>
        <text x="86" y="86" text-anchor="middle" class="svg-sub">• Impedanční přizpůsobení</text>
        <text x="86" y="104" text-anchor="middle" class="svg-sub">• Operační zesilovače</text>
        <text x="86" y="122" text-anchor="middle" class="svg-sub">• Filtry DP, HP, PP, PZ</text>
        <text x="86" y="142" text-anchor="middle" class="svg-meta">Z_0 = 50 Ω · ZZV · −3 dB</text>
      </g>
      <g transform="translate(388,80)">
        <rect x="0" y="0" width="172" height="156" rx="12" class="svg-card"/>
        <text x="86" y="24" text-anchor="middle" class="svg-title">3. Převodníky &amp; Přístroje</text>
        <text x="86" y="44" text-anchor="middle" class="svg-meta">MT 7, 9–11</text>
        <text x="86" y="68" text-anchor="middle" class="svg-sub">• A/D &amp; D/A, Nyquist</text>
        <text x="86" y="86" text-anchor="middle" class="svg-sub">• DMM, True RMS, 4W</text>
        <text x="86" y="104" text-anchor="middle" class="svg-sub">• Generátory DDS, FFT</text>
        <text x="86" y="122" text-anchor="middle" class="svg-sub">• Osciloskopy DSO, sondy</text>
        <text x="86" y="142" text-anchor="middle" class="svg-meta">f_s ≥ 2·f_max · 10:1</text>
      </g>
      <g transform="translate(574,80)">
        <rect x="0" y="0" width="172" height="156" rx="12" class="svg-card"/>
        <text x="86" y="24" text-anchor="middle" class="svg-title">4. Optoelektronika</text>
        <text x="86" y="44" text-anchor="middle" class="svg-meta">MT 12–13</text>
        <text x="86" y="68" text-anchor="middle" class="svg-sub">• Optická vlákna, TIR, NA</text>
        <text x="86" y="86" text-anchor="middle" class="svg-sub">• SMF/MMF, disperze, WDM</text>
        <text x="86" y="104" text-anchor="middle" class="svg-sub">• Stimulovaná emise</text>
        <text x="86" y="122" text-anchor="middle" class="svg-sub">• Rezonátor, třídy laserů</text>
        <text x="86" y="142" text-anchor="middle" class="svg-meta">850 / 1310 / 1550 nm</text>
      </g>
    </svg>`
  },

  automated_workstation: {
    title: "Architektura automatizovaného měřicího pracoviště",
    caption: "Řídicí PC komunikuje přes vrstvu VISA/IVI a jazyk SCPI po sběrnicích GPIB, USB, LAN/LXI nebo modulárních rámech PXIe/AXIe s měřicími přístroji.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Architektura automatizovaného měřicího pracoviště" class="mt-svg">
      <!-- PC / Software stack -->
      <rect x="18" y="22" width="210" height="206" rx="12" class="svg-card"/>
      <text x="123" y="46" text-anchor="middle" class="svg-title">Řídicí PC (Software)</text>
      <rect x="34" y="60" width="178" height="36" rx="8" class="svg-pill-blue"/>
      <text x="123" y="82" text-anchor="middle" class="svg-bold">LabVIEW / Python / MATLAB</text>
      <rect x="34" y="108" width="178" height="36" rx="8" class="svg-pill-green"/>
      <text x="123" y="130" text-anchor="middle" class="svg-bold">Ovladače IVI / SCPI (*IDN?)</text>
      <rect x="34" y="156" width="178" height="36" rx="8" class="svg-pill-amber"/>
      <text x="123" y="178" text-anchor="middle" class="svg-bold">Vrstva VISA (jednotné API)</text>
      <text x="123" y="214" text-anchor="middle" class="svg-sub">Sběr dat · automatizace · protokol</text>

      <!-- Bus column -->
      <path d="M228 125 H278" class="svg-edge"/>
      <rect x="278" y="22" width="186" height="206" rx="12" class="svg-card"/>
      <text x="371" y="46" text-anchor="middle" class="svg-title">Sběrnice &amp; Rozhraní</text>
      <rect x="292" y="58" width="158" height="28" rx="6" class="svg-pill-blue"/>
      <text x="371" y="76" text-anchor="middle" class="svg-small">GPIB (IEEE 488, 1–8 MB/s)</text>
      <rect x="292" y="94" width="158" height="28" rx="6" class="svg-pill-green"/>
      <text x="371" y="112" text-anchor="middle" class="svg-small">USB (USBTMC) / RS-232</text>
      <rect x="292" y="130" width="158" height="28" rx="6" class="svg-pill-purple"/>
      <text x="371" y="148" text-anchor="middle" class="svg-small">LAN / LXI (Ethernet, web)</text>
      <rect x="292" y="166" width="158" height="44" rx="6" class="svg-pill-amber"/>
      <text x="371" y="185" text-anchor="middle" class="svg-bold">Modulární rámy</text>
      <text x="371" y="201" text-anchor="middle" class="svg-sub">PXI / PXIe · VXI · AXIe</text>

      <!-- Instruments & DUT -->
      <path d="M464 78 H514 M464 172 H514" class="svg-edge"/>
      <rect x="514" y="24" width="228" height="72" rx="10" class="svg-card"/>
      <text x="628" y="50" text-anchor="middle" class="svg-title">Zdroje &amp; Generátory (AWG)</text>
      <text x="628" y="70" text-anchor="middle" class="svg-sub">Buzení měřeného objektu (DUT)</text>

      <rect x="556" y="110" width="144" height="34" rx="8" class="svg-pill-red"/>
      <text x="628" y="131" text-anchor="middle" class="svg-bold">Měřený objekt (DUT)</text>
      <path d="M628 96 V110 M628 144 V158" class="svg-edge"/>

      <rect x="514" y="158" width="228" height="70" rx="10" class="svg-card"/>
      <text x="628" y="184" text-anchor="middle" class="svg-title">Měřicí přístroje (DMM / DSO)</text>
      <text x="628" y="204" text-anchor="middle" class="svg-sub">Snímání odezvy → přenos zpět do PC</text>
    </svg>`
  },

  si_metrology: {
    title: "7 základních jednotek SI (redefinice 2019) a metrologická návaznost",
    caption: "Všech 7 základních jednotek soustavy SI je od roku 2019 pevně definováno pomocí přesných hodnot 7 definičních fyzikálních konstant.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="7 základních jednotek SI a definiční konstanty" class="mt-svg">
      <rect x="14" y="12" width="732" height="126" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">7 základních jednotek SI a jejich definiční konstanty (od 20. 5. 2019)</text>
      <g transform="translate(26,46)">
        <rect x="0" y="0" width="96" height="78" rx="8" class="svg-pill-blue"/>
        <text x="48" y="22" text-anchor="middle" class="svg-title">s (čas)</text>
        <text x="48" y="44" text-anchor="middle" class="svg-meta">Δν_Cs</text>
        <text x="48" y="64" text-anchor="middle" class="svg-sub">9,192 GHz</text>

        <rect x="102" y="0" width="96" height="78" rx="8" class="svg-pill-green"/>
        <text x="150" y="22" text-anchor="middle" class="svg-title">m (délka)</text>
        <text x="150" y="44" text-anchor="middle" class="svg-meta">c</text>
        <text x="150" y="64" text-anchor="middle" class="svg-sub">299 792 458</text>

        <rect x="204" y="0" width="96" height="78" rx="8" class="svg-pill-amber"/>
        <text x="252" y="22" text-anchor="middle" class="svg-title">kg (hmot.)</text>
        <text x="252" y="44" text-anchor="middle" class="svg-meta">h (Planck)</text>
        <text x="252" y="64" text-anchor="middle" class="svg-sub">6,626·10⁻³⁴</text>

        <rect x="306" y="0" width="96" height="78" rx="8" class="svg-pill-red"/>
        <text x="354" y="22" text-anchor="middle" class="svg-title">A (proud)</text>
        <text x="354" y="44" text-anchor="middle" class="svg-meta">e (náboj)</text>
        <text x="354" y="64" text-anchor="middle" class="svg-sub">1,602·10⁻¹⁹</text>

        <rect x="408" y="0" width="96" height="78" rx="8" class="svg-pill-purple"/>
        <text x="456" y="22" text-anchor="middle" class="svg-title">K (teplota)</text>
        <text x="456" y="44" text-anchor="middle" class="svg-meta">k (Boltzm.)</text>
        <text x="456" y="64" text-anchor="middle" class="svg-sub">1,380·10⁻²³</text>

        <rect x="510" y="0" width="96" height="78" rx="8" class="svg-pill-blue"/>
        <text x="558" y="22" text-anchor="middle" class="svg-title">mol (látk.)</text>
        <text x="558" y="44" text-anchor="middle" class="svg-meta">N_A</text>
        <text x="558" y="64" text-anchor="middle" class="svg-sub">6,022·10²³</text>

        <rect x="612" y="0" width="96" height="78" rx="8" class="svg-pill-green"/>
        <text x="660" y="22" text-anchor="middle" class="svg-title">cd (svít.)</text>
        <text x="660" y="44" text-anchor="middle" class="svg-meta">K_cd</text>
        <text x="660" y="64" text-anchor="middle" class="svg-sub">683 lm/W</text>
      </g>

      <!-- Traceability pyramid -->
      <rect x="14" y="152" width="732" height="86" rx="12" class="svg-card"/>
      <text x="380" y="174" text-anchor="middle" class="svg-title">Řetězec metrologické návaznosti (kalibrace &amp; ověřování)</text>
      <rect x="30" y="188" width="150" height="36" rx="8" class="svg-pill-purple"/>
      <text x="105" y="210" text-anchor="middle" class="svg-bold">Primární etalon (BIPM)</text>
      <path d="M180 206 H212" class="svg-edge"/>
      <rect x="212" y="188" width="150" height="36" rx="8" class="svg-pill-blue"/>
      <text x="287" y="210" text-anchor="middle" class="svg-bold">Státní etalon (ČMI)</text>
      <path d="M362 206 H394" class="svg-edge"/>
      <rect x="394" y="188" width="150" height="36" rx="8" class="svg-pill-green"/>
      <text x="469" y="210" text-anchor="middle" class="svg-bold">Hlavní / pracovní etalon</text>
      <path d="M544 206 H576" class="svg-edge"/>
      <rect x="576" y="188" width="154" height="36" rx="8" class="svg-pill-amber"/>
      <text x="653" y="210" text-anchor="middle" class="svg-bold">Pracovní měřidlo</text>
    </svg>`
  },

  uncertainty_flow: {
    title: "Postup výpočtu nejistoty měření (GUM: u_A, u_B, u_C, U)",
    caption: "Nejistota typu A (statistická z opakovaných měření) a typu B (z parametrů přístroje a rozdělení) se skládají do kombinované u_C a rozšířené U = k·u_C.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Postup výpočtu nejistoty měření" class="mt-svg">
      <!-- Type A -->
      <rect x="16" y="18" width="235" height="96" rx="12" class="svg-card"/>
      <rect x="28" y="28" width="211" height="24" rx="6" class="svg-pill-blue"/>
      <text x="133" y="44" text-anchor="middle" class="svg-bold">Nejistota typu A (u_A)</text>
      <text x="133" y="68" text-anchor="middle" class="svg-small">Statistická (opakovaná měření n)</text>
      <text x="133" y="88" text-anchor="middle" class="svg-meta">u_A = s / √n = √[Σ(x_i−x̄)² / n(n−1)]</text>
      <text x="133" y="105" text-anchor="middle" class="svg-sub">Roste-li n → u_A klesá s 1/√n</text>

      <!-- Type B -->
      <rect x="16" y="132" width="235" height="100" rx="12" class="svg-card"/>
      <rect x="28" y="142" width="211" height="24" rx="6" class="svg-pill-amber"/>
      <text x="133" y="158" text-anchor="middle" class="svg-bold">Nejistota typu B (u_B)</text>
      <text x="133" y="180" text-anchor="middle" class="svg-small">Nestatistická (katalog, třída přesnosti)</text>
      <text x="133" y="200" text-anchor="middle" class="svg-meta">u_B = Δ_max / χ</text>
      <text x="133" y="218" text-anchor="middle" class="svg-sub">Rovnoměrné: χ=√3 · Trojúh.: √6 · Norm.: 2–3</text>

      <!-- Connectors -->
      <path d="M251 66 H286 V125 M251 182 H286 V125 M286 125 H314" fill="none" class="svg-edge"/>

      <!-- Combined u_C -->
      <rect x="314" y="62" width="206" height="126" rx="12" class="svg-card"/>
      <rect x="326" y="74" width="182" height="24" rx="6" class="svg-pill-green"/>
      <text x="417" y="90" text-anchor="middle" class="svg-bold">Kombinovaná u_C</text>
      <text x="417" y="116" text-anchor="middle" class="svg-meta">u_C = √(u_A² + u_B²)</text>
      <text x="417" y="138" text-anchor="middle" class="svg-sub">Nepřímé měření Y = f(X₁, X₂…):</text>
      <text x="417" y="156" text-anchor="middle" class="svg-small">u_C(y) = √Σ[(∂f/∂x_i · u(x_i))²]</text>
      <text x="417" y="176" text-anchor="middle" class="svg-sub">A_i = ∂f/∂x_i (koeficient citlivosti)</text>

      <!-- Arrow to U -->
      <path d="M520 125 H552" class="svg-edge"/>

      <!-- Expanded U -->
      <rect x="552" y="42" width="192" height="166" rx="12" class="svg-card"/>
      <rect x="564" y="54" width="168" height="24" rx="6" class="svg-pill-purple"/>
      <text x="648" y="70" text-anchor="middle" class="svg-bold">Rozšířená nejistota U</text>
      <text x="648" y="100" text-anchor="middle" class="svg-title">U = k · u_C</text>
      <text x="648" y="124" text-anchor="middle" class="svg-meta">k = 2 → spolehlivost ~95 %</text>
      <text x="648" y="144" text-anchor="middle" class="svg-sub">k = 1 (~68 %) · k = 3 (~99,7 %)</text>
      <rect x="564" y="160" width="168" height="36" rx="8" class="svg-pill-blue"/>
      <text x="648" y="182" text-anchor="middle" class="svg-bold">Výsledek: Y = y ± U (k=2)</text>
    </svg>`
  },

  signals_noise: {
    title: "Signály, druhy šumu a odstup signálu od šumu (SNR)",
    caption: "Srovnání spektrální hustoty šumu (bílý vs. růžový 1/f), princip SNR v decibelech a základní mechanismy vazeb rušení (galvanická, kapacitní, induktivní).",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Spektrum šumu a vazby rušení" class="mt-svg">
      <!-- Left: Noise spectrum -->
      <rect x="16" y="16" width="356" height="218" rx="12" class="svg-card"/>
      <text x="194" y="38" text-anchor="middle" class="svg-title">Spektrální hustota šumu S(f)</text>
      <line x1="56" y1="192" x2="346" y2="192" class="svg-axis"/>
      <line x1="56" y1="56" x2="56" y2="192" class="svg-axis"/>
      <text x="342" y="210" text-anchor="end" class="svg-sub">f (log)</text>
      <text x="48" y="64" text-anchor="end" class="svg-sub">S(f)</text>
      <!-- 1/f pink noise + white floor -->
      <path d="M64 70 Q110 135 170 150 L340 150" class="svg-curve-red"/>
      <line x1="56" y1="150" x2="340" y2="150" class="svg-dash"/>
      <line x1="158" y1="64" x2="158" y2="192" class="svg-dash-accent"/>
      <text x="108" y="92" text-anchor="middle" class="svg-bold">1/f (růžový)</text>
      <text x="108" y="108" text-anchor="middle" class="svg-sub">blikavý šum</text>
      <text x="255" y="138" text-anchor="middle" class="svg-bold">Bílý šum (tepelný + výstřelový)</text>
      <text x="255" y="172" text-anchor="middle" class="svg-meta">U_n = √(4·k·T·R·Δf)</text>
      <text x="164" y="76" class="svg-sub">f_c (rohový)</text>

      <!-- Right: SNR & Interference -->
      <rect x="388" y="16" width="356" height="218" rx="12" class="svg-card"/>
      <text x="566" y="38" text-anchor="middle" class="svg-title">SNR a potlačení rušení (EMI)</text>
      <rect x="406" y="52" width="320" height="44" rx="8" class="svg-pill-blue"/>
      <text x="566" y="70" text-anchor="middle" class="svg-meta">SNR = 10·log₁₀(P_s/P_n) = 20·log₁₀(U_s/U_n) [dB]</text>
      <text x="566" y="88" text-anchor="middle" class="svg-sub">+6 dB = 2× napětí · +20 dB = 10× napětí (100× výkon)</text>

      <rect x="406" y="108" width="154" height="52" rx="8" class="svg-pill-amber"/>
      <text x="483" y="128" text-anchor="middle" class="svg-bold">Kapacitní vazba</text>
      <text x="483" y="146" text-anchor="middle" class="svg-sub">El. pole → stínění (1 bod)</text>

      <rect x="572" y="108" width="154" height="52" rx="8" class="svg-pill-green"/>
      <text x="649" y="128" text-anchor="middle" class="svg-bold">Induktivní vazba</text>
      <text x="649" y="146" text-anchor="middle" class="svg-sub">Mag. pole → kroucený pár</text>

      <rect x="406" y="170" width="320" height="48" rx="8" class="svg-pill-purple"/>
      <text x="566" y="190" text-anchor="middle" class="svg-bold">Galvanická vazba (zemní smyčky)</text>
      <text x="566" y="208" text-anchor="middle" class="svg-sub">Řešení: hvězdicové zemnění, diferenciální vstup, oddělení</text>
    </svg>`
  },

  impedance_matching: {
    title: "Impedanční přizpůsobení: napěťové vs. výkonové (Z_L = Z_S*)",
    caption: "Pro maximální přenos napětí platí R_L ≫ R_S; pro maximální přenos výkonu a potlačení odrazů na VF vedení platí R_L = R_S = Z_0 (typicky 50 Ω).",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Impedanční přizpůsobení a přenos výkonu" class="mt-svg">
      <!-- Left: Circuit -->
      <rect x="16" y="16" width="340" height="218" rx="12" class="svg-card"/>
      <text x="186" y="38" text-anchor="middle" class="svg-title">Zdroj — Vedení (Z_0) — Zátěž (Z_L)</text>
      <!-- Source circle -->
      <circle cx="64" cy="118" r="22" fill="none" class="svg-edge"/>
      <text x="64" y="123" text-anchor="middle" class="svg-bold">U_0</text>
      <path d="M64 96 V72 H106 M64 140 V168 H312 V140" fill="none" class="svg-edge"/>
      <!-- Z_S box -->
      <rect x="106" y="60" width="54" height="24" rx="4" class="svg-pill-amber"/>
      <text x="133" y="76" text-anchor="middle" class="svg-bold">Z_S</text>
      <!-- Coax / Z_0 -->
      <path d="M160 72 H194 M262 72 H312 V96" fill="none" class="svg-edge"/>
      <rect x="194" y="60" width="68" height="24" rx="10" class="svg-pill-blue"/>
      <text x="228" y="76" text-anchor="middle" class="svg-bold">Z_0 = 50 Ω</text>
      <!-- Z_L box -->
      <rect x="296" y="96" width="32" height="44" rx="4" class="svg-pill-green"/>
      <text x="312" y="122" text-anchor="middle" class="svg-bold">Z_L</text>

      <text x="186" y="196" text-anchor="middle" class="svg-meta">Činitel odrazu: Γ = (Z_L − Z_0) / (Z_L + Z_0)</text>
      <text x="186" y="216" text-anchor="middle" class="svg-sub">PSV (VSWR) = (1 + |Γ|) / (1 − |Γ|) · Ideál: Γ = 0, PSV = 1</text>

      <!-- Right: Power & Efficiency curves -->
      <rect x="372" y="16" width="372" height="218" rx="12" class="svg-card"/>
      <text x="558" y="38" text-anchor="middle" class="svg-title">Přenos výkonu P_L a účinnost η dle R_L / R_S</text>
      <line x1="414" y1="184" x2="722" y2="184" class="svg-axis"/>
      <line x1="414" y1="58" x2="414" y2="184" class="svg-axis"/>
      <line x1="516" y1="58" x2="516" y2="184" class="svg-dash-accent"/>
      <!-- P_L curve peaking at R_L = R_S -->
      <path d="M414 184 Q465 66 516 74 T718 150" class="svg-curve-blue"/>
      <!-- Efficiency curve rising -->
      <path d="M414 184 Q490 120 560 95 T718 68" class="svg-curve-green"/>
      <circle cx="516" cy="74" r="4.5" class="svg-dot-blue"/>
      <circle cx="516" cy="126" r="4.5" class="svg-dot-green"/>
      <text x="516" y="202" text-anchor="middle" class="svg-meta">R_L = R_S</text>
      <text x="582" y="72" class="svg-bold">P_max (η = 50 %)</text>
      <text x="640" y="96" class="svg-sub">Účinnost η → 100 %</text>
      <text x="640" y="114" class="svg-sub">(Napěťové: R_L ≫ R_S)</text>
      <text x="720" y="202" text-anchor="end" class="svg-sub">R_L / R_S</text>
    </svg>`
  },

  opamp_circuits: {
    title: "Základní zapojení operačního zesilovače (OZ) se zápornou zpětnou vazbou",
    caption: "Ideální OZ (A_u→∞, R_in→∞, R_out→0) drží u_+ = u_- (virtuální zkrat). Zesílení určuje čistě poměr zpětnovazebních rezistorů.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Zapojení operačního zesilovače" class="mt-svg">
      <!-- 1. Inverting -->
      <g transform="translate(14,16)">
        <rect x="0" y="0" width="234" height="218" rx="12" class="svg-card"/>
        <text x="117" y="24" text-anchor="middle" class="svg-title">Invertující zesilovač</text>
        <!-- Triangle -->
        <polygon points="104,76 104,136 164,106" fill="none" class="svg-edge"/>
        <text x="114" y="96" class="svg-bold">−</text>
        <text x="114" y="124" class="svg-bold">+</text>
        <!-- R1 and R2 -->
        <path d="M22 92 H42 M74 92 H104 M86 92 V56 H104 M138 56 H178 V106 M164 106 H212 M104 120 H84 V148" fill="none" class="svg-edge"/>
        <rect x="42" y="84" width="32" height="16" rx="3" class="svg-pill-blue"/>
        <text x="58" y="96" text-anchor="middle" class="svg-small">R₁</text>
        <rect x="104" y="48" width="34" height="16" rx="3" class="svg-pill-amber"/>
        <text x="121" y="60" text-anchor="middle" class="svg-small">R₂</text>
        <line x1="74" y1="148" x2="94" y2="148" class="svg-edge"/>
        <text x="20" y="84" class="svg-sub">u_in</text>
        <text x="196" y="98" class="svg-sub">u_out</text>
        <rect x="16" y="166" width="202" height="38" rx="8" class="svg-pill-blue"/>
        <text x="117" y="189" text-anchor="middle" class="svg-meta">A_u = − R₂ / R₁ · R_in = R₁</text>
      </g>

      <!-- 2. Non-inverting -->
      <g transform="translate(263,16)">
        <rect x="0" y="0" width="234" height="218" rx="12" class="svg-card"/>
        <text x="117" y="24" text-anchor="middle" class="svg-title">Neinvertující zesilovač</text>
        <polygon points="104,76 104,136 164,106" fill="none" class="svg-edge"/>
        <text x="114" y="96" class="svg-bold">+</text>
        <text x="114" y="124" class="svg-bold">−</text>
        <path d="M24 92 H104 M164 106 H212 M178 106 V148 H138 M104 148 H84 V120 H104 M84 148 H64 M32 148 H22 V158" fill="none" class="svg-edge"/>
        <rect x="104" y="140" width="34" height="16" rx="3" class="svg-pill-amber"/>
        <text x="121" y="152" text-anchor="middle" class="svg-small">R₂</text>
        <rect x="32" y="140" width="32" height="16" rx="3" class="svg-pill-blue"/>
        <text x="48" y="152" text-anchor="middle" class="svg-small">R₁</text>
        <text x="22" y="84" class="svg-sub">u_in</text>
        <text x="196" y="98" class="svg-sub">u_out</text>
        <rect x="16" y="166" width="202" height="38" rx="8" class="svg-pill-green"/>
        <text x="117" y="189" text-anchor="middle" class="svg-meta">A_u = 1 + R₂/R₁ · R_in → ∞</text>
      </g>

      <!-- 3. Follower & Key params -->
      <g transform="translate(512,16)">
        <rect x="0" y="0" width="234" height="218" rx="12" class="svg-card"/>
        <text x="117" y="24" text-anchor="middle" class="svg-title">Sledovač &amp; Reálné limity</text>
        <rect x="16" y="38" width="202" height="44" rx="8" class="svg-pill-purple"/>
        <text x="117" y="56" text-anchor="middle" class="svg-bold">Napěťový sledovač (A_u = 1)</text>
        <text x="117" y="74" text-anchor="middle" class="svg-sub">Impedanční oddělovač (R_in→∞)</text>

        <text x="22" y="106" class="svg-bold">Klíčové reálné parametry:</text>
        <text x="22" y="126" class="svg-sub">• GBW = A_u · f_m = konst.</text>
        <text x="22" y="144" class="svg-sub">• Slew Rate (SR) = du/dt_max</text>
        <text x="22" y="162" class="svg-sub">• CMRR (potlačení souhl. sig.)</text>
        <text x="22" y="180" class="svg-sub">• U_os (vstupní napěť. nesymetrie)</text>
        <text x="22" y="198" class="svg-sub">• Integrátor · Diferenciátor · Suma</text>
      </g>
    </svg>`
  },

  adc_dac_arch: {
    title: "Řetězec digitalizace signálu a srovnání architektur A/D převodníků",
    caption: "Antialiasingový filtr omezí f_max < f_s/2 (Nyquist), S/H podrží vzorek a ADC jej kvantuje s krokem q = U_ref / 2^N (SNR_max ≈ 6,02·N + 1,76 dB).",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Řetězec digitalizace a architektury ADC" class="mt-svg">
      <!-- Top pipeline -->
      <rect x="16" y="14" width="728" height="82" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">Řetězec A/D převodu (Shannon–Kotelnikův teorém: f_s &gt; 2·f_max)</text>
      <rect x="30" y="46" width="128" height="36" rx="8" class="svg-pill-amber"/>
      <text x="94" y="68" text-anchor="middle" class="svg-bold">Antialiasing DP</text>
      <path d="M158 64 H182" class="svg-edge"/>
      <rect x="182" y="46" width="128" height="36" rx="8" class="svg-pill-blue"/>
      <text x="246" y="68" text-anchor="middle" class="svg-bold">Vzorkovač (S/H)</text>
      <path d="M310 64 H334" class="svg-edge"/>
      <rect x="334" y="46" width="144" height="36" rx="8" class="svg-pill-green"/>
      <text x="406" y="68" text-anchor="middle" class="svg-bold">Kvantování (q = 1 LSB)</text>
      <path d="M478 64 H502" class="svg-edge"/>
      <rect x="502" y="46" width="110" height="36" rx="8" class="svg-pill-purple"/>
      <text x="557" y="68" text-anchor="middle" class="svg-bold">Kódování (N b)</text>
      <path d="M612 64 H636" class="svg-edge"/>
      <rect x="636" y="46" width="94" height="36" rx="8" class="svg-pill-red"/>
      <text x="683" y="68" text-anchor="middle" class="svg-bold">DSP / PC</text>

      <!-- Bottom comparison cards -->
      <g transform="translate(16,110)">
        <rect x="0" y="0" width="174" height="126" rx="12" class="svg-card"/>
        <text x="87" y="24" text-anchor="middle" class="svg-title">Paralelní (Flash)</text>
        <text x="87" y="44" text-anchor="middle" class="svg-meta">Nejrychlejší (GHz)</text>
        <text x="87" y="66" text-anchor="middle" class="svg-sub">• 2^N − 1 komparátorů</text>
        <text x="87" y="84" text-anchor="middle" class="svg-sub">• Rozlišení 6–8 bitů</text>
        <text x="87" y="106" text-anchor="middle" class="svg-sub">• Osciloskopy, radar</text>

        <rect x="184" y="0" width="174" height="126" rx="12" class="svg-card"/>
        <text x="271" y="24" text-anchor="middle" class="svg-title">SAR (Postup. aprox.)</text>
        <text x="271" y="44" text-anchor="middle" class="svg-meta">Zlatá střední cesta</text>
        <text x="271" y="66" text-anchor="middle" class="svg-sub">• Binární půlení (N taktů)</text>
        <text x="271" y="84" text-anchor="middle" class="svg-sub">• 10–18 bitů · kS/s–MS/s</text>
        <text x="271" y="106" text-anchor="middle" class="svg-sub">• MCU, DAQ karty</text>

        <rect x="368" y="0" width="174" height="126" rx="12" class="svg-card"/>
        <text x="455" y="24" text-anchor="middle" class="svg-title">Sigma-Delta (ΣΔ)</text>
        <text x="455" y="44" text-anchor="middle" class="svg-meta">Nejvyšší rozlišení</text>
        <text x="455" y="66" text-anchor="middle" class="svg-sub">• Převzorkování + noise sh.</text>
        <text x="455" y="84" text-anchor="middle" class="svg-sub">• 16–24 bitů · audio/senz.</text>
        <text x="455" y="106" text-anchor="middle" class="svg-sub">• Digitální decimace</text>

        <rect x="552" y="0" width="176" height="126" rx="12" class="svg-card"/>
        <text x="640" y="24" text-anchor="middle" class="svg-title">Dvojí integrace</text>
        <text x="640" y="44" text-anchor="middle" class="svg-meta">Potlačení 50 Hz</text>
        <text x="640" y="66" text-anchor="middle" class="svg-sub">• Pomalý, velmi přesný</text>
        <text x="640" y="84" text-anchor="middle" class="svg-sub">• Nezávislý na R, C, f_clk</text>
        <text x="640" y="106" text-anchor="middle" class="svg-sub">• Digitální multimetry</text>
      </g>
    </svg>`
  },

  analog_filters: {
    title: "Amplitudové charakteristiky kmitočtových filtrů (DP, HP, PP, PZ)",
    caption: "Čtyři základní typy filtrů, mezní kmitočet f_m při poklesu −3 dB (0,707·U_max) a strmost útlumu −20·n dB/dekádu pro filtr n-tého řádu.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Charakteristiky filtrů DP, HP, PP, PZ" class="mt-svg">
      <!-- 4 mini Bode plots -->
      <g transform="translate(14,16)">
        <rect x="0" y="0" width="174" height="148" rx="10" class="svg-card"/>
        <text x="87" y="22" text-anchor="middle" class="svg-title">Dolní propust (DP)</text>
        <line x1="22" y1="120" x2="158" y2="120" class="svg-axis"/>
        <line x1="22" y1="40" x2="22" y2="120" class="svg-axis"/>
        <path d="M24 56 H86 Q102 56 112 76 L152 118" class="svg-curve-blue"/>
        <line x1="98" y1="46" x2="98" y2="120" class="svg-dash-accent"/>
        <text x="98" y="136" text-anchor="middle" class="svg-meta">f_m (−3 dB)</text>

        <rect x="186" y="0" width="174" height="148" rx="10" class="svg-card"/>
        <text x="273" y="22" text-anchor="middle" class="svg-title">Horní propust (HP)</text>
        <line x1="208" y1="120" x2="344" y2="120" class="svg-axis"/>
        <line x1="208" y1="40" x2="208" y2="120" class="svg-axis"/>
        <path d="M214 118 L254 76 Q264 56 280 56 H340" class="svg-curve-green"/>
        <line x1="268" y1="46" x2="268" y2="120" class="svg-dash-accent"/>
        <text x="268" y="136" text-anchor="middle" class="svg-meta">f_m (−3 dB)</text>

        <rect x="372" y="0" width="174" height="148" rx="10" class="svg-card"/>
        <text x="459" y="22" text-anchor="middle" class="svg-title">Pásmová propust (PP)</text>
        <line x1="394" y1="120" x2="530" y2="120" class="svg-axis"/>
        <line x1="394" y1="40" x2="394" y2="120" class="svg-axis"/>
        <path d="M400 118 L430 62 Q459 48 488 62 L522 118" class="svg-curve-amber"/>
        <text x="459" y="136" text-anchor="middle" class="svg-meta">B = f_h − f_d · Q = f_0/B</text>

        <rect x="558" y="0" width="174" height="148" rx="10" class="svg-card"/>
        <text x="645" y="22" text-anchor="middle" class="svg-title">Pásmová zádrž (PZ)</text>
        <line x1="580" y1="120" x2="716" y2="120" class="svg-axis"/>
        <line x1="580" y1="40" x2="580" y2="120" class="svg-axis"/>
        <path d="M584 56 H616 L645 114 L674 56 H712" class="svg-curve-red"/>
        <text x="645" y="136" text-anchor="middle" class="svg-meta">Notch (např. 50 Hz)</text>
      </g>

      <!-- Bottom approximations bar -->
      <rect x="14" y="176" width="732" height="60" rx="12" class="svg-card"/>
      <text x="380" y="198" text-anchor="middle" class="svg-title">Aproximace přenosu: Butterworth (max. plochá) · Čebyšev (strmější, zvlnění) · Bessel (lineární fáze)</text>
      <text x="380" y="220" text-anchor="middle" class="svg-meta">1. řád RC: f_m = 1 / (2·π·R·C), strmost −20 dB/dek (−6 dB/okt) · n-tý řád: −20·n dB/dek</text>
    </svg>`
  },

  multimeter_methods: {
    title: "Principy měření multimetrem: 2vodičové vs. 4vodičové měření R a True RMS",
    caption: "Čtyřvodičová (Kelvinova) metoda eliminuje odpor přívodních vodičů R_ved při měření malých odporů; True RMS správně měří efektivní hodnotu nesinusových signálů.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="4vodičové měření odporu a True RMS" class="mt-svg">
      <!-- Left: 4-wire Kelvin -->
      <rect x="16" y="16" width="388" height="218" rx="12" class="svg-card"/>
      <text x="210" y="38" text-anchor="middle" class="svg-title">4vodičové (Kelvinovo) měření malých odporů</text>
      <!-- Current source -->
      <circle cx="62" cy="116" r="22" fill="none" class="svg-edge"/>
      <text x="62" y="121" text-anchor="middle" class="svg-bold">I_ref</text>
      <!-- Force leads -->
      <path d="M62 94 V64 H322 V96 M62 138 V170 H322 V140" fill="none" class="svg-curve-blue"/>
      <text x="180" y="58" text-anchor="middle" class="svg-small">Proudové vodiče (Force) — nesou I_ref</text>
      <!-- R_x -->
      <rect x="304" y="96" width="36" height="44" rx="5" class="svg-pill-amber"/>
      <text x="322" y="122" text-anchor="middle" class="svg-bold">R_x</text>
      <!-- Sense leads + Voltmeter -->
      <circle cx="196" cy="116" r="20" fill="none" class="svg-curve-green"/>
      <text x="196" y="121" text-anchor="middle" class="svg-bold">V</text>
      <path d="M196 96 V86 H292 V102 H304 M196 136 V148 H292 V134 H304" fill="none" class="svg-curve-green"/>
      <text x="210" y="196" text-anchor="middle" class="svg-meta">R_V → ∞ ⇒ I_sense ≈ 0 ⇒ žádný úbytek na R_ved!</text>
      <text x="210" y="216" text-anchor="middle" class="svg-sub">R_x = U_V / I_ref (eliminuje chybu kontaktů a kabelů)</text>

      <!-- Right: AC measurement & Accuracy -->
      <rect x="420" y="16" width="324" height="218" rx="12" class="svg-card"/>
      <text x="582" y="38" text-anchor="middle" class="svg-title">AC měření &amp; Přesnost DMM</text>
      <rect x="436" y="52" width="292" height="52" rx="8" class="svg-pill-green"/>
      <text x="582" y="72" text-anchor="middle" class="svg-bold">True RMS (TRMS)</text>
      <text x="582" y="92" text-anchor="middle" class="svg-sub">U_ef = √[(1/T)∫u²(t)dt] — přesné i pro nesinus</text>

      <rect x="436" y="114" width="292" height="46" rx="8" class="svg-pill-amber"/>
      <text x="582" y="133" text-anchor="middle" class="svg-bold">Usmerňovací (střední hodnota)</text>
      <text x="582" y="150" text-anchor="middle" class="svg-sub">Kalibrováno na sinus (k_f = 1,11) → chyba u obdélníku!</text>

      <rect x="436" y="170" width="292" height="48" rx="8" class="svg-pill-blue"/>
      <text x="582" y="190" text-anchor="middle" class="svg-meta">Chyba DMM: ±(% čtení + % rozsahu / dgt)</text>
      <text x="582" y="208" text-anchor="middle" class="svg-sub">Rozlišení: např. 4½ místa (19 999 counts)</text>
    </svg>`
  },

  signal_gen_analysis: {
    title: "Přímá číslicová syntéza (DDS) a spektrální analýza (FFT)",
    caption: "Generátor DDS přičítá fázový přírůstek do akumulátoru, čte tabulku vzorků (LUT) a převádí DAC + DP filtrem; analyzátor převádí časový průběh do spektra (FFT).",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Princip DDS a FFT analýzy" class="mt-svg">
      <!-- Top: DDS -->
      <rect x="16" y="14" width="728" height="100" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">Přímá číslicová syntéza signálu (DDS — Direct Digital Synthesis)</text>
      <rect x="28" y="48" width="136" height="44" rx="8" class="svg-pill-blue"/>
      <text x="96" y="66" text-anchor="middle" class="svg-bold">Fázový akumulátor</text>
      <text x="96" y="82" text-anchor="middle" class="svg-sub">Krok Δφ (N bitů)</text>
      <path d="M164 70 H190" class="svg-edge"/>
      <rect x="190" y="48" width="136" height="44" rx="8" class="svg-pill-green"/>
      <text x="258" y="66" text-anchor="middle" class="svg-bold">Paměť vzorků</text>
      <text x="258" y="82" text-anchor="middle" class="svg-sub">LUT (sin / AWG)</text>
      <path d="M326 70 H352" class="svg-edge"/>
      <rect x="352" y="48" width="110" height="44" rx="8" class="svg-pill-amber"/>
      <text x="407" y="66" text-anchor="middle" class="svg-bold">D/A převodník</text>
      <text x="407" y="82" text-anchor="middle" class="svg-sub">Schodovitý sig.</text>
      <path d="M462 70 H488" class="svg-edge"/>
      <rect x="488" y="48" width="120" height="44" rx="8" class="svg-pill-purple"/>
      <text x="548" y="66" text-anchor="middle" class="svg-bold">Rekonstrukční DP</text>
      <text x="548" y="82" text-anchor="middle" class="svg-sub">Vyhlazení schodů</text>
      <path d="M608 70 H630" class="svg-edge"/>
      <text x="684" y="66" text-anchor="middle" class="svg-meta">f_out =</text>
      <text x="684" y="84" text-anchor="middle" class="svg-bold">(Δφ/2^N)·f_clk</text>

      <!-- Bottom: Time vs Frequency domain -->
      <rect x="16" y="128" width="346" height="108" rx="12" class="svg-card"/>
      <text x="189" y="148" text-anchor="middle" class="svg-title">Časová oblast u(t) → FFT</text>
      <line x1="36" y1="196" x2="340" y2="196" class="svg-axis-light"/>
      <path d="M36 196 Q60 156 84 196 T132 196 T180 196 T228 196 T276 196 T324 196" class="svg-curve-blue"/>
      <text x="189" y="224" text-anchor="middle" class="svg-sub">Okénkování (Hann, Hamming) omezuje spektrální prosakování</text>

      <rect x="378" y="128" width="366" height="108" rx="12" class="svg-card"/>
      <text x="561" y="148" text-anchor="middle" class="svg-title">Frekvenční oblast U(f) — Spektrální analyzátor</text>
      <line x1="400" y1="208" x2="722" y2="208" class="svg-axis"/>
      <line x1="446" y1="158" x2="446" y2="208" class="svg-curve-blue"/>
      <line x1="518" y1="184" x2="518" y2="208" class="svg-curve-amber"/>
      <line x="590" y1="192" x2="590" y2="208" class="svg-curve-red"/>
      <line x="662" y1="198" x2="662" y2="208" class="svg-curve-red"/>
      <text x="446" y="224" text-anchor="middle" class="svg-bold">f₁</text>
      <text x="518" y="224" text-anchor="middle" class="svg-sub">2f₁</text>
      <text x="590" y="224" text-anchor="middle" class="svg-sub">3f₁</text>
      <text x="688" y="176" text-anchor="middle" class="svg-meta">THD = √(ΣU_k²)/U₁</text>
      <text x="688" y="194" text-anchor="middle" class="svg-sub">Δf = f_s / N</text>
    </svg>`
  },

  oscilloscope_chain: {
    title: "Blokové schéma číslicového osciloskopu (DSO) a kompenzace sondy 10:1",
    caption: "Vstupní zesilovač a atenuátor upraví úroveň, ADC vzorkuje do akviziční paměti a spouštěcí obvod (Trigger) synchronizuje zobrazení stabilního průběhu.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Blokové schéma DSO a sondy" class="mt-svg">
      <!-- Top chain -->
      <rect x="16" y="14" width="728" height="122" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">Signálový řetězec číslicového paměťového osciloskopu (DSO)</text>
      <rect x="28" y="48" width="96" height="44" rx="8" class="svg-pill-amber"/>
      <text x="76" y="66" text-anchor="middle" class="svg-bold">Sonda 10:1</text>
      <text x="76" y="82" text-anchor="middle" class="svg-sub">10 MΩ / ~12 pF</text>
      <path d="M124 70 H148" class="svg-edge"/>
      <rect x="148" y="48" width="120" height="44" rx="8" class="svg-pill-blue"/>
      <text x="208" y="66" text-anchor="middle" class="svg-bold">Vstupní dělič</text>
      <text x="208" y="82" text-anchor="middle" class="svg-sub">AC/DC/GND · Zes.</text>
      <path d="M268 70 H292" class="svg-edge"/>
      <rect x="292" y="48" width="106" height="44" rx="8" class="svg-pill-green"/>
      <text x="345" y="66" text-anchor="middle" class="svg-bold">Rychlý ADC</text>
      <text x="345" y="82" text-anchor="middle" class="svg-sub">8–12 bit · GS/s</text>
      <path d="M398 70 H422" class="svg-edge"/>
      <rect x="422" y="48" width="130" height="44" rx="8" class="svg-pill-purple"/>
      <text x="487" y="66" text-anchor="middle" class="svg-bold">Akviziční paměť</text>
      <text x="487" y="82" text-anchor="middle" class="svg-sub">Hloubka záznamu</text>
      <path d="M552 70 H576" class="svg-edge"/>
      <rect x="576" y="48" width="152" height="44" rx="8" class="svg-pill-blue"/>
      <text x="652" y="66" text-anchor="middle" class="svg-bold">DSP &amp; Displej</text>
      <text x="652" y="82" text-anchor="middle" class="svg-sub">sin(x)/x · FFT · kurzory</text>

      <!-- Trigger path -->
      <path d="M208 92 V114 H356" fill="none" class="svg-edge"/>
      <rect x="356" y="100" width="176" height="28" rx="6" class="svg-pill-red"/>
      <text x="444" y="118" text-anchor="middle" class="svg-bold">Spouštění (Trigger: hrana/šířka)</text>
      <path d="M532 114 H560 V70" fill="none" class="svg-edge"/>

      <!-- Bottom: Probe compensation & Bandwidth -->
      <rect x="16" y="148" width="356" height="88" rx="12" class="svg-card"/>
      <text x="194" y="168" text-anchor="middle" class="svg-title">Kompenzace pasivní sondy 10:1 (1 kHz obdélník)</text>
      <text x="74" y="190" text-anchor="middle" class="svg-sub">Podkompenz.</text>
      <path d="M34 222 V204 Q44 198 64 198 H104 V222" class="svg-curve-amber"/>
      <text x="194" y="190" text-anchor="middle" class="svg-bold">Správná</text>
      <path d="M154 222 V198 H234 V222" class="svg-curve-green"/>
      <text x="314" y="190" text-anchor="middle" class="svg-sub">Překompenz.</text>
      <path d="M274 222 V190 L288 198 H350 V222" class="svg-curve-red"/>

      <rect x="388" y="148" width="356" height="88" rx="12" class="svg-card"/>
      <text x="566" y="168" text-anchor="middle" class="svg-title">Šířka pásma (BW) a doba náběhu t_r</text>
      <text x="566" y="192" text-anchor="middle" class="svg-meta">t_r · BW ≈ 0,35 (1. řád) · pravidlo 5× f_max</text>
      <text x="566" y="214" text-anchor="middle" class="svg-sub">R_1·C_1 = R_2·C_2 · Vstupní impedance: 1 MΩ || 15 pF nebo 50 Ω</text>
    </svg>`
  },

  optical_fiber: {
    title: "Šíření světla v optickém vlákně: úplný vnitřní odraz (TIR) a profily",
    caption: "Světlo se vede jádrem (n₁ > n₂) díky úplnému odrazu; numerická apertura NA = sin θ_max = √(n₁² − n₂²) určuje akceptační kužel vlákna.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Optické vlákno a úplný vnitřní odraz" class="mt-svg">
      <!-- Top: Fiber cross-section & TIR -->
      <rect x="16" y="14" width="728" height="122" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">Úplný vnitřní odraz (TIR) v optickém vlákně (n₁ &gt; n₂)</text>
      <!-- Cladding -->
      <rect x="180" y="46" width="536" height="74" rx="4" class="svg-pill-blue"/>
      <!-- Core -->
      <rect x="180" y="64" width="536" height="38" class="svg-pill-amber"/>
      <!-- Optical axis -->
      <line x1="60" y1="83" x2="720" y2="83" class="svg-dash"/>
      <!-- Ray -->
      <path d="M74 110 L180 83 L285 64 L415 102 L545 64 L675 102 L716 88" class="svg-curve-red"/>
      <text x="118" y="70" text-anchor="middle" class="svg-meta">θ_max (NA)</text>
      <text x="640" y="58" text-anchor="end" class="svg-small">Plášť (n₂, 125 μm)</text>
      <text x="415" y="88" text-anchor="middle" class="svg-bold">Jádro (n₁ &gt; n₂)</text>
      <text x="118" y="124" text-anchor="middle" class="svg-sub">NA = √(n₁² − n₂²)</text>

      <!-- Bottom: 3 fiber types -->
      <g transform="translate(16,148)">
        <rect x="0" y="0" width="234" height="88" rx="10" class="svg-card"/>
        <text x="117" y="22" text-anchor="middle" class="svg-title">MMF skokové (SI)</text>
        <text x="117" y="42" text-anchor="middle" class="svg-meta">Jádro 50–200 μm</text>
        <text x="117" y="62" text-anchor="middle" class="svg-sub">Velká vidová disperze</text>
        <text x="117" y="78" text-anchor="middle" class="svg-sub">Krátké trasy, levný zdroj LED</text>

        <rect x="247" y="0" width="234" height="88" rx="10" class="svg-card"/>
        <text x="364" y="22" text-anchor="middle" class="svg-title">MMF gradientní (GI)</text>
        <text x="364" y="42" text-anchor="middle" class="svg-meta">50 / 62,5 μm · parabol. n(r)</text>
        <text x="364" y="62" text-anchor="middle" class="svg-sub">Potlačená vidová disperze</text>
        <text x="364" y="78" text-anchor="middle" class="svg-sub">LAN sítě (850 / 1300 nm)</text>

        <rect x="494" y="0" width="234" height="88" rx="10" class="svg-card"/>
        <text x="611" y="22" text-anchor="middle" class="svg-title">SMF jednovidové</text>
        <text x="611" y="42" text-anchor="middle" class="svg-meta">Jádro ~9 μm · 1 vid</text>
        <text x="611" y="62" text-anchor="middle" class="svg-sub">Min. útlum ~0,2 dB/km (1550 nm)</text>
        <text x="611" y="78" text-anchor="middle" class="svg-sub">Dálkové trasy, WDM, laser LD</text>
      </g>
    </svg>`
  },

  laser_physics: {
    title: "Princip laseru: stimulovaná emise, inverze populace a optický rezonátor",
    caption: "Čerpání vytvoří inverzi populace v aktivním prostředí; fotony kmitají mezi 100% a polopropustným zrcadlem a vytvářejí koherentní monochromatický svazek.",
    svg: `<svg viewBox="0 0 760 250" role="img" aria-label="Princip optického rezonátoru laseru" class="mt-svg">
      <!-- Top: Resonator -->
      <rect x="16" y="14" width="728" height="122" rx="12" class="svg-card"/>
      <text x="380" y="34" text-anchor="middle" class="svg-title">Optický rezonátor (Fabry–Perot) a čerpání aktivního prostředí</text>

      <!-- Pumping -->
      <rect x="260" y="42" width="200" height="22" rx="6" class="svg-pill-amber"/>
      <text x="360" y="57" text-anchor="middle" class="svg-bold">Zdroj čerpání (optické / el. / chem.)</text>
      <path d="M310 64 V74 M360 64 V74 M410 64 V74" class="svg-edge"/>

      <!-- Mirrors -->
      <rect x="130" y="68" width="16" height="58" rx="2" class="svg-pill-purple"/>
      <text x="108" y="101" text-anchor="end" class="svg-bold">R ≈ 100 %</text>
      <rect x="574" y="68" width="14" height="58" rx="2" class="svg-pill-blue"/>
      <text x="581" y="58" text-anchor="middle" class="svg-sub">Polopropustné</text>

      <!-- Active medium -->
      <rect x="190" y="74" width="340" height="46" rx="8" class="svg-pill-red"/>
      <text x="360" y="95" text-anchor="middle" class="svg-title">Aktivní prostředí (inverze populace N₂ &gt; N₁)</text>
      <text x="360" y="112" text-anchor="middle" class="svg-sub">Stimulovaná emise: 1 foton → 2 koherentní fotony (stejná λ, fáze, směr)</text>

      <!-- Beam out -->
      <line x1="146" y1="97" x2="190" y2="97" class="svg-curve-red"/>
      <line x1="530" y1="97" x2="574" y2="97" class="svg-curve-red"/>
      <line x1="588" y1="97" x2="726" y2="97" class="svg-curve-red"/>
      <text x="658" y="88" text-anchor="middle" class="svg-meta">Laserový svazek</text>
      <text x="658" y="116" text-anchor="middle" class="svg-sub">Monochrom. · koher.</text>

      <!-- Bottom: Types & Safety -->
      <rect x="16" y="148" width="356" height="88" rx="12" class="svg-card"/>
      <text x="194" y="168" text-anchor="middle" class="svg-title">Hlavní typy laserů</text>
      <text x="194" y="188" text-anchor="middle" class="svg-sub">• Plynové: He-Ne (632,8 nm), CO₂ (10,6 μm), Ar⁺</text>
      <text x="194" y="206" text-anchor="middle" class="svg-sub">• Pevnolátkové: Nd:YAG (1064 nm), rubín, vláknové</text>
      <text x="194" y="224" text-anchor="middle" class="svg-sub">• Polovodičové: LD, VCSEL (komunikace, senzory)</text>

      <rect x="388" y="148" width="356" height="88" rx="12" class="svg-card"/>
      <text x="566" y="168" text-anchor="middle" class="svg-title">Bezpečnostní třídy laserů (ČSN EN 60825-1)</text>
      <text x="566" y="188" text-anchor="middle" class="svg-meta">1 / 1M (bezpečné) · 2 / 2M (&lt; 1 mW, mrkací reflex)</text>
      <text x="566" y="206" text-anchor="middle" class="svg-sub">3R (&lt; 5 mW) · 3B (do 500 mW, nebezpečný přímý svazek)</text>
      <text x="566" y="224" text-anchor="middle" class="svg-sub">4 (&gt; 500 mW — nebezpečné i rozptýlené záření, požár)</text>
    </svg>`
  }
};
