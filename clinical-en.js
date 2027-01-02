/* =========================================================================
 * PharmaVision 3.0 — Offline Clinical Localization Overlay (English)
 * Phase 3a: Dynamic clinical alerts, radar interactions, drug counseling,
 * pregnancy/lactation safety, chronic med schedules, brand notes & Rx Card.
 *
 * Original Arabic source databases (drugs.js, interactions.js, brands.js,
 * chronic-meds-data.js, pharmacy-lab-data.js) remain 100% untouched.
 * Falls back safely to Arabic whenever a key is absent or pv_ui_lang !== 'en'.
 * ========================================================================= */

const CLINICAL_EN = {
  // ---------------- 1) RADAR DRUGS (43 entries) ----------------
  radarDrugs: {
    warfarin: 'Warfarin (Anticoagulant)',
    apixaban: 'Apixaban (DOAC)',
    clopidogrel: 'Clopidogrel',
    simvastatin: 'Simvastatin',
    atorvastatin: 'Atorvastatin',
    amiodarone: 'Amiodarone',
    nitrates: 'Nitroglycerin (Nitrates)',
    sildenafil: 'Sildenafil',
    paracetamol: 'Paracetamol (Acetaminophen)',
    ibuprofen: 'Ibuprofen',
    diclofenac: 'Diclofenac',
    aspirin: 'Aspirin (ASA)',
    amoxicillin: 'Amoxicillin',
    cipro: 'Ciprofloxacin',
    doxycycline: 'Doxycycline',
    azithro: 'Azithromycin',
    clarithro: 'Clarithromycin',
    metronidazole: 'Metronidazole',
    fluconazole: 'Fluconazole',
    omeprazole: 'Omeprazole (PPI)',
    pantoprazole: 'Pantoprazole (PPI)',
    antacids: 'Antacids',
    calcium: 'Calcium / Iron',
    levothyroxine: 'Levothyroxine (Thyroid)',
    acei: 'Lisinopril / Captopril (ACEi)',
    losartan: 'Losartan / Valsartan (ARB)',
    amlodipine: 'Amlodipine',
    furosemide: 'Furosemide (Diuretic)',
    spironolactone: 'Spironolactone',
    potassium: 'Potassium Supplement',
    propranolol: 'Propranolol (Beta-Blocker)',
    bisoprolol: 'Bisoprolol (Beta-Blocker)',
    metformin: 'Metformin',
    glimepiride: 'Glimepiride',
    insulin: 'Insulin',
    contrast: 'Iodinated Contrast Dye',
    alcohol: 'Alcohol (Ethanol)',
    fluoxetine: 'Fluoxetine (SSRI)',
    desvenlafaxine: 'Desvenlafaxine (SNRI)',
    quetiapine: 'Quetiapine',
    pregabalin: 'Pregabalin (Neuropathic Pain)',
    domperidone: 'Domperidone',
    mefenamic: 'Mefenamic Acid (NSAID)'
  },

  // ---------------- 2) DRUG INTERACTIONS (76 sorted pair keys) ----------------
  interactions: {
    'ibuprofen|warfarin': {
      title: 'Major GI & systemic bleeding risk',
      desc: 'Combining warfarin with NSAIDs such as ibuprofen markedly increases gastrointestinal bleeding risk and gastric mucosal irritation.',
      safeAlt: 'Use paracetamol at moderate doses (≤ 2 g/day for repeated use) instead of ibuprofen, and monitor INR.',
      advice: 'Avoid ibuprofen with warfarin; consult the prescriber for a safer analgesic and monitor INR.'
    },
    'aspirin|warfarin': {
      title: 'Additive anticoagulation & bleeding risk',
      desc: 'Both agents impair hemostasis via complementary mechanisms, substantially increasing internal and gastrointestinal bleeding risk.',
      safeAlt: 'Use a single antithrombotic agent when appropriate; if dual therapy is clinically required, add a PPI for gastroprotection.',
      advice: 'Combine only under cardiology supervision with gastroprotection and close INR/bleeding monitoring.'
    },
    'aspirin|ibuprofen': {
      title: 'Gastric irritation & reduced cardioprotective aspirin effect',
      desc: 'Ibuprofen competes with aspirin at the platelet COX-1 binding site, potentially blunting cardioprotection and increasing GI ulcer risk.',
      safeAlt: 'Use paracetamol instead, or dose low-dose aspirin at least 30 minutes before or 8 hours after ibuprofen.',
      advice: 'If ibuprofen is necessary in a patient on low-dose aspirin (75–100 mg), separate the doses and consult the prescriber.'
    },
    'calcium|cipro': {
      title: 'Impaired antibiotic absorption (chelation)',
      desc: 'Calcium or iron binds ciprofloxacin in the GI tract forming an insoluble complex, risking antibiotic treatment failure.',
      safeAlt: 'Separate administration: take ciprofloxacin 2 hours before or 4–6 hours after calcium, iron, or dairy products.',
      advice: 'Strictly space ciprofloxacin 2 hours before or 4–6 hours after calcium/iron supplements or milk.'
    },
    'clopidogrel|omeprazole': {
      title: 'Reduced antiplatelet effect of clopidogrel',
      desc: 'Omeprazole inhibits hepatic CYP2C19, reducing conversion of clopidogrel to its active metabolite and lowering cardiovascular protection.',
      safeAlt: 'Switch omeprazole to pantoprazole (minimal CYP2C19 inhibition); timing separation does not prevent this interaction.',
      advice: 'Ask the prescriber to replace omeprazole with a safer PPI such as pantoprazole.'
    },
    'azithro|warfarin': {
      title: 'Possible INR elevation',
      desc: 'Azithromycin may potentiate warfarin effects in some patients, raising the risk of bruising and bleeding.',
      safeAlt: 'May be used when indicated with INR monitoring within 3–5 days of starting the antibiotic.',
      advice: 'Watch for unusual bleeding and check INR within a few days of initiating azithromycin.'
    },
    'azithro|simvastatin': {
      title: 'Mildly increased muscle toxicity risk',
      desc: 'Concurrent use may slightly elevate simvastatin exposure in susceptible patients, increasing myalgia or weakness risk.',
      safeAlt: 'Azithromycin interacts far less than clarithromycin; monitor for unexplained muscle pain or dark urine.',
      advice: 'Report any unexplained muscle pain, tenderness, or dark-colored urine promptly.'
    },
    'paracetamol|warfarin': {
      title: 'INR elevation with repeated high doses',
      desc: 'Regular high-dose paracetamol (> 2 g/day) for several consecutive days can potentiate warfarin anticoagulation.',
      safeAlt: 'Paracetamol remains the preferred analgesic at short-term doses ≤ 2 g/day, with INR monitoring if used regularly.',
      advice: 'Occasional low doses are generally safe; monitor INR if taken regularly for several days.'
    },
    'nitrates|sildenafil': {
      title: 'Severe, life-threatening hypotension',
      desc: 'Both drugs dilate blood vessels via the nitric oxide / cGMP pathway, causing profound and potentially fatal blood pressure drops.',
      safeAlt: 'Strictly contraindicated; avoid all nitrates within 24 hours of sildenafil and consult cardiology for safe alternatives.',
      advice: 'Never combine; do not administer any nitrate within at least 24 hours of sildenafil use.'
    },
    'acei|ibuprofen': {
      title: 'Blunted antihypertensive effect & acute kidney injury risk',
      desc: 'NSAIDs such as ibuprofen reduce renal blood flow and counteract ACE inhibitors (e.g., lisinopril, enalapril), especially with dehydration or diuretics.',
      safeAlt: 'Use paracetamol as a safer analgesic/antipyretic with minimal effect on blood pressure or renal function.',
      advice: 'Avoid NSAIDs whenever possible with ACE inhibitors; discuss paracetamol with the clinician or pharmacist.'
    },
    'calcium|levothyroxine': {
      title: 'Reduced levothyroxine absorption',
      desc: 'Calcium and iron bind levothyroxine in the gut and reduce absorption, leading to suboptimal thyroid control.',
      safeAlt: 'Separate by at least 4 hours (levothyroxine fasting in the morning; calcium/iron after lunch or dinner).',
      advice: 'Maintain at least a 4-hour gap between levothyroxine and calcium or iron supplements.'
    },
    'calcium|doxycycline': {
      title: 'Reduced doxycycline absorption (chelation)',
      desc: 'Calcium, iron, dairy products, and antacids form unabsorbed chelates with doxycycline, diminishing antimicrobial efficacy.',
      safeAlt: 'Separate doxycycline from dairy, calcium, or iron supplements by at least 2–3 hours.',
      advice: 'Leave a 2–3 hour interval between doxycycline and milk, calcium, or iron products.'
    },
    'cipro|metformin': {
      title: 'Blood glucose dysregulation (hypo/hyperglycemia)',
      desc: 'Fluoroquinolones such as ciprofloxacin may trigger significant swings in blood glucose, especially in patients with diabetes.',
      safeAlt: 'Consider a non-fluoroquinolone antibiotic when clinically appropriate, or monitor blood glucose closely daily.',
      advice: 'Monitor blood glucose regularly throughout the antibiotic course and watch for hypoglycemia symptoms.'
    },
    'diclofenac|ibuprofen': {
      title: 'Duplicate NSAID therapy & GI ulcer/bleeding risk',
      desc: 'Both are systemic NSAIDs; combining them adds no meaningful analgesic benefit while doubling GI bleeding and renal injury risk.',
      safeAlt: 'Use a single NSAID only, or pair paracetamol with one NSAID when clinically needed under medical guidance.',
      advice: 'Stop duplicate therapy immediately — never combine two oral NSAIDs on the same day.'
    },
    'diclofenac|warfarin': {
      title: 'High GI & systemic bleeding risk',
      desc: 'Diclofenac weakens gastric protection and transiently impairs platelet aggregation, sharply raising bleeding risk with warfarin.',
      safeAlt: 'Paracetamol at moderate doses (≤ 2 g/day for repeated use), or consult the prescriber for a topical/alternative option with INR checks.',
      advice: 'Avoid oral diclofenac with warfarin and watch for melena (black stools) or unexplained bruising.'
    },
    'aspirin|diclofenac': {
      title: 'Gastric irritation & increased GI bleeding risk',
      desc: 'Combining aspirin and diclofenac substantially raises the risk of peptic ulceration and GI hemorrhage compared with either alone.',
      safeAlt: 'Use paracetamol for routine pain, or add a PPI if concurrent use is medically unavoidable.',
      advice: 'Avoid repeated diclofenac use alongside aspirin without physician review and gastroprotection.'
    },
    'acei|diclofenac': {
      title: 'Blunted antihypertensive effect & acute kidney injury risk',
      desc: 'Diclofenac constricts the afferent renal arteriole and counteracts ACE inhibitors, elevating blood pressure and stressing the kidneys.',
      safeAlt: 'Paracetamol is the preferred first-line option without affecting blood pressure or renal perfusion.',
      advice: 'Avoid NSAIDs with ACE inhibitors, particularly during diarrhea, dehydration, or in older adults.'
    },
    'ibuprofen|losartan': {
      title: 'Reduced losartan efficacy & renal strain',
      desc: 'NSAIDs such as ibuprofen may blunt ARB efficacy and heighten the risk of worsening renal function.',
      safeAlt: 'Use paracetamol for analgesia; monitor BP and renal function if short-term NSAID therapy is unavoidable.',
      advice: 'Avoid chronic ibuprofen with ARBs and consult a pharmacist for safer alternatives.'
    },
    'furosemide|ibuprofen': {
      title: 'Attenuated diuresis & fluid retention',
      desc: 'Ibuprofen inhibits renal prostaglandins needed for furosemide action, lowering diuresis and increasing “triple whammy” renal risk with ACEi/ARB.',
      safeAlt: 'Use paracetamol instead; monitor urine output, leg swelling, and renal function if an NSAID is required.',
      advice: 'Avoid NSAIDs with loop diuretics whenever possible, especially in heart failure or CKD.'
    },
    'clarithro|simvastatin': {
      title: 'Severe myopathy & rhabdomyolysis risk',
      desc: 'Clarithromycin strongly inhibits CYP3A4, causing dramatic increases in simvastatin levels and risking rhabdomyolysis.',
      safeAlt: 'Switch clarithromycin to azithromycin if appropriate, or temporarily hold simvastatin during clarithromycin therapy.',
      advice: 'Contraindicated combination — contact the prescriber promptly to adjust the antibiotic or hold the statin.'
    },
    'amlodipine|clarithro': {
      title: 'Hypotension & peripheral edema risk',
      desc: 'Clarithromycin inhibits CYP3A4 metabolism of amlodipine, elevating plasma levels and risking dizziness or severe hypotension in older adults.',
      safeAlt: 'Consider switching to azithromycin when clinically appropriate, or monitor BP daily during therapy.',
      advice: 'Watch for hypotension symptoms (dizziness, fainting, fatigue) and consult the prescriber.'
    },
    'metronidazole|warfarin': {
      title: 'Marked INR elevation & bleeding risk',
      desc: 'Metronidazole inhibits CYP2C9 metabolism of warfarin, significantly increasing INR and hemorrhage risk.',
      safeAlt: 'Select an alternative non-CYP2C9-inhibiting antibiotic if possible, or reduce warfarin dose with close INR monitoring during and 1 week after therapy.',
      advice: 'Notify the prescriber before combining; early and repeated INR monitoring is required.'
    },
    'fluconazole|warfarin': {
      title: 'Major warfarin potentiation & severe bleeding risk',
      desc: 'Fluconazole potently inhibits CYP2C9, delaying warfarin clearance and causing sharp INR spikes even after a single dose.',
      safeAlt: 'Use topical antifungals (clotrimazole/nystatin) for superficial infections, or closely adjust warfarin with INR checks.',
      advice: 'Avoid self-medication with oral fluconazole on warfarin; consult the prescriber for alternatives or INR planning.'
    },
    'antacids|cipro': {
      title: 'Blocked ciprofloxacin absorption & treatment failure',
      desc: 'Aluminum and magnesium salts in antacids bind ciprofloxacin in the stomach, forming unabsorbable complexes.',
      safeAlt: 'Take ciprofloxacin at least 2 hours before or 6 hours after antacids, or choose a non-interacting antibiotic.',
      advice: 'Strict timing separation is essential to preserve antibiotic efficacy.'
    },
    'antacids|doxycycline': {
      title: 'Impaired doxycycline absorption',
      desc: 'Antacid cations chelate doxycycline, decreasing blood concentrations and risking treatment failure.',
      safeAlt: 'Space doxycycline and antacids at least 2–3 hours apart.',
      advice: 'Do not take doxycycline and antacids (e.g., Maalox/Gaviscon) at the same time.'
    },
    'antacids|levothyroxine': {
      title: 'Markedly reduced thyroid hormone absorption',
      desc: 'Aluminum, magnesium, and calcium ions bind levothyroxine in the GI tract, impairing thyroid control.',
      safeAlt: 'Take levothyroxine fasting in the morning and wait at least 4 hours before antacids.',
      advice: 'Maintain at least a 4-hour gap and keep levothyroxine timing consistent daily.'
    },
    'levothyroxine|omeprazole': {
      title: 'Possible mild reduction in levothyroxine absorption',
      desc: 'Reduced gastric acidity from chronic omeprazole may slightly lower levothyroxine absorption in some patients.',
      safeAlt: 'Co-administration is acceptable; keep dosing times consistent (ideally 4 hours apart) and monitor TSH when starting or stopping PPI.',
      advice: 'Minor interaction that does not require discontinuation; recheck TSH during prolonged PPI therapy.'
    },
    'fluconazole|omeprazole': {
      title: 'Possible mild increase in omeprazole levels',
      desc: 'Fluconazole mildly inhibits CYP2C19, modestly raising omeprazole exposure (usually clinically minor with short courses).',
      safeAlt: 'Generally safe for short-term use; prefer pantoprazole during high-dose or prolonged therapy.',
      advice: 'Minor interaction; no special action needed for single-dose fluconazole unless adverse effects appear.'
    },
    'antacids|paracetamol': {
      title: 'Slightly delayed paracetamol onset',
      desc: 'Antacids may slow gastric emptying, modestly delaying peak paracetamol levels without lowering total absorption or safety.',
      safeAlt: 'Safe to co-administer; separate by ~1 hour if faster pain relief is desired.',
      advice: 'Minor, non-serious interaction; may be taken together or spaced by 1 hour for faster onset.'
    },
    'acei|spironolactone': {
      title: 'Severe hyperkalemia risk',
      desc: 'Both lisinopril/ACEi and spironolactone decrease renal potassium excretion, risking life-threatening arrhythmias.',
      safeAlt: 'Monitor serum K+ and renal function regularly and avoid potassium supplements/salt substitutes; furosemide may be an alternative.',
      advice: 'Combine only under close medical supervision with periodic K+ and creatinine checks.'
    },
    'amlodipine|simvastatin': {
      title: 'Increased myalgia & myopathy risk',
      desc: 'Amlodipine moderately inhibits CYP3A4, raising simvastatin levels and increasing the risk of muscle pain or injury.',
      safeAlt: 'Limit simvastatin to max 20 mg/day with amlodipine (FDA/BNF), or switch to atorvastatin/rosuvastatin.',
      advice: 'Confirm simvastatin does not exceed 20 mg/day and report unusual muscle pain promptly.'
    },
    'cipro|glimepiride': {
      title: 'Severe & prolonged hypoglycemia risk',
      desc: 'Ciprofloxacin can significantly heighten hypoglycemia risk with sulfonylureas (e.g., glimepiride), potentially requiring emergency care.',
      safeAlt: 'Use a non-fluoroquinolone antibiotic when suitable, or monitor blood glucose closely with rapid-acting sugar on hand.',
      advice: 'Watch for sweating, tremor, dizziness, or confusion and test blood glucose regularly throughout treatment.'
    },
    'insulin|propranolol': {
      title: 'Masked hypoglycemia warning symptoms',
      desc: 'Propranolol (non-selective beta-blocker) masks tachycardia and tremor during hypoglycemia (sweating usually persists) and may delay recovery.',
      safeAlt: 'Discuss switching to a cardioselective β1-blocker (e.g., bisoprolol) if appropriate, alongside frequent glucose checks.',
      advice: 'Do not rely on palpitations to detect low blood sugar; monitor sweating and check glucose regularly.'
    },
    'amiodarone|warfarin': {
      title: 'Severe, prolonged INR elevation',
      desc: 'Amiodarone potently inhibits CYP2C9 clearance of warfarin; effects may persist for weeks, greatly raising bleeding risk.',
      safeAlt: 'Empirically lower warfarin dose by 30–50% under clinician guidance with weekly INR monitoring upon starting or adjusting amiodarone.',
      advice: 'Never start or stop amiodarone with warfarin without an early INR monitoring plan.'
    },
    'amiodarone|simvastatin': {
      title: 'Myositis & rhabdomyolysis risk with amiodarone',
      desc: 'Amiodarone substantially increases simvastatin plasma levels, elevating the risk of severe muscle injury (rhabdomyolysis).',
      safeAlt: 'Do not exceed simvastatin 20 mg/day with amiodarone (FDA/BNF), or switch to pravastatin/rosuvastatin.',
      advice: 'Verify the statin dose with cardiology and seek immediate care for muscle pain or dark urine.'
    },
    'atorvastatin|clarithro': {
      title: 'Elevated atorvastatin & muscle toxicity risk',
      desc: 'Clarithromycin inhibits CYP3A4 metabolism of atorvastatin, raising blood levels and myopathy risk.',
      safeAlt: 'Switch clarithromycin to azithromycin if appropriate, or temporarily hold atorvastatin per prescriber.',
      advice: 'Notify the prescriber before taking clarithromycin if on moderate- or high-dose atorvastatin.'
    },
    'contrast|metformin': {
      title: 'Lactic acidosis risk with iodinated contrast',
      desc: 'CT/angiography iodinated contrast may cause transient acute kidney injury, causing metformin accumulation and lactic acidosis.',
      safeAlt: 'Temporarily hold metformin before the procedure (especially with reduced eGFR) and restart after 48 hours once renal function is confirmed stable.',
      advice: 'Inform the radiology team that you take metformin/Glucophage before any contrast imaging.'
    },
    'alcohol|metformin': {
      title: 'Lactic acidosis & hypoglycemia risk',
      desc: 'Alcohol enhances lactate accumulation and impairs hepatic gluconeogenesis, raising lactic acidosis and hypoglycemia risk.',
      safeAlt: 'Avoid alcohol completely during metformin therapy and maintain regular meals.',
      advice: 'Complete alcohol avoidance helps prevent life-threatening metabolic emergencies.'
    },
    'losartan|spironolactone': {
      title: 'Severe hyperkalemia risk (ARB + spironolactone)',
      desc: 'Both losartan (ARB) and spironolactone promote renal potassium retention, risking arrhythmias particularly in older adults.',
      safeAlt: 'Monitor serum K+ and creatinine closely and avoid potassium salt substitutes; consider furosemide if indicated.',
      advice: 'Combine only under medical supervision with periodic serum K+ and renal panel checks.'
    },
    'acei|potassium': {
      title: 'Dangerous hyperkalemia with ACE inhibitors',
      desc: 'ACE inhibitors reduce potassium excretion; adding potassium supplements can provoke dangerous cardiac arrhythmias.',
      safeAlt: 'Avoid potassium supplements and KCl salt substitutes unless documented hypokalemia is confirmed by labs.',
      advice: 'Consult the prescriber before taking any potassium supplement or salt substitute.'
    },
    'potassium|spironolactone': {
      title: 'Dangerous serum potassium accumulation',
      desc: 'Spironolactone is a potassium-sparing diuretic; co-administration with potassium supplements greatly raises severe hyperkalemia risk.',
      safeAlt: 'Stop OTC potassium supplements/salt substitutes unless tightly supervised with lab K+ tracking.',
      advice: 'Avoid combining Aldactone with potassium tablets or effervescents without physician oversight.'
    },
    'diclofenac|losartan': {
      title: 'Reduced losartan efficacy & acute kidney injury risk',
      desc: 'Diclofenac reduces renal perfusion and opposes ARB action, raising blood pressure and straining kidney function.',
      safeAlt: 'Use paracetamol for mild-to-moderate pain without affecting BP or renal function.',
      advice: 'Avoid oral Voltaren/Cataflam with ARBs, especially during dehydration or in older adults.'
    },
    'diclofenac|furosemide': {
      title: 'Reduced diuretic effect & fluid retention',
      desc: 'Diclofenac blunts furosemide renal activity, decreasing urine output and increasing edema and kidney stress.',
      safeAlt: 'Use paracetamol as a safer analgesic; monitor ankle swelling, weight, and renal function if unavoidable.',
      advice: 'Avoid oral NSAIDs with furosemide whenever possible, especially in heart or kidney disease.'
    },
    'aspirin|clopidogrel': {
      title: 'Doubled GI bleeding risk (dual antiplatelet)',
      desc: 'Dual antiplatelet therapy markedly increases GI and systemic bleeding risk and should be restricted to specific cardiac indications (e.g., post-stent).',
      safeAlt: 'Add safe gastroprotection with pantoprazole (NOT omeprazole) when prescribed by cardiology.',
      advice: 'Use only when prescribed by a cardiologist; monitor for black stools or unusual bleeding.'
    },
    'apixaban|ibuprofen': {
      title: 'Severe bleeding risk with oral anticoagulant (apixaban)',
      desc: 'Ibuprofen greatly increases GI and systemic bleeding risk when combined with DOACs such as apixaban or rivaroxaban.',
      safeAlt: 'Use paracetamol as first-line analgesia; consult the prescriber for chronic joint/inflammatory pain.',
      advice: 'Avoid ibuprofen and diclofenac completely with Eliquis or Xarelto unless approved by the prescriber.'
    },
    'apixaban|aspirin': {
      title: 'Markedly elevated internal bleeding risk',
      desc: 'Adding aspirin to apixaban substantially raises GI and intracranial bleeding risk without a clear cardiac indication.',
      safeAlt: 'Use a single antithrombotic per cardiology assessment, or add a PPI if short-term dual therapy is essential.',
      advice: 'Do not self-add aspirin on apixaban — confirm with cardiology before combining.'
    },
    'glimepiride|insulin': {
      title: 'Increased recurrent hypoglycemia risk',
      desc: 'Combining a sulfonylurea (glimepiride) with insulin heightens hypoglycemia risk, especially overnight and in older adults.',
      safeAlt: 'Review doses with the clinician or consider lower-hypoglycemia alternatives (e.g., metformin, DPP-4i, or SGLT2i).',
      advice: 'Monitor blood glucose regularly and keep a fast-acting sugar source (juice/dates) readily available.'
    },
    'glimepiride|metformin': {
      title: 'Mild hypoglycemia risk if meals are delayed',
      desc: 'A common and effective diabetes combination, though mild hypoglycemia may occur in older adults when meals are delayed or skipped.',
      safeAlt: 'Clinically recommended combination; maintain regular meal timing (glimepiride before breakfast, metformin after meals).',
      advice: 'Minor, manageable interaction — keep meals regular and recognize sweating, tremor, or dizziness.'
    },
    'clarithro|warfarin': {
      title: 'Sharp INR spike & major bleeding risk',
      desc: 'Clarithromycin inhibits hepatic warfarin metabolism and alters vitamin K-producing gut flora, greatly increasing bleeding risk.',
      safeAlt: 'Choose a less-interacting antibiotic per prescriber, or reduce warfarin dose with INR check within 3–5 days.',
      advice: 'Alert the prescriber before dispensing clarithromycin with warfarin and watch for bruising/bleeding.'
    },
    'cipro|warfarin': {
      title: 'Significant INR elevation with fluoroquinolones',
      desc: 'Ciprofloxacin (and levofloxacin) markedly potentiates warfarin via metabolic inhibition and gut flora disruption.',
      safeAlt: 'Select a non-fluoroquinolone alternative if possible, or perform early and repeated INR monitoring.',
      advice: 'Do not use without early INR follow-up and patient counseling on bleeding/black stools.'
    },
    'clopidogrel|warfarin': {
      title: 'Severe bleeding risk (anticoagulant + antiplatelet)',
      desc: 'Combining warfarin with clopidogrel substantially increases GI and intracranial hemorrhage compared with either alone.',
      safeAlt: 'Restrict to defined cardiac/stent indications under cardiology oversight with pantoprazole gastroprotection and INR monitoring.',
      advice: 'Avoid casual co-prescription; confirm exact prescribed duration and watch for bleeding.'
    },
    'omeprazole|warfarin': {
      title: 'Mild-to-moderate INR elevation risk',
      desc: 'Omeprazole (and esomeprazole) inhibits CYP2C19 involved in warfarin clearance, potentially raising INR in some patients.',
      safeAlt: 'Use pantoprazole as a lower-interaction alternative, or monitor INR when starting or stopping omeprazole.',
      advice: 'Check INR when adding, adjusting, or discontinuing omeprazole.'
    },
    'simvastatin|warfarin': {
      title: 'Potential INR elevation',
      desc: 'Simvastatin may mildly compete with or slow warfarin metabolism, increasing INR when started or up-titrated.',
      safeAlt: 'Co-administration is acceptable; recheck INR 1–2 weeks after initiating or changing simvastatin dose.',
      advice: 'Moderate interaction manageable via routine INR monitoring.'
    },
    'clarithro|clopidogrel': {
      title: 'Reduced clopidogrel activation & arterial protection',
      desc: 'Clarithromycin inhibits CYP3A4 involved in bioactivating clopidogrel, potentially weakening its antiplatelet protection.',
      safeAlt: 'Prefer azithromycin or another non-CYP3A4-inhibiting antibiotic in coordination with the prescriber.',
      advice: 'Consult the prescriber for an alternative antibiotic, especially after recent coronary stenting.'
    },
    'clopidogrel|ibuprofen': {
      title: 'High GI bleeding risk',
      desc: 'Combining clopidogrel with ibuprofen markedly doubles peptic ulcer and serious GI bleeding risk.',
      safeAlt: 'Use paracetamol as a safe analgesic; if NSAID is unavoidable, add pantoprazole (NOT omeprazole).',
      advice: 'Avoid ibuprofen with Plavix and advise reporting stomach pain or black stools immediately.'
    },
    'clopidogrel|diclofenac': {
      title: 'High GI bleeding risk with diclofenac',
      desc: 'Diclofenac (Voltaren/Cataflam) sharply increases GI bleeding risk when combined with clopidogrel.',
      safeAlt: 'Prefer paracetamol; avoid oral diclofenac unless strictly necessary with pantoprazole gastroprotection.',
      advice: 'Substitute with paracetamol when possible and monitor for signs of GI bleeding.'
    },
    'cipro|diclofenac': {
      title: 'Increased CNS excitation & seizure risk',
      desc: 'Combining NSAIDs (e.g., diclofenac) with fluoroquinolones may stimulate the CNS and lower the seizure threshold.',
      safeAlt: 'Use paracetamol during the antibiotic course, especially in patients with epilepsy or renal impairment.',
      advice: 'Avoid co-administration when possible; monitor for severe insomnia, tremor, or unusual dizziness.'
    },
    'cipro|levothyroxine': {
      title: 'Reduced levothyroxine absorption with ciprofloxacin',
      desc: 'Ciprofloxacin may bind or reduce GI absorption of levothyroxine, causing TSH fluctuations.',
      safeAlt: 'Separate dosing by at least 4 hours between levothyroxine and ciprofloxacin.',
      advice: 'Take thyroid hormone fasting in the morning and space the antibiotic by at least 4 hours.'
    },
    'antacids|azithro': {
      title: 'Reduced peak azithromycin absorption',
      desc: 'Aluminum- or magnesium-containing antacids reduce peak azithromycin serum levels by ~24% when taken simultaneously.',
      safeAlt: 'Separate doses by at least 2 hours before or after antacids (e.g., Maalox).',
      advice: 'Do not take azithromycin and antacids together to preserve peak therapeutic levels.'
    },
    'alcohol|metronidazole': {
      title: 'Disulfiram-like reaction (severe nausea & vomiting)',
      desc: 'Metronidazole blocks hepatic alcohol breakdown, accumulating acetaldehyde and causing flushing, severe vomiting, tachycardia, and hypotension.',
      safeAlt: 'Strictly abstain from alcohol and alcohol-containing products during treatment and for at least 48 hours after the last dose.',
      advice: 'Mandatory counseling when dispensing Flagyl/Amrizole: zero alcohol for 2 days after completing the course.'
    },
    'clarithro|glimepiride': {
      title: 'Severe hypoglycemia risk',
      desc: 'Clarithromycin inhibits sulfonylurea (glimepiride) clearance, increasing blood levels and risking severe prolonged hypoglycemia.',
      safeAlt: 'Switch to azithromycin when appropriate, or monitor glucose closely with fast-acting sugar ready.',
      advice: 'Watch for sweating, tremor, confusion, or dizziness and alert the prescriber if readings drop.'
    },
    'amiodarone|azithro': {
      title: 'QT prolongation & arrhythmia risk',
      desc: 'Both agents prolong the ECG QT interval, raising the risk of life-threatening ventricular arrhythmia (Torsades de Pointes).',
      safeAlt: 'Choose a non-QT-prolonging antibiotic (e.g., amoxicillin/cephalosporin depending on infection) with cardiology input.',
      advice: 'Avoid combining, especially with hypokalemia, hypomagnesemia, or structural heart disease.'
    },
    'amiodarone|clarithro': {
      title: 'Severe QT prolongation & elevated amiodarone levels',
      desc: 'Clarithromycin inhibits amiodarone metabolism (CYP3A4) and adds QT-prolonging effects, risking fatal arrhythmia.',
      safeAlt: 'Use a non-macrolide cardiac-safe antibiotic and avoid co-use unless tightly monitored with ECG under cardiology.',
      advice: 'Do not combine casually — request an alternative safe antibiotic immediately.'
    },
    'acei|losartan': {
      title: 'Dual RAAS blockade — renal failure & hyperkalemia risk',
      desc: 'Combining an ACE inhibitor with an ARB adds no extra cardiovascular benefit while raising hypotension, hyperkalemia, and AKI risk.',
      safeAlt: 'Use either an ACEi OR an ARB alone, adding amlodipine or a diuretic if further BP control is needed.',
      advice: 'Global guidelines (BNF/FDA/ESC) strongly recommend against combining ACEi and ARB.'
    },
    'losartan|potassium': {
      title: 'Hyperkalemia risk with ARBs (losartan/valsartan)',
      desc: 'ARBs reduce renal potassium excretion; adding potassium supplements or salt substitutes can elevate K+ to arrhythmic levels.',
      safeAlt: 'Avoid potassium supplements and salt substitutes unless documented hypokalemia is confirmed medically.',
      advice: 'Do not use potassium tablets/effervescents with Cozaar or Diovan without periodic K+ labs.'
    },
    'acei|furosemide': {
      title: 'First-dose hypotension & renal strain',
      desc: 'Initiating an ACE inhibitor on top of high-dose furosemide may cause pronounced hypotension (especially if dehydrated) and renal shifts.',
      safeAlt: 'Start with a low dose (often at bedtime) and monitor BP, renal function, and electrolytes.',
      advice: 'Advise rising slowly and reporting severe dizziness or reduced urine output.'
    },
    'bisoprolol|diclofenac': {
      title: 'Attenuated bisoprolol blood pressure control',
      desc: 'NSAIDs such as diclofenac can blunt the antihypertensive effect of beta-blockers and promote fluid retention.',
      safeAlt: 'Use paracetamol as a safer analgesic that does not oppose BP control or stress the kidneys.',
      advice: 'Avoid repeated or chronic diclofenac with Concor and monitor BP readings.'
    },
    'bisoprolol|insulin': {
      title: 'May mask tachycardia warning of hypoglycemia',
      desc: 'Bisoprolol (β1-selective) is safer than propranolol in diabetes, though it may still blunt palpitations as an early hypoglycemia sign (sweating typically remains).',
      safeAlt: 'Co-use is acceptable; counsel patients not to rely on heart rate alone and monitor glucose and sweating.',
      advice: 'Remind patients to carry fast-acting sugar and test glucose promptly for dizziness or sweating.'
    },
    'desvenlafaxine|fluoxetine': {
      title: 'Serotonin syndrome risk',
      desc: 'Combining an SSRI (fluoxetine) with an SNRI (desvenlafaxine) elevates serotonin syndrome and CNS toxicity risk.',
      safeAlt: 'Use monotherapy per psychiatric plan, respecting fluoxetine’s long half-life when cross-tapering.',
      advice: 'Avoid combining SSRI + SNRI; watch for agitation, tremor, diaphoresis, or fever and consult psychiatry.'
    },
    'domperidone|quetiapine': {
      title: 'QT prolongation & cardiac arrhythmia risk',
      desc: 'Both quetiapine and domperidone (Motilin) can prolong the QT interval, compounding serious arrhythmia risk.',
      safeAlt: 'Consult the prescriber for a non-QT-prolonging antiemetic suited to the clinical picture.',
      advice: 'Contraindicated combination — request a safer antiemetic especially with heart disease or electrolyte imbalance.'
    },
    'fluoxetine|mefenamic': {
      title: 'Increased GI bleeding risk (SSRI + NSAID)',
      desc: 'Platelet serotonin depletion from fluoxetine acts synergistically with mefenamic acid to elevate peptic ulcer and GI bleeding risk.',
      safeAlt: 'Switch to paracetamol when feasible, or add gastroprotection (e.g., pantoprazole) if unavoidable.',
      advice: 'Avoid repeated NSAID use with fluoxetine; watch for severe epigastric pain or dark stools.'
    },
    'desvenlafaxine|mefenamic': {
      title: 'Increased GI bleeding risk (SNRI + NSAID)',
      desc: 'Desvenlafaxine impairs platelet serotonin uptake, compounding GI bleeding risk when taken with NSAIDs like mefenamic acid.',
      safeAlt: 'Use paracetamol as a safer analgesic, or add a PPI under prescriber guidance if unavoidable.',
      advice: 'Avoid NSAIDs when feasible and monitor for GI bleeding or unexplained bruising.'
    },
    'aspirin|desvenlafaxine': {
      title: 'Increased bleeding risk (SNRI + aspirin)',
      desc: 'Combining desvenlafaxine and aspirin impairs platelet aggregation via complementary mechanisms, raising bleeding and bruising risk.',
      safeAlt: 'When cardioprotective aspirin is needed, consider adding a PPI (e.g., pantoprazole) for gastroprotection.',
      advice: 'Watch for bruising, gum bleeding, or black stools; never stop cardiac aspirin without prescriber approval.'
    },
    'desvenlafaxine|warfarin': {
      title: 'High severe bleeding risk (SNRI + warfarin)',
      desc: 'Platelet serotonin inhibition by desvenlafaxine alongside warfarin significantly increases GI and internal hemorrhage risk.',
      safeAlt: 'Consult the prescriber for safer alternatives, or maintain close INR monitoring with gastroprotection if required.',
      advice: 'Combine only under medical supervision with close INR follow-up and bleeding surveillance.'
    },
    'fluoxetine|quetiapine': {
      title: 'QT prolongation, sedation & elevated quetiapine risk',
      desc: 'Concurrent fluoxetine and quetiapine may increase QT prolongation, sedation, and quetiapine blood concentrations.',
      safeAlt: 'Monitor clinically for excessive drowsiness/dizziness and obtain ECG when cardiac risk factors are present.',
      advice: 'Watch for palpitations, dizziness, or excess sedation and consult psychiatry before dose changes.'
    },
    'pregabalin|quetiapine': {
      title: 'Additive CNS depression',
      desc: 'Combining pregabalin (Molain) with quetiapine amplifies severe drowsiness, dizziness, cognitive slowing, and fall risk.',
      safeAlt: 'Initiate at the lowest effective dose with close clinical follow-up and reassess need for dual therapy.',
      advice: 'Counsel against driving or operating hazardous machinery, especially at initiation or dose increases.'
    }
  },

  // ---------------- 3) DOSE CALCULATOR DRUGS (71 entries) ----------------
  drugs: {
    para120: {
      name: 'Paracetamol Syrup 120 mg/5 mL',
      note: 'Safe antipyretic/analgesic (15 mg/kg/dose). Give every 6 hours as needed, max 4 doses/24 hrs.',
      preg: 'Safe — first-line analgesic and antipyretic throughout all trimesters at the lowest effective dose for the shortest duration.',
      lact: 'Safe during breastfeeding; excreted in minimal amounts in breast milk with no harm to the infant.'
    },
    para160: {
      name: 'Paracetamol Syrup 160 mg/5 mL',
      note: 'Concentration 160 mg/5 mL — always verify bottle strength before measuring.',
      preg: 'Safe — first-line analgesic and antipyretic throughout pregnancy at the lowest effective dose for the shortest duration.',
      lact: 'Safe during breastfeeding; minimal excretion in breast milk.'
    },
    para250: {
      name: 'Paracetamol Concentrated Syrup 250 mg/5 mL',
      note: 'Often preferred for older children to reduce liquid volume. Do not exceed 4 doses (max 4,000 mg adults) per 24 hrs.',
      preg: 'Safe — first-line analgesic and antipyretic throughout pregnancy at the lowest effective dose for the shortest duration.',
      lact: 'Safe during breastfeeding; minimal excretion in breast milk.'
    },
    paraDrops: {
      name: 'Paracetamol Oral Drops 100 mg/1 mL',
      note: 'Concentrated infant drops — use only the supplied dropper accurately. Note: fever in infants < 3 months requires immediate medical evaluation.',
      preg: 'Generally safe (formulation intended for infants).',
      lact: 'Safe during breastfeeding.'
    },
    ibu100: {
      name: 'Ibuprofen Syrup 100 mg/5 mL',
      note: 'Give after food or milk to protect the stomach. Contraindicated under 6 months, severe dehydration, or chickenpox.',
      preg: 'Avoid in pregnancy; strictly contraindicated from 20 weeks onward and in the 3rd trimester (risk of premature ductus arteriosus closure and oligohydramnios).',
      trim: 'Contraindicated from week 20 & 3rd trimester (avoid throughout pregnancy)',
      lact: 'Safe during breastfeeding; transfers in negligible amounts and is a preferred analgesic for nursing mothers.'
    },
    ibu200: {
      name: 'Ibuprofen Concentrated Syrup 200 mg/5 mL',
      note: 'Double strength (200 mg/5 mL). Give after food; avoid in asthma exacerbation or dehydration.',
      preg: 'Avoid in pregnancy; strictly contraindicated from week 20 and in the 3rd trimester (fetal cardiac and renal risks).',
      trim: 'Contraindicated from week 20 & 3rd trimester (avoid throughout pregnancy)',
      lact: 'Safe during breastfeeding; negligible milk transfer.'
    },
    amox125: {
      name: 'Amoxicillin Suspension 125 mg/5 mL',
      note: 'Antibiotic (45 mg/kg/day divided q8h; higher doses may be prescribed for acute otitis media). Shake well and complete the full course.',
      preg: 'Generally safe across all trimesters when clinically indicated under medical supervision.',
      lact: 'Safe during breastfeeding; monitor infant only for rare mild diarrhea or oral thrush.',
      recon: 'Refrigerate (2–8°C) and use within 14 days after reconstitution (some brands state 7 days — check leaflet).'
    },
    amox250: {
      name: 'Amoxicillin Suspension 250 mg/5 mL',
      note: 'Shake well before each dose. Confirm no penicillin allergy prior to administration.',
      preg: 'Generally safe across all trimesters when clinically indicated under medical supervision.',
      lact: 'Safe during breastfeeding; excreted in very low levels.',
      recon: 'Refrigerate (2–8°C) and use within 14 days after reconstitution (some brands state 7 days — check leaflet).'
    },
    aug156: {
      name: 'Amoxicillin + Clavulanic Acid 156 mg/5 mL',
      note: 'Dosed on amoxicillin component (125 mg/5 mL). Give with food; refrigerate after mixing for 7 days.',
      preg: 'Generally safe by prescription (avoid only in preterm premature rupture of membranes — PPROM).',
      lact: 'Safe during breastfeeding; may occasionally cause mild loose stools in the infant.',
      recon: 'Refrigerate (2–8°C) and discard 7 days after reconstitution (check brand leaflet).'
    },
    aug312: {
      name: 'Amoxicillin + Clavulanic Acid 312 mg/5 mL',
      note: 'Dosed on amoxicillin component (250 mg/5 mL). Give at the start of a meal to reduce diarrhea and stomach upset.',
      preg: 'Generally safe by prescription (avoid in PPROM).',
      lact: 'Safe during breastfeeding; observe infant for mild diarrhea.',
      recon: 'Refrigerate (2–8°C) and discard 7 days after reconstitution (check brand leaflet).'
    },
    aug228: {
      name: 'Amoxicillin + Clavulanic Acid 228 mg/5 mL (q12h)',
      note: 'Dosed on amoxicillin component (200 mg/5 mL) every 12 hours. Refrigerate after reconstitution.',
      preg: 'Generally safe by prescription (avoid in PPROM).',
      lact: 'Safe during breastfeeding; observe infant for mild diarrhea.',
      recon: 'Refrigerate (2–8°C) and use within 7 days after reconstitution (some brands allow 10 days — check leaflet).'
    },
    aug457: {
      name: 'Amoxicillin + Clavulanic Acid 457 mg/5 mL (q12h)',
      note: 'Dosed on amoxicillin component (400 mg/5 mL) every 12 hours. Shake well and give with meals.',
      preg: 'Generally safe by prescription (avoid in PPROM).',
      lact: 'Safe during breastfeeding; observe infant for mild diarrhea.',
      recon: 'Refrigerate (2–8°C) and use within 7 days after reconstitution (some brands allow 10 days — check leaflet).'
    },
    aug600: {
      name: 'Amoxicillin + Clavulanic Acid ES 600 mg/5 mL',
      note: 'High-dose formulation (90 mg/kg/day q12h) for acute otitis media in children < 40 kg under physician supervision.',
      preg: 'Generally safe when prescribed (this strength is specifically intended for children < 40 kg).',
      lact: 'Safe during breastfeeding.',
      recon: 'Refrigerate (2–8°C) and use within 7 days (some approved leaflets permit up to 10 days — check leaflet).'
    },
    azith200: {
      name: 'Azithromycin Suspension 200 mg/5 mL',
      note: 'Standard dose 10 mg/kg once daily for 3 days (or 5-day half-dose taper from Day 2 per physician).',
      preg: 'Generally safe when clinically indicated (one of the safest macrolides in pregnancy).',
      lact: 'Safe during breastfeeding; excreted in small amounts — observe infant for mild GI upset.',
      recon: 'Store at moderate room temp (< 30°C) or refrigerate per brand; use within 10 days after mixing (some brands 5 days).'
    },
    cefix100: {
      name: 'Cefixime Suspension 100 mg/5 mL',
      note: '8 mg/kg once daily (or divided q12h per prescriber). Shake well before each dose.',
      preg: 'Generally safe when clinically indicated under medical supervision (pregnancy-compatible cephalosporin).',
      lact: 'Safe during breastfeeding; minimal milk transfer — observe for rare mild diarrhea.',
      recon: 'Store at room temperature or refrigerated; use within 14 days after reconstitution (check leaflet).'
    },
    cefdin125: {
      name: 'Cefdinir Suspension 125 mg/5 mL',
      note: '7 mg/kg q12h (or 14 mg/kg once daily). May cause harmless reddish stools when given with iron supplements.',
      preg: 'Generally safe when clinically indicated under medical supervision (compatible cephalosporin).',
      lact: 'Safe during breastfeeding; negligible milk levels — observe for mild diarrhea or oral thrush.',
      recon: 'Store tightly closed at room temp (15–25°C); use within 10 days after reconstitution (check leaflet).'
    },
    cefdin250: {
      name: 'Cefdinir Suspension 250 mg/5 mL',
      note: 'Separate from iron supplements and antacids by at least 2 hours.',
      preg: 'Generally safe when clinically indicated under medical supervision (compatible cephalosporin).',
      lact: 'Safe during breastfeeding; negligible milk levels — observe for mild diarrhea or oral thrush.',
      recon: 'Store tightly closed at room temp (15–25°C); use within 10 days after reconstitution (check leaflet).'
    },
    cefalex125: {
      name: 'Cephalexin Suspension 125 mg/5 mL',
      note: 'First-generation cephalosporin (25–50 mg/kg/day). Refrigerate after reconstitution.',
      preg: 'Generally safe in all trimesters when clinically indicated (widely studied cephalosporin in pregnancy).',
      lact: 'Safe during breastfeeding; minimal milk transfer — monitor for rare mild diarrhea.',
      recon: 'Refrigerate (2–8°C) and use within 14 days after reconstitution (check leaflet).'
    },
    cefalex250: {
      name: 'Cephalexin Suspension 250 mg/5 mL',
      note: 'Shake well before every dose and finish the full prescribed course.',
      preg: 'Generally safe in all trimesters when clinically indicated under medical supervision.',
      lact: 'Safe during breastfeeding; minimal milk transfer — monitor for rare mild diarrhea.',
      recon: 'Refrigerate (2–8°C) and use within 14 days after reconstitution (check leaflet).'
    },
    cefadrox250: {
      name: 'Cefadroxil Suspension 250 mg/5 mL',
      note: '30 mg/kg/day divided q12h. May be given with or without food.',
      preg: 'Generally safe when clinically indicated under medical supervision (1st-generation cephalosporin).',
      lact: 'Safe during breastfeeding; minimal milk transfer — monitor for rare mild diarrhea.',
      recon: 'Refrigerate tightly closed (2–8°C) and use within 14 days after mixing; avoid leaving out in warm climates.'
    },
    cefurox125: {
      name: 'Cefuroxime Suspension 125 mg/5 mL',
      note: 'Must be given with food or milk to improve absorption. Slightly bitter taste — do not mix with hot drinks.',
      preg: 'Generally safe when clinically indicated under medical supervision (compatible cephalosporin).',
      lact: 'Safe during breastfeeding; low milk transfer — monitor for mild diarrhea or thrush.',
      recon: 'Refrigerate (2–8°C) and use within 10 days after reconstitution with cool boiled water.'
    },
    cefurox250: {
      name: 'Cefuroxime Suspension 250 mg/5 mL',
      note: 'Give with food every 12 hours and refrigerate after reconstitution.',
      preg: 'Generally safe when clinically indicated under medical supervision.',
      lact: 'Safe during breastfeeding; low milk transfer — monitor for mild diarrhea or thrush.',
      recon: 'Refrigerate (2–8°C) and use within 10 days after reconstitution with cool boiled water.'
    },
    clarith125: {
      name: 'Clarithromycin Suspension 125 mg/5 mL',
      note: '7.5 mg/kg q12h. Do NOT refrigerate after mixing (keep at room temperature).',
      preg: 'Prefer safer alternatives when available (e.g., penicillins or azithromycin); consult the prescriber.',
      lact: 'Compatible with breastfeeding (very low milk transfer); observe infant for diarrhea or oral thrush.',
      recon: 'Store at room temperature (< 25°C) — do NOT refrigerate (cold thickens suspension); use within 14 days.'
    },
    clarith250: {
      name: 'Clarithromycin Suspension 250 mg/5 mL',
      note: 'Shake well before dosing and store at room temperature for up to 14 days after mixing.',
      preg: 'Prefer safer alternatives when available (e.g., penicillins or azithromycin); consult the prescriber.',
      lact: 'Compatible with breastfeeding (very low milk transfer); observe infant for diarrhea or oral thrush.',
      recon: 'Store at room temperature (< 25°C) — do NOT refrigerate; use within 14 days after mixing.'
    },
    metro125: {
      name: 'Metronidazole Suspension 125 mg/5 mL',
      note: '7.5 mg/kg q8h (higher doses may be prescribed for amebiasis). Give with or after food to reduce metallic taste.',
      preg: 'Use with caution by prescription only; avoid high doses especially in the 1st trimester unless benefit outweighs risk.',
      trim: 'Avoid high doses especially in the 1st trimester',
      lact: 'Enters breast milk and may impart a mild metallic taste; standard divided doses generally acceptable — avoid single high doses.',
      recon: 'Usually ready-to-use (no water needed); store at room temp (< 25–30°C) away from light (typically up to 30 days after opening).'
    },
    metro200: {
      name: 'Metronidazole Suspension 200 mg/5 mL',
      note: 'May harmlessly darken urine color during therapy.',
      preg: 'Use with caution by prescription only; avoid high doses especially in the 1st trimester.',
      trim: 'Avoid high doses especially in the 1st trimester',
      lact: 'Excreted noticeably into breast milk; use standard doses only under medical supervision and observe infant.',
      recon: 'Usually ready-to-use; store at room temp (< 25–30°C) away from light (typically up to 30 days after opening).'
    },
    erythro200: {
      name: 'Erythromycin Suspension 200 mg/5 mL',
      note: 'Common alternative for penicillin allergy. May cause mild stomach cramps — best given with food.',
      preg: 'Appropriate macrolide for penicillin-allergic pregnant patients under supervision (avoid estolate salt if alternatives exist; minor observational caution in 1st trimester).',
      lact: 'Generally compatible at standard doses; use cautiously and observe infant for diarrhea (rare theoretical hypertrophic pyloric stenosis warning in early infancy).',
      recon: 'Refrigerate (2–8°C) and use within 10 days after reconstitution (check leaflet).'
    },
    cotrim240: {
      name: 'Co-trimoxazole Suspension 240 mg/5 mL',
      note: 'Dosed on trimethoprim component (40 mg/5 mL). Strictly contraindicated in G6PD deficiency and infants < 2 months.',
      preg: 'Avoid in pregnancy — especially 1st trimester (folate antagonism) and late pregnancy (neonatal kernicterus risk); use only if no alternative exists.',
      trim: 'Avoid in 1st trimester and late pregnancy',
      lact: 'Acceptable for healthy full-term infants > 2 months; avoid in G6PD deficiency, jaundice, or premature infants.',
      recon: 'Usually ready-to-use; store at room temp (15–25°C) away from light and follow bottle opening/expiry date.'
    },
    cet5: {
      name: 'Cetirizine Syrup 5 mg/5 mL',
      note: 'Age-based antihistamine dosing. Best given in the evening as mild drowsiness may occur in some children.',
      preg: 'Generally safe when needed (a preferred 2nd-generation antihistamine; consult physician especially in 1st trimester).',
      lact: 'Generally safe at standard doses; observe infant only for rare mild drowsiness.'
    },
    lora5: {
      name: 'Loratadine Syrup 5 mg/5 mL',
      note: 'Non-drowsy antihistamine (5 mg for ages 2–5 yrs; 10 mg for ≥ 6 yrs).',
      preg: 'Generally safe when needed (one of the most well-studied and preferred antihistamines in pregnancy).',
      lact: 'Safe during breastfeeding; minimal milk transfer without infant sedation.'
    },
    deslo25: {
      name: 'Desloratadine Syrup 2.5 mg/5 mL',
      note: 'Second-generation non-drowsy antihistamine given once daily.',
      preg: 'Human pregnancy data are limited; prefer better-documented options such as loratadine or cetirizine.',
      lact: 'Generally compatible with breastfeeding; low milk transfer — monitor rarely for mild drowsiness.'
    },
    levo25: {
      name: 'Levocetirizine Syrup 2.5 mg/5 mL',
      note: 'Give once daily in the evening for allergic rhinitis and urticaria.',
      preg: 'Human pregnancy data are limited; prefer cetirizine or loratadine as first-line options.',
      lact: 'Generally compatible with breastfeeding; low milk transfer — monitor rarely for mild drowsiness.'
    },
    cpm2: {
      name: 'Chlorpheniramine Syrup 2 mg/5 mL',
      note: 'Sedating 1st-generation antihistamine. Not recommended for children under 2 years.',
      preg: 'Long history of use when needed, but causes sedation; non-sedating cetirizine or loratadine is generally preferred.',
      lact: 'Occasional small doses acceptable; high/prolonged use may sedate infant or reduce milk supply (avoid oral decongestant combos).'
    },
    salb2: {
      name: 'Salbutamol Syrup 2 mg/5 mL',
      note: 'Bronchodilator (0.1 mg/kg q8h; typical max < 12 yrs is 2 mg/dose). Note: inhaled therapy (MDI/spacer) is preferred over syrup.',
      preg: 'Inhaled salbutamol is first-line and safest in pregnancy; oral syrup only under supervision as systemic β-agonists may relax uterine smooth muscle near term.',
      trim: 'Caution near term (may relax uterine muscle)',
      lact: 'Generally compatible; inhalation remains preferred to minimize systemic exposure.'
    },
    pred15: {
      name: 'Prednisolone Syrup 15 mg/5 mL',
      note: 'Oral corticosteroid (1 mg/kg/day). Prescription only — give in the morning after food.',
      preg: 'Preferred systemic corticosteroid when medically required in pregnancy; use under medical supervision monitoring glucose and BP.',
      lact: 'Compatible with breastfeeding at doses up to 40 mg/day (very low milk transfer per BNF).'
    },
    pred5: {
      name: 'Prednisolone Syrup 5 mg/5 mL',
      note: 'Give in the morning after food; do not stop abruptly if used for > 2 weeks.',
      preg: 'Preferred systemic corticosteroid when medically required in pregnancy; monitor blood glucose and BP.',
      lact: 'Compatible with breastfeeding at doses up to 40 mg/day per BNF.'
    },
    ambrox15: {
      name: 'Ambroxol Syrup 15 mg/5 mL (Mucolytic)',
      note: 'Give after food with plenty of fluids. Not recommended for children under 2 years.',
      preg: 'Insufficient human data; product leaflets advise avoiding especially in the 1st trimester / first 28 weeks unless clearly needed.',
      trim: 'Avoid especially in 1st trimester (first 28 weeks)',
      lact: 'Excreted in breast milk with insufficient infant safety data; use only after physician evaluation.'
    },
    ivy35: {
      name: 'Ivy Leaf Cough Syrup 35 mg/5 mL',
      note: 'Herbal expectorant/cough soother (typical adult dose: 5 mL three times daily).',
      preg: 'Herbal extract lacking adequate human pregnancy safety studies; use only after consulting a physician or pharmacist.',
      lact: 'Insufficient human safety data during breastfeeding; consult a clinician prior to use.'
    },
    ondan4: {
      name: 'Ondansetron Syrup 4 mg/5 mL (Antiemetic)',
      note: 'Antiemetic (0.15 mg/kg). Give under supervision 20–30 minutes before starting ORS.',
      preg: 'Avoid in the 1st trimester (very small reported risk of oral clefts); reserve as 2nd-line for severe vomiting under close supervision.',
      trim: 'Avoid in the 1st trimester',
      lact: 'Limited human lactation data; use only when clearly needed under medical supervision.'
    },
    domp5: {
      name: 'Domperidone Suspension 5 mg/5 mL',
      note: 'Safety alert: EMA advises against use in children < 12 yrs or < 35 kg; contraindicated in QT prolongation or with QT-prolonging drugs. Give 15–30 min before meals for shortest duration.',
      preg: 'Limited human pregnancy data; use only when clearly necessary under supervision.',
      lact: 'Passes into breast milk in small quantities; use cautiously under supervision due to cardiac warnings.'
    },
    simeth40: {
      name: 'Simethicone Oral Drops 40 mg/1 mL (Gas/Colic)',
      note: 'Very safe for infant colic and gas; shake well and give after feeding or at bedtime.',
      preg: 'Safe in pregnancy (not absorbed from the GI tract into systemic circulation).',
      lact: 'Safe during breastfeeding (no systemic absorption).'
    },
    lactulose: {
      name: 'Lactulose Syrup 3.35 g/5 mL (Constipation)',
      note: 'Gentle osmotic laxative acting within 24–48 hrs. Ensure adequate fluid intake.',
      preg: 'Safe and preferred laxative in pregnancy due to minimal systemic absorption.',
      lact: 'Safe during breastfeeding; negligible systemic transfer expected.'
    },
    nitazox100: {
      name: 'Nitazoxanide Suspension 100 mg/5 mL',
      note: 'Give with food every 12 hours for 3 days for parasitic/viral diarrhea.',
      preg: 'Adequate controlled human studies are lacking despite reassuring animal data; use only if benefits outweigh potential risks.',
      lact: 'Limited lactation data (single-dose study showed low transfer); use cautiously especially with neonates/preterm infants.'
    },
    albend200: {
      name: 'Albendazole Suspension 200 mg/5 mL (Anthelmintic)',
      note: 'Usually single dose for intestinal worms (often repeated after 2 weeks for pinworms per physician).',
      preg: 'Contraindicated in pregnancy — especially 1st trimester and 1 month prior to conception (animal teratogenicity); restrict 2nd/3rd trimester to approved supervised programs.',
      trim: 'Contraindicated in 1st trimester (and 1 month preconception)',
      lact: 'Active metabolite enters milk minimally (~1.5%) with poor oral absorption; unlikely to harm older infants, use cautiously with neonates.'
    },
    zinc20: {
      name: 'Zinc Syrup 20 mg/5 mL (Diarrhea/Immunity)',
      note: 'WHO diarrhea adjunct: 10 mg daily for < 6 months, 20 mg daily for ≥ 6 months, for 10–14 days.',
      preg: 'Safe within recommended dietary or prescribed therapeutic doses; avoid excessive unindicated dosing.',
      lact: 'Safe during breastfeeding within recommended daily intake or prescription.'
    },
    zinc10: {
      name: 'Zinc Syrup 10 mg/5 mL',
      note: 'Give with food if mild nausea occurs.',
      preg: 'Safe within recommended dietary or prescribed therapeutic doses; avoid excessive unindicated dosing.',
      lact: 'Safe during breastfeeding within recommended daily intake or prescription.'
    },
    iron50: {
      name: 'Iron Syrup 50 mg/5 mL (Polymaltose)',
      note: 'Iron deficiency treatment (3 mg elemental iron/kg/day). Best given with vitamin C and 2 hrs away from milk/tea.',
      preg: 'Safe and clinically recommended to prevent or treat iron-deficiency anemia in pregnancy.',
      lact: 'Safe during breastfeeding; minimal effect on breast milk iron concentration.'
    },
    ironDrops50: {
      name: 'Iron Oral Drops 50 mg/1 mL',
      note: 'Infant iron drops — may harmlessly darken stools; wiping teeth after dosing helps prevent staining.',
      preg: 'Safe within prescribed dosing (formulation intended primarily for infants).',
      lact: 'Safe during breastfeeding.'
    },
    // -------- Topical / Non-Weight-Based Guides (23 entries) --------
    dermatix: {
      name: 'Dermatix Ultra Gel',
      note: 'Apply only to intact, fully healed skin after suture removal; avoid open wounds, mucous membranes, or eyes.',
      preg: 'Generally safe topically on intact skin due to negligible transdermal silicone absorption.',
      lact: 'Safe during breastfeeding; avoid breast/nipple area before nursing.',
      active: 'Cyclopentasiloxane + Vitamin C Ester (Silicone Gel)',
      indication: 'Flattens, softens, and reduces appearance, redness, and itching of surgical, burn, and injury scars.',
      usage: 'Clean and dry area; apply a very thin layer (pea-sized for a 15 cm scar) twice daily and let dry 1–2 min without rubbing.',
      duration: 'Typically at least 2–3 months; up to 6 months for older or thicker scars.'
    },
    contractubex: {
      name: 'Contractubex Gel',
      note: 'Use only after the wound has fully closed. Mild itching may occur normally as skin regenerates.',
      preg: 'Insufficient clinical pregnancy studies; use cautiously on small areas after consulting a physician.',
      lact: 'Limited lactation data; avoid breast/nipple area to prevent infant contact.',
      active: 'Allium Cepa Extract + Heparin + Allantoin',
      indication: 'Improves appearance of scars from wounds, burns, and surgery (alternative to silicone gel).',
      usage: 'Gently massage onto the scar 2–3 times daily until fully absorbed.',
      duration: 'Several weeks to months depending on scar age and size.'
    },
    fucidin: {
      name: 'Fucidin 2% Cream / Ointment',
      note: 'Cream (red stripe) suits face/moist lesions; ointment (orange stripe) suits dry lesions. Avoid overuse to prevent resistance.',
      preg: 'Generally safe topically when needed due to minimal systemic absorption of fusidic acid.',
      lact: 'Compatible with breastfeeding; avoid nipple application or wash gently before nursing.',
      active: 'Fusidic Acid 2% (Topical Antibiotic)',
      indication: 'Superficial bacterial skin infections such as impetigo, boils, and infected minor wounds.',
      usage: 'Apply a thin layer to the affected area 3 times daily (or twice daily if covered with dressing).',
      duration: '7 to 10 days.'
    },
    fucicort: {
      name: 'Fucicort Cream',
      note: 'Contains a potent corticosteroid — avoid prolonged facial use, diaper area in children, or skin-lightening misuse.',
      preg: 'Contains potent topical steroid (betamethasone); avoid prolonged or wide-area use — restrict to short, limited supervised courses.',
      lact: 'Avoid prolonged/large-area use; never apply to breast or nipple before feeding.',
      active: 'Fusidic Acid 2% + Betamethasone 0.1%',
      indication: 'Eczema and allergic dermatitis complicated by secondary bacterial infection.',
      usage: 'Apply a thin layer twice daily to the affected area only.',
      duration: 'Short course not exceeding 7–14 days under supervision.'
    },
    bactroban: {
      name: 'Bactroban / Mupirocin 2% Ointment',
      note: 'Re-evaluate clinically if no improvement is seen within 3–5 days.',
      preg: 'Generally safe topically when needed due to minimal systemic absorption.',
      lact: 'Compatible with breastfeeding; avoid nipple application or wash carefully before nursing.',
      active: 'Mupirocin 2%',
      indication: 'Impetigo, localized bacterial skin infections, and superficially infected wounds.',
      usage: 'Apply a thin layer to the affected area 3 times daily.',
      duration: '5 to 10 days.'
    },
    mebo: {
      name: 'MEBO Ointment',
      note: 'Gently wipe off previous residue before reapplying. Contraindicated in sesame allergy.',
      preg: 'Systematic human pregnancy data are limited; avoid wide-area use without guidance and rule out sesame allergy.',
      lact: 'Used topically including for nipple fissures — gently wipe excess before nursing; consult doctor for large burns.',
      active: 'Beta-sitosterol 0.25% (Sesame Oil & Beeswax)',
      indication: 'Superficial, 1st- and 2nd-degree burns, wounds, pressure ulcers, and cracked nipples.',
      usage: 'Apply a thin (1 mm) layer every 4–6 hours if uncovered, or every 12 hours under dressing.',
      duration: 'Until complete skin healing.'
    },
    bepanthen: {
      name: 'Bepanthen 5% Cream / Ointment',
      note: 'Blue tube cream suits daily/facial moisturizing; pink tube ointment protects baby skin and diaper rash.',
      preg: 'Generally safe topically in pregnancy due to low systemic absorption.',
      lact: 'Safe during breastfeeding and commonly used for sore nipples; gently wipe excess prior to nursing.',
      active: 'Dexpanthenol 5% (Provitamin B5)',
      indication: 'Dry/chapped skin moisturizing, diaper rash prevention/care, and gentle skin soothing.',
      usage: 'Apply gently once to several times daily (and at every diaper change for infants).',
      duration: 'Safe for daily use as needed.'
    },
    sudocrem: {
      name: 'Sudocrem Barrier Cream',
      note: 'For external use only; avoid eyes and mouth.',
      preg: 'Generally safe externally on intact or superficially irritated skin due to minimal absorption.',
      lact: 'Safe for external use away from the nipple and infant mouth.',
      active: 'Zinc Oxide 15.25% + Benzyl Alcohol + Lanolin',
      indication: 'Diaper rash and mild superficial skin irritation/redness.',
      usage: 'Apply a very thin layer on clean, dry skin and massage lightly until translucent.',
      duration: 'At every diaper change until redness resolves.'
    },
    daktacort: {
      name: 'Daktacort Cream',
      note: 'Check carton for storage (some brands require 2–8°C refrigeration, others < 25°C); avoid prolonged use due to hydrocortisone.',
      preg: 'Short-term, limited-area use only when needed; avoid prolonged or extensive application.',
      lact: 'Compatible for short courses on small areas; avoid breast/nipple application.',
      active: 'Miconazole 2% + Hydrocortisone 1%',
      indication: 'Fungal skin infections accompanied by marked redness/itching (e.g., skin folds, athlete’s foot).',
      usage: 'Apply a thin layer twice daily (morning and evening).',
      duration: 'Usually 7 days, then continue with a plain steroid-free antifungal.'
    },
    canesten: {
      name: 'Canesten 1% Cream',
      note: 'Keep the area thoroughly dry and complete the full duration to prevent recurrence.',
      preg: 'Generally safe topically and considered a preferred antifungal in pregnancy due to minimal absorption.',
      lact: 'Compatible with breastfeeding; avoid nipple application or infant contact with treated skin.',
      active: 'Clotrimazole 1% (Topical Antifungal)',
      indication: 'Dermatophytoses (tinea, athlete’s foot, intertrigo, and fungal rashes).',
      usage: 'Apply a thin layer 2–3 times daily with gentle massage.',
      duration: '2–4 weeks (continue 1 week past symptom resolution to prevent relapse).'
    },
    lamisil: {
      name: 'Lamisil 1% Cream',
      note: 'Wash hands after application and avoid eye contact.',
      preg: 'Human topical pregnancy data are limited; clotrimazole is preferred first-line unless benefit outweighs risk.',
      lact: 'Topical cream/gel is compatible per LactMed (unlike oral tablets); avoid chest/nipple area.',
      active: 'Terbinafine Hydrochloride 1%',
      indication: 'Athlete’s foot (tinea pedis), ringworm, and jock itch.',
      usage: 'Apply a thin layer once or twice daily to clean, dry skin.',
      duration: '1–2 weeks depending on infection site.'
    },
    hydrocort1: {
      name: 'Hydrocortisone 1% Cream',
      note: 'Do NOT apply to untreated fungal/bacterial infections or open wounds.',
      preg: 'Generally safe as a mild topical steroid for short-term, small-area use.',
      lact: 'Compatible for short courses; avoid breast or nipple before feeding.',
      active: 'Hydrocortisone 1% (Mild Topical Steroid)',
      indication: 'Mild itching, insect bites, minor allergic rashes, and mild eczema.',
      usage: 'Apply a thin layer once or twice daily.',
      duration: 'Max 7 days without medical consultation.'
    },
    voltarenGel: {
      name: 'Voltaren / Olfen Emulgel',
      note: 'Do not apply to open wounds; wash hands afterward. Contraindicated in 3rd trimester.',
      preg: 'Avoid in pregnancy and strictly contraindicated in the 3rd trimester (topical NSAIDs can be partially absorbed).',
      trim: 'Contraindicated in 3rd trimester (avoid throughout pregnancy)',
      lact: 'Generally acceptable topically away from the chest and infant contact.',
      active: 'Diclofenac Diethylamine 1% – 2.32%',
      indication: 'Relief of muscle/joint pain, sprains, and soft-tissue strains.',
      usage: 'Massage 2–4 g onto affected area 3–4 times daily (or twice daily for Forte 2.32%).',
      duration: 'Up to 2 weeks; seek medical review if no improvement after 7 days.'
    },
    calamine: {
      name: 'Calamine Lotion',
      note: 'For external use only; avoid open wounds and area around the eyes.',
      preg: 'Generally safe topically on intact skin to soothe itching during pregnancy.',
      lact: 'Safe externally; avoid breast/nipple region.',
      active: 'Calamine + Zinc Oxide',
      indication: 'Soothing itch and cooling skin in chickenpox, insect bites, and mild sunburn.',
      usage: 'Shake well and dab onto skin with clean cotton 3–4 times daily.',
      duration: 'As needed until itching subsides.'
    },
    betadine: {
      name: 'Betadine 10% Antiseptic Solution',
      note: 'Use cautiously in thyroid disease, infants, and pregnancy; avoid large skin areas or prolonged use.',
      preg: 'Avoid routine, repeated, wide-area, or mucosal use throughout pregnancy due to potential iodine absorption and fetal thyroid suppression.',
      trim: 'Avoid throughout pregnancy (especially repeated/large areas)',
      lact: 'Absorbed iodine enters milk and may cause transient infant hypothyroidism with repeated/wide use; avoid breast area and large wounds.',
      active: 'Povidone-Iodine 10%',
      indication: 'Disinfection of superficial cuts, grazes, and minor burns.',
      usage: 'Apply gently to affected area with sterile gauze or clean cotton.',
      duration: 'As needed during wound care.'
    },
    differin: {
      name: 'Differin 0.1% Gel',
      note: 'Avoid during pregnancy. Use gentle moisturizer + daytime sunscreen; keep away from eyes and mouth.',
      preg: 'Avoid during pregnancy (topical retinoid — precautionary advice recommends stopping during pregnancy).',
      trim: 'Contraindicated / avoid throughout pregnancy',
      lact: 'Very low skin absorption; if prescribed, avoid chest area and prevent infant contact with treated skin.',
      active: 'Adapalene 0.1% (Topical Retinoid)',
      indication: 'Mild-to-moderate acne vulgaris and comedones (blackheads).',
      usage: 'Apply a pea-sized amount to completely dry face at bedtime (start 2–3×/week, titrate to nightly).',
      duration: 'Visible improvement typically takes 8–12 weeks.'
    },
    nystatinOral: {
      name: 'Nystatin Oral Suspension 100,000 IU/mL',
      note: 'Shake well before use; sterilize pacifiers and feeding bottles to prevent reinfection.',
      preg: 'Safe during pregnancy — negligible GI absorption into systemic circulation.',
      lact: 'Safe during breastfeeding — not systemically absorbed.',
      active: 'Nystatin (Topical Oral Antifungal)',
      indication: 'Oral candidiasis (thrush) in infants, children, and adults.',
      usage: 'Infants: 1–2 mL applied to sides of mouth 4× daily after feeds; Adults: 1–6 mL swish briefly before swallowing.',
      duration: '7–14 days (continue 48 hrs after white patches disappear).',
      guideTitle: '👄 Oral Topical Usage Guide',
      guideBadge: 'Not weight-based'
    },
    daktarinOral: {
      name: 'Daktarin Oral Gel 2%',
      note: 'Strictly contraindicated in infants < 4 months (choking hazard); apply tiny amounts to the front of the mouth, never back of throat.',
      preg: 'Human data limited despite low absorption; nystatin is preferred first-line. Use only under medical supervision, especially in 1st trimester.',
      trim: 'Caution especially in the 1st trimester',
      lact: 'Poorly absorbed orally and compatible with breastfeeding when used appropriately (maternal reference — never for infants < 4 months).',
      active: 'Miconazole 20 mg/g',
      indication: 'Oral candidiasis (thrush of mouth and tongue).',
      usage: '¼ measuring spoon for infants (4–24 mo) and ½ spoon for children/adults 4× daily after food; spread gently inside mouth.',
      duration: 'Continue 1 week after symptoms resolve.',
      guideTitle: '👄 Oral Topical Usage Guide',
      guideBadge: 'Not weight-based'
    },
    ors: {
      name: 'Oral Rehydration Salts (ORS)',
      note: 'Discard leftover solution after 24 hrs. Do NOT boil after dissolving and do NOT add extra sugar.',
      preg: 'Safe and recommended in all trimesters to replace fluids/electrolytes and prevent dehydration.',
      lact: 'Safe and recommended during breastfeeding for fluid/electrolyte replacement.',
      active: 'Sodium, Potassium, Citrate & Glucose Salts (WHO Formula)',
      indication: 'Fluid and electrolyte replacement to prevent dehydration in diarrhea and vomiting.',
      usage: 'Dissolve sachet in the exact volume of clean boiled-and-cooled water stated on pack (200 mL or 1 L); sip frequently after each loose stool.',
      duration: 'Throughout the episode of diarrhea/vomiting.',
      guideTitle: '💧 Oral Rehydration Guide',
      guideBadge: 'Small frequent sips'
    },
    salineNasal: {
      name: 'Normal Saline Nasal Drops / Spray 0.9%',
      note: 'First-line and safest choice for nasal congestion in infants under 2 years.',
      preg: 'Completely safe throughout pregnancy — first-line option for nasal congestion.',
      lact: 'Completely safe during breastfeeding; does not affect milk supply.',
      active: 'Sodium Chloride 0.9%',
      indication: 'Rinses, moisturizes, and relieves nasal congestion in infants, children, and adults.',
      usage: '1–2 drops or sprays in each nostril before feeds, bedtime, or as needed.',
      duration: 'Safe for repeated daily use.'
    },
    otrivinPed: {
      name: 'Otrivin Pediatric Nasal Drops 0.05%',
      note: 'Do NOT exceed 5 consecutive days (rebound congestion risk); not for infants under 2 years.',
      preg: 'Limited human data; saline is preferred first-line. Avoid high doses or > 5 days due to vasoconstrictive effect.',
      lact: 'Local nasal action — does not reduce milk supply (unlike oral pseudoephedrine); max 5 consecutive days.',
      active: 'Xylometazoline 0.05%',
      indication: 'Short-term relief of nasal congestion in children (ages 2–11 years).',
      usage: '1–2 drops in each nostril 1–2 times daily as needed.',
      duration: 'Maximum 3–5 consecutive days only.'
    },
    tobrex: {
      name: 'Tobrex 0.3% Eye Drops',
      note: 'Avoid touching the dropper tip to the eye. Discard bottle 28 days after opening.',
      preg: 'Minimal systemic absorption from eye drops; as an aminoglycoside, use only if indicated with gentle nasolacrimal occlusion.',
      lact: 'Minimal ocular absorption and compatible with breastfeeding; press inner corner of eye gently after instillation.',
      active: 'Tobramycin 0.3% (Ophthalmic Antibiotic)',
      indication: 'Bacterial conjunctivitis and superficial bacterial eye infections.',
      usage: '1–2 drops in affected eye(s) every 4–6 hours per prescriber.',
      duration: '5 to 7 days.'
    },
    refreshTears: {
      name: 'Refresh Tears / Systane Lubricating Drops',
      note: 'If using other eye drops, wait 5–10 minutes between products.',
      preg: 'Safe in pregnancy (topical artificial tears with no systemic effect).',
      lact: 'Safe during breastfeeding (topical artificial tears with no systemic effect).',
      active: 'Carboxymethylcellulose (Artificial Tears)',
      indication: 'Relieves dry eye, screen fatigue, and mild ocular irritation.',
      usage: '1–2 drops in each eye as needed.',
      duration: 'Safe for daily use.'
    }
  },

  // ---------------- 4) BRANDS ENCYCLOPEDIA (16 forms + 135 notes) ----------------
  brands: {
    forms: {
      'شراب': 'Syrup',
      'أقراص': 'Tablets',
      'تحاميل': 'Suppositories',
      'معلق فموي': 'Oral Susp.',
      'كبسولات': 'Capsules',
      'حقن': 'Injection',
      'بخاخ': 'Inhaler',
      'أقراص مضغ': 'Chewable',
      'كريم': 'Cream',
      'مرهم': 'Ointment',
      'جل': 'Gel',
      'قطرات': 'Drops',
      'حقن/قلم': 'Inj / Pen',
      'أقراص ممتدة المفعول': 'ER Tablets',
      'قطرة عين وأذن': 'Eye/Ear Drops',
      'جل موضعي': 'Topical Gel'
    },
    notes: {
      adol_syr120: 'Always verify bottle concentration (120 mg/5 mL differs completely from 160, 250 mg/5 mL, and 100 mg/mL infant drops).',
      fevadol_syr160: 'Do not substitute automatically with 120 mg/5 mL without recalculating mL volume (33% higher concentration).',
      panadol_tab500: 'For adults and adolescents ≥ 12 yrs (max 4 g/day). Do not combine with cold/flu products containing paracetamol.',
      adol_supp125: 'Rectal suppository — do not confuse with 250 mg or 500 mg strengths; store cool (< 25°C).',
      brufen_syr100: 'Give after food for children ≥ 6 months; avoid in dehydration, chickenpox, or peptic ulcer.',
      sapofen_tab400: 'Adult tablets (do not confuse with 200/600 mg or syrup). Take after food; contraindicated in 3rd trimester.',
      voltaren_tab50: 'Enteric-coated diclofenac sodium (differs from fast-acting potassium salt Cataflam, 100 mg supp., 100 mg SR, and 1% gel).',
      voltaren_supp100: 'Adults only — not for children (max 150 mg/day). Caution in peptic ulcer, kidney disease, or with anticoagulants.',
      voltaren_sr100: 'Extended-release tablet (swallow whole after food; do not crush/chew). Do not substitute with 50 mg IR, supp., or Cataflam. Contraindicated in 3rd trimester, ulcer, and renal impairment.',
      cataflam_tab50: 'Rapid-acting potassium salt (toothache/migraine) — differs from diclofenac sodium (Voltaren). Take after food; avoid in 3rd trimester, ulcer, and kidney disease.',
      augmentin_susp457: 'Twice-daily (q12h) suspension (7:1 ratio). Do not swap directly with 156 or 312 (q8h) due to differing clavulanate ratios.',
      klavox_tab625: 'Adult tablet (typically q8h–q12h at start of meal). Do not substitute one 1 g tablet with two 625 mg or 375 mg tablets (doubles clavulanate).',
      curam_tab1000: 'One tablet q12h at the start of a meal to reduce GI upset; contraindicated in penicillin allergy.',
      amoxil_susp250: 'Plain amoxicillin (no clavulanic acid) — do not confuse with 125 mg/5 mL or Augmentin.',
      zithromax_susp200: 'Once daily (3–5 day course). Use cautiously in patients with QT prolongation/arrhythmia.',
      zithromax_cap250: 'Available as capsules or film-coated tablets at 250 mg — check pack. Do not confuse with 500 mg or syrup; caution with QT prolongation.',
      zithromax_tab500: 'Adults (often 1 tablet daily × 3 days). Do not confuse with 250 mg or pediatric suspension; caution with QT prolongation.',
      suprax_susp100: '3rd-generation cephalosporin — shake well before dosing and observe shelf life after reconstitution.',
      suprax_cap200: 'May come as capsules or film-coated tablets (200 mg) — verify pack. Do not confuse with 400 mg or suspension; screen for beta-lactam allergy.',
      suprax_tab400: 'Adult strength (often once daily — distinct from 200 mg & syrup). Confirm no penicillin/cephalosporin allergy before dispensing.',
      ciprobay_tab500: 'Separate 2 hrs before or 4–6 hrs after dairy, calcium, iron, zinc, or antacids. Avoid in pregnancy and usually children; report tendon pain immediately.',
      ciprobay_tab750: 'High strength (not interchangeable with 500 mg). Space away from minerals/antacids; avoid in pregnancy, tendon risk, and QT prolongation.',
      flagyl_susp125: 'Verify strength carefully (125 vs. 200 mg/5 mL). Give after food; strictly avoid alcohol.',
      flagyl_tab500: 'Adults (differs from 250 mg tablets and 125 mg/5 mL syrup). Take after food to lessen metallic taste; zero alcohol during course and 48 hrs after.',
      tavanic_tab500: 'Separate 2 hrs before or 2–4 hrs after iron/calcium/zinc/Mg/antacids. Avoid in pregnancy/children; monitor for tendon pain and QT risk.',
      tavanic_tab750: 'High strength (not interchangeable with 500 mg). Requires renal dose adjustment, spacing from minerals, and tendon/QT counseling.',
      klacid_tab250: '⚠️ Potent CYP3A4 inhibitor: severe interactions with simvastatin/atorvastatin, warfarin, colchicine, and QT-prolonging drugs. Distinct from 500 mg and syrup.',
      klacid_tab500: 'Immediate-release (IR) — distinct from Klacid XL. ⚠️ Major interactions with statins, warfarin, colchicine, and QT-prolonging drugs.',
      celebrex_cap100: 'Selective COX-2 NSAID: gentler on stomach but retains cardiovascular/renal/BP risks. Contraindicated in 3rd trimester, sulfonamide allergy, and severe HF.',
      celebrex_cap200: '200 mg strength (differs from 100 mg). Contraindicated in 3rd trimester, sulfonamide allergy, ischemic heart disease, and severe renal impairment.',
      mobic_tab75: 'Once daily after food (differs from 15 mg). Contraindicated in 3rd trimester, active peptic ulcer, and severe renal/cardiac failure.',
      mobic_tab15: 'Max daily adult dose (once daily after food — double 7.5 mg). Contraindicated in 3rd trimester, active ulcer, anticoagulants, or severe CKD.',
      brufen_tab600: 'Take after food (stronger than 400 mg). Contraindicated from week 20 / 3rd trimester, active ulcer, anticoagulants, or renal failure.',
      rocephin_500: 'IM/IV injection. ⚠️ Never mix or infuse in the same line with calcium-containing solutions (e.g., Ringer’s). Lidocaine IM diluent is strictly IV-contraindicated.',
      rocephin_1000: 'IM/IV injection. ⚠️ Incompatible with IV calcium solutions; never give lidocaine diluent IV. Screen for beta-lactam allergy.',
      zinnat_250: 'Take after food to enhance absorption and complete the full course. Screen for cephalosporin or severe penicillin allergy.',
      zinnat_500: 'Take after food (double 250 mg). Separate from antacids which can impair absorption.',
      diflucan_150: 'Potent CYP inhibitor: elevates warfarin INR, statin myopathy risk, and sulfonylurea hypoglycemia. Avoid oral use in pregnancy.',
      zentel_400: 'Anthelmintic (single dose with/without food for pinworms; with fatty meal for systemic infections). ⚠️ Contraindicated in pregnancy — rule out before dispensing.',
      ventolin_syr2: 'Inhaled Ventolin is preferred over syrup for faster onset and less tachycardia/tremor.',
      ventolin_inh100: 'Reliever bronchodilator inhaler (does not replace controller ICS if needed > 2×/week).',
      zyrtec_syr5: '2nd-gen antihistamine (once daily); may cause mild drowsiness in some. Differs from 10 mg/mL oral drops.',
      zyrtec_tab10: 'Once daily for adults/≥ 12 yrs (mild drowsiness possible). Differs from 5 mg/5 mL syrup and 10 mg/mL drops.',
      telfast_tab120: 'Non-drowsy (allergic rhinitis ≥ 12 yrs — differs from 180 mg urticaria & 30 mg/5 mL syrup). Separate from orange/apple/grapefruit juices.',
      telfast_tab180: 'Non-drowsy (≥ 12 yrs; do not confuse with 120 mg or syrup). Separate from orange/grapefruit juices.',
      singulair_chew4: 'Ages 2–5 yrs (chew once nightly). NOT for acute asthma rescue! ⚠️ FDA warning: monitor for mood, sleep, or neuropsychiatric changes.',
      singulair_chew5: 'Ages 6–14 yrs (chew once nightly — distinct from 4 & 10 mg). NOT for acute asthma attacks! ⚠️ Monitor mood/sleep changes.',
      singulair_tab10: 'Adults/≥ 15 yrs (once nightly). NOT for acute rescue! ⚠️ FDA warning: monitor mood, sleep, or neuropsychiatric changes.',
      claritin_syr5: 'Non-drowsy (≥ 2 yrs). Note: Clarinase contains added pseudoephedrine and is NOT equivalent to Claritin.',
      aerius_syr25: 'Non-drowsy syrup (0.5 mg/mL). Not interchangeable with loratadine 5 mg/5 mL.',
      aerius_tab5: 'Non-drowsy once daily for ≥ 12 yrs. Distinct from 2.5 mg/5 mL syrup and loratadine 10 mg.',
      solpadeine_tab: '⚠️ Contains codeine (sedation/dependence): contraindicated < 12 yrs or post-tonsillectomy < 18 yrs; max 3 consecutive days. Distinct from Panadol Extra (codeine-free).',
      panadol_cf_tab: 'Verify formula on pack (yellow/daytime versions differ). Caution in hypertension, heart disease, pregnancy; causes drowsiness.',
      mucosolvan_syr15: 'Pediatric strength (15 mg/5 mL) — do not confuse with adult 30 mg/5 mL. Give after meals with ample water.',
      nexium_tab20: 'Take 30–60 min before breakfast; swallow whole (differs from 40 mg). Avoid with clopidogrel — prefer pantoprazole.',
      nexium_tab40: 'Take 30–60 min before breakfast; swallow whole (differs from 20 mg and pediatric sachets).',
      omez_cap20: 'Take 30 min before breakfast. ⚠️ Reduces clopidogrel (Plavix) efficacy — pantoprazole is the safer choice.',
      controloc_tab20: 'Take 30–60 min before breakfast; swallow whole (differs from 40 mg). Preferred PPI with clopidogrel.',
      pantozol_tab40: 'Preferred PPI alongside clopidogrel (Plavix) due to markedly lower CYP2C19 interaction than omeprazole.',
      gaviscon_susp: 'Take after meals and at bedtime to form a reflux barrier (safe in pregnancy). Note: Gaviscon Advance has double alginate (500 mg/5 mL).',
      betaserc_8: 'For Ménière’s/vertigo (take with food). Caution in peptic ulcer/asthma; contraindicated in pheochromocytoma; antihistamines may oppose effect.',
      betaserc_16: 'Take with food (differs from 8 & 24 mg). Caution in ulcer/asthma; contraindicated in pheochromocytoma.',
      betaserc_24: '24 mg strength (often BID with food — differs from 8 & 16 mg). Caution in ulcer/asthma; contraindicated in pheochromocytoma.',
      motilium_susp5: '⚠️ EMA advises against use < 12 yrs or < 35 kg; contraindicated in QT prolongation/arrhythmia.',
      motilium_tab10: '15–30 min before meals; max 30 mg/day for shortest duration (typically ≤ 7 days). ⚠️ Avoid < 12 yrs/< 35 kg, QT drugs, heart disease, or strong CYP3A4 inhibitors.',
      buscopan_tab10: 'Antispasmodic for abdominal cramps. Caution/avoid in narrow-angle glaucoma, BPH, urinary retention, or tachycardia. Note: Buscopan Plus contains paracetamol.',
      maalox_plus_susp: 'Separate ≥ 2 hrs from antibiotics, levothyroxine, and iron. Verify exact ratio on carton (some versions are 200/200/20 mg/5 mL).',
      losec_cap40: 'Take 30 min before breakfast (double 20 mg). ⚠️ Reduces clopidogrel efficacy — pantoprazole is safer.',
      fucidin_cream: 'Cream (red stripe) for face/moist areas; ointment (orange stripe) for dry skin. Avoid casual use to curb bacterial resistance.',
      fucicort_cream: 'Thin layer short term (usually ≤ 2 weeks); avoid prolonged use on face, folds, diaper area, or for lightening (potent steroid). ⚠️ Fucidin H is NOT equivalent (hydrocortisone vs betamethasone).',
      kenacomb_cream: 'Quadruple combo (steroid + antifungal + 2 antibiotics). Avoid prolonged use on face or diaper area without physician input.',
      bactroban_oint: 'Topical antibacterial for impetigo & superficial infected wounds (usually TID × 5–10 days). Keep out of eyes.',
      betaderm_cream: 'Potent topical steroid — not interchangeable with Elica (mometasone) or mild hydrocortisone 1%. Avoid on face, diaper area, or fungal rashes.',
      voltaren_gel1: 'Regular 1% gel differs from Forte 2.32% and oral/rectal forms. Avoid open wounds; contraindicated in 3rd trimester.',
      otrivin_ped: 'Pediatric strength (0.05%) — NEVER use adult 0.1% for children. Max 5 consecutive days (rebound congestion).',
      tobrex_drops: 'Note: TobraDex adds dexamethasone (steroid) and is NOT equivalent to Tobrex. Discard 28 days after opening.',
      systane_drops: 'Safe lubricating tears for dry eye. Note: Systane Ultra uses PEG/PG polymers (different active — verify pack).',
      otocalm_ear: 'Analgesic/antiseptic ear drops (2–4 drops). ⚠️ Strictly contraindicated in perforated eardrum or ear discharge/pus.',
      glucophage_500: 'Immediate-release (IR) after meals. Do not confuse with XR or 850/1000 mg strengths.',
      glucophage_850: 'Immediate-release (IR) after meals to minimize GI upset. Do not confuse with 500/1000 mg or XR.',
      glucophage_1000: 'IR tablet after meals; not directly interchangeable with XR or 500/850 mg. Monitor eGFR periodically.',
      concor_5: 'Once daily in the morning. Never stop abruptly (rebound BP/tachycardia). Note: Concor Cor is 2.5 mg.',
      concor_10: '10 mg (double 5 mg; distinct from Concor Cor 2.5 mg). Once every morning; never discontinue abruptly.',
      norvasc_5: 'Once daily at the same time (with/without food). Mild ankle swelling possible; distinct from 10 mg.',
      norvasc_10: '10 mg (double 5 mg — usual max daily dose). Slightly higher risk of ankle edema than 5 mg.',
      diovan_80: '⚠️ Contraindicated in pregnancy! Monitor BP, K+, and renal function. Avoid K+ salt substitutes & NSAIDs. Distinct from Exforge & 160 mg.',
      diovan_160: '⚠️ Contraindicated in pregnancy! 160 mg (double 80 mg; distinct from Co-Diovan & Exforge). Avoid excess K+ and NSAIDs.',
      lipitor_10: 'Once daily (morning or evening). Avoid clarithromycin & grapefruit juice; distinct from 20/40/80 mg.',
      lipitor_20: 'Once daily (morning or evening). Avoid clarithromycin & grapefruit juice; distinct from 10/40/80 mg.',
      lipitor_40: '40 mg strength (distinct from 10/20/80 mg). Once daily; avoid clarithromycin/grapefruit & report unexplained muscle pain.',
      crestor_10: 'Once daily at a fixed time. Space ≥ 2 hrs from Al/Mg antacids; contraindicated in pregnancy/lactation. Report muscle pain.',
      crestor_20: '20 mg (double 10 mg). Space ≥ 2 hrs from Al/Mg antacids; contraindicated in pregnancy and breastfeeding.',
      lasix_40: 'Take in the morning to avoid nocturia. Rise slowly to prevent dizziness; monitor electrolytes (K+) & kidneys; caution with NSAIDs.',
      exforge_5_160: 'Dual BP combination (distinct from Exforge 10/160 and triple Exforge HCT containing HCTZ).',
      plavix_75: 'Antiplatelet (once daily). ⚠️ Avoid omeprazole/esomeprazole — pantoprazole is the preferred safe PPI.',
      aspirin_protect_100: '100 mg enteric-coated after food. Note: Jusprin is 81 mg and Aspocid is 75 mg — confirm before switching strength.',
      euthyrox_25: 'Fasting 30–60 min before breakfast with water only; 4 hrs from iron/calcium/antacids. Stay on same brand or recheck TSH after 6 weeks.',
      thyroxine_50: 'Fasting 30–60 min before breakfast; 4 hrs from iron/calcium. Keep brand consistent or recheck TSH after 6 weeks if switched.',
      euthyrox_100: '100 mcg (double 50 mcg). Fasting 30–60 min before breakfast; 4 hrs from iron/calcium/antacids. Recheck TSH 6 weeks after brand switch.',
      amaryl_1: 'Take right before breakfast to avoid hypoglycemia (1, 2, 3, and 4 mg strengths are distinct — verify pack).',
      amaryl_2: 'Take right before breakfast to avoid hypoglycemia (1, 2, 3, and 4 mg are distinct — verify pack).',
      amaryl_3: 'Take right before breakfast; never skip breakfast. Distinct from 1, 2, and 4 mg.',
      amaryl_4: 'High strength — take right before breakfast and never skip meals (higher hypoglycemia risk in elderly/CKD).',
      lantus_100: 'Long-acting basal insulin (100 units/mL). ⚠️ Toujeo is 300 units/mL — NOT interchangeable without dose review. Refrigerate unopened pens (2–8°C).',
      aspocid_75: '75 mg after food (differs from Jusprin 81 mg & Aspirin Protect 100 mg). Avoid ibuprofen/anticoagulants without supervision.',
      jusprin_81: '81 mg enteric-coated after food for cardiac prophylaxis (distinct from 75 & 100 mg).',
      marevan_1: 'Narrow therapeutic index; fixed daily time with INR monitoring. ⚠️ Many interactions (NSAIDs, clarithromycin, cipro, Flagyl, Diflucan). Contraindicated in pregnancy.',
      marevan_3: 'Do not switch strength or brand without prescriber-led INR recheck. Avoid NSAIDs & sudden changes in leafy green intake.',
      marevan_5: 'Fixed daily time (prefer evening) with routine INR tracking. Report unusual bleeding or any new antibiotic immediately.',
      zocor_10: 'Take in the evening for nocturnal cholesterol synthesis. ⚠️ Strong interactions with clarithromycin, fluconazole & grapefruit; avoid in pregnancy.',
      zocor_20: 'Take in the evening. Max 20 mg/day with amlodipine (Norvasc). Report severe muscle pain or dark urine.',
      zocor_40: 'Take in the evening. ⚠️ Max 20 mg with amlodipine; 40 mg contraindicated with clarithromycin, amiodarone, or grapefruit (rhabdomyolysis risk).',
      cozaar_50: 'Once daily with or without food. ⚠️ Contraindicated in pregnancy; avoid NSAIDs, ACEi co-use, and potassium supplements.',
      cozaar_100: 'Double 50 mg. ⚠️ Contraindicated in pregnancy; monitor K+/renal function; avoid spironolactone/NSAIDs without oversight.',
      tenormin_50: 'Renally cleared beta-blocker (adjust in CKD). ⚠️ Never stop abruptly; may mask hypoglycemia signs in diabetes.',
      tenormin_100: 'Double 50 mg. ⚠️ Never stop abruptly; caution in severe asthma, bradycardia, and renal impairment.',
      capoten_25: 'Best 1 hr before meals for consistent absorption. ⚠️ Contraindicated in pregnancy; avoid ARBs, NSAIDs, K+, or spironolactone without monitoring.',
      capoten_50: 'Double 25 mg. ⚠️ May cause dry cough; seek urgent care for facial/lip swelling. Avoid in pregnancy and with NSAIDs.',
      aldactone_25: 'Potassium-sparing diuretic (with food, preferably morning to avoid nocturia). ⚠️ Hyperkalemia risk with ACEi/ARB & K+ supplements.',
      aldactone_100: 'With food (4× the 25 mg strength). ⚠️ Monitor serum K+ and renal function; avoid K+ salt substitutes & NSAIDs.',
      daonil_5: 'Take with or just before breakfast. ⚠️ Prolonged hypoglycemia risk in elderly, CKD, or with cipro/clarithro/fluconazole.',
      lamictal_100: 'Titrate slowly per prescriber schedule to prevent serious rash (SJS); never stop abruptly. (Adult/non-peds calc item.)',
      fluoxonep_40: 'Equivalent only at 40 mg (do not swap for 20 mg without adjusting count). Morning dosing reduces insomnia; full effect in 2–4 weeks; avoid MAOIs/other antidepressants.',
      desvenep_er50: 'Extended-release (ER) — swallow whole, never crush/break/chew; monitor BP and avoid abrupt discontinuation.',
      desvenep_er100: '100 mg ER — swallow whole; do not substitute directly for 50 mg. Monitor BP and avoid abrupt stop.',
      quepin_100: 'Immediate-release (IR) — not interchangeable with XR; may cause drowsiness & orthostatic hypotension. ⚠️ Monitor QT risk with domperidone/certain antidepressants.',
      molain_75_1500: 'Combination for neuropathic pain (not interchangeable with plain pregabalin without B12); may cause dizziness/sedation — avoid abrupt stop or driving initially.',
      glucophage_xr_1000: 'Extended-release (XR) — usually taken with dinner, swallowed whole without crushing. Not directly interchangeable with IR dosing schedule.',
      viramed_800: 'Adult antiviral (not in peds calculator); maintain generous hydration to protect kidneys and adjust dose in renal impairment.',
      ponstan_forte_500: 'Take after food for shortest duration; avoid in peptic ulcer, CKD, and 3rd trimester. ⚠️ Raises GI bleeding risk with SSRI/SNRI & anticoagulants.',
      panadol_extra_tab: 'Contains caffeine (65 mg/tab); avoid excess stimulants and other paracetamol products (max 8 tabs/24 hrs healthy adults). Differs from codeine-containing Solpadeine.',
      rfaspa_40: 'Smooth-muscle antispasmodic (abdominal, renal, or menstrual colic); use cautiously in severe hypotension.',
      opsamart_drops: 'Short-term under medical supervision; contraindicated in viral/fungal corneal ulcer or perforated eardrum (neomycin ototoxicity). ⚠️ Maxitrol adds polymyxin B (not a 2-drug match).',
      dermatix_ultra_gel: 'Apply a very thin layer twice daily onto fully healed, closed skin only (never open wounds); dry 1–2 min. ⚠️ Distinct composition from Contractubex (therapeutic alternative only).',
      contractubex_gel: 'Massage gently several times daily onto closed scar only; mild initial itching is common — consistent use for weeks/months needed. Silicone gel (Dermatix/Kelo-Cote) is a different-formula option.'
    }
  },

  // ---------------- 5) CHRONIC MEDS ORGANIZER (26 meds + 10 sep rules) ----------------
  chronicMeds: {
    amlodipine: { defaultDose: '1 tablet (5 mg)', guidance: 'Take at a fixed time daily (preferably morning), with or without food. May cause mild ankle swelling — inform your doctor if noted.' },
    losartan: { defaultDose: '1 tablet (50 mg)', guidance: 'Take daily at the same time and track BP. Avoid potassium-rich salt substitutes and NSAIDs (e.g., ibuprofen) without medical advice.' },
    bisoprolol: { defaultDose: '1 tablet (5 mg)', guidance: 'Take in the morning at a fixed time with or without food. Never stop abruptly without consulting your doctor.' },
    furosemide: { defaultDose: '1 tablet (40 mg)', guidance: 'Best taken in the morning to avoid nighttime urination. Rise slowly to prevent dizziness.' },
    hctz: { defaultDose: '1 tablet (25 mg)', guidance: 'Take in the morning (ideally after breakfast) to reduce nocturia. Have electrolytes and kidneys checked periodically.' },
    metformin: { defaultDose: '1 tablet (500 or 850 mg)', guidance: 'Take immediately after food (or with a meal) to minimize stomach upset. Swallow whole with water.' },
    glimepiride: { defaultDose: '1 tablet (2 mg)', guidance: 'Take right before breakfast or with the first bite; never skip breakfast to avoid hypoglycemia.' },
    sitagliptin: { defaultDose: '1 tablet (100 mg)', guidance: 'Once daily at a fixed time with or without food; low risk of hypoglycemia when used alone.' },
    empagliflozin: { defaultDose: '1 tablet (10 mg)', guidance: 'Best taken in the morning with ample water, as it slightly increases urination.' },
    atorvastatin: { defaultDose: '1 tablet (20 mg)', guidance: 'Any consistent time daily (commonly evening), with or without food. Report unexplained muscle pain.' },
    simvastatin: { defaultDose: '1 tablet (20 mg)', guidance: 'Take in the evening or bedtime (cholesterol synthesis peaks at night). Avoid grapefruit juice & note clarithromycin interaction.' },
    rosuvastatin: { defaultDose: '1 tablet (10 mg)', guidance: 'Fixed daily time with or without food. Space ≥ 2 hrs from Al/Mg antacids.' },
    aspirin81: { defaultDose: '1 tablet (81 mg)', guidance: 'Take after food to protect the stomach; swallow enteric-coated tablets whole without crushing or chewing.' },
    clopidogrel: { defaultDose: '1 tablet (75 mg)', guidance: 'Take at a fixed time daily. Avoid omeprazole (prefer pantoprazole); inform physicians before surgery or dental extraction.' },
    apixaban: { defaultDose: '1 tablet (5 mg, per Rx)', guidance: 'Take every 12 hrs consistently (morning & evening) with or without food. Never stop without doctor approval; report unusual bleeding.' },
    warfarin: { defaultDose: 'Per INR test result', guidance: 'Take at a fixed evening hour daily, keep leafy green intake consistent, check INR regularly, and avoid ibuprofen.' },
    levothyroxine: { defaultDose: '1 tablet (50 mcg)', guidance: 'Empty stomach in the morning with water only, 30–60 min before breakfast/coffee, and ≥ 4 hrs from calcium, iron, or antacids.' },
    omeprazole: { defaultDose: '1 capsule (20 mg)', guidance: 'Take 30–60 min before breakfast; swallow capsule whole. Avoid combining with clopidogrel.' },
    iron: { defaultDose: '1 tablet daily', guidance: 'Separate 4 hrs from thyroid hormone and ≥ 2 hrs from calcium, dairy, tea, and zinc for optimal absorption.' },
    calcium: { defaultDose: '1 tablet daily', guidance: 'Separate 4 hrs from levothyroxine and ≥ 2 hrs from iron or alendronate. Take calcium carbonate after meals.' },
    zinc: { defaultDose: '1 tablet daily', guidance: 'Take after food to reduce nausea; separate ≥ 2 hrs from iron and antibiotics (cipro/doxycycline).' },
    alendronate: { defaultDose: '1 tablet (70 mg) weekly', guidance: 'Completely empty stomach with a full glass of plain water; stay upright 30–60 min before food/drink and ≥ 2 hrs from calcium/iron.' },
    cholestyramine: { defaultDose: '1 sachet dissolved in water', guidance: 'Binds most chronic meds in the gut; space other medicines ≥ 1 hr before or 4–6 hrs after.' },
    antacids: { defaultDose: '1 spoonful or 2 chewables PRN', guidance: 'Take after meals or at bedtime; separate ≥ 2 hrs from antibiotics/statins/heart meds and 4 hrs from levothyroxine.' },
    cipro: { defaultDose: '1 tablet (500 mg) q12h', guidance: 'Avoid milk, iron, calcium, zinc, or antacids within 2 hrs before or 4–6 hrs after.' },
    doxycycline: { defaultDose: '1 tablet (100 mg)', guidance: 'Take with a full glass of water and stay upright 30 min; separate 2–4 hrs from iron, calcium, or antacids.' }
  },

  sepRules: {
    sep_thyroid_iron: {
      title: 'Separate Levothyroxine from Iron',
      minGapLabel: 'At least 4 hours',
      adviceSimple: 'Separate thyroid hormone and iron tablets by at least 4 hours so iron does not block levothyroxine absorption.',
      suggestedSchedule: 'Easy schedule: levothyroxine fasting in the morning, iron after lunch or dinner.'
    },
    sep_thyroid_ca_antacid: {
      title: 'Separate Levothyroxine from Calcium / Antacids',
      minGapLabel: 'At least 4 hours',
      adviceSimple: 'Separate thyroid hormone from calcium or antacids by at least 4 hours to ensure full thyroid hormone absorption.',
      suggestedSchedule: 'Easy schedule: levothyroxine in the morning, calcium/antacid at noon, evening, or bedtime.'
    },
    sep_iron_calcium: {
      title: 'Separate Iron from Calcium (Dairy / Tea)',
      minGapLabel: 'At least 2 hours',
      adviceSimple: 'Separate iron tablets from calcium (and milk, tea, coffee) by at least 2 hours because calcium lowers iron absorption.',
      suggestedSchedule: 'Easy schedule: iron after lunch with citrus juice; calcium after dinner.'
    },
    sep_fq_minerals: {
      title: 'Separate Fluoroquinolones from Minerals & Antacids',
      minGapLabel: '2 hrs before or 4–6 hrs after',
      adviceSimple: 'Take ciprofloxacin/levofloxacin 2 hrs before or 4–6 hrs after iron, calcium, zinc, or antacids to avoid blocking the antibiotic.',
      suggestedSchedule: 'Easy schedule: antibiotic morning & evening; supplements/antacid at noon.'
    },
    sep_tetra_minerals: {
      title: 'Separate Tetracyclines (Doxycycline) from Minerals',
      minGapLabel: '2 to 4 hours',
      adviceSimple: 'Separate doxycycline from iron, calcium, antacids, and milk by 2–4 hours so absorption is not blocked.',
      suggestedSchedule: 'Easy schedule: doxycycline with plain water on time; supplements 3 hours later.'
    },
    sep_alendronate_ca_iron: {
      title: 'Separate Alendronate from Calcium, Iron & Food',
      minGapLabel: '30–60 min pre-food (2 hrs from Ca/Fe)',
      adviceSimple: 'Take alendronate completely fasting with water only; wait 30–60 min before food and ≥ 2 hrs before calcium or iron.',
      suggestedSchedule: 'Easy schedule: alendronate upon waking, breakfast 30–60 min later, calcium at noon/evening.'
    },
    sep_ppi_iron: {
      title: 'Time PPI Stomach Meds Carefully with Iron',
      minGapLabel: 'PPI 30 min pre-breakfast (separate iron)',
      adviceSimple: 'Take PPI (e.g., omeprazole/Nexium) 30–60 min before breakfast. Since lower acid may reduce iron absorption, take iron later with vitamin C juice.',
      suggestedSchedule: 'Easy schedule: omeprazole 30 min pre-breakfast; iron after lunch.'
    },
    sep_cholestyramine_all: {
      title: 'Separate Cholestyramine from All Chronic Meds',
      minGapLabel: '1 hr before or 4–6 hrs after',
      adviceSimple: 'Cholestyramine binds most chronic medications (thyroid, warfarin, BP meds) in the gut — take others ≥ 1 hr before or 4–6 hrs after.',
      suggestedSchedule: 'Easy schedule: morning meds ≥ 1 hr before cholestyramine, or space by 4 hours.'
    },
    sep_iron_zinc: {
      title: 'Separate Iron from Zinc (Better Absorption)',
      minGapLabel: 'At least 2 hours',
      adviceSimple: 'Separate high-dose iron and zinc tablets by at least 2 hours because both compete for the same intestinal absorption pathway.',
      suggestedSchedule: 'Easy schedule: iron after lunch; zinc after dinner.'
    },
    sep_antacid_chronic: {
      title: 'Separate Antacids from Heart, Statin & Thyroid Meds',
      minGapLabel: 'At least 2 hours',
      adviceSimple: 'Space antacids (e.g., Maalox/Gaviscon) ≥ 2 hrs from heart meds, PPIs, antibiotics, and statins (especially rosuvastatin) to prevent reduced absorption.',
      suggestedSchedule: 'Easy schedule: take regular meds on time; antacid 2 hrs later or at bedtime.'
    }
  },

  // ---------------- 6) EQUATIONS LAB (6 formulas) & ERRORS (6 cards) ----------------
  labFormulas: {
    clark: {
      ageGroup: 'Children (weight-based)',
      clinicalNote: 'Assumes average adult weight of 150 lb (~68–70 kg); used strictly as an educational approximation.'
    },
    young: {
      ageGroup: 'Children 1–12 yrs (age-based)',
      clinicalNote: 'Does not account for body weight; direct weight-based dosing (mg/kg) is preferred clinically.'
    },
    fried: {
      ageGroup: 'Infants < 1–2 yrs (months)',
      clinicalNote: 'Historical infant formula; always consult approved pediatric references before dosing an infant.'
    },
    cowling: {
      ageGroup: 'Children (age at next birthday)',
      clinicalNote: 'Historical academic estimate using age at next birthday; never replaces weight-based (mg/kg) dosing.'
    },
    bsa: {
      ageGroup: 'Pediatrics & Adults (high-alert meds)',
      clinicalNote: 'More accurate than age/weight rules alone because it correlates with metabolic mass; standard in oncology and specialty meds.'
    },
    iv: {
      ageGroup: 'IV Infusions (Adults & Pediatrics)',
      clinicalNote: 'Always confirm the drop factor (gtt/mL) printed on the IV administration set before adjusting drip rate.'
    }
  },

  errors: [
    {
      title: 'Using kitchen spoons to measure syrup',
      text: 'Household spoons vary by up to 50% in volume! Always use the calibrated oral syringe or dosing cup supplied with the medicine.'
    },
    {
      title: 'Doubling a dose after forgetting one',
      text: 'If you miss a dose and the next one is soon, skip the missed dose and take only the regular amount — doubling can reach toxic levels.'
    },
    {
      title: 'Taking certain antibiotics with milk or iron',
      text: 'Antibiotics like ciprofloxacin and tetracycline lose substantial absorption with milk or calcium; separate by at least 2 hours.'
    },
    {
      title: 'Crushing or splitting extended-release (SR / XR) tablets',
      text: 'Breaking these tablets dumps the entire daily dose into the bloodstream at once, causing serious safety hazards.'
    },
    {
      title: 'Combining two medicines containing paracetamol',
      text: 'Many cold & flu remedies already contain paracetamol; adding extra fever medicine risks liver overdose.'
    },
    {
      title: 'Stopping antibiotics as soon as symptoms improve',
      text: 'Stopping early lets surviving bacteria develop resistance, making future infections harder to treat.'
    }
  ],

  // ---------------- 7) DUPLICATE ALERT LABELS (79 keys) ----------------
  dupLabels: {
    paracetamol: 'Paracetamol (Acetaminophen)',
    codeine: 'Codeine',
    caffeine: 'Caffeine',
    pseudoephedrine: 'Pseudoephedrine',
    chlorpheniramine: 'Chlorpheniramine',
    ibuprofen: 'Ibuprofen',
    diclofenac_sodium: 'Diclofenac Sodium',
    diclofenac_potassium: 'Diclofenac Potassium',
    diclofenac: 'Diclofenac (different salts)',
    diclofenac_topical: 'Topical Diclofenac',
    celecoxib: 'Celecoxib',
    meloxicam: 'Meloxicam',
    aspirin: 'Aspirin (ASA)',
    amoxicillin: 'Amoxicillin',
    clavulanic: 'Clavulanic Acid',
    azithromycin: 'Azithromycin',
    ciprofloxacin: 'Ciprofloxacin',
    levofloxacin: 'Levofloxacin',
    clarithromycin: 'Clarithromycin',
    ceftriaxone: 'Ceftriaxone',
    cefuroxime: 'Cefuroxime',
    albendazole: 'Albendazole',
    metronidazole: 'Metronidazole',
    esomeprazole: 'Esomeprazole',
    omeprazole: 'Omeprazole',
    pantoprazole: 'Pantoprazole',
    ppi_omep: 'Closely Related PPIs (Omeprazole / Esomeprazole)',
    al_mg_antacid: 'Antacid (Aluminum/Magnesium)',
    gaviscon_alginate: 'Sodium Alginate + Calcium Carbonate',
    fusidic_acid: 'Fusidic Acid',
    betamethasone_topical: 'Topical Betamethasone',
    metformin: 'Metformin',
    bisoprolol: 'Bisoprolol',
    atenolol: 'Atenolol',
    amlodipine: 'Amlodipine',
    valsartan: 'Valsartan',
    losartan: 'Losartan',
    atorvastatin: 'Atorvastatin',
    rosuvastatin: 'Rosuvastatin',
    simvastatin: 'Simvastatin',
    furosemide: 'Furosemide',
    clopidogrel: 'Clopidogrel',
    levothyroxine: 'Levothyroxine',
    glimepiride: 'Glimepiride',
    glibenclamide: 'Glibenclamide',
    insulin_glargine: 'Insulin Glargine',
    insulin: 'Insulin',
    warfarin: 'Warfarin',
    apixaban: 'Oral Anticoagulant (DOAC)',
    captopril: 'Captopril',
    acei: 'ACE Inhibitors (ACEi)',
    spironolactone: 'Spironolactone',
    potassium: 'Potassium Supplements',
    propranolol: 'Propranolol',
    amiodarone: 'Amiodarone',
    nitrates: 'Nitrates',
    sildenafil: 'Sildenafil',
    doxycycline: 'Doxycycline',
    fluconazole: 'Fluconazole',
    iron: 'Iron',
    prednisolone: 'Prednisolone',
    ondansetron: 'Ondansetron',
    miconazole: 'Miconazole',
    calcium_iron: 'Calcium / Iron Supplements',
    contrast: 'Iodinated Contrast Dye',
    alcohol: 'Alcohol',
    lamotrigine: 'Lamotrigine',
    fluoxetine: 'Fluoxetine',
    desvenlafaxine: 'Desvenlafaxine',
    quetiapine: 'Quetiapine',
    pregabalin: 'Pregabalin',
    methylcobalamin: 'Methylcobalamin (Vitamin B12)',
    domperidone: 'Domperidone',
    mefenamic_acid: 'Mefenamic Acid',
    mefenamic: 'Mefenamic Acid',
    acyclovir: 'Acyclovir',
    drotaverine: 'Drotaverine',
    dexamethasone: 'Topical/Drops Dexamethasone',
    neomycin: 'Topical/Drops Neomycin'
  },

  srcLabels: {
    brand: 'Brand',
    eq: 'Local Equiv.',
    dose: 'Dose Calc',
    gen: 'Active'
  },

  // ---------------- 8) RX COUNSELING CARD (HTML / TEXT / PRINT / PNG) ----------------
  rxCard: {
    pharmacyPlaceholder: 'Your Pharmacy (add name in Settings)',
    pharmacyCanvasPlaceholder: 'Pharmacy / Counseling',
    sub: 'Patient Medication Counseling Card',
    subWithPharmacist: 'Pharmacist: {name} • Counseling Card',
    date: 'Date',
    patient: 'Patient:',
    drugTitle: 'Medication & Strength',
    drugPh: 'Enter medication name & strength',
    dosePrefix: 'Dose:',
    doseFallback: 'As directed by physician',
    freq: 'Frequency',
    food: 'With Food',
    dur: 'Duration',
    times: 'Suggested Dose Times',
    note: 'Important Note / Warning',
    noteInline: 'Important Note:',
    addr: 'Address:',
    phone: 'Phone / WhatsApp:',
    fallbackFooter: 'PharmaVision Pro — Smart Pharmacy Tool',
    safetyNote: 'Pharmacy counseling — please follow physician & pharmacist directions and complete the full course.',
    logoAlt: 'Pharmacy Logo',
    oralSuffix: 'orally',
    shakeAbxPrefix: 'Shake well before use.',
    shakeGeneral: 'Shake bottle well before each dose and use the supplied calibrated syringe/cup.',
    savedPngToast: 'Counseling card saved as PNG image 📸',
    pngErrToast: 'Could not generate card image — please try again ⚠️',
    waOpenedToast: 'Counseling message opened in WhatsApp 📲',
    waTitle: 'Medication Counseling Card',
    copiedToast: 'Counseling text copied successfully 📋',
    proGateCard: 'Counseling Card (Pro)',
    proGatePng: 'Export Counseling Card (PNG)',
    proGateShare: 'Share Counseling Card',
    proGatePrint: 'Print Counseling Card (PDF)',
    proGateCopy: 'Copy Counseling Text',
    foods: {
      'في أي وقت': 'Anytime',
      'قبل الأكل': 'Before food',
      'مع الأكل': 'With food',
      'بعد الأكل': 'After food',
      'على معدة فارغة': 'Empty stomach'
    },
    durs: {
      '3 أيام': '3 days',
      '5 أيام': '5 days',
      '7 أيام': '7 days',
      '10 أيام': '10 days',
      '14 يوماً': '14 days',
      'شهر': '1 month',
      'عند اللزوم': 'As needed (PRN)',
      'مستمر / مزمن': 'Ongoing / Chronic',
      'حسب إرشاد الطبيب': 'As directed by physician'
    }
  }
};

