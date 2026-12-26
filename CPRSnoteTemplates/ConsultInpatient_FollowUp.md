VASCULAR SURGERY INPATIENT CONSULT FOLLOW-UP

Date of visit: {FLD:DATE (TODAY DEFAULT)}
Primary (requesting) team: {FLD:TEXT (1-40 CHAR) REQ}
Original consult question: {FLD:TEXT (1-40 CHAR) REQ}

Is this visit related to an operation our team did in the past 90 days?
{FLD:CHECK [X/0]} No operation by our team in the past 90 days
{FLD:CHECK [X/0]} Yes, related to that operation
{FLD:CHECK [X/0]} No, this visit is for a different problem
Operation and date (if any): {FLD:TEXT (1-40 CHAR)}


============================================================================
WHAT HAS CHANGED SINCE OUR LAST VISIT
============================================================================
Patient's report, events, and response to treatment:
{FLD:WP 10/70}

Pain level today, as recorded by nursing notes: |PAIN TODAY|


============================================================================
TODAY'S EXAM (only what was examined in person today)
============================================================================
|VITAL SIGNS 3 SETS|

General appearance:
{FLD:CHECK [X/0]} Awake, alert, oriented
{FLD:CHECK [X/0]} Appears to be comfortable and in no distress
{FLD:CHECK [X/0]} Appears to be in pain

Limb, wound, or surgical site (location, appearance, change since last exam):
{FLD:WP 4 LINES 60,IND 6,WP}

Vascular exam (pulses, Doppler signals, motor and sensory function):
{FLD:CHECK [X/0]} examined today, unchanged
{FLD:CHECK [X/0]} examined today, new changes
{FLD:CHECK [X/0]} not assessed
Findings:
{FLD:WP 4 LINES 60,IND 6,WP}


============================================================================
DATA REVIEWED TODAY
============================================================================
    |LAB HEADER|
|LR WBC 1M NULL|
|LR C REACTIVE PROTEIN 1Y NULL|
|LR CREATININE 1M NULL|
|HGB 3/6MO|
|LR PLT 1M NULL|
|LR INR 1Y NULL|

|ANTICOAGULATION/ANTI-PLATELET ACTIVE MEDS|

|IV MEDS|

Which results matter today, and what they mean for this patient:
{FLD:WP 4 LINES 60,IND 6,WP}

Imaging or vascular lab studies we looked at ourselves, and our own reading:
{FLD:WP 4 LINES 60,IND 6,WP}

Discussed with another team (who, and what was decided):
{FLD:WP 4 LINES 60,IND 6,WP}


============================================================================
ASSESSMENT AND PLAN
============================================================================
For each problem we are managing, give its status today (improving, stable,
not improving, worse, or new), any threat to limb or life, and the plan.

1. Problem 1: {FLD:TEXT (1-40 CHAR) REQ}
     Status today and plan:
{FLD:WP 4 LINES 60,IND 6,WP}

2. Problem 2: {FLD:TEXT (1-40 CHAR)}
     Status today and plan:
{FLD:WP 4 LINES 60,IND 6,WP}

3. Problem 3: {FLD:TEXT (1-40 CHAR)}
     Status today and plan:
{FLD:WP 4 LINES 60,IND 6,WP}

Treatment decisions made today (check only what applies):
{FLD:CHECK [X/0]} Prescription drug started, stopped, changed, or continued
{FLD:CHECK [X/0]} Operation or procedure recommended
{FLD:CHECK [X/0]} Operation or procedure considered, not recommended now
{FLD:CHECK [X/0]} Further testing recommended
{FLD:CHECK [X/0]} Observation, no change in treatment
Reasoning, including risks specific to this patient:
{FLD:WP 4 LINES 60,IND 6,WP}

We are asking the primary team to do the following:
{FLD:WP 10/70}

Next vascular surgery visit:
{FLD:CHECK [X/0]} We will see the patient again. When:
    {FLD:TEXT (1-40 CHAR)}
{FLD:CHECK [X/0]} We are signing off. Please call us if:
    {FLD:TEXT (1-40 CHAR)}
Outpatient follow-up plan: {FLD:TEXT (1-40 CHAR)}


============================================================================
STAFF SURGEON AND COMMUNICATION
============================================================================
I discussed this patient, today's findings, and this plan with staff vascular
surgeon Dr. {FLD:TEXT (1-30 CHAR) REQ}, who is responsible for this
patient's vascular surgery consult care.

Did the staff surgeon also see the patient in person today?
{FLD:CHECK [X/0]} Yes
{FLD:CHECK [X/0]} No

Staff surgeon's own total time on this patient today, in minutes (only if the
visit will be coded by time): {FLD:TEXT (1-40 CHAR)}

Recommendations discussed with {FLD:TEXT (1-30 CHAR) REQ} of the primary
team at {FLD:DATE & TIME (REQUIRED)}.
