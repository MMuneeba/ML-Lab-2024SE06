"use strict";

// Same origin by default (the API serves this page). Set window.API_BASE before this script to use another host.
const API = (window.API_BASE || "").replace(/\/$/, "");
const $ = (id) => document.getElementById(id);
const nf = new Intl.NumberFormat("en-US");
const FIELD_NAMES = { model: "Model", year: "Model year", km: "Mileage", fuel: "Fuel" };
let limits = null;
let carsByBrand = {};   // { "Suzuki": [{value, name, ads, ...}], ... }
let carsByValue = {};

/* ---------- car pictures ----------
   Each car gets a drawn illustration. To use a real photo instead, put a file named after the
   model in ui/img/ (for example civic.jpg, alto.jpg, city-ivtec.jpg, corolla-gli.jpg,
   cultus-vxr.jpg, mehran-vxr.jpg; .jpg .png or .webp). The page uses it automatically. */
const LOOKS = {
  "Alto":        { type: "hatch", color: "#2563eb" },
  "Cultus VXR":  { type: "hatch", color: "#dc2626" },
  "Mehran VXR":  { type: "mini",  color: "#64748b" },
  "City IVTEC":  { type: "sedan", color: "#7c3aed" },
  "Civic":       { type: "sedan", color: "#0f766e" },
  "Corolla GLI": { type: "sedan", color: "#e8590c" },
};
const SHAPES = {
  hatch: { body: "M28 124 L28 98 Q30 88 46 84 L102 78 Q124 44 164 40 L252 40 Q286 44 304 76 L352 84 Q372 90 374 106 L374 124 Z",
           glass: ["M120 76 Q136 52 168 49 L206 49 L206 76 Z", "M214 49 L250 49 Q274 52 288 76 L214 76 Z"], wheels: [104, 292] },
  sedan: { body: "M16 124 L16 100 Q18 90 36 86 L96 80 Q124 46 166 42 L240 42 Q272 44 292 78 L366 86 Q388 92 390 108 L390 124 Z",
           glass: ["M118 78 Q136 54 170 51 L204 51 L204 78 Z", "M212 51 L238 51 Q262 54 278 78 L212 78 Z"], wheels: [96, 308] },
  mini:  { body: "M30 124 L30 96 Q32 88 46 84 L96 80 L112 46 Q116 40 126 40 L246 40 Q258 40 264 48 L292 80 L350 86 Q370 90 372 106 L372 124 Z",
           glass: ["M122 78 L132 52 L204 52 L204 78 Z", "M212 52 L244 52 L268 78 L212 78 Z"], wheels: [104, 292] },
};
let svgCount = 0;
function carSvg(type, color) {
  const s = SHAPES[type] || SHAPES.sedan, id = `g${++svgCount}`;
  const wheel = (x) => `<circle cx="${x}" cy="124" r="25" fill="#111827"/><circle cx="${x}" cy="124" r="13" fill="#cbd5e1"/><circle cx="${x}" cy="124" r="4" fill="#475569"/>`;
  return `<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Car illustration">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".78"/></linearGradient></defs>
    <ellipse cx="200" cy="148" rx="170" ry="9" fill="#000" opacity=".18"/>
    <path d="${s.body}" fill="url(#${id})"/>
    ${s.glass.map((g) => `<path d="${g}" fill="#dbeafe" opacity=".92"/>`).join("")}
    <rect x="${s.wheels[1] + 40}" y="92" width="14" height="8" rx="3" fill="#fde68a"/>
    <rect x="${s.wheels[0] - 80}" y="96" width="10" height="7" rx="3" fill="#fca5a5"/>
    ${s.wheels.map(wheel).join("")}
  </svg>`;
}
function slug(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

/* ---------- photos by model year ----------
   For each model: the FIRST year of every generation you have a photo for.
   File name = <prefix>-<start year>.jpg  (example: corolla-2014.jpg).
   Year 2017 + Corolla -> the entry with the biggest "from" that is <= 2017 -> corolla-2014.jpg
   Only list generations you really have photos for. Missing file -> older photo -> drawn car. */
const GENERATIONS = {
  "Alto":        { prefix: "alto",    from: [2005] },
  "Cultus VXR":  { prefix: "cultus",  from: [2005, 2017] },
  "Mehran VXR":  { prefix: "mehran",  from: [2005] },
  "City IVTEC":  { prefix: "city",    from: [2005, 2009, 2015] },
  "Civic":       { prefix: "civic",   from: [2006, 2012, 2016] },
  "Corolla GLI": { prefix: "corolla", from: [2005, 2009, 2014] },
};

// list of file names to try, best match first
function photoCandidates(value, year) {
  const g = GENERATIONS[value];
  const names = [];
  if (g) {
    const starts = g.from.slice().sort((a, b) => a - b);
    // generation that matches the year, then the earlier ones, then the later ones
    let i = starts.length - 1;
    if (year) while (i > 0 && starts[i] > year) i--;
    const order = year ? [i, ...starts.keys()].filter((v, k, a) => a.indexOf(v) === k) : [starts.length - 1];
    for (const j of order) names.push(`${g.prefix}-${starts[j]}`);
  }
  names.push(slug(value)); // old single-photo name (alto.jpg, civic.jpg ...) still works
  return names;
}

// show the drawn car now, then swap in a real photo if one exists in ui/img/
function showPhoto(box, value, look, year) {
  box.innerHTML = carSvg(look.type, look.color);
  const stamp = (box.dataset.stamp = String(Date.now()) + Math.random());
  const files = [];
  for (const n of photoCandidates(value, year)) for (const e of ["jpg", "webp", "png"]) files.push(`${n}.${e}`);
  const tryNext = (list) => {
    if (!list.length) return;
    const img = new Image();
    img.alt = year ? `${value} ${year}` : value;
    img.onload = () => { if (box.dataset.stamp === stamp) box.replaceChildren(img); };
    img.onerror = () => tryNext(list.slice(1));
    img.src = `${API}/img/${list[0]}`;
  };
  tryNext(files);
}

$("hero-art").innerHTML = carSvg("sedan", "#e8590c");
$("car-photo").innerHTML = carSvg("sedan", "#94a3b8");

/* ---------- messages ---------- */
function showError(text) { const e = $("error"); e.textContent = text; e.hidden = false; }
function clearMessages() { $("error").hidden = true; $("result").hidden = true; }

/* ---------- 1. page opens: GET /options, fill brand and model lists ---------- */
async function loadOptions() {
  try {
    const res = await fetch(`${API}/options`);
    if (!res.ok) throw new Error(`status ${res.status}`);
    const o = await res.json();
    limits = o;
    for (const m of o.models) {
      const [brand, ...rest] = m.label.split(" ");
      const car = { ...m, brand, name: rest.join(" ") };
      (carsByBrand[brand] = carsByBrand[brand] || []).push(car);
      carsByValue[m.value] = car;
    }
    const brandSel = $("brand");
    brandSel.replaceChildren(new Option("Choose a brand…", ""));
    for (const b of Object.keys(carsByBrand).sort()) brandSel.add(new Option(b, b));
    for (const [id, r] of [["year", o.years], ["km", o.km]]) {
      $(id).min = r.min; $(id).max = r.max;
      $(`${id}-hint`).textContent = id === "year" ? `${r.min} to ${r.max}` : `${nf.format(r.min)} to ${nf.format(r.max)}`;
    }
    $("age-note").textContent = o.age_note;
    $("submit").disabled = false;
  } catch (err) {
    showError("Could not load the car choices. Check your connection and reload the page.\n(A free server may need up to a minute to wake up.)");
  }
}

// brand chosen -> fill the model list for that brand
$("brand").addEventListener("change", () => {
  const brand = $("brand").value, sel = $("model");
  clearMessages();
  sel.replaceChildren(new Option(brand ? "Choose a model…" : "Choose a brand first", ""));
  sel.disabled = !brand;
  for (const c of carsByBrand[brand] || []) sel.add(new Option(c.name, c.value));
  if ((carsByBrand[brand] || []).length === 1) sel.value = carsByBrand[brand][0].value;
  updatePreview();
});
$("model").addEventListener("change", updatePreview);
$("year").addEventListener("input", () => { if ($("year").value.length === 4) updatePreview(); });

function updatePreview() {
  const car = carsByValue[$("model").value], brand = $("brand").value;
  if (!car) {
    $("car-brand").textContent = brand || "Your car";
    $("car-name").textContent = brand ? `Now choose a ${brand} model` : "Select a brand and model";
    $("car-info").textContent = "The car you pick appears here.";
    $("car-photo").innerHTML = carSvg("sedan", "#94a3b8");
    return;
  }
  $("car-brand").textContent = car.brand;
  $("car-name").textContent = car.name;
  $("car-info").textContent = `The model learned from ${nf.format(car.ads)} ads for this car` +
    (car.limited_data ? " (fewer than the others, so treat the estimate with extra care)." : ".");
  const y = Number($("year").value);
  const yearOk = limits && Number.isInteger(y) && y >= limits.years.min && y <= limits.years.max;
  showPhoto($("car-photo"), car.value, LOOKS[car.value] || { type: "sedan", color: "#e8590c" }, yearOk ? y : null);
}

/* ---------- 2. check the form before sending (the API checks again) ---------- */
function readForm() {
  const problems = [];
  const model = $("model").value;
  const year = Number($("year").value), km = Number($("km").value);
  if (!$("brand").value) problems.push("Choose a brand.");
  else if (!model) problems.push("Choose a model.");
  if (!$("year").value || !Number.isInteger(year) || year < limits.years.min || year > limits.years.max)
    problems.push(`Model year must be a whole number from ${limits.years.min} to ${limits.years.max}.`);
  if (!$("km").value || km < limits.km.min || km > limits.km.max)
    problems.push(`Mileage must be from ${nf.format(limits.km.min)} to ${nf.format(limits.km.max)} km.`);
  if (problems.length) { showError(problems.join("\n")); return null; }
  return { model, year, km, fuel: document.querySelector('input[name="fuel"]:checked').value };
}

function describeError(status, body) {
  if (status === 422 && body && Array.isArray(body.detail)) {
    return body.detail.map((d) => `${FIELD_NAMES[d.loc[d.loc.length - 1]] || "Input"}: ${d.msg.replace(/^Value error, /, "")}`).join("\n");
  }
  if (body && typeof body.detail === "string") return body.detail;
  return "Something went wrong on the server. Please try again later.";
}

/* ---------- 3. button pressed: POST /predict, show the answer or what to fix ---------- */
$("car-form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  clearMessages();
  if (!limits) { showError("The car choices are still loading. Please wait a moment and try again."); return; }
  const payload = readForm();
  if (!payload) return;

  const btn = $("submit");
  btn.disabled = true; btn.textContent = "Estimating…";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000);
  try {
    const res = await fetch(`${API}/predict`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload), signal: ctrl.signal,
    });
    const body = await res.json().catch(() => null);
    if (res.ok) showResult(body); else showError(describeError(res.status, body));
  } catch (err) {
    showError(err.name === "AbortError"
      ? "The server took too long to answer. Please try again."
      : "Could not reach the estimate service. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
    btn.disabled = false; btn.textContent = "Estimate price";
  }
});

function showResult(r) {
  $("price-lakh").textContent = `${r.currency} ${r.estimate_lakh.toFixed(1)} lakh`;
  $("price-pkr").textContent = `${r.currency} ${nf.format(r.estimate_pkr)}`;
  $("price-range").textContent = `Typical range: ${nf.format(r.price_range.low_pkr)} to ${nf.format(r.price_range.high_pkr)} ${r.currency} (${r.price_range.basis}). About 6 in 10 test ads fell inside such a range, so the real price can be outside it.`;
  const ul = $("warnings");
  ul.replaceChildren(...r.warnings.map((w) => { const li = document.createElement("li"); li.textContent = w; return li; }));
  $("result").hidden = false;
  $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  $("result").focus({ preventScroll: true });
}

loadOptions();
