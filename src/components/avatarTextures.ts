import * as THREE from "three";

/**
 * Generates lightweight procedural CanvasTextures at runtime (0KB download).
 * Gives the 3D avatar & desk diorama authentic tactile materials and branding.
 */

export function createFabricBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 4) {
    for (let x = 0; x < size; x += 4) {
      const offset = (y / 4) % 2 === 0 ? 0 : 2;
      const shade = 112 + ((x * 7 + y * 13) % 34);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect((x + offset) % size, y, 2, 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

export function createLaptopLidTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 320;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#1d2723");
  grad.addColorStop(0.5, "#111815");
  grad.addColorStop(1, "#0b110e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.025)";
  ctx.lineWidth = 1;
  for (let i = 0; i < w; i += 3) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(212,175,95,0.22)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(1.55, 1.55);
  ctx.translate(-32, -32);

  ctx.beginPath();
  ctx.moveTo(16, 4);
  ctx.lineTo(48, 4);
  ctx.lineTo(60, 16);
  ctx.lineTo(60, 48);
  ctx.lineTo(48, 60);
  ctx.lineTo(16, 60);
  ctx.lineTo(4, 48);
  ctx.lineTo(4, 16);
  ctx.closePath();
  ctx.fillStyle = "#08100c";
  ctx.fill();

  const goldGrad = ctx.createLinearGradient(10, 10, 54, 54);
  goldGrad.addColorStop(0, "#f5e2ad");
  goldGrad.addColorStop(0.55, "#d4af5f");
  goldGrad.addColorStop(1, "#9f7f38");
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = goldGrad;
  ctx.font = "800 26px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("P", 22.5, 33.5);

  const emGrad = ctx.createLinearGradient(32, 18, 50, 48);
  emGrad.addColorStop(0, "#6ee7b7");
  emGrad.addColorStop(1, "#10b981");
  ctx.fillStyle = emGrad;
  ctx.fillText("B", 41.5, 33.5);

  ctx.beginPath();
  ctx.arc(49, 14, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = "#34d399";
  ctx.fill();

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 300;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#09211a");
  bg.addColorStop(1, "#06130f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const rows = [
    { x: 34, y: 42, w: 140, c: "#6ee7b7" },
    { x: 54, y: 68, w: 210, c: "#d4af5f" },
    { x: 54, y: 94, w: 165, c: "#34d399" },
    { x: 74, y: 120, w: 260, c: "#93e5c7" },
    { x: 74, y: 146, w: 180, c: "#e8cb83" },
    { x: 54, y: 172, w: 120, c: "#34d399" },
    { x: 34, y: 198, w: 200, c: "#6ee7b7" },
    { x: 54, y: 224, w: 240, c: "#10b981" },
  ];
  rows.forEach((r) => {
    ctx.fillStyle = r.c;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(r.x, r.y, r.w, 10);
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(16,185,129,0.22)";
  ctx.fillRect(360, 42, 118, 192);
  ctx.strokeStyle = "rgba(212,175,95,0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(360, 42, 118, 192);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHoloCardTexture(
  title: string,
  subtitle: string,
  accent: string
): THREE.CanvasTexture {
  const w = 384;
  const h = 222;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, w, h);

  const r = 24;
  ctx.beginPath();
  ctx.moveTo(r, 6);
  ctx.lineTo(w - r, 6);
  ctx.quadraticCurveTo(w - 6, 6, w - 6, r);
  ctx.lineTo(w - 6, h - r);
  ctx.quadraticCurveTo(w - 6, h - 6, w - r, h - 6);
  ctx.lineTo(r, h - 6);
  ctx.quadraticCurveTo(6, h - 6, 6, h - r);
  ctx.lineTo(6, r);
  ctx.quadraticCurveTo(6, 6, r, 6);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "rgba(15, 31, 24, 0.94)");
  grad.addColorStop(1, "rgba(6, 12, 9, 0.9)");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(40, 48, 9, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = "#c4d7cd";
  ctx.font = "700 24px ui-monospace, monospace";
  ctx.fillText(subtitle, 64, 56);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 48px system-ui, -apple-system, sans-serif";
  ctx.fillText(title, 34, 128);

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(34, 158, 178, 13);
  ctx.fillStyle = "rgba(235,244,238,0.28)";
  ctx.globalAlpha = 1;
  ctx.fillRect(34, 182, 260, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDeskMatTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#121a16";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(212,175,95,0.09)";
  for (let y = 18; y < h; y += 22) {
    for (let x = 18; x < w; x += 22) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = "rgba(212,175,95,0.34)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFloorGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    12,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(16, 185, 129, 0.34)");
  grad.addColorStop(0.45, "rgba(212, 175, 95, 0.14)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTurtleneckTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Matte charcoal-black knit base
  ctx.fillStyle = "#17181c";
  ctx.fillRect(0, 0, w, h);

  // Bold orange chest stripe (matches Pavan's sweater)
  ctx.fillStyle = "#ec6a2a";
  ctx.fillRect(0, 265, w, 78);

  // Black divider band
  ctx.fillStyle = "#17181c";
  ctx.fillRect(0, 343, w, 46);

  // Off-white lower stripe
  ctx.fillStyle = "#e8edf2";
  ctx.fillRect(0, 389, w, 58);

  // Subtle vertical knit ribs
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1;
  for (let x = 3; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSleeveStripeTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#17181c";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#ec6a2a";
  ctx.fillRect(0, 74, w, 54);

  ctx.fillStyle = "#17181c";
  ctx.fillRect(0, 128, w, 28);

  ctx.fillStyle = "#e4eaf0";
  ctx.fillRect(0, 156, w, 34);
  ctx.fillStyle = "#17181c";
  ctx.fillRect(0, 190, w, 14);
  ctx.fillStyle = "#e4eaf0";
  ctx.fillRect(0, 204, w, 28);

  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSubtleStubbleTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < 650; i++) {
    const x = ((i * 73) % 240) + 8;
    const y = ((i * 41) % 240) + 8;
    const alpha = 0.28 + ((i * 19) % 35) / 100;
    ctx.fillStyle = `rgba(26, 22, 20, ${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  return new THREE.CanvasTexture(canvas);
}
