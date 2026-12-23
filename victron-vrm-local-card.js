import { DEFAULT_SENSORS } from './sensors.js?v=9';
import { CARD_TEMPLATE } from './template.js?v=9';
import { CARD_STYLES } from './styles.js?v=9';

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
    this._config = { ...DEFAULT_SENSORS, ...config };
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

    const keys = Object.values(this._config);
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
    this.shadowRoot.innerHTML = `<style>${CARD_STYLES}</style>${CARD_TEMPLATE}`;
  }

  _setText(id, text) {
    const el = this.shadowRoot.getElementById(id);
    if (el && el.textContent !== text) el.textContent = text;
  }

  _setFlow(id, cls) {
    const el = this.shadowRoot.getElementById(id);
    if (!el) return;
    el.classList.remove('flow-right', 'flow-left', 'flow-down', 'flow-up');
    if (cls) el.classList.add(cls);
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

    this._setText('v-bat-title', batW > 10 ? 'Charging' : (batW < -10 ? 'Discharging' : 'Idle'));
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
    this._setFlow('fl-dc-vert', Math.abs(batW) > 15 ? (batW > 0 ? 'flow-down' : 'flow-up') : '');
    this._setFlow('fl-bat', batW > 15 ? 'flow-left' : (batW < -15 ? 'flow-right' : ''));
    this._setFlow('fl-pv', pvW > 10 ? 'flow-left' : '');
  }

  getCardSize() { return 5; }

  static getStubConfig() {
    return { ...DEFAULT_SENSORS };
  }
}

customElements.define('victron-vrm-local-card', VictronVrmLocalCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'victron-vrm-local-card',
  name: 'Victron VRM Local Card',
  description: '100% локален VRM стил с MQTT сензори'
});
