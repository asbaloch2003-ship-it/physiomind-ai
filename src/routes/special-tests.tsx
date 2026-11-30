import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, Container, Disclaimer, PageHeader, Tag, meta } from "@/components/site";

export const Route = createFileRoute("/special-tests")({
  head: () => meta("Physiotherapy Special Tests", "Interactive clinical test guides with patient and therapist positioning, steps, findings, and clear written instructions."),
  component: Page,
});

type Test = {name:string;region:string;purpose:string;patient:string;therapist:string;steps:string[];positive:string;meaning:string;caution:string;catalogOnly?:boolean};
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
  {name:"Resting Vital Signs",region:"Vital Signs",purpose:"Establish baseline physiological status before exercise or functional testing when clinically indicated.",patient:"Rest seated or supine in a quiet environment; use correctly sized blood-pressure cuff and validated equipment.",therapist:"Clinician trained in vital-sign measurement; position equipment correctly and explain the procedure.",steps:["Allow a quiet rest period and ask about relevant symptoms or recent exertion.","Measure pulse rate/rhythm, blood pressure, respiratory rate and oxygen saturation as indicated.","Repeat unexpected readings after checking technique and equipment.","Document position, device, values, symptoms and relevant context."],positive:"Values outside expected or patient-specific ranges, concerning trends or symptoms require clinical interpretation and may require medical review.",meaning:"Helps assess safety for activity; interpret using current guidelines, baseline and clinical context rather than a single isolated value.",caution:"Follow local escalation protocols; defer exercise and seek urgent assessment for concerning symptoms or unstable observations."}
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
          </>}
        </div>}
      </Card>)}</div>
      <section className="mt-12 border-t pt-8"><h2 className="text-2xl font-bold">Muscle Movement & Manual Muscle Testing (MSK)</h2><p className="mt-2 text-sm text-muted-foreground">Regional upper- and lower-limb muscle testing is part of the DPT kinesiology curriculum. These practical examples describe movement, prime movers, patient position and safe resistance. They are not diagnostic special tests.</p><div className="my-5 flex flex-wrap gap-2">{["All",...Array.from(new Set(muscleMovements.map(m=>m.region)))].map(r=><button key={r} type="button" onClick={()=>{setMuscleRegion(r);setOpenedMuscle(null)}} className={`rounded-full px-4 py-2 text-sm font-medium ${muscleRegion===r?"bg-primary text-primary-foreground":"bg-secondary hover:bg-primary-soft"}`}>{r}</button>)}</div><div className="grid gap-3 md:grid-cols-2">{muscleMovements.filter(m=>muscleRegion==="All"||m.region===muscleRegion).map(m=><Card key={m.region+m.movement} className="!rounded-xl"><h3 className="font-bold">{m.movement}</h3><p className="mt-1 text-xs text-muted-foreground">{m.region}</p><p className="mt-2 text-sm"><strong>Primary muscles:</strong> {m.muscles}</p><button type="button" className="mt-3 text-sm font-semibold text-primary" aria-expanded={openedMuscle===m.region+m.movement} onClick={()=>setOpenedMuscle(openedMuscle===m.region+m.movement?null:m.region+m.movement)}>{openedMuscle===m.region+m.movement?"− Hide testing method":"+ View testing method"}</button>{openedMuscle===m.region+m.movement&&<div className="mt-3 space-y-2 text-sm"><p><strong>Patient movement:</strong> {m.position}</p><p><strong>Resistance:</strong> {m.resistance}</p><p className="text-muted-foreground">Use standardized MMT grading (0–5) as appropriate; consider pain, precautions and compensations. Test under clinical supervision.</p></div>}</Card>)}</div></section>
      <p className="mt-7 text-sm text-muted-foreground">Educational overview only. Practice clinical tests under qualified supervision; no single special test establishes a diagnosis.</p>
      <div className="mt-7"><Disclaimer/></div>
    </Container>
  </>;
}
