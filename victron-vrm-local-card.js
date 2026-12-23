class VictronVrmLocalCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._history = {};
    this._lastHistoryFetch = 0;
    this._lastFingerprint = '';
    this._rendered = false;
  }

  setConfig(config) {
    this._config = config;
    this._rendered = false;
    this._renderSkeleton();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    const now = Date.now();
    if (now - this._lastHistoryFetch > 120000) {
      this._lastHistoryFetch = now;
      this._fetchHistories();
    }

    const keys = [
      this._config.grid_power, this._config.grid_voltage, this._config.grid_current,
      this._config.loads_power, this._config.loads_frequency,
      this._config.battery_soc, this._config.battery_power, this._config.battery_voltage,
      this._config.battery_current, this._config.battery_temp,
      this._config.pv_power, this._config.pv_voltage, this._config.pv_current,
      this._config.inverter_state
    ];
    const fp = keys.map(k => (k && hass.states[k] ? hass.states[k].state : '')).join('|');
    if (fp === this._lastFingerprint) return;
    this._lastFingerprint = fp;

    this._updateDOM();
  }

  async _fetchHistories() {
    if (!this._hass || !this._config) return;
    const entities = [
      this._config.grid_power,
      this._config.loads_power,
      this._config.battery_soc,
      this._config.pv_power
    ].filter(Boolean);

    const start = new Date(Date.now() - 12 * 3600 * 1000).toISOString();
    for (const ent of entities) {
      try {
        const res = await this._hass.callApi('GET', `history/period/${start}?filter_entity_id=${ent}&minimal_response&no_attributes`);
        if (res && res[0]) {
          const raw = res[0].map(p => parseFloat(p.state)).filter(v => !isNaN(v));
          const step = Math.max(1, Math.floor(raw.length / 80));
          this._history[ent] = raw.filter((_, i) => i % step === 0);
        }
      } catch (e) {}
    }
    this._updateSparklines();
  }

  _val(entityId, decimals = 0, fallback = '0') {
    if (!this._hass || !entityId || !this._hass.states[entityId]) return fallback;
    const raw = parseFloat(this._hass.states[entityId].state);
    if (isNaN(raw)) return this._hass.states[entityId].state;
    return decimals === 0 ? Math.round(raw).toString() : raw.toFixed(decimals);
  }

  _raw(entityId) {
    if (!this._hass || !entityId || !this._hass.states[entityId]) return 0;
    const v = parseFloat(this._hass.states[entityId].state);
    return isNaN(v) ? 0 : v;
  }

  _mapInverterState(val) {
    const map = {
      '0': 'Off', '1': 'Low Power', '2': 'Fault', '3': 'Bulk',
      '4': 'Absorption', '5': 'Float', '6': 'Storage', '7': 'Equalize',
      '8': 'Passthru', '9': 'Inverting', '10': 'Power Assist', '11': 'PSU'
    };
    return map[String(val)] || String(val);
  }

  _buildSparkline(entityId, color, fillColor) {
    const pts = this._history[entityId];
    if (!pts || pts.length < 2) return '';
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const range = max - min || 1;
    const w = 240, h = 32;
    const step = w / (pts.length - 1);
    const coords = pts.map((v, i) => `${(i * step).toFixed(1)},${(h - 3 - ((v - min) / range) * (h - 6)).toFixed(1)}`);
    const linePath = `M ${coords.join(' L ')}`;
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="spark"><path d="${linePath} L ${w},${h} L 0,${h} Z" fill="${fillColor}"/><path d="${linePath}" fill="none" stroke="${color}" stroke-width="1.6"/></svg>`;
  }

  _renderSkeleton() {
    if (this._rendered) return;
    this._rendered = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #e6e8eb;
          background: transparent;
          padding: 4px;
          box-sizing: border-box;
          width: 100%;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 125px 1fr;
          gap: 10px;
          align-items: stretch;
          position: relative;
          width: 100%;
          min-height: calc(100vh - 58px);
        }
        .col {
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .box {
          background: #282c33;
          border: 1px solid #363b44;
          border-radius: 6px;
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          flex: 1;
        }
        .box.shore { border-bottom: 4px solid #d9534f; }
        .box.loads { border-bottom: 4px solid #5cb85c; }
        .box.battery { border-bottom: 4px solid #3b82f6; flex: 1.4; }
        .box.pv { border-bottom: 4px solid #f0ad4e; }

        .hdr {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 15px;
          color: #b0b5bd;
          font-weight: 500;
        }
        .big-val {
          font-size: 36px;
          font-weight: 600;
          color: #ffffff;
          margin: 4px 0;
          line-height: 1.1;
        }
        .spark-wrap {
          height: 44px;
          width: 100%;
          margin: 4px 0;
        }
        .spark { width: 100%; height: 100%; display: block; }
        .ftr {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: #9aa1ab;
          border-top: 1px solid #353a42;
          padding-top: 6px;
          margin-top: 2px;
        }
        .ftr b { color: #e6e8eb; font-weight: 600; }
        .bat-rows {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-top: 6px;
          font-size: 14px;
        }
        .bat-row {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid #353a42;
          padding-top: 5px;
          color: #9aa1ab;
        }
        .bat-row b { color: #ffffff; font-weight: 600; }

        .center-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          position: relative;
        }
        .multiplus {
          background: #1d75bd;
          border-radius: 6px;
          width: 100%;
          height: 155px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          padding: 12px 6px;
          box-sizing: border-box;
          z-index: 2;
        }
        .mp-logo { color: #fff; font-weight: 800; font-size: 18px; letter-spacing: 0.5px; }
        .mp-bar { width: 88%; height: 3px; background: #f0ad4e; border-radius: 2px; }
        .mp-state {
          background: rgba(0,0,0,0.3);
          color: #8ab4f8;
          font-size: 13px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 4px;
        }
        .mppt-badge {
          background: #1d75bd;
          border-radius: 6px;
          width: 100%;
          padding: 8px 4px;
          text-align: center;
          z-index: 2;
        }
        .mppt-state {
          background: rgba(0,0,0,0.3);
          color: #8ab4f8;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 3px;
          display: inline-block;
          margin-bottom: 3px;
        }

        .flow-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
        @keyframes moveRight { to { stroke-dashoffset: -16; } }
        @keyframes moveLeft { to { stroke-dashoffset: 16; } }
        .flow-right { stroke-dasharray: 4 12; stroke-linecap: round; animation: moveRight 1.2s linear infinite; }
        .flow-left { stroke-dasharray: 4 12; stroke-linecap: round; animation: moveLeft 1.2s linear infinite; }

        @media (max-width: 600px) {
          .grid { grid-template-columns: 1fr 76px 1fr; gap: 5px; min-height: auto; }
          .col { gap: 5px; }
          .box { padding: 6px 8px; border-radius: 4px; }
          .hdr { font-size: 12px; }
          .big-val { font-size: 20px; margin: 2px 0; }
          .spark-wrap { height: 20px; margin: 2px 0; }
          .ftr { font-size: 10px; padding-top: 3px; }
          .bat-rows { font-size: 11px; gap: 2px; }
          .bat-row { padding-top: 2px; }
          .multiplus { height: 102px; padding: 8px 3px; }
          .mp-logo { font-size: 13px; }
          .mp-state { font-size: 10px; padding: 2px 5px; }
        }
      </style>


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
  }

  _setText(id, text) {
    const el = this.shadowRoot.getElementById(id);
    if (el && el.textContent !== text) el.textContent = text;
  }

  _setFlow(id, cls) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    el.setAttribute('class', cls);
    el.style.display = cls ? 'inline' : 'none';
  }

  _updateSparklines() {
    const c = this._config;
    if (!c) return;
    const setSp = (id, ent, col, fill) => {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.innerHTML = this._buildSparkline(ent, col, fill);
    };
    setSp('sp-shore', c.grid_power, '#d9534f', 'rgba(217,83,79,0.2)');
    setSp('sp-loads', c.loads_power, '#5cb85c', 'rgba(92,184,92,0.2)');
    setSp('sp-bat', c.battery_soc, '#6ea8fe', 'rgba(59,130,246,0.22)');
    setSp('sp-pv', c.pv_power, '#f0ad4e', 'rgba(240,173,78,0.2)');
  }

  _updateDOM() {
    const c = this._config;
    const shoreW = this._raw(c.grid_power);
    const loadsW = this._raw(c.loads_power);
    const batW = this._raw(c.battery_power);
    const pvW = this._raw(c.pv_power);

    this._setText('v-shore-w', `${Math.round(shoreW)} W`);
    this._setText('v-shore-w2', `${Math.round(shoreW)} W`);
    this._setText('v-shore-v', `${this._val(c.grid_voltage, 0)} V`);
    this._setText('v-shore-a', `${this._val(c.grid_current, 1)} A`);

    this._setText('v-loads-w', `${Math.round(loadsW)} W`);
    this._setText('v-loads-w2', `${Math.round(loadsW)} W`);
    this._setText('v-loads-hz', `${this._val(c.loads_frequency, 1)} Hz`);

    this._setText('v-bat-title', batW > 10 ? '🔋 Charging' : (batW < -10 ? '🔋 Discharging' : '🔋 Idle'));
    this._setText('v-bat-w', `${Math.abs(Math.round(batW))} W`);
    this._setText('v-bat-soc', `${this._val(c.battery_soc, 1)} %`);
    this._setText('v-bat-v', `${this._val(c.battery_voltage, 2)} V`);
    this._setText('v-bat-a', `${this._val(c.battery_current, 0)} A`);
    this._setText('v-bat-t', `${this._val(c.battery_temp, 0)} °C`);

    this._setText('v-pv-w', `${Math.round(pvW)} W`);
    this._setText('v-pv-w2', `${Math.round(pvW)} W`);
    this._setText('v-pv-v', `${this._val(c.pv_voltage, 2)} V`);
    this._setText('v-pv-a', `${this._val(c.pv_current, 0)} A`);

    this._setText('v-inv-state', this._mapInverterState(this._val(c.inverter_state, 0, '3')));
    this._setText('v-pv-state', pvW > 5 ? 'Bulk' : 'Off');

    this._setFlow('fl-shore', shoreW > 15 ? 'flow-right' : '');
    this._setFlow('fl-loads', loadsW > 15 ? 'flow-right' : '');
    this._setFlow('fl-bat', batW > 15 ? 'flow-left' : (batW < -15 ? 'flow-right' : ''));
    this._setFlow('fl-pv', pvW > 10 ? 'flow-left' : '');
  }

  getCardSize() { return 5; }
}

customElements.define('victron-vrm-local-card', VictronVrmLocalCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'victron-vrm-local-card',
  name: 'Victron VRM Local Card',
  description: '100% локален VRM стил с MQTT сензори'
});
