import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, Container, Disclaimer, PageHeader, Tag, meta } from "@/components/site";

export const Route = createFileRoute("/special-tests")({
  head: () => meta("Physiotherapy Special Tests", "Interactive clinical test guides with patient and therapist positioning, steps, findings, and clear written instructions."),
  component: Page,
});

type Test = {name:string;region:string;purpose:string;patient:string;therapist:string;steps:string[];positive:string;meaning:string;caution:string;catalogOnly?:boolean;references?:string[]};
const tests:Test[] = [
  {name:"Anterior Drawer Test (Ankle)",region:"Ankle & Foot",purpose:"Assess anterior talofibular ligament (ATFL) laxity following a lateral ankle injury.",patient:"Supine or sitting with knee flexed and ankle relaxed in slight plantarflexion.",therapist:"Stabilize the distal tibia/fibula with one hand and grasp the posterior calcaneus with the other.",steps:["Screen for fracture risk and obtain consent.","Stabilize the lower leg while gently translating the talus/calcaneus anteriorly.","Compare movement, symptoms and end-feel with the opposite ankle."],positive:"Excessive anterior translation or a softer endpoint relative to the other side.",meaning:"May support lateral ankle ligament injury in combination with the history and examination.",caution:"Avoid with suspected fracture, severe acute swelling or marked pain."},
  {name:"Talar Tilt Test (Inversion)",region:"Ankle & Foot",purpose:"Assess lateral ankle ligament laxity, especially the calcaneofibular ligament.",patient:"Sitting or supine with lower leg supported and ankle relaxed.",therapist:"Stabilize distal tibia and fibula while holding the calcaneus.",steps:["Screen for fracture or severe acute injury.","Apply gentle inversion stress through the hindfoot while stabilizing the lower leg.","Compare tilt, pain and end-feel with the other side."],positive:"Greater inversion laxity or a soft endpoint compared with the other ankle.",meaning:"Can support lateral ligament injury; technique and ankle position influence which structures are stressed.",caution:"Avoid forceful inversion in an acutely injured or unstable ankle."},
  {name:"Thompson / Simmonds Calf Squeeze Test",region:"Ankle & Foot",purpose:"Screen for possible Achilles tendon rupture.",patient:"Prone with feet extending beyond the plinth edge, or kneeling if safe.",therapist:"Stand by the calf and observe the ankle and foot.",steps:["Position the patient with the ankle relaxed.","Gently squeeze the calf muscle belly.","Observe for the expected passive plantarflexion and compare with the opposite side."],positive:"Absent or markedly reduced plantarflexion on the symptomatic side.",meaning:"Raises suspicion of Achilles tendon rupture and requires prompt medical assessment.",caution:"Do not ask for resisted loading when rupture is suspected; arrange urgent referral."},
  {name:"Windlass Test",region:"Ankle & Foot",purpose:"Assess reproduction of plantar heel pain with tensioning of the plantar fascia.",patient:"Standing if tolerated or sitting with foot supported.",therapist:"Stabilize the forefoot and gently dorsiflex the great toe.",steps:["Identify baseline heel and arch symptoms.","Passively extend the great toe at the metatarsophalangeal joint.","Ask whether familiar plantar heel/arch pain is reproduced."],positive:"Reproduction of familiar plantar fascia-region symptoms.",meaning:"May support plantar heel pain related to the plantar fascia, but is not diagnostic alone.",caution:"Avoid aggressive toe extension with acute trauma or severe pain."},
  {name:"Squeeze Test (Syndesmosis)",region:"Ankle & Foot",purpose:"Assess symptoms consistent with possible distal tibiofibular syndesmotic injury.",patient:"Sitting or supine with lower leg relaxed.",therapist:"Place both hands around tibia and fibula at mid-calf.",steps:["Screen for fracture risk and inspect swelling.","Gently compress the tibia and fibula together at mid-calf.","Ask whether pain is reproduced distally at the ankle syndesmosis."],positive:"Familiar pain over the distal tibiofibular syndesmosis rather than only at the squeeze site.",meaning:"Can contribute to assessment of high ankle sprain alongside other findings.",caution:"Avoid when fracture is suspected; refer if unable to bear weight or clinically unstable."},
  {name:"External Rotation Stress Test (Ankle)",region:"Ankle & Foot",purpose:"Assess possible syndesmotic ligament injury.",patient:"Sitting with knee flexed and ankle held near neutral.",therapist:"Stabilize the lower leg and gently rotate the foot externally.",steps:["Screen for fracture and significant instability.","Stabilize the tibia and apply controlled external rotation through the foot.","Observe for familiar pain near the distal tibiofibular joint."],positive:"Pain localized to the syndesmosis with external rotation stress.",meaning:"Supports possible syndesmotic injury when interpreted with history and other tests.",caution:"Avoid forceful stress in acute trauma or suspected fracture."},
  {name:"Jobe's Empty Can Test",region:"Shoulder",purpose:"Assess supraspinatus-related pain or weakness.",patient:"Sitting or standing; arm elevated 90° in scapular plane with thumb pointing down.",therapist:"Stand facing patient and apply gentle downward force near distal forearm.",steps:["Position arm in scapular plane at shoulder height.","Ask patient to hold against downward resistance.","Compare pain and strength with other side."],positive:"Pain or weakness compared with opposite side.",meaning:"May support rotator cuff-related dysfunction; pain inhibition can mimic weakness.",caution:"Avoid heavy resistance with acute injury or suspected major cuff tear."},
  {name:"Full Can Test",region:"Shoulder",purpose:"Assess supraspinatus function with thumb-up positioning.",patient:"Sitting or standing; arm at 90° elevation in scapular plane, thumb up.",therapist:"Apply controlled downward resistance near distal forearm.",steps:["Raise arm in scapular plane with thumb up.","Resist downward pressure while patient maintains position.","Document strength and pain."],positive:"Pain or weakness.",meaning:"Contributes to supraspinatus/rotator cuff assessment, not definitive alone.",caution:"Avoid provocative loading in acute shoulder pain."},
  {name:"Lift-Off Test",region:"Shoulder",purpose:"Assess subscapularis function.",patient:"Standing; dorsum of hand rests on lower back.",therapist:"Observe and support as necessary without forcing internal rotation.",steps:["Ask patient to lift hand away from back without extending wrist.","Observe ability to maintain position.","Compare with other side if possible."],positive:"Inability to lift or hold hand away from back.",meaning:"May indicate subscapularis weakness or tear; limited range can prevent testing.",caution:"Avoid with restricted or painful internal rotation."},
  {name:"Belly Press Test",region:"Shoulder",purpose:"Assess subscapularis function when lift-off is difficult.",patient:"Sitting or standing; palm presses against abdomen.",therapist:"Observe elbow and wrist positioning.",steps:["Ask patient to press palm into abdomen.","Keep elbow forward while maintaining pressure.","Observe elbow drifting back or wrist flexion compensation."],positive:"Inability to maintain forward elbow position without compensation.",meaning:"Supports possible subscapularis dysfunction.",caution:"Avoid excessive force in painful shoulders."},
  {name:"External Rotation Lag Sign",region:"Shoulder",purpose:"Assess posterosuperior rotator cuff integrity, especially infraspinatus.",patient:"Sitting; elbow flexed 90° and arm near side.",therapist:"Support elbow and place shoulder into comfortable near-end-range external rotation.",steps:["Position arm in external rotation without provoking pain.","Ask patient to hold position as support is released.","Observe return toward internal rotation."],positive:"Inability to maintain external rotation (lag).",meaning:"May suggest significant rotator cuff weakness or tear.",caution:"Do not force external rotation with instability or acute injury."},
  {name:"Hornblower's Sign",region:"Shoulder",purpose:"Assess teres minor function.",patient:"Sitting; shoulder elevated in scapular plane and elbow flexed.",therapist:"Support upper arm and observe external rotation control.",steps:["Position shoulder around 90° abduction and elbow flexed.","Ask patient to externally rotate and maintain hand position.","Observe inability or compensatory movements."],positive:"Inability to maintain external rotation.",meaning:"May suggest teres minor dysfunction.",caution:"Avoid forcing elevation or rotation in painful shoulders."},
  {name:"Speed's Test",region:"Shoulder",purpose:"Provoke symptoms related to long head of biceps tendon.",patient:"Standing; shoulder flexed forward, elbow extended and forearm supinated.",therapist:"Apply gentle downward resistance to forearm.",steps:["Position shoulder in forward flexion and palm upward.","Ask patient to resist downward force.","Ask location of reproduced pain."],positive:"Familiar anterior shoulder/bicipital groove pain.",meaning:"May contribute to assessment of long-head biceps-related pain; limited specificity.",caution:"Use gentle resistance with suspected tendon injury."},
  {name:"Yergason's Test",region:"Shoulder",purpose:"Assess symptoms related to long head of biceps tendon.",patient:"Sitting; elbow at side flexed 90°, forearm pronated.",therapist:"Resist forearm supination while stabilizing elbow.",steps:["Ask patient to supinate forearm against resistance.","Optionally combine with gentle external rotation as tolerated.","Document pain or snapping near bicipital groove."],positive:"Anterior shoulder pain or snapping at bicipital groove.",meaning:"May support biceps tendon-related pathology, not diagnostic alone.",caution:"Avoid strong resistance in acute tendon pain."},
  {name:"Trendelenburg Test",region:"Hip",purpose:"Assess functional pelvic control by hip abductors.",patient:"Standing on one leg with safe nearby support.",therapist:"Stand behind or in front to observe pelvic alignment.",steps:["Ensure patient can safely stand with support available.","Ask patient to lift one foot from floor.","Observe contralateral pelvic drop or trunk lean."],positive:"Pelvis drops on unsupported side or marked compensatory trunk lean.",meaning:"May reflect hip abductor weakness or impaired motor control; pain and balance can influence results.",caution:"Guard against falls; avoid unsupported single-leg stance when unsafe."},
  {name:"Ober's Test",region:"Hip",purpose:"Assess lateral thigh soft-tissue flexibility (historically IT band/TFL).",patient:"Side-lying with lower hip/knee flexed for stability.",therapist:"Stabilize pelvis and support upper leg.",steps:["Extend and abduct upper hip while stabilizing pelvis.","Allow controlled adduction without forcing.","Observe restriction or symptom reproduction."],positive:"Restricted hip adduction with pelvis stabilized.",meaning:"Reflects lateral hip soft-tissue mobility; does not isolate IT band tightness.",caution:"Avoid forceful movement with hip pain or instability."},
  {name:"Ely's Test",region:"Knee",purpose:"Assess rectus femoris length.",patient:"Prone with pelvis supported.",therapist:"Stand alongside and observe pelvis/hip.",steps:["Gently flex knee toward buttock.","Observe whether ipsilateral hip flexes or pelvis tilts.","Record range and symptom response."],positive:"Early hip flexion or anterior pelvic tilt with knee flexion.",meaning:"May suggest reduced rectus femoris flexibility.",caution:"Avoid aggressive knee flexion with recent injury or surgery."},
  {name:"Lachman Test",region:"Knee",purpose:"Assess anterior cruciate ligament (ACL) laxity.",patient:"Supine, relaxed; knee flexed approximately 20–30°.",therapist:"Stand beside the tested knee. One hand stabilizes distal femur; the other grasps proximal tibia.",steps:["Support the slightly flexed knee.","Stabilize the femur and draw the proximal tibia anteriorly.","Compare translation and end-feel with the other knee."],positive:"Greater anterior tibial translation and/or a soft endpoint compared with the other side.",meaning:"Supports possible ACL injury when combined with history and other findings.",caution:"Avoid forcing a painful or acutely injured knee; refer suspected major trauma."},
  {name:"McMurray Test",region:"Knee",purpose:"Assess possible meniscal pathology.",patient:"Supine with hip and knee initially flexed.",therapist:"Stand at the tested side; support the heel and palpate the knee joint line.",steps:["Flex the knee comfortably.","Rotate the tibia while moving the knee toward extension with appropriate varus/valgus positioning.","Observe for joint-line pain, catching or a palpable click."],positive:"Reproduction of familiar joint-line symptoms with a palpable or audible click may be suggestive.",meaning:"Contributes to assessment of meniscal pathology; no single test confirms a tear.",caution:"Do not force rotation if the knee is locked, swollen or very painful."},
  {name:"Neer Test",region:"Shoulder",purpose:"Reproduce symptoms associated with subacromial shoulder pain.",patient:"Sitting or standing, arm relaxed.",therapist:"Stand beside the patient; stabilize scapula and support the arm.",steps:["Stabilize the scapula.","Passively elevate the arm in forward flexion with the shoulder internally rotated as tolerated.","Ask whether the maneuver reproduces familiar pain."],positive:"Reproduction of familiar anterolateral shoulder pain.",meaning:"A symptom-provocation finding, not a definitive diagnosis of impingement.",caution:"Stop if there is severe pain, recent trauma or instability."},
  {name:"Hawkins–Kennedy Test",region:"Shoulder",purpose:"Assess provocation of subacromial shoulder pain.",patient:"Sitting or standing; shoulder and elbow flexed to approximately 90°.",therapist:"Stand in front or beside the patient, supporting elbow and forearm.",steps:["Flex the shoulder and elbow to 90°.","Gently internally rotate the shoulder by moving the forearm downward.","Ask whether familiar shoulder pain occurs."],positive:"Familiar anterolateral shoulder pain.",meaning:"May support a subacromial pain presentation when considered with the full examination.",caution:"Avoid aggressive rotation in acute painful shoulders."},
  {name:"Straight Leg Raise",region:"Lumbar",purpose:"Assess neural mechanosensitivity in possible lumbar radicular pain.",patient:"Supine with both legs relaxed.",therapist:"Stand beside the symptomatic leg; support heel and maintain knee extension.",steps:["Slowly raise the straight leg by flexing the hip.","Note angle and distribution of reproduced symptoms.","Differentiate radiating symptoms from ordinary hamstring stretch."],positive:"Reproduction of familiar radiating leg symptoms, often between approximately 30° and 70°.",meaning:"Can support a lumbar nerve-root-related presentation; interpretation requires neurological examination.",caution:"Do not provoke severe or progressive neurological symptoms."},
  {name:"Phalen Test",region:"Wrist",purpose:"Provoke symptoms associated with median nerve compression at the carpal tunnel.",patient:"Sitting with elbows supported or comfortably flexed.",therapist:"Face the patient and observe symptoms; hands-on pressure is not necessary.",steps:["Ask the patient to flex both wrists fully, backs of hands together.","Hold up to 60 seconds or stop when familiar symptoms appear.","Record distribution and timing of tingling or numbness."],positive:"Familiar paresthesia in median-nerve-innervated digits.",meaning:"A supportive finding in suspected carpal tunnel syndrome, not diagnostic alone.",caution:"Stop if symptoms become intense."},
  {name:"Thomas Test",region:"Hip",purpose:"Assess hip flexor length and potential contracture.",patient:"Supine near table edge; draw one knee toward chest to flatten lumbar lordosis.",therapist:"Stand beside the table and observe the opposite thigh and knee.",steps:["Ask the patient to bring one knee to the chest.","Observe whether the opposite thigh remains supported on the table.","Note thigh elevation and knee extension as potential clues to different muscle limitations."],positive:"Opposite thigh lifts off the table or cannot reach neutral hip extension.",meaning:"Suggests reduced hip flexor length, interpreted alongside pelvic positioning.",caution:"Support the patient safely near the edge of the table."},
  {name:"Spurling Test",region:"Cervical",purpose:"Assess reproduction of symptoms consistent with cervical radiculopathy.",patient:"Sitting upright with neck positioned comfortably.",therapist:"Stand behind the patient, providing controlled support.",steps:["Only after screening, gently extend and side-bend the neck toward the symptomatic side.","Apply carefully controlled axial compression only when appropriate.","Check whether familiar radiating arm symptoms are reproduced."],positive:"Reproduction of familiar radiating arm pain or paresthesia rather than isolated neck discomfort.",meaning:"May support cervical radiculopathy in combination with neurological assessment.",caution:"Do not perform with suspected cervical instability, significant trauma, myelopathy, vascular concerns or progressive neurological deficit."},

  {name:"Upper Limb Neurodynamic Test 1 (ULNT1 — Median Bias)",region:"Neurodynamic",purpose:"Assess upper-limb neural mechanosensitivity with a median-nerve-biased sequence.",patient:"Supine, head and neck supported, shoulder near table edge; explain that testing stops at tolerable symptoms.",therapist:"Stand beside the tested arm. Support the shoulder girdle, elbow, wrist and hand; avoid forceful depression.",steps:["Gently stabilize/depress the shoulder girdle as tolerated and abduct the shoulder.","Supinate the forearm, extend the wrist and fingers, then gradually externally rotate the shoulder.","Slowly extend the elbow within tolerance.","Use gentle contralateral and ipsilateral cervical side-flexion as structural differentiation while holding limb position."],positive:"Reproduction of familiar symptoms with a meaningful change on structural differentiation and/or relevant side-to-side asymmetry; stretching alone is insufficient.",meaning:"May indicate altered neural mechanosensitivity, not proof of median neuropathy or cervical radiculopathy.",caution:"Stop for severe pain, progressive weakness, new neurological signs or marked irritability; avoid aggressive sustained tension."},
  {name:"Upper Limb Neurodynamic Test 2A (ULNT2A — Median Bias)",region:"Neurodynamic",purpose:"Alternative median-nerve-biased upper-limb neurodynamic sequence.",patient:"Supine near the edge of the plinth, arm initially supported at the side.",therapist:"Stand at the test side, supporting the arm while controlling shoulder girdle, elbow and wrist.",steps:["Gently depress the shoulder girdle and extend the elbow as tolerated.","Externally rotate the shoulder and supinate the forearm.","Extend the wrist and fingers.","Gradually abduct the shoulder, then use gentle neck side-flexion to differentiate neural from local tissue symptoms."],positive:"Familiar symptoms that vary with sensitizing or easing movements and differ meaningfully from the opposite side.",meaning:"Supports neural mechanosensitivity in the clinical context; does not independently localize a lesion.",caution:"Sequences vary across teaching systems; do not force end-range positions."},
  {name:"Upper Limb Neurodynamic Test 2B (ULNT2B — Radial Bias)",region:"Neurodynamic",purpose:"Assess upper-limb mechanosensitivity using a radial-nerve-biased sequence.",patient:"Supine near plinth edge with arm supported.",therapist:"Stand alongside; control shoulder depression, elbow extension and forearm/hand position.",steps:["Gently depress the shoulder girdle.","Extend the elbow, internally rotate the shoulder and pronate the forearm.","Flex the wrist, fingers and thumb with appropriate ulnar deviation as tolerated.","Gradually abduct the shoulder and use gentle cervical side-flexion for structural differentiation."],positive:"Reproduction of familiar radial-sided arm symptoms with symptom modulation during differentiation.",meaning:"May suggest neural mechanosensitivity but does not diagnose radial nerve entrapment.",caution:"Avoid strong shoulder traction or forced wrist positioning."},
  {name:"Upper Limb Neurodynamic Test 3 (ULNT3 — Ulnar Bias)",region:"Neurodynamic",purpose:"Assess upper-limb neural mechanosensitivity with an ulnar-nerve-biased sequence.",patient:"Supine, shoulder and arm supported.",therapist:"Stand at tested side and guide wrist, elbow and shoulder without force.",steps:["Extend the wrist and fingers with forearm pronation as tolerated.","Flex the elbow and externally rotate the shoulder.","Gradually abduct the shoulder, bringing the hand toward the ear or face without forcing the position.","Use gentle cervical side-flexion to check structural differentiation."],positive:"Familiar ulnar-sided symptoms that change with structural differentiation; isolated local stretch is not enough.",meaning:"May support neural mechanosensitivity, not a definitive ulnar neuropathy diagnosis.",caution:"Use caution with irritable cubital tunnel symptoms and avoid sustained elbow flexion if provocative."},
  {name:"Slump Test",region:"Neurodynamic",purpose:"Assess neural mechanosensitivity in the spinal and lower-limb neural system.",patient:"Sit near the edge of the plinth, hands behind back if comfortable, feet unsupported or supported as needed.",therapist:"Stand beside the patient to guard balance and guide spinal, neck and leg movement.",steps:["Ask the patient to gently slump through the thoracic and lumbar spine.","Add cervical flexion if tolerated.","Extend one knee and then dorsiflex the ankle as tolerated.","Ease cervical flexion or ankle dorsiflexion to determine whether familiar symptoms change."],positive:"Familiar leg symptoms reproduced and meaningfully modified by structural differentiation, not hamstring stretch alone.",meaning:"Suggests neural mechanosensitivity but cannot establish the exact cause.",caution:"Screen for cauda equina symptoms, progressive neurological deficit, severe irritability and recent trauma; stop if symptoms escalate."},
  {name:"Straight Leg Raise with Structural Differentiation",region:"Neurodynamic",purpose:"Assess sciatic-system mechanosensitivity with a sensitizing/easing movement.",patient:"Supine with pelvis level and opposite leg relaxed.",therapist:"Stand at tested side, support the heel and maintain comfortable knee extension.",steps:["Slowly flex the hip with knee extended until familiar symptoms or first resistance.","Record symptom location and approximate hip angle.","At a fixed hip position, gently add or release ankle dorsiflexion to observe symptom change.","Compare sides and distinguish radiating symptoms from local hamstring stretch."],positive:"Familiar radiating leg symptoms altered by ankle movement or another structural differentiator.",meaning:"May support neural involvement in conjunction with neurological screening and history.",caution:"Do not aggressively provoke radiating pain; screen urgent neurological red flags."},
  {name:"Crossed Straight Leg Raise",region:"Neurodynamic",purpose:"Assess whether raising the unaffected leg reproduces contralateral radicular symptoms.",patient:"Supine with both legs relaxed.",therapist:"Stand beside the leg without primary symptoms; support heel and knee.",steps:["Gently elevate the asymptomatic leg with knee extended.","Observe whether familiar symptoms develop in the opposite symptomatic leg.","Stop when symptoms are reproduced; document distribution and angle."],positive:"Raising the less symptomatic leg reproduces familiar radiating pain in the opposite leg.",meaning:"May support lumbar disc-related nerve-root irritation in an appropriate clinical presentation; not diagnostic alone.",caution:"Avoid repeated strong provocation and refer urgent progressive neurological findings."},
  {name:"Prone Knee Bend / Femoral Nerve Stretch",region:"Neurodynamic",purpose:"Assess anterior-thigh neural mechanosensitivity with a femoral-nerve-biased movement.",patient:"Prone with pelvis supported; pillow under abdomen if needed.",therapist:"Stand beside the tested leg, support ankle and control knee flexion and hip position.",steps:["Gently flex the knee while the hip remains near neutral.","If appropriate, add a small amount of hip extension without excessive lumbar extension.","Compare anterior thigh symptoms and range side to side.","Ease knee flexion or change neck position only if clinically appropriate to help interpret symptoms."],positive:"Reproduction of familiar anterior thigh radiating symptoms rather than quadriceps stretch alone.",meaning:"May suggest femoral nerve or upper lumbar neural mechanosensitivity; further assessment is required.",caution:"Avoid in acute knee injury, significant hip pain or severe lumbar irritability."},
  {name:"Seated Knee Extension Neurodynamic Screen",region:"Neurodynamic",purpose:"Gentle functional screen of neural symptom behavior during seated knee extension.",patient:"Sit upright with hips and knees flexed, feet initially supported.",therapist:"Sit or stand beside patient, observing posture and symptoms.",steps:["Record baseline leg symptoms in comfortable sitting.","Slowly extend one knee with the trunk upright.","If appropriate, compare symptoms with ankle dorsiflexion and slight change in spinal posture.","Compare both sides and document symptom distribution."],positive:"Familiar symptoms that change with neural sensitizing/easing movements, beyond normal muscle stretch.",meaning:"A screening maneuver rather than a standardized stand-alone diagnostic test.",caution:"Do not force knee extension or use with unstable sitting balance."},

  {name:"Romberg Test",region:"Balance",purpose:"Screen static balance with reduced visual input.",patient:"Stand with feet together, arms by sides, first eyes open then closed; use a safe stance.",therapist:"Stand close beside or behind the patient with hands ready to guard, without obstructing movement.",steps:["Explain the test and check that the patient can stand safely with eyes open.","Ask the patient to stand with feet together and arms relaxed for a short timed period with eyes open.","If safe, ask the patient to close the eyes while you guard closely.","Stop if marked sway, stepping, loss of balance or distress occurs; record time and degree of sway."],positive:"Marked increase in sway or loss of balance after eye closure.",meaning:"May indicate impaired proprioceptive or vestibular contribution; interpret with vision, sensation, vestibular and neurological findings.",caution:"Do not test unsupported if fall risk is high; use a gait belt and close guarding where trained."},
  {name:"Tandem Stance Test",region:"Balance",purpose:"Assess narrow-base static balance and postural control.",patient:"Stand heel-to-toe in a straight line, arms relaxed, near a stable support.",therapist:"Stand close beside the patient, ready to guard at the pelvis or trunk.",steps:["Demonstrate heel-to-toe stance.","Ask the patient to place one foot directly in front of the other.","Time the hold up to the protocol limit, then repeat with the opposite foot leading.","Record duration, foot position, stepping and assistance required."],positive:"Inability to maintain tandem stance for the expected duration or repeated stepping.",meaning:"Suggests reduced static balance; age, footwear and protocol affect interpretation.",caution:"Use close guarding; do not use if standing is unsafe."},
  {name:"Single-Leg Stance Test",region:"Balance",purpose:"Assess unilateral balance and lower-limb postural control.",patient:"Stand on one leg with hands on hips or arms relaxed, beside a stable support.",therapist:"Stand close to the patient and guard against a fall.",steps:["Explain and demonstrate the task.","Ask the patient to lift one foot without touching the stance leg.","Time the hold to the chosen protocol limit.","Repeat on the other side and record duration, trunk/pelvic strategy and foot touches."],positive:"Shortened hold, repeated foot touches or marked compensatory movement relative to norms or the other side.",meaning:"May reflect balance, strength, pain or proprioceptive limitations; it is not specific to one impairment.",caution:"Guard closely and stop for pain, dizziness or unsafe sway."},
  {name:"Functional Reach Test",region:"Balance",purpose:"Measure limits of stability during forward reaching in standing.",patient:"Stand side-on beside a wall, feet shoulder-width apart, arm raised to 90° shoulder flexion.",therapist:"Stand beside the patient; position a measuring scale at shoulder level and guard as needed.",steps:["Record the starting position of the third metacarpal on the scale.","Ask the patient to reach forward as far as possible without stepping or losing balance.","Record the furthest reach and return to start safely.","Repeat according to the selected protocol and document the best or mean score."],positive:"Reduced reach distance or stepping/loss of balance during the task.",meaning:"May indicate reduced functional limits of stability; interpret using validated age- and population-appropriate references.",caution:"Do not perform without guarding if fall risk is present; avoid if shoulder pain limits reaching."},
  {name:"Berg Balance Scale",region:"Balance",purpose:"Standardized 14-item measure of static and dynamic balance in functional tasks.",patient:"Use a firm chair, step, stopwatch, ruler and safe standing area; patient wears usual footwear and uses usual aid as specified.",therapist:"Trained clinician positions close enough to guard and follows the standardized instructions and scoring criteria.",steps:["Administer all 14 standardized tasks, including transfers, standing, reaching, turning and single-leg stance.","Give only the permitted instructions and demonstrations in the official protocol.","Score each item from 0 to 4 according to the level of independence and quality.","Sum item scores for a total out of 56 and document any aid or assistance."],positive:"Lower total score or inability to complete specific tasks indicates greater balance limitation; use validated cut-offs appropriate to the population.",meaning:"Quantifies functional balance and helps monitor change; it does not identify the cause of imbalance.",caution:"Requires close guarding and standardized administration; do not attempt challenging items if unsafe."},
  {name:"Finger-to-Finger Targeting Test",region:"Coordination",purpose:"Assess upper-limb coordination, target accuracy and the ability to adjust movement to a changing target.",patient:"Sit comfortably with the arm supported initially if needed; keep eyes open.",therapist:"Sit or stand facing the patient at a comfortable arm's length. Hold your index finger in front of the patient, within easy reach.",steps:["Explain and demonstrate the task, then ask the patient to touch the tip of your index finger with their own index finger.","Move your target finger to a new position (for example, higher, lower, left or right) and ask the patient to reach and touch it each time.","Vary target positions and repeat several times; test the other arm and compare sides.","Observe accuracy, speed, smoothness, tremor, trajectory and whether the patient overshoots or undershoots the target."],positive:"Repeated overshooting or undershooting (dysmetria), intention tremor, irregular trajectory or difficulty accurately reaching changing targets.",meaning:"May indicate impaired coordination, including possible cerebellar involvement; weakness, sensory loss, visual problems, pain and comprehension can also affect performance.",caution:"Keep targets within comfortable reach, support a weak arm and guard against loss of balance. Eyes-closed testing is not part of the basic version and should only be added when clinically appropriate and safe."},
  {name:"Finger-to-Nose-to-Finger Test",region:"Coordination",purpose:"Assess upper-limb coordination, movement accuracy and cerebellar function using alternating self-target and examiner-target movements.",patient:"Sit comfortably with trunk supported and both arms available; begin with eyes open.",therapist:"Sit or stand facing the patient and hold your index finger at a comfortable distance within the patient's reach.",steps:["Ask the patient to touch the tip of their own nose with the index finger.","Then ask them to touch the tip of your stationary index finger.","Ask them to alternate repeatedly between their nose and your finger.","Move your target finger to different positions and repeat; test both arms and compare sides.","Observe accuracy, smoothness, speed, intention tremor, overshooting or undershooting, and ability to follow the changing target."],positive:"Dysmetria (past-pointing or undershooting), intention tremor, decomposition of movement or repeated difficulty reaching the nose and examiner's target accurately.",meaning:"May suggest impaired upper-limb coordination, including possible cerebellar dysfunction; interpret with strength, sensation, vision, cognition and other neurological findings.",caution:"Use a reachable target, avoid rapid or extreme movements, and support the arm if needed. Eyes-closed testing is an optional modification only when safe; it is not required for the standard procedure."},
  {name:"Heel-to-Shin Test",region:"Coordination",purpose:"Assess lower-limb coordination and accuracy.",patient:"Lie supine with legs extended and enough space to move.",therapist:"Stand beside the patient and observe both lower limbs.",steps:["Ask the patient to place one heel on the opposite knee.","Slide the heel down the shin toward the ankle in a straight line.","Repeat several times and test the other side.","Observe trajectory, smoothness, tremor and ability to maintain contact."],positive:"Repeated inability to follow the shin, irregular movement or marked side-to-side difference.",meaning:"May suggest impaired lower-limb coordination; pain, weakness and sensory loss are alternative explanations.",caution:"Modify for hip or knee pain, restricted range or recent surgery."},
  {name:"Rapid Alternating Movements",region:"Coordination",purpose:"Assess the speed, rhythm and sequencing of alternating movements (dysdiadochokinesia screen).",patient:"Sit supported with hands resting on thighs or forearms supported.",therapist:"Face the patient and demonstrate the movement clearly.",steps:["Demonstrate alternating palm-up and palm-down hand movements.","Ask the patient to repeat as quickly and regularly as possible.","Test both hands and compare rhythm, amplitude and speed.","If appropriate, test rapid foot tapping and compare sides."],positive:"Irregular, slow or poorly coordinated alternating movements.",meaning:"May indicate impaired motor coordination; interpret alongside strength, sensation, comprehension and joint mobility.",caution:"Avoid prolonged repetition if pain or fatigue develops."},
  {name:"Timed Up and Go (TUG)",region:"Functional Performance",purpose:"Assess functional mobility, transfers, turning and walking.",patient:"Sit in a standard chair; mark a 3-metre walking line; use usual footwear and walking aid.",therapist:"Stand nearby with a stopwatch and guard according to fall risk.",steps:["Explain and demonstrate: stand from the chair, walk 3 metres, turn, return and sit.","Start timing on 'Go' and stop when the patient sits again.","Allow the usual walking aid and document its use.","Record time, gait quality, turning, balance and assistance."],positive:"Slower time, unsafe turning, loss of balance or need for assistance; interpret time using population-specific thresholds.",meaning:"Screens functional mobility and fall risk but is not diagnostic by itself.",caution:"Use guarding and a clear walkway; stop for dizziness, chest pain or unsafe instability."},
  {name:"5 Times Sit-to-Stand Test",region:"Functional Performance",purpose:"Measure functional lower-limb strength and transfer performance.",patient:"Sit in a stable standard-height chair, arms folded across chest if safe, feet flat.",therapist:"Stand beside the patient to guard and time the task.",steps:["Demonstrate five complete sit-to-stand repetitions.","Ask the patient to stand fully and sit down five times as quickly and safely as possible.","Start timing on 'Go' and stop when fully standing on the fifth repetition.","Record time, arm use, movement quality, symptoms and any assistance."],positive:"Longer time, inability to complete, arm push-off or poor movement quality relative to appropriate norms.",meaning:"Reflects transfer ability and lower-limb functional performance; pain, balance and cardiopulmonary capacity influence results.",caution:"Use a stable chair and guard closely; stop for dizziness, chest pain or severe pain."},
  {name:"10-Metre Walk Test",region:"Functional Performance",purpose:"Measure usual or fast walking speed over a standardized distance.",patient:"Walk along a straight, unobstructed walkway with acceleration/deceleration space; use usual aid.",therapist:"Mark the timed central 10 metres and time the walk using the selected protocol.",steps:["Explain whether usual or fast speed is being tested.","Allow the patient to accelerate before the timed section.","Time the central 10 metres and record the distance and time.","Calculate speed in metres per second (distance divided by time); repeat as protocol requires."],positive:"Reduced gait speed or inability to complete safely compared with relevant norms.",meaning:"Quantifies walking speed and helps monitor mobility change; use consistent protocol and aid.",caution:"Guard as indicated and ensure sufficient walkway clearance."},
  {name:"6-Minute Walk Test",region:"Functional Performance",purpose:"Measure submaximal walking capacity and functional endurance.",patient:"Use a flat measured corridor, usually 30 metres, with chairs and emergency response access available.",therapist:"Trained clinician monitors symptoms, heart rate, blood pressure, oxygen saturation and perceived exertion as indicated.",steps:["Screen medical stability and record baseline vital signs and symptoms.","Explain the goal: cover as much distance as possible in six minutes, with rest permitted.","Start timing and provide standardized encouragement each minute.","At six minutes, stop and record total distance, rests, symptoms, exertion and post-test observations."],positive:"Reduced distance, symptom-limited performance or abnormal physiological response relative to clinical context and appropriate norms.",meaning:"Assesses integrated functional exercise capacity, not a diagnosis of a specific disease.",caution:"Use established contraindication and termination criteria; stop for chest pain, intolerable dyspnoea, dizziness, pallor or concerning vital-sign changes."},
  {name:"Gait Observation",region:"Gait & Posture",purpose:"Describe walking pattern, symmetry, stability and use of compensatory strategies.",patient:"Walk at usual speed along a clear walkway, turn and return; use usual footwear and aid.",therapist:"Observe from front, side and behind where possible, maintaining patient safety.",steps:["Ask about usual walking ability, pain and assistive-device use.","Observe initiation, step length, cadence, base of support, arm swing and foot clearance.","Observe stance/swing symmetry, trunk and pelvic movement, turning and balance.","Document deviations objectively and relate them to symptoms and function."],positive:"Antalgic pattern, asymmetry, reduced foot clearance, instability or other deviations from expected gait.",meaning:"Describes functional movement impairments; gait deviations are not diagnostic alone.",caution:"Use guarding or an aid if balance is impaired; do not ask for unsupported walking when unsafe."},
  {name:"Postural Assessment",region:"Gait & Posture",purpose:"Describe static alignment and postural strategies relevant to symptoms and function.",patient:"Stand comfortably in usual posture with feet positioned naturally; expose only the area necessary and maintain dignity.",therapist:"Observe at eye level from anterior, lateral and posterior views; use landmarks consistently.",steps:["Explain that posture is descriptive and does not by itself identify the cause of pain.","Observe head, shoulder, spinal, pelvic, hip, knee and foot alignment from multiple views.","Note asymmetry, weight distribution and comfortable movement into different positions.","Record findings neutrally and correlate with function, symptoms and movement testing."],positive:"Document observed asymmetry or posture that is associated with symptoms or functional limitation; there is no single universally 'abnormal' posture.",meaning:"Provides context for movement assessment; static posture alone should not be used to diagnose pain or structural pathology.",caution:"Avoid shaming language or forcing a 'correct' posture; stop if standing causes symptoms or instability."},
  {name:"Resting Vital Signs",region:"Vital Signs",purpose:"Establish baseline physiological status before exercise or functional testing when clinically indicated.",patient:"Rest seated or supine in a quiet environment; use correctly sized blood-pressure cuff and validated equipment.",therapist:"Clinician trained in vital-sign measurement; position equipment correctly and explain the procedure.",steps:["Allow a quiet rest period and ask about relevant symptoms or recent exertion.","Measure pulse rate/rhythm, blood pressure, respiratory rate and oxygen saturation as indicated.","Repeat unexpected readings after checking technique and equipment.","Document position, device, values, symptoms and relevant context."],positive:"Values outside expected or patient-specific ranges, concerning trends or symptoms require clinical interpretation and may require medical review.",meaning:"Helps assess safety for activity; interpret using current guidelines, baseline and clinical context rather than a single isolated value.",caution:"Follow local escalation protocols; defer exercise and seek urgent assessment for concerning symptoms or unstable observations."},
  {"name":"Drop Arm Test","region":"Shoulder","purpose":"Catalogue entry for Drop Arm Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Painful Arc Test","region":"Shoulder","purpose":"Catalogue entry for Painful Arc Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Shoulder Apprehension Test","region":"Shoulder","purpose":"Catalogue entry for Shoulder Apprehension Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Relocation Test","region":"Shoulder","purpose":"Catalogue entry for Relocation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Surprise / Release Test","region":"Shoulder","purpose":"Catalogue entry for Surprise / Release Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Sulcus Sign","region":"Shoulder","purpose":"Catalogue entry for Sulcus Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Load and Shift Test","region":"Shoulder","purpose":"Catalogue entry for Load and Shift Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Anterior Drawer Test (Shoulder)","region":"Shoulder","purpose":"Catalogue entry for Anterior Drawer Test (Shoulder); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterior Drawer Test (Shoulder)","region":"Shoulder","purpose":"Catalogue entry for Posterior Drawer Test (Shoulder); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterior Apprehension Test","region":"Shoulder","purpose":"Catalogue entry for Posterior Apprehension Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cross-Body Adduction Test","region":"Shoulder","purpose":"Catalogue entry for Cross-Body Adduction Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"AC Joint Shear Test","region":"Shoulder","purpose":"Catalogue entry for AC Joint Shear Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Paxinos Test","region":"Shoulder","purpose":"Catalogue entry for Paxinos Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"O'Brien Active Compression Test","region":"Shoulder","purpose":"Catalogue entry for O'Brien Active Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Biceps Load Test II","region":"Shoulder","purpose":"Catalogue entry for Biceps Load Test II; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Uppercut Test","region":"Shoulder","purpose":"Catalogue entry for Uppercut Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Biceps Groove Tenderness Test","region":"Shoulder","purpose":"Catalogue entry for Biceps Groove Tenderness Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Bear Hug Test","region":"Shoulder","purpose":"Catalogue entry for Bear Hug Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Napoleon Test","region":"Shoulder","purpose":"Catalogue entry for Napoleon Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Internal Rotation Lag Sign","region":"Shoulder","purpose":"Catalogue entry for Internal Rotation Lag Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Drop Sign","region":"Shoulder","purpose":"Catalogue entry for Drop Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"ER Resistance Test","region":"Shoulder","purpose":"Catalogue entry for ER Resistance Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Scapular Assistance Test","region":"Shoulder","purpose":"Catalogue entry for Scapular Assistance Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Scapular Retraction Test","region":"Shoulder","purpose":"Catalogue entry for Scapular Retraction Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Scapular Dyskinesis Test","region":"Shoulder","purpose":"Catalogue entry for Scapular Dyskinesis Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Wall Push-Up Test","region":"Shoulder","purpose":"Catalogue entry for Wall Push-Up Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cozen's Test","region":"Elbow","purpose":"Catalogue entry for Cozen's Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Mill's Test","region":"Elbow","purpose":"Catalogue entry for Mill's Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Maudsley's Test","region":"Elbow","purpose":"Catalogue entry for Maudsley's Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Hook Test","region":"Elbow","purpose":"Catalogue entry for Hook Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Moving Valgus Stress Test","region":"Elbow","purpose":"Catalogue entry for Moving Valgus Stress Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Milking Maneuver","region":"Elbow","purpose":"Catalogue entry for Milking Maneuver; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Valgus Stress Test (Elbow)","region":"Elbow","purpose":"Catalogue entry for Valgus Stress Test (Elbow); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Varus Stress Test (Elbow)","region":"Elbow","purpose":"Catalogue entry for Varus Stress Test (Elbow); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterolateral Rotatory Instability Test","region":"Elbow","purpose":"Catalogue entry for Posterolateral Rotatory Instability Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Chair Push-Up Test","region":"Elbow","purpose":"Catalogue entry for Chair Push-Up Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Tabletop Relocation Test","region":"Elbow","purpose":"Catalogue entry for Tabletop Relocation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Tinel Sign at Cubital Tunnel","region":"Elbow","purpose":"Catalogue entry for Tinel Sign at Cubital Tunnel; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Elbow Flexion Test","region":"Elbow","purpose":"Catalogue entry for Elbow Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Ulnar Nerve Subluxation Test","region":"Elbow","purpose":"Catalogue entry for Ulnar Nerve Subluxation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Biceps Squeeze Test","region":"Elbow","purpose":"Catalogue entry for Biceps Squeeze Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Distal Biceps Hook Test","region":"Elbow","purpose":"Catalogue entry for Distal Biceps Hook Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Tinel Sign (Carpal Tunnel)","region":"Wrist & Hand","purpose":"Catalogue entry for Tinel Sign (Carpal Tunnel); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Durkan Carpal Compression Test","region":"Wrist & Hand","purpose":"Catalogue entry for Durkan Carpal Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Finkelstein Test","region":"Wrist & Hand","purpose":"Catalogue entry for Finkelstein Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Eichhoff Test","region":"Wrist & Hand","purpose":"Catalogue entry for Eichhoff Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"WHAT Test","region":"Wrist & Hand","purpose":"Catalogue entry for WHAT Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Wrist Flexion/Compression Test","region":"Wrist & Hand","purpose":"Catalogue entry for Wrist Flexion/Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Reverse Phalen Test","region":"Wrist & Hand","purpose":"Catalogue entry for Reverse Phalen Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Hand Elevation Test","region":"Wrist & Hand","purpose":"Catalogue entry for Hand Elevation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thenar Atrophy Assessment","region":"Wrist & Hand","purpose":"Catalogue entry for Thenar Atrophy Assessment; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thumb Opposition Test","region":"Wrist & Hand","purpose":"Catalogue entry for Thumb Opposition Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Froment Sign","region":"Wrist & Hand","purpose":"Catalogue entry for Froment Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Jeanne Sign","region":"Wrist & Hand","purpose":"Catalogue entry for Jeanne Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Wartenberg Sign","region":"Wrist & Hand","purpose":"Catalogue entry for Wartenberg Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"OK Sign (Anterior Interosseous Nerve)","region":"Wrist & Hand","purpose":"Catalogue entry for OK Sign (Anterior Interosseous Nerve); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Pinch Grip Test","region":"Wrist & Hand","purpose":"Catalogue entry for Pinch Grip Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Grip Strength Test","region":"Wrist & Hand","purpose":"Catalogue entry for Grip Strength Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Watson Scaphoid Shift Test","region":"Wrist & Hand","purpose":"Catalogue entry for Watson Scaphoid Shift Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"scaphoid Compression Test","region":"Wrist & Hand","purpose":"Catalogue entry for scaphoid Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"TFCC Compression Test","region":"Wrist & Hand","purpose":"Catalogue entry for TFCC Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Ulnar Fovea Sign","region":"Wrist & Hand","purpose":"Catalogue entry for Ulnar Fovea Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Piano Key Sign","region":"Wrist & Hand","purpose":"Catalogue entry for Piano Key Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"CMC Grind Test","region":"Wrist & Hand","purpose":"Catalogue entry for CMC Grind Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"FADIR Test","region":"Hip","purpose":"Catalogue entry for FADIR Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"FABER Test (Patrick Test)","region":"Hip","purpose":"Catalogue entry for FABER Test (Patrick Test); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Painful Maximal Squat","region":"Hip","purpose":"Catalogue entry for Painful Maximal Squat; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Toe-In Walking Test","region":"Hip","purpose":"Catalogue entry for Toe-In Walking Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Stinchfield Test","region":"Hip","purpose":"Catalogue entry for Stinchfield Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Log Roll Test","region":"Hip","purpose":"Catalogue entry for Log Roll Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Scour (Quadrant) Test","region":"Hip","purpose":"Catalogue entry for Scour (Quadrant) Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Active Hip Flexion Test","region":"Hip","purpose":"Catalogue entry for Active Hip Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Painful Active Hip Extension","region":"Hip","purpose":"Catalogue entry for Painful Active Hip Extension; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Passive Hip Internal Rotation","region":"Hip","purpose":"Catalogue entry for Passive Hip Internal Rotation; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Squat for Posterior Hip Pain","region":"Hip","purpose":"Catalogue entry for Squat for Posterior Hip Pain; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Groin Pain with Passive Abduction/Adduction","region":"Hip","purpose":"Catalogue entry for Groin Pain with Passive Abduction/Adduction; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Passive Hip Adduction","region":"Hip","purpose":"Catalogue entry for Passive Hip Adduction; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Hip Abductor Strength Test","region":"Hip","purpose":"Catalogue entry for Hip Abductor Strength Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"30-Second Single-Leg Stance","region":"Hip","purpose":"Catalogue entry for 30-Second Single-Leg Stance; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Greater Trochanter Tenderness","region":"Hip","purpose":"Catalogue entry for Greater Trochanter Tenderness; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Trendelenburg Sign","region":"Hip","purpose":"Catalogue entry for Trendelenburg Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Active Piriformis Test","region":"Hip","purpose":"Catalogue entry for Active Piriformis Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Seated Piriformis Stretch Test","region":"Hip","purpose":"Catalogue entry for Seated Piriformis Stretch Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Long Stride Walking Test","region":"Hip","purpose":"Catalogue entry for Long Stride Walking Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Ischiofemoral Impingement Test","region":"Hip","purpose":"Catalogue entry for Ischiofemoral Impingement Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"AB-HEER Test","region":"Hip","purpose":"Catalogue entry for AB-HEER Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Anterior Drawer Test (Knee)","region":"Knee","purpose":"Catalogue entry for Anterior Drawer Test (Knee); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterior Drawer Test (Knee)","region":"Knee","purpose":"Catalogue entry for Posterior Drawer Test (Knee); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Pivot Shift Test","region":"Knee","purpose":"Catalogue entry for Pivot Shift Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Valgus Stress Test (Knee)","region":"Knee","purpose":"Catalogue entry for Valgus Stress Test (Knee); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Varus Stress Test (Knee)","region":"Knee","purpose":"Catalogue entry for Varus Stress Test (Knee); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thessaly Test","region":"Knee","purpose":"Catalogue entry for Thessaly Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Apley Compression Test","region":"Knee","purpose":"Catalogue entry for Apley Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Apley Distraction Test","region":"Knee","purpose":"Catalogue entry for Apley Distraction Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Bounce Home Test","region":"Knee","purpose":"Catalogue entry for Bounce Home Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Joint Line Tenderness Test","region":"Knee","purpose":"Catalogue entry for Joint Line Tenderness Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Patellar Apprehension Test","region":"Knee","purpose":"Catalogue entry for Patellar Apprehension Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Clarke's Patellar Grind Test","region":"Knee","purpose":"Catalogue entry for Clarke's Patellar Grind Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Patellar Tap Test","region":"Knee","purpose":"Catalogue entry for Patellar Tap Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Bulge Sign","region":"Knee","purpose":"Catalogue entry for Bulge Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Sweep Test (Knee Effusion)","region":"Knee","purpose":"Catalogue entry for Sweep Test (Knee Effusion); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Wilson Test","region":"Knee","purpose":"Catalogue entry for Wilson Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Dial Test","region":"Knee","purpose":"Catalogue entry for Dial Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterolateral Drawer Test","region":"Knee","purpose":"Catalogue entry for Posterolateral Drawer Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Godfrey's Sag Sign","region":"Knee","purpose":"Catalogue entry for Godfrey's Sag Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Payr's Sign","region":"Knee","purpose":"Catalogue entry for Payr's Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Noble Compression Test","region":"Knee","purpose":"Catalogue entry for Noble Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Ober Test (Knee/ITB)","region":"Knee","purpose":"Catalogue entry for Ober Test (Knee/ITB); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Step-Down Test","region":"Knee","purpose":"Catalogue entry for Step-Down Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Anterior Drawer Test (ATFL)","region":"Ankle & Foot","purpose":"Catalogue entry for Anterior Drawer Test (ATFL); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Talar Tilt Test (Eversion)","region":"Ankle & Foot","purpose":"Catalogue entry for Talar Tilt Test (Eversion); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Kleiger's External Rotation Test","region":"Ankle & Foot","purpose":"Catalogue entry for Kleiger's External Rotation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cotton Test","region":"Ankle & Foot","purpose":"Catalogue entry for Cotton Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Dorsiflexion-External Rotation Test","region":"Ankle & Foot","purpose":"Catalogue entry for Dorsiflexion-External Rotation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Tibiofibular Compression Test","region":"Ankle & Foot","purpose":"Catalogue entry for Tibiofibular Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Heel Raise Test","region":"Ankle & Foot","purpose":"Catalogue entry for Heel Raise Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Single-Leg Heel Raise Test","region":"Ankle & Foot","purpose":"Catalogue entry for Single-Leg Heel Raise Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Navicular Drop Test","region":"Ankle & Foot","purpose":"Catalogue entry for Navicular Drop Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Feiss Line Test","region":"Ankle & Foot","purpose":"Catalogue entry for Feiss Line Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Mulder's Click Test","region":"Ankle & Foot","purpose":"Catalogue entry for Mulder's Click Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Metatarsal Squeeze Test","region":"Ankle & Foot","purpose":"Catalogue entry for Metatarsal Squeeze Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Morton's Test","region":"Ankle & Foot","purpose":"Catalogue entry for Morton's Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Tinel Sign (Tarsal Tunnel)","region":"Ankle & Foot","purpose":"Catalogue entry for Tinel Sign (Tarsal Tunnel); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Dorsiflexion-Eversion Test","region":"Ankle & Foot","purpose":"Catalogue entry for Dorsiflexion-Eversion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Homan's Sign (Historical; Not Recommended)","region":"Ankle & Foot","purpose":"Catalogue entry for Homan's Sign (Historical; Not Recommended); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Ottawa Ankle Rules Screen","region":"Ankle & Foot","purpose":"Catalogue entry for Ottawa Ankle Rules Screen; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Distraction Test","region":"Cervical","purpose":"Catalogue entry for Cervical Distraction Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Shoulder Abduction Relief Sign","region":"Cervical","purpose":"Catalogue entry for Shoulder Abduction Relief Sign; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Rotation Lateral Flexion Test","region":"Cervical","purpose":"Catalogue entry for Cervical Rotation Lateral Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Sharp-Purser Test","region":"Cervical","purpose":"Catalogue entry for Sharp-Purser Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Alar Ligament Stress Test","region":"Cervical","purpose":"Catalogue entry for Alar Ligament Stress Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Transverse Ligament Stress Test","region":"Cervical","purpose":"Catalogue entry for Transverse Ligament Stress Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Flexion-Rotation Test","region":"Cervical","purpose":"Catalogue entry for Cervical Flexion-Rotation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Compression Test","region":"Cervical","purpose":"Catalogue entry for Cervical Compression Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Valsalva Maneuver (Screen)","region":"Cervical","purpose":"Catalogue entry for Valsalva Maneuver (Screen); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Quadrant Test","region":"Cervical","purpose":"Catalogue entry for Cervical Quadrant Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Retraction Test","region":"Cervical","purpose":"Catalogue entry for Cervical Retraction Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Deep Neck Flexor Endurance Test","region":"Cervical","purpose":"Catalogue entry for Deep Neck Flexor Endurance Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cranio-Cervical Flexion Test","region":"Cervical","purpose":"Catalogue entry for Cranio-Cervical Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Vertebral Artery Test (Historical; Not a Clearance Test)","region":"Cervical","purpose":"Catalogue entry for Vertebral Artery Test (Historical; Not a Clearance Test); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Myelopathy Screening","region":"Cervical","purpose":"Catalogue entry for Cervical Myelopathy Screening; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Cervical Segmental Mobility Assessment","region":"Cervical","purpose":"Catalogue entry for Cervical Segmental Mobility Assessment; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Adam's Forward Bend Test","region":"Thoracic / Ribs","purpose":"Catalogue entry for Adam's Forward Bend Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Rib Springing Test","region":"Thoracic / Ribs","purpose":"Catalogue entry for Rib Springing Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Costovertebral Joint Spring Test","region":"Thoracic / Ribs","purpose":"Catalogue entry for Costovertebral Joint Spring Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Chest Expansion Measurement","region":"Thoracic / Ribs","purpose":"Catalogue entry for Chest Expansion Measurement; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thoracic Rotation Test","region":"Thoracic / Ribs","purpose":"Catalogue entry for Thoracic Rotation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thoracic Extension Mobility Test","region":"Thoracic / Ribs","purpose":"Catalogue entry for Thoracic Extension Mobility Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Prone Instability Test","region":"Lumbar / SI","purpose":"Catalogue entry for Prone Instability Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Passive Lumbar Extension Test","region":"Lumbar / SI","purpose":"Catalogue entry for Passive Lumbar Extension Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Kemp's Test","region":"Lumbar / SI","purpose":"Catalogue entry for Kemp's Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Lumbar Quadrant Test","region":"Lumbar / SI","purpose":"Catalogue entry for Lumbar Quadrant Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Schober Test","region":"Lumbar / SI","purpose":"Catalogue entry for Schober Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Modified Schober Test","region":"Lumbar / SI","purpose":"Catalogue entry for Modified Schober Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Stork Test (Gillet Test)","region":"Lumbar / SI","purpose":"Catalogue entry for Stork Test (Gillet Test); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Standing Flexion Test","region":"Lumbar / SI","purpose":"Catalogue entry for Standing Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Seated Flexion Test","region":"Lumbar / SI","purpose":"Catalogue entry for Seated Flexion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Thigh Thrust Test","region":"Lumbar / SI","purpose":"Catalogue entry for Thigh Thrust Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Distraction Test (SI Joint)","region":"Lumbar / SI","purpose":"Catalogue entry for Distraction Test (SI Joint); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Compression Test (SI Joint)","region":"Lumbar / SI","purpose":"Catalogue entry for Compression Test (SI Joint); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Sacral Thrust Test","region":"Lumbar / SI","purpose":"Catalogue entry for Sacral Thrust Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Gaenslen Test","region":"Lumbar / SI","purpose":"Catalogue entry for Gaenslen Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Yeoman Test","region":"Lumbar / SI","purpose":"Catalogue entry for Yeoman Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"FABER Test (SI Joint Pain Provocation)","region":"Lumbar / SI","purpose":"Catalogue entry for FABER Test (SI Joint Pain Provocation); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Posterior Pelvic Pain Provocation Test","region":"Lumbar / SI","purpose":"Catalogue entry for Posterior Pelvic Pain Provocation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Active Straight Leg Raise (Pelvic Girdle)","region":"Lumbar / SI","purpose":"Catalogue entry for Active Straight Leg Raise (Pelvic Girdle); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"prone Press-Up Test","region":"Lumbar / SI","purpose":"Catalogue entry for prone Press-Up Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Centralization / Peripheralization Assessment","region":"Lumbar / SI","purpose":"Catalogue entry for Centralization / Peripheralization Assessment; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Prone Knee Bend (Lumbar)","region":"Lumbar / SI","purpose":"Catalogue entry for Prone Knee Bend (Lumbar); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"TMJ Loading Test","region":"TMJ","purpose":"Catalogue entry for TMJ Loading Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"TMJ Joint Play Assessment","region":"TMJ","purpose":"Catalogue entry for TMJ Joint Play Assessment; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"TMJ Deviation / Deflection Observation","region":"TMJ","purpose":"Catalogue entry for TMJ Deviation / Deflection Observation; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Mandibular Range of Motion Test","region":"TMJ","purpose":"Catalogue entry for Mandibular Range of Motion Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"TMJ Palpation Test","region":"TMJ","purpose":"Catalogue entry for TMJ Palpation Test; standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true},
  {"name":"Craniocervical Flexion Test (TMJ Context)","region":"TMJ","purpose":"Catalogue entry for Craniocervical Flexion Test (TMJ Context); standardized clinical protocol requires verification before use.","patient":"","therapist":"","steps":[],"positive":"","meaning":"","caution":"","catalogOnly":true}
];

// Expanded regional catalogue. Entries are indexed here while detailed protocols are reviewed and added.
const expandedCatalog: {name:string;region:string}[] = [
  {
    "name": "Drop Arm Test",
    "region": "Shoulder"
  },
  {
    "name": "External Rotation Lag Sign",
    "region": "Shoulder"
  },
  {
    "name": "Empty Can Test (Jobe's Test)",
    "region": "Shoulder"
  },
  {
    "name": "Full Can Test",
    "region": "Shoulder"
  },
  {
    "name": "Bear Hug Test",
    "region": "Shoulder"
  },
  {
    "name": "Gerber Lift-Off Test",
    "region": "Shoulder"
  },
  {
    "name": "Internal Rotation Lag Sign",
    "region": "Shoulder"
  },
  {
    "name": "Belly Press Test",
    "region": "Shoulder"
  },
  {
    "name": "Belly-Off Sign",
    "region": "Shoulder"
  },
  {
    "name": "Hornblower's Sign",
    "region": "Shoulder"
  },
  {
    "name": "Neer Sign",
    "region": "Shoulder"
  },
  {
    "name": "Hawkins-Kennedy Test",
    "region": "Shoulder"
  },
  {
    "name": "Painful Arc Test",
    "region": "Shoulder"
  },
  {
    "name": "Resisted External Rotation Test",
    "region": "Shoulder"
  },
  {
    "name": "Anterior Apprehension Test",
    "region": "Shoulder"
  },
  {
    "name": "Relocation Test",
    "region": "Shoulder"
  },
  {
    "name": "Release Test (Surprise Test)",
    "region": "Shoulder"
  },
  {
    "name": "Anterior Drawer Test of the Shoulder",
    "region": "Shoulder"
  },
  {
    "name": "O'Brien Active Compression Test",
    "region": "Shoulder"
  },
  {
    "name": "Crank Test",
    "region": "Shoulder"
  },
  {
    "name": "Compression-Rotation Test",
    "region": "Shoulder"
  },
  {
    "name": "Upper Cut Test",
    "region": "Shoulder"
  },
  {
    "name": "Speed's Test",
    "region": "Shoulder"
  },
  {
    "name": "Yergason's Test",
    "region": "Shoulder"
  },
  {
    "name": "Bicipital Groove Tenderness",
    "region": "Shoulder"
  },
  {
    "name": "AC Joint Swelling Inspection",
    "region": "Shoulder"
  },
  {
    "name": "Passive Shoulder Abduction",
    "region": "Shoulder"
  },
  {
    "name": "Passive External Rotation at 90° Abduction",
    "region": "Shoulder"
  },
  {
    "name": "AC Joint Tenderness",
    "region": "Shoulder"
  },
  {
    "name": "Cross-Body Adduction Test",
    "region": "Shoulder"
  },
  {
    "name": "Paxinos Sign",
    "region": "Shoulder"
  },
  {
    "name": "Kim Test",
    "region": "Shoulder"
  },
  {
    "name": "Jerk Test",
    "region": "Shoulder"
  },
  {
    "name": "Coracoid Pain Test",
    "region": "Shoulder"
  },
  {
    "name": "Hook Test",
    "region": "Elbow"
  },
  {
    "name": "Biceps Crease Interval",
    "region": "Elbow"
  },
  {
    "name": "Passive Forearm Pronation Test",
    "region": "Elbow"
  },
  {
    "name": "Moving Valgus Stress Test",
    "region": "Elbow"
  },
  {
    "name": "Milking Maneuver",
    "region": "Elbow"
  },
  {
    "name": "Tinel Sign at the Cubital Tunnel",
    "region": "Elbow"
  },
  {
    "name": "Elbow Flexion Test with Pressure over the Ulnar Nerve",
    "region": "Elbow"
  },
  {
    "name": "Ulnar Nerve Tenderness to Palpation",
    "region": "Elbow"
  },
  {
    "name": "Elbow Flexion Test without Pressure",
    "region": "Elbow"
  },
  {
    "name": "Palpable Ulnar Nerve Thickening",
    "region": "Elbow"
  },
  {
    "name": "Scratch Collapse Test at the Cubital Tunnel",
    "region": "Elbow"
  },
  {
    "name": "Cozen Test",
    "region": "Elbow"
  },
  {
    "name": "Mill Test",
    "region": "Elbow"
  },
  {
    "name": "Maudsley Test",
    "region": "Elbow"
  },
  {
    "name": "Elbow Extension Test",
    "region": "Elbow"
  },
  {
    "name": "Posterolateral Rotatory Drawer Test",
    "region": "Elbow"
  },
  {
    "name": "Phalen Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Tinel Sign at the Wrist",
    "region": "Wrist & Hand"
  },
  {
    "name": "Carpal Compression Test (Durkan)",
    "region": "Wrist & Hand"
  },
  {
    "name": "Hand Symptom Diagram (Katz)",
    "region": "Wrist & Hand"
  },
  {
    "name": "Median Nerve Territory Sensory Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Abductor Pollicis Brevis Strength Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Hand Elevation Test (Ahn)",
    "region": "Wrist & Hand"
  },
  {
    "name": "Semmes-Weinstein Monofilament Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "WHAT Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Eichhoff Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Finkelstein Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Watson Test (Scaphoid Shift)",
    "region": "Wrist & Hand"
  },
  {
    "name": "Reagan Lunotriquetral Ballottement Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Ulnar Fovea Sign",
    "region": "Wrist & Hand"
  },
  {
    "name": "TFCC Compression Stress Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Trapeziometacarpal Grind Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Thumb Traction-Shift Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Anatomical Snuffbox Tenderness",
    "region": "Wrist & Hand"
  },
  {
    "name": "Pain on Ulnar Deviation of the Wrist",
    "region": "Wrist & Hand"
  },
  {
    "name": "Resisted Pronation-Supination Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "ECU Synergy Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "Thumb MCP Valgus Stress Test",
    "region": "Wrist & Hand"
  },
  {
    "name": "FADIR Test",
    "region": "Hip"
  },
  {
    "name": "FABER Test (Patrick Test)",
    "region": "Hip"
  },
  {
    "name": "Painful Maximal Squat",
    "region": "Hip"
  },
  {
    "name": "Toe-In Walking Test",
    "region": "Hip"
  },
  {
    "name": "Stinchfield Test",
    "region": "Hip"
  },
  {
    "name": "Log Roll Test",
    "region": "Hip"
  },
  {
    "name": "Scour (Quadrant) Test",
    "region": "Hip"
  },
  {
    "name": "Active Hip Flexion Test",
    "region": "Hip"
  },
  {
    "name": "Painful Active Hip Extension",
    "region": "Hip"
  },
  {
    "name": "Passive Hip Internal Rotation",
    "region": "Hip"
  },
  {
    "name": "Squat for Posterior Hip Pain",
    "region": "Hip"
  },
  {
    "name": "Groin Pain with Passive Abduction/Adduction",
    "region": "Hip"
  },
  {
    "name": "Passive Hip Adduction",
    "region": "Hip"
  },
  {
    "name": "Hip Abductor Strength Test",
    "region": "Hip"
  },
  {
    "name": "30-Second Single-Leg Stance",
    "region": "Hip"
  },
  {
    "name": "Greater Trochanter Tenderness",
    "region": "Hip"
  },
  {
    "name": "Trendelenburg Sign",
    "region": "Hip"
  },
  {
    "name": "Active Piriformis Test",
    "region": "Hip"
  },
  {
    "name": "Seated Piriformis Stretch Test",
    "region": "Hip"
  },
  {
    "name": "Long Stride Walking Test",
    "region": "Hip"
  },
  {
    "name": "Ischiofemoral Impingement Test",
    "region": "Hip"
  },
  {
    "name": "AB-HEER Test",
    "region": "Hip"
  },
  {
    "name": "Prone Hip Instability Test",
    "region": "Hip"
  },
  {
    "name": "HEER Test",
    "region": "Hip"
  },
  {
    "name": "Patellar-Pubic Percussion Test",
    "region": "Hip"
  },
  {
    "name": "Lachman Test",
    "region": "Knee"
  },
  {
    "name": "Anterior Drawer Test (Knee)",
    "region": "Knee"
  },
  {
    "name": "Pivot Shift Test",
    "region": "Knee"
  },
  {
    "name": "Lever Sign (Lelli Test)",
    "region": "Knee"
  },
  {
    "name": "Posterior Drawer Test",
    "region": "Knee"
  },
  {
    "name": "Posterior Sag Sign (Godfrey Test)",
    "region": "Knee"
  },
  {
    "name": "Quadriceps Active Test",
    "region": "Knee"
  },
  {
    "name": "Joint Line Tenderness",
    "region": "Knee"
  },
  {
    "name": "McMurray Test",
    "region": "Knee"
  },
  {
    "name": "Thessaly Test",
    "region": "Knee"
  },
  {
    "name": "Apley Compression Test",
    "region": "Knee"
  },
  {
    "name": "Ege Test",
    "region": "Knee"
  },
  {
    "name": "Valgus Stress Test at 30°",
    "region": "Knee"
  },
  {
    "name": "Valgus Stress Test at 0°",
    "region": "Knee"
  },
  {
    "name": "Varus Stress Test",
    "region": "Knee"
  },
  {
    "name": "Pain During Squatting",
    "region": "Knee"
  },
  {
    "name": "Patellar Tilt Test",
    "region": "Knee"
  },
  {
    "name": "Resisted Quadriceps Contraction Test",
    "region": "Knee"
  },
  {
    "name": "Patellar Facet Tenderness",
    "region": "Knee"
  },
  {
    "name": "Patellar Apprehension Test",
    "region": "Knee"
  },
  {
    "name": "Ballottement Test (Patellar Tap)",
    "region": "Knee"
  },
  {
    "name": "Mediopatellar Plica Test",
    "region": "Knee"
  },
  {
    "name": "Moving Patellar Apprehension Test",
    "region": "Knee"
  },
  {
    "name": "ACR Clinical Criteria for Knee Osteoarthritis",
    "region": "Knee"
  },
  {
    "name": "Royal London Hospital Test (Patellar Tendon)",
    "region": "Knee"
  },
  {
    "name": "Patellar Tendon Palpation Tenderness",
    "region": "Knee"
  },
  {
    "name": "Anterior Drawer Test (Ankle)",
    "region": "Ankle & Foot"
  },
  {
    "name": "ATFL Tenderness to Palpation",
    "region": "Ankle & Foot"
  },
  {
    "name": "Talar Tilt Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Anterior Tibiofibular Ligament Tenderness",
    "region": "Ankle & Foot"
  },
  {
    "name": "Dorsiflexion-External Rotation Stress Test (Kleiger)",
    "region": "Ankle & Foot"
  },
  {
    "name": "Squeeze Test (Syndesmosis)",
    "region": "Ankle & Foot"
  },
  {
    "name": "Dorsiflexion Lunge with Compression",
    "region": "Ankle & Foot"
  },
  {
    "name": "Ottawa Ankle and Midfoot Rules",
    "region": "Ankle & Foot"
  },
  {
    "name": "Thompson Test (Simmonds Calf Squeeze)",
    "region": "Ankle & Foot"
  },
  {
    "name": "Matles Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Achilles Tendon Palpable Gap",
    "region": "Ankle & Foot"
  },
  {
    "name": "Achilles Tendon Tenderness",
    "region": "Ankle & Foot"
  },
  {
    "name": "Arc Sign",
    "region": "Ankle & Foot"
  },
  {
    "name": "Royal London Hospital Test (Achilles Tendon)",
    "region": "Ankle & Foot"
  },
  {
    "name": "Intermetatarsal Space Squeeze Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Mulder's Click",
    "region": "Ankle & Foot"
  },
  {
    "name": "Molloy Lateral Synovial Impingement Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Triple Compression Stress Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Tibial Fulcrum Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Heel Percussion Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Tuning Fork Test (128 Hz)",
    "region": "Ankle & Foot"
  },
  {
    "name": "Windlass Test",
    "region": "Ankle & Foot"
  },
  {
    "name": "Tarsal Tunnel Tinel Sign",
    "region": "Ankle & Foot"
  },
  {
    "name": "Spurling Test",
    "region": "Cervical"
  },
  {
    "name": "Upper Limb Neurodynamic Test 1 (ULNT1 — Median Bias)",
    "region": "Cervical"
  },
  {
    "name": "Upper Limb Neurodynamic Test 2A (ULNT2A — Median Bias)",
    "region": "Cervical"
  },
  {
    "name": "Upper Limb Neurodynamic Test 2B (ULNT2B — Radial Bias)",
    "region": "Cervical"
  },
  {
    "name": "Upper Limb Neurodynamic Test 3 (ULNT3 — Ulnar Bias)",
    "region": "Cervical"
  },
  {
    "name": "Shoulder Abduction Test (Bakody Sign)",
    "region": "Cervical"
  },
  {
    "name": "Cervical Distraction Test",
    "region": "Cervical"
  },
  {
    "name": "Cervical Rotation Less Than 60°",
    "region": "Cervical"
  },
  {
    "name": "Arm Squeeze Test",
    "region": "Cervical"
  },
  {
    "name": "Hoffmann Sign",
    "region": "Cervical"
  },
  {
    "name": "Babinski Sign",
    "region": "Cervical"
  },
  {
    "name": "Inverted Supinator Sign",
    "region": "Cervical"
  },
  {
    "name": "Gait Deviation Assessment",
    "region": "Cervical"
  },
  {
    "name": "Ankle Clonus Test",
    "region": "Cervical"
  },
  {
    "name": "Patellar Hyperreflexia Test",
    "region": "Cervical"
  },
  {
    "name": "Cervical Flexion-Rotation Test",
    "region": "Cervical"
  },
  {
    "name": "Sharp-Purser Test",
    "region": "Cervical"
  },
  {
    "name": "Wall-Occiput Distance",
    "region": "Thoracic"
  },
  {
    "name": "Closed-Fist Percussion Sign",
    "region": "Thoracic"
  },
  {
    "name": "Supine Sign",
    "region": "Thoracic"
  },
  {
    "name": "Ronga Score for Chest Wall Syndrome",
    "region": "Thoracic"
  },
  {
    "name": "Adams Forward Bend Test",
    "region": "Thoracic"
  },
  {
    "name": "Scoliometer / Angle of Trunk Rotation",
    "region": "Thoracic"
  },
  {
    "name": "Straight Leg Raise (SLR / Lasègue)",
    "region": "Lumbar"
  },
  {
    "name": "Crossed Straight Leg Raise",
    "region": "Lumbar"
  },
  {
    "name": "Slump Test",
    "region": "Lumbar"
  },
  {
    "name": "Dermatomal Sensory Examination",
    "region": "Lumbar"
  },
  {
    "name": "Myotomal Strength Examination",
    "region": "Lumbar"
  },
  {
    "name": "SI Joint Distraction Test",
    "region": "Lumbar"
  },
  {
    "name": "Thigh Thrust Test",
    "region": "Lumbar"
  },
  {
    "name": "SI Joint Compression Test",
    "region": "Lumbar"
  },
  {
    "name": "Sacral Thrust Test",
    "region": "Lumbar"
  },
  {
    "name": "Gaenslen Test",
    "region": "Lumbar"
  },
  {
    "name": "Wide-Based Gait Assessment",
    "region": "Lumbar"
  },
  {
    "name": "Modified Romberg Test",
    "region": "Lumbar"
  },
  {
    "name": "Two-Stage Treadmill Test",
    "region": "Lumbar"
  },
  {
    "name": "Passive Lumbar Extension Test",
    "region": "Lumbar"
  },
  {
    "name": "Prone Instability Test (Lumbar)",
    "region": "Lumbar"
  },
  {
    "name": "Aberrant Lumbar Movement Assessment",
    "region": "Lumbar"
  },
  {
    "name": "Centralization with Repeated Movements",
    "region": "Lumbar"
  },
  {
    "name": "Femoral Nerve Stretch Test",
    "region": "Lumbar"
  },
  {
    "name": "Single-Leg Sit-to-Stand Test",
    "region": "Lumbar"
  },
  {
    "name": "Patellar Reflex Assessment",
    "region": "Lumbar"
  },
  {
    "name": "ASAS Inflammatory Back Pain Criteria",
    "region": "Lumbar"
  },
  {
    "name": "Active Straight Leg Raise (ASLR)",
    "region": "Lumbar"
  },
  {
    "name": "DC/TMD Criterion for Myalgia",
    "region": "TMJ"
  },
  {
    "name": "DC/TMD Criterion for Arthralgia",
    "region": "TMJ"
  },
  {
    "name": "DC/TMD Criterion for Headache Attributed to TMD",
    "region": "TMJ"
  },
  {
    "name": "DC/TMD Criterion for Disc Displacement with Reduction",
    "region": "TMJ"
  },
  {
    "name": "DC/TMD Criterion for Disc Displacement without Reduction with Limited Opening",
    "region": "TMJ"
  },
  {
    "name": "DC/TMD Criterion for Degenerative Joint Disease (Crepitus)",
    "region": "TMJ"
  },
  {
    "name": "Olfactory Nerve (CN I) Examination",
    "region": "Neurological"
  },
  {
    "name": "Optic Nerve (CN II) Examination",
    "region": "Neurological"
  },
  {
    "name": "Oculomotor Nerve (CN III) Examination",
    "region": "Neurological"
  },
  {
    "name": "Trochlear Nerve (CN IV) Examination",
    "region": "Neurological"
  },
  {
    "name": "Trigeminal Nerve (CN V) Examination",
    "region": "Neurological"
  },
  {
    "name": "Abducens Nerve (CN VI) Examination",
    "region": "Neurological"
  },
  {
    "name": "Facial Nerve (CN VII) Examination",
    "region": "Neurological"
  },
  {
    "name": "Vestibulocochlear Nerve (CN VIII) Examination",
    "region": "Neurological"
  },
  {
    "name": "Glossopharyngeal and Vagus Nerves (CN IX–X) Examination",
    "region": "Neurological"
  },
  {
    "name": "Accessory Nerve (CN XI) Examination",
    "region": "Neurological"
  },
  {
    "name": "Hypoglossal Nerve (CN XII) Examination",
    "region": "Neurological"
  },
  {
    "name": "Pronator Drift (Upper Limb Barré Test)",
    "region": "Neurological"
  },
  {
    "name": "Rapid Finger Tapping",
    "region": "Neurological"
  },
  {
    "name": "Finger-to-Nose Test",
    "region": "Neurological"
  },
  {
    "name": "Heel-to-Knee Test",
    "region": "Neurological"
  },
  {
    "name": "Rapid Alternating Movements (Diadochokinesia)",
    "region": "Neurological"
  },
  {
    "name": "Timed Up and Go (TUG)",
    "region": "Functional & Balance"
  },
  {
    "name": "Four-Stage Balance Test",
    "region": "Functional & Balance"
  },
  {
    "name": "Four-Metre Gait Speed Test",
    "region": "Functional & Balance"
  },
  {
    "name": "Short Physical Performance Battery (SPPB)",
    "region": "Functional & Balance"
  },
  {
    "name": "30-Second Chair Stand Test",
    "region": "Functional & Balance"
  },
  {
    "name": "Five-Times Sit-to-Stand Test",
    "region": "Functional & Balance"
  }
];
const existingNames = new Set(tests.map(t => t.name.toLowerCase()));
for (const item of expandedCatalog) {
  if (existingNames.has(item.name.toLowerCase())) continue;
  tests.push({
    ...item,
    purpose: "Explore this examination as part of a region-based physiotherapy assessment.",
    patient: "Position the patient comfortably and explain the purpose of the assessment before starting.",
    therapist: "Position yourself to observe and guide the movement safely, maintaining appropriate patient support.",
    steps: ["Review the patient's history, symptoms and relevant precautions.","Explain the procedure and obtain consent.","Perform only the clinically appropriate technique under qualified supervision.","Compare sides when appropriate and document symptoms and findings."],
    positive: "Interpret the response using the test's validated criteria; do not infer a diagnosis from this catalogue entry alone.",
    meaning: "This catalogue entry identifies the test and its anatomical region. Confirm the standardized procedure, diagnostic accuracy and interpretation using an authoritative clinical reference before clinical use.",
    caution: "Do not perform if contraindications, suspected fracture, instability, red flags or severe irritability are present. Refer when clinically indicated.",
    catalogOnly: true,
  } as Test);
  existingNames.add(item.name.toLowerCase());
}


// Shoulder protocols are expanded with supervised, step-by-step educational guidance.
const shoulderProtocols: Record<string, Partial<Test>> = {
  "Drop Arm Test": {
    "purpose": "Screens for substantial rotator-cuff dysfunction, especially a large supraspinatus tear; pain inhibition and deltoid or nerve dysfunction can also affect performance.",
    "patient": "Seated or standing, with the arm relaxed. Explain that you will support the arm and ask the patient to lower it slowly.",
    "therapist": "Stand beside the tested arm and support the wrist or forearm and elbow while positioning the shoulder in approximately 90° abduction in the scapular plane.",
    "steps": [
      "Check active and passive shoulder movement first; do not force a painful shoulder.",
      "Passively raise the arm to about 90° abduction in the scapular plane, supporting the limb.",
      "Ask the patient to slowly lower the arm toward the side under control.",
      "Observe for inability to hold the position, sudden dropping, marked weakness or pain; compare sides if appropriate."
    ],
    "positive": "The arm drops suddenly or cannot be lowered smoothly/controlled, or the patient cannot maintain the position.",
    "meaning": "May indicate a significant rotator-cuff tear or marked weakness, but pain, neurologic impairment and other causes must be considered.",
    "caution": "Do not perform forcefully after acute trauma, suspected fracture/dislocation or severe pain. A negative result does not exclude a tear."
  },
  "External Rotation Lag Sign": {
    "purpose": "Assesses the ability to maintain passive shoulder external rotation, mainly reflecting infraspinatus/posterosuperior cuff function.",
    "patient": "Seated or standing, elbow flexed to 90° and upper arm close to the trunk; modify position if pain or stiffness limits it.",
    "therapist": "Stand behind or beside the patient, support the elbow and hold the wrist/forearm without twisting it.",
    "steps": [
      "Flex the elbow to 90° and position the shoulder near the side, with a small amount of abduction if needed.",
      "Passively externally rotate the shoulder to near its available end range, stopping before pain or excessive resistance.",
      "Ask the patient to hold that position as you gently reduce support at the wrist.",
      "Observe whether the forearm drifts back toward internal rotation; compare with the other side."
    ],
    "positive": "A reproducible lag into internal rotation when the patient is asked to maintain the position.",
    "meaning": "Suggests weakness or dysfunction of the external-rotator cuff, particularly infraspinatus; interpret alongside strength, pain and range of motion.",
    "caution": "Avoid forcing end-range external rotation in a painful, unstable or recently injured shoulder."
  },
  "Empty Can Test (Jobe's Test)": {
    "purpose": "Assesses supraspinatus-related pain and strength; it may also provoke subacromial shoulder pain.",
    "patient": "Seated or standing with the arm elevated about 90° in the scapular plane (roughly 30° forward of the frontal plane), elbow extended and thumb pointing down.",
    "therapist": "Stand in front or to the side and apply gradual downward resistance at the distal forearm or wrist while stabilizing as needed.",
    "steps": [
      "Position the arm at approximately 90° elevation in the scapular plane.",
      "Internally rotate so the thumb points down, if tolerated.",
      "Ask the patient to hold the position while you apply gentle downward resistance.",
      "Record pain location and strength compared with the opposite side; do not use maximal force."
    ],
    "positive": "Pain and/or weakness during resisted elevation. Pain and weakness should be documented separately.",
    "meaning": "May support supraspinatus or subacromial-related pathology; this test alone cannot confirm a tendon tear.",
    "caution": "Use the Full Can position if the empty-can position is painful or poorly tolerated. Avoid strong resistance in acute injury."
  },
  "Full Can Test": {
    "purpose": "Assesses resisted shoulder elevation and supraspinatus function in a more externally rotated position than the Empty Can test.",
    "patient": "Seated or standing, arm elevated approximately 90° in the scapular plane, elbow straight and thumb pointing upward.",
    "therapist": "Stand in front or beside the patient and apply gradual downward resistance at the distal forearm.",
    "steps": [
      "Position the arm at approximately 90° in the scapular plane with the thumb up.",
      "Ask the patient to maintain the position.",
      "Apply gentle downward resistance and compare strength and symptoms with the other side.",
      "Record pain and weakness separately."
    ],
    "positive": "Reproduction of familiar shoulder pain and/or reduced ability to resist compared with the opposite side.",
    "meaning": "May indicate supraspinatus-related pain or weakness; interpret with the full shoulder examination.",
    "caution": "Do not force elevation or resistance if there is acute trauma, severe pain or suspected fracture/dislocation."
  },
  "Gerber Lift-Off Test": {
    "purpose": "Assesses subscapularis function through resisted shoulder internal rotation.",
    "patient": "Standing or seated, place the back of the hand on the mid-lumbar region if the patient can reach that position comfortably.",
    "therapist": "Stand behind or beside the patient and observe the elbow and hand; provide light resistance at the hand only if active lift-off is possible.",
    "steps": [
      "Ask the patient to place the dorsum of the hand against the lower back.",
      "Ask them to lift the hand away from the back without extending the trunk or moving the elbow excessively.",
      "If the patient can lift, apply gentle resistance toward the back and ask them to maintain the lift.",
      "Compare range, strength and substitution with the opposite side."
    ],
    "positive": "Inability to lift the hand away from the back or marked weakness/pain compared with the other side.",
    "meaning": "May indicate subscapularis dysfunction, but restricted internal rotation or pain can prevent the starting position.",
    "caution": "Do not force the hand behind the back. If range is limited, consider the Belly Press or Bear Hug alternative."
  },
  "Lift-Off Test": {
    "purpose": "Evaluates subscapularis function; often used as another name for the Gerber lift-off maneuver.",
    "patient": "Standing or seated with the back of the hand resting on the lower back, only if comfortable.",
    "therapist": "Observe from behind or the side; support the elbow if needed to avoid excessive shoulder extension.",
    "steps": [
      "Position the hand on the lower back without forcing internal rotation.",
      "Ask the patient to lift the hand away from the back.",
      "If able, apply gentle resistance toward the back while the patient maintains the lift.",
      "Note pain, weakness and compensatory trunk movement."
    ],
    "positive": "Unable to lift the hand or maintain it against light resistance.",
    "meaning": "May suggest subscapularis weakness or tear; restricted range and pain can produce a false-positive result.",
    "caution": "Avoid forcing the shoulder into internal rotation or extension. Use a modified subscapularis test if the position is not tolerated."
  },
  "Belly Press Test": {
    "purpose": "Assesses subscapularis function when the patient cannot comfortably perform the lift-off position.",
    "patient": "Seated or standing with palm of the tested hand placed flat against the abdomen and wrist kept straight.",
    "therapist": "Stand in front or beside the patient and observe elbow position and wrist posture.",
    "steps": [
      "Ask the patient to press the palm into the abdomen.",
      "Ask them to keep the elbow forward and in front of the trunk while maintaining pressure.",
      "If appropriate, gently resist the press or monitor whether the elbow moves backward.",
      "Compare with the opposite side and note wrist flexion or shoulder extension compensation."
    ],
    "positive": "The elbow drifts backward, the wrist flexes, or the patient cannot maintain pressure without compensation.",
    "meaning": "May indicate subscapularis weakness or dysfunction; pain and limited motion can influence performance.",
    "caution": "Use gentle resistance only. Stop if pain is sharp or instability is suspected."
  },
  "Belly-Off Sign": {
    "purpose": "Assesses the ability to maintain internal rotation when the hand is moved away from the abdomen; used for subscapularis dysfunction.",
    "patient": "Seated or standing, palm placed against the abdomen with elbow flexed.",
    "therapist": "Stand in front, supporting the wrist/hand and observing the elbow and trunk.",
    "steps": [
      "Ask the patient to press the palm against the abdomen while keeping the wrist straight and elbow forward.",
      "Passively move the hand a short distance away from the abdomen while maintaining the elbow position.",
      "Ask the patient to hold the hand in that position as support is reduced.",
      "Observe for wrist flexion, elbow drop or inability to maintain the position."
    ],
    "positive": "Inability to maintain the hand away from the abdomen without wrist flexion or elbow displacement.",
    "meaning": "May indicate subscapularis weakness; interpret with other cuff tests.",
    "caution": "Do not pull the arm away from the trunk or force internal rotation."
  },
  "Hornblower's Sign": {
    "purpose": "Assesses teres minor/posterior rotator-cuff function, particularly external rotation strength in an abducted position.",
    "patient": "Seated or standing; shoulder supported at approximately 90° abduction in the scapular plane and elbow flexed to 90°, if tolerated.",
    "therapist": "Stand beside the tested arm, support the elbow and observe the forearm.",
    "steps": [
      "Position the shoulder at about 90° abduction and elbow at 90° flexion.",
      "Ask the patient to externally rotate the shoulder so the forearm moves upward/backward.",
      "If needed, gently position the forearm in external rotation and ask the patient to hold it.",
      "Compare active movement and strength with the other side."
    ],
    "positive": "Inability to externally rotate or maintain the position, with the forearm falling toward internal rotation.",
    "meaning": "May suggest teres minor or posterosuperior cuff dysfunction; pain and restricted motion can affect the result.",
    "caution": "Do not force abduction or external rotation in acute injury, instability or marked pain."
  },
  "Neer Test": {
    "purpose": "Provokes symptoms associated with subacromial shoulder pain; it is not specific for a single structure.",
    "patient": "Seated or standing with the arm relaxed.",
    "therapist": "Stand beside the patient, stabilize the scapula with one hand and support the arm with the other.",
    "steps": [
      "Explain the maneuver and ask the patient to report the location of familiar pain.",
      "Passively internally rotate the shoulder so the thumb points down, if tolerated.",
      "With the scapula stabilized, slowly elevate the arm forward toward end-range flexion.",
      "Stop at symptom onset or firm resistance; compare with the other side if appropriate."
    ],
    "positive": "Reproduction of the patient's familiar anterolateral shoulder pain during elevation.",
    "meaning": "Supports a subacromial pain presentation when consistent with history and other findings; does not identify a specific tendon lesion.",
    "caution": "Avoid forcing end range. Do not perform with suspected fracture/dislocation or severe acute pain."
  },
  "Hawkins-Kennedy Test": {
    "purpose": "Provokes subacromial shoulder pain by placing the shoulder in flexion and internal rotation.",
    "patient": "Seated or standing, arm relaxed.",
    "therapist": "Stand beside the patient and support the elbow and wrist/forearm.",
    "steps": [
      "Flex the shoulder to approximately 90° and flex the elbow to 90°.",
      "Stabilize the elbow/upper arm and gently internally rotate the shoulder by guiding the forearm downward.",
      "Stop when familiar pain occurs or resistance is reached.",
      "Compare symptoms with the other side and record the pain location."
    ],
    "positive": "Reproduction of familiar shoulder pain during internal rotation.",
    "meaning": "May support subacromial pain but has limited specificity; interpret with the history and other examination findings.",
    "caution": "Use gentle range only. Avoid if acute trauma, dislocation or severe irritability is suspected."
  },
  "Painful Arc Test": {
    "purpose": "Assesses whether active shoulder elevation reproduces a painful arc, commonly associated with subacromial or glenohumeral conditions.",
    "patient": "Standing or seated with arms by the sides.",
    "therapist": "Stand where both shoulders and scapulae can be observed; do not apply resistance initially.",
    "steps": [
      "Ask the patient to slowly raise the arm out to the side in the scapular plane.",
      "Ask them to continue overhead and then lower slowly.",
      "Ask the patient to identify the angle or portion of movement where pain begins and ends.",
      "Repeat once if needed and compare sides."
    ],
    "positive": "Pain during a particular portion of elevation, classically around 60°–120° for a subacromial pattern; pain at other ranges may suggest other sources.",
    "meaning": "A painful arc can support a shoulder pain hypothesis but is not diagnostic alone.",
    "caution": "Stop if pain is severe, movement is unsafe or there are red flags."
  },
  "Resisted External Rotation Test": {
    "purpose": "Assesses external-rotator strength and pain, mainly infraspinatus and teres minor.",
    "patient": "Seated or standing with elbows flexed to 90° and upper arms close to the sides; place a small towel between elbow and trunk if helpful.",
    "therapist": "Stand in front and apply resistance at the distal forearms while stabilizing the elbows.",
    "steps": [
      "Ask the patient to rotate both forearms outward while keeping elbows tucked to the sides.",
      "Apply gradual inward resistance to the forearms.",
      "Compare force, pain and control between sides.",
      "If needed, test one side at a time and document the position used."
    ],
    "positive": "Pain and/or weakness compared with the other side.",
    "meaning": "May indicate external-rotator cuff dysfunction; weakness can also arise from pain inhibition or neurologic causes.",
    "caution": "Avoid strong resistance in acute injury or severe pain."
  },
  "Anterior Apprehension Test": {
    "purpose": "Assesses symptoms of anterior glenohumeral instability, not simply pain.",
    "patient": "Supine, shoulder abducted approximately 90° and elbow flexed 90°; begin with the arm supported.",
    "therapist": "Stand beside the tested shoulder, support the elbow and wrist, and control the humeral head without abrupt force.",
    "steps": [
      "Explain that the patient should report any sense that the shoulder may slip out; stop immediately if apprehension occurs.",
      "Gradually externally rotate the shoulder while maintaining abduction.",
      "If tolerated, add only a gentle anterior translation of the humeral head.",
      "Do not push through apprehension; record the exact symptom."
    ],
    "positive": "A clear sense of impending dislocation or instability, rather than pain alone.",
    "meaning": "Supports anterior shoulder instability when consistent with history; pain without apprehension is not a classic positive response.",
    "caution": "Avoid or modify after recent dislocation, acute trauma, marked laxity or when instability is already obvious. Never force end range."
  },
  "Relocation Test": {
    "purpose": "Assesses whether posteriorly directed support reduces apprehension during the anterior apprehension position.",
    "patient": "Remain supine in the position used for the apprehension test, with shoulder abducted and externally rotated only to the tolerated point.",
    "therapist": "Support the arm and apply a gentle posteriorly directed force to the anterior humeral head.",
    "steps": [
      "First establish whether the apprehension position reproduces the patient's instability sensation.",
      "Maintain the arm position without increasing external rotation.",
      "Apply gentle posterior support to the humeral head.",
      "Ask whether the sense of impending dislocation decreases; release support cautiously."
    ],
    "positive": "Reduction of the patient's apprehension/instability sensation with posterior support.",
    "meaning": "Supports anterior instability when the original apprehension response is relieved; pain change alone is less specific.",
    "caution": "Do not perform if recent dislocation, fracture or severe acute symptoms make the position unsafe."
  },
  "Release Test (Surprise Test)": {
    "purpose": "Assesses anterior shoulder instability by observing recurrence of apprehension when posterior support is removed; higher risk than many routine tests.",
    "patient": "Supine, shoulder positioned as for apprehension/relocation only if this is safe and clearly indicated.",
    "therapist": "Support the arm continuously; maintain a hand near the humeral head and avoid sudden uncontrolled movement.",
    "steps": [
      "Only consider after a positive apprehension response and relocation relief, and only with appropriate training and consent.",
      "Maintain the tolerated test position and gentle posterior support.",
      "Gradually reduce posterior support in a controlled manner; do not suddenly jerk or release the arm.",
      "Stop immediately if apprehension returns and safely support the arm."
    ],
    "positive": "Return of the patient's familiar sense of impending dislocation as posterior support is reduced.",
    "meaning": "May support anterior instability but should be interpreted cautiously due to symptom provocation and risk.",
    "caution": "Not a routine self-test. Avoid after recent dislocation, acute trauma, suspected fracture or severe instability; do not perform abruptly."
  },
  "Anterior Drawer Test of the Shoulder": {
    "purpose": "Assesses anterior glenohumeral translation/laxity compared with the opposite shoulder.",
    "patient": "Supine and relaxed, shoulder supported in a comfortable position, commonly around 20°–30° abduction and slight forward flexion.",
    "therapist": "Stand beside the shoulder; stabilize the scapula and grasp the proximal humerus securely.",
    "steps": [
      "Explain the test and ensure the shoulder is relaxed.",
      "Stabilize the scapula to limit trunk movement.",
      "Apply a controlled anterior translation to the humeral head, without levering through the arm.",
      "Compare translation, endpoint and symptoms with the opposite shoulder."
    ],
    "positive": "Excessive anterior translation or a soft endpoint relative to the other side, especially with symptomatic instability.",
    "meaning": "Indicates laxity/translation, which must be correlated with symptoms; laxity alone does not equal clinical instability.",
    "caution": "Avoid forceful translation after acute trauma, recent dislocation or suspected fracture."
  },
  "O'Brien Active Compression Test": {
    "purpose": "May help assess superior labral/biceps-anchor or acromioclavicular-region pain; interpretation depends on pain location and symptom change.",
    "patient": "Standing with arm flexed to 90°, slightly adducted across the body, elbow straight; first thumb down, then palm up.",
    "therapist": "Stand in front and apply gradual downward resistance at the distal forearm in each position.",
    "steps": [
      "Position the arm at 90° forward flexion and approximately 10°–15° horizontal adduction.",
      "With the thumb pointing down, ask the patient to resist gentle downward force and report pain location.",
      "Repeat in the same position with the palm/thumb turned upward.",
      "Compare whether pain changes and whether it is deep within the joint or localized over the AC joint."
    ],
    "positive": "Deep joint pain or clicking that is greater in the thumb-down position and decreases in the palm-up position may support labral/biceps-anchor involvement; focal AC pain may indicate AC involvement.",
    "meaning": "Not definitive for a SLAP lesion; use history, other tests and appropriate referral/imaging decisions.",
    "caution": "Avoid heavy resistance and do not interpret pain alone as a labral tear."
  },
  "Crank Test": {
    "purpose": "Provokes symptoms that may be associated with glenoid labral pathology.",
    "patient": "Supine, shoulder elevated approximately 160° in the scapular plane, elbow flexed or arm supported as appropriate.",
    "therapist": "Stand beside the shoulder and support the arm while controlling axial loading and rotation.",
    "steps": [
      "Explain the test and position the shoulder in a comfortable elevated position.",
      "Apply a gentle axial load through the humerus toward the glenoid.",
      "Slowly rotate the humerus internally and externally within tolerance.",
      "Ask about familiar deep joint pain, catching or clicking; compare sides only if appropriate."
    ],
    "positive": "Reproduction of familiar deep shoulder pain or a painful click/catch during loaded rotation.",
    "meaning": "May suggest labral pathology but is not specific and should not be used alone to diagnose a tear.",
    "caution": "Avoid axial loading in acute injury, instability, suspected fracture or marked pain."
  },
  "Compression-Rotation Test": {
    "purpose": "Assesses for symptoms that may be associated with glenoid labral pathology during compression and rotation.",
    "patient": "Supine with shoulder abducted approximately 90° and elbow flexed 90°, supported.",
    "therapist": "Stand beside the shoulder and control the arm and humeral head.",
    "steps": [
      "Position the shoulder and elbow at approximately 90° flexion/abduction as tolerated.",
      "Apply a gentle axial compressive load through the humerus toward the glenoid.",
      "Maintain light compression while slowly rotating the humerus internally and externally.",
      "Record familiar pain, clicking or catching and the direction that reproduces symptoms."
    ],
    "positive": "Reproduction of familiar deep joint pain or painful catching/clicking.",
    "meaning": "May raise suspicion of labral involvement but has limited standalone diagnostic value.",
    "caution": "Do not force compression or rotation in acute injury, instability or severe pain."
  },
  "Upper Cut Test": {
    "purpose": "Provokes symptoms associated with long-head biceps tendon or biceps-labral complex.",
    "patient": "Standing or seated with elbow flexed to 90°, forearm supinated and fist near the waist.",
    "therapist": "Stand in front and place a hand under or in front of the patient's fist to provide controlled resistance.",
    "steps": [
      "Position the elbow at 90° and forearm supinated.",
      "Ask the patient to perform an upward punching/uppercut motion toward the opposite shoulder.",
      "Apply gentle downward resistance to the fist during the movement.",
      "Ask whether familiar pain is felt in the bicipital groove or anterior shoulder; compare sides."
    ],
    "positive": "Reproduction of familiar anterior shoulder/bicipital groove pain, sometimes with a painful click.",
    "meaning": "May support long-head biceps or biceps-labral complex involvement; not diagnostic alone.",
    "caution": "Use low resistance and avoid if acute biceps rupture or severe pain is suspected."
  },
  "Speed's Test": {
    "purpose": "Provokes the long-head biceps tendon/biceps-labral complex with resisted shoulder flexion.",
    "patient": "Seated or standing, shoulder flexed about 90°, elbow straight and forearm supinated (palm up).",
    "therapist": "Stand in front and apply gradual downward resistance at the distal forearm while stabilizing the shoulder as needed.",
    "steps": [
      "Position the arm at 90° forward flexion with elbow extended and palm up.",
      "Ask the patient to hold the position.",
      "Apply gentle downward resistance while the patient resists shoulder flexion.",
      "Record whether familiar pain occurs in the anterior shoulder/bicipital groove; compare sides."
    ],
    "positive": "Reproduction of localized anterior shoulder/bicipital groove pain during resisted flexion.",
    "meaning": "May indicate long-head biceps-related pain but has limited specificity; correlate with palpation and other findings.",
    "caution": "Avoid strong resistance if acute biceps injury or severe pain is suspected."
  },
  "Yergason's Test": {
    "purpose": "Assesses symptoms associated with the long-head biceps tendon and possible bicipital groove instability.",
    "patient": "Seated or standing with elbow flexed to 90° and forearm pronated (palm down).",
    "therapist": "Stand in front, stabilize the elbow against the trunk or with one hand, and hold the patient's hand/wrist.",
    "steps": [
      "Keep the elbow flexed to 90° and close to the side.",
      "Ask the patient to supinate the forearm and externally rotate the shoulder against gentle resistance.",
      "Palpate the bicipital groove if trained and appropriate, noting tendon movement or pain.",
      "Compare symptoms with the other side."
    ],
    "positive": "Familiar pain in the bicipital groove or palpable painful snapping/subluxation of the tendon.",
    "meaning": "May support biceps tendon pathology or instability; a negative result does not exclude it.",
    "caution": "Use controlled resistance and avoid forceful rotation in acute injury."
  },
  "Bicipital Groove Tenderness": {
    "purpose": "Assesses localized tenderness over the long-head biceps tendon in the intertubercular groove.",
    "patient": "Seated with shoulder relaxed and arm by the side; elbow may be flexed comfortably.",
    "therapist": "Stand in front and locate the bicipital groove on the anterior proximal humerus using anatomical landmarks.",
    "steps": [
      "Explain palpation and obtain consent.",
      "Identify the bicipital groove between the greater and lesser tubercles with the arm gently rotated as needed.",
      "Apply light, graded palpation pressure over the tendon.",
      "Ask whether the tenderness reproduces the patient's familiar pain and compare with the other side."
    ],
    "positive": "Focal tenderness reproducing the patient's familiar anterior shoulder pain.",
    "meaning": "May support long-head biceps tendon involvement but is not specific; nearby structures can also be tender.",
    "caution": "Avoid deep or forceful pressure and do not palpate over an acute injury or wound."
  },
  "AC Joint Swelling Inspection": {
    "purpose": "Screens for visible swelling, prominence or deformity around the acromioclavicular joint.",
    "patient": "Seated or standing with both shoulders exposed as appropriate and arms relaxed.",
    "therapist": "Stand in front and behind to compare both AC joints and clavicles.",
    "steps": [
      "Inspect both shoulders at rest from anterior, superior and posterior views.",
      "Compare contour, swelling, bruising, step deformity and clavicle alignment.",
      "Ask about trauma, tenderness and functional symptoms.",
      "Document visible asymmetry; follow with palpation and appropriate assessment."
    ],
    "positive": "Visible swelling, prominence or step deformity compared with the other side.",
    "meaning": "May occur with AC joint injury, inflammation or chronic changes; requires clinical context.",
    "caution": "A deformity after trauma warrants assessment for fracture/dislocation; do not attempt to reduce it."
  },
  "Passive Shoulder Abduction": {
    "purpose": "Assesses passive shoulder abduction range and symptom response; it is a general movement examination rather than a standalone special test.",
    "patient": "Supine or seated, arm relaxed.",
    "therapist": "Stand beside the tested arm, support the elbow and wrist, and monitor scapular movement.",
    "steps": [
      "Explain the movement and ask the patient to report pain or apprehension.",
      "Support the arm and slowly abduct it in the scapular plane.",
      "Observe range, end-feel, pain and scapular substitution.",
      "Compare with the opposite side and document the angle and symptoms."
    ],
    "positive": "Restricted or painful passive range, or reproduction of familiar AC-region symptoms when interpreted with the full examination.",
    "meaning": "Provides information about joint mobility and irritability; isolated range findings do not identify a specific lesion.",
    "caution": "Do not force through pain or a hard/abnormal endpoint; stop if instability or acute injury is suspected."
  },
  "Passive External Rotation at 90° Abduction": {
    "purpose": "Assesses passive external rotation at 90° shoulder abduction and symptom response; may contribute to AC/shoulder differential assessment.",
    "patient": "Supine, shoulder abducted toward 90° and elbow flexed 90°, only as tolerated.",
    "therapist": "Stand beside the shoulder, support the elbow and wrist, and stabilize the scapula if needed.",
    "steps": [
      "Position the shoulder and elbow at 90° if available without pain.",
      "Slowly rotate the forearm backward to externally rotate the shoulder.",
      "Monitor end-feel, range, apprehension and pain location.",
      "Compare with the opposite side; document any limitation or familiar AC-region pain."
    ],
    "positive": "Pain or restricted movement relative to the other side; the meaning depends on the full examination and symptom location.",
    "meaning": "A movement assessment rather than a specific diagnostic test; do not infer AC pathology from this finding alone.",
    "caution": "Avoid end-range force in instability, acute injury or marked pain."
  },
  "AC Joint Tenderness": {
    "purpose": "Assesses focal tenderness directly over the acromioclavicular joint.",
    "patient": "Seated or standing with shoulder relaxed.",
    "therapist": "Stand in front and identify the AC joint at the lateral clavicle where it meets the acromion.",
    "steps": [
      "Explain the palpation and obtain consent.",
      "Locate the AC joint using the clavicle and acromion landmarks.",
      "Apply gentle direct pressure over the joint, avoiding excessive force.",
      "Ask whether this reproduces the patient's familiar pain and compare with the opposite side."
    ],
    "positive": "Localized tenderness at the AC joint that reproduces familiar symptoms.",
    "meaning": "May support AC joint involvement but can be present in several shoulder conditions and in asymptomatic people.",
    "caution": "Use light pressure after trauma; visible deformity or suspected fracture requires further assessment."
  },
  "Cross-Body Adduction Test": {
    "purpose": "Provokes AC joint symptoms through horizontal adduction of the shoulder.",
    "patient": "Seated or standing with shoulder relaxed.",
    "therapist": "Stand beside or behind the patient and guide the arm across the chest while stabilizing the scapula if needed.",
    "steps": [
      "Flex the shoulder to approximately 90°.",
      "Gently move the arm horizontally across the chest toward the opposite shoulder.",
      "Ask the patient to identify the location and quality of any pain.",
      "Stop at symptom onset or firm resistance; compare sides if appropriate."
    ],
    "positive": "Familiar, localized pain directly over the AC joint; posterior shoulder stretch alone is not a classic positive response.",
    "meaning": "May support AC joint pathology when localized pain is reproduced; interpret with palpation and history.",
    "caution": "Avoid forcing across-body movement after acute trauma or with severe pain."
  },
  "Paxinos Sign": {
    "purpose": "Provokes the AC joint by applying compression between the acromion and clavicle.",
    "patient": "Seated with the tested arm relaxed at the side.",
    "therapist": "Stand beside the patient; one hand contacts the posterior acromion and the other the mid-clavicle.",
    "steps": [
      "Explain the test and identify the AC joint landmarks.",
      "Place fingers/thumb over the posterior acromion and the other hand over the mid-clavicle.",
      "Apply a gentle opposing compression to approximate the acromion and clavicle.",
      "Ask whether familiar localized AC joint pain is reproduced; compare sides."
    ],
    "positive": "Reproduction of localized pain at the AC joint.",
    "meaning": "May support AC joint pathology but should be combined with other findings.",
    "caution": "Use very gentle pressure, particularly after trauma or where deformity is present."
  },
  "Kim Test": {
    "purpose": "Assesses posterior-inferior shoulder instability and may provoke symptoms associated with posteroinferior labral injury.",
    "patient": "Seated, shoulder abducted approximately 90° in the scapular plane and elbow flexed 90°.",
    "therapist": "Stand behind or beside the patient, support the elbow and control the humeral head.",
    "steps": [
      "Explain the maneuver and ensure the shoulder is relaxed.",
      "Position the shoulder at approximately 90° abduction in the scapular plane.",
      "Apply a gentle axial load through the humerus while guiding the arm diagonally upward and backward as described in the standardized technique.",
      "Monitor for a sudden painful jerk, clunk or apprehension; stop immediately if instability symptoms occur."
    ],
    "positive": "Sudden posterior shoulder pain, painful jerk or apprehension during the maneuver.",
    "meaning": "May indicate posteroinferior labral pathology or instability; requires correlation with history and other tests.",
    "caution": "This is a provocative instability test. Avoid after recent dislocation, acute trauma or suspected fracture; perform only with appropriate training."
  },
  "Jerk Test": {
    "purpose": "Assesses posterior shoulder instability and may provoke symptoms associated with posteroinferior labral pathology.",
    "patient": "Seated with shoulder flexed to approximately 90° and internally rotated; elbow flexed.",
    "therapist": "Stand behind the patient, stabilize the scapula and support the elbow/arm.",
    "steps": [
      "Explain that the patient should report pain or a slipping sensation.",
      "Apply a gentle axial load through the humerus while horizontally adducting the arm across the body.",
      "Maintain the load and slowly move the arm toward the side, observing for a clunk or shift.",
      "Stop if pain or apprehension is significant; compare only if safe."
    ],
    "positive": "A reproducible posterior clunk/jerk, especially when associated with pain or instability symptoms.",
    "meaning": "May support posterior instability or posterior labral involvement; a painless click alone is not necessarily pathological.",
    "caution": "Avoid forceful loading in acute injury, recent dislocation or severe pain."
  },
  "Coracoid Pain Test": {
    "purpose": "Described as a provocative palpation test for anterior shoulder pain; evidence and standardization are limited.",
    "patient": "Seated with shoulder relaxed and arm supported.",
    "therapist": "Stand in front and identify the coracoid process using careful anatomical palpation.",
    "steps": [
      "Explain the test and obtain consent.",
      "Palpate the coracoid process gently and identify the patient's response.",
      "Palpate comparison points around the shoulder, such as the AC joint and subacromial region, using similar pressure.",
      "Record whether pain is focal and reproduces the patient's familiar symptoms."
    ],
    "positive": "Marked, familiar tenderness localized to the coracoid region compared with adjacent sites.",
    "meaning": "This finding is nonspecific and should not be used alone to diagnose a particular shoulder disorder.",
    "caution": "Avoid forceful palpation; use caution with recent trauma, fracture suspicion or local inflammation."
  }
};
const shoulderAliases: Record<string,string> = {
  "Jobe's Empty Can Test":"Empty Can Test (Jobe's Test)",
  "Lift-Off Test":"Gerber Lift-Off Test",
  "Hawkins–Kennedy Test":"Hawkins-Kennedy Test",
  "Neer Test":"Neer Sign",
  "Anterior Drawer Test of the Shoulder":"Anterior Drawer Test of the Shoulder",
  "AC Joint Swelling Inspection":"AC Joint Swelling Inspection"
};
for (const t of tests) {
  if (t.region !== "Shoulder") continue;
  const key = shoulderAliases[t.name] || t.name;
  const protocol = shoulderProtocols[key];
  if (protocol) Object.assign(t, protocol, {catalogOnly:false});
}


const elbowProtocols: Record<string, Partial<Test>> = {
  "Hook Test": {
    "purpose": "Screens for complete distal biceps tendon rupture.",
    "patient": "Seated with elbow flexed to 90° and forearm supinated.",
    "therapist": "Stand in front or beside the patient; explain the test and compare with the other arm.",
    "steps": [
      "Ask the patient to actively flex the elbow to 90° and fully supinate the forearm.",
      "Approach the distal biceps tendon from the lateral side of the antecubital fossa.",
      "Attempt to hook a finger beneath the tendon from the lateral side without force.",
      "Compare tendon presence and contour with the unaffected side."
    ],
    "positive": "Unable to hook a distinct distal biceps tendon in the expected location.",
    "meaning": "Raises concern for complete distal biceps tendon rupture; partial tears may still have a palpable tendon.",
    "caution": "Do not repeatedly probe a painful or acutely injured elbow. Prompt medical assessment is appropriate if rupture is suspected."
  },
  "Biceps Crease Interval": {
    "purpose": "Assists screening for distal biceps tendon rupture by measuring the antecubital crease-to-tendon relationship.",
    "patient": "Seated with elbow flexed to 90° and forearm supinated.",
    "therapist": "Stand in front and identify the antecubital crease and distal biceps tendon on both arms.",
    "steps": [
      "Position both elbows similarly at 90° flexion with forearms supinated.",
      "Identify the distal biceps tendon and antecubital crease.",
      "Measure the interval using the standardized method taught in your clinical setting.",
      "Compare sides and document bruising, contour change and tenderness."
    ],
    "positive": "A larger crease-to-tendon interval on the symptomatic side may support distal biceps tendon retraction.",
    "meaning": "An adjunctive screening measure only; measurement technique and patient anatomy affect interpretation.",
    "caution": "Do not use as a substitute for clinical assessment or imaging when rupture is suspected."
  },
  "Passive Forearm Pronation Test": {
    "purpose": "May assist assessment of distal biceps tendon injury by observing pain or altered tendon contour during passive pronation.",
    "patient": "Seated with elbow flexed to approximately 90° and forearm initially supinated.",
    "therapist": "Support the elbow and wrist while observing/palpating the distal biceps region gently.",
    "steps": [
      "Explain the maneuver and support the patient's elbow close to the trunk.",
      "Passively pronate the forearm slowly through the available range.",
      "Observe for pain, altered tendon contour or a palpable change at the distal biceps.",
      "Compare with the opposite side and document symptoms."
    ],
    "positive": "Reproduction of focal distal biceps pain or an abnormal contour response may raise suspicion but is not independently diagnostic.",
    "meaning": "Use only as an adjunct to history, inspection, palpation and other distal biceps assessment.",
    "caution": "Avoid if acute rupture is suspected and the movement is painful; do not force forearm rotation."
  },
  "Moving Valgus Stress Test": {
    "purpose": "Assesses medial elbow pain/laxity associated with ulnar collateral ligament (UCL) injury.",
    "patient": "Seated or standing with shoulder abducted to about иц90° and elbow flexed beyond 90° as tolerated.",
    "therapist": "Stand beside the patient, stabilize the shoulder and apply controlled valgus stress while moving the elbow.",
    "steps": [
      "Position the shoulder in approximately 90° abduction and elbow in maximal comfortable flexion.",
      "Apply a gentle, steady valgus load to the elbow.",
      "Maintain the load while extending the elbow through the mid-range, commonly from about 120° toward 70°.",
      "Ask about familiar medial elbow pain and compare with the other side."
    ],
    "positive": "Reproduction of medial elbow pain, commonly in the 120°–70° arc, or clear asymmetric laxity.",
    "meaning": "May support UCL pathology in the appropriate throwing/overuse history; pain and laxity should be distinguished.",
    "caution": "Do not apply forceful valgus stress after acute trauma, suspected fracture or marked instability."
  },
  "Milking Maneuver": {
    "purpose": "Provokes the medial elbow/UCL by applying valgus stress.",
    "patient": "Seated with shoulder flexed and externally rotated, elbow flexed beyond 90°.",
    "therapist": "Stand beside the patient and support the arm; grasp the patient's thumb or distal forearm carefully.",
    "steps": [
      "Position the elbow in flexion greater than 90° with the shoulder supported.",
      "Gently pull the thumb/forearm to create a valgus force at the elbow.",
      "Ask about familiar medial elbow pain or apprehension.",
      "Compare with the opposite side only if safe."
    ],
    "positive": "Reproduction of medial elbow pain or apprehension suggesting UCL involvement.",
    "meaning": "A supportive finding only; interpret with sport/work history, strength, range and other ligament assessment.",
    "caution": "Use gentle force and stop with pain or apprehension; avoid in acute injury."
  },
  "Tinel Sign at the Cubital Tunnel": {
    "purpose": "Screens for ulnar nerve irritability at the cubital tunnel.",
    "patient": "Seated with elbow comfortably flexed and forearm supported.",
    "therapist": "Stand beside the patient and identify the ulnar nerve behind the medial epicondyle.",
    "steps": [
      "Explain that light tapping will be used and ask the patient to report any tingling.",
      "Gently tap over the ulnar nerve in the cubital tunnel several times.",
      "Ask whether tingling travels into the ring and little fingers.",
      "Compare with the other side and document the distribution."
    ],
    "positive": "Reproduction of tingling or electric sensations in the ulnar nerve distribution distal to the elbow.",
    "meaning": "May indicate ulnar nerve mechanosensitivity/irritation but can occur in people without symptomatic neuropathy.",
    "caution": "Use light tapping only; avoid repeated vigorous percussion."
  },
  "Elbow Flexion Test with Pressure over the Ulnar Nerve": {
    "purpose": "Provokes the ulnar nerve at the cubital tunnel using elbow flexion and local pressure.",
    "patient": "Seated with shoulder neutral, elbow flexed and forearm supported.",
    "therapist": "Stand beside the patient and apply gentle pressure over the cubital tunnel while monitoring symptoms.",
    "steps": [
      "Ask the patient to flex the elbow to a comfortable end range.",
      "Maintain the position while applying gentle, sustained pressure over the ulnar nerve at the cubital tunnel.",
      "Hold for the standardized duration used by your clinic, stopping sooner if symptoms are strong.",
      "Ask whether familiar tingling occurs in the ring and little fingers."
    ],
    "positive": "Reproduction of familiar ulnar-distribution paresthesia.",
    "meaning": "May support cubital tunnel syndrome when consistent with history and neurological examination.",
    "caution": "Stop promptly if symptoms become painful or persist after release; do not compress forcefully."
  },
  "Ulnar Nerve Tenderness to Palpation": {
    "purpose": "Assesses local tenderness and symptom reproduction along the ulnar nerve at the elbow.",
    "patient": "Seated with elbow slightly flexed and forearm supported.",
    "therapist": "Identify the ulnar nerve behind the medial epicondyle and palpate gently.",
    "steps": [
      "Explain the palpation and obtain consent.",
      "Locate the ulnar nerve in the groove posterior to the medial epicondyle.",
      "Apply light pressure and trace only a short segment if tolerated.",
      "Ask whether this reproduces familiar symptoms into the forearm or hand."
    ],
    "positive": "Focal tenderness or reproduction of familiar ulnar-distribution symptoms.",
    "meaning": "Nonspecific finding; combine with sensory, motor, reflex and provocation testing.",
    "caution": "Avoid sustained or forceful pressure directly over the nerve."
  },
  "Elbow Flexion Test without Pressure": {
    "purpose": "Screens for ulnar nerve symptoms provoked by sustained elbow flexion.",
    "patient": "Seated with shoulder relaxed and forearm in a comfortable position.",
    "therapist": "Demonstrate and observe the patient; no direct nerve pressure is applied.",
    "steps": [
      "Ask the patient to flex the elbow fully or to the maximum comfortable range.",
      "Keep the wrist neutral and avoid adding pressure over the cubital tunnel.",
      "Maintain the position for the clinic's standardized observation period, stopping if symptoms occur.",
      "Ask about tingling/numbness in the ring and little fingers and note time to onset."
    ],
    "positive": "Reproduction of familiar ulnar-distribution paresthesia during sustained flexion.",
    "meaning": "May indicate ulnar nerve irritation at the elbow; interpret alongside neurological findings.",
    "caution": "Stop if symptoms are severe or persist after the elbow is straightened."
  },
  "Palpable Ulnar Nerve Thickening": {
    "purpose": "Assesses possible enlargement or abnormal contour of the ulnar nerve around the cubital tunnel.",
    "patient": "Seated with elbow flexed comfortably and forearm supported.",
    "therapist": "Use light palpation over the ulnar nerve; compare with the opposite elbow.",
    "steps": [
      "Explain the examination and obtain consent.",
      "Locate the ulnar nerve behind the medial epicondyle.",
      "Gently palpate for contour, mobility, tenderness or thickening without compressing it repeatedly.",
      "Compare sides and correlate with sensory/motor symptoms."
    ],
    "positive": "Apparent focal enlargement or abnormal nerve contour compared with the opposite side.",
    "meaning": "Palpation is subjective; ultrasound or specialist assessment may be needed to evaluate nerve enlargement.",
    "caution": "Do not pinch, roll forcefully or repeatedly compress the nerve."
  },
  "Scratch Collapse Test at the Cubital Tunnel": {
    "purpose": "A described bedside maneuver intended to identify focal nerve irritation; evidence and reproducibility are debated.",
    "patient": "Seated with arms positioned symmetrically and shoulders relaxed.",
    "therapist": "Stand in front and perform only if trained in the standardized technique.",
    "steps": [
      "Establish a baseline resisted shoulder external-rotation position with the patient's elbows near the sides.",
      "Apply a brief, light scratch/touch stimulus over the cubital tunnel region.",
      "Immediately re-test the same resisted external-rotation effort.",
      "Repeat cautiously and compare with a control area and opposite side."
    ],
    "positive": "A brief, reproducible loss of resistance immediately after stimulation at the symptomatic site.",
    "meaning": "The test has limitations and variable reliability; it should not be used alone to diagnose ulnar neuropathy or determine surgery.",
    "caution": "Do not scratch broken or irritated skin. Explain the maneuver and avoid forceful resistance."
  },
  "Cozen Test": {
    "purpose": "Provokes lateral elbow pain associated with common extensor tendinopathy (lateral epicondylalgia).",
    "patient": "Seated with elbow flexed about 90°, forearm pronated and wrist slightly extended.",
    "therapist": "Stand in front and stabilize the elbow/lateral epicondyle while resisting wrist extension.",
    "steps": [
      "Ask the patient to make a fist with forearm pronated.",
      "Stabilize the elbow near the lateral epicondyle.",
      "Ask the patient to extend the wrist (and radially deviate slightly) against gentle resistance.",
      "Ask whether familiar pain is reproduced at the lateral epicondyle."
    ],
    "positive": "Reproduction of familiar localized lateral epicondyle pain during resisted wrist extension.",
    "meaning": "Supports lateral elbow tendinopathy when consistent with history; not specific to one tendon structure.",
    "caution": "Use graded resistance and stop if pain is severe."
  },
  "Mill Test": {
    "purpose": "Stretches the common wrist extensor origin to assess lateral elbow pain.",
    "patient": "Seated or standing with shoulder relaxed.",
    "therapist": "Stand beside the patient and support the arm while controlling elbow, forearm and wrist.",
    "steps": [
      "Position the forearm pronated and wrist flexed.",
      "Gradually extend the elbow while maintaining the wrist/finger flexion stretch, within tolerance.",
      "Avoid sudden movement and ask where the stretch or pain is felt.",
      "Compare sides and record whether familiar lateral epicondyle pain is reproduced."
    ],
    "positive": "Familiar pain at the lateral epicondyle during the combined stretch.",
    "meaning": "May support lateral elbow tendinopathy; local pain must be differentiated from neural or joint sources.",
    "caution": "Do not force the elbow into extension or wrist flexion when highly irritable."
  },
  "Maudsley Test": {
    "purpose": "Assesses lateral elbow pain during resisted middle-finger extension; may load the extensor digitorum and adjacent structures.",
    "patient": "Seated with elbow extended or slightly flexed, forearm pronated and wrist neutral.",
    "therapist": "Stand in front and stabilize the forearm while applying resistance to the middle finger.",
    "steps": [
      "Position the forearm pronated and wrist neutral.",
      "Ask the patient to extend the middle finger at the MCP joint.",
      "Apply gentle downward resistance to the middle finger while the patient maintains extension.",
      "Ask whether familiar lateral elbow pain is reproduced."
    ],
    "positive": "Reproduction of familiar pain around the lateral epicondyle.",
    "meaning": "May support lateral elbow tendinopathy but can also load radial nerve-related structures; interpret with other findings.",
    "caution": "Use light resistance and avoid if acute finger or elbow injury is present."
  },
  "Elbow Extension Test": {
    "purpose": "Screens elbow extension range in the context of acute elbow injury and possible fracture risk.",
    "patient": "Seated or standing with both arms visible and shoulders relaxed.",
    "therapist": "Observe and, if necessary, guide the movement without forcing the elbow.",
    "steps": [
      "Ask the patient to fully straighten both elbows actively.",
      "Compare extension range and ability to reach full extension.",
      "If active extension is limited, assess pain, swelling and mechanism of injury; do not force passive extension.",
      "In acute trauma, use the result as part of a validated fracture decision pathway and clinical assessment."
    ],
    "positive": "Inability to fully extend the injured elbow compared with the other side.",
    "meaning": "After acute trauma, inability to fully extend increases concern for fracture and warrants appropriate medical assessment; ability to extend does not exclude all fractures.",
    "caution": "Do not force extension. Consider neurovascular status and urgent referral for deformity, severe pain or suspected fracture."
  },
  "Posterolateral Rotatory Drawer Test": {
    "purpose": "Assesses posterolateral rotatory instability of the elbow, often related to lateral ulnar collateral ligament insufficiency.",
    "patient": "Supine, shoulder flexed overhead or positioned to relax the arm, forearm supinated and elbow slightly flexed.",
    "therapist": "Stand beside the patient and stabilize the humerus while controlling the proximal forearm.",
    "steps": [
      "Explain the test and support the limb throughout.",
      "With forearm supinated, apply a controlled posterolateral rotatory force to the proximal forearm while gradually flexing the elbow.",
      "Observe for abnormal lateral pivoting, apprehension or a palpable shift; do not force the joint.",
      "Compare with the opposite side only if safe and document symptoms."
    ],
    "positive": "Apprehension, visible/palpable subluxation or a clunk consistent with posterolateral rotatory instability.",
    "meaning": "Suggests elbow instability and requires specialist assessment; technique is advanced and examiner-dependent.",
    "caution": "Perform only with appropriate clinical training. Avoid after acute fracture/dislocation or severe pain."
  }
};
for (const t of tests) { if (t.region === "Elbow" && elbowProtocols[t.name]) Object.assign(t, elbowProtocols[t.name], {catalogOnly:false}); }


const wristProtocols: Record<string, Partial<Test>> = {
  "Phalen Test": {
    "purpose": "Provokes median-nerve symptoms at the carpal tunnel through sustained wrist flexion.",
    "patient": "Seated with forearms supported; bring the backs of both hands together with wrists flexed.",
    "therapist": "Demonstrate the position and observe symptom distribution and time to onset.",
    "steps": [
      "Ask the patient to bring the backs of the hands together, allowing both wrists to flex.",
      "Keep fingers relaxed and avoid forcing the wrists.",
      "Maintain the position for up to 60 seconds or stop when familiar symptoms appear.",
      "Ask whether tingling/numbness occurs in the thumb, index, middle or radial half of ring finger."
    ],
    "positive": "Reproduction of familiar median-nerve distribution paresthesia.",
    "meaning": "May support carpal tunnel syndrome but does not confirm it; sensory distribution and other examination findings matter.",
    "caution": "Stop if symptoms are severe or persist after release."
  },
  "Tinel Sign at the Wrist": {
    "purpose": "Screens for median nerve irritability at the carpal tunnel.",
    "patient": "Seated with forearm supinated and wrist supported in a neutral position.",
    "therapist": "Identify the median nerve region at the volar wrist and tap lightly.",
    "steps": [
      "Explain the test and ask the patient to report any tingling.",
      "Tap gently over the median nerve at the carpal tunnel several times.",
      "Ask whether symptoms radiate into the thumb, index, middle or radial half of ring finger.",
      "Compare with the other wrist and record symptom distribution."
    ],
    "positive": "Electric tingling or paresthesia in the median nerve distribution distal to the wrist.",
    "meaning": "A supportive but imperfect finding; a negative Tinel sign does not exclude carpal tunnel syndrome.",
    "caution": "Use light tapping only; avoid repeated forceful percussion."
  },
  "Carpal Compression Test (Durkan)": {
    "purpose": "Provokes median nerve symptoms by applying direct pressure over the carpal tunnel.",
    "patient": "Seated with forearm supinated and wrist neutral or slightly extended.",
    "therapist": "Place both thumbs over the carpal tunnel at the volar wrist, avoiding excessive pressure.",
    "steps": [
      "Explain the test and identify the carpal tunnel region.",
      "Apply steady, gentle-to-moderate pressure over the tunnel for up to 30 seconds.",
      "Ask whether familiar tingling or numbness develops in the median-nerve digits.",
      "Stop when symptoms appear and record time and distribution."
    ],
    "positive": "Reproduction of familiar median-nerve paresthesia in the hand.",
    "meaning": "May support carpal tunnel syndrome; interpret with history, sensory/motor findings and other tests.",
    "caution": "Avoid excessive pressure and stop if pain or persistent numbness occurs."
  },
  "Hand Symptom Diagram (Katz)": {
    "purpose": "Documents the distribution of hand symptoms to help classify a pattern consistent with carpal tunnel syndrome.",
    "patient": "Seated; provide a hand diagram and ask the patient to mark symptoms independently.",
    "therapist": "Explain the diagram without leading the patient's responses.",
    "steps": [
      "Ask the patient to shade areas of numbness, tingling, pain or reduced sensation on the hand diagram.",
      "Clarify which fingers and palmar/dorsal surfaces are affected.",
      "Record night symptoms, activity triggers and whether symptoms extend proximally.",
      "Score or classify only using the validated diagram criteria used by your service."
    ],
    "positive": "A symptom distribution matching the validated median-nerve/carpal tunnel pattern.",
    "meaning": "A symptom mapping tool, not a physical provocation test; use as one part of assessment.",
    "caution": "Do not infer a diagnosis from the diagram alone; consider cervical radiculopathy and peripheral neuropathy."
  },
  "Median Nerve Territory Sensory Test": {
    "purpose": "Assesses light-touch or protective sensation in the median nerve distribution.",
    "patient": "Seated with hands supported and eyes closed during sensory comparison.",
    "therapist": "Use a consistent sensory tool and compare corresponding points on both hands.",
    "steps": [
      "Explain the sensation and demonstrate with eyes open first.",
      "Ask the patient to close their eyes and identify when/where they feel the stimulus.",
      "Test standardized median-nerve sensory points, such as the palmar index fingertip, comparing sides.",
      "Document modality, sites, asymmetry and reliability of responses."
    ],
    "positive": "Reduced or altered sensation in the median-nerve territory compared with the opposite side or expected baseline.",
    "meaning": "May indicate median neuropathy but does not localize the lesion alone; map other nerve territories too.",
    "caution": "Use safe sensory tools; avoid sharp objects or testing over injured skin."
  },
  "Abductor Pollicis Brevis Strength Test": {
    "purpose": "Assesses motor function of the median-innervated thenar muscle, abductor pollicis brevis.",
    "patient": "Seated with forearm supinated and hand supported, thumb resting beside the palm.",
    "therapist": "Stabilize the hand and apply resistance to the thumb in the direction opposite palmar abduction.",
    "steps": [
      "Ask the patient to lift the thumb perpendicular to the plane of the palm (palmar abduction).",
      "Observe for substitution such as thumb extension or wrist movement.",
      "Apply gentle resistance at the proximal phalanx toward the palm while the patient maintains abduction.",
      "Compare sides and grade strength using a standardized MMT scale."
    ],
    "positive": "Weakness or inability to perform isolated palmar abduction compared with the other side.",
    "meaning": "May indicate median nerve motor involvement or local thenar pathology; correlate with sensation and other findings.",
    "caution": "Avoid painful resistance and distinguish weakness from thumb joint pain or stiffness."
  },
  "Hand Elevation Test (Ahn)": {
    "purpose": "Provokes symptoms associated with carpal tunnel syndrome during sustained hand elevation.",
    "patient": "Seated or standing with both hands elevated above head level.",
    "therapist": "Explain the position and observe symptoms; no manual force is required.",
    "steps": [
      "Ask the patient to raise both hands overhead with wrists neutral.",
      "Maintain the position for up to two minutes or stop when familiar symptoms appear.",
      "Ask about tingling/numbness and identify the affected fingers.",
      "Compare sides and document onset time."
    ],
    "positive": "Reproduction of familiar median-nerve distribution symptoms during elevation.",
    "meaning": "An adjunctive provocative maneuver with limited standalone value; use with established clinical assessment.",
    "caution": "Stop if shoulder pain, dizziness or significant hand symptoms occur."
  },
  "Semmes-Weinstein Monofilament Test": {
    "purpose": "Quantifies cutaneous pressure-threshold sensation and screens for sensory loss.",
    "patient": "Seated with hand supported and eyes closed after instruction.",
    "therapist": "Use calibrated monofilaments according to the manufacturer's protocol and a standardized testing map.",
    "steps": [
      "Explain and demonstrate the sensation on an area with normal feeling.",
      "With eyes closed, apply the filament perpendicular to the skin until it just bends, then release.",
      "Test selected fingertip/palmar sites in randomized order, avoiding callus or scars where possible.",
      "Record the thinnest filament perceived at each site and compare with norms/other hand."
    ],
    "positive": "Failure to perceive a filament at a threshold expected for the tested site or a clear side-to-side difference.",
    "meaning": "Provides a sensory threshold measure; interpretation depends on the filament set, site and validated norms.",
    "caution": "Do not use damaged filaments; avoid broken/infected skin and do not puncture the skin."
  },
  "WHAT Test": {
    "purpose": "Provokes pain associated with first dorsal compartment tendinopathy (de Quervain tenosynovitis).",
    "patient": "Seated with forearm supported, wrist neutral and thumb positioned for resisted abduction.",
    "therapist": "Stabilize the forearm and apply gradual resistance to thumb abduction.",
    "steps": [
      "Position the wrist neutral and thumb abducted in the plane of the palm as standardized.",
      "Ask the patient to abduct the thumb against gentle resistance.",
      "Palpate/monitor the first dorsal compartment region near the radial styloid if appropriate.",
      "Record whether familiar localized radial wrist pain is reproduced."
    ],
    "positive": "Reproduction of familiar pain over the first dorsal compartment during resisted thumb abduction.",
    "meaning": "May support de Quervain tendinopathy; combine with history and other findings.",
    "caution": "Use gentle resistance; stop if sharp pain occurs."
  },
  "Eichhoff Test": {
    "purpose": "Stretches the first dorsal compartment tendons to provoke symptoms associated with de Quervain tenosynovitis.",
    "patient": "Seated with forearm supported; thumb folded gently into the palm and fingers wrapped over it.",
    "therapist": "Support the wrist and guide ulnar deviation slowly.",
    "steps": [
      "Ask the patient to place the thumb across the palm and gently close the fingers over it.",
      "Stabilize the forearm and slowly move the wrist toward ulnar deviation.",
      "Stop at symptom onset or firm resistance.",
      "Ask whether familiar pain is localized over the radial styloid/first dorsal compartment."
    ],
    "positive": "Familiar localized radial styloid pain during the stretch.",
    "meaning": "Can provoke first dorsal compartment symptoms but may be positive in people without de Quervain disease; interpret cautiously.",
    "caution": "Do not force ulnar deviation; this maneuver can be painful even in healthy wrists."
  },
  "Finkelstein Test": {
    "purpose": "Provokes first dorsal compartment symptoms associated with de Quervain tenosynovitis.",
    "patient": "Seated with forearm supported and thumb relaxed.",
    "therapist": "Stabilize the forearm and gently guide the wrist into ulnar deviation using the standardized Finkelstein method.",
    "steps": [
      "Position the thumb comfortably and explain that the maneuver may reproduce symptoms.",
      "Stabilize the forearm and gently move the wrist toward ulnar deviation while controlling the thumb according to the standardized technique.",
      "Stop when familiar pain occurs; do not add force to reach end range.",
      "Record whether pain is localized over the radial styloid."
    ],
    "positive": "Familiar pain over the first dorsal compartment/radial styloid.",
    "meaning": "Supports de Quervain-related pain when consistent with history; distinguish the original Finkelstein technique from the self-administered Eichhoff maneuver.",
    "caution": "Use gentle movement and stop promptly with sharp pain."
  },
  "Watson Test (Scaphoid Shift)": {
    "purpose": "Assesses scapholunate ligament-related instability by observing scaphoid motion and symptom reproduction.",
    "patient": "Seated with forearm supported and wrist relaxed.",
    "therapist": "Stabilize the distal radius and place thumb over the scaphoid tubercle while controlling the hand.",
    "steps": [
      "Begin with the wrist in ulnar deviation and slight extension.",
      "Apply gentle pressure over the scaphoid tubercle to prevent its normal flexion.",
      "Move the wrist slowly toward radial deviation and flexion while maintaining controlled pressure.",
      "Release pressure gently and observe for a clunk, pain or abnormal shift; compare sides."
    ],
    "positive": "Painful clunk or abnormal scaphoid shift compared with the opposite wrist.",
    "meaning": "May suggest scapholunate instability; painless laxity can occur and requires clinical context.",
    "caution": "Do not force the maneuver in acute wrist trauma or suspected scaphoid fracture."
  },
  "Reagan Lunotriquetral Ballottement Test": {
    "purpose": "Assesses lunotriquetral ligament stability by testing relative movement between lunate and triquetrum.",
    "patient": "Seated with forearm supported and wrist relaxed.",
    "therapist": "Stabilize the lunate with one hand and grasp the triquetrum with the other.",
    "steps": [
      "Identify the lunate and triquetrum using anatomical landmarks.",
      "Stabilize the lunate while gently translating the triquetrum dorsally and palmarly.",
      "Compare excursion, endpoint and pain with the opposite wrist.",
      "Record familiar ulnar-sided pain or abnormal laxity."
    ],
    "positive": "Painful increased translation or a soft/abnormal endpoint relative to the opposite wrist.",
    "meaning": "May indicate lunotriquetral ligament injury; clinical interpretation requires corroborating findings.",
    "caution": "Avoid forceful translation after acute trauma or suspected fracture."
  },
  "Ulnar Fovea Sign": {
    "purpose": "Assesses focal tenderness in the ulnar fovea, which may be associated with TFCC or ulnotriquetral ligament pathology.",
    "patient": "Seated with forearm supinated or neutral and wrist relaxed.",
    "therapist": "Identify the soft spot between the ulnar styloid, flexor carpi ulnaris tendon and triquetrum.",
    "steps": [
      "Explain palpation and obtain consent.",
      "Locate the ulnar fovea just distal to the ulnar head and adjacent to the ulnar styloid.",
      "Apply gentle, focused pressure and compare with the opposite wrist.",
      "Ask whether this reproduces the patient's familiar ulnar-sided wrist pain."
    ],
    "positive": "Distinct focal tenderness in the ulnar fovea reproducing familiar symptoms.",
    "meaning": "May support TFCC/ulnotriquetral pathology but is not specific enough to diagnose a tear alone.",
    "caution": "Use gentle pressure and avoid deep palpation over acute injury."
  },
  "TFCC Compression Stress Test": {
    "purpose": "Loads the triangular fibrocartilage complex (TFCC) to assess ulnar-sided wrist pain.",
    "patient": "Seated with forearm supported and wrist in neutral or slight ulnar deviation.",
    "therapist": "Stabilize the forearm and apply controlled axial load through the hand while moving the wrist gently.",
    "steps": [
      "Explain the test and support the forearm.",
      "Apply a gentle axial compression through the hand toward the forearm.",
      "Add a small, controlled range of ulnar deviation and forearm rotation if tolerated.",
      "Ask whether familiar ulnar-sided pain or clicking is reproduced."
    ],
    "positive": "Reproduction of familiar ulnar-sided wrist pain or painful clicking under load.",
    "meaning": "May support TFCC-related symptoms but is not specific; consider DRUJ and ulnocarpal pathology.",
    "caution": "Avoid compression in acute fracture, marked swelling or severe pain."
  },
  "Trapeziometacarpal Grind Test": {
    "purpose": "Assesses pain and crepitus associated with thumb carpometacarpal (CMC-1) osteoarthritis.",
    "patient": "Seated with hand supported and thumb relaxed.",
    "therapist": "Stabilize the trapezium/first metacarpal base and grasp the proximal thumb metacarpal.",
    "steps": [
      "Explain the maneuver and locate the thumb CMC joint at the base of the first metacarpal.",
      "Apply gentle axial compression along the first metacarpal toward the trapezium.",
      "Add a small, controlled rotational arc without forcing the joint.",
      "Ask whether familiar basal thumb pain or crepitus occurs."
    ],
    "positive": "Reproduction of familiar pain, sometimes with crepitus, at the thumb CMC joint.",
    "meaning": "May support symptomatic CMC osteoarthritis; pain response should be interpreted with function and imaging when indicated.",
    "caution": "Use minimal compression; avoid forceful grinding, especially in an acutely painful joint."
  },
  "Thumb Traction-Shift Test": {
    "purpose": "Assesses thumb CMC joint translation/laxity and symptom response.",
    "patient": "Seated with forearm supported and thumb relaxed.",
    "therapist": "Stabilize the trapezium and grasp the base of the first metacarpal.",
    "steps": [
      "Stabilize the trapezium with one hand.",
      "Apply gentle longitudinal traction to the first metacarpal.",
      "Translate the metacarpal dorsally and palmarly within a small, comfortable range.",
      "Compare laxity, endpoint and symptoms with the other thumb."
    ],
    "positive": "Painful excessive translation or an abnormal endpoint compared with the opposite side.",
    "meaning": "May indicate CMC instability or symptomatic joint pathology; asymptomatic laxity can occur.",
    "caution": "Avoid forceful translation in acute injury or severe CMC pain."
  },
  "Anatomical Snuffbox Tenderness": {
    "purpose": "Screens for possible scaphoid fracture after wrist trauma.",
    "patient": "Seated with wrist supported and thumb gently extended to make the anatomical snuffbox visible.",
    "therapist": "Identify the snuffbox between the extensor pollicis longus and abductor pollicis longus/extensor pollicis brevis tendons.",
    "steps": [
      "Ask about a fall or direct wrist trauma and inspect for swelling/bruising.",
      "Gently palpate the anatomical snuffbox on the dorsal-radial wrist.",
      "Ask whether focal tenderness is present and compare with the other side.",
      "If trauma and focal tenderness are present, arrange appropriate medical assessment/imaging."
    ],
    "positive": "Focal snuffbox tenderness after trauma.",
    "meaning": "Raises suspicion for scaphoid fracture; initial radiographs can be negative, so follow local fracture pathways.",
    "caution": "Do not repeatedly provoke pain or assume a negative palpation excludes fracture; immobilization and referral may be required."
  },
  "Pain on Ulnar Deviation of the Wrist": {
    "purpose": "Assesses symptom response during wrist ulnar deviation; this is a movement finding rather than a uniquely diagnostic test.",
    "patient": "Seated with forearm supported and wrist starting in neutral.",
    "therapist": "Observe and guide active then, if appropriate, gentle passive ulnar deviation.",
    "steps": [
      "Ask the patient to actively move the wrist toward the little-finger side.",
      "If safe, guide a small passive range without forcing end range.",
      "Record pain location, range and any clicking.",
      "Correlate with trauma history and other ulnar-sided wrist assessments."
    ],
    "positive": "Reproduction of familiar ulnar-sided wrist pain during ulnar deviation.",
    "meaning": "Nonspecific; possible sources include TFCC, ulnocarpal joint, ECU tendon or other structures.",
    "caution": "Avoid passive end-range stress after acute trauma or suspected fracture."
  },
  "Resisted Pronation-Supination Test": {
    "purpose": "Assesses pain and strength during resisted forearm rotation; may help evaluate forearm/wrist tendon or joint symptoms.",
    "patient": "Seated with elbow flexed to 90° and upper arm supported close to the trunk.",
    "therapist": "Stabilize the elbow and apply gradual resistance at the distal forearm or hand.",
    "steps": [
      "Ask the patient to rotate the forearm into pronation against gentle resistance.",
      "Return to neutral and test supination against gentle resistance.",
      "Observe for pain, weakness, crepitus or compensation.",
      "Compare sides and document exact symptom location."
    ],
    "positive": "Reproduction of familiar pain or weakness during resisted rotation.",
    "meaning": "Nonspecific finding; interpret based on pain location and targeted differential assessment.",
    "caution": "Avoid forceful rotation in acute fracture, dislocation or severe pain."
  },
  "ECU Synergy Test": {
    "purpose": "Assesses extensor carpi ulnaris (ECU) tendon-related pain during resisted muscle activation.",
    "patient": "Seated with forearm supinated, elbow flexed and wrist neutral.",
    "therapist": "Stabilize the forearm and palpate the ECU tendon along the dorsal-ulnar wrist.",
    "steps": [
      "Position the forearm supinated and wrist neutral.",
      "Ask the patient to abduct the thumb against resistance while keeping the wrist steady, creating ECU co-contraction.",
      "Palpate the ECU tendon and ask whether familiar dorsal-ulnar wrist pain is reproduced.",
      "Compare with the other side and note tendon snapping if present."
    ],
    "positive": "Familiar pain over the ECU tendon during the resisted maneuver, with or without palpable tendon movement.",
    "meaning": "May support ECU tendinopathy or tendon instability; additional dynamic assessment may be needed.",
    "caution": "Use gentle resistance and stop if painful snapping or acute injury is present."
  },
  "Thumb MCP Valgus Stress Test": {
    "purpose": "Assesses ulnar collateral ligament integrity at the thumb metacarpophalangeal (MCP) joint.",
    "patient": "Seated with hand supported and thumb relaxed.",
    "therapist": "Stabilize the first metacarpal and apply controlled radial-directed force to the proximal phalanx; assess in slight flexion and extension when appropriate.",
    "steps": [
      "Inspect for swelling, bruising and deformity after injury.",
      "Stabilize the first metacarpal to isolate the MCP joint.",
      "Apply gentle valgus stress to the MCP joint in extension and, if appropriate, slight flexion.",
      "Compare laxity and endpoint with the opposite thumb; document pain and instability."
    ],
    "positive": "Excessive valgus opening or absent/soft endpoint compared with the other thumb, with or without pain.",
    "meaning": "May indicate thumb UCL injury (skier's/gamekeeper's thumb); complete tears need prompt medical evaluation.",
    "caution": "Do not stress a grossly unstable or acutely deformed thumb; avoid forceful testing and refer if rupture is suspected."
  }
};
for (const t of tests) { if (t.region === "Wrist & Hand" && wristProtocols[t.name]) Object.assign(t, wristProtocols[t.name], {catalogOnly:false}); }


const hipProtocols: Record<string, Partial<Test>> = {
  "FADIR Test": {
    "purpose": "Screens for hip-related pain provoked by flexion, adduction and internal rotation.",
    "patient": "Supine with hip and knee flexed; pelvis level.",
    "therapist": "Stand beside the tested hip and support the thigh and knee.",
    "steps": [
      "Flex the hip to approximately 90°; gently adduct and internally rotate within tolerance.",
      "Ask whether familiar groin/anterior hip pain is reproduced; compare sides if appropriate."
    ],
    "positive": "Familiar groin pain during the maneuver.",
    "meaning": "May support intra-articular hip-related pain/FAI presentation but is not diagnostic of a specific lesion.",
    "caution": "Avoid forceful end-range movement, especially after trauma or with severe irritability."
  },
  "FABER Test (Patrick Test)": {
    "purpose": "Assesses hip/SI-region symptom response and range in flexion, abduction and external rotation.",
    "patient": "Supine; tested hip placed in a figure-four position with ankle above opposite knee.",
    "therapist": "Stand beside the patient; stabilize the opposite pelvis/ASIS and support the tested knee.",
    "steps": [
      "Move the hip gently into flexion, abduction and external rotation.",
      "Apply only light downward pressure at the knee if tolerated; ask where symptoms occur."
    ],
    "positive": "Familiar groin pain may indicate hip involvement; posterior pelvic pain may suggest SI-region contribution; restricted range is also recorded.",
    "meaning": "Pain location and range help guide differential assessment but do not identify a single diagnosis.",
    "caution": "Do not push the knee down or perform with suspected fracture, acute trauma or severe pain."
  },
  "Painful Maximal Squat": {
    "purpose": "Observes hip/groin pain during a functional loaded squat.",
    "patient": "Standing with feet at comfortable width; nearby support available.",
    "therapist": "Stand nearby to guard balance and observe lower-limb alignment.",
    "steps": [
      "Ask the patient to squat to their comfortable depth and return to standing.",
      "Record pain location, depth, movement quality and any compensations."
    ],
    "positive": "Reproduction of familiar hip/groin pain during squat.",
    "meaning": "A functional symptom provocation finding; nonspecific for FAI or other hip pathology.",
    "caution": "Stop for sharp pain, instability, dizziness or unsafe balance."
  },
  "Toe-In Walking Test": {
    "purpose": "Observes symptom and movement response during walking with a toe-in foot progression angle.",
    "patient": "Standing in a clear walking area with usual footwear if needed.",
    "therapist": "Walk beside the patient to guard and observe.",
    "steps": [
      "Ask the patient to walk a short distance with feet gently turned inward, only if safe.",
      "Observe symptoms, gait changes and tolerance; compare with usual walking."
    ],
    "positive": "Reproduction of familiar hip/groin symptoms or altered tolerance.",
    "meaning": "A supplementary functional observation, not a standalone diagnostic test.",
    "caution": "Do not force excessive hip rotation or use if balance is unsafe."
  },
  "Stinchfield Test": {
    "purpose": "Assesses hip-region pain and strength during resisted straight-leg hip flexion.",
    "patient": "Supine with knee extended and hip in neutral.",
    "therapist": "Stand beside the tested leg and apply resistance at the distal thigh/ankle as appropriate.",
    "steps": [
      "Ask the patient to raise the straight leg approximately 20°–30°.",
      "Apply gentle downward resistance while the patient maintains hip flexion."
    ],
    "positive": "Familiar groin/anterior hip pain or weakness.",
    "meaning": "May indicate hip joint or hip flexor-related symptoms; it is nonspecific.",
    "caution": "Avoid resistance with suspected fracture, acute injury or severe pain."
  },
  "Log Roll Test": {
    "purpose": "Assesses passive hip rotation and possible irritability/laxity of the hip joint.",
    "patient": "Supine with both legs extended and relaxed.",
    "therapist": "Stand beside the leg and hold the distal thigh/ankle to rotate the limb as a unit.",
    "steps": [
      "Gently roll the entire leg inward and outward without flexing the hip.",
      "Compare range, end-feel, pain and excessive rotation with the other side."
    ],
    "positive": "Pain, marked restriction or excessive rotation compared with the opposite side.",
    "meaning": "Provides information about hip joint irritability and capsular/laxity characteristics; not diagnostic alone.",
    "caution": "Use minimal force; avoid with suspected fracture or acute trauma."
  },
  "Scour (Quadrant) Test": {
    "purpose": "Loads the hip joint through a controlled arc to assess symptom response.",
    "patient": "Supine with hip flexed; knee flexed comfortably.",
    "therapist": "Stand beside the hip and support the knee and ankle.",
    "steps": [
      "Apply gentle axial compression through the femur toward the acetabulum.",
      "Move the hip slowly through a small arc of flexion, adduction/abduction and rotation."
    ],
    "positive": "Familiar groin pain, catching or restricted movement during loading.",
    "meaning": "May suggest intra-articular hip involvement but is nonspecific.",
    "caution": "Do not compress or move forcefully; avoid after trauma or suspected fracture."
  },
  "Active Hip Flexion Test": {
    "purpose": "Assesses active hip flexion range, strength and symptom response.",
    "patient": "Supine with legs extended.",
    "therapist": "Stand beside the tested leg and observe pelvis and trunk.",
    "steps": [
      "Ask the patient to lift the knee toward the chest without assistance.",
      "Observe range, pain, weakness and pelvic compensation."
    ],
    "positive": "Pain, weakness or reduced active range compared with expected or opposite side.",
    "meaning": "A general movement/strength finding, not a specific special test.",
    "caution": "Stop if sharp pain or neurological symptoms occur."
  },
  "Painful Active Hip Extension": {
    "purpose": "Assesses symptom response during active hip extension.",
    "patient": "Prone or standing with support, depending on comfort and safety.",
    "therapist": "Stand beside the patient and observe lumbar/pelvic substitution.",
    "steps": [
      "Ask the patient to move the tested leg backward within comfortable range.",
      "Observe pain location, range and compensatory lumbar extension."
    ],
    "positive": "Familiar hip or groin pain during active extension.",
    "meaning": "Nonspecific movement finding; correlate with other hip and lumbar assessment.",
    "caution": "Avoid forced extension and stop if pain is severe."
  },
  "Passive Hip Internal Rotation": {
    "purpose": "Measures passive hip internal rotation range and symptom response.",
    "patient": "Supine with hip and knee flexed to approximately 90°.",
    "therapist": "Stand beside the hip, stabilize the pelvis and guide the lower leg outward to internally rotate the hip.",
    "steps": [
      "Move slowly through available range without pelvic rotation.",
      "Record range, end-feel and pain; compare sides."
    ],
    "positive": "Restricted or painful internal rotation compared with the other side.",
    "meaning": "May be associated with hip joint pathology but is not diagnostic alone.",
    "caution": "Do not force end range or test aggressively after trauma."
  },
  "Squat for Posterior Hip Pain": {
    "purpose": "Observes posterior hip pain during a functional squat.",
    "patient": "Standing with feet at comfortable width and support nearby.",
    "therapist": "Stand nearby to guard and observe trunk/hip movement.",
    "steps": [
      "Ask the patient to squat to a comfortable depth and return.",
      "Record posterior hip pain location, depth and movement strategy."
    ],
    "positive": "Reproduction of familiar posterior hip pain.",
    "meaning": "Nonspecific functional finding; consider hip, lumbar and pelvic sources.",
    "caution": "Stop for sharp pain or unsafe movement."
  },
  "Groin Pain with Passive Abduction/Adduction": {
    "purpose": "Assesses passive hip movement and groin symptom response.",
    "patient": "Supine with legs extended and pelvis stabilized.",
    "therapist": "Stand beside the tested leg and support the thigh/ankle.",
    "steps": [
      "Move the hip gently into abduction and then adduction within available range.",
      "Ask whether familiar groin pain occurs and compare sides."
    ],
    "positive": "Reproduction of familiar groin pain or marked restriction.",
    "meaning": "A nonspecific joint/movement finding; interpret with history and other tests.",
    "caution": "Avoid forceful range in acute injury or suspected fracture."
  },
  "Passive Hip Adduction": {
    "purpose": "Assesses passive hip adduction range and symptom response.",
    "patient": "Supine with pelvis stabilized; opposite leg positioned to allow movement.",
    "therapist": "Stand beside the patient and support the tested leg.",
    "steps": [
      "Move the leg gently across midline while keeping pelvis level.",
      "Record range, pain and end-feel."
    ],
    "positive": "Restricted or painful adduction relative to the other side.",
    "meaning": "General mobility finding; not a standalone diagnosis.",
    "caution": "Do not force across midline if pain or instability occurs."
  },
  "Hip Abductor Strength Test": {
    "purpose": "Assesses hip abductor strength, particularly gluteus medius/minimus function.",
    "patient": "Side-lying with tested leg uppermost, hip neutral and knee extended; modify if needed.",
    "therapist": "Stand behind the patient, stabilize pelvis and apply resistance at distal thigh/ankle.",
    "steps": [
      "Ask the patient to lift the upper leg upward without rolling pelvis or flexing hip.",
      "Apply gradual downward resistance and grade strength using standardized MMT."
    ],
    "positive": "Weakness, pain or pelvic/trunk substitution.",
    "meaning": "May reflect abductor weakness, pain inhibition or neurological impairment.",
    "caution": "Avoid painful resistance and ensure the pelvis is stabilized."
  },
  "30-Second Single-Leg Stance": {
    "purpose": "Assesses single-leg balance and lateral hip pain provocation.",
    "patient": "Standing near a stable support, feet initially together.",
    "therapist": "Stand close enough to guard without assisting unless needed.",
    "steps": [
      "Ask the patient to stand on the tested leg for up to 30 seconds.",
      "Observe pelvic drop, trunk lean, balance loss and symptom location."
    ],
    "positive": "Pain over the greater trochanter or inability to maintain stance as defined by the protocol.",
    "meaning": "May support gluteal tendinopathy when lateral hip pain is reproduced; balance alone is nonspecific.",
    "caution": "Guard against falls; stop if balance is unsafe."
  },
  "Greater Trochanter Tenderness": {
    "purpose": "Assesses focal tenderness over the greater trochanter/lateral hip.",
    "patient": "Side-lying on the opposite side or standing, with tested hip accessible.",
    "therapist": "Identify greater trochanter and palpate gently around its lateral/posterior facets.",
    "steps": [
      "Explain palpation and ask patient to identify familiar pain.",
      "Use light, consistent pressure and compare sides."
    ],
    "positive": "Focal tenderness reproducing familiar lateral hip pain.",
    "meaning": "May support greater trochanteric pain syndrome but is not specific for tendon tear.",
    "caution": "Avoid heavy pressure and do not palpate over acute injury."
  },
  "Trendelenburg Sign": {
    "purpose": "Observes pelvic control during single-leg stance, reflecting hip abductor function.",
    "patient": "Standing with a stable support nearby.",
    "therapist": "Stand behind the patient and observe iliac crest/pelvis.",
    "steps": [
      "Ask the patient to lift one foot and stand on the tested leg for several seconds.",
      "Observe whether the unsupported side of the pelvis drops or the trunk compensates."
    ],
    "positive": "Contralateral pelvic drop during stance, or marked compensatory trunk lean.",
    "meaning": "May indicate hip abductor weakness or pain; neurological and balance causes should be considered.",
    "caution": "Guard closely and stop if balance is unsafe."
  },
  "Active Piriformis Test": {
    "purpose": "Provokes deep gluteal symptoms during resisted hip abduction and external rotation.",
    "patient": "Side-lying with tested hip flexed approximately 60° and knee flexed.",
    "therapist": "Stand behind and stabilize pelvis while applying resistance at the knee/ankle.",
    "steps": [
      "Ask the patient to abduct and externally rotate the hip against gentle resistance.",
      "Palpate/monitor deep gluteal region and ask about familiar symptoms."
    ],
    "positive": "Reproduction of familiar buttock/deep gluteal pain.",
    "meaning": "May contribute to assessment of deep gluteal syndrome; not diagnostic alone.",
    "caution": "Use gentle resistance; consider lumbar and neural causes."
  },
  "Seated Piriformis Stretch Test": {
    "purpose": "Assesses deep gluteal symptom response during a seated piriformis stretch position.",
    "patient": "Seated near edge of plinth; tested hip flexed and placed into adduction/internal rotation as tolerated.",
    "therapist": "Stand beside the patient and support the limb and trunk.",
    "steps": [
      "Guide the tested knee across the body while controlling hip flexion and internal rotation.",
      "Ask whether familiar buttock pain or radiating symptoms are reproduced."
    ],
    "positive": "Familiar deep buttock pain, with or without radiating symptoms.",
    "meaning": "May support deep gluteal involvement but can also load other hip structures and neural tissues.",
    "caution": "Do not force the stretch; stop with significant radiating pain or neurological symptoms."
  },
  "Long Stride Walking Test": {
    "purpose": "Assesses posterior hip pain during longer-stride walking, sometimes used in suspected ischiofemoral impingement.",
    "patient": "Standing in a clear walkway with usual footwear.",
    "therapist": "Walk beside the patient and observe stride and pelvic control.",
    "steps": [
      "Ask the patient to walk with slightly longer steps for a short distance, if safe.",
      "Record pain location and compare with usual stride walking."
    ],
    "positive": "Reproduction of familiar deep posterior hip pain with longer stride.",
    "meaning": "May support ischiofemoral-related symptoms but is not specific.",
    "caution": "Do not exaggerate stride or continue through sharp pain."
  },
  "Ischiofemoral Impingement Test": {
    "purpose": "Provokes posterior hip pain by combining hip extension, adduction and external rotation.",
    "patient": "Side-lying with tested leg uppermost, or supine according to standardized local method.",
    "therapist": "Support the tested leg and stabilize pelvis.",
    "steps": [
      "Move hip gently toward extension, adduction and external rotation within tolerance.",
      "Ask whether familiar deep buttock/posterior hip pain occurs and compare with a modified position."
    ],
    "positive": "Reproduction of familiar deep posterior hip pain in the provocative position.",
    "meaning": "May support ischiofemoral impingement when combined with history/imaging; not diagnostic alone.",
    "caution": "Avoid forceful end-range movement and stop if pain is severe."
  },
  "AB-HEER Test": {
    "purpose": "Assesses anterior hip microinstability by placing the hip in abduction, extension and external rotation.",
    "patient": "Supine near edge of plinth with tested leg supported.",
    "therapist": "Stand beside the tested hip and support the thigh and lower leg.",
    "steps": [
      "Move the hip into abduction, extension and external rotation in a controlled manner.",
      "Ask about apprehension, pain or a sense of giving way; stop at symptom onset."
    ],
    "positive": "Familiar anterior hip pain or apprehension/instability sensation.",
    "meaning": "May support hip microinstability in selected patients; requires specialist context.",
    "caution": "Do not perform forcefully or in acute injury, suspected dislocation or marked irritability."
  },
  "Prone Hip Instability Test": {
    "purpose": "Assesses hip symptom response in prone with the hip extended and externally rotated; terminology/protocol varies.",
    "patient": "Prone with pelvis supported and tested hip near neutral extension.",
    "therapist": "Stand beside the patient and support the lower leg/ankle.",
    "steps": [
      "Gently position the hip in extension and external rotation as described by the standardized method used.",
      "Ask about familiar anterior hip pain or apprehension and compare with neutral position."
    ],
    "positive": "Reproduction of familiar instability-related pain/apprehension.",
    "meaning": "Evidence and naming of this maneuver vary; verify the exact protocol before clinical use.",
    "caution": "Avoid end-range stress and do not perform after acute trauma or suspected instability."
  },
  "HEER Test": {
    "purpose": "Assesses anterior hip microinstability using hip extension, external rotation and abduction.",
    "patient": "Supine near edge of plinth with tested leg supported.",
    "therapist": "Stand beside the tested hip and control the thigh and lower leg.",
    "steps": [
      "Guide the hip into extension, external rotation and abduction slowly.",
      "Ask whether familiar anterior hip pain or apprehension occurs."
    ],
    "positive": "Reproduction of familiar anterior hip pain/apprehension.",
    "meaning": "May support hip microinstability when combined with history and other findings.",
    "caution": "Avoid forceful end-range movement, especially with acute injury or severe pain."
  },
  "Patellar-Pubic Percussion Test": {
    "purpose": "A described screening maneuver for possible hip fracture; it is not a substitute for imaging or urgent assessment.",
    "patient": "Supine with legs relaxed and pelvis supported.",
    "therapist": "Perform only if trained; use a reflex hammer and compare sides using a standardized protocol.",
    "steps": [
      "Apply a gentle tap over the patella and listen/feel for transmitted sound at the pubic symphysis as taught in the reference protocol.",
      "Do not repeat forcefully; interpret only with trauma history, pain and inability to bear weight."
    ],
    "positive": "An altered or absent transmitted sound may be considered suspicious in the described method but has limited standalone reliability.",
    "meaning": "If fracture is suspected, arrange urgent medical assessment and imaging regardless of this test.",
    "caution": "Do not perform provocative percussion where fracture is suspected if it may increase pain; prioritize referral."
  }
};
for (const t of tests) { if (t.region === "Hip" && hipProtocols[t.name]) Object.assign(t, hipProtocols[t.name], {catalogOnly:false}); }

const regions = ["All", ...Array.from(new Set(tests.map(t=>t.region)))];

type PositionGuide = {label:string;status:string;patient:string;therapist:string;steps:string[]};
const neuroPositions: Record<string,PositionGuide[]> = {
  "Upper Limb Neurodynamic Test 1 (ULNT1 — Median Bias)": [
    {label:"Lying on back (supine)",status:"Commonly taught standard",patient:"Lie supine with head supported, shoulder near the plinth edge and the tested arm relaxed.",therapist:"Stand beside the tested shoulder. Stabilize the shoulder girdle without force; use your other hand to support the forearm, wrist and fingers. Adjust your grip as the sequence progresses.",steps:["Gently stabilize the shoulder girdle and abduct the arm as tolerated.","Externally rotate the shoulder and supinate the forearm.","Extend wrist and fingers, then gradually extend the elbow while monitoring symptoms.","Compare cervical side-bending toward and away from the tested arm as structural differentiation."]},
    {label:"Sitting upright",status:"Modified alternative; not interchangeable with supine norms",patient:"Sit supported with feet flat and trunk upright, keeping the neck relaxed and tested arm free to move.",therapist:"Stand beside or slightly behind the patient; support the shoulder and arm to prevent unwanted trunk or scapular movement.",steps:["Establish baseline symptoms and gently position the shoulder in abduction and external rotation.","Supinate the forearm and extend wrist and fingers.","Progress elbow extension within comfort.","Use gentle neck side-bending to see whether familiar symptoms change."]}
  ],
  "Upper Limb Neurodynamic Test 2A (ULNT2A — Median Bias)": [
    {label:"Lying on back (supine)",status:"Commonly taught standard",patient:"Lie supine close enough to the table edge for the tested arm to move comfortably; support the head.",therapist:"Stand at the tested side, one hand controlling the shoulder girdle and the other supporting the forearm or wrist.",steps:["Gently stabilize/depress the shoulder girdle as tolerated.","Extend the elbow, externally rotate the shoulder and supinate the forearm.","Extend wrist and fingers.","Gradually abduct the shoulder, then compare symptoms with gentle neck side-bending."]},
    {label:"Sitting upright",status:"Modified alternative",patient:"Sit upright with feet supported and tested arm relaxed by the side.",therapist:"Stand alongside, maintaining control of the shoulder and distal arm without traction.",steps:["Record baseline symptoms and stabilize the shoulder girdle.","Extend the elbow and gradually externally rotate the shoulder with forearm supination.","Extend wrist and fingers.","Progress shoulder abduction and use neck movement for differentiation."]}
  ],
  "Upper Limb Neurodynamic Test 2B (ULNT2B — Radial Bias)": [
    {label:"Lying on back (supine)",status:"Commonly taught standard",patient:"Lie supine with head supported and the tested arm close to the table edge.",therapist:"Stand at the tested side; control the shoulder girdle and guide the elbow, forearm and wrist.",steps:["Gently stabilize/depress the shoulder girdle.","Extend the elbow and internally rotate the shoulder.","Pronate the forearm and flex wrist, fingers and thumb with ulnar deviation as tolerated.","Gradually abduct the shoulder; use gentle cervical side-bending to differentiate symptoms."]},
    {label:"Sitting upright",status:"Modified alternative",patient:"Sit with feet supported and trunk upright, tested arm relaxed.",therapist:"Stand at the side, supporting the arm and avoiding excessive shoulder traction.",steps:["Stabilize the shoulder and extend the elbow.","Internally rotate the shoulder and pronate the forearm.","Gently flex the wrist and fingers with ulnar deviation.","Add tolerated shoulder abduction and gentle cervical differentiation."]}
  ],
  "Upper Limb Neurodynamic Test 3 (ULNT3 — Ulnar Bias)": [
    {label:"Lying on back (supine)",status:"Commonly taught standard",patient:"Lie supine with head and arm supported, shoulder close to the table edge.",therapist:"Stand beside the tested shoulder, supporting the elbow and hand while guiding shoulder rotation.",steps:["Extend the wrist and fingers as tolerated.","Flex the elbow and externally rotate the shoulder.","Gradually abduct the shoulder, bringing the hand toward the side of the face without forcing it.","Use gentle cervical side-bending to assess change in familiar symptoms."]},
    {label:"Sitting upright",status:"Modified alternative",patient:"Sit upright with feet supported and tested arm initially resting by the side.",therapist:"Stand beside the patient and support the forearm, wrist and shoulder.",steps:["Position the wrist and fingers in extension.","Gradually flex the elbow and externally rotate the shoulder.","Abduct the shoulder within tolerance, approaching the hand toward the ear.","Compare symptom response with gentle neck side-bending."]}
  ],
  "Slump Test": [
    {label:"Sitting at the plinth edge",status:"Standard seated test",patient:"Sit near the edge of the plinth, thighs supported, feet able to move freely and hands comfortably behind the back if possible.",therapist:"Stand alongside to guard balance, observe spine and leg movement, and guide the sequence without pressing forcefully on the neck.",steps:["Record baseline symptoms and ask the patient to slump through thoracic and lumbar spine.","Add gentle cervical flexion.","Extend one knee, then dorsiflex the ankle within tolerance.","Release cervical flexion or ankle dorsiflexion to see whether familiar leg symptoms change."]},
    {label:"Lying on back (supine)",status:"Related assessment: straight leg raise, not a supine Slump Test",patient:"Lie supine with pelvis level and legs relaxed.",therapist:"Stand beside the leg being assessed and support the heel and knee.",steps:["Use the separate Straight Leg Raise with Structural Differentiation guide.","Raise the straight leg slowly and note symptom location.","Use ankle movement to assess symptom change.","Do not label this procedure a lying Slump Test."]}
  ],
  "Straight Leg Raise with Structural Differentiation": [
    {label:"Lying on back (supine)",status:"Standard position",patient:"Lie supine with both legs relaxed, pelvis neutral and head supported.",therapist:"Stand beside the tested leg, supporting the heel and keeping the knee comfortably extended.",steps:["Raise the straight leg slowly by flexing the hip.","Record angle and distribution of familiar symptoms.","Hold the hip position steady and gently add or release ankle dorsiflexion.","Compare both sides and distinguish neural symptoms from hamstring stretch."]},
    {label:"Sitting upright",status:"Related seated knee-extension screen; not standard SLR",patient:"Sit upright with hips flexed and feet supported initially.",therapist:"Stand or sit beside the patient and observe posture, knee extension and ankle movement.",steps:["Use the separate Seated Knee Extension Neurodynamic Screen guide.","Extend the knee gently within tolerance.","Add or ease ankle dorsiflexion to assess symptom change.","Document this as a seated screen rather than a supine SLR."]}
  ],
  "Crossed Straight Leg Raise": [
    {label:"Lying on back (supine)",status:"Standard position",patient:"Lie supine with both legs relaxed; identify the more symptomatic side first.",therapist:"Stand beside the less symptomatic leg, supporting the heel and knee.",steps:["Raise the less symptomatic leg with the knee extended.","Ask whether familiar radiating symptoms occur in the opposite, symptomatic leg.","Record symptom distribution and the approximate hip angle.","Stop at symptom reproduction; do not force additional range."]}
  ],
  "Prone Knee Bend / Femoral Nerve Stretch": [
    {label:"Lying face down (prone)",status:"Commonly taught standard",patient:"Lie prone with pelvis supported and a small abdominal pillow if needed for comfort.",therapist:"Stand beside the tested leg, supporting the ankle while monitoring the pelvis and lumbar spine.",steps:["Gently flex the knee toward the buttock.","Observe whether familiar anterior-thigh symptoms occur, distinct from quadriceps stretch.","If appropriate, add a small amount of hip extension without forcing lumbar extension.","Ease the position and document symptom change and side-to-side differences."]},
    {label:"Side-lying",status:"Modified alternative when prone is unsuitable",patient:"Lie on the side with the tested leg uppermost; support the head and trunk and flex the lower hip and knee for stability.",therapist:"Stand behind or beside the patient; stabilize the pelvis with one hand and support the upper leg at the knee or ankle with the other.",steps:["Keep the pelvis stable and gently extend the upper hip only as tolerated.","Gradually flex the upper knee while observing familiar anterior-thigh symptoms.","Ease knee flexion or hip extension to assess symptom change.","Document this as a modified femoral nerve bias assessment, not the standard prone test."]}
  ],
  "Seated Knee Extension Neurodynamic Screen": [
    {label:"Sitting upright",status:"Standard position for this screen",patient:"Sit on a supported plinth or chair with hips and knees flexed and feet initially supported.",therapist:"Stand or sit beside the patient to observe knee movement and guard balance.",steps:["Record baseline symptoms with an upright trunk.","Extend one knee slowly.","Add or release ankle dorsiflexion if appropriate.","Compare symptom location and response on both sides."]},
    {label:"Lying on back (supine)",status:"Related assessment: straight leg raise, not seated knee extension",patient:"Lie supine with legs relaxed.",therapist:"Stand beside the tested leg and support the heel and knee.",steps:["Use the separate Straight Leg Raise guide for supine neural assessment.","Raise the leg with knee extended and monitor symptoms.","Use ankle movement as a structural differentiator.","Document as SLR rather than seated knee extension."]}
  ]
};
function NeurodynamicPositions({name}:{name:string}) {
  const positions=neuroPositions[name]||[];
  return <section className="space-y-4">
    <div className="rounded-xl border bg-secondary/40 p-4">
      <h3 className="text-base font-bold">Patient and physiotherapist positions</h3>
      <p className="mt-1 text-sm text-muted-foreground">Choose the clinically appropriate position. Standard procedures and modified or related assessments are identified separately; they are not automatically equivalent.</p>
    </div>
    {positions.map((position,i)=><div key={i} className="rounded-xl border p-4 sm:p-5">
      <div className="mb-4"><h4 className="text-base font-bold text-foreground">{position.label}</h4><p className="mt-1 text-xs font-semibold text-primary">{position.status}</p></div>
      <div className="space-y-3">
        <div><h5 className="font-semibold">Patient position</h5><p className="mt-1">{position.patient}</p></div>
        <div><h5 className="font-semibold">Physiotherapist position and hand placement</h5><p className="mt-1">{position.therapist}</p></div>
        <div><h5 className="font-semibold">Step-by-step procedure</h5><ol className="mt-2 list-outside list-decimal space-y-2 pl-5">{position.steps.map((step,j)=><li key={j}>{step}</li>)}</ol></div>
      </div>
    </div>)}
  </section>;
}

type MuscleMovement = {region:string;movement:string;muscles:string;position:string;resistance:string};
const muscleMovements:MuscleMovement[] = [
 {region:"Shoulder",movement:"Flexion",muscles:"Anterior deltoid, coracobrachialis",position:"Sitting; raise straight arm forward against gravity.",resistance:"Apply downward resistance at distal humerus."},
 {region:"Shoulder",movement:"Abduction",muscles:"Middle deltoid, supraspinatus",position:"Sitting; abduct arm to about 90°.",resistance:"Apply downward resistance above the elbow."},
 {region:"Shoulder",movement:"External rotation",muscles:"Infraspinatus, teres minor",position:"Sitting; elbow at side flexed 90°, rotate forearm outward.",resistance:"Apply inward resistance at distal forearm."},
 {region:"Shoulder",movement:"Internal rotation",muscles:"Subscapularis, pectoralis major, latissimus dorsi",position:"Sitting; elbow at side flexed 90°, rotate forearm inward.",resistance:"Apply outward resistance at distal forearm."},
 {region:"Elbow",movement:"Flexion",muscles:"Biceps brachii, brachialis, brachioradialis",position:"Sitting; bend elbow, with forearm supinated for biceps emphasis.",resistance:"Apply extension resistance at distal forearm."},
 {region:"Elbow",movement:"Extension",muscles:"Triceps brachii",position:"Prone or sitting; straighten elbow.",resistance:"Apply flexion resistance at distal forearm."},
 {region:"Forearm",movement:"Supination / pronation",muscles:"Supinator and biceps / pronator teres and quadratus",position:"Elbow flexed 90°; rotate palm upward or downward.",resistance:"Resist rotation near distal forearm, avoiding wrist strain."},
 {region:"Wrist & Hand",movement:"Wrist extension / flexion",muscles:"Wrist extensors / flexor carpi radialis and ulnaris",position:"Forearm supported; lift or bend wrist.",resistance:"Resist over metacarpals while stabilizing forearm."},
 {region:"Wrist & Hand",movement:"Finger abduction",muscles:"Dorsal interossei",position:"Hand supported; spread fingers apart.",resistance:"Apply gentle adduction force to individual fingers."},
 {region:"Hip",movement:"Flexion",muscles:"Iliopsoas, rectus femoris",position:"Sitting; lift thigh toward chest.",resistance:"Apply downward resistance over distal thigh."},
 {region:"Hip",movement:"Extension",muscles:"Gluteus maximus, hamstrings",position:"Prone; extend hip without excessive lumbar extension.",resistance:"Apply downward resistance over distal posterior thigh."},
 {region:"Hip",movement:"Abduction",muscles:"Gluteus medius and minimus",position:"Side-lying; raise upper leg without hip rotation.",resistance:"Apply downward resistance above lateral knee."},
 {region:"Hip",movement:"Adduction",muscles:"Adductor longus, brevis and magnus",position:"Side-lying; lift lower leg toward upper leg.",resistance:"Apply downward resistance above medial knee."},
 {region:"Knee",movement:"Extension",muscles:"Quadriceps femoris",position:"Sitting; straighten knee.",resistance:"Apply knee-flexion resistance above ankle."},
 {region:"Knee",movement:"Flexion",muscles:"Hamstrings",position:"Prone; bend knee.",resistance:"Apply knee-extension resistance above ankle."},
 {region:"Ankle & Foot",movement:"Dorsiflexion",muscles:"Tibialis anterior",position:"Sitting; pull foot upward with slight inversion.",resistance:"Apply plantarflexion/eversion force over dorsomedial foot."},
 {region:"Ankle & Foot",movement:"Plantarflexion",muscles:"Gastrocnemius and soleus",position:"Standing heel raises with support; knee straight and bent as appropriate.",resistance:"Use controlled body-weight heel raises; document repetitions and quality."},
 {region:"Ankle & Foot",movement:"Inversion",muscles:"Tibialis posterior",position:"Sitting; turn sole inward with slight plantarflexion.",resistance:"Apply eversion force at medial forefoot."},
 {region:"Ankle & Foot",movement:"Eversion",muscles:"Fibularis longus and brevis",position:"Sitting; turn sole outward.",resistance:"Apply inversion force at lateral forefoot."},
 {region:"Ankle & Foot",movement:"Great toe extension",muscles:"Extensor hallucis longus",position:"Foot supported; lift great toe.",resistance:"Apply gentle downward resistance to great toe."},
];

const regionClinicalGuidance: Record<string,string> = {
  "Shoulder": "Before provocative shoulder tests, screen cervical referral, trauma, instability and red flags. Compare active and passive range, strength and symptom response. For resisted tests, apply gradual force and distinguish pain inhibition from true weakness. No single special test confirms a rotator-cuff or biceps diagnosis.",
  "Elbow": "Inspect swelling, deformity and carrying angle, then assess cervical contribution, elbow/wrist range and resisted loading. Palpate the relevant tendon or ligament and reproduce symptoms with controlled force. Record exact pain location and compare sides; avoid stress testing suspected fracture or acute dislocation.",
  "Wrist": "Document symptom distribution, sensory change, grip/pinch function and neck contribution. Provocation tests should reproduce the patient's familiar symptoms, not merely discomfort from an awkward position. Record onset time and which digits are affected; correlate with motor and sensory findings.",
  "Wrist & Hand": "Assess skin, swelling, deformity, circulation, sensation and active motion before stressing small joints or tendons. Stabilize adjacent segments and use low force. Record the exact digit/joint, movement, pain location and functional limitation. Protect recent fractures, tendon repairs and post-operative precautions.",
  "Forearm": "Differentiate local muscle/tendon pain from referred cervical or peripheral nerve symptoms. Stabilize the elbow and wrist so resistance is applied to the intended movement. Compare sides and document strength, pain and sensory findings; do not load an acute tear.",
  "Hip": "Screen weight-bearing ability, trauma, lumbar referral and red flags before hip provocation. Stabilize the pelvis to avoid substituting lumbar or pelvic movement. Record groin, lateral or posterior pain separately; these locations suggest different structures but are not diagnostic. Use gentle range and stop with sharp pain or apprehension.",
  "Knee": "Inspect effusion, deformity, gait and weight-bearing tolerance before ligament or meniscal maneuvers. Stabilize the femur and control tibial rotation; avoid forceful end-range stress in an acutely swollen or locked knee. Record joint-line location, endpoint, side-to-side difference and functional effect. Consider fracture screening after trauma.",
  "Ankle & Foot": "Check mechanism, swelling, bruising, deformity, skin, distal circulation/sensation and ability to bear weight first. Apply gentle stress only after considering fracture and syndesmotic injury. Document the precise pain site, laxity/endpoint and gait tolerance. Follow validated ankle/foot fracture-screening and referral pathways.",
  "Lumbar": "Screen for cauda equina symptoms, progressive neurological deficit, serious pathology and other red flags before mechanical or neurodynamic testing. Record pain distribution, myotomes, dermatomes, reflexes and neural symptoms. Differentiate familiar radiating pain from normal hamstring stretch; no single maneuver establishes disc pathology.",
  "Cervical": "Screen trauma, cervical myelopathy, vascular/neurological red flags and severe irritability before provocative testing. Record neck and arm symptoms separately and perform an appropriate neurological screen. Do not apply forceful compression or end-range positioning; stop if neurological symptoms intensify.",
  "Neurodynamic": "Use a standardized sequence and increase neural loading gradually. A meaningful positive response should reproduce familiar symptoms and change with structural differentiation; stretch sensation alone is insufficient. Record range, symptom distribution, side-to-side difference and response after releasing the sensitizing component. Avoid aggressive or sustained tension.",
  "Balance": "Standardize surface, footwear, vision, assistive devices and test duration. Guard closely, particularly when vision is removed or the base of support is narrowed. Record time, sway, stepping, assistance and symptoms. Use the exact scoring instructions and population-specific reference values for standardized scales.",
  "Coordination": "Demonstrate the task and confirm comprehension. Observe accuracy, speed, rhythm, tremor and movement decomposition on both sides. Distinguish incoordination from weakness, pain, sensory loss, visual impairment or cognitive/language barriers; interpret with the full neurological examination.",
  "Functional Performance": "Use a consistent chair, walkway, course length, footwear, walking aid and instructions at reassessment. Record the raw time/distance/speed, assistance, rests and symptoms. Guard for falls and monitor exertional symptoms; apply reference values only for the relevant population and protocol.",
  "Gait & Posture": "Describe observable movement and alignment without assuming it causes pain. Observe from multiple views and during more than one pass when safe. Record cadence, step length, base, foot clearance, symmetry, trunk/pelvic strategy and assistive-device use; connect observations to targeted strength, range, sensory and functional findings.",
  "Vital Signs": "Record units, body position, rest period, device and repeat readings when unexpected. Interpret values with baseline, diagnosis, medications and symptoms. Follow local escalation criteria; defer exertion and seek urgent medical assessment for concerning symptoms or unstable observations."
};

function Page() {
  const [region,setRegion]=useState("All");
  const [opened,setOpened]=useState<string|null>(null);
  const [muscleRegion,setMuscleRegion]=useState("All");
  const [openedMuscle,setOpenedMuscle]=useState<string|null>(null);
  const list=tests.filter(t=>region==="All"||t.region===region);
  return <>
    <PageHeader eyebrow="Clinical skills library" title="Physiotherapy Special Tests" desc="Explore physiotherapy-specific orthopaedic and neurodynamic special tests with positioning, procedure, findings and safety precautions." />
    <Container>
      <h2 className="mb-4 text-xl font-bold">Physiotherapy special-test guides</h2>
      <div className="mb-7 flex flex-wrap gap-2">{regions.map(x=><button key={x} type="button" onClick={()=>{setRegion(x);setOpened(null)}} className={`rounded-full px-4 py-2 text-sm font-medium ${region===x?"bg-primary text-primary-foreground":"bg-secondary text-secondary-foreground hover:bg-primary-soft"}`}>{x}</button>)}</div>
      <div className="grid gap-4 md:grid-cols-2">{list.map(t=><Card key={t.name} className="!rounded-xl">
        <div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-bold">{t.name}</h2><p className="mt-1 text-sm text-muted-foreground">{t.purpose}</p></div><Tag>{t.region}</Tag></div>
        <button type="button" aria-expanded={opened===t.name} onClick={()=>setOpened(opened===t.name?null:t.name)} className="mt-5 w-full rounded-lg bg-primary px-4 py-3 text-left text-sm font-semibold text-primary-foreground">{opened===t.name?"− Close detailed guide":"+ Open detailed guide"}</button>
        {opened===t.name&&<div className="mt-5 space-y-4 text-sm leading-6">
          {t.catalogOnly && <div className="rounded-lg border border-warning/30 bg-warning-soft p-3"><h3 className="font-bold">Protocol verification required</h3><p>This test is included in the expanded catalogue. Its full standardized technique, patient and therapist hand placement, interpretation and evidence references are being reviewed before publication. Do not use this summary as a clinical protocol.</p></div>}
          {!t.catalogOnly && <>
          {t.region === "Neurodynamic" && <NeurodynamicPositions name={t.name}/>}
          {t.region !== "Neurodynamic" && <div><h3 className="font-bold text-primary">Patient position</h3><p>{t.patient}</p></div>}
          {t.region !== "Neurodynamic" && <div><h3 className="font-bold text-primary">Physiotherapist position and hand placement</h3><p>{t.therapist}</p></div>}
          {t.region !== "Neurodynamic" && <div><h3 className="font-bold text-primary">Step-by-step procedure</h3><ol className="mt-2 list-inside list-decimal space-y-2">{t.steps.map((s,i)=><li key={i}>{s}</li>)}</ol></div>}
          <div><h3 className="font-bold text-primary">Positive finding</h3><p>{t.positive}</p></div>
          <div><h3 className="font-bold text-primary">Clinical interpretation</h3><p>{t.meaning}</p></div>
          <div className="rounded-lg border border-warning/30 bg-warning-soft p-3"><h3 className="font-bold">Safety / precautions</h3><p>{t.caution}</p></div>
          <div className="rounded-lg border bg-muted/40 p-3"><h3 className="font-semibold text-primary">Clinical application and documentation</h3><p className="mt-1">{regionClinicalGuidance[t.region] || "Use a standardized, gentle technique; document baseline findings, exact symptom location, side-to-side differences, response to testing and relevant precautions. Interpret the result with the full history and examination rather than in isolation."}</p></div>
          {t.region === "Shoulder" && <p className="text-xs text-muted-foreground">Clinical references: <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6044121/" target="_blank" rel="noreferrer">Comprehensive Examination of the Athlete’s Shoulder</a>; <a className="underline" href="https://www.ncbi.nlm.nih.gov/books/NBK538309/" target="_blank" rel="noreferrer">Comprehensive Shoulder Evaluation Strategies</a>; <a className="underline" href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/approach-to-the-patient-with-joint-symptoms/evaluation-of-the-shoulder" target="_blank" rel="noreferrer">Merck Manual: Evaluation of the Shoulder</a>.</p>}
          </>}
        </div>}
      </Card>)}</div>
      <section className="mt-12 border-t pt-8"><h2 className="text-2xl font-bold">Muscle Movement & Manual Muscle Testing (MSK)</h2><p className="mt-2 text-sm text-muted-foreground">Regional upper- and lower-limb muscle testing is part of the DPT kinesiology curriculum. These practical examples describe movement, prime movers, patient position and safe resistance. They are not diagnostic special tests.</p><div className="my-5 flex flex-wrap gap-2">{["All",...Array.from(new Set(muscleMovements.map(m=>m.region)))].map(r=><button key={r} type="button" onClick={()=>{setMuscleRegion(r);setOpenedMuscle(null)}} className={`rounded-full px-4 py-2 text-sm font-medium ${muscleRegion===r?"bg-primary text-primary-foreground":"bg-secondary hover:bg-primary-soft"}`}>{r}</button>)}</div><div className="grid gap-3 md:grid-cols-2">{muscleMovements.filter(m=>muscleRegion==="All"||m.region===muscleRegion).map(m=><Card key={m.region+m.movement} className="!rounded-xl"><h3 className="font-bold">{m.movement}</h3><p className="mt-1 text-xs text-muted-foreground">{m.region}</p><p className="mt-2 text-sm"><strong>Primary muscles:</strong> {m.muscles}</p><button type="button" className="mt-3 text-sm font-semibold text-primary" aria-expanded={openedMuscle===m.region+m.movement} onClick={()=>setOpenedMuscle(openedMuscle===m.region+m.movement?null:m.region+m.movement)}>{openedMuscle===m.region+m.movement?"− Hide testing method":"+ View testing method"}</button>{openedMuscle===m.region+m.movement&&<div className="mt-3 space-y-2 text-sm"><p><strong>Patient movement:</strong> {m.position}</p><p><strong>Resistance:</strong> {m.resistance}</p><p className="text-muted-foreground">Use standardized MMT grading (0–5) as appropriate; consider pain, precautions and compensations. Test under clinical supervision.</p></div>}</Card>)}</div></section>
      <p className="mt-7 text-sm text-muted-foreground">Educational overview only. Practice clinical tests under qualified supervision; no single special test establishes a diagnosis.</p>
      <div className="mt-7"><Disclaimer/></div>
    </Container>
  </>;
}
