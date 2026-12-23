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

  /* Централен MultiPlus - свален леко надолу */
  .center-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 26px;
    position: relative;
    height: 100%;
  }
  .multiplus {
    background: #2980d3;
    border-radius: 5px;
    width: 100%;
    height: 135px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    z-index: 2;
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

  /* PV Charger + MPPT закачен горе вляво */
  .pv-group {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 0;
  }
  .box.pv {
    height: 76%;
    margin-left: 24px;
  }
  .mppt-box {
    position: absolute;
    left: 0;
    top: 0;
    width: 78px;
    background: #2980d3;
    border-radius: 5px;
    overflow: hidden;
    z-index: 3;
    box-shadow: 0 2px 6px rgba(0,0,0,0.35);
  }
  .mppt-top {
    background: #23272c;
    color: #5ea3f2;
    font-size: 10px;
    font-weight: 600;
    text-align: center;
    padding: 3px 4px;
  }
  .mppt-bot {
    padding: 5px 4px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  /* Движещи се светещи точки */
  .flow-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
  @keyframes moveRight { to { stroke-dashoffset: -36; } }
  @keyframes moveLeft { to { stroke-dashoffset: 36; } }
  .flow-right { stroke-dasharray: 2 34; stroke-linecap: round; animation: moveRight 1.4s linear infinite; }
  .flow-left { stroke-dasharray: 2 34; stroke-linecap: round; animation: moveLeft 1.4s linear infinite; }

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
    .center-col { padding-top: 18px; }
    .multiplus { height: 102px; }
    .mp-bottom { padding: 3px 2px; }
    .mp-state { font-size: 10px; }
    .mppt-box { width: 64px; }
    .box.pv { margin-left: 18px; height: 78%; }
  }
`;
