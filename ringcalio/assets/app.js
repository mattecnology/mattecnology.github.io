/* RingCalio Safe Static Web Tools
 * Security: Strict DOM APIs only (createElement, textContent, replaceChildren, strict bounds checks).
 */
(function () {
  "use strict";

  const data = window.RingCalioData;
  if (!data) return;

  function renderResultsTable(tbody, diameterMm) {
    if (!tbody) return;
    const rows = data.SYSTEMS.map(function (sys) {
      const m = data.matchDiameter(diameterMm, sys.code);
      const tr = document.createElement("tr");

      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = sys.name;

      const tdVal = document.createElement("td");
      tdVal.textContent = m ? m.closest : "-";

      const tdRef = document.createElement("td");
      tdRef.textContent = sys.ref;

      tr.appendChild(th);
      tr.appendChild(tdVal);
      tr.appendChild(tdRef);
      return tr;
    });
    tbody.replaceChildren.apply(tbody, rows);
  }

  // Page: Ring Size Calculator
  const calcDiaInput = document.getElementById("calc-diameter-mm");
  const calcCircInput = document.getElementById("calc-circumference-mm");
  const calcError = document.getElementById("calc-error");
  const calcSummary = document.getElementById("calc-summary");
  const calcTableBody = document.getElementById("calc-results-body");

  if (calcDiaInput && calcCircInput && calcTableBody) {
    const updateFromDiameter = function (diameterMm) {
      if (!Number.isFinite(diameterMm) || diameterMm < 10.0 || diameterMm > 35.0) {
        if (calcError) calcError.textContent = "Enter an inner diameter between 10.0 mm and 35.0 mm.";
        return;
      }
      if (calcError) calcError.textContent = "";
      const circ = diameterMm * Math.PI;
      const eu = data.matchDiameter(diameterMm, "ISO_EU");
      const us = data.matchDiameter(diameterMm, "US");
      const tr = data.matchDiameter(diameterMm, "TR");
      const uk = data.matchDiameter(diameterMm, "UK");
      if (calcSummary) {
        calcSummary.textContent =
          "Diameter " + diameterMm.toFixed(2) + " mm | Circumference " + circ.toFixed(1) +
          " mm -> ISO/EU " + (eu ? eu.closest : "-") +
          " | US " + (us ? us.closest : "-") +
          " | TR " + (tr ? tr.closest : "-") +
          " | UK " + (uk ? uk.closest : "-");
      }
      renderResultsTable(calcTableBody, diameterMm);
    };

    calcDiaInput.addEventListener("input", function () {
      const v = Number.parseFloat(calcDiaInput.value);
      if (Number.isFinite(v) && v >= 10.0 && v <= 35.0) {
        calcCircInput.value = (v * Math.PI).toFixed(1);
      }
      updateFromDiameter(v);
    });

    calcCircInput.addEventListener("input", function () {
      const c = Number.parseFloat(calcCircInput.value);
      if (!Number.isFinite(c) || c < 31.4 || c > 110.0) {
        if (calcError) calcError.textContent = "Enter an inner circumference between 31.4 mm and 110.0 mm.";
        return;
      }
      const d = c / Math.PI;
      calcDiaInput.value = d.toFixed(2);
      updateFromDiameter(d);
    });

    updateFromDiameter(17.35);
  }

  // Page: International Chart
  const chartFilterInput = document.getElementById("chart-search");
  const chartTableBody = document.getElementById("chart-body");
  if (chartTableBody) {
    const renderFullChart = function (query) {
      const q = (query || "").trim().toLowerCase();
      const base = data.TABLES.ISO_EU;
      const rows = [];
      for (let i = 0; i < base.length; i += 1) {
        const entry = base[i];
        const d = entry.d;
        const us = data.matchDiameter(d, "US").closest;
        const uk = data.matchDiameter(d, "UK").closest;
        const tr = data.matchDiameter(d, "TR").closest;
        const jp = data.matchDiameter(d, "JP").closest;
        const kr = data.matchDiameter(d, "KR").closest;
        const rowText = [entry.label, d.toFixed(2), us, uk, tr, jp, kr].join(" ").toLowerCase();
        if (q && rowText.indexOf(q) === -1) continue;

        const trEl = document.createElement("tr");
        const thDia = document.createElement("th");
        thDia.scope = "row";
        thDia.textContent = d.toFixed(2) + " mm";

        const cells = [entry.c.toFixed(1) + " mm", entry.label, tr, us, uk, jp, kr];
        trEl.appendChild(thDia);
        for (let cIdx = 0; cIdx < cells.length; cIdx += 1) {
          const td = document.createElement("td");
          td.textContent = cells[cIdx];
          trEl.appendChild(td);
        }
        rows.push(trEl);
      }
      chartTableBody.replaceChildren.apply(chartTableBody, rows);
    };

    if (chartFilterInput) {
      chartFilterInput.addEventListener("input", function () {
        renderFullChart(chartFilterInput.value);
      });
    }
    renderFullChart("");
  }

  // Page: Cross-Country Converter
  const convSystemSelect = document.getElementById("conv-system");
  const convSizeSelect = document.getElementById("conv-size");
  const convSummary = document.getElementById("conv-summary");
  const convTableBody = document.getElementById("conv-results-body");

  if (convSystemSelect && convSizeSelect && convTableBody) {
    const convSystems = data.SYSTEMS.filter(function (s) {
      return s.code !== "MM_DIA" && s.code !== "MM_CIRC";
    });
    const sysOpts = convSystems.map(function (s) {
      const opt = document.createElement("option");
      opt.value = s.code;
      opt.textContent = s.name;
      return opt;
    });
    convSystemSelect.replaceChildren.apply(convSystemSelect, sysOpts);
    convSystemSelect.value = "US";

    const populateSizes = function (code, preferredLabel) {
      const table = data.TABLES[code] || [];
      const sizeOpts = table.map(function (e, idx) {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = e.label;
        return opt;
      });
      convSizeSelect.replaceChildren.apply(convSizeSelect, sizeOpts);
      if (preferredLabel) {
        for (let i = 0; i < table.length; i += 1) {
          if (table[i].label === preferredLabel) {
            convSizeSelect.value = String(i);
            return;
          }
        }
      }
    };

    const updateConversion = function () {
      const code = convSystemSelect.value;
      const table = data.TABLES[code] || [];
      const idx = Number.parseInt(convSizeSelect.value, 10);
      const entry = Number.isInteger(idx) && table[idx] ? table[idx] : table[0];
      if (!entry) return;
      if (convSummary) {
        convSummary.textContent =
          code + " Size " + entry.label +
          " -> Inner Diameter: " + entry.d.toFixed(2) +
          " mm | Inner Circumference: " + entry.c.toFixed(1) + " mm";
      }
      renderResultsTable(convTableBody, entry.d);
    };

    convSystemSelect.addEventListener("change", function () {
      populateSizes(convSystemSelect.value);
      updateConversion();
    });
    convSizeSelect.addEventListener("change", updateConversion);

    populateSizes("US", "7");
    updateConversion();
  }
})();
