import type { CourseCheatingCode, CourseId } from "@/types/mphil";
import { CHEATING_CODES } from "@/data/cheating_codes";

const EP705_TO_708_EN: Record<"ep705" | "ep706" | "ep707" | "ep708", CourseCheatingCode> = {
  "ep705": {
    "courseId": "ep705",
    "headline": "EP 705: Sankhya and Yoga Philosophy — Exam Cheat Sheet",
    "subheadline": "Secret formulas to memorize the 25 and 26 principles (Tattvas), Satkaryavada, Three Gunas, Eightfold Yoga, and Kaivalya distinctions in 1 minute",
    "examStrategyNote": "In every Sankhya-Yoga answer, placing one core principle—either 'Prakriti–Purusha Dualism' or 'Cessation of Mental Modifications (Chitta-Vritti-Nirodha)'—first and quoting a Karika or Sutra immediately earns high marks from examiners.",
    "acronyms": [
      {
        "code": "P–M–A–5–11–5–P (+1)",
        "title": "25 Sankhya Principles (+ 1 Ishvara in Yoga = 26)",
        "expansion": "1 Primordial Nature (Prakriti) + 1 Intellect (Mahat / Buddhi) + 1 Ego-principle (Ahamkara) + 5 Subtle Elements (Tanmatras: sound, touch, form, taste, smell) + 11 Sense and Motor Faculties (5 organs of perception + 5 organs of action + 1 mind) + 5 Gross Elements (Mahabhutas: ether, air, fire, water, earth) + 1 Pure Consciousness (Purusha) = 25 (in Yoga, + 1 Supreme Lord [Ishvara] = 26)."
      },
      {
        "code": "A–U–S–Sh–K",
        "title": "5 Proofs of Pre-existent Effect / Satkaryavada (Sankhya Karika 9)",
        "expansion": "Asadakaranat (what is non-existent cannot be produced), Upadanagrahanat (a specific material cause is required), Sarvasambhavabhavat (everything cannot arise from everything), Shaktasya Shakyakaranat (only a potent cause produces its specific effect), and Karanabhavat (the effect shares the same essence as the cause)."
      },
      {
        "code": "S–R–T (L–A–D)",
        "title": "Nature Code of the Three Gunas (Triguna)",
        "expansion": "Sattva = Light and illuminating (pleasure); Rajas = Stimulating and active/mobile (pain); Tamas = Heavy and veiling (delusion/laziness). All three work together like oil, wick, and fire in a lamp (Pradipavat)."
      },
      {
        "code": "K–M–V–E–N",
        "title": "5 Planes of Mind in Yoga (Chitta-Bhumi)",
        "expansion": "Kshipta (restless/Rajasic), Mudha (dull/Tamasic), Vikshipta (occasionally steady—Yoga does not occur in these first 3!), Ekagra (one-pointed: Cognitive Concentration / Samprajnata Yoga), and Niruddha (completely restrained: Supra-cognitive / Supreme Samadhi)."
      },
      {
        "code": "A–A–R–D–A",
        "title": "5 Afflictions / Root Causes of Suffering (Pancha-Klesha)",
        "expansion": "Avidya (ignorance, the 'breeding ground' or field of the other 4 afflictions), Asmita (egoism—identifying the intellect with Purusha), Raga (attachment to pleasure), Dvesha (aversion to pain), and Abhinivesha (fear of death—persisting even in the wise!)."
      },
      {
        "code": "Y–N–A–P–P | D–D–S",
        "title": "Eightfold Yoga (5 External + 3 Internal / Samyama)",
        "expansion": "5 Restraints / Yama (non-violence, truthfulness, non-stealing, celibacy, non-possessiveness) + 5 Observances / Niyama (purity, contentment, austerity, self-study, surrender to Ishvara) + Posture (Asana) + Breath Control (Pranayama) + Sense Withdrawal (Pratyahara) [External limbs]; Concentration (Dharana) + Meditation (Dhyana) + Absorption (Samadhi) = Integrated Restraint / Samyama [Internal limbs]."
      }
    ],
    "numberMatrix": [
      {
        "number": "3",
        "category": "Threefold Suffering / Means of Knowledge / Internal Organ",
        "breakdown": "3 Kinds of Suffering (Adhyatmika [intrinsic], Adhibhautika [extrinsic], Adhidaivika [supernatural]); 3 Means of Valid Knowledge / Pramanas (Perception [Pratyaksha/Drishta], Inference [Anumana], Verbal Testimony [Shabda/Aptavachana]); 3 Internal Organs / Antahkarana (Buddhi, Ahamkara, Manas); 3 Creation-cause factors (Prakriti, Purusha, and their Blind-and-Lame union [Andha-Panguvat Samyoga])."
      },
      {
        "number": "5",
        "category": "Satkaryavada / Mental Modifications / Afflictions / Prana / Yama / Niyama",
        "breakdown": "5 Arguments for Satkaryavada; 5 Mental Modifications / Chitta-Vrittis (Valid Cognition [Pramana], Error [Viparyaya], Verbal Delusion [Vikalpa], Sleep [Nidra], Memory [Smriti]); 5 Afflictions (Kleshas); 5 Proofs for Purusha (Sanghatapararthatvat...); 5 Yamas; 5 Niyamas; 5 Gross Elements (Mahabhutas); 5 Subtle Elements (Tanmatras)."
      },
      {
        "number": "8 / 16",
        "category": "Eightfold Yoga / Eight Dispositions / 16 Pure Evolutes",
        "breakdown": "8 Limbs of Yoga; 8 Dispositions of Intellect (4 Sattvic: virtue, knowledge, detachment, lordship; 4 Tamasic); 16 Pure Effects / Kevala-Vikaras (11 sense and motor faculties + 5 gross elements—no new principle evolves from these!)."
      },
      {
        "number": "25 / 26",
        "category": "Number of Principles: Sankhya vs. Yoga",
        "breakdown": "Sankhya = 25 principles (Atheistic / Nirishvara Sankhya); Yoga = 26 principles (Sankhya's 25 + Special Purusha 'Ishvara' = Theistic / Seshvara Sankhya)."
      }
    ],
    "twinTraps": [
      {
        "pairTitle": "Pre-existent Effect (Satkaryavada) vs. New Creation (Arambhavada / Asatkaryavada)",
        "leftSchool": "Sankhya (Transformation of Nature / Prakriti-Parinamavada)",
        "rightSchool": "Nyaya-Vaisheshika (Non-pre-existent Effect / Asatkaryavada)",
        "confusionTrap": "Do not confuse the two on the question of where the effect existed before its production!",
        "memoryRule": "Sankhya = Oil was already unmanifest inside the sesame seed ('Sat Karyam' — pre-existent effect). Nyaya = The pot did not exist at all in the clay beforehand ('Asat' — non-existent prior to production)."
      },
      {
        "pairTitle": "Sankhya Liberation (Kaivalya) vs. Yoga Liberation (Kaivalya)",
        "leftSchool": "Sankhya (Knowledge-dominant)",
        "rightSchool": "Yoga (Practice / Samadhi-dominant)",
        "confusionTrap": "Both accept the separation of Prakriti and Purusha as Kaivalya, but the primary means differ!",
        "memoryRule": "Sankhya = Discriminative Knowledge (Viveka-Jnana / contemplation of principles alone); Yoga = Eightfold Yoga + Surrender to Ishvara + Cessation of Mental Modifications (practical discipline)."
      },
      {
        "pairTitle": "Primordial Nature (Prakriti) vs. Pure Consciousness (Purusha) — 4-Word Memory Code",
        "leftSchool": "Prakriti (Unmanifest / Non-conscious)",
        "rightSchool": "Purusha (Knower / Conscious)",
        "confusionTrap": "Which one is single and which is many? Which is the agent and which is the enjoyer?",
        "memoryRule": "Prakriti = 1, insentient (Jada), composed of three Gunas, productive (active). Purusha = many (Purusha-Bahutvam), conscious, beyond the three Gunas, indifferent witness (inactive)!"
      },
      {
        "pairTitle": "Cognitive Concentration (Samprajnata) vs. Supra-cognitive Concentration (Asamprajnata Samadhi)",
        "leftSchool": "Seeded Concentration (Sabija Samadhi / Ekagra Plane)",
        "rightSchool": "Seedless Concentration (Nirbija Samadhi / Niruddha Plane)",
        "confusionTrap": "Does the object of meditation remain or disappear in Seeded (Sabija) Samadhi?",
        "memoryRule": "Samprajnata = The object of meditation remains clear (Seeded: Vitarka, Vichara, Ananda, Asmita); Asamprajnata = All mental modifications become completely void, leaving only latent impressions (Samskaras) -> Liberation (Kaivalya)!"
      }
    ],
    "powerQuotes": [
      {
        "trigger": "Opening any Sankhya answer (Suffering and the Goal of Philosophy)",
        "quote": "दुःखत्रयाभिघातात् जिज्ञासा तदपघातके हेतौ । दृष्टे साऽपार्था चेन्नैकान्तात्यन्ततोऽभावात् ॥",
        "source": "Sankhya Karika 1",
        "impactLine": "Meaning: Struck by threefold suffering, an inquiry arises into the means of removing it; if objected that visible remedies make this pointless, the answer is no, because they lack certainty and finality. Since worldly medicine and wealth do not achieve the 'complete and final' destruction of suffering, philosophical knowledge (Tattvajnana) is indispensable."
      },
      {
        "trigger": "When asked about Satkaryavada or the cause-effect relationship",
        "quote": "असदकरणादुपादानग्रहणात् सर्वसम्भवाभावात् । शक्तस्य शक्यकरणात् कारणभावाच्च सत् कार्यम् ॥",
        "source": "Sankhya Karika 9",
        "impactLine": "Meaning: The effect exists in the cause prior to production because non-being cannot be produced, a specific material cause is required, not everything arises from everything, a potent cause produces only what it can, and the effect shares the nature of the cause. Writing this single Karika automatically yields the explanation of all 5 arguments!"
      },
      {
        "trigger": "Why do Prakriti and Purusha unite, or why does creation occur?",
        "quote": "पुरुषस्य दर्शनार्थं कैवल्यार्थं तथा प्रधानस्य । पङ्ग्वन्धवदुभयोरपि संयोगस्तत्कृतः सर्गः ॥",
        "source": "Sankhya Karika 21",
        "impactLine": "Meaning: Like the union of a lame person and a blind person, the union of Purusha and Prakriti (Pradhana) is for Purusha's vision and Prakriti's liberation-role; from this union creation arises. No Sankhya answer is complete without citing the analogy of the blind (Prakriti) and the lame (Purusha)."
      },
      {
        "trigger": "Definition of Yoga, Ishvara, or opening an Eightfold Yoga answer",
        "quote": "योगश्चित्तवृत्तिनिरोधः ॥ तदा द्रष्टुः स्वरूपेऽवस्थानम् ॥",
        "source": "Patanjala Yoga Sutra 1.2–3",
        "impactLine": "Meaning: Yoga is the cessation of the modifications of the mind-field; then the seer abides in its own true nature. Connect this with Yoga Sutra 1.24 on Ishvara ('Kleshakarmavipakashayairaparamrishtah...' — untouched by afflictions, actions, fruitions, and latent impressions)."
      }
    ],
    "blueprints": [
      {
        "marks": "12 Marks",
        "timeBudget": "28 minutes (2.5–3.5 pages)",
        "steps": [
          "1. Introduction (3–4 lines) starting with a foundational sutra (Sankhya Karika or Yoga Sutra) and word etymology.",
          "2. Classification or ontological analysis (such as the 25-principles table or the 5 arguments for Satkaryavada).",
          "3. Prima facie view vs. final position (Purvapaksha–Uttarapaksha) or comparison between Sankhya–Yoga and Vedanta (the debate between dualism and non-dualism).",
          "4. Hand-drawn diagram (25-principles flowchart or Eightfold Yoga pyramid) and a philosophical conclusion."
        ],
        "diagramTip": "Draw a simple box-diagram in 3 minutes: Prakriti + Purusha -> Mahat -> Ahamkara -> [Sattva: Mind + 10 Faculties | Tamas: 5 Subtle Elements -> 5 Gross Elements]!"
      },
      {
        "marks": "8 Marks (Core)",
        "timeBudget": "18 minutes (1.5–2 pages)",
        "steps": [
          "1. Quote the key Karika/Sutra + give a direct definition.",
          "2. Explain the main divisions or components specified in the syllabus in both bullet points and paragraphs.",
          "3. Include the blind-and-lame, lamp (Pradipavat), or dancer (Nartaki) analogy and a 3-line conclusion."
        ],
        "diagramTip": "Enhance your answer with a small diagram of the Three Gunas (3 segments), Five Afflictions (tree with Avidya as the root), or Five Mental Modifications (boxes)."
      },
      {
        "marks": "8 Marks (Applied)",
        "timeBudget": "18 minutes (Practical / Comparative)",
        "steps": [
          "1. Connect Yoga or Sankhya to a practical problem or contemporary context (such as mental stress, ethical crisis, or social discipline).",
          "2. Show how mental modifications, the five afflictions, Yama-Niyama, or Eightfold Yoga can be applied to modern daily life.",
          "3. Present critical limitations and a balanced conclusion."
        ],
        "diagramTip": "Make a 2-column comparative table: Left: Modern Problem (Stress/Conflict) -> Right: Yogic Solution (Yama–Pranayama–Dhyana)."
      },
      {
        "marks": "2 Marks (Short)",
        "timeBudget": "4 minutes (4–6 lines)",
        "steps": [
          "1. Precise philosophical definition (e.g., 'Tanmatra = subtle element'; 'Abhinivesha = fear of death').",
          "2. Mention one concrete example and the philosophical source (Sankhya Karika / Yoga Sutra)."
        ],
        "diagramTip": "No diagram needed; underline 1 key technical term."
      }
    ],
    "buzzwords": [
      "Theory of Pre-existent Effect (Satkaryavada)",
      "Theory of Transformation of Prakriti (Prakriti-Parinamavada)",
      "Plurality of Selves (Purusha-Bahutva)",
      "Unattached Pure Witness Consciousness (Asanga Chidrupa)",
      "Blind-and-Lame Analogy of Union (Andha-Panguvat Samyoga)",
      "Subtle Elements (Tanmatra)",
      "Cessation of Mental Modifications (Chitta-Vritti-Nirodha)",
      "Ignorance as the Breeding Ground of Afflictions (Avidya-Prasavabhumi)",
      "Devotional Surrender to the Lord (Ishvara-Pranidhana)",
      "Seeded and Seedless Concentration (Sabija / Nirbija Samadhi)",
      "Cloud of Virtue Concentration (Dharmamegha Samadhi)",
      "Absolute Aloneness / Liberation (Kaivalya)"
    ]
  },
  "ep706": {
    "courseId": "ep706",
    "headline": "EP 706: Nyaya and Vaisheshika Philosophy — Exam Cheat Sheet",
    "subheadline": "Shortcut codes to memorize the 16 Nyaya categories, 7 Vaisheshika categories, 9 substances, 24 qualities, sense-object contacts, and fallacies",
    "examStrategyNote": "When writing answers, frame Nyaya-Vaisheshika as 'Allied Systems' (Samanatantra: Vaisheshika = Ontology/Hardware, Nyaya = Epistemology/Software) and within the framework of 'Pluralistic Realism'; this ties the entire subject together under a single thread.",
    "acronyms": [
      {
        "code": "Pra-Pra–Sam-Pra, Dri-Si–A-Ta-Ni | Va-Ja–Vi-He, Chha-Ja–Ni",
        "title": "16 Categories (Padarthas) of Nyaya in Sequence (Nyaya Sutra 1.1.1)",
        "expansion": "Valid knowledge means (Pramana), object of valid knowledge (Prameya), doubt (Samshaya), purpose (Prayojana), example (Drishtanta), established tenet (Siddhanta), syllogistic members (Avayava), hypothetical reasoning (Tarka), ascertainment (Nirnaya) | discussion for truth (Vada), disputation for victory (Jalpa), cavil/destructive debate (Vitanda), fallacy of reason (Hetvabhasa), quibble (Chhala), futile rejoinder (Jati), and point of defeat (Nigrahasthana)."
      },
      {
        "code": "Dra–Gu–Ka–Sa–Vi–Sa–A",
        "title": "7 Categories (Padarthas) of Vaisheshika (6 Positive + 1 Negative)",
        "expansion": "Substance (Dravya, 9), Quality (Guna, 24), Action (Karma, 5), Generality/Universal (Samanya, 3), Particularity (Vishesha, infinite), Inherence (Samavaya, 1) — these 6 are positive categories (Bhava); plus Non-existence (Abhava, 4) = 7 categories."
      },
      {
        "code": "Pri–Ja–Te–Va | A–Ka–Di | A–Ma",
        "title": "9 Substances (Dravya) Code (4 Physical + 3 All-Pervasive + 2 Conscious/Internal Organ)",
        "expansion": "Earth (Prithivi), Water (Jala), Fire (Tejas), Air (Vayu) (eternal as atoms + non-eternal as products); Space/Ether (Akasha), Time (Kala), Direction (Dik) (each single, eternal, all-pervasive, non-conscious); Self/Soul (Atman — all-pervasive conscious substratum), Mind (Manas — atomic internal organ)."
      },
      {
        "code": "P-H-U-U-N (Pra–He–U–U–Ni)",
        "title": "Order of the 5-Membered Syllogism for Inference for Others (Pararthanumana)",
        "expansion": "1. Proposition (Pratijna: The hill has fire) → 2. Reason (Hetu: Because it has smoke) → 3. Example (Udaharana: Wherever there is smoke, there is fire, as in a kitchen) → 4. Application (Upanaya: This hill has smoke) → 5. Conclusion (Nigamana: Therefore, it has fire)."
      },
      {
        "code": "Sa–Vi–Sa–A–Ba",
        "title": "5 Fallacies of Reason (Hetvabhasa — 5 Errors in Reasoning)",
        "expansion": "Irregular/Deviating reason (Savyabhichara / Anaikantika — reason also occurs in the counter-domain), Contradictory reason (Viruddha — proves the opposite), Counter-balanced reason (Satpratipaksha — opposed by an equally strong counter-reason), Unproved reason (Asiddha — unproved in locus, nature, or concomitance), and Sublated/Contradicted reason (Badhita — refuted by stronger perception)."
      },
      {
        "code": "U–A–A–Pra–Ga | Sa–Pra–A–A",
        "title": "5 Actions (Karma) and 4 Established Tenets (Siddhanta)",
        "expansion": "5 Actions = Upward motion (Utkshepana), Downward motion (Apakshepana), Contraction (Akunchana), Expansion (Prasarana), and Locomotion (Gamana). 4 Tenets = Universal doctrine (Sarvatantra), School-specific doctrine (Pratitantra), Implied doctrine (Adhikarana), and Hypothetical/Assumed doctrine (Abhyupagama)."
      }
    ],
    "numberMatrix": [
      {
        "number": "2 / 4",
        "category": "Number of Valid Means of Knowledge (Pramanas): Vaisheshika vs. Nyaya",
        "breakdown": "Vaisheshika = 2 Pramanas only (Perception [Pratyaksha] and Inference [Anumana]; Comparison [Upamana] and Verbal Testimony [Shabda] are subsumed under Inference). Nyaya = 4 Pramanas (Perception, Inference, Comparison, and Verbal Testimony)."
      },
      {
        "number": "3",
        "category": "Method / Defects of Definition / Causes / Unproved Fallacy / Quibble / Debate",
        "breakdown": "3 Steps of Method (Enumeration [Uddesha], Definition [Lakshana], Examination [Pariksha]); 3 Defects of Definition (Over-pervasion [Ativyapti], Under-pervasion [Avyapti], Impossibility [Asambhava]); 3 Causes (Inherent [Samavayi], Non-inherent [Asamavayi], Efficient [Nimitta]); 3 Quibbles (Verbal [Vak], Generalizing [Samanya], Metaphorical [Upachara]); 3 Debates (Truth-seeking [Vada], Victory-seeking [Jalpa], Cavil [Vitanda])."
      },
      {
        "number": "4",
        "category": "Types of Non-existence (Abhava) (Vaisheshika Sutra 9.1)",
        "breakdown": "3 Relational Non-existences (Samsargabhava: Prior [Pragabhava], Posterior/Destruction [Pradhvamsabhava], Absolute [Atyantabhava]) + 1 Mutual Non-existence (Anyonyabhava: a pot is not a cloth) = 4 types of Abhava."
      },
      {
        "number": "6 / 24 / 22",
        "category": "Sense-Object Contacts / Qualities / Futile Rejoinders / Points of Defeat",
        "breakdown": "6 Ordinary Sense-Object Contacts (Laukika Sannikarsha); 3 Extraordinary Perceptions (Alaukika Pratyaksha: General [Samanyalakshana], Knowledge-mediated [Jnanalakshana], Yogic [Yogaja]); 24 Qualities (Gunas: 17 by Kanada, +7 by Prashastapada); 24 Futile Rejoinders (Jati); 22 Points of Defeat (Nigrahasthana)."
      }
    ],
    "twinTraps": [
      {
        "pairTitle": "Atom-Cooking Theory (Pilupakavada) vs. Pot-Cooking Theory (Pitharapakavada)",
        "leftSchool": "Vaisheshika (Pilupaka)",
        "rightSchool": "Nyaya (Pitharapaka)",
        "confusionTrap": "Which school says baking occurs at the atomic level and which says it occurs in the whole pot?",
        "memoryRule": "'Pilu' = atom (since Vaisheshika is atomistic, a black pot breaks down into atoms in fire, turns red, and recombines!). 'Pithara' = whole pot (in Nyaya, fire penetrates the pot without breaking it and bakes it as a whole!)."
      },
      {
        "pairTitle": "Conjunction (Samyoga) vs. Inherence (Samavaya)",
        "leftSchool": "Conjunction (Samyoga: Quality — Non-eternal)",
        "rightSchool": "Inherence (Samavaya: Category — Eternal)",
        "confusionTrap": "Both are connecting relations — do not mix them up in the exam!",
        "memoryRule": "Conjunction (Samyoga) is a non-eternal quality between 'separable' entities (Yutasiddha, e.g., table and book). Inherence (Samavaya) is an eternal category relating 'inseparable' entities (Ayutasiddha, e.g., thread and cloth, substance and quality)."
      },
      {
        "pairTitle": "Self/Soul (Atman — All-Pervasive) vs. Mind (Manas — Atomic)",
        "leftSchool": "Self/Soul (Atman: All-Pervasive / Substratum of Cognition)",
        "rightSchool": "Mind (Manas: Atomic / Internal Organ)",
        "confusionTrap": "What goes wrong if the mind were all-pervasive (Vibhu)?",
        "memoryRule": "If the mind were all-pervasive, simultaneous cognition would arise from all 5 senses at once! Because cognitions occur sequentially (Kramena), the mind is 'atomic' (Anu) — 'Yugapajjnananutpattir manaso lingam' (युगपज्ज्ञानानुत्पत्तिर्मनसो लिङ्गम्: non-simultaneity of cognitions is the mark of the mind)."
      },
      {
        "pairTitle": "Valid Reason (Sadhetu) vs. Fallacy of Reason (Hetvabhasa)",
        "leftSchool": "Valid Reason (Sadhetu: fulfills all 5 marks)",
        "rightSchool": "Fallacy of Reason (Hetvabhasa: violates any 1 mark)",
        "confusionTrap": "Very similar terms: how do you show the exact relation between a valid reason and a fallacy?",
        "memoryRule": "Presence in subject (Pakshadharmatva) broken → Asiddha; Positive/negative domain boundaries (Sapaksha-Vipaksha) broken → Savyabhichara / Viruddha; Non-sublation (Abadhita) broken → Badhita; Non-counterbalancedness (Asatpratipaksha) broken → Satpratipaksha!"
      }
    ],
    "powerQuotes": [
      {
        "trigger": "When introducing Nyaya Philosophy or Liberation (Nihshreyasa)",
        "quote": "प्रमाण-प्रमेय-संशय-प्रयोजन... निग्रहस्थानानां तत्त्वज्ञानान्निःश्रेयसाधिगमः ॥",
        "source": "Nyaya Sutra 1.1.1",
        "impactLine": "Meaning: Supreme good (Nihshreyasa) is attained through true knowledge of the sixteen categories from Pramana to Nigrahasthana. Exam tip: Mention at the end that absolute cessation of suffering is 'Apavarga' (liberation without positive bliss)."
      },
      {
        "trigger": "When asked about Vaisheshika categories (Padarthas) and the definition of Dharma",
        "quote": "यतोऽभ्युदयनैःश्रेयससिद्धिः स धर्मः ॥ द्रव्यगुणकर्मसामान्यविशेषसमवायाभावाः सप्त पदार्थाः ॥",
        "source": "Vaisheshika Sutra 1.1.2 / Tarkasangraha",
        "impactLine": "Meaning: Dharma is that which brings worldly prosperity (Abhyudaya) and supreme good (Nihshreyasa); the seven categories are substance, quality, action, generality, particularity, inherence, and non-existence. Exam tip: Three common features of categories = existence (Astitva), nameability (Abhidheyatva), and knowability (Prameyatva)."
      },
      {
        "trigger": "When asked about Perception (Pratyaksha Pramana) or Sense-Object Contact (Sannikarsha)",
        "quote": "इन्द्रियार्थसन्निकर्षोत्पन्नं ज्ञानमव्यपदेश्यमव्यभिचारि व्यवसायात्मकं प्रत्यक्षम् ॥",
        "source": "Nyaya Sutra 1.1.4",
        "impactLine": "Meaning: Perception is knowledge produced by sense-object contact, which is non-verbalizable, unerring, and determinate. Exam tip: Avyapadeshya = indeterminate (Nirvikalpaka); Vyavasayatmaka = determinate (Savikalpaka); Avyabhichari = non-erroneous."
      },
      {
        "trigger": "When asked about Verbal Comprehension (Shabdabodha) or conditions of sentence meaning",
        "quote": "आकाङ्क्षा योग्यता सन्निधिश्च वाक्यार्थज्ञानहेतुः (+ तात्पर्यज्ञानम्) ॥",
        "source": "Tarkasangraha / Nyayamanjari",
        "impactLine": "Meaning: Expectancy (Akanksha), compatibility (Yogyata), and proximity (Sannidhi) (plus knowledge of speaker's intention, Tatparyajnana) cause comprehension of sentence meaning. Exam tip: Never forget the examples: 'Irrigate with fire' lacks compatibility (Yogyata); 'Cow, horse, man, elephant' lacks expectancy (Akanksha)!"
      }
    ],
    "blueprints": [
      {
        "marks": "12 Marks",
        "timeBudget": "28 Minutes",
        "steps": [
          "1. Introduction as 'Science of Inquiry / Allied Systems' (Anvikshiki / Samanatantra) + key sutra (Nyaya Sutra / Vaisheshika Sutra).",
          "2. Classification or verse-definition (e.g., 7 categories, 16 categories, or 3 causes: Inherent [Samavayi], Non-inherent [Asamavayi], Efficient [Nimitta]).",
          "3. Detailed reasoning and classic illustrations (kitchen smoke-fire, pot-thread-fiber, chariot-wheel).",
          "4. Critical conclusion including Nyaya vs. Vaisheshika comparison or refutation of Charvaka/Buddhist views."
        ],
        "diagramTip": "Draw the 6 sense-object contacts (Sannikarsha) as a 6-step staircase or the 3 causes (threads–thread conjunction–shuttle/loom) in boxes!"
      },
      {
        "marks": "8 Marks (Core)",
        "timeBudget": "18 Minutes",
        "steps": [
          "1. Begin the answer in the Enumeration (Uddesha) → Definition (Lakshana, free from the 3 defects) → Examination (Pariksha) format.",
          "2. Write subdivisions under clear headings with precise examples.",
          "3. End with a 1-paragraph practical or comparative conclusion."
        ],
        "diagramTip": "Create a 1-to-1 mapping table for the 12 objects of knowledge (Prameya) or the 5 marks of Valid Reason (Sadhetu) ↔ 5 Fallacies (Hetvabhasa)."
      },
      {
        "marks": "8 Marks (Applied)",
        "timeBudget": "18 Minutes (Allied Systems / Comparison / Baking-Induced Change)",
        "steps": [
          "1. Enter through the Hardware (Vaisheshika) vs. Software (Nyaya) analogy.",
          "2. Present 4 points of similarity + 4 points of difference (valid knowledge means, categories, baking theory, liberation/God).",
          "3. Conclude with the syncretic tradition of Shivaditya and Annambhatta."
        ],
        "diagramTip": "Make sure to draw a 2-column comparative table."
      },
      {
        "marks": "2 Marks (Short)",
        "timeBudget": "4 Minutes",
        "steps": [
          "1. Sanskrit definition ('Chalanatmakam karma' [चलिनात्मकं कर्म — action is of the nature of motion], 'Pragabhavapratiyogi karyam' [प्रागभावप्रतियोगी कार्यम् — an effect is the counter-positive of prior non-existence]) + 1 example (e.g., 'sky-flower' [Gaganakusuma] for Asiddha fallacy)."
        ],
        "diagramTip": "A concrete example is the key to scoring 2 out of 2 marks."
      }
    ],
    "buzzwords": [
      "Allied Systems (Samanatantra)",
      "Pluralistic Realism (Bahulavadi Yatharthavada)",
      "Theory of Non-pre-existent Effect / Creationism (Asatkaryavada / Arambhavada)",
      "Inherent Cause vs. Non-inherent Cause vs. Efficient Cause (Samavayi vs. Asamavayi vs. Nimitta Karana)",
      "Enumeration–Definition–Examination (Uddesha–Lakshana–Pariksha)",
      "Defects of Over-pervasion, Under-pervasion, and Impossibility (Ativyapti–Avyapti–Asambhava)",
      "Inseparable Inherence Relation (Ayutasiddha Sambandha)",
      "Atom-Cooking vs. Pot-Cooking (Pilupaka vs. Pitharapaka)",
      "Sixfold Sense-Object Contact (Shadvidha Sannikarsha)",
      "Extrinsic Validity of Knowledge / Practical Efficacy (Paratah-Pramanyavada / Pravritti-Samarthya)",
      "Theory of Misapprehension / Error (Anyathakhyativada)",
      "Expectancy–Compatibility–Proximity (Akanksha–Yogyata–Sannidhi)"
    ]
  },
  "ep707": {
    "courseId": "ep707",
    "headline": "EP 707: Purva Mimamsa and Vedanta Philosophy — Exam Cheat Sheet",
    "subheadline": "Master Key for Bhatta vs. Prabhakara Debates, Apurva, Abhihitanvayavada vs. Anvitabhidhanavada, and Distinguishing the Five Vedanta Traditions",
    "examStrategyNote": "In the EP 707 examination, 70% of the questions revolve around three main axes: (1) differences between the Bhatta and Prabhakara schools, (2) Advaita Vedanta’s doctrines of Superimposition (Adhyasa), Apparent Transformation (Vivarta), and Quintuplication (Panchikarana), and (3) comparison between Shankara and the Vaishnava Vedanta schools. With the formulas for these three at hand, you can answer any question!",
    "acronyms": [
      {
        "code": "Dharma = Cho–A–La | Apurva = U–Am–Pra–Pha",
        "title": "Two Backbone Formulas of Purva Mimamsa",
        "expansion": "Dharma (Mimamsa Sutra 1.1.2) = Vedic Injunction (Chodana) + Beneficial Good (Artha) + Defining Criterion (Lakshana). Four stages of Unseen Moral Potency (Apurva) = Utpattyapurva → Angapurva → Pradhanapurva → Phalapurva (the bridge connecting ritual action and its later fruit)."
      },
      {
        "code": "Pra–Bhe–Vi–Prayo–Krama–Adhi + Sa–Vi–U–Ba–Tam–Pra",
        "title": "Dvadashalakshani (12 Chapters of Mimamsa)",
        "expansion": "1. Means of Knowledge (Pramana), 2. Distinction of Actions (Bheda), 3. Application (Viniyoga), 4. Purpose (Prayojana), 5. Sequence (Krama), 6. Eligibility (Adhikara) | 7. General Transfer (Samanya Atidesha), 8. Specific Transfer (Vishesha Atidesha), 9. Adaptation (Uha), 10. Sublation (Badha), 11. Centralization (Tantra), 12. Extended Application (Prasanga). (Five limbs of an Adhikarana = Topic [Vishaya], Doubt [Samshaya], Prima Facie View [Purvapaksha], Reply [Uttarapaksha], Conclusion [Nirnaya])."
      },
      {
        "code": "Abhi (Bhatta) vs. Anvi (Prabhakara)",
        "title": "Unfailing Trick for Verbal Comprehension (Shabdabodha)",
        "expansion": "Bhatta = Theory of Expression of the Related (Abhihitanvayavada: word meanings are grasped separately first and later connected by syntactic intention); Prabhakara = Theory of Relation of the Expressed (Anvitabhidhanavada: words convey meaning only as already connected with an action or Vedic injunction)."
      },
      {
        "code": "Shankara–Ramanuja–Madhva–Nimbarka–Vallabha = A–Vi–Dvai–Dvai–Shu",
        "title": "Five Vedanta Traditions and Their Core Doctrines",
        "expansion": "Shankara = Non-dualism (Advaita: Maya and Apparent Transformation [Vivarta]); Ramanuja = Qualified Non-dualism (Vishishtadvaita: Body–Soul relation [Sharira–Shariri] / Inseparability [Aprithaksiddhi]); Madhva = Dualism (Dvaita: Fivefold Difference [Panchabheda] / Hierarchy [Taratamya]); Nimbarka = Dualistic Non-dualism (Dvaitadvaita: Natural Difference-cum-Non-difference [Svabhavika Bhedabheda]); Vallabha = Pure Non-dualism (Shuddhadvaita: Unmodified Transformation [Avikrita Parinama] / Path of Grace [Pushtimarga])."
      },
      {
        "code": "1/2 + 4 × 1/8 = Gross Element (Sthula Mahabhuta)",
        "title": "Vedanta Mathematical Formula for Quintuplication (Panchikarana)",
        "expansion": "Each unquintuplicated subtle element is divided into 1/2 and four 1/8 parts → 1/2 (its own) + 1/8 each from the other 4 elements = 1 gross element (Vedantasara)."
      },
      {
        "code": "Pra–A–U–Sha–A–A (+ Advaita 6)",
        "title": "Six Means of Valid Knowledge (Shat-Pramana) and Four Great Sayings (Mahavakya)",
        "expansion": "Perception (Pratyaksha), Inference (Anumana), Comparison (Upamana), Verbal Testimony (Shabda), Postulation (Arthapatti), Non-apprehension (Anupalabdhi) — 6 in Kumarila Bhatta and Advaita; Prabhakara rejects Non-apprehension = 5. Four Great Sayings: ‘Prajnanam Brahma’ (Rig Veda), ‘Aham Brahmasmi’ (Yajur Veda), ‘Tat Tvam Asi’ (Sama Veda), ‘Ayam Atma Brahma’ (Atharva Veda)."
      }
    ],
    "numberMatrix": [
      {
        "number": "3 / 4",
        "category": "Threefold Foundation (Prasthanatrayi) / Three Levels of Reality (Sattatraya) / Fourfold Prerequisite (Sadhanachatushtaya)",
        "breakdown": "Prasthanatrayi = Upanishads (Shruti) + Brahma Sutra (Nyaya) + Bhagavad Gita (Smriti); Three Levels of Reality = Absolute (Paramarthika: Brahman), Empirical (Vyavaharika: world), Illusory (Pratibhasika: rope-snake); Fourfold Prerequisite = Discrimination (Viveka), Dispassion (Vairagya), Six Virtues (Shatsampatti), Desire for Liberation (Mumukshutva)."
      },
      {
        "number": "5 vs. 6 vs. 8",
        "category": "Bhatta vs. Prabhakara Means of Knowledge (Pramana) and Categories (Padartha)",
        "breakdown": "Bhatta = 6 Pramanas (including Non-apprehension), 5 Categories (Substance, Quality, Action, Universal, Absence), 11 Substances (adding Darkness [Tamas] and Sound [Shabda]); Prabhakara = 5 Pramanas (Absence/Non-apprehension rejected!), 8 Positive Categories (Inherence [Samavaya] + Potency [Shakti], Similarity [Sadrishya], Number [Sankhya]; Absence is not accepted!)."
      },
      {
        "number": "5 Differences (Madhva) / 7 Objections (Ramanuja)",
        "category": "Vaishnava Vedanta Dualism and Critique",
        "breakdown": "Madhva’s Fivefold Difference (Panchabheda) = God–Soul (Ishvara–Jiva), God–Matter (Ishvara–Jada), Soul–Matter (Jiva–Jada), Soul–Soul (Jiva–Jiva), Matter–Matter (Jada–Jada); Ramanuja presented Sevenfold Objections (Saptavidha Anupapatti) against Shankara’s Doctrine of Maya (Mayavada)!"
      },
      {
        "number": "6 + 6 + 4",
        "category": "Viniyoga Criteria / Vedanta Sixfold Interpretive Marks / Five Sheaths",
        "breakdown": "6 Means of Application (Viniyoga Pramana: Shruti, Linga, Vakya, Prakarana, Sthana, Samakhya); 6 Interpretive Marks of Purport (Shadvidha Tatparya Linga); 5 Sheaths (Panchakosha: Food, Vital Breath, Mind, Intellect, Bliss); 3 Bodies (Shariratraya: Gross, Subtle, Causal)."
      }
    ],
    "twinTraps": [
      {
        "pairTitle": "Error of Contrariety (Viparitakhyati: Bhatta) vs. Non-apprehension of Difference (Akhyati: Prabhakara) vs. Inexplicable Error (Anirvachaniyakhyati: Vedanta)",
        "leftSchool": "Purva Mimamsa (Realist Theory of Error)",
        "rightSchool": "Advaita Vedanta (Maya-based Theory of Error)",
        "confusionTrap": "In illusion, is the silver seen in mother-of-pearl real or inexplicable? Who holds which view?",
        "memoryRule": "Prabhakara = Non-apprehension Theory (Akhyativada: there is no positive error at all — merely failure to distinguish perceived shell from remembered silver); Bhatta = Theory of Contrary Appearance (Viparitakhyati: real silver appears in the wrong locus); Shankara = Theory of the Inexplicable (Anirvachaniyakhyati: illusory silver is neither real [sat] nor unreal [asat]!)"
      },
      {
        "pairTitle": "Purva Mimamsa Non-Theism vs. Uttara Mimamsa (Vedanta) Brahma-Theism",
        "leftSchool": "Purva Mimamsa (Section on Ritual Action / Karmakanda)",
        "rightSchool": "Vedanta (Section on Knowledge / Jnanakanda)",
        "confusionTrap": "Mimamsa accepts the Veda, so does it accept a Creator God (Ishvara) or not?",
        "memoryRule": "Mimamsa holds ‘action alone is supreme’ (Karmeti Mimamsakah) — since the Veda and Unseen Potency (Apurva) themselves yield results, no creator God is needed! Vedanta accepts Brahman as the non-different efficient and material cause (Abhinna-nimittopadana Karana)."
      },
      {
        "pairTitle": "Theory of Apparent Transformation (Vivartavada: Shankara) vs. Real Transformation (Parinamavada: Ramanuja/Vallabha)",
        "leftSchool": "Advaita (Apparent Transformation)",
        "rightSchool": "Vishishtadvaita / Shuddhadvaita",
        "confusionTrap": "Is the world a real form of Brahman or an appearance?",
        "memoryRule": "Seeing a snake in a rope is ‘Apparent Transformation’ (Vivartavada: appearance without Brahman changing); milk becoming curd or gold becoming ornaments is ‘Real Transformation’ (Parinamavada: the world is Brahman’s real power or body)."
      },
      {
        "pairTitle": "Empirical Reliance on Bhatta Epistemology (Vyavahare Bhattanayah)",
        "leftSchool": "Empirical Policy of Advaita",
        "rightSchool": "System of Kumarila Bhatta",
        "confusionTrap": "Whom did Shankara follow in epistemology?",
        "memoryRule": "At the empirical level, Advaita Vedanta accepts all 6 Means of Knowledge (Pramanas) and the Abhihitanvayavada theory of the Bhatta school (‘Vyavahare Bhattanayah’) — only in liberation does knowledge surpass ritual action!"
      }
    ],
    "powerQuotes": [
      {
        "trigger": "Introduction to Purva Mimamsa / Supremacy of Dharma and Action",
        "quote": "अथातो धर्मजिज्ञासा ॥ चोदनालक्षणोऽर्थो धर्मः ॥",
        "source": "Jaimini, Mimamsa Sutra 1.1.1–2",
        "impactLine": "The Veda is non-personal (Apaurusheya) and intrinsically valid (‘Autpattikastu shabdasyaarthena sambandhah’, 1.1.5 — the relation between word and meaning is eternal). Meaning: Now, therefore, the inquiry into Dharma; Dharma is that beneficial good whose defining mark is Vedic injunction."
      },
      {
        "trigger": "Introduction to Vedanta or the Brahma Sutra",
        "quote": "अथातो ब्रह्मजिज्ञासा ॥ जन्माद्यस्य यतः ॥",
        "source": "Badarayana, Brahma Sutra 1.1.1–2",
        "impactLine": "Brahman alone is the non-different efficient and material cause of the origin, sustenance, and dissolution of the universe. Meaning: Now, therefore, the inquiry into Brahman; (Brahman is) that from which the origin, etc. of this (universe proceed)."
      },
      {
        "trigger": "Essence of Shankaracharya’s Advaita (in 1 line)",
        "quote": "ब्रह्म सत्यं जगन्मिथ्या जीवो ब्रह्मैव नापरः ॥",
        "source": "Advaita Vedanta Tradition / Essence of Vivekachudamani",
        "impactLine": "Explain that ‘false’ (Mithya) does not mean absolute void, but ‘distinct from both real and unreal / inexplicable’ (Sadasadvilakshana / Anirvachaniya — dependent empirical reality). Meaning: Brahman alone is real, the world is illusory appearance, and the individual soul is Brahman itself and none other."
      },
      {
        "trigger": "When asked about Superimposition (Adhyasa) and Vivartavada",
        "quote": "अतस्मिंस्तद्बुद्धिः (स्मृतिरूपः परत्र पूर्वदृष्टावभासः) अध्यासः ॥",
        "source": "Shankaracharya, Introduction (Upodghata) to Brahma Sutra Shankara Bhashya",
        "impactLine": "Coupling truth and falsehood (‘Satyanrite mithunikritya’) — superimposing the non-self onto the Self and the world onto Brahman is Superimposition (Adhyasa). Meaning: Superimposition is the cognition of ‘that’ in what is ‘not-that’ — the appearance, in the form of memory, of something previously seen elsewhere upon another locus."
      }
    ],
    "blueprints": [
      {
        "marks": "12 Marks",
        "timeBudget": "28 minutes",
        "steps": [
          "1. Quote the aphorisms (Sutras) + establish the background of the ritual section (Karmakanda: Mimamsa) and knowledge section (Jnanakanda: Vedanta).",
          "2. Present a point-by-point classical analysis of Bhatta vs. Prabhakara or the five Vaishnava-Vedanta traditions.",
          "3. Provide the prima facie critique (Purvapaksha) and the final refutation/resolution (Uttarapaksha, e.g., Ramanuja’s 7 objections or the Advaita reply).",
          "4. Include a comparative table (at least 4 rows) + conclusion covering Liberation in Life (Jivanmukti) / Liberation (Moksha)."
        ],
        "diagramTip": "Always draw a 1/2 + 4(1/8) box diagram for Quintuplication (Panchikarana) or a 2-column comparative table for Bhatta vs. Prabhakara."
      },
      {
        "marks": "8 Marks (Core)",
        "timeBudget": "18 minutes",
        "steps": [
          "1. Sanskrit definition of the core concept + 1 everyday illustration (fat Devadatta = Postulation [Arthapatti]; empty floor = Non-apprehension [Anupalabdhi]; rope-snake = Superimposition [Adhyasa]).",
          "2. In-depth explanation under 5–6 clear subheadings.",
          "3. Conclusion noting the relation between Mimamsa and Vedanta."
        ],
        "diagramTip": "Draw an arrow flowchart for the 4 stages of Apurva (U→Am→Pra→Pha) or the 5 limbs of an Adhikarana."
      },
      {
        "marks": "8 Marks (Applied)",
        "timeBudget": "18 minutes",
        "steps": [
          "1. Clarify the harmony between action and knowledge (Combination of Knowledge and Action [Jnanakarmasamuchchaya] vs. Knowledge Alone [Kevalajnana]) or the role of the Threefold Foundation (Prasthanatrayi).",
          "2. Connect worldly prosperity and highest spiritual good (Abhyudaya–Nishreyasa) to modern ethical life and social harmony."
        ],
        "diagramTip": "Draw the cycle: Action (Karma) → Purification of Mind (Chittashuddhi) → Knowledge (Jnana) → Liberation in Life (Jivanmukti)."
      },
      {
        "marks": "2 Marks (Short)",
        "timeBudget": "4 minutes",
        "steps": [
          "1. Direct definition + a solid example (e.g., ‘Fat Devadatta does not eat during the day → he eats at night = Postulation [Arthapatti]’)."
        ],
        "diagramTip": "Never omit an example and a sutra reference."
      }
    ],
    "buzzwords": [
      "Vedic Injunction (Chodanalakshana)",
      "Unseen Moral Potency / Injunctive Force (Apurva / Niyoga)",
      "Abhihitanvayavada vs. Anvitabhidhanavada",
      "Intrinsic Validity of Knowledge (Svatahpramanyavada)",
      "Twelve Chapters (Dvadashalakshani) and Inquiry Units (Adhikarana)",
      "Empirical Reliance on Bhatta Epistemology (Vyavahare Bhattanayah)",
      "Threefold Foundation (Prasthanatrayi: Upanishads, Brahmasutra, Gita)",
      "Superimposition (Adhyasa) and Inexplicable Error (Anirvachaniya Khyati)",
      "Apparent Transformation (Vivartavada) vs. Real Transformation (Parinamavada)",
      "Three Levels of Reality (Paramarthika–Vyavaharika–Pratibhasika Sattatraya)",
      "Quintuplication Process (Panchikarana Prakriya)",
      "Body–Soul Relation (Sharira–Shariri Bhava) and Inseparability (Aprithaksiddhi)"
    ]
  },
  "ep708": {
    "courseId": "ep708",
    "headline": "EP 708: Carvaka, Jaina, Bauddha, Shaiva, Shakta, and Bon — Exam Cheat Code",
    "subheadline": "Secret formulas to score clean marks across six distinct traditions (four Heterodox/Non-Vedic schools + Shaiva–Shakta–Bon) without mixing them up",
    "examStrategyNote": "In EP 708, materialism (Carvaka), relativism (Jaina), momentariness and emptiness (Bauddha), and non-dual manifestation (Shaiva–Shakta–Bon) all appear in a single question paper. Therefore, identifying the 'core hook' of each tradition right at the start is the key to success.",
    "acronyms": [
      {
        "code": "Carvaka 1-4-0-2",
        "title": "1-Second Formula for Carvaka Philosophy",
        "expansion": "1 Means of Knowledge (Perception / Pratyaksha only), 4 Elements (Earth, Water, Fire, Air; Space/Akasha rejected!), 0 Soul/God/Afterlife (Body-Self Materialism / Dehatmavada and Elemental Consciousness / Bhutacaitanyavada), 2 Aims of Life (Wealth/Artha and Pleasure/Kama; 'destruction of the body is liberation' / Dehocchedo mokshah)."
      },
      {
        "code": "Jiva + P-D-A-A-K + A-B-S-N-M",
        "title": "Formula for 6 Jaina Substances (Dravya) and 7/9 Categories (Tattva)",
        "expansion": "Sentient Soul (Jiva) + 5 Non-Sentient Substances (Ajiva: Matter/Pudgala, Medium of Motion/Dharma, Medium of Rest/Adharma, Space/Akasha, Time/Kala — excluding Time, the 5 form the 'Five Extended Substances' / Pancastikaya). Sequence of Bondage and Liberation: Influx of Karma (Asrava) → Bondage (Bandha) → Stoppage (Samvara) → Shedding (Nirjara) → Liberation (Moksha)."
      },
      {
        "code": "Saptabhangi 7-Step Logic (Is / Is Not / Inexpressible)",
        "title": "Unforgettable Rule for the 7 Predications of Syadvada",
        "expansion": "1. Somehow is (Syadasti: +), 2. Somehow is not (Syannasti: -), 3. Somehow is and is not (Syadasti ca nasti ca: +, -), 4. Somehow is inexpressible (Syadavaktavyam: ?), 5. Somehow is and is inexpressible (Syadasti avaktavyam: +, ?), 6. Somehow is not and is inexpressible (Syannasti avaktavyam: -, ?), 7. Somehow is, is not, and is inexpressible (Syadasti nasti avaktavyam: +, -, ?)."
      },
      {
        "code": "D-S-N-M | R-V-S-S-V | A-S-V-N-S-S-V-T-U-B-J-J",
        "title": "Buddhist 4 Noble Truths, 5 Aggregates (Skandha), and 12 Links of the Wheel of Becoming (Bhavacakra)",
        "expansion": "4 Noble Truths (Suffering/Duhkha, Origin/Samudaya, Cessation/Nirodha, Path/Marga); 5 Aggregates (Form/Rupa, Feeling/Vedana, Perception/Samjna, Mental Formations/Samskara, Consciousness/Vijnana); 12 Links of Dependent Origination (Ignorance/Avidya → Formations/Samskara → Consciousness/Vijnana → Name-and-Form/Namarupa → Six Sense Bases/Sadayatana → Contact/Sparsa → Feeling/Vedana → Craving/Trsna → Clinging/Upadana → Becoming/Bhava → Birth/Jati → Aging and Death/Jaramarana)."
      },
      {
        "code": "V-S-Y-M = D-I-C-E",
        "title": "Formula for the 4 Buddhist Philosophical Schools (1-Minute Mapping)",
        "expansion": "Vaibhashika = Direct Realism (Bahya-pratyakshavada); Sautrantika = Indirect/Inferential Realism (Bahyanumeyavada; both are Hinayana / Sarvastivada); Yogacara = Idealism / Consciousness-Only (Vijnanavada / Cittamatra; Asanga–Vasubandhu); Madhyamika = Doctrine of Emptiness / Two Truths (Sunyavada / Dvisatya; Nagarjuna — both are Mahayana)."
      },
      {
        "code": "Shaiva 36 = 5 Pure + 7 Pure-Impure + 24 Impure | Bon = 9 Vehicles + Dzogchen",
        "title": "Shortcut for Shaiva, Shakta, and Bon Categories",
        "expansion": "Kashmir Shaivism 36 Principles (Tattvas) = 5 Pure (Shiva, Shakti, Sadashiva, Ishvara, Shuddhavidya) + 7 Pure-Impure (Maya + 5 Coverings/Kancukas + Purusha) + 24 Impure; practice involves 3 Impurities (Malas) / 3 Means (Upayas: Anava, Shakta, Shambhava). Shakta = Kundalini and Six Energy Centers (Shatcakra). Bon = 9 Vehicles (Thegpa Rimgu) + Great Perfection (Dzogchen: Primordial Purity/Kadag and Spontaneous Presence/Lhundrub → Rainbow Body)."
      }
    ],
    "numberMatrix": [
      {
        "number": "1 vs 4 vs 2 vs 5/6",
        "category": "Comparison of Means of Knowledge (Pramana) in Heterodox & Agama Schools",
        "breakdown": "Carvaka = 1 (Perception); Bauddha = 2 (Perception, Inference); Jaina = 3 (or 2+3: Sensory/Mati and Scriptural/Shruta as Indirect/Paroksha + Clairvoyance/Avadhi, Telepathy/Manahparyaya, and Omniscience/Kevala as Direct/Pratyaksha); Shaiva = 3 (Perception, Inference, Scriptural Testimony/Agama)."
      },
      {
        "number": "4 / 7 / 10 / 12",
        "category": "Key Numbers in Buddhism and Jainism",
        "breakdown": "Buddhism = 4 Noble Truths (Aryasatya), 4 Sublime States (Brahmavihara), 4 Schools, 10 Unanswered Questions (Avyakrta), 12 Links of Dependent Origination (Nidana); Jainism = 5 Great Vows (Mahavrata), 7 Categories (Tattva) / 7-Fold Predication (Saptabhangi Naya), Three Jewels (Triratna)."
      },
      {
        "number": "36 / 6 / 9",
        "category": "Shaiva, Shakta, and Bon Numbers",
        "breakdown": "Shaiva–Shakta = 36 Principles (Tattvas: Sankhya's 25 + 11 higher pure and pure-impure principles!), Shakta 6 Chakras (+ Sahasrara), Pashupata 5 Categories (Effect/Karya, Cause/Karana, Union/Yoga, Rule/Vidhi, End of Suffering/Duhkhanta); Bon = 9 Vehicles (Thegpa Rimgu)."
      }
    ],
    "twinTraps": [
      {
        "pairTitle": "Vaibhashika vs Sautrantika (Both are Hinayana!)",
        "leftSchool": "Vaibhashika (Direct Realism / Bahya-pratyakshavada)",
        "rightSchool": "Sautrantika (Indirect Realism / Bahyanumeyavada)",
        "confusionTrap": "Both accept the external world as real, yet they differ on how it is known!",
        "memoryRule": "Vaibhashika = The eye directly perceives the external object. Sautrantika = Because the object is momentary, it passes away leaving an imprint on the mind, so the external object is only inferred (Representation / Reflection Theory)!"
      },
      {
        "pairTitle": "Buddhist Emptiness (Sunyavada) vs Absolute Nothingness",
        "leftSchool": "Nagarjuna's Emptiness (Sunyata)",
        "rightSchool": "Non-existence / Voidness (as misunderstood by critics)",
        "confusionTrap": "Do not mistakenly equate Sunyavada with 'nothing exists at all'!",
        "memoryRule": "'Yah pratityasamutpadah sunyatam tam pracakshmahe' (Whatever is dependently originated, that we call emptiness) — Emptiness means being devoid of independent, eternal self-nature (Nihsvabhavata); both Conventional Truth (Samvrti) and Ultimate Truth (Paramartha) are valid!"
      },
      {
        "pairTitle": "Jaina Non-Absolutism (Anekantavada) vs Conditional Predication (Syadvada)",
        "leftSchool": "Non-Absolutism / Anekantavada (Metaphysics)",
        "rightSchool": "Conditional Predication / Syadvada (Epistemology & Logic)",
        "confusionTrap": "How to distinguish the two sides of the same coin?",
        "memoryRule": "Stating that reality possesses infinite attributes (origination, destruction, and permanence: Utpada–Vyaya–Dhrauvya) is **Non-Absolutism (Anekantavada)** (the ontological doctrine); expressing that truth through seven relative statements is **Conditional Predication (Syadvada / Saptabhangi)**!"
      },
      {
        "pairTitle": "Kashmir Shaiva Manifestation (Abhasavada) vs Shankara's Apparent Transformation (Vivartavada)",
        "leftSchool": "Pratyabhijna / Trika Shaivism (36 Tattvas)",
        "rightSchool": "Advaita Vedanta",
        "confusionTrap": "Both are non-dual (Advaita), yet is the world real or illusory?",
        "memoryRule": "In Shankara's system, the world is an 'illusion' (Mithya) born of ignorance (Avidya); in Shaivism, the world is a real reflection ('Manifestationism' / Abhasavada — Real!) projected onto the mirror of consciousness by the 'Free Will Power' (Svatantrya Shakti) of Parama Shiva."
      }
    ],
    "powerQuotes": [
      {
        "trigger": "When asked about Carvaka ethics, Elemental Consciousness, or Liberation",
        "quote": "यावज्जीवेत् सुखं जीवेत् ऋणं कृत्वा घृतं पिबेत् । भस्मीभूतस्य देहस्य पुनरागमनं कुतः ॥",
        "source": "Sarvadarsanasamgraha, Carvakadarsana Chapter",
        "impactLine": "Meaning: 'As long as one lives, live happily; borrow money and drink ghee. Once the body is reduced to ashes, how can it ever return?' Be sure to cite the analogy 'like the intoxicating power of liquor' (Madashaktivat / Kinvadibhyah) — consciousness arising from the combination of inert elements!"
      },
      {
        "trigger": "When asked about Jaina Substances, Syadvada, or the Path to Liberation",
        "quote": "उत्पादव्ययध्रौव्ययुक्तं सत् ॥ सम्यग्दर्शनज्ञानचारित्राणि मोक्षमार्गः ॥",
        "source": "Umasvami, Tattvarthasutra 5.30 / 1.1",
        "impactLine": "Meaning: 'Existence is characterized by origination, destruction, and permanence. Right Faith, Right Knowledge, and Right Conduct together constitute the path to liberation.' In Saptabhangi, always mention the four determinants (own substance/Svadravya, own place/Svakshetra, own time/Svakala, own nature/Svabhava) and 'Syat' (= relativity)."
      },
      {
        "trigger": "When asked about Dependent Origination (Pratityasamutpada) or Emptiness (2082 12-Mark & 8-Mark question!)",
        "quote": "अस्मिन् सति इदं भवति, अस्योत्पादाद् इदमुत्पद्यते । यः प्रतीत्यसमुत्पादः शून्यतां तां प्रचक्ष्महे ॥",
        "source": "Word of the Buddha / Nagarjuna, Mulamadhyamakakarika 24.18",
        "impactLine": "Meaning: 'When this exists, that comes to be; from the arising of this, that arises. Whatever is dependently originated, that we declare to be emptiness.' Writing the Fourfold Negation (Catuskoti: 'neither existent, nor non-existent, nor both, nor neither') guarantees 11+ out of 12 marks!"
      },
      {
        "trigger": "When asked about the core formula of Shaiva or Shakta philosophy",
        "quote": "चित्तिः स्वतन्त्रा विश्वसिद्धिहेतुः ॥ शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम् ॥",
        "source": "Kshemaraja, Pratyabhijnahrdayam 1 / Saundaryalahari 1",
        "impactLine": "Meaning: 'Autonomous Consciousness is the cause of the manifestation of the universe. Shiva, united with Shakti, is able to create.' Explain Recognition (Pratyabhijna) as 're-cognizing one's already known true nature' (Bond/Pasha – Bound Soul/Pashu – Lord/Pati, and the 3 Impurities: Anava, Mayiya, Karma)."
      }
    ],
    "blueprints": [
      {
        "marks": "12 Marks",
        "timeBudget": "28 minutes (e.g., Sautrantika or Madhyamika philosophy)",
        "steps": [
          "1. Historical development (which Buddhist council/century, place within Hinayana vs Mahayana).",
          "2. Major masters and foundational texts (e.g., Nagarjuna's Mulamadhyamakakarika; Kumaralata, Dignaga, Dharmakirti).",
          "3. Core philosophical doctrines in 5–6 subheadings + Sanskrit verses (karikas).",
          "4. Responses to opponents' critiques (Vedanta/Nyaya) and a critical conclusion."
        ],
        "diagramTip": "Draw a 2×2 table of the 4 Buddhist schools (External world real/unreal × Direct perception/Inference) to show the comparison!"
      },
      {
        "marks": "8 Marks (Core)",
        "timeBudget": "18 minutes",
        "steps": [
          "1. Core aphorism and precise definition (e.g., Syadvada = linguistic application of Anekantavada).",
          "2. Clear table or bullet points for the 7 predications, 3 impurities (Malas), or 6 means of knowledge.",
          "3. Conclusion highlighting practical significance ('intellectual non-violence', 'freedom from extremism')."
        ],
        "diagramTip": "Draw the 7-row table of Syadvada or the 3-tier tower of the 36 Shaiva Tattvas."
      },
      {
        "marks": "8 Marks (Applied)",
        "timeBudget": "18 minutes (e.g., explaining human life and the world through Pratityasamutpada)",
        "steps": [
          "1. Definition of Dependent Origination ('when this is, that arises') and the Middle Path (Madhyama Pratipada: rejecting both Eternalism/Sasvatavada and Annihilationism/Ucchedavada).",
          "2. Explanation of the cycle of human birth and suffering through the 12 Links of the Wheel of Becoming (from Ignorance/Avidya to Aging and Death/Jaramarana).",
          "3. Application to Nirvana through the reverse order ('cessation of ignorance → cessation of suffering') and to ecological/ethical living!"
        ],
        "diagramTip": "Draw the 12-link cycle divided into 3 time periods (2 Past + 8 Present + 2 Future)."
      },
      {
        "marks": "2 Marks (Short)",
        "timeBudget": "4 minutes",
        "steps": [
          "1. Carvaka 4 Elements / Jaina 2 Types of Karma (Physical Karma/Dravyakarma and Mental Karma/Bhavakarma) / Buddhist Doctrine of No-Self (Anatmavada: Five Aggregates only) / Bon (Tibetan pre-Buddhist tradition, Tonpa Shenrab, 9 Vehicles, Dzogchen, Mustang–Dolpa)."
        ],
        "diagramTip": "For a 2-mark question on Bon philosophy, you must not miss 'Tonpa Shenrab + 9 Vehicles + Dzogchen + Lubra in Mustang'!"
      }
    ],
    "buzzwords": [
      "Naturalism (Svabhavavada) & Elemental Consciousness (Bhutacaitanyavada)",
      "Non-Absolutism (Anekantavada) & Sevenfold Conditional Predication (Saptabhangi Syadvada)",
      "Influx–Bondage–Stoppage–Shedding (Asrava–Bandha–Samvara–Nirjara)",
      "Dependent Origination (Pratityasamutpada) & Twelve Links (Dvadasa Nidana)",
      "Theory of Momentariness (Kshanikavada) & Causal Efficacy (Arthakriyakaritva)",
      "Vaibhashika (Direct Realism) vs Sautrantika (Inferential Realism)",
      "Storehouse Consciousness (Alayavijnana — Yogacara)",
      "Two Truths (Dvisatya) & Emptiness Free from the Fourfold Extremes (Catuskoti-vinirmukta Sunyata)",
      "Doctrine of Divine Freedom (Svatantryavada) & Manifestationism (Abhasavada — 36 Tattvas)",
      "Three Impurities (Trika Mala: Anava, Mayiya, Karma)",
      "Harmonious Union of Shiva and Shakti (Shiva–Shakti Samarasya) & Six Chakras (Shatcakra)",
      "Great Perfection (Dzogchen) & Rainbow Body (Jalu)"
    ]
  }
};

export const CHEATING_CODES_EN: Record<CourseId, CourseCheatingCode> = {
  ...EP705_TO_708_EN,
  ep709: CHEATING_CODES.ep709,
};
