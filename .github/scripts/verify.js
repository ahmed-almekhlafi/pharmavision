#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.cwd();
const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
  console.error('❌ ' + msg);
}

function warn(msg) {
  warnings.push(msg);
  console.warn('⚠️  ' + msg);
}

function ok(msg) {
  console.log('✅ ' + msg);
}

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

// 1. JS syntax checks
const jsFiles = ['i18n.js', 'drugs.js', 'interactions.js', 'pharmacy-lab-data.js', 'chronic-meds-data.js', 'brands.js', 'sw.js'];
for (const file of jsFiles) {
  if (!exists(file)) {
    fail(`Missing required JS file: ${file}`);
    continue;
  }
  try {
    new Function(readText(file));
    ok(`JS syntax valid: ${file}`);
  } catch (e) {
    fail(`JS syntax error in ${file}: ${e.message}`);
  }
}

// 2. index.html inline scripts, IDs, safety & regression guards
if (!exists('index.html')) {
  fail('Missing index.html');
} else {
  const html = readText('index.html');
  const scripts = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi)];
  scripts.forEach((m, i) => {
    if (!m[1].trim()) return;
    try {
      new Function(m[1]);
    } catch (e) {
      fail(`Inline script #${i + 1} syntax error in index.html: ${e.message}`);
    }
  });
  ok('All inline <script> blocks in index.html are syntactically valid');

  // Duplicate IDs
  const idCounts = new Map();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    idCounts.set(m[1], (idCounts.get(m[1]) || 0) + 1);
  }
  const dupIds = [...idCounts.entries()].filter(([, c]) => c > 1);
  if (dupIds.length) {
    fail(`Duplicate HTML IDs in index.html: ${dupIds.map(([id, c]) => `${id} (${c}x)`).join(', ')}`);
  } else {
    ok('No duplicate HTML IDs in index.html');
  }

  // Safety & regression checks
  if (/localStorage\.clear\s*\(/.test(html)) {
    fail('index.html uses localStorage.clear() — remove only PharmaVision keys instead');
  }
  if (/user-scalable\s*=\s*no/i.test(html)) {
    fail('index.html disables pinch-to-zoom (user-scalable=no)');
  }
  if (/cdn\.tailwindcss\.com/i.test(html)) {
    fail('index.html references cdn.tailwindcss.com — use local tailwind.css for offline reliability');
  }
  const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)].map(m => m[0]);
  for (const tag of blankLinks) {
    if (!/rel="[^"]*noopener[^"]*"/i.test(tag)) {
      fail(`target="_blank" link missing rel="noopener noreferrer": ${tag}`);
    }
  }
  if (!/<link[^>]+rel="icon"/i.test(html)) {
    warn('index.html is missing a <link rel="icon"> tag');
  }
  ok('index.html safety and regression guards passed');
}

// 3. manifest.json validation
if (!exists('manifest.json')) {
  fail('Missing manifest.json');
} else {
  try {
    const manifest = JSON.parse(readText('manifest.json'));
    for (const field of ['name', 'short_name', 'start_url', 'display', 'icons']) {
      if (!manifest[field]) fail(`manifest.json missing field: ${field}`);
    }
    if (Array.isArray(manifest.icons)) {
      for (const icon of manifest.icons) {
        if (!icon.src || !exists(icon.src)) {
          fail(`manifest.json icon file not found: ${icon.src}`);
        }
        if (icon.purpose === 'any maskable') {
          warn(`manifest.json combines "any maskable" on ${icon.src} — separate them for best Android icon support`);
        }
      }
    }
    ok('manifest.json is valid and all icon files exist');
  } catch (e) {
    fail(`Invalid JSON in manifest.json: ${e.message}`);
  }
}