// ---------------- SAFE-FALLBACK LOCALIZATION HELPERS ----------------
function isClinicalEn() {
  return typeof getAppLang === 'function' && getAppLang() === 'en';
}

function trRadarDrugName(d) {
  if (!d) return '';
  if (!isClinicalEn()) return d.name || '';
  return CLINICAL_EN.radarDrugs[d.id] || d.genericEn || d.name || '';
}

function trInteraction(inter) {
  if (!inter) return inter;
  if (!isClinicalEn() || !Array.isArray(inter.pair) || inter.pair.length < 2) return inter;
  const key = [...inter.pair].sort().join('|');
  const en = CLINICAL_EN.interactions[key];
  if (!en) return inter;
  return {
    ...inter,
    title: en.title || inter.title,
    desc: en.desc || inter.desc,
    safeAlt: en.safeAlt || inter.safeAlt,
    advice: en.advice || inter.advice
  };
}

function trDrugName(key, med) {
  if (!med) return '';
  if (!isClinicalEn() || med.isCustom) return med.name || '';
  return (CLINICAL_EN.drugs[key] && CLINICAL_EN.drugs[key].name) || med.name || '';
}

function trDrug(key, med) {
  if (!med || !isClinicalEn() || med.isCustom) return med;
  const en = CLINICAL_EN.drugs[key];
  if (!en) return med;
  const out = { ...med, name: en.name || med.name, note: en.note || med.note };
  if (med.pregnancy && en.preg) {
    out.pregnancy = {
      ...med.pregnancy,
      text: en.preg,
      trimester: en.trim !== undefined ? en.trim : med.pregnancy.trimester
    };
  }
  if (med.lactation && en.lact) {
    out.lactation = { ...med.lactation, text: en.lact };
  }
  if (en.recon) out.reconstitutionStability = en.recon;
  if (en.active) out.active = en.active;
  if (en.indication) out.indication = en.indication;
  if (en.usage) out.usage = en.usage;
  if (en.duration) out.duration = en.duration;
  if (en.guideTitle) out.guideTitle = en.guideTitle;
  if (en.guideBadge) out.guideBadge = en.guideBadge;
  return out;
}

