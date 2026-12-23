export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #e6e8eb;
    background: #2b2e33;
    padding: 8px 14px;
    box-sizing: border-box;
    width: 100%;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 110px 1fr;
    gap: 58px;
    align-items: stretch;
    position: relative;
    width: 100%;
    height: calc(100dvh - 70px);
    max-height: 760px;
    overflow: hidden;
  }
  .col {
    display: grid;
    grid-template-rows: 1fr 1.32fr;
    gap: 14px;
    min-height: 0;
    height: 100%;
    z-index: 2;
  }
  .box {
    background: #33373d;
    border: 1px solid #444952;
    border-radius: 5px;
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    min-height: 0;
    overflow: hidden;
  }
  .box.shore { border-bottom: 3px solid #d9534f; }
  .box.loads { border-bottom: 3px solid #5cb85c; }
  .box.battery { border-bottom: 3px solid #3b82f6; }
  .box.pv { border-bottom: 3px solid #f0ad4e; }

  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #c2c7d0;
    font-weight: 500;
  }
  .hdr-icon {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .big-val {
    font-size: 24px;
    font-weight: 600;
    color: #ffffff;
    margin: 2px 0;
    line-height: 1.1;
  }
  .spark-wrap {
    flex: 1;
    min-height: 10px;
    max-height: 36px;
    width: 100%;
    margin: 2px 0;
  }
  .spark { width: 100%; height: 100%; display: block; }
  .ftr {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #b0b5bd;
    border-top: 1px solid #424750;
    padding-top: 4px;
  }
  .ftr b { color: #ffffff; font-weight: 600; }
  .bat-rows {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 12px;
  }
  .bat-row {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #424750;
    padding-top: 2px;
    color: #b0b5bd;
  }
  .bat-row b { color: #ffffff; font-weight: 600; }

  /* Централен MultiPlus */
  .center-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 22px;
    position: relative;
    height: 100%;
    z-index: 2;
  }
  .multiplus {
    background: #2980d3;
    border-radius: 5px;
    width: 100%;
    height: 132px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(0,0,0,0.35);
  }
  .mp-top {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 4px;
  }
  .mp-bar {
    width: 100%;
    height: 3px;
    background: #f5a623;
  }
  .mp-bottom {
    background: #23272c;
    padding: 6px 4px;
    text-align: center;
  }
  .mp-state {
    color: #5ea3f2;
    font-size: 12px;
    font-weight: 600;
  }

  /* PV Charger + MPPT модул ОТДОЛУ вляво */
  .pv-group {
    position: relative;
    display: flex;
    align-items: stretch;
    min-height: 0;
    height: 100%;
  }
  .box.pv {
    flex: 1;
    margin-left: 42px;
  }
  .mppt-box {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 74px;
    background: #2980d3;
    border-radius: 5px;
    overflow: hidden;
    z-index: 3;
    box-shadow: 0 2px 6px rgba(0,0,0,0.4);
  }
  .mppt-bot {
    padding: 6px 4px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .mppt-top {
    background: #23272c;
    color: #5ea3f2;
    font-size: 11px;
    font-weight: 600;
    text-align: center;
    padding: 4px 4px;
  }

  /* Проводници и светещи движещи се точки (100% хардуерно ускорени) */
  .wires-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  .wire {
    position: absolute;
    background: #4e545e;
  }
  .h-wire { height: 2px; }
  .v-wire { width: 2px; }

  /* Точни позиции на линиите да допират плътно кутиите */
  .wire-shore {
    top: 86px;
    left: calc((100% - 226px) / 2);
    width: 60px;
  }
  .wire-loads {
    top: 86px;
    right: calc((100% - 226px) / 2);
    width: 60px;
  }
  .wire-dc-vert {
    left: 50%;
    top: 152px;
    height: calc(72% - 152px);
    transform: translateX(-50%);
  }
  .wire-bat {
    top: 72%;
    left: calc((100% - 226px) / 2);
    width: calc(50% - (100% - 226px) / 2);
  }
  .wire-pv {
    top: 72%;
    left: 50%;
    width: calc(50% - (100% - 226px) / 2);
  }

  /* Светещи точки */
  .dot {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    top: -3px;
    left: 0;
    display: none;
  }
  .red-dot { background: #ff5252; box-shadow: 0 0 8px 2px #ff5252; }
  .green-dot { background: #5cb85c; box-shadow: 0 0 8px 2px #5cb85c; }
  .blue-dot, .blue-dot-v { background: #448aff; box-shadow: 0 0 8px 2px #448aff; }
  .yellow-dot { background: #ffca28; box-shadow: 0 0 8px 2px #ffca28; }

  .blue-dot-v { left: -3px; top: 0; }

  @keyframes slideRight {
    0% { left: 0%; opacity: 0.2; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { left: calc(100% - 8px); opacity: 0.2; }
  }
  @keyframes slideLeft {
    0% { left: calc(100% - 8px); opacity: 0.2; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { left: 0%; opacity: 0.2; }
  }
  @keyframes slideDown {
    0% { top: 0%; opacity: 0.2; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { top: calc(100% - 8px); opacity: 0.2; }
  }
  @keyframes slideUp {
    0% { top: calc(100% - 8px); opacity: 0.2; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { top: 0%; opacity: 0.2; }
  }

  .flow-right { display: block !important; animation: slideRight 1.3s linear infinite; }
  .flow-left { display: block !important; animation: slideLeft 1.3s linear infinite; }
  .flow-down { display: block !important; animation: slideDown 1.3s linear infinite; }
  .flow-up { display: block !important; animation: slideUp 1.3s linear infinite; }

  /* Хоризонтален телефон */
  @media (orientation: landscape) and (max-height: 550px) {
    :host { padding: 4px 10px; }
    .grid { height: calc(100dvh - 64px); gap: 46px; grid-template-columns: 1fr 92px 1fr; }
    .col { gap: 8px; grid-template-rows: 1fr 1.32fr; }
    .box { padding: 5px 10px; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 19px; }
    .spark-wrap { min-height: 6px; max-height: 18px; margin: 1px 0; }
    .ftr { font-size: 10px; padding-top: 2px; }
    .bat-rows { font-size: 10px; gap: 1px; }
    .bat-row { padding-top: 1px; }
    .center-col { padding-top: 14px; }
    .multiplus { height: 98px; }
    .mp-bottom { padding: 3px 2px; }
    .mp-state { font-size: 10px; }
    .mppt-box { width: 62px; }
    .box.pv { margin-left: 34px; }
    .wire-shore { top: 62px; left: calc((100% - 184px) / 2); width: 48px; }
    .wire-loads { top: 62px; right: calc((100% - 184px) / 2); width: 48px; }
    .wire-dc-vert { top: 110px; height: calc(70% - 110px); }
    .wire-bat { top: 70%; left: calc((100% - 184px) / 2); width: calc(50% - (100% - 184px) / 2); }
    .wire-pv { top: 70%; left: 50%; width: calc(50% - (100% - 184px) / 2); }
  }
`;