// 4. sw.js asset completeness + local script/css precache alignment
if (exists('sw.js')) {
  const sw = readText('sw.js');
  const cacheMatch = sw.match(/CACHE_NAME\s*=\s*['"]([^'"]+)['"]/);
  if (!cacheMatch) {
    fail('sw.js missing CACHE_NAME constant');
  } else {
    ok(`sw.js CACHE_NAME: ${cacheMatch[1]}`);
  }
  const assetsMatch = sw.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
  if (!assetsMatch) {
    fail('sw.js missing CORE_ASSETS array');
  } else {
    const assets = [...assetsMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);
    for (const asset of assets) {
      if (asset === './') continue;
      const rel = asset.replace(/^\.\//, '');
      if (!exists(rel)) {
        fail(`sw.js CORE_ASSETS references missing file: ${asset}`);
      }
    }
    if (exists('index.html')) {
      const html = readText('index.html');
      const localScripts = [...html.matchAll(/<script[^>]+src="(\.\/[^"]+)"/gi)].map(m => m[1]);
      const localStyles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^":]+)"/gi)].map(m =>
        m[1].startsWith('./') ? m[1] : `./${m[1]}`
      );
      for (const ref of [...localScripts, ...localStyles]) {
        const rel = ref.replace(/^\.\//, '');
        if (!exists(rel)) fail(`index.html references missing local file: ${ref}`);
        if (!assets.includes(ref)) fail(`Local asset ${ref} referenced by index.html is NOT listed in sw.js CORE_ASSETS`);
      }
    }
    ok(`sw.js CORE_ASSETS validated (${assets.length} entries)`);
  }
}

// 5. drugs.js integrity & dosing sanity checks
if (exists('drugs.js')) {
  const ctx = {};
  vm.runInNewContext(
    readText('drugs.js') + '\nthis.DRUG_CATEGORIES = DRUG_CATEGORIES; this.DEFAULT_MEDS = DEFAULT_MEDS;',
    ctx
  );
  const catIds = new Set(ctx.DRUG_CATEGORIES.map(c => c.id));
  const keys = Object.keys(ctx.DEFAULT_MEDS);
  let oralCount = 0;
  let topicalCount = 0;

  for (const key of keys) {
    const m = ctx.DEFAULT_MEDS[key];
    if (!m.name || !m.note) fail(`drugs.js [${key}] missing name or note`);
    if (!catIds.has(m.cat)) fail(`drugs.js [${key}] has unknown category: ${m.cat}`);
    if (m.type === 'oral') {
      oralCount++;
      if (!Number.isFinite(m.mgPerMl) || m.mgPerMl <= 0) fail(`drugs.js [${key}] invalid mgPerMl: ${m.mgPerMl}`);
      if (!Number.isFinite(m.maxSingleMg) || m.maxSingleMg <= 0) fail(`drugs.js [${key}] invalid maxSingleMg: ${m.maxSingleMg}`);
      if (!Number.isFinite(m.intervalH) || m.intervalH <= 0) fail(`drugs.js [${key}] invalid intervalH: ${m.intervalH}`);
      if (!Number.isFinite(m.maxDailyDoses) || m.maxDailyDoses <= 0) fail(`drugs.js [${key}] invalid maxDailyDoses: ${m.maxDailyDoses}`);
      if (m.maxDailyMg && m.maxSingleMg * m.maxDailyDoses !== m.maxDailyMg) {
        fail(`drugs.js [${key}] maxDailyMg (${m.maxDailyMg}) != maxSingleMg * maxDailyDoses (${m.maxSingleMg * m.maxDailyDoses})`);
      }
      if (m.ageBased && m.ageBased.length) {
        for (let i = 0; i < m.ageBased.length; i++) {
          if (m.ageBased[i].mg > m.maxSingleMg) {
            fail(`drugs.js [${key}] ageBased tier exceeds maxSingleMg`);
          }
          if (i > 0 && m.ageBased[i].maxM <= m.ageBased[i - 1].maxM) {
            fail(`drugs.js [${key}] ageBased tiers are not strictly ascending`);
          }
        }
      } else if (!Number.isFinite(m.mgPerKg) || m.mgPerKg <= 0) {
        fail(`drugs.js [${key}] missing positive mgPerKg (and has no ageBased tiers)`);
      }
    } else if (m.type === 'topical') {
      topicalCount++;
      for (const f of ['active', 'indication', 'usage', 'duration']) {
        if (!m[f]) fail(`drugs.js [${key}] topical entry missing field: ${f}`);
      }
    } else {
      fail(`drugs.js [${key}] unknown type: ${m.type}`);
    }
  }
  ok(`drugs.js integrity validated (${keys.length} meds: ${oralCount} oral, ${topicalCount} topical)`);
}