function trBrandForm(formAr) {
  if (!formAr || !isClinicalEn()) return formAr || '';
  return CLINICAL_EN.brands.forms[formAr] || formAr;
}

function trClinicalUnitTokens(text) {
  if (!text) return '';
  let s = String(text);
  const rules = [
    [/قطرة عين وأذن/g, 'Eye/Ear Drops'],
    [/جل موضعي للندبات/g, 'Topical Scar Gel'],
    [/جل موضعي/g, 'Topical Gel'],
    [/أقراص ممتدة المفعول/g, 'ER Tablets'],
    [/ممتد المفعول/g, 'Extended-Release'],
    [/مغلّف معوياً\/مضغ/g, 'EC / Chewable'],
    [/مغلّف معوياً/g, 'Enteric-Coated'],
    [/معلق فموي/g, 'Oral Susp.'],
    [/أقراص مضغ/g, 'Chewable'],
    [/حقن\/قلم/g, 'Inj/Pen'],
    [/ملجم/g, 'mg'],
    [/مكجم/g, 'mcg'],
    [/وحدة\/جم/g, 'IU/g'],
    [/وحدة\/مل/g, 'IU/mL'],
    [/وحدة/g, 'IU'],
    [/جم/g, 'g'],
    [/مل/g, 'mL'],
    [/بخة/g, 'actuation'],
    [/تحاميل/g, 'Supp.'],
    [/كبسولات/g, 'Caps'],
    [/أقراص/g, 'Tabs'],
    [/شراب/g, 'Syrup'],
    [/معلق/g, 'Susp.'],
    [/كريم/g, 'Cream'],
    [/مرهم/g, 'Ointment'],
    [/قطرات/g, 'Drops'],
    [/بخاخ/g, 'Inhaler'],
    [/حقن/g, 'Inj.'],
    [/أطفال/g, 'Pediatric'],
    [/جل/g, 'Gel'],
    [/بدون فيتامين C/g, 'no Vitamin C'],
    [/سيليكون/g, 'silicone'],
    [/عين\/أذن/g, 'Eye/Ear'],
    [/\bمع\b/g, '+']
  ];
  for (const [re, rep] of rules) s = s.replace(re, rep);
  return s;
}

