/** LifeFlow donor card — print & export as physical card layout */

import { STATIC_FAVICON } from '../constants/brandAssets';

function getBrandIconUrl() {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${STATIC_FAVICON}`;
  }
  return STATIC_FAVICON;
}

const CARD_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Segoe UI', system-ui, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background: #f0f0f0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .lf-donor-card {
    width: 105mm;
    height: 66mm;
    padding: 5mm 6mm;
    border-radius: 4mm;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    box-shadow: 0 4px 24px rgba(0,0,0,0.2);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    position: relative;
  }
  .lf-donor-card::after {
    content: '';
    position: absolute;
    top: -30%;
    right: -20%;
    width: 50%;
    height: 120%;
    background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .lf-donor-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    z-index: 1;
  }
  .lf-donor-card-brand {
    font-size: 7pt;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    opacity: 0.9;
    font-weight: 600;
  }
  .lf-donor-card-logo img {
    width: 10mm;
    height: 10mm;
    object-fit: contain;
    display: block;
  }
  .lf-donor-card-name {
    font-size: 13pt;
    font-weight: 700;
    margin-top: 1mm;
    position: relative;
    z-index: 1;
  }
  .lf-donor-card-mid {
    display: flex;
    align-items: center;
    gap: 6mm;
    position: relative;
    z-index: 1;
  }
  .lf-donor-card-type {
    font-size: 28pt;
    font-weight: 800;
    line-height: 1;
  }
  .lf-donor-card-type-label {
    font-size: 8pt;
    opacity: 0.85;
  }
  .lf-donor-card-details {
    font-size: 7.5pt;
    line-height: 1.55;
    opacity: 0.95;
    position: relative;
    z-index: 1;
  }
  .lf-donor-card-details strong { font-weight: 600; }
  .lf-donor-card-footer {
    font-size: 6.5pt;
    opacity: 0.75;
    position: relative;
    z-index: 1;
  }
  @page {
    size: 105mm 66mm;
    margin: 0;
  }
  @media print {
    body { background: white; min-height: auto; }
    .lf-donor-card { box-shadow: none; }
  }
`;

export function buildDonorCardHtml(info, logoUrl = getBrandIconUrl()) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>LifeFlow Donor Card — ${info.name}</title>
  <style>${CARD_CSS}</style>
</head>
<body>
  <div class="lf-donor-card">
    <div>
      <div class="lf-donor-card-header">
        <div>
          <div class="lf-donor-card-brand">LifeFlow Donor Network · Kenya</div>
          <div class="lf-donor-card-name">${escapeHtml(info.name)}</div>
        </div>
        <div class="lf-donor-card-logo"><img src="${logoUrl}" alt="LifeFlow" /></div>
      </div>
    </div>
    <div class="lf-donor-card-mid">
      <div>
        <div class="lf-donor-card-type">${escapeHtml(info.bloodType)}</div>
        <div class="lf-donor-card-type-label">Blood Type</div>
      </div>
    </div>
    <div class="lf-donor-card-details">
      <div><strong>Donor ID:</strong> ${escapeHtml(info.donorId)}</div>
      <div><strong>Emergency:</strong> ${escapeHtml(info.emergencyContact)}</div>
      <div><strong>Donations:</strong> ${info.totalDonations}</div>
    </div>
    <div class="lf-donor-card-footer">Member since ${info.joinDate} · Valid at LifeFlow partner centres</div>
  </div>
</body>
</html>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Opens print dialog showing only the wallet-sized card */
export function printDonorCard(info) {
  const win = window.open('', '_blank', 'width=480,height=320');
  if (!win) {
    alert('Please allow pop-ups to print your donor card.');
    return;
  }
  const logoUrl = getBrandIconUrl();
  win.document.write(buildDonorCardHtml(info, logoUrl));
  win.document.close();
  win.focus();

  const triggerPrint = () => {
    win.print();
    win.onafterprint = () => win.close();
  };

  const logo = win.document.querySelector('.lf-donor-card-logo img');
  if (logo) {
    logo.onload = triggerPrint;
    if (logo.complete) triggerPrint();
    else setTimeout(triggerPrint, 800);
  } else {
    setTimeout(triggerPrint, 300);
  }
}

/** Renders card to PNG for download */
export function downloadDonorCardPng(info) {
  const logo = new Image();
  logo.onload = () => renderDonorCardCanvas(info, logo);
  logo.onerror = () => renderDonorCardCanvas(info, null);
  logo.src = STATIC_FAVICON;
}

function renderDonorCardCanvas(info, logo) {
  const W = 860;
  const H = 540;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const r = 20;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(W - r, 0);
  ctx.quadraticCurveTo(W, 0, W, r);
  ctx.lineTo(W, H - r);
  ctx.quadraticCurveTo(W, H, W - r, H);
  ctx.lineTo(r, H);
  ctx.quadraticCurveTo(0, H, 0, H - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#667eea');
  grad.addColorStop(1, '#764ba2');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.arc(W * 0.85, H * 0.2, H * 0.45, 0, Math.PI * 2);
  ctx.fill();

  if (logo) {
    ctx.drawImage(logo, W - 100, 28, 64, 64);
  }

  ctx.fillStyle = '#fff';
  ctx.font = '600 18px Segoe UI, system-ui, sans-serif';
  ctx.fillText('LIFEFLOW DONOR NETWORK · KENYA', 36, 48);

  ctx.font = '700 32px Segoe UI, system-ui, sans-serif';
  ctx.fillText(info.name, 36, 88);

  ctx.font = '800 72px Segoe UI, system-ui, sans-serif';
  ctx.fillText(info.bloodType, 36, 200);

  ctx.font = '500 20px Segoe UI, system-ui, sans-serif';
  ctx.globalAlpha = 0.9;
  ctx.fillText('Blood Type', 36, 228);
  ctx.globalAlpha = 1;

  ctx.font = '500 22px Segoe UI, system-ui, sans-serif';
  let y = 290;
  const lines = [
    `Donor ID: ${info.donorId}`,
    `Emergency: ${info.emergencyContact}`,
    `Donations: ${info.totalDonations}`,
  ];
  lines.forEach((line) => {
    ctx.fillText(line, 36, y);
    y += 32;
  });

  ctx.font = '500 18px Segoe UI, system-ui, sans-serif';
  ctx.globalAlpha = 0.75;
  ctx.fillText(`Member since ${info.joinDate} · LifeFlow partner centres`, 36, H - 36);
  ctx.globalAlpha = 1;

  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `lifeflow-donor-card-${info.name.replace(/\s+/g, '-').toLowerCase()}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  }, 'image/png');
}