// 6. interactions.js integrity checks
if (exists('interactions.js')) {
  const ctx = {};
  vm.runInNewContext(
    readText('interactions.js') + '\nthis.RADAR_DRUGS_DB = RADAR_DRUGS_DB; this.DRUG_INTERACTIONS = DRUG_INTERACTIONS;',
    ctx
  );
  const drugIds = new Set();
  for (const d of ctx.RADAR_DRUGS_DB) {
    if (!d.id || !d.name) fail('interactions.js contains drug entry missing id or name');
    if (drugIds.has(d.id)) fail(`interactions.js duplicate drug id: ${d.id}`);
    drugIds.add(d.id);
  }
  const seenPairs = new Set();
  for (const inter of ctx.DRUG_INTERACTIONS) {
    if (!Array.isArray(inter.pair) || inter.pair.length !== 2) {
      fail(`interactions.js invalid pair entry: ${JSON.stringify(inter.pair)}`);
      continue;
    }
    for (const id of inter.pair) {
      if (!drugIds.has(id)) fail(`interactions.js orphan drug id in pair: ${id}`);
    }
    const normPair = [...inter.pair].sort().join('|');
    if (seenPairs.has(normPair)) fail(`interactions.js duplicate pair: ${normPair}`);
    seenPairs.add(normPair);
    if (!['high', 'mod', 'low'].includes(inter.level)) {
      fail(`interactions.js invalid severity level for ${normPair}: ${inter.level}`);
    }
    if (!inter.title || !inter.desc) fail(`interactions.js missing title/desc for ${normPair}`);
  }
  ok(`interactions.js integrity validated (${drugIds.size} drugs, ${seenPairs.size} unique pairs)`);
}

// 7. pharmacy-lab-data.js integrity checks
if (exists('pharmacy-lab-data.js')) {
  const ctx = {};
  vm.runInNewContext(
    readText('pharmacy-lab-data.js') +
      '\nthis.ERRORS_DATA = ERRORS_DATA; this.PHARMACY_FORMULAS = PHARMACY_FORMULAS; this.LAB_CLINICAL_DISCLAIMER = LAB_CLINICAL_DISCLAIMER;',
    ctx
  );
  if (!Array.isArray(ctx.ERRORS_DATA) || ctx.ERRORS_DATA.length === 0) {
    fail('pharmacy-lab-data.js ERRORS_DATA is empty or invalid');
  } else {
    ctx.ERRORS_DATA.forEach((e, i) => {
      if (!e.icon || !e.title || !e.text) fail(`ERRORS_DATA[${i}] missing icon/title/text`);
    });
  }
  const requiredFormulaIds = ['clark', 'young', 'fried', 'cowling', 'bsa', 'iv'];
  const actualFormulaIds = new Set((ctx.PHARMACY_FORMULAS || []).map(f => f.id));
  for (const id of requiredFormulaIds) {
    if (!actualFormulaIds.has(id)) fail(`PHARMACY_FORMULAS missing required formula: ${id}`);
  }
  for (const f of ctx.PHARMACY_FORMULAS || []) {
    for (const field of ['titleAr', 'titleEn', 'formulaHtml', 'ageGroupAr', 'clinicalNoteAr', 'reference']) {
      if (!f[field]) fail(`PHARMACY_FORMULAS [${f.id}] missing field: ${field}`);
    }
  }
  if (!ctx.LAB_CLINICAL_DISCLAIMER) fail('pharmacy-lab-data.js missing LAB_CLINICAL_DISCLAIMER');
  ok(`pharmacy-lab-data.js integrity validated (${ctx.PHARMACY_FORMULAS.length} formulas, ${ctx.ERRORS_DATA.length} error cards)`);
}