function trBrandStrength(str) {
  if (!str || !isClinicalEn()) return str || '';
  return trClinicalUnitTokens(str);
}

function trBrandNote(b) {
  if (!b) return '';
  if (!isClinicalEn()) return b.note || '';
  return CLINICAL_EN.brands.notes[b.id] || b.note || '';
}

function trBrandEquiv(eqStr) {
  if (!eqStr || !isClinicalEn()) return eqStr || '';
  const s = String(eqStr).trim();
  // If already contains an English brand name inside parentheses, keep it cleanly
  const parenMatch = s.match(/\(([A-Za-z][^)]*)\)/);
  if (parenMatch) return trClinicalUnitTokens(parenMatch[1].replace(/\s*—\s*سيليكون بدون فيتامين C/, ' (silicone, no Vitamin C)'));
  let out = trClinicalUnitTokens(s);
  if (typeof MRX_EQUIV_EN !== 'undefined' && MRX_EQUIV_EN && typeof normBrandText === 'function') {
    const keys = Object.keys(MRX_EQUIV_EN).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (k.length < 3) continue;
      if (normBrandText(s).includes(k)) {
        // Append clean English brand name if Arabic token still present
        if (/[\u0600-\u06FF]/.test(out)) {
          return `${MRX_EQUIV_EN[k]} (${out.replace(/[\u0600-\u06FF]+\s*/g, '').replace(/\s+/g, ' ').trim() || trBrandForm('')})`.replace(/\(\s*\)/g, '').trim();
        }
        break;
      }
    }
  }
  return out;
}

