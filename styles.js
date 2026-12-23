export const CARD_STYLES = `
  :host {
    display: block;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #e6e8eb;
    background: #2b2e33;
    padding: 8px 14px;
    box-sizing: border-box;
    width: 100%;
    --center-w: 106px;
    --col-gap: 48px;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr var(--center-w) 1fr;
    gap: var(--col-gap);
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
  .box.pv {
    border-bottom: 3px solid #f0ad4e;
    z-index: 3;
    margin-left: 22px;
    margin-top: 24px;
  }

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
    padding-top: 20px;
    position: relative;
    height: 100%;
    z-index: 2;
  }
  .multiplus {
    background: #2980d3;
    border-radius: 5px;
    width: 100%;
    height: 130px;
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

  /* MPPT модул горе вляво и ПОД кутията PV Charger */
  .pv-group {
    position: relative;
    display: flex;
    align-items: stretch;
    min-height: 0;
    height: 100%;
  }
  .mppt-box {
    position: absolute;
    left: 0;
    top: 0;
    width: 72px;
    height: 82px;
    background: #2980d3;
    border-radius: 5px;
    overflow: hidden;
    z-index: 1;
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
    padding: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  /* Проводници */
  .wires-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  .wire { position: absolute; background: #555b66; }
  .h-wire { height: 2px; }
  .v-wire { width: 2px; }

  .wire-shore {
    top: 84px;
    left: calc(50% - var(--center-w) / 2 - var(--col-gap));
    width: var(--col-gap);
  }
  .wire-loads {
    top: 84px;
    left: calc(50% + var(--center-w) / 2);
    width: var(--col-gap);
  }
  .wire-dc-vert {
    left: 50%;
    top: 148px;
    height: calc(74% - 148px);
    transform: translateX(-50%);
  }
  .wire-bat {
    top: 74%;
    left: calc(50% - var(--center-w) / 2 - var(--col-gap));
    width: calc(var(--center-w) / 2 + var(--col-gap));
  }
  .wire-pv {
    top: 74%;
    left: 50%;
    width: calc(var(--center-w) / 2 + var(--col-gap) + 22px);
  }

  /* Контейнери за поредни точки */
  .dots-track, .dots-track-v {
    position: absolute;
    inset: 0;
    display: none;
  }
  .dots-track.flow-right, .dots-track.flow-left,
  .dots-track-v.flow-down, .dots-track-v.flow-up {
    display: block;
  }

  /* Светещи поредни топки */
  .dot {
    position: absolute;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    top: -2.5px;
    left: 0;
    opacity: 0;
  }
  .blue-dot-v { left: -2.5px; top: 0; }

  .red-dot { background: #ff5252; box-shadow: 0 0 7px 2px #ff5252; }
  .green-dot { background: #5cb85c; box-shadow: 0 0 7px 2px #5cb85c; }
  .blue-dot, .blue-dot-v { background: #448aff; box-shadow: 0 0 7px 2px #448aff; }
  .yellow-dot { background: #ffca28; box-shadow: 0 0 7px 2px #ffca28; }

  @keyframes moveRight {
    0% { left: 0%; opacity: 0; }
    15% { opacity: 1; }
    85% { opacity: 1; }
    100% { left: calc(100% - 7px); opacity: 0; }
  }
  @keyframes moveLeft {
    0% { left: calc(100% - 7px); opacity: 0; }
    15% { opacity: 1; }
    85% { opacity: 1; }
    100% { left: 0%; opacity: 0; }
  }
  @keyframes moveDown {
    0% { top: 0%; opacity: 0; }
    15% { opacity: 1; }
    85% { opacity: 1; }
    100% { top: calc(100% - 7px); opacity: 0; }
  }
  @keyframes moveUp {
    0% { top: calc(100% - 7px); opacity: 0; }
    15% { opacity: 1; }
    85% { opacity: 1; }
    100% { top: 0%; opacity: 0; }
  }

  .flow-right .dot { animation: moveRight 1.8s linear infinite; }
  .flow-left .dot { animation: moveLeft 1.8s linear infinite; }
  .flow-down .dot { animation: moveDown 1.8s linear infinite; }
  .flow-up .dot { animation: moveUp 1.8s linear infinite; }

  .dot:nth-child(1) { animation-delay: 0s; }
  .dot:nth-child(2) { animation-delay: 0.6s; }
  .dot:nth-child(3) { animation-delay: 1.2s; }

  /* Хоризонтален телефон (landscape) */
  @media (orientation: landscape) and (max-height: 550px) {
    :host { padding: 4px 10px; --center-w: 90px; --col-gap: 40px; }
    .grid { height: calc(100dvh - 64px); }
    .col { gap: 8px; }
    .box { padding: 5px 10px; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 19px; }
    .spark-wrap { min-height: 6px; max-height: 18px; margin: 1px 0; }
    .ftr { font-size: 10px; padding-top: 2px; }
    .bat-rows { font-size: 10px; gap: 1px; }
    .bat-row { padding-top: 1px; }
    .center-col { padding-top: 14px; }
    .multiplus { height: 96px; }
    .mp-bottom { padding: 3px 2px; }
    .mp-state { font-size: 10px; }
    .mppt-box { width: 62px; height: 68px; }
    .box.pv { margin-left: 18px; margin-top: 20px; }
    .wire-shore, .wire-loads { top: 60px; }
    .wire-dc-vert { top: 108px; height: calc(72% - 108px); }
    .wire-bat { top: 72%; }
    .wire-pv { top: 72%; width: calc(var(--center-w) / 2 + var(--col-gap) + 18px); }
  }

  /* Вертикален телефон (portrait) */
  @media (max-width: 600px) and (orientation: portrait) {
    :host { padding: 6px; --center-w: 72px; --col-gap: 18px; }
    .grid { height: 420px; }
    .col { gap: 8px; }
    .box { padding: 6px 8px; }
    .hdr { font-size: 11px; }
    .big-val { font-size: 18px; }
    .spark-wrap { max-height: 22px; }
    .ftr, .bat-rows { font-size: 10px; }
    .multiplus { height: 96px; }
    .mppt-box { width: 54px; height: 62px; }
    .box.pv { margin-left: 14px; margin-top: 18px; }
    .wire-shore, .wire-loads { top: 64px; }
    .wire-dc-vert { top: 112px; height: calc(72% - 112px); }
    .wire-bat { top: 72%; }
    .wire-pv { top: 72%; width: calc(var(--center-w) / 2 + var(--col-gap) + 14px); }
  }
`;
