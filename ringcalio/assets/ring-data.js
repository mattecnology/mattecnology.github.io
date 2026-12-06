/* RingCalio Offline International Ring Size Dataset v2026.12.1
 * Synchronized directly with :core:measurement RingSizeConverter.kt
 */
(function (global) {
  "use strict";

  const PI = Math.PI;

  const SYSTEMS = [
    { code: "ISO_EU", name: "ISO / Europe", ref: "ISO 8653:2016 (Inner Circumference mm)" },
    { code: "TR", name: "Turkey", ref: "Turkish Jeweler Standard (C - 40)" },
    { code: "US", name: "United States", ref: "US Standard Numerical Scale (1/4 & 1/2)" },
    { code: "CA", name: "Canada", ref: "Canadian Standard Numerical Scale" },
    { code: "UK", name: "United Kingdom", ref: "BS 6820 Alphabetical Ring Scale" },
    { code: "AU", name: "Australia", ref: "Australian Alphabetical Ring Scale" },
    { code: "IE", name: "Ireland", ref: "Irish Alphabetical Ring Scale" },
    { code: "JP", name: "Japan", ref: "JIS Ring Size Standard (1-30)" },
    { code: "KR", name: "South Korea", ref: "KS D 9537 Standard (Inner Diameter 1-30)" },
    { code: "CN", name: "China", ref: "Mainland China GB/T Jeweler Scale" },
    { code: "HK", name: "Hong Kong", ref: "Hong Kong Traditional Scale (4-30)" },
    { code: "IN", name: "India", ref: "Indian Jeweler Numerical Scale (1-30)" },
    { code: "CH", name: "Switzerland", ref: "Swiss Jeweler Standard (C - 40)" },
    { code: "BR", name: "Brazil", ref: "ABNT NBR 16058 Aro Scale (C - 40)" },
    { code: "IT", name: "Italy", ref: "Italian Misura Standard (C - 40)" },
    { code: "ES", name: "Spain", ref: "Spanish Talla Standard (C - 40)" },
    { code: "RU", name: "Russia", ref: "GOST Inner Diameter Metric Scale (mm)" },
    { code: "MM_DIA", name: "Inner Diameter (mm)", ref: "Metric Linear Diameter (mm)" },
    { code: "MM_CIRC", name: "Inner Circumference (mm)", ref: "Metric Linear Circumference (C = pi * D)" }
  ];

  function buildIsoEu() {
    const list = [];
    for (let h = 82; h <= 152; h += 1) {
      const c = h / 2;
      const label = h % 2 === 0 ? String(h / 2) : c.toFixed(1);
      list.push({ label: label, d: c / PI, c: c });
    }
    return list;
  }

  function buildCMinus40Half(startHalf, endHalf) {
    const list = [];
    for (let h = startHalf; h <= endHalf; h += 1) {
      const sz = h / 2;
      const c = sz + 40;
      const label = h % 2 === 0 ? String(h / 2) : sz.toFixed(1);
      list.push({ label: label, d: c / PI, c: c });
    }
    return list;
  }

  function buildCMinus40Int(startInt, endInt) {
    const list = [];
    for (let s = startInt; s <= endInt; s += 1) {
      const c = s + 40;
      list.push({ label: String(s), d: c / PI, c: c });
    }
    return list;
  }

  function buildUs() {
    const list = [];
    for (let q = 4; q <= 64; q += 1) {
      const whole = Math.floor(q / 4);
      const rem = q % 4;
      const sz = q / 4;
      const suffix = rem === 0 ? "" : rem === 1 ? ".25" : rem === 2 ? ".5" : ".75";
      const d = 11.63 + 0.8128 * sz;
      list.push({ label: String(whole) + suffix, d: d, c: d * PI });
    }
    return list;
  }

  function buildUk() {
    var halfStep = 0;
    const list = [];
    for (let code = 65; code <= 90; code += 1) {
      const ch = String.fromCharCode(code);
      const cFull = 37.50 + 0.625 * halfStep++;
      list.push({ label: ch, d: cFull / PI, c: cFull });
      const cHalf = 37.50 + 0.625 * halfStep++;
      list.push({ label: ch + "\u00BD", d: cHalf / PI, c: cHalf });
    }
    for (let ext = 1; ext <= 6; ext += 1) {
      const cExt = 37.50 + 1.25 * (25 + ext);
      list.push({ label: "Z+" + String(ext), d: cExt / PI, c: cExt });
    }
    return list;
  }

  function buildJapan() {
    const list = [];
    for (let s = 1; s <= 30; s += 1) {
      const d = 13.0 + (s - 1) / 3.0;
      list.push({ label: String(s), d: d, c: d * PI });
    }
    return list;
  }

  function buildKorea() {
    const list = [];
    for (let s = 1; s <= 30; s += 1) {
      const d = 13.0 + (s - 1) / 3.0;
      list.push({ label: String(s), d: d, c: d * PI });
    }
    return list;
  }

  function mapPairs(pairs) {
    return pairs.map(function (p) {
      return { label: String(p[0]), d: p[1], c: p[1] * PI };
    });
  }

  const TABLES = {
    ISO_EU: buildIsoEu(),
    TR: buildCMinus40Half(8, 70),
    CH: buildCMinus40Half(4, 72),
    BR: buildCMinus40Int(4, 36),
    IT: buildCMinus40Int(4, 36),
    ES: buildCMinus40Int(4, 36),
    US: buildUs(),
    CA: buildUs(),
    UK: buildUk(),
    AU: buildUk(),
    IE: buildUk(),
    JP: buildJapan(),
    KR: buildKorea(),
    CN: mapPairs([
      [4,14.0],[5,14.3],[6,14.6],[7,14.9],[8,15.3],[9,15.6],[10,16.0],[11,16.3],[12,16.5],
      [13,16.9],[14,17.3],[15,17.6],[16,17.9],[17,18.2],[18,18.5],[19,18.9],[20,19.2],
      [21,19.5],[22,19.8],[23,20.2],[24,20.6],[25,21.0],[26,21.3],[27,21.6],[28,22.0],[29,22.3]
    ]),
    HK: mapPairs([
      [4,13.7],[5,14.0],[6,14.3],[7,14.6],[8,14.9],[9,15.2],[10,15.6],[11,15.9],[12,16.2],
      [13,16.5],[14,16.9],[15,17.2],[16,17.5],[17,17.8],[18,18.1],[19,18.5],[20,18.9],
      [21,19.3],[22,19.6],[23,19.9],[24,20.3],[25,20.6],[26,21.0],[27,21.3],[28,21.7],[29,22.0],[30,22.3]
    ]),
    IN: mapPairs([
      [1,13.1],[2,13.4],[3,13.7],[4,14.0],[5,14.3],[6,14.6],[7,14.9],[8,15.3],[9,15.6],[10,15.9],
      [11,16.2],[12,16.5],[13,16.9],[14,17.2],[15,17.5],[16,17.8],[17,18.1],[18,18.5],[19,18.8],
      [20,19.1],[21,19.4],[22,19.7],[23,20.0],[24,20.3],[25,20.7],[26,21.0],[27,21.3],[28,21.7],[29,22.0],[30,22.3]
    ]),
    RU: (function () {
      const list = [];
      for (let h = 27; h <= 49; h += 1) {
        const d = h / 2;
        const label = h % 2 === 0 ? String(h / 2) : d.toFixed(1);
        list.push({ label: label, d: d, c: d * PI });
      }
      return list;
    })(),
    MM_DIA: (function () {
      const list = [];
      for (let t = 100; t <= 350; t += 5) {
        const d = t / 10;
        list.push({ label: d.toFixed(1) + " mm", d: d, c: d * PI });
      }
      return list;
    })(),
    MM_CIRC: (function () {
      const list = [];
      for (let t = 320; t <= 1100; t += 10) {
        const c = t / 10;
        list.push({ label: c.toFixed(1) + " mm", d: c / PI, c: c });
      }
      return list;
    })()
  };

  function matchDiameter(diameterMm, code) {
    if (!Number.isFinite(diameterMm) || diameterMm <= 0) return null;
    if (code === "MM_DIA") {
      return { closest: diameterMm.toFixed(2) + " mm", delta: 0 };
    }
    if (code === "MM_CIRC") {
      return { closest: (diameterMm * PI).toFixed(1) + " mm", delta: 0 };
    }
    const table = TABLES[code] || [];
    if (table.length === 0) return null;
    let best = table[0];
    let bestDiff = Math.abs(best.d - diameterMm);
    for (let i = 1; i < table.length; i += 1) {
      const diff = Math.abs(table[i].d - diameterMm);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = table[i];
      }
    }
    return {
      closest: best.label,
      delta: diameterMm - best.d,
      matchedD: best.d,
      matchedC: best.c
    };
  }

  global.RingCalioData = {
    SYSTEMS: SYSTEMS,
    TABLES: TABLES,
    matchDiameter: matchDiameter
  };
})(window);