function trChronicMedName(d) {
  if (!d) return '';
  if (!isClinicalEn()) return d.nameAr || d.nameEn || '';
  return d.nameEn || d.nameAr || '';
}

function trChronicMed(d) {
  if (!d || !isClinicalEn()) return d;
  const en = CLINICAL_EN.chronicMeds[d.id];
  if (!en) return d;
  return {
    ...d,
    defaultDose: en.defaultDose || d.defaultDose,
    guidance: en.guidance || d.guidance
  };
}

function trSepRule(rule) {
  if (!rule || !isClinicalEn()) return rule;
  const en = CLINICAL_EN.sepRules[rule.id];
  if (!en) return rule;
  return {
    ...rule,
    titleAr: en.title || rule.titleAr,
    minGapLabel: en.minGapLabel || rule.minGapLabel,
    adviceSimple: en.adviceSimple || rule.adviceSimple,
    suggestedSchedule: en.suggestedSchedule || rule.suggestedSchedule
  };
}

function trLabFormula(f) {
  if (!f || !isClinicalEn()) return f;
  const en = CLINICAL_EN.labFormulas[f.id];
  if (!en) return f;
  return {
    ...f,
    ageGroupAr: en.ageGroup || f.ageGroupAr,
    clinicalNoteAr: en.clinicalNote || f.clinicalNoteAr
  };
}

