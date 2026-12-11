// =========================================================================
    // 1. CURVED 3D TEXT & DARK BACKDROP SETTINGS  (Edit anything here!)
    // =========================================================================
    const TEXT_CONFIG = {
      // --- A. Visibility & Message ---
      enabled: true,                        // true = show text on load (toggle anytime with T / Text button)
      message: "MERRY CHRISTMAS :3", // Supports ANY symbols (:3, :?, <3), accents, AND \n for 2 lines!
                                            // Tip: Try "MERRY CHRISTMAS\nNGUYEN :3" for even bigger letters on mobile
      rotateWithScene: false,               // false = faces viewer with gentle sway; true = spins 360° with the tree
      swayAmplitude: 0.055,                 // Gentle left-right 3D rock in radians when rotateWithScene is false (0 = still)

      // --- B. 3D Position (X, Y, Z) & Inward Curve Shape ---
      offsetX: 0.0,                         // X position: 0.0 = center, negative = LEFT, positive = RIGHT
      heightY: 0.8,                         // Y position: ground = -1.2, tree tip = +1.3, star = +1.43 (higher = UP)
      centerZ: 1.52,                        // Z position: larger = closer to camera, smaller = deeper into tree
      arcRadius: 5,                       // Inward curve radius: smaller (1.4) = tighter bend, larger (3.5) = flatter
      maxArcDegrees: 94,                    // Maximum horizontal wrap angle in degrees
      letterHeight: 0.20,                   // World-space height of each line of text (try 0.24 - 0.34)
      extrudeDepth: 0.055,                  // 3D thickness of the letter drop-shadow layer (0 = flat letters)

      // --- C. Readability & Font Crispness Tweaks ---
      letterSpacing: 1.8,                   // Extra gap (px) between characters so letters never merge together (try 2 - 5)
      strokeThicken: 0.005,                  // Extra bold outline thickness (px) on font strokes (try 0.8 - 1.8)
      textCellFill: 100,                    // Brightness of non-stroke pixels inside text ASCII cells (97 = airy ASCII, 192 = crisp/bold, 240 = nearly solid)

      // --- D. Letter Colors [Red, Green, Blue] (0 to 255) ---
      frontColor: [255, 255, 255],          // Crisp snow white front face
      backColor: [25, 42, 95],              // Deep navy 3D letter shadow behind the white strokes
      letterTwinkle: false,                 // Keep false for sharpest readability (set true for gentle shimmer)

      // --- E. Auto-Sizing Dark Curved Background Ribbon ---
      backdropEnabled: true,                // true = dark curved plaque behind text (toggle live with B shortcut)
      backdropColor: [10, 14, 28],          // Deep midnight fill [R, G, B] behind the letters
      backdropBorderEnabled: true,          // true = thin border trim around the dark ribbon
      backdropBorderColor: [220, 175, 70],  // Gold trim color [R, G, B]
      backdropBorderThickness: 0.020,       // Border thickness in world units
      backdropPadX: 0.16,                   // Extra dark margin on LEFT & RIGHT ends of text
      backdropPadY: 0.14,                   // Extra dark margin ABOVE & BELOW text
      backdropGap: 0.06,                    // Safety gap behind letter shadow so backdrop never clips into text

      // --- F. Build-Up Choreography Timing (in seconds) ---
      buildStart: 3.5,                      // When the dark ribbon & letters begin appearing
      buildDuration: 1.7,                   // How long the inward sweep from edges -> center takes
    };

    // =========================================================================
    // 2. GRID, CAMERA & SCENE CONSTANTS
    // =========================================================================
    const CW = 5;                     // Glyph cell width in pixels
    const CH = 7;                     // Glyph cell height in pixels
    const ROWS = 115;                 // Fixed vertical grid rows (115 * 7 = 805px)
    const H = ROWS * CH;              // 805px vertical canvas height
    const MIN_COLS = 161;             // 805px width (1:1 aspect ratio for portrait mobile)
    const MAX_COLS = 286;             // 1430px width (16:9 widescreen for desktop / landscape)

    const TREE_H = 2.5;
    const TREE_R = 1.15;
    const BASE_Y = -1.2;
    const TIERS = 5;

    const CAM_DIST = 9.0;
    const FOCAL = (2250.0 * H) / 900; // Anchored to H so 3D scale stays identical on PC and mobile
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

    // Gifts: [angle(deg), distance, [sx, sy, sz], yaw(deg), boxColor, ribbonColor, delay]
    const GIFTS = [
      [200, 1.20, [0.55, 0.42, 0.50],  25, [150, 100, 210], GOLD, 0.00],
      [250, 1.05, [0.42, 0.55, 0.42], -15, [60, 170, 90],   RED,  0.25],
      [320, 1.30, [0.60, 0.40, 0.50],  40, RED,             GOLD, 0.50],
      [ 10, 1.20, [0.45, 0.35, 0.45],  10, [60, 100, 230],  RED,  0.75],
      [ 80, 1.25, [0.50, 0.45, 0.50], -30, [235, 120, 40],  GOLD, 1.00],
      [140, 1.10, [0.38, 0.30, 0.38],  20, RED,             GOLD, 1.25],
    ];

    // Widescreen border pine trees: [angle(deg), radius, height, baseRadius, tiers, delay]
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

    // Widescreen border candy-cane lanterns: [angle(deg), radius, height, delay]
    const LANTERNS = [
      [ 40, 2.25, 0.62, 4.0],
      [115, 2.35, 0.58, 4.3],
      [185, 2.20, 0.64, 4.6],
      [260, 2.30, 0.60, 4.9],
      [332, 2.25, 0.62, 5.2],
    ];

    // =========================================================================
    // 3. DETERMINISTIC SEEDED PRNG & MATH HELPERS
    // =========================================================================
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

    // =========================================================================
    // 4. POINT CLOUD BUILDER (Shared by Scene, Curved Text, & Dark Backdrop)
    // =========================================================================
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

    // =========================================================================
    // 5. MAIN SCENE GEOMETRY (Tree, Gifts, Snowfield, Forest & Lanterns)
    // =========================================================================
    function buildScene() {
      const cloud = new Cloud();

      // 1. Central snowy ground disc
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

      // 2. Extended widescreen snowy meadow & snowdrifts (fills 16:9 side wings)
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

      // 3. Main tree trunk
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

      // 4. Main tree body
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

      // 5. Garland spiral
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

      // 6. Baubles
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

      // 7. Star on top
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

      // 8. Gifts: boxes, crossed ribbons, and bows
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

      // 9. Widescreen Border Forest: snow-dusted mini pine trees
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

      // 10. Widescreen Border Candy-Cane Lantern Posts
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

      return cloud.finish();
    }

    // =========================================================================
    // 6. HIGH-LEGIBILITY INWARD-CURVING 3D TEXT + DARK BACKDROP BUILDER
    // =========================================================================
    /**
     * Renders cfg.message character-by-character with extra letter spacing &
     * thickened bold strokes onto an offscreen canvas, then deterministically
     * fills a 2x2 sub-grid per lit pixel so strokes stay sharp with zero holes.
     */
    function buildCurvedTextAndBackdrop(cfg) {
      const textCloud = new Cloud();
      const backdropCloud = new Cloud();

      const lines = (cfg.message || "")
        .split("\n")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      if (!lines.length) {
        return { textCloud: textCloud.finish(), backdropCloud: backdropCloud.finish() };
      }

      // --- 1. Measure & rasterize every character with generous tracking ---
      const fontPx = 26;
      const spacing = cfg.letterSpacing ?? 3.5;
      const strokeW = cfg.strokeThicken ?? 1.35;
      const lineStep = Math.round(fontPx * 1.32);
      const fontStack = `400 ${fontPx}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;

      const off = document.createElement("canvas");
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.font = fontStack;

      // Measure each line width with manual character spacing
      function measureSpacedLine(line) {
        const chars = Array.from(line);
        let w = 0;
        for (let i = 0; i < chars.length; i++) {
          w += octx.measureText(chars[i]).width;
          if (i < chars.length - 1) w += spacing;
        }
        return w;
      }

      const lineWidths = lines.map(measureSpacedLine);
      const maxLineW = Math.max(...lineWidths, 1);
      const pad = 12;

      off.width = Math.ceil(maxLineW) + pad * 2;
      off.height = Math.ceil(fontPx + (lines.length - 1) * lineStep) + pad * 2 + 8;

      octx.font = fontStack;
      octx.fillStyle = "#ffffff";
      octx.strokeStyle = "#ffffff";
      octx.lineWidth = strokeW;
      octx.lineJoin = "round";
      octx.textBaseline = "middle";
      octx.textAlign = "left";

      // Draw each line centered horizontally, character by character
      const firstBaselineY = pad + fontPx * 0.55;
      for (let li = 0; li < lines.length; li++) {
        const chars = Array.from(lines[li]);
        let cursorX = (off.width - lineWidths[li]) * 0.5;
        const y = firstBaselineY + li * lineStep;

        for (let ci = 0; ci < chars.length; ci++) {
          const ch = chars[ci];
          if (strokeW > 0) octx.strokeText(ch, cursorX, y);
          octx.fillText(ch, cursorX, y);
          cursorX += octx.measureText(ch).width + spacing;
        }
      }

      // Extract opaque ink pixels with a crisp alpha threshold (eliminates fuzzy edges)
      const pixels = octx.getImageData(0, 0, off.width, off.height).data;
      const litPixels = [];
      let minX = off.width, maxX = -1, minY = off.height, maxY = -1;

      for (let y = 0; y < off.height; y++) {
        for (let x = 0; x < off.width; x++) {
          const alpha = pixels[(y * off.width + x) * 4 + 3];
          if (alpha >= 145) {
            litPixels.push([x, y]);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (!litPixels.length) {
        return { textCloud: textCloud.finish(), backdropCloud: backdropCloud.finish() };
      }

      // --- 2. Auto-fit curved span while protecting vertical letter height ---
      const inkW = Math.max(1, maxX - minX + 1);
      const inkH = Math.max(1, maxY - minY + 1);
      const centerY = (minY + maxY + 1) * 0.5;

      const singleLineRefPx = fontPx * 0.74;
      const multiFactor = 1 + (lines.length - 1) * 1.32;
      const refH = Math.max(inkH, singleLineRefPx * multiFactor);
      const targetWorldH = cfg.letterHeight * multiFactor;

      const R = cfg.arcRadius;
      const ox = cfg.offsetX || 0;
      const maxArcRad = (cfg.maxArcDegrees * Math.PI) / 180;
      const idealArcRad = (targetWorldH * (inkW / refH)) / R;
      const arcRad = Math.min(maxArcRad, idealArcRad);
      const halfArc = arcRad * 0.5;

      // Keep letters tall & legible even on long single-line strings (never squash below 86% height)
      const fitScale = idealArcRad > maxArcRad ? maxArcRad / idealArcRad : 1.0;
      const verticalScale = Math.max(0.86, fitScale);
      const pixelH = (targetWorldH * verticalScale) / refH;

      function arcPoint(theta, normalOffset) {
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const arcX = ox + R * sinT;
        const arcZ = cfg.centerZ + R * (1 - cosT);
        return [arcX - sinT * normalOffset, arcZ + cosT * normalOffset];
      }

      // --- 3. Deterministic 2x2 sub-grid fill for crisp, pinhole-free letters ---
      const subOffsets = [
        [0.25, 0.25],
        [0.75, 0.25],
        [0.25, 0.75],
        [0.75, 0.75],
      ];
      const twinkleFlag = cfg.letterTwinkle ? 1 : 0;

      for (let idx = 0; idx < litPixels.length; idx++) {
        const x = litPixels[idx][0];
        const y = litPixels[idx][1];
        const localX = x - minX;
        const localY = y - centerY;

        const uCenter = ((localX + 0.5) / inkW) * 2 - 1;
        const inwardProgress = 1.0 - Math.abs(uCenter);
        const baseT0 = cfg.buildStart + 0.12 + inwardProgress * cfg.buildDuration;

        // A) Crisp bright front face (exact 2x2 sub-pixel coverage, zero random spillover)
        for (let s = 0; s < 4; s++) {
          const u = ((localX + subOffsets[s][0]) / inkW) * 2 - 1;
          const theta = u * halfArc;
          const [px, pz] = arcPoint(theta, 0.02);
          const py = cfg.heightY - (localY + subOffsets[s][1] - 0.5) * pixelH;

          textCloud.addPoint(
            px, py, pz,
            cfg.frontColor[0],
            cfg.frontColor[1],
            cfg.frontColor[2],
            baseT0 + rng() * 0.08,
            twinkleFlag
          );
        }

        // B) Clean 3D drop-shadow extrusion behind the letters
        if (cfg.extrudeDepth > 0) {
          const u = ((localX + 0.5) / inkW) * 2 - 1;
          const theta = u * halfArc;
          const [px, pz] = arcPoint(theta, -cfg.extrudeDepth);
          const py = cfg.heightY - localY * pixelH - pixelH * 0.85;

          textCloud.addPoint(
            px, py, pz,
            cfg.backColor[0],
            cfg.backColor[1],
            cfg.backColor[2],
            baseT0 + 0.05 + rng() * 0.08,
            0
          );
        }
      }

      // --- 4. Auto-Sizing Curved Dark Backdrop Ribbon ---
      const padRad = cfg.backdropPadX / R;
      const bgHalfArc = halfArc + padRad;
      const bgHalfH = (inkH * pixelH) * 0.5 + cfg.backdropPadY;
      const bgNormalOffset = -(cfg.extrudeDepth + cfg.backdropGap);

      const bgArcLength = R * (bgHalfArc * 2);
      const bgTotalH = bgHalfH * 2;
      const stepsU = Math.max(70, Math.ceil(bgArcLength * 120));
      const stepsV = Math.max(20, Math.ceil(bgTotalH * 110));

      const borderW = cfg.backdropBorderEnabled ? cfg.backdropBorderThickness : 0;
      const borderRad = borderW / R;

      for (let iu = 0; iu <= stepsU; iu++) {
        const u = (iu / stepsU) * 2 - 1;
        const theta = u * bgHalfArc;
        const distFromEdgeX = (1 - Math.abs(u)) * bgHalfArc;

        const inwardProgress = 1.0 - Math.abs(u);
        const bgBaseT0 = cfg.buildStart + inwardProgress * cfg.buildDuration;

        for (let iv = 0; iv <= stepsV; iv++) {
          const v = (iv / stepsV) * 2 - 1;
          const localY = v * bgHalfH;
          const distFromEdgeY = bgHalfH - Math.abs(localY);

          const cornerCut = cfg.backdropPadY * 0.35;
          if (distFromEdgeX * R < cornerCut && distFromEdgeY < cornerCut) {
            const dx = cornerCut - distFromEdgeX * R;
            const dy = cornerCut - distFromEdgeY;
            if (Math.hypot(dx, dy) > cornerCut) continue;
          }

          const isBorder =
            borderW > 0 &&
            (distFromEdgeY <= borderW || distFromEdgeX <= borderRad);

          const jTheta = theta + (rng() - 0.5) * ((bgHalfArc * 2) / stepsU) * 0.5;
          const jY = cfg.heightY + localY + (rng() - 0.5) * (bgTotalH / stepsV) * 0.5;
          const [px, pz] = arcPoint(jTheta, bgNormalOffset + (isBorder ? 0.008 : 0));

          const baseCol = isBorder ? cfg.backdropBorderColor : cfg.backdropColor;
          const jitter = isBorder ? randUniform(0.94, 1.06) : randUniform(0.90, 1.10);

          backdropCloud.addPoint(
            px, jY, pz,
            baseCol[0] * jitter,
            baseCol[1] * jitter,
            baseCol[2] * jitter,
            bgBaseT0 + rng() * 0.08,
            0
          );
        }
      }

      return {
        textCloud: textCloud.finish(),
        backdropCloud: backdropCloud.finish(),
      };
    }

    // =========================================================================
    // 7. RENDERING GLYPHS (5x7 ASCII character masks drawn per canvas cell)
    // =========================================================================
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

    // =========================================================================
    // 8. WIDE-FIELD VOLUMETRIC SNOW STATE
    // =========================================================================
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

    // =========================================================================
    // 9. RESPONSIVE 1:1 (MOBILE) <-> 16:9 (PC) CANVAS SETUP
    // =========================================================================
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });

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
    let cellBgMul = null; // Per-cell background dimming multiplier (97 for scene, higher for crisp text)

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
    }

    updateGridDimensions();
    window.addEventListener("resize", updateGridDimensions);

    // =========================================================================
    // 10. UNIFIED 3D POINT-CLOUD RENDERER
    // =========================================================================
    const scene = buildScene();
    const { textCloud, backdropCloud } = buildCurvedTextAndBackdrop(TEXT_CONFIG);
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

    function render(t, angle, showText, showBackdrop) {
      zBuffer.fill(-Infinity);
      cellGid.fill(255); // 255 = empty cell

      // Pass 1: Spinning 3D tree, gifts, snowfield, and border forest
      projectCloudIntoGrid(scene, t, angle, 97);

      // Pass 2: Curved dark backdrop + high-legibility 3D text
      if (showText && textCloud.n > 0) {
        const textAngle = TEXT_CONFIG.rotateWithScene
          ? angle
          : Math.sin(t * 0.75) * TEXT_CONFIG.swayAmplitude;

        if (showBackdrop && backdropCloud.n > 0) {
          projectCloudIntoGrid(backdropCloud, t, textAngle, 97);
        }
        projectCloudIntoGrid(textCloud, t, textAngle, clamp(TEXT_CONFIG.textCellFill ?? 192, 97, 255));
      }

      // Pass 3: Expand 5x7 ASCII glyph cells into the pixel buffer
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

      // Pass 4: Depth-aware falling snow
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
    }

    // =========================================================================
    // 11. INTERACTIVE CONTROLS (Buttons, Keyboard, & Touch/Mouse Drag)
    // =========================================================================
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
      if (btnText) btnText.classList.toggle("active", state.showText);
      if (btnBg) {
        btnBg.classList.toggle("active", state.showText && state.showBackdrop);
        btnBg.style.opacity = state.showText ? "1" : "0.4";
      }
    }
    syncButtons();

    function togglePause() {
      state.paused = !state.paused;
      if (btnPause) {
        btnPause.textContent = state.paused ? "Resume" : "Pause";
        btnPause.classList.toggle("active", state.paused);
      }
    }

    function replayScene() {
      state.t = 0.0;
      if (state.paused) togglePause();
    }

    function toggleAutoSpin() {
      state.autoSpin = !state.autoSpin;
      if (btnSpin) btnSpin.classList.toggle("active", state.autoSpin);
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
      if (e.target.matches("button, a, input")) return;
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

    // Pointer drag-to-spin with smooth inertia (desktop mouse + mobile touch)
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

    // =========================================================================
    // 12. MAIN ANIMATION LOOP
    // =========================================================================
    function frame(now) {
      let dt = Math.min((now - state.last) / 1000, 0.1);
      state.last = now;
      if (state.paused) dt = 0.0;

      state.t += dt;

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
