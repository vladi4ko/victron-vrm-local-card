export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #e6e8eb;
    background: #36393e;
    padding: 12px 16px;
    box-sizing: border-box;
    width: 100%;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 115px 1fr;
    gap: 54px;
    align-items: stretch;
    position: relative;
    width: 100%;
    height: calc(100dvh - 76px);
    max-height: 760px;
    overflow: hidden;
  }
  .col {
    display: grid;
    grid-template-rows: 1fr 1.25fr;
    gap: 16px;
    min-height: 0;
    height: 100%;
  }
  .box {
    background: #3d4147;
    border: 1px solid #525760;
    border-radius: 5px;
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    min-height: 0;
    overflow: hidden;
  }

  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #c9cdd4;
    font-weight: 400;
  }
  .hdr-icon {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .big-val {
    font-size: 24px;
    font-weight: 500;
    color: #ffffff;
    margin: 2px 0;
    line-height: 1.1;
  }
  .spark-wrap {
    flex: 1;
    min-height: 12px;
    max-height: 42px;
    width: 100%;
    margin: 2px 0;
  }
  .spark { width: 100%; height: 100%; display: block; }
  .ftr {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #b8bdc7;
    border-top: 1px solid #4e535c;
    padding-top: 5px;
  }
  .ftr b { color: #ffffff; font-weight: 500; }
  .bat-rows {
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 12px;
  }
  .bat-row {
    border-top: 1px solid #4e535c;
    padding-top: 3px;
    color: #b8bdc7;
  }
  .bat-row b { color: #ffffff; font-weight: 500; }

  /* Централен MultiPlus */
  .center-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 14px;
    position: relative;
    height: 100%;
  }
  .multiplus {
    background: #2f85d8;
    border-radius: 5px;
    width: 100%;
    height: 138px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    z-index: 2;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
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
    background: #2c3138;
    padding: 7px 4px;
    text-align: center;
  }
  .mp-state {
    color: #5ea3f2;
    font-size: 12px;
    font-weight: 500;
  }

  /* PV Charger + MPPT модул като на снимката */
  .pv-group {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 0;
  }
  .box.pv {
    height: 76%;
    margin-left: 28px;
  }
  .mppt-box {
    position: absolute;
    left: 0;
    top: 2px;
    width: 82px;
    background: #2f85d8;
    border-radius: 5px;
    overflow: hidden;
    z-index: 3;
    box-shadow: 0 2px 6px rgba(0,0,0,0.35);
  }
  .mppt-top {
    background: #2c3138;
    color: #5ea3f2;
    font-size: 11px;
    text-align: center;
    padding: 3px 4px;
  }
  .mppt-bot {
    padding: 6px 4px;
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
    .grid { height: calc(100dvh - 64px); gap: 36px; grid-template-columns: 1fr 96px 1fr; }
    .col { gap: 8px; grid-template-rows: 1fr 1.25fr; }
    .box { padding: 6px 10px; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 19px; }
    .spark-wrap { min-height: 8px; max-height: 22px; margin: 1px 0; }
    .ftr { font-size: 10px; padding-top: 3px; }
    .bat-rows { font-size: 10px; gap: 1px; }
    .bat-row { padding-top: 2px; }
    .center-col { padding-top: 6px; }
    .multiplus { height: 105px; }
    .mp-bottom { padding: 4px 2px; }
    .mp-state { font-size: 10px; }
    .mppt-box { width: 68px; }
    .box.pv { margin-left: 20px; height: 78%; }
  }
`;
