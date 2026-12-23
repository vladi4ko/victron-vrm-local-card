export const CARD_TEMPLATE = `
  <div class="grid">
    <svg class="flow-overlay" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <defs>
        <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-blue" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-yellow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Линия Shore -> MultiPlus -->
      <line x1="330" y1="82" x2="455" y2="82" stroke="#454a52" stroke-width="2" />
      <circle id="dot-shore" cx="390" cy="82" r="5" fill="#ff5252" filter="url(#glow-red)" class="pulse-dot" />

      <!-- Линия MultiPlus -> AC Loads -->
      <line x1="545" y1="82" x2="670" y2="82" stroke="#454a52" stroke-width="2" />
      <circle id="dot-loads" cx="608" cy="82" r="5" fill="#4caf50" filter="url(#glow-green)" class="pulse-dot" />

      <!-- Вертикална DC шина -->
      <line x1="500" y1="165" x2="500" y2="395" stroke="#454a52" stroke-width="2" />

      <!-- Линия Battery <-> DC шина -->
      <line x1="330" y1="275" x2="500" y2="275" stroke="#454a52" stroke-width="2" />
      <circle id="dot-bat" cx="415" cy="275" r="5" fill="#448aff" filter="url(#glow-blue)" class="pulse-dot" />

      <!-- Линия PV -> DC шина -->
      <line x1="500" y1="275" x2="670" y2="275" stroke="#454a52" stroke-width="2" />
      <circle id="dot-pv" cx="585" cy="275" r="5" fill="#ffca28" filter="url(#glow-yellow)" class="pulse-dot" />
    </svg>

    <div class="col">
      <div class="box shore">
        <div class="hdr">
          <span class="hdr-icon" style="color:#e05a54">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L8 22M12 2l4 20M6 8h12M4 14h16M8 8l8 6M16 8l-8 6"/></svg>
            Shore
          </span>
        </div>
        <div class="big-val" id="v-shore-w">0 W</div>
        <div class="spark-wrap" id="sp-shore"></div>
        <div class="ftr">
          <span>L1 <b id="v-shore-v">0 V</b></span>
          <span><b id="v-shore-a">0.0 A</b></span>
          <span><b id="v-shore-w2">0 W</b></span>
        </div>
      </div>

      <div class="box battery">
        <div class="hdr">
          <span class="hdr-icon" style="color:#6ea8fe" id="v-bat-title">🔋 Charging</span>
          <span id="v-bat-w">0 W</span>
        </div>
        <div class="big-val" id="v-bat-soc">0.0 %</div>
        <div class="spark-wrap" id="sp-bat"></div>
        <div class="bat-rows">
          <div class="bat-row"><span>Voltage</span><b id="v-bat-v">0.00 V</b></div>
          <div class="bat-row"><span>Current</span><b id="v-bat-a">0 A</b></div>
          <div class="bat-row"><span>Temperature</span><b id="v-bat-t">0 °C</b></div>
        </div>
      </div>
    </div>

    <div class="center-col">
      <div class="multiplus">
        <div class="mp-top">
          <svg width="56" height="28" viewBox="0 0 120 60" fill="none">
            <ellipse cx="42" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.55"/>
            <ellipse cx="54" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.8"/>
            <ellipse cx="66" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5"/>
            <ellipse cx="78" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.55"/>
          </svg>
        </div>
        <div class="mp-bar"></div>
        <div class="mp-bottom">
          <span class="mp-state" id="v-inv-state">Bulk</span>
        </div>
      </div>

      <div class="mppt-badge">
        <div class="mppt-state" id="v-pv-state">Off</div>
        <div class="mp-logo">MPPT</div>
      </div>
    </div>

    <div class="col">
      <div class="box loads">
        <div class="hdr">
          <span class="hdr-icon" style="color:#66bb6a">🔌 AC Loads</span>
        </div>
        <div class="big-val" id="v-loads-w">0 W</div>
        <div class="spark-wrap" id="sp-loads"></div>
        <div class="ftr">
          <span>L1 <b id="v-loads-w2">0 W</b></span>
          <span><b id="v-loads-hz">50.0 Hz</b></span>
        </div>
      </div>

      <div class="box pv">
        <div class="hdr">
          <span class="hdr-icon" style="color:#ffca28">☀️ PV Charger</span>
        </div>
        <div class="big-val" id="v-pv-w">0 W</div>
        <div class="spark-wrap" id="sp-pv"></div>
        <div class="ftr">
          <span><b id="v-pv-v">0.00 V</b></span>
          <span><b id="v-pv-a">0 A</b></span>
          <span><b id="v-pv-w2">0 W</b></span>
        </div>
      </div>
    </div>
  </div>
`;
