    const TEXT_CONFIG = {
      enabled: true,
      message: "Merry Christmas :3",
      rotateWithScene: false,
      swayAmplitude: 0.055,

      offsetX: 0.0,
      heightY: 0.78,
      centerZ: 1.52,
      arcRadius: 5,
      maxArcDegrees: 94,
      letterHeight: 0.31,
      extrudeDepth: 0.04,

      fontFamily: '"Great Vibes", "Dancing Script", "Brush Script MT", "Apple Chancery", cursive',
      fontWeight: "400",
      rasterFontPx: 110,

      frontColor: [255, 255, 255],
      backColor: [25, 42, 95],

      backdropEnabled: true,
      backdropColor: [10, 14, 28],
      backdropBorderEnabled: true,
      backdropBorderColor: [220, 175, 70],
      backdropBorderThickness: 0.009,
      backdropPadX: 0.12,
      backdropPadY: 0.06,
      backdropGap: 0.055,

      buildStart: 3.5,
      buildDuration: 1.4,
    };

    const COUNTDOWN_CONFIG = {
      enabled: true,
      message: "",
      rotateWithScene: false,
      swayAmplitude: 0.055,

      offsetX: 0.0,
      heightY: 0.32,
      centerZ: 1.52,
      arcRadius: 5,
      maxArcDegrees: 94,
      letterHeight: 0.1,
      extrudeDepth: 0.025,

      fontFamily: '"Dancing Script", "Great Vibes", "Brush Script MT", "Lucida Handwriting", cursive',
      fontWeight: "700",
      rasterFontPx: 92,

      frontColor: [255, 215, 100],
      backColor: [25, 42, 95],

      backdropEnabled: true,
      backdropColor: [10, 14, 28],
      backdropBorderEnabled: true,
      backdropBorderColor: [220, 175, 70],
      backdropBorderThickness: 0.008,
      backdropPadX: 0.095,
      backdropPadY: 0.045,
      backdropGap: 0.05,
      backdropTemplate: "00d 00h 00m 00s",

      buildStart: 3.95,
      buildDuration: 1.2,
    };

    const SANTA_CONFIG = {
      enabled: true,
      angleDeg: 110,
      distance: 1.68,
      yawDeg: -16,
      scale: 1.0,
      delay: 5.8,
    };

    const CW = 5;
    const CH = 7;
    const ROWS = 115;
    const H = ROWS * CH;
    const MIN_COLS = 161;
    const MAX_COLS = 286;

    const TREE_H = 2.5;
    const TREE_R = 1.15;
    const BASE_Y = -1.2;
    const TIERS = 5;

    const CAM_DIST = 9.0;
    const FOCAL = (2250.0 * H) / 900;
    const TILT = 0.22;

    const GOLD = [255, 205, 70];
    const RED = [230, 45, 50];
    const BAUBLES = [
      RED,
      GOLD,
      [70, 130, 255],
      [255, 125, 190],
      [255, 150, 40],
      [170, 90, 230],
    ];

    const GIFTS = [
      [200, 1.20, [0.55, 0.42, 0.50],  25, [150, 100, 210], GOLD, 0.00],
      [250, 1.05, [0.42, 0.55, 0.42], -15, [60, 170, 90],   RED,  0.25],
      [320, 1.30, [0.60, 0.40, 0.50],  40, RED,             GOLD, 0.50],
      [ 10, 1.20, [0.45, 0.35, 0.45],  10, [60, 100, 230],  RED,  0.75],
      [ 80, 1.25, [0.50, 0.45, 0.50], -30, [235, 120, 40],  GOLD, 1.00],
      [140, 1.10, [0.38, 0.30, 0.38],  20, RED,             GOLD, 1.25],
    ];

    const BORDER_TREES = [
      [ 22, 3.05, 1.30, 0.52, 4, 2.1],
      [ 58, 3.55, 1.45, 0.58, 4, 2.5],
      [ 96, 2.95, 1.10, 0.46, 3, 2.9],
      [134, 3.45, 1.38, 0.54, 4, 3.2],
      [168, 3.10, 1.18, 0.48, 3, 3.5],
      [205, 3.60, 1.42, 0.56, 4, 2.3],
      [242, 2.90, 1.05, 0.44, 3, 2.7],
      [278, 3.40, 1.35, 0.53, 4, 3.1],
      [314, 3.00, 1.15, 0.47, 3, 3.4],
      [348, 3.50, 1.32, 0.52, 4, 3.7],
    ];

    const LANTERNS = [
      [ 40, 2.25, 0.62, 4.0],
      [115, 2.35, 0.58, 4.3],
      [185, 2.20, 0.64, 4.6],
      [260, 2.30, 0.60, 4.9],
      [332, 2.25, 0.62, 5.2],
    ];

    function createRng(seed) {
      let a = seed >>> 0;
      return function random() {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const rng = createRng(7);
    const randUniform = (min, max) => min + (max - min) * rng();
    const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

    function randNormal() {
      let u = 0, v = 0;
      while (u === 0) u = rng();
      while (v === 0) v = rng();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function treeRadius(h, maxR = TREE_R, tiers = TIERS) {
      const frac = (h * tiers) % 1.0;
      return maxR * (1 - h) * (0.62 + 0.38 * (1 - frac));
    }

    class Cloud {
      constructor() {
        this.chunks = [];
        this.total = 0;
      }

      addPoint(x, y, z, r, g, b, t0, glow = 0) {
        this.chunks.push([x, y, z, r, g, b, t0, glow]);
        this.total++;
      }

      addSphere(cx, cy, cz, radius, n, color, t0, glow = 0) {
        for (let i = 0; i < n; i++) {
          let vx = randNormal();
          let vy = randNormal();
          let vz = randNormal();
          const len = Math.hypot(vx, vy, vz) || 1;
          vx /= len; vy /= len; vz /= len;
          this.addPoint(
            cx + vx * radius,
            cy + vy * radius,
            cz + vz * radius,
            color[0], color[1], color[2],
            t0,
            glow
          );
        }
      }

      finish() {
        const n = this.total;
        const pos = new Float32Array(n * 3);
        const col = new Uint8Array(n * 3);
        const t0 = new Float32Array(n);
        const glyphIdx = new Uint8Array(n);
        const glow = new Uint8Array(n);

        for (let i = 0; i < n; i++) {
          const p = this.chunks[i];
          const i3 = i * 3;
          pos[i3]     = p[0];
          pos[i3 + 1] = p[1];
          pos[i3 + 2] = p[2];
          col[i3]     = clamp(p[3], 0, 255);
          col[i3 + 1] = clamp(p[4], 0, 255);
          col[i3 + 2] = clamp(p[5], 0, 255);
          t0[i]       = p[6];
          glyphIdx[i] = i % 10;
          glow[i]     = p[7];
        }
        this.chunks = null;
        return { n, pos, col, t0, glyphIdx, glow };
      }
    }

    function addSanta(cloud, cfg) {
      if (!cfg.enabled) return;

      const ang = (cfg.angleDeg * Math.PI) / 180;
      const yaw = (cfg.yawDeg * Math.PI) / 180;
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const s = cfg.scale ?? 1.0;

      const bx = cfg.distance * Math.cos(ang);
      const bz = cfg.distance * Math.sin(ang);

      const COAT_RED = [228, 42, 48];
      const FUR_WHITE = [245, 248, 255];
      const BOOT_DARK = [34, 38, 48];
      const SKIN = [248, 194, 162];
      const SACK_BROWN = [162, 108, 62];

      function plot(lx, ly, lz, color, jitterAmt = 0.07, glow = 0) {
        const sx = lx * s;
        const sy = ly * s;
        const sz = lz * s;
        const wx = sx * cyaw + sz * syaw + bx;
        const wy = BASE_Y + sy;
        const wz = -sx * syaw + sz * cyaw + bz;
        const j = 1 + (rng() * 2 - 1) * jitterAmt;
        const t0 = cfg.delay + clamp(ly, 0, 0.9) * 1.15 + rng() * 0.12;
        cloud.addPoint(wx, wy, wz, color[0] * j, color[1] * j, color[2] * j, t0, glow);
      }

      function plotSphere(cx, cy, cz, radius, n, color, jitterAmt = 0.06, glow = 0) {
        for (let i = 0; i < n; i++) {
          let vx = randNormal();
          let vy = randNormal();
          let vz = randNormal();
          const len = Math.hypot(vx, vy, vz) || 1;
          vx /= len; vy /= len; vz /= len;
          plot(cx + vx * radius, cy + vy * radius, cz + vz * radius, color, jitterAmt, glow);
        }
      }

      function plotLimb(ax, ay, az, bx2, by2, bz2, rad, n, color) {
        for (let i = 0; i < n; i++) {
          const u = rng();
          const a = rng() * 2 * Math.PI;
          const r = rad * (0.75 + 0.25 * rng());
          plot(
            ax + (bx2 - ax) * u + r * Math.cos(a),
            ay + (by2 - ay) * u + r * 0.35 * Math.sin(a),
            az + (bz2 - az) * u + r * Math.sin(a),
            color,
            0.07
          );
        }
      }

      for (const side of [-1, 1]) {
        const footX = side * 0.068;
        for (let i = 0; i < 190; i++) {
          const h = rng() * 0.11;
          const a = rng() * 2 * Math.PI;
          const r = 0.048 * (0.72 + 0.28 * rng());
          plot(footX + r * Math.cos(a), h, 0.01 + r * Math.sin(a), BOOT_DARK, 0.08);
        }
        plotSphere(footX, 0.036, 0.042, 0.042, 85, BOOT_DARK, 0.08);
      }

      for (const side of [-1, 1]) {
        const legX = side * 0.064;
        for (let i = 0; i < 230; i++) {
          const h = 0.10 + rng() * 0.16;
          const a = rng() * 2 * Math.PI;
          const r = 0.056 * (0.75 + 0.25 * rng());
          plot(legX + r * Math.cos(a), h, r * Math.sin(a), COAT_RED, 0.08);
        }
      }

      for (let i = 0; i < 1750; i++) {
        const u = rng();
        const y = 0.24 + u * 0.32;
        const a = rng() * 2 * Math.PI;
        const profile = 0.155 + 0.042 * Math.sin(u * Math.PI) - 0.035 * Math.pow(u, 2.2);
        const r = profile * (0.86 + 0.14 * rng());
        plot(r * Math.cos(a), y, r * Math.sin(a), COAT_RED, 0.08);
      }

      for (let i = 0; i < 320; i++) {
        const a = rng() * 2 * Math.PI;
        const y = 0.245 + (rng() - 0.5) * 0.032;
        const r = 0.162 + (rng() - 0.5) * 0.015;
        plot(r * Math.cos(a), y, r * Math.sin(a), FUR_WHITE, 0.05);
      }
      for (let i = 0; i < 180; i++) {
        const u = rng();
        const y = 0.25 + u * 0.30;
        const profile = 0.160 + 0.042 * Math.sin(u * Math.PI) - 0.035 * Math.pow(u, 2.2);
        const lx = (rng() - 0.5) * 0.038;
        plot(lx, y, profile + 0.008, FUR_WHITE, 0.05);
      }
      for (let i = 0; i < 220; i++) {
        const a = rng() * 2 * Math.PI;
        const y = 0.555 + (rng() - 0.5) * 0.028;
        const r = 0.118 + (rng() - 0.5) * 0.016;
        plot(r * Math.cos(a), y, r * Math.sin(a), FUR_WHITE, 0.05);
      }

      for (let i = 0; i < 360; i++) {
        const a = rng() * 2 * Math.PI;
        const y = 0.388 + (rng() - 0.5) * 0.044;
        const r = 0.197 + (rng() - 0.5) * 0.008;
        plot(r * Math.cos(a), y, r * Math.sin(a), BOOT_DARK, 0.06);
      }
      for (let i = 0; i < 150; i++) {
        const lx = (rng() - 0.5) * 0.072;
        const ly = 0.388 + (rng() - 0.5) * 0.056;
        if (Math.abs(lx) < 0.016 && Math.abs(ly - 0.388) < 0.013) continue;
        plot(lx, ly, 0.204, GOLD, 0.05, 1);
      }

      plotLimb(0.15, 0.51, 0.00, 0.23, 0.58, 0.03, 0.042, 160, COAT_RED);
      plotLimb(0.23, 0.58, 0.03, 0.26, 0.67, 0.05, 0.038, 150, COAT_RED);
      plotSphere(0.255, 0.655, 0.048, 0.044, 95, FUR_WHITE, 0.05);
      plotSphere(0.268, 0.700, 0.055, 0.040, 110, COAT_RED, 0.06);

      plotLimb(-0.15, 0.50, 0.00, -0.22, 0.38, -0.02, 0.040, 180, COAT_RED);
      plotSphere(-0.222, 0.365, -0.022, 0.042, 85, FUR_WHITE, 0.05);
      plotSphere(-0.228, 0.330, -0.020, 0.038, 95, COAT_RED, 0.06);

      for (let i = 0; i < 520; i++) {
        let vx = randNormal();
        let vy = randNormal();
        let vz = randNormal();
        const len = Math.hypot(vx, vy, vz) || 1;
        vx /= len; vy /= len; vz /= len;
        const rad = 0.115 * (0.85 + 0.15 * rng());
        plot(-0.245 + vx * rad, 0.125 + vy * (rad * 1.15), -0.035 + vz * rad, SACK_BROWN, 0.09);
      }
      plotSphere(-0.235, 0.275, -0.028, 0.045, 90, SACK_BROWN, 0.08);
      for (let i = 0; i < 85; i++) {
        const a = rng() * 2 * Math.PI;
        plot(-0.235 + 0.044 * Math.cos(a), 0.252 + (rng() - 0.5) * 0.016, -0.028 + 0.044 * Math.sin(a), GOLD, 0.05, 1);
      }

      plotSphere(0.0, 0.645, 0.004, 0.092, 420, SKIN, 0.04);

      for (let i = 0; i < 520; i++) {
        const u = rng();
        const spread = (1 - u * 0.62) * 0.095;
        const lx = (rng() - 0.5) * 2 * spread;
        const ly = 0.635 - u * 0.175;
        const lz = 0.078 + Math.sin(u * Math.PI) * 0.042 + (1 - Math.abs(lx) / 0.1) * 0.022;
        plot(lx, ly, lz, FUR_WHITE, 0.04);
      }
      for (const side of [-1, 1]) {
        plotSphere(side * 0.028, 0.626, 0.098, 0.024, 55, FUR_WHITE, 0.04);
      }
      plotSphere(0.0, 0.646, 0.104, 0.020, 65, [238, 92, 92], 0.04);
      for (const side of [-1, 1]) {
        plotSphere(side * 0.032, 0.668, 0.088, 0.013, 35, BOOT_DARK, 0.03);
      }

      for (let i = 0; i < 240; i++) {
        const a = rng() * 2 * Math.PI;
        const y = 0.708 + (rng() - 0.5) * 0.028;
        const r = 0.098 + (rng() - 0.5) * 0.014;
        plot(r * Math.cos(a), y, 0.004 + r * Math.sin(a), FUR_WHITE, 0.04);
      }
      for (let i = 0; i < 420; i++) {
        const u = rng();
        const a = rng() * 2 * Math.PI;
        const rad = 0.092 * (1 - u * 0.88) * (0.82 + 0.18 * rng());
        const spineX = -0.115 * Math.pow(u, 1.7);
        const spineY = 0.715 + 0.155 * Math.sin(u * Math.PI * 0.72);
        const spineZ = 0.004 - 0.045 * Math.pow(u, 1.5);
        plot(spineX + rad * Math.cos(a), spineY + rad * 0.4 * Math.sin(a), spineZ + rad * Math.sin(a), COAT_RED, 0.07);
      }
      plotSphere(-0.122, 0.812, -0.045, 0.034, 120, [252, 252, 255], 0.04, 1);
    }

    function buildScene() {
      const cloud = new Cloud();

      for (let i = 0; i < 34000; i++) {
        const r = 1.8 * Math.sqrt(rng());
        const a = rng() * 2 * Math.PI;
        const shade = 190 + rng() * 60;
        cloud.addPoint(
          r * Math.cos(a),
          BASE_Y - 0.02,
          r * Math.sin(a),
          shade * 0.85, shade * 0.93, shade,
          r * 0.35
        );
      }

      for (let i = 0; i < 28000; i++) {
        const r = Math.sqrt(1.75 * 1.75 + rng() * (4.35 * 4.35 - 1.75 * 1.75));
        const a = rng() * 2 * Math.PI;
        const x = r * Math.cos(a);
        const z = r * Math.sin(a);
        const drift =
          Math.max(0, Math.sin(x * 1.4 + 0.6) * Math.cos(z * 1.3 - 0.4)) *
          0.11 *
          clamp((r - 1.85) / 1.5, 0, 1);
        const falloff = clamp(1.0 - (r - 1.8) / 3.4, 0.55, 1.0);
        const shade = (165 + rng() * 65) * falloff;
        cloud.addPoint(
          x,
          BASE_Y - 0.02 + drift,
          z,
          shade * 0.80, shade * 0.90, shade,
          r * 0.35
        );
      }

      for (let i = 0; i < 120; i++) {
        const a = rng() * 2 * Math.PI;
        cloud.addPoint(
          0.13 * Math.cos(a),
          BASE_Y + rng() * 0.3,
          0.13 * Math.sin(a),
          110, 70, 40,
          0.2
        );
      }

      for (let i = 0; i < 22000; i++) {
        const h = Math.pow(rng(), 0.85);
        const a = rng() * 2 * Math.PI;
        const r = treeRadius(h) * (1 - Math.pow(rng(), 3) * 0.85);
        const k = rng();
        cloud.addPoint(
          r * Math.cos(a),
          BASE_Y + h * TREE_H,
          r * Math.sin(a),
          15 + 35 * k,
          105 + 125 * k,
          25 + 40 * k,
          0.4 + h * 2.8 + rng() * 0.25
        );
      }

      const garlandH = new Float32Array(3500);
      for (let i = 0; i < 3500; i++) garlandH[i] = randUniform(0.07, 0.90);
      garlandH.sort();

      for (let i = 0; i < 3500; i++) {
        const h = garlandH[i];
        const ang = h * 5.5 * 2 * Math.PI;
        const r = treeRadius(h) * 1.04;
        const jitter = randUniform(0.8, 1.1);
        cloud.addPoint(
          r * Math.cos(ang),
          BASE_Y + h * TREE_H + randUniform(-0.02, 0.02),
          r * Math.sin(ang),
          RED[0] * jitter, RED[1] * jitter, RED[2] * jitter,
          3.4 + (h - 0.07) * 2.2
        );
      }

      for (let i = 0; i < 20; i++) {
        const h = randUniform(0.08, 0.85);
        const a = randUniform(0, 2 * Math.PI);
        const r = treeRadius(h) * 0.97;
        cloud.addSphere(
          r * Math.cos(a),
          BASE_Y + h * TREE_H - 0.03,
          r * Math.sin(a),
          0.1, 260,
          BAUBLES[i % BAUBLES.length],
          4.6 + i * 0.12,
          1
        );
      }

      const cy = BASE_Y + TREE_H + 0.13;
      const twoPi5 = (2 * Math.PI) / 5;
      const pi5 = Math.PI / 5;
      let starCount = 0;
      while (starCount < 800) {
        const x = randUniform(-1, 1);
        const y = randUniform(-1, 1);
        const ang = Math.atan2(y, x);
        const rad = Math.hypot(x, y);
        const raw = ang - Math.PI / 2 + pi5;
        const mod = ((raw % twoPi5) + twoPi5) % twoPi5;
        const d = Math.abs(mod - pi5);
        if (rad <= 1.0 + (0.42 - 1.0) * (d / pi5)) {
          cloud.addPoint(
            x * 0.19,
            cy + y * 0.19,
            randUniform(-0.04, 0.04),
            255, 215, 80,
            4.2,
            1
          );
          starCount++;
        }
      }

      for (const [deg, dist, size, yawDeg, boxCol, ribCol, delay] of GIFTS) {
        const a = (deg * Math.PI) / 180;
        const yaw = (yawDeg * Math.PI) / 180;
        const cyaw = Math.cos(yaw);
        const syaw = Math.sin(yaw);

        const [sx, sy, sz] = size;
        const bx = dist * Math.cos(a);
        const by = BASE_Y + sy / 2;
        const bz = dist * Math.sin(a);

        const areas = [sy * sz, sy * sz, sx * sz, sx * sz, sx * sy, sx * sy];
        const totalArea = areas.reduce((acc, v) => acc + v, 0);
        const w = (0.06 * (sx + sz)) / 1.0;

        for (let i = 0; i < 3200; i++) {
          let pick = rng() * totalArea;
          let face = 0;
          while (face < 5 && pick > areas[face]) {
            pick -= areas[face];
            face++;
          }

          const p = [
            randUniform(-0.5, 0.5) * sx,
            randUniform(-0.5, 0.5) * sy,
            randUniform(-0.5, 0.5) * sz,
          ];
          const nrm = [0, 0, 0];
          const axis = Math.floor(face / 2);
          const sign = face % 2 === 1 ? 1 : -1;
          p[axis] = (sign * size[axis]) / 2;
          nrm[axis] = sign;

          const isRib =
            (Math.abs(p[0]) < w && nrm[0] === 0) ||
            (Math.abs(p[2]) < w && nrm[2] === 0);

          const baseCol = isRib ? ribCol : boxCol;
          const jitter = randUniform(0.85, 1.1);
          const t0 = 5.4 + delay + (p[1] / sy + 0.5) * 0.4 + (isRib ? 0.35 : 0);

          const rx = p[0] * cyaw + p[2] * syaw + bx;
          const ry = p[1] + by;
          const rz = -p[0] * syaw + p[2] * cyaw + bz;

          cloud.addPoint(
            rx, ry, rz,
            baseCol[0] * jitter, baseCol[1] * jitter, baseCol[2] * jitter,
            t0
          );
        }

        for (const sgn of [-1, 1]) {
          const lx = sgn * 0.07;
          const ly = sy / 2 + 0.03;
          const rx = lx * cyaw + bx;
          const ry = ly + by;
          const rz = -lx * syaw + bz;
          cloud.addSphere(rx, ry, rz, 0.055, 40, ribCol, 6.6 + delay);
        }
      }

      for (const [deg, dist, bHeight, bRad, bTiers, delay] of BORDER_TREES) {
        const ang = (deg * Math.PI) / 180;
        const cx = dist * Math.cos(ang);
        const cz = dist * Math.sin(ang);

        for (let i = 0; i < 45; i++) {
          const a = rng() * 2 * Math.PI;
          cloud.addPoint(
            cx + 0.06 * Math.cos(a),
            BASE_Y + rng() * 0.16,
            cz + 0.06 * Math.sin(a),
            85, 55, 35,
            delay
          );
        }

        for (let i = 0; i < 1500; i++) {
          const h = Math.pow(rng(), 0.88);
          const a = rng() * 2 * Math.PI;
          const rMax = treeRadius(h, bRad, bTiers);
          const shell = 1 - Math.pow(rng(), 3) * 0.75;
          const r = rMax * shell;
          const tierFrac = (h * bTiers) % 1.0;
          const isSnowCap = shell > 0.82 && tierFrac > 0.72 && rng() < 0.55;

          const k = rng();
          if (isSnowCap) {
            const s = 185 + 55 * k;
            cloud.addPoint(
              cx + r * Math.cos(a),
              BASE_Y + 0.12 + h * bHeight + 0.015,
              cz + r * Math.sin(a),
              s * 0.86, s * 0.94, s,
              delay + h * 1.1
            );
          } else {
            cloud.addPoint(
              cx + r * Math.cos(a),
              BASE_Y + 0.12 + h * bHeight,
              cz + r * Math.sin(a),
              12 + 24 * k, 75 + 95 * k, 28 + 38 * k,
              delay + h * 1.1
            );
          }
        }
      }

      for (const [deg, dist, postH, delay] of LANTERNS) {
        const ang = (deg * Math.PI) / 180;
        const cx = dist * Math.cos(ang);
        const cz = dist * Math.sin(ang);

        for (let i = 0; i < 240; i++) {
          const h = rng() * postH;
          const a = rng() * 2 * Math.PI;
          const stripe = Math.sin(h * 26 + a) > 0;
          cloud.addPoint(
            cx + 0.032 * Math.cos(a),
            BASE_Y + h,
            cz + 0.032 * Math.sin(a),
            stripe ? 225 : 235,
            stripe ? 45 : 235,
            stripe ? 50 : 245,
            delay + h * 0.5
          );
        }

        cloud.addSphere(cx, BASE_Y + postH + 0.06, cz, 0.075, 130, [255, 215, 95], delay + 0.45, 1);
      }

      addSanta(cloud, SANTA_CONFIG);

      return cloud.finish();
    }

    function createTextStripRenderer(cfg) {
      const scratch = document.createElement("canvas");
      const sctx = scratch.getContext("2d", { willReadFrequently: true });
      const frontCanvas = document.createElement("canvas");
      const frontCtx = frontCanvas.getContext("2d");
      const shadowCanvas = document.createElement("canvas");
      const shadowCtx = shadowCanvas.getContext("2d");

      const state = {
        message: "",
        aspect: 1,
        templateWidthRatio: 0,
      };

      function measureInkBounds(text, fontStack, fontPx) {
        sctx.font = fontStack;
        const estW = Math.ceil(sctx.measureText(text).width);
        const pad = Math.ceil(fontPx * 0.75);
        const sw = Math.max(32, estW + pad * 2);
        const sh = Math.ceil(fontPx * 2.2) + pad * 2;

        scratch.width = sw;
        scratch.height = sh;
        sctx.clearRect(0, 0, sw, sh);
        sctx.font = fontStack;
        sctx.textAlign = "center";
        sctx.textBaseline = "middle";
        sctx.fillStyle = "#ffffff";
        sctx.fillText(text, sw * 0.5, sh * 0.5);

        const data = sctx.getImageData(0, 0, sw, sh).data;
        let minX = sw, maxX = -1, minY = sh, maxY = -1;
        for (let y = 0; y < sh; y++) {
          const rowOff = y * sw * 4;
          for (let x = 0; x < sw; x++) {
            if (data[rowOff + x * 4 + 3] > 10) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < minX || maxY < minY) {
          return { sw, sh, minX: pad, maxX: sw - pad, minY: pad, maxY: sh - pad };
        }
        return { sw, sh, minX, maxX, minY, maxY };
      }

      function update(message) {
        const text = (message || "").trim();
        state.message = text;
        if (!text) return;

        const fontPx = cfg.rasterFontPx ?? 96;
        const weight = cfg.fontWeight ?? "400";
        const family = cfg.fontFamily || '"Great Vibes", cursive';
        const fontStack = `${weight} ${fontPx}px ${family}`;

        const bounds = measureInkBounds(text, fontStack, fontPx);
        const strokePad = Math.ceil(fontPx * 0.03) + 2;

        const cropX = Math.max(0, bounds.minX - strokePad);
        const cropY = Math.max(0, bounds.minY - strokePad);
        const cropW = Math.min(bounds.sw - cropX, (bounds.maxX - bounds.minX + 1) + strokePad * 2);
        const cropH = Math.min(bounds.sh - cropY, (bounds.maxY - bounds.minY + 1) + strokePad * 2);

        frontCanvas.width = cropW;
        frontCanvas.height = cropH;
        shadowCanvas.width = cropW;
        shadowCanvas.height = cropH;

        state.aspect = cropW / Math.max(1, cropH);

        if (cfg.backdropTemplate) {
          const tb = measureInkBounds(cfg.backdropTemplate, fontStack, fontPx);
          const tmplW = (tb.maxX - tb.minX + 1) + strokePad * 2;
          state.templateWidthRatio = tmplW / Math.max(1, cropH);
        } else {
          state.templateWidthRatio = 0;
        }

        const drawX = bounds.sw * 0.5 - cropX;
        const drawY = bounds.sh * 0.5 - cropY;

        shadowCtx.clearRect(0, 0, cropW, cropH);
        shadowCtx.font = fontStack;
        shadowCtx.textAlign = "center";
        shadowCtx.textBaseline = "middle";
        const [br, bg, bb] = cfg.backColor;
        shadowCtx.fillStyle = `rgb(${br}, ${bg}, ${bb})`;
        shadowCtx.strokeStyle = `rgb(${br}, ${bg}, ${bb})`;
        shadowCtx.lineWidth = Math.max(1, fontPx * 0.025);
        shadowCtx.lineJoin = "round";
        shadowCtx.strokeText(text, drawX, drawY);
        shadowCtx.fillText(text, drawX, drawY);

        frontCtx.clearRect(0, 0, cropW, cropH);
        frontCtx.font = fontStack;
        frontCtx.textAlign = "center";
        frontCtx.textBaseline = "middle";
        const [fr, fg, fb] = cfg.frontColor;
        frontCtx.fillStyle = `rgb(${fr}, ${fg}, ${fb})`;
        frontCtx.fillText(text, drawX, drawY);
      }

      update(cfg.message);

      return {
        frontCanvas,
        shadowCanvas,
        state,
        update,
      };
    }

    function getChristmasCountdownLabel(now = new Date()) {
      const year = now.getFullYear();
      const month = now.getMonth();
      const day = now.getDate();

      if (month === 11 && day === 25) {
        return "It's Christmas! :3";
      }

      const targetYear = (month === 11 && day > 25) ? year + 1 : year;
      const target = new Date(targetYear, 11, 25, 0, 0, 0, 0);
      const diffMs = Math.max(0, target.getTime() - now.getTime());

      const totalSec = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      const pad2 = (n) => (n < 10 ? `0${n}` : String(n));
      return `${pad2(days)}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
    }

    const GLYPH_ROWS = {
      "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
      "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
      "#": [".#.#.", ".#.#.", "#####", ".#.#.", "#####", ".#.#.", ".#.#."],
      "$": ["..#..", ".####", "#.#..", ".###.", "..#.#", "####.", "..#.."],
      "%": ["##..#", "##..#", "...#.", "..#..", ".#...", "#..##", "#..##"],
      "&": [".##..", "#..#.", "#.#..", ".#...", "#.#.#", "#..#.", ".##.#"],
      "*": [".....", "#.#.#", ".###.", "#####", ".###.", "#.#.#", "....."],
      "+": [".....", "..#..", "..#..", "#####", "..#..", "..#..", "....."],
      "=": [".....", ".....", "#####", ".....", "#####", ".....", "....."],
      "@": [".###.", "#...#", "#.###", "#.#.#", "#.###", "#....", ".###."],
    };

    const GLYPH_CHARS = "01#$%&*+=@";
    const GLYPHS = new Uint8Array(10 * CW * CH);
    for (let g = 0; g < 10; g++) {
      const rows = GLYPH_ROWS[GLYPH_CHARS[g]];
      for (let r = 0; r < CH; r++) {
        for (let c = 0; c < CW; c++) {
          GLYPHS[g * 35 + r * CW + c] = rows[r][c] === "#" ? 1 : 0;
        }
      }
    }

    const NSNOW = 920;
    const snowX = new Float32Array(NSNOW);
    const snowY = new Float32Array(NSNOW);
    const snowZ = new Float32Array(NSNOW);
    const snowFall = new Float32Array(NSNOW);
    const snowPhase = new Float32Array(NSNOW);

    for (let i = 0; i < NSNOW; i++) {
      snowX[i] = randUniform(-4.8, 4.8);
      snowY[i] = randUniform(BASE_Y, 2.5);
      snowZ[i] = randUniform(-4.2, 4.2);
      snowFall[i] = randUniform(0.22, 0.68);
      snowPhase[i] = randUniform(0, 6.28);
    }

    const sceneBox = document.getElementById("scene-box");
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    const textCanvas = document.getElementById("text-canvas");
    const tctx = textCanvas.getContext("2d");

    let COLS = MAX_COLS;
    let W = COLS * CW;
    let NUM_CELLS = COLS * ROWS;
    let halfW = W / 2;
    const halfH = H / 2;

    let imgData = null;
    let buf32 = null;
    let zBuffer = null;
    let cellGid = null;
    let cellR = null;
    let cellG = null;
    let cellB = null;
    let cellBgMul = null;

    function updateGridDimensions() {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      const aspect = vw / Math.max(1, vh);

      const targetCols = Math.round((ROWS * CH * aspect) / CW);
      const nextCols = clamp(targetCols, MIN_COLS, MAX_COLS);

      if (nextCols !== COLS || !imgData) {
        COLS = nextCols;
        W = COLS * CW;
        NUM_CELLS = COLS * ROWS;
        halfW = W / 2;

        canvas.width = W;
        canvas.height = H;

        imgData = ctx.createImageData(W, H);
        buf32 = new Uint32Array(imgData.data.buffer);
        zBuffer = new Float32Array(NUM_CELLS);
        cellGid = new Uint8Array(NUM_CELLS);
        cellR = new Uint8Array(NUM_CELLS);
        cellG = new Uint8Array(NUM_CELLS);
        cellB = new Uint8Array(NUM_CELLS);
        cellBgMul = new Uint8Array(NUM_CELLS);
      }

      const fitScale = Math.min(vw / W, vh / H);
      const boxW = Math.max(1, Math.round(W * fitScale));
      const boxH = Math.max(1, Math.round(H * fitScale));
      sceneBox.style.width = `${boxW}px`;
      sceneBox.style.height = `${boxH}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const targetTW = Math.round(boxW * dpr);
      const targetTH = Math.round(boxH * dpr);
      if (textCanvas.width !== targetTW || textCanvas.height !== targetTH) {
        textCanvas.width = targetTW;
        textCanvas.height = targetTH;
      }
    }

    updateGridDimensions();
    window.addEventListener("resize", updateGridDimensions);

    const scene = buildScene();
    const mainStrip = createTextStripRenderer(TEXT_CONFIG);

    let activeCountdownLabel = getChristmasCountdownLabel();
    COUNTDOWN_CONFIG.message = activeCountdownLabel;
    const countdownStrip = createTextStripRenderer(COUNTDOWN_CONFIG);

    if (document.fonts) {
      Promise.allSettled([
        document.fonts.load('400 110px "Great Vibes"'),
        document.fonts.load('700 92px "Dancing Script"'),
        document.fonts.ready,
      ]).then(() => {
        mainStrip.update(TEXT_CONFIG.message);
        countdownStrip.update(activeCountdownLabel);
      });
    }

    function refreshCountdownIfNeeded() {
      if (!COUNTDOWN_CONFIG.enabled) return;
      const nextLabel = getChristmasCountdownLabel();
      if (nextLabel === activeCountdownLabel) return;
      activeCountdownLabel = nextLabel;
      COUNTDOWN_CONFIG.message = nextLabel;
      countdownStrip.update(nextLabel);
    }

    const cosTilt = Math.cos(TILT);
    const sinTilt = Math.sin(TILT);

    function projectCloudIntoGrid(cloud, t, rotAngle, bgMul = 97) {
      const ca = Math.cos(rotAngle);
      const sa = Math.sin(rotAngle);
      const { n, pos, col, t0, glyphIdx, glow } = cloud;

      for (let i = 0; i < n; i++) {
        if (t0[i] > t) continue;

        const i3 = i * 3;
        const px = pos[i3];
        const py = pos[i3 + 1];
        const pz = pos[i3 + 2];

        const rx = px * ca + pz * sa;
        const rz = -px * sa + pz * ca;

        const ty = py * cosTilt - rz * sinTilt;
        const tz = py * sinTilt + rz * cosTilt;
        const k = FOCAL / (CAM_DIST - tz);

        const sx = halfW + rx * k;
        const sy = halfH - ty * k;

        const cx = Math.floor(sx / CW);
        const cy = Math.floor(sy / CH);

        if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS) {
          const cell = cy * COLS + cx;
          if (tz >= zBuffer[cell]) {
            zBuffer[cell] = tz;
            let shade = clamp(0.45 + 0.55 * ((tz + 2.5) / 5.0), 0.38, 1.0);
            if (glow[i]) {
              shade = clamp(shade * (0.92 + 0.14 * Math.sin(t * 3.4 + i * 0.37)), 0.45, 1.12);
            }
            cellGid[cell] = glyphIdx[i];
            cellR[cell] = clamp((col[i3] * shade) | 0, 0, 255);
            cellG[cell] = clamp((col[i3 + 1] * shade) | 0, 0, 255);
            cellB[cell] = clamp((col[i3 + 2] * shade) | 0, 0, 255);
            cellBgMul[cell] = bgMul;
          }
        }
      }
    }

    function drawSmoothCurvedBanner(cfg, strip, t, rotAngle, showBackdrop) {
      if (!strip.state.message) return;

      const rawProg = clamp((t - cfg.buildStart) / Math.max(0.01, cfg.buildDuration), 0, 1);
      if (rawProg <= 0) return;
      const reveal = 1 - Math.pow(1 - rawProg, 2.2);

      const tw = textCanvas.width;
      const th = textCanvas.height;
      const ca = Math.cos(rotAngle);
      const sa = Math.sin(rotAngle);

      const R = cfg.arcRadius;
      const ox = cfg.offsetX || 0;
      const maxArcRad = (cfg.maxArcDegrees * Math.PI) / 180;

      const worldH = cfg.letterHeight;
      const idealArcRad = (worldH * strip.state.aspect) / R;
      const arcRad = Math.min(maxArcRad, idealArcRad);
      const halfArc = arcRad * 0.5;
      const fitScale = idealArcRad > maxArcRad ? maxArcRad / idealArcRad : 1.0;
      const effectiveHalfH = worldH * Math.max(0.86, fitScale) * 0.5;

      function arcPoint(theta, normalOffset) {
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const arcX = ox + R * sinT;
        const arcZ = cfg.centerZ + R * (1 - cosT);
        return [arcX - sinT * normalOffset, arcZ + cosT * normalOffset];
      }

      function projectPoint(px, py, pz) {
        const rx = px * ca + pz * sa;
        const rz = -px * sa + pz * ca;
        const ty = py * cosTilt - rz * sinTilt;
        const tz = py * sinTilt + rz * cosTilt;
        const k = FOCAL / (CAM_DIST - tz);
        const sx = ((halfW + rx * k) / W) * tw;
        const sy = ((halfH - ty * k) / H) * th;
        return [sx, sy, (k / H) * th];
      }

      if (showBackdrop) {
        let spanHalfArc = halfArc;
        if (strip.state.templateWidthRatio > 0) {
          const tmplIdealArc = (worldH * strip.state.templateWidthRatio) / R;
          const tmplHalfArc = Math.min(maxArcRad, tmplIdealArc) * 0.5;
          spanHalfArc = Math.max(halfArc, tmplHalfArc);
        }

        const bgHalfArc = (spanHalfArc + cfg.backdropPadX / R) * reveal;
        const bgHalfH = effectiveHalfH + cfg.backdropPadY;
        const halfWWorld = R * bgHalfArc;
        const bgNormal = -(cfg.extrudeDepth + cfg.backdropGap);

        const rCorner = Math.min(cfg.backdropPadY * 0.55, bgHalfH * 0.35, halfWWorld * 0.25);
        const straightHalfW = Math.max(0, halfWWorld - rCorner);
        const straightHalfH = Math.max(0, bgHalfH - rCorner);

        const perimeterPts = [];
        const edgeSegs = 40;
        const cornerSegs = 8;

        function pushArcSurfacePt(sWorld, yLocal) {
          const [bx, bz] = arcPoint(sWorld / R, bgNormal);
          perimeterPts.push(projectPoint(bx, cfg.heightY + yLocal, bz));
        }

        for (let i = 0; i <= edgeSegs; i++) {
          const u = i / edgeSegs;
          pushArcSurfacePt(-straightHalfW + 2 * straightHalfW * u, bgHalfH);
        }
        for (let i = 1; i <= cornerSegs; i++) {
          const a = (Math.PI * 0.5) * (1 - i / cornerSegs);
          pushArcSurfacePt(straightHalfW + rCorner * Math.cos(a), straightHalfH + rCorner * Math.sin(a));
        }
        for (let i = 0; i <= cornerSegs; i++) {
          const a = -(Math.PI * 0.5) * (i / cornerSegs);
          pushArcSurfacePt(straightHalfW + rCorner * Math.cos(a), -straightHalfH + rCorner * Math.sin(a));
        }
        for (let i = 1; i <= edgeSegs; i++) {
          const u = i / edgeSegs;
          pushArcSurfacePt(straightHalfW - 2 * straightHalfW * u, -bgHalfH);
        }
        for (let i = 1; i <= cornerSegs; i++) {
          const a = -Math.PI * 0.5 - (Math.PI * 0.5) * (i / cornerSegs);
          pushArcSurfacePt(-straightHalfW + rCorner * Math.cos(a), -straightHalfH + rCorner * Math.sin(a));
        }
        for (let i = 0; i < cornerSegs; i++) {
          const a = Math.PI - (Math.PI * 0.5) * (i / cornerSegs);
          pushArcSurfacePt(-straightHalfW + rCorner * Math.cos(a), straightHalfH + rCorner * Math.sin(a));
        }

        tctx.save();
        tctx.beginPath();
        tctx.moveTo(perimeterPts[0][0], perimeterPts[0][1]);
        for (let i = 1; i < perimeterPts.length; i++) {
          tctx.lineTo(perimeterPts[i][0], perimeterPts[i][1]);
        }
        tctx.closePath();

        const [cr, cg, cb] = cfg.backdropColor;
        tctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, 0.90)`;
        tctx.fill();

        if (cfg.backdropBorderEnabled) {
          const centerProj = projectPoint(ox, cfg.heightY, cfg.centerZ + bgNormal);
          const borderPx = Math.max(1.25, cfg.backdropBorderThickness * centerProj[2]);
          const [gr, gg, gb] = cfg.backdropBorderColor;
          tctx.strokeStyle = `rgba(${gr}, ${gg}, ${gb}, 0.95)`;
          tctx.lineWidth = borderPx;
          tctx.lineJoin = "round";
          tctx.stroke();
        }
        tctx.restore();
      }

      // 2. Smooth anti-aliased cursive text curved along the 3D cylinder
      const visibleHalfArc = halfArc * reveal;
      if (visibleHalfArc <= 0.001) return;

      const slices = 56;
      const srcW = strip.frontCanvas.width;
      const srcH = strip.frontCanvas.height;
      const uSpan = reveal;
      const uStart = 0.5 - 0.5 * uSpan;

      function renderCurvedStrip(imgCanvas, normalOffset, verticalShift) {
        for (let i = 0; i < slices; i++) {
          const f0 = i / slices;
          const f1 = (i + 1) / slices;
          const u0 = (f0 * 2 - 1) * reveal;
          const u1 = (f1 * 2 - 1) * reveal;

          const [x0, z0] = arcPoint(u0 * halfArc, normalOffset);
          const [x1, z1] = arcPoint(u1 * halfArc, normalOffset);

          const p0 = projectPoint(x0, cfg.heightY + verticalShift, z0);
          const p1 = projectPoint(x1, cfg.heightY + verticalShift, z1);

          const dx = p1[0] - p0[0];
          const dy = p1[1] - p0[1];
          const segLen = Math.hypot(dx, dy);
          if (segLen < 0.25) continue;

          const avgScale = (p0[2] + p1[2]) * 0.5;
          const destH = effectiveHalfH * 2 * avgScale;
          const angle2D = Math.atan2(dy, dx);

          const sx = (uStart + f0 * uSpan) * srcW;
          const sw = Math.max(0.5, (uSpan / slices) * srcW);

          tctx.save();
          tctx.translate(p0[0], p0[1]);
          tctx.rotate(angle2D);
          tctx.drawImage(imgCanvas, sx, 0, sw, srcH, -0.3, -destH * 0.5, segLen + 0.6, destH);
          tctx.restore();
        }
      }

      tctx.save();
      tctx.globalAlpha = clamp(rawProg * 1.4, 0, 1);
      if (cfg.extrudeDepth > 0) {
        renderCurvedStrip(strip.shadowCanvas, -cfg.extrudeDepth, -effectiveHalfH * 0.06);
      }
      renderCurvedStrip(strip.frontCanvas, 0.02, 0);
      tctx.restore();
    }

    function render(t, angle, showText, showBackdrop) {
      zBuffer.fill(-Infinity);
      cellGid.fill(255);

      projectCloudIntoGrid(scene, t, angle, 97);

      for (let row = 0; row < ROWS; row++) {
        const pyBase = row * CH;
        const cellRowOffset = row * COLS;

        for (let colIdx = 0; colIdx < COLS; colIdx++) {
          const cell = cellRowOffset + colIdx;
          const gid = cellGid[cell];
          const pxBase = colIdx * CW;

          if (gid === 255) {
            for (let dy = 0; dy < CH; dy++) {
              const rowStart = (pyBase + dy) * W + pxBase;
              buf32[rowStart]     = 0xFF000000;
              buf32[rowStart + 1] = 0xFF000000;
              buf32[rowStart + 2] = 0xFF000000;
              buf32[rowStart + 3] = 0xFF000000;
              buf32[rowStart + 4] = 0xFF000000;
            }
          } else {
            const r = cellR[cell];
            const g = cellG[cell];
            const b = cellB[cell];
            const mul = cellBgMul[cell];

            const fg = (0xFF000000 | (b << 16) | (g << 8) | r) >>> 0;
            const bg = (
              0xFF000000 |
              (((b * mul) >> 8) << 16) |
              (((g * mul) >> 8) << 8) |
              ((r * mul) >> 8)
            ) >>> 0;

            const gBase = gid * 35;
            for (let dy = 0; dy < CH; dy++) {
              const rowStart = (pyBase + dy) * W + pxBase;
              const gRow = gBase + dy * CW;
              buf32[rowStart]     = GLYPHS[gRow]     ? fg : bg;
              buf32[rowStart + 1] = GLYPHS[gRow + 1] ? fg : bg;
              buf32[rowStart + 2] = GLYPHS[gRow + 2] ? fg : bg;
              buf32[rowStart + 3] = GLYPHS[gRow + 3] ? fg : bg;
              buf32[rowStart + 4] = GLYPHS[gRow + 4] ? fg : bg;
            }
          }
        }
      }

      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      for (let i = 0; i < NSNOW; i++) {
        const px = snowX[i];
        const py = snowY[i];
        const pz = snowZ[i];

        const rx = px * ca + pz * sa;
        const rz = -px * sa + pz * ca;
        const ty = py * cosTilt - rz * sinTilt;
        const tz = py * sinTilt + rz * cosTilt;
        const k = FOCAL / (CAM_DIST - tz);

        const sx = Math.floor(halfW + rx * k);
        const sy = Math.floor(halfH - ty * k);

        const cx = Math.floor(sx / CW);
        const cy = Math.floor(sy / CH);
        if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS && tz < zBuffer[cy * COLS + cx] - 0.05) {
          continue;
        }

        const depthNorm = clamp((tz + 3.2) / 6.4, 0, 1);
        const v = (255 * (0.45 + 0.55 * depthNorm)) | 0;
        const snowCol = (0xFF000000 | (v << 16) | (v << 8) | v) >>> 0;
        const size = depthNorm > 0.72 ? 2 : 1;

        for (let dy = 0; dy <= size; dy++) {
          const yy = sy + dy;
          if (yy < 0 || yy >= H) continue;
          const rowOff = yy * W;
          for (let dx = 0; dx <= size; dx++) {
            const xx = sx + dx;
            if (xx >= 0 && xx < W) {
              buf32[rowOff + xx] = snowCol;
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      tctx.clearRect(0, 0, textCanvas.width, textCanvas.height);
      if (showText) {
        const textAngle = TEXT_CONFIG.rotateWithScene
          ? angle
          : Math.sin(t * 0.75) * TEXT_CONFIG.swayAmplitude;
        drawSmoothCurvedBanner(TEXT_CONFIG, mainStrip, t, textAngle, showBackdrop);

        if (COUNTDOWN_CONFIG.enabled) {
          const cdAngle = COUNTDOWN_CONFIG.rotateWithScene
            ? angle
            : Math.sin(t * 0.75) * COUNTDOWN_CONFIG.swayAmplitude;
          drawSmoothCurvedBanner(COUNTDOWN_CONFIG, countdownStrip, t, cdAngle, showBackdrop);
        }
      }
    }

    const state = {
      t: 0.0,
      angle: 0.0,
      spinVel: 0.0,
      autoSpin: true,
      showText: TEXT_CONFIG.enabled,
      showBackdrop: TEXT_CONFIG.backdropEnabled,
      paused: false,
      last: performance.now(),
    };

    const btnPause = document.getElementById("btn-pause");
    const btnReplay = document.getElementById("btn-replay");
    const btnSpin = document.getElementById("btn-spin");
    const btnText = document.getElementById("btn-text");
    const btnBg = document.getElementById("btn-bg");

    function syncButtons() {
      btnText?.classList.toggle("active", state.showText);
      btnBg?.classList.toggle("active", state.showText && state.showBackdrop);
      if (btnBg) btnBg.style.opacity = state.showText ? "1" : "0.4";
    }
    syncButtons();

    function togglePause() {
      state.paused = !state.paused;
      if (btnPause) btnPause.textContent = state.paused ? "Resume" : "Pause";
      btnPause?.classList.toggle("active", state.paused);
    }

    function replayScene() {
      state.t = 0.0;
      if (state.paused) togglePause();
    }

    function toggleAutoSpin() {
      state.autoSpin = !state.autoSpin;
      btnSpin?.classList.toggle("active", state.autoSpin);
    }

    function toggleText() {
      state.showText = !state.showText;
      syncButtons();
    }

    function toggleBackdrop() {
      if (!state.showText) return;
      state.showBackdrop = !state.showBackdrop;
      syncButtons();
    }

    btnPause?.addEventListener("click", togglePause);
    btnReplay?.addEventListener("click", replayScene);
    btnSpin?.addEventListener("click", toggleAutoSpin);
    btnText?.addEventListener("click", toggleText);
    btnBg?.addEventListener("click", toggleBackdrop);

    window.addEventListener("keydown", (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        togglePause();
      } else if (e.key.toLowerCase() === "r") {
        replayScene();
      } else if (e.key.toLowerCase() === "t") {
        toggleText();
      } else if (e.key.toLowerCase() === "b") {
        toggleBackdrop();
      } else if (e.code === "Escape") {
        if (!state.paused) togglePause();
      }
    });

    let isDragging = false;
    let lastPointerX = 0;

    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastPointerX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      const deltaAngle = (dx / Math.max(300, window.innerWidth)) * 4.2;
      state.angle += deltaAngle;
      state.spinVel = deltaAngle * 35;
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    function frame(now) {
      let dt = Math.min((now - state.last) / 1000, 0.1);
      state.last = now;
      if (state.paused) dt = 0.0;

      state.t += dt;
      refreshCountdownIfNeeded();

      if (!isDragging) {
        const baseSpin = state.autoSpin ? 0.5 : 0.0;
        state.angle += (baseSpin + state.spinVel) * dt;
        state.spinVel *= Math.pow(0.05, dt);
      }

      for (let i = 0; i < NSNOW; i++) {
        snowY[i] -= snowFall[i] * dt;
        snowX[i] += Math.sin(state.t * 1.3 + snowPhase[i]) * 0.16 * dt;
        if (snowY[i] < BASE_Y) {
          snowY[i] = 2.5;
          snowX[i] = randUniform(-4.8, 4.8);
        }
      }

      render(state.t, state.angle, state.showText, state.showBackdrop);
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
