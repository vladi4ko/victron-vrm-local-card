class VictronVrmLocalCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._history = {};
    this._lastHistoryFetch = 0;
  }

  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const now = Date.now();
    if (now - this._lastHistoryFetch > 60000) {
      this._lastHistoryFetch = now;
      this._fetchHistories();
    }
    this._updateValues();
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
          this._history[ent] = res[0]
            .map(p => parseFloat(p.state))
            .filter(v => !isNaN(v));
        }
      } catch (e) {}
    }
    this._updateValues();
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

  _sparkline(entityId, color, fillColor) {
    const pts = this._history[entityId];
    if (!pts || pts.length < 2) return '';
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const range = max - min || 1;
    const w = 300, h = 44;
    const step = w / (pts.length - 1);
    const coords = pts.map((v, i) => {
      const x = (i * step).toFixed(1);
      const y = (h - 4 - ((v - min) / range) * (h - 8)).toFixed(1);
      return `${x},${y}`;
    });
    const linePath = `M ${coords.join(' L ')}`;
    const areaPath = `${linePath} L ${w},${h} L 0,${h} Z`;
    return `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="spark">
        <path d="${areaPath}" fill="${fillColor}" />
        <path d="${linePath}" fill="none" stroke="${color}" stroke-width="1.8" />
      </svg>
    `;
  }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #e6e8eb;
          background: #22252a;
          padding: 10px;
          border-radius: 8px;
          box-sizing: border-box;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 125px 1fr;
          gap: 10px;
          align-items: stretch;
          position: relative;
        }
        @media (max-width: 600px) {
          .grid {
            grid-template-columns: 1fr 84px 1fr;
            gap: 6px;
          }
          .big-val { font-size: 24px !important; }
          .box { padding: 10px !important; }
        }
        .col {
          display: flex;
          flex-direction: column;
          gap: 10px;
          justify-content: space-between;
        }
        .box {
          background: #2c3036;
          border: 1px solid #3a3f47;
          border-radius: 4px;
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }
        .box.shore { border-bottom: 3px solid #d9534f; min-height: 125px; }
        .box.loads { border-bottom: 3px solid #5cb85c; min-height: 125px; }
        .box.battery { border-bottom: 3px solid #3b82f6; min-height: 215px; }
        .box.pv { border-bottom: 3px solid #f0ad4e; min-height: 135px; }

        .hdr {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: #b0b5bd;
          font-weight: 500;
        }
        .big-val {
          font-size: 32px;
          font-weight: 600;
          color: #ffffff;
          margin: 6px 0 4px 0;
          letter-spacing: -0.5px;
        }
        .spark {
          width: 100%;
          height: 36px;
          margin: 4px 0;
          display: block;
        }
        .ftr {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #9aa1ab;
          border-top: 1px solid #383d45;
          padding-top: 6px;
          margin-top: 4px;
        }
        .ftr b { color: #e6e8eb; font-weight: 600; }
        .bat-rows {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 6px;
          font-size: 13px;
        }
        .bat-row {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid #383d45;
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
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
          z-index: 2;
        }
        .mp-logo {
          color: #fff;
          font-weight: 800;
          font-size: 17px;
          letter-spacing: 1px;
          opacity: 0.9;
        }
        .mp-bar {
          width: 90%;
          height: 3px;
          background: #f0ad4e;
          border-radius: 2px;
        }
        .mp-state {
          background: rgba(0,0,0,0.28);
          color: #8ab4f8;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 4px;
          text-align: center;
        }
        .mppt-badge {
          background: #1d75bd;
          border-radius: 6px;
          width: 100%;
          padding: 8px 4px;
          text-align: center;
          margin-bottom: 6px;
          z-index: 2;
        }
        .mppt-state {
          background: rgba(0,0,0,0.28);
          color: #8ab4f8;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 3px;
          display: inline-block;
          margin-bottom: 4px;
        }

        .flow-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }
        @keyframes moveRight {
          0% { stroke-dashoffset: 24; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes moveLeft {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 24; }
        }
        .flow-right {
          stroke-dasharray: 4 12;
          stroke-linecap: round;
          animation: moveRight 1s linear infinite;
        }
        .flow-left {
          stroke-dasharray: 4 12;
          stroke-linecap: round;
          animation: moveLeft 1s linear infinite;
        }
      </style>
      <div class="grid" id="root"></div>
    `;
  }
  _updateValues() {
    if (!this._config || !this._hass) return;
    const c = this._config;

    const shoreW = this._raw(c.grid_power);
    const shoreV = this._val(c.grid_voltage, 0);
    const shoreA = this._val(c.grid_current, 1);

    const loadsW = this._raw(c.loads_power);
    const loadsHz = this._val(c.loads_frequency, 1);

    const batSoc = this._val(c.battery_soc, 1);
    const batW = this._raw(c.battery_power);
    const batV = this._val(c.battery_voltage, 2);
    const batA = this._val(c.battery_current, 0);
    const batT = this._val(c.battery_temp, 0);

    const pvW = this._raw(c.pv_power);
    const pvV = this._val(c.pv_voltage, 2);
    const pvA = this._val(c.pv_current, 0);

    const invState = this._val(c.inverter_state, 0, 'Recharging');
    const batTitle = batW > 10 ? 'Charging' : (batW < -10 ? 'Discharging' : 'Idle');
    const pvState = pvW > 5 ? 'Bulk' : 'Off';

    const shoreFlowClass = shoreW > 15 ? 'flow-right' : '';
    const loadsFlowClass = loadsW > 15 ? 'flow-right' : '';
    const batFlowClass = batW > 15 ? 'flow-left' : (batW < -15 ? 'flow-right' : '');
    const pvFlowClass = pvW > 10 ? 'flow-left' : '';

    this.shadowRoot.getElementById('root').innerHTML = `
      <svg class="flow-overlay" viewBox="0 0 1000 400" preserveAspectRatio="none">
        <line x1="360" y1="65" x2="440" y2="65" stroke="#444" stroke-width="2" />
        ${shoreFlowClass ? `<line x1="360" y1="65" x2="440" y2="65" stroke="#d9534f" stroke-width="5" class="${shoreFlowClass}" />` : ''}

        <line x1="560" y1="65" x2="640" y2="65" stroke="#444" stroke-width="2" />
        ${loadsFlowClass ? `<line x1="560" y1="65" x2="640" y2="65" stroke="#5cb85c" stroke-width="5" class="${loadsFlowClass}" />` : ''}

        <line x1="360" y1="265" x2="640" y2="265" stroke="#444" stroke-width="2" />
        <line x1="500" y1="155" x2="500" y2="265" stroke="#444" stroke-width="2" />
        ${batFlowClass ? `<line x1="360" y1="265" x2="500" y2="265" stroke="#3b82f6" stroke-width="5" class="${batFlowClass}" />` : ''}
        ${pvFlowClass ? `<line x1="500" y1="265" x2="640" y2="265" stroke="#f0ad4e" stroke-width="5" class="${pvFlowClass}" />` : ''}
      </svg>

      <div class="col">
        <div class="box shore">
          <div class="hdr"><span>⚡ Shore</span></div>
          <div class="big-val">${Math.round(shoreW)} W</div>
          ${this._sparkline(c.grid_power, '#d9534f', 'rgba(217,83,79,0.2)')}
          <div class="ftr">
            <span>L1 <b>${shoreV} V</b></span>
            <span><b>${shoreA} A</b></span>
            <span><b>${Math.round(shoreW)} W</b></span>
          </div>
        </div>

        <div class="box battery">
          <div class="hdr">
            <span style="color:#6ea8fe">🔋 ${batTitle}</span>
            <span>${Math.abs(Math.round(batW))} W</span>
          </div>
          <div class="big-val">${batSoc} %</div>
          ${this._sparkline(c.battery_soc, '#6ea8fe', 'rgba(59,130,246,0.22)')}
          <div class="bat-rows">
            <div class="bat-row"><span>Voltage</span><b>${batV} V</b></div>
            <div class="bat-row"><span>Current</span><b>${batA} A</b></div>
            <div class="bat-row"><span>Temperature</span><b>${batT} °C</b></div>
          </div>
        </div>
      </div>

      <div class="center-col">
        <div class="multiplus">
          <div class="mp-logo">victron</div>
          <div class="mp-bar"></div>
          <div class="mp-state">${invState}</div>
        </div>

        <div class="mppt-badge">
          <div class="mppt-state">${pvState}</div>
          <div class="mp-logo" style="font-size:14px">MPPT</div>
        </div>
      </div>

      <div class="col">
        <div class="box loads">
          <div class="hdr"><span>🔌 AC Loads</span></div>
          <div class="big-val">${Math.round(loadsW)} W</div>
          ${this._sparkline(c.loads_power, '#5cb85c', 'rgba(92,184,92,0.2)')}
          <div class="ftr">
            <span>L1 <b>${Math.round(loadsW)} W</b></span>
            <span><b>${loadsHz} Hz</b></span>
          </div>
        </div>

        <div class="box pv">
          <div class="hdr"><span>☀️ PV Charger</span></div>
          <div class="big-val">${Math.round(pvW)} W</div>
          ${this._sparkline(c.pv_power, '#f0ad4e', 'rgba(240,173,78,0.2)')}
          <div class="ftr">
            <span><b>${pvV} V</b></span>
            <span><b>${pvA} A</b></span>
            <span><b>${Math.round(pvW)} W</b></span>
          </div>
        </div>
      </div>
    `;
  }

  getCardSize() {
    return 6;
  }
}

customElements.define('victron-vrm-local-card', VictronVrmLocalCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'victron-vrm-local-card',
  name: 'Victron VRM Local Card',
  description: '100% локален VRM стил с MQTT сензори'
});
