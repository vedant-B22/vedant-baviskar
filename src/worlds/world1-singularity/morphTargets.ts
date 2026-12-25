export function sampleNamePoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);

  // Sample from offscreen 2D canvas if in browser, fallback to spiral ring
  if (typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "700 118px sans-serif";
      ctx.fillText("VEDANT", canvas.width / 2, 88);
      ctx.font = "600 54px sans-serif";
      ctx.fillText("BAVISKAR", canvas.width / 2, 176);

      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const hits: [number, number][] = [];
      for (let y = 0; y < canvas.height; y += 2) {
        for (let x = 0; x < canvas.width; x += 2) {
          const alpha = img[(y * canvas.width + x) * 4];
          if (alpha > 128) {
            hits.push([
              (x / canvas.width - 0.5) * 9.5,
              -(y / canvas.height - 0.5) * 2.7 + 0.15,
            ]);
          }
        }
      }

      if (hits.length > 0) {
        const textCount = Math.floor(count * 0.78);
        for (let i = 0; i < count; i++) {
          if (i < textCount) {
            const pt = hits[(i * 7) % hits.length];
            out[i * 3] = pt[0] + (Math.random() - 0.5) * 0.04;
            out[i * 3 + 1] = pt[1] + (Math.random() - 0.5) * 0.04;
            out[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
          } else {
            // Surrounding cosmic dust halo
            const a = Math.random() * Math.PI * 2;
            const r = 3.2 + Math.random() * 3.5;
            out[i * 3] = Math.cos(a) * r;
            out[i * 3 + 1] = Math.sin(a) * r * 0.55;
            out[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
          }
        }
        return out;
      }
    }
  }

  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const r = 2.4 + (Math.random() - 0.5) * 0.6;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = Math.sin(a) * r;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
  }
  return out;
}

export function sampleMechatronicArmPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const seg = i % 6;
    const t = Math.random();
    const jitter = () => (Math.random() - 0.5) * 0.16;

    if (seg === 0) {
      // Base pedestal
      const a = Math.random() * Math.PI * 2;
      const r = 0.75 * Math.sqrt(Math.random());
      out[i * 3] = -1.6 + Math.cos(a) * r;
      out[i * 3 + 1] = -1.8 + t * 0.35;
      out[i * 3 + 2] = Math.sin(a) * r;
    } else if (seg === 1) {
      // Lower arm (-1.6, -1.45) -> (-0.5, 0.35)
      out[i * 3] = -1.6 + t * 1.1 + jitter();
      out[i * 3 + 1] = -1.45 + t * 1.8 + jitter();
      out[i * 3 + 2] = jitter() * 1.2;
    } else if (seg === 2) {
      // Elbow servo ring
      const a = Math.random() * Math.PI * 2;
      const r = 0.34;
      out[i * 3] = -0.5 + Math.cos(a) * r;
      out[i * 3 + 1] = 0.35 + Math.sin(a) * r;
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
    } else if (seg === 3) {
      // Forearm (-0.5, 0.35) -> (1.35, 1.05)
      out[i * 3] = -0.5 + t * 1.85 + jitter();
      out[i * 3 + 1] = 0.35 + t * 0.7 + jitter();
      out[i * 3 + 2] = jitter();
    } else if (seg === 4) {
      // Upper gripper claw
      out[i * 3] = 1.35 + t * 0.75 + jitter() * 0.4;
      out[i * 3 + 1] = 1.05 + Math.sin(t * Math.PI) * 0.35 + 0.15;
      out[i * 3 + 2] = jitter() * 0.5;
    } else {
      // Lower gripper claw
      out[i * 3] = 1.35 + t * 0.75 + jitter() * 0.4;
      out[i * 3 + 1] = 1.05 - Math.sin(t * Math.PI) * 0.35 - 0.15;
      out[i * 3 + 2] = jitter() * 0.5;
    }
  }
  return out;
}

export function sampleCodeBracketPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const part = i % 3;
    const t = Math.random();
    const j = () => (Math.random() - 0.5) * 0.12;
    if (part === 0) {
      // Left '<'
      const upper = t < 0.5;
      const u = upper ? t * 2 : (t - 0.5) * 2;
      out[i * 3] = -2.4 + u * 1.1 + j();
      out[i * 3 + 1] = upper ? u * 1.25 + j() : -u * 1.25 + j();
      out[i * 3 + 2] = j() * 1.5;
    } else if (part === 1) {
      // Center '/'
      out[i * 3] = -0.55 + t * 1.1 + j();
      out[i * 3 + 1] = -1.35 + t * 2.7 + j();
      out[i * 3 + 2] = j() * 1.5;
    } else {
      // Right '>'
      const upper = t < 0.5;
      const u = upper ? t * 2 : (t - 0.5) * 2;
      out[i * 3] = 2.4 - u * 1.1 + j();
      out[i * 3 + 1] = upper ? u * 1.25 + j() : -u * 1.25 + j();
      out[i * 3 + 2] = j() * 1.5;
    }
  }
  return out;
}

export function sampleBookPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const u = Math.random(); // distance from spine
    const v = (Math.random() - 0.5) * 2.4; // vertical
    const arch = Math.sin(u * Math.PI) * 0.42;
    out[i * 3] = side * u * 2.15;
    out[i * 3 + 1] = v + arch * 0.35;
    out[i * 3 + 2] = arch + (Math.random() - 0.5) * 0.14;
  }
  return out;
}

export function samplePortalPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.15;
    const ring = 1.9 + (Math.random() - 0.5) * 0.45;
    const depth = (Math.random() - 0.5) * 2.6;
    out[i * 3] = Math.cos(a) * ring;
    out[i * 3 + 1] = Math.sin(a) * ring;
    out[i * 3 + 2] = depth;
  }
  return out;
}
