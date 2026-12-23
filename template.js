export const CARD_TEMPLATE = `
  <div class="grid">
    <svg class="flow-overlay" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <line x1="360" y1="62" x2="440" y2="62" stroke="#444" stroke-width="2" />
      <line id="fl-shore" x1="360" y1="62" x2="440" y2="62" stroke="#d9534f" stroke-width="5" />
      <line x1="560" y1="62" x2="640" y2="62" stroke="#444" stroke-width="2" />
      <line id="fl-loads" x1="560" y1="62" x2="640" y2="62" stroke="#5cb85c" stroke-width="5" />
      <line x1="360" y1="265" x2="640" y2="265" stroke="#444" stroke-width="2" />
      <line x1="500" y1="145" x2="500" y2="265" stroke="#444" stroke-width="2" />
      <line id="fl-bat" x1="360" y1="265" x2="500" y2="265" stroke="#3b82f6" stroke-width="5" />
      <line id="fl-pv" x1="500" y1="265" x2="640" y2="265" stroke="#f0ad4e" stroke-width="5" />
    </svg>

    <div class="col">
      <div class="box shore">
        <div class="hdr"><span style="color:#d9534f">⚡ Shore</span></div>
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
          <span style="color:#6ea8fe" id="v-bat-title">🔋 Charging</span>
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
        <div class="mp-logo">victron</div>
        <div class="mp-bar"></div>
        <div class="mp-state" id="v-inv-state">Bulk</div>
      </div>

      <div class="mppt-badge">
        <div class="mppt-state" id="v-pv-state">Off</div>
        <div class="mp-logo" style="font-size:13px">MPPT</div>
      </div>
    </div>

    <div class="col">
      <div class="box loads">
        <div class="hdr"><span style="color:#5cb85c">🔌 AC Loads</span></div>
        <div class="big-val" id="v-loads-w">0 W</div>
        <div class="spark-wrap" id="sp-loads"></div>
        <div class="ftr">
          <span>L1 <b id="v-loads-w2">0 W</b></span>
          <span><b id="v-loads-hz">50.0 Hz</b></span>
        </div>
      </div>

      <div class="box pv">
        <div class="hdr"><span style="color:#f0ad4e">☀️ PV Charger</span></div>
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
