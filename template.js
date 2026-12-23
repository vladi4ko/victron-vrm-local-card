export const CARD_TEMPLATE = `
  <div class="grid">
    <!-- Проводници и движещи се светещи точки -->
    <div class="wires-layer">
      <!-- Shore -> MultiPlus -->
      <div class="wire h-wire wire-shore">
        <div class="dots-track" id="fl-shore">
          <span class="dot red-dot"></span>
          <span class="dot red-dot"></span>
          <span class="dot red-dot"></span>
        </div>
      </div>

      <!-- MultiPlus -> AC Loads -->
      <div class="wire h-wire wire-loads">
        <div class="dots-track" id="fl-loads">
          <span class="dot green-dot"></span>
          <span class="dot green-dot"></span>
          <span class="dot green-dot"></span>
        </div>
      </div>

      <!-- MultiPlus -> DC шина (вертикална) -->
      <div class="wire v-wire wire-dc-vert">
        <div class="dots-track-v" id="fl-dc-vert">
          <span class="dot blue-dot-v"></span>
          <span class="dot blue-dot-v"></span>
          <span class="dot blue-dot-v"></span>
        </div>
      </div>

      <!-- Battery <-> DC шина -->
      <div class="wire h-wire wire-bat">
        <div class="dots-track" id="fl-bat">
          <span class="dot blue-dot"></span>
          <span class="dot blue-dot"></span>
          <span class="dot blue-dot"></span>
        </div>
      </div>

      <!-- DC шина <-> PV Charger -->
      <div class="wire h-wire wire-pv">
        <div class="dots-track" id="fl-pv">
          <span class="dot yellow-dot"></span>
          <span class="dot yellow-dot"></span>
          <span class="dot yellow-dot"></span>
        </div>
      </div>
    </div>

    <!-- ЛЯВА КОЛОНА -->
    <div class="col">
      <div class="box shore">
        <div class="hdr">
          <span class="hdr-icon" style="color:#e05a54">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L8 22M12 2l4 20M6 8h12M4 14h16M8 8l8 6M16 8l-8 6"/></svg>
            Shore
          </span>
        </div>
        <div class="big-val" id="v-shore-w">0 W</div>
        <div class="spark-wrap" id="sp-shore"></div>
        <div class="ftr">
          <span>L1 &nbsp;<b id="v-shore-v">0 V</b></span>
          <span><b id="v-shore-a">0.0 A</b></span>
          <span><b id="v-shore-w2">0 W</b></span>
        </div>
      </div>

      <div class="box battery">
        <div class="hdr">
          <span class="hdr-icon" style="color:#8ab4f8">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="4" width="12" height="18" rx="2"/><path d="M10 2h4M13 10l-2 4h3l-2 4"/></svg>
            <span id="v-bat-title">Charging</span>
          </span>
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

    <!-- ЦЕНТЪР (MultiPlus) -->
    <div class="center-col">
      <div class="multiplus">
        <div class="mp-top">
          <svg width="56" height="28" viewBox="0 0 120 60" fill="none">
            <ellipse cx="42" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.5"/>
            <ellipse cx="54" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.75"/>
            <ellipse cx="66" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5"/>
            <ellipse cx="78" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.5"/>
          </svg>
        </div>
        <div class="mp-bar"></div>
        <div class="mp-bottom">
          <span class="mp-state" id="v-inv-state">Bulk</span>
        </div>
      </div>
    </div>

    <!-- ДЯСНА КОЛОНА -->
    <div class="col">
      <div class="box loads">
        <div class="hdr">
          <span class="hdr-icon" style="color:#66bb6a">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 12c1.5-2.5 3-2.5 4 0s2.5 2.5 4 0"/></svg>
            AC Loads
          </span>
        </div>
        <div class="big-val" id="v-loads-w">0 W</div>
        <div class="spark-wrap" id="sp-loads"></div>
        <div class="ftr">
          <span>L1 &nbsp;<b id="v-loads-w2">0 W</b></span>
          <span><b id="v-loads-hz">50.0 Hz</b></span>
        </div>
      </div>

      <!-- PV Charger със синия MPPT модул ГОРЕ вляво и ПОД кутията -->
      <div class="pv-group">
        <div class="mppt-box">
          <div class="mppt-top" id="v-pv-state">Off</div>
          <div class="mppt-bot">
            <svg width="42" height="20" viewBox="0 0 120 60" fill="none">
              <ellipse cx="42" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.5"/>
              <ellipse cx="54" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.75"/>
              <ellipse cx="66" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5"/>
              <ellipse cx="78" cy="30" rx="18" ry="22" stroke="#ffffff" stroke-width="5" opacity="0.5"/>
            </svg>
          </div>
        </div>

        <div class="box pv">
          <div class="hdr">
            <span class="hdr-icon" style="color:#ffca28">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
              PV Charger
            </span>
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
  </div>
`;
