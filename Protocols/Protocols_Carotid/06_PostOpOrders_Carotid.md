---
layout: orders
title: "Post-op orders: carotid (CEA or TCAR)"
nav_exclude: true
procedure: carotid operations
# Each entry changes one part of _data/standard_orders.yml, named by its id.
# "add" goes after the standard text. "replace" takes its place.
changes:
  home:
    add: |
      Copying these will restart all home antihypertensive medications. The only exception to restarting them would be patients who have required vasopressors after unclamping to maintain systolic blood pressure >100 mmHg.
  admit:
    replace: |
      A = Admit = 5A
  vitals:
    add: |
      Neuro vitals: Neuro checks q1h for 4 hours, then q4h for 16 hours
  activity:
    add: |
      OOB with assistance; modify and add [[by 7pm tonight TODAY]]
  diet:
    replace: |
      NPO now. NPO or clears (Barshes) while in PACU.
      If neck without swelling, advance to clear liquids or solids (Barshes) when transferred out of PACU.
      Solid food (regular or diabetic diet) POD #1 at latest unless concerns about nerve injury.
  textorders:
    add: |
      Sequential Compression Devices
      Select "Groin Check for Hematoma", then Change to one of these:
      CEA: [[Check the neck on the side of surgery for hematoma every two hours x6 hours. Immediately report any hematoma to staff surgeon or senior trainee.]]
      TCAR: [[Check the neck on the side of surgery and the groin access site for hematoma every two hours x6 hours. Immediately report any hematoma to staff surgeon or senior trainee.]]
      Other Patient Care Orders --> Text Order Only --> [[Inform M.D. if any headache is reported.]]
  labs:
    add: |
      CEA only, in active orders: CBC w/ plt, PT/INR & PTT
  fluids:
    replace: |
      Normal Saline: 0.5mL/kg/hour x12 hours
  antiplatelet:
    replace: |
      Aspirin 81mg (Chewable) PO Every Day
      For TCARs: also clopidogrel 75 mg PO daily
  bp:
    replace: |
      1. labetalol inj, soln; 5mg/1mL INTRAVENOUS (NOT IV piggyback) q1H PRN; Comments: [[FIRST LINE for systolic blood pressure >140mmHg]]
      2. metoprolol inj; 5mg/5mL; IV PUSH; q2H PRN; Comments: [[SECOND line for systolic blood pressure >140mmHg]]
      3. metoprolol tartrate immediate release tab; 12.5mg ORAL; q3H PRN; Comments: [[THIRD line for systolic blood pressure >140mmHg]]
      Note: AVOID hydralazine due to potential for cerebral vasodilation; beta-blockers and calcium channel blockers are preferred.
---
Post-op orders after carotid endarterectomy (CEA) or TCAR: neuro checks, hematoma checks, blood pressure medications.
