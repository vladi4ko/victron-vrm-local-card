export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #e6e8eb;
    background: #2b2e33;
    padding: 12px 16px;
    box-sizing: border-box;
    width: 100%;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 110px 1fr;
    grid-template-rows: 1fr;
    gap: 36px;
    align-items: stretch;
    position: relative;
    width: 100%;
    height: calc(100dvh - 76px);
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
    padding: 10px 14px;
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
    padding-top: 5px;
  }
  .ftr b { color: #ffffff; font-weight: 600; }
  .bat-rows {
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 12px;
  }
  .bat-row {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #424750;
    padding-top: 3px;
    color: #b0b5bd;
  }
  .bat-row b { color: #ffffff; font-weight: 600; }

  /* Централна синя кутия като на снимката */
  .center-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    position: relative;
    height: 100%;
  }
  .multiplus {
    background: #2980d3;
    border-radius: 5px;
    width: 100%;
    height: 41%;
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
  .mppt-badge {
    background: #2980d3;
    border-radius: 5px;
    width: 100%;
    padding: 6px 4px;
    text-align: center;
    z-index: 2;
  }
  .mppt-state {
    background: #23272c;
    color: #5ea3f2;
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 3px;
    display: inline-block;
    margin-bottom: 2px;
  }
  .mp-logo { color: #fff; font-weight: 700; font-size: 13px; }

  .flow-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
  @keyframes pulseGlow {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.85); }
  }
  .pulse-dot {
    transform-box: fill-box;
    transform-origin: center;
    animation: pulseGlow 1.6s ease-in-out infinite;
  }

  /* Хоризонтален телефон */
  @media (orientation: landscape) and (max-height: 550px) {
    :host { padding: 4px 10px; }
    .grid { height: calc(100dvh - 64px); gap: 22px; grid-template-columns: 1fr 94px 1fr; }
    .col { gap: 6px; grid-template-rows: 1fr 1.35fr; }
    .box { padding: 5px 10px; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 19px; }
    .spark-wrap { min-height: 6px; max-height: 18px; margin: 1px 0; }
    .ftr { font-size: 10px; padding-top: 2px; }
    .bat-rows { font-size: 10px; gap: 1px; }
    .bat-row { padding-top: 1px; }
    .mp-bottom { padding: 3px 2px; }
    .mp-state { font-size: 10px; }
    .mppt-badge { padding: 3px; }
  }
`;