// 7b. chronic-meds-data.js integrity checks
if (exists('chronic-meds-data.js')) {
  const ctx = {};
  vm.runInNewContext(
    readText('chronic-meds-data.js') +
      '\nthis.CHRONIC_CATEGORIES = CHRONIC_CATEGORIES; this.CHRONIC_FOOD_META = CHRONIC_FOOD_META; this.CHRONIC_TIME_SLOTS = CHRONIC_TIME_SLOTS; this.CHRONIC_MEDS_DB = CHRONIC_MEDS_DB; this.SEPARATION_RULES_DB = SEPARATION_RULES_DB;',
    ctx
  );
  const cats = new Set((ctx.CHRONIC_CATEGORIES || []).map(c => c.id));
  const foods = new Set(Object.keys(ctx.CHRONIC_FOOD_META || {}));
  const slots = new Set((ctx.CHRONIC_TIME_SLOTS || []).map(s => s.id));
  const seen = new Set();
  if (!Array.isArray(ctx.CHRONIC_MEDS_DB) || ctx.CHRONIC_MEDS_DB.length < 15) {
    fail(`chronic-meds-data.js expected >= 15 meds, got ${(ctx.CHRONIC_MEDS_DB || []).length}`);
  }
  for (const m of ctx.CHRONIC_MEDS_DB || []) {
    if (!m.id || !m.nameAr || !m.nameEn || !m.guidance || !m.ref) {
      fail(`chronic-meds-data.js [${m.id}] missing required fields`);
    }
    if (seen.has(m.id)) fail(`chronic-meds-data.js duplicate id: ${m.id}`);
    seen.add(m.id);
    if (!cats.has(m.cat)) fail(`chronic-meds-data.js [${m.id}] invalid cat: ${m.cat}`);
    if (!foods.has(m.food)) fail(`chronic-meds-data.js [${m.id}] invalid food: ${m.food}`);
    if (!Array.isArray(m.defaultTimes) || !m.defaultTimes.length || m.defaultTimes.some(t => !slots.has(t))) {
      fail(`chronic-meds-data.js [${m.id}] invalid defaultTimes: ${JSON.stringify(m.defaultTimes)}`);
    }
  }
  const sepSeen = new Set();
  if (!Array.isArray(ctx.SEPARATION_RULES_DB) || ctx.SEPARATION_RULES_DB.length < 10) {
    fail(`chronic-meds-data.js expected >= 10 SEPARATION_RULES_DB rules, got ${(ctx.SEPARATION_RULES_DB || []).length}`);
  }
  for (const r of ctx.SEPARATION_RULES_DB || []) {
    if (!r.id || !r.titleAr || !r.minGapLabel || !r.adviceSimple || !r.suggestedSchedule || !r.ref) {
      fail(`SEPARATION_RULES_DB [${r.id}] missing required fields`);
    }
    if (sepSeen.has(r.id)) fail(`SEPARATION_RULES_DB duplicate id: ${r.id}`);
    sepSeen.add(r.id);
  }
  ok(`chronic-meds-data.js integrity validated (${ctx.CHRONIC_MEDS_DB.length} chronic meds, ${ctx.SEPARATION_RULES_DB.length} separation rules)`);
}