function trErrorCard(err, idx) {
  if (!err || !isClinicalEn()) return err;
  const en = CLINICAL_EN.errors[idx];
  if (!en) return err;
  return { ...err, title: en.title || err.title, text: en.text || err.text };
}

function trDupLabel(key, fallback) {
  if (!isClinicalEn()) return fallback || key;
  return CLINICAL_EN.dupLabels[key] || fallback || key;
}

function trSrcLabel(src, fallback) {
  if (!isClinicalEn()) return fallback || '';
  return CLINICAL_EN.srcLabels[src] || fallback || '';
}

function trMrxDisplay(it) {
  if (!it) return '';
  if (!isClinicalEn()) return it.display || '';
  if (it.src === 'dose') {
    const doseKey = String(it.uid || '').replace(/^dose:/, '');
    if (doseKey && CLINICAL_EN.drugs[doseKey]) return CLINICAL_EN.drugs[doseKey].name;
  }
  if (it.src === 'gen') {
    const gKey = String(it.uid || '').replace(/^gen:/, '');
    if (gKey && CLINICAL_EN.radarDrugs[gKey]) return CLINICAL_EN.radarDrugs[gKey];
  }
  return it.displayEn || it.display || '';
}

function trMrxForm(formStr) {
  if (!formStr || !isClinicalEn()) return formStr || '';
  const map = {
    'موضعي/قطرة': 'Topical/Drops',
    'نقط فموية': 'Oral Drops',
    'شراب/معلق': 'Syrup/Susp.'
  };
  return map[formStr] || CLINICAL_EN.brands.forms[formStr] || trClinicalUnitTokens(formStr);
}

function trRxFood(val) {
  if (!val) return '';
  if (!isClinicalEn()) return val;
  return CLINICAL_EN.rxCard.foods[val] || val;
}

function trRxDur(val) {
  if (!val) return '';
  if (!isClinicalEn()) return val;
  if (CLINICAL_EN.rxCard.durs[val]) return CLINICAL_EN.rxCard.durs[val];
  // Translate simple numeric Arabic day strings e.g. "6 أيام" -> "6 days"
  return String(val)
    .replace(/(\d+)\s*أيام/g, '$1 days')
    .replace(/(\d+)\s*يوم(?:اً|ا)?/g, '$1 days')
    .replace(/أسبوعين/g, '2 weeks')
    .replace(/أسبوع/g, '1 week');
}

function trRxText(key, fallback, params) {
  if (!isClinicalEn()) return fallback || '';
  let s = CLINICAL_EN.rxCard[key];
  if (s === undefined) return fallback || '';
  if (params) {
    Object.keys(params).forEach(k => { s = s.replace(new RegExp(`\\{${k}\\}`, 'g'), params[k]); });
  }
  return s;
}
