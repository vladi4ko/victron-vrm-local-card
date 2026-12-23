export const CARD_STYLES = `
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
    grid-template-columns: 1fr 115px 1fr;
    grid-template-rows: 1fr;
    gap: 8px;
    align-items: stretch;
    position: relative;
    width: 100%;
    height: calc(100dvh - 64px);
    max-height: 820px;
    overflow: hidden;
  }
  .col {
    display: grid;
    grid-template-rows: 1fr 1.35fr;
    gap: 8px;
    min-height: 0;
    height: 100%;
  }
  .box {
    background: #282c33;
    border: 1px solid #363b44;
    border-radius: 6px;
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    min-height: 0;
    overflow: hidden;
  }
  .box.shore { border-bottom: 4px solid #d9534f; }
  .box.loads { border-bottom: 4px solid #5cb85c; }
  .box.battery { border-bottom: 4px solid #3b82f6; }
  .box.pv { border-bottom: 4px solid #f0ad4e; }

  .hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #b0b5bd;
    font-weight: 500;
  }
  .big-val {
    font-size: 30px;
    font-weight: 600;
    color: #ffffff;
    margin: 0;
    line-height: 1.05;
  }
  .spark-wrap {
    flex: 1;
    min-height: 8px;
    max-height: 38px;
    width: 100%;
    margin: 2px 0;
  }
  .spark { width: 100%; height: 100%; display: block; }
  .ftr {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #9aa1ab;
    border-top: 1px solid #353a42;
    padding-top: 3px;
  }
  .ftr b { color: #e6e8eb; font-weight: 600; }
  .bat-rows {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 12px;
  }
  .bat-row {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #353a42;
    padding-top: 2px;
    color: #9aa1ab;
  }
  .bat-row b { color: #ffffff; font-weight: 600; }

  .center-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    position: relative;
    height: 100%;
  }
  .multiplus {
    background: #1d75bd;
    border-radius: 6px;
    width: 100%;
    height: 41%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 8px 6px;
    box-sizing: border-box;
    z-index: 2;
  }
  .mp-logo { color: #fff; font-weight: 800; font-size: 17px; letter-spacing: 0.5px; }
  .mp-bar { width: 88%; height: 3px; background: #f0ad4e; border-radius: 2px; }
  .mp-state {
    background: rgba(0,0,0,0.3);
    color: #8ab4f8;
    font-size: 12px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 4px;
  }
  .mppt-badge {
    background: #1d75bd;
    border-radius: 6px;
    width: 100%;
    padding: 6px 4px;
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
    margin-bottom: 2px;
  }

  .flow-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
  @keyframes moveRight { to { stroke-dashoffset: -16; } }
  @keyframes moveLeft { to { stroke-dashoffset: 16; } }
  .flow-right { stroke-dasharray: 4 12; stroke-linecap: round; animation: moveRight 1.2s linear infinite; }
  .flow-left { stroke-dasharray: 4 12; stroke-linecap: round; animation: moveLeft 1.2s linear infinite; }

  /* Хоризонтален iPhone (landscape) */
  @media (orientation: landscape) and (max-height: 550px) {
    :host { padding: 0 4px; }
    .grid { height: calc(100dvh - 60px); gap: 5px; grid-template-columns: 1fr 100px 1fr; }
    .col { gap: 5px; grid-template-rows: 1fr 1.38fr; }
    .box { padding: 4px 10px; border-bottom-width: 3px !important; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 21px; }
    .spark-wrap { min-height: 6px; max-height: 15px; margin: 1px 0; }
    .ftr { font-size: 11px; padding-top: 2px; }
    .bat-rows { font-size: 11px; gap: 1px; }
    .bat-row { padding-top: 1px; }
    .multiplus { padding: 5px 4px; }
    .mp-logo { font-size: 14px; }
    .mppt-badge { padding: 3px; }
  }

  /* Вертикален телефон */
  @media (max-width: 600px) and (orientation: portrait) {
    .grid { grid-template-columns: 1fr 76px 1fr; gap: 5px; height: auto; }
    .col { display: flex; flex-direction: column; gap: 5px; }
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
`;