// 7c. brands.js integrity checks
if (exists('brands.js')) {
  const ctx = {};
  vm.runInNewContext(
    readText('brands.js') +
      '\nthis.BRANDS_CATEGORIES = BRANDS_CATEGORIES; this.BRAND_FORM_META = BRAND_FORM_META; this.BRANDS_DB = BRANDS_DB;',
    ctx
  );
  const drugKeys = new Set();
  if (exists('drugs.js')) {
    const dctx = {};
    vm.runInNewContext(readText('drugs.js') + '\nthis.DEFAULT_MEDS = DEFAULT_MEDS;', dctx);
    Object.keys(dctx.DEFAULT_MEDS || {}).forEach(k => drugKeys.add(k));
  }
  const chronicIds = new Set();
  if (exists('chronic-meds-data.js')) {
    const cctx = {};
    vm.runInNewContext(readText('chronic-meds-data.js') + '\nthis.CHRONIC_MEDS_DB = CHRONIC_MEDS_DB;', cctx);
    (cctx.CHRONIC_MEDS_DB || []).forEach(m => chronicIds.add(m.id));
  }
  const cats = new Set((ctx.BRANDS_CATEGORIES || []).map(c => c.id));
  const forms = new Set(Object.keys(ctx.BRAND_FORM_META || {}));
  const seenIds = new Set();
  const seenGroups = new Set();
  let linkedDose = 0;
  let linkedChronic = 0;
  if (!Array.isArray(ctx.BRANDS_DB) || ctx.BRANDS_DB.length < 50) {
    fail(`brands.js expected >= 50 entries, got ${(ctx.BRANDS_DB || []).length}`);
  }
  for (const b of ctx.BRANDS_DB || []) {
    for (const f of ['id', 'cat', 'brandAr', 'brandEn', 'genericAr', 'genericEn', 'strength', 'form', 'formId', 'groupKey', 'note', 'ref']) {
      if (!b[f]) fail(`brands.js [${b.id || '?'}] missing required field: ${f}`);
    }
    if (seenIds.has(b.id)) fail(`brands.js duplicate id: ${b.id}`);
    seenIds.add(b.id);
    if (seenGroups.has(b.groupKey)) fail(`brands.js duplicate groupKey: ${b.groupKey}`);
    seenGroups.add(b.groupKey);
    if (!cats.has(b.cat)) fail(`brands.js [${b.id}] invalid cat: ${b.cat}`);
    if (!forms.has(b.formId)) fail(`brands.js [${b.id}] invalid formId: ${b.formId}`);
    if (!Array.isArray(b.equivalents) || b.equivalents.length === 0) {
      fail(`brands.js [${b.id}] equivalents array is empty`);
    }
    if (b.drugId) {
      if (!drugKeys.has(b.drugId)) fail(`brands.js [${b.id}] unknown drugId: ${b.drugId}`);
      else linkedDose++;
    }
    if (b.chronicRefId) {
      if (!chronicIds.has(b.chronicRefId)) fail(`brands.js [${b.id}] unknown chronicRefId: ${b.chronicRefId}`);
      else linkedChronic++;
    }
  }
  ok(`brands.js integrity validated (${ctx.BRANDS_DB.length} brands, ${linkedDose} linked to drugs.js, ${linkedChronic} linked to organizer)`);
}

// 8. Image asset weight guard (max 250 KB per image)
const maxBytes = 250 * 1024;
for (const entry of fs.readdirSync(ROOT)) {
  if (/\.(png|jpe?g|webp)$/i.test(entry)) {
    const size = fs.statSync(path.join(ROOT, entry)).size;
    if (size > maxBytes) {
      fail(`Image ${entry} is ${(size / 1024).toFixed(1)} KB (exceeds 250 KB limit)`);
    } else {
      ok(`Image size OK: ${entry} (${(size / 1024).toFixed(1)} KB)`);
    }
  }
}

console.log(`\nSummary: ${errors.length} error(s), ${warnings.length} warning(s).`);
if (errors.length > 0) process.exit(1);
