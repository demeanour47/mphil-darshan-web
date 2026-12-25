# -*- coding: utf-8 -*-
"""
Lossless Content Extractor for RJU M.Phil. Eastern Philosophy (Semester II: EP 705 - EP 709).
Reads Print_Ready_Landscape_Two_Column/*.docx, Master Sanskrit Shloka Guides (.md/.typ),
EP 707 2082 Solved Question Bank, and EP 709 Nepali Companion into src/data/*.json.
"""
import json
import os
import re
import sys
from datetime import datetime, timezone

import docx
from docx.oxml.table import CT_Tbl
from docx.oxml.text.paragraph import CT_P
from docx.table import Table
from docx.text.paragraph import Paragraph

WEB_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MPHIL_ROOT = os.environ.get("MPHIL_SOURCE_DIR", os.path.join(WEB_ROOT, "source_docs"))
PR_DIR = os.path.join(MPHIL_ROOT, "Print_Ready_Landscape_Two_Column")
OUT_DATA = os.path.join(WEB_ROOT, "src", "data")
OUT_COURSES = os.path.join(OUT_DATA, "courses")
os.makedirs(OUT_COURSES, exist_ok=True)

sys.path.insert(0, os.path.dirname(__file__))
from ep707_2082_qb_data import EP706_CANONICAL_SHLOKAS, EP707_2082_QB_TOPICS
from ep709_nepali_data import EP709_NE_MAP

COURSE_SPECS = [
    {
        "id": "ep705",
        "code": "EP 705",
        "codeNp": "प्रा. द. ७०५",
        "filename": "MPhil 2nd Sem Sankhya and Yoga (EP 705) Study Material and Question Bank.docx",
        "titleEn": "Sankhya and Yoga Philosophy",
        "titleNp": "साङ्ख्य र योग दर्शन",
        "shortName": "साङ्ख्य-योग",
        "subtitle": "२५ तत्त्व, सत्कार्यवाद, त्रिगुण, अष्टाङ्ग योग, सप्तचक्र, समाधि र २०८२ प्रश्नबैंक (५५ प्रश्नोत्तर)",
        "professor": "दर्शनशास्त्र केन्द्रीय विभाग",
        "credits": "३ क्रेडिट / १०० पूर्णाङ्क (६० अन्तिम + ४० आन्तरिक)",
        "hoursBreakdown": "साङ्ख्य (२० घ.) + योग (२० घ.) + तुलनात्मक (८ घ.) = ४८ घण्टा",
        "defaultLang": "ne",
        "accentColor": "amber",
        "badgeGradient": "from-amber-500 to-orange-600",
        "keyHighlights": [
            "साङ्ख्यका २५ तत्त्व सृष्टि क्रम र सत्कार्यवाद (५ हेतु)",
            "त्रिगुण सहकार्य (प्रदीपवत्), त्रिविध दुःख र अनीश्वरवाद",
            "अष्टाङ्ग योग, सप्तचक्र, पञ्चक्लेश, समाधि र कैवल्य",
            "५५ पूर्ण प्रश्नोत्तर (२०८२ प्रश्नबैंक सहित)"
        ],
    },
    {
        "id": "ep706",
        "code": "EP 706",
        "codeNp": "प्रा. द. ७०६",
        "filename": "MPhil 2nd Sem Vaisheshika and Nyaya (EP 706) Study Material and Question Bank.docx",
        "titleEn": "Vaisheshika and Nyaya Philosophy",
        "titleNp": "न्याय र वैशेषिक दर्शन",
        "shortName": "न्याय-वैशेषिक",
        "subtitle": "सप्त पदार्थ, परमाणुवाद, पीलु-पिण्ड पाक, १६ न्याय पदार्थ, पञ्चावयव अनुमान र २०८२ प्रश्नबैंक",
        "professor": "दर्शनशास्त्र केन्द्रीय विभाग",
        "credits": "३ क्रेडिट / १०० पूर्णाङ्क (६० अन्तिम + ४० आन्तरिक)",
        "hoursBreakdown": "न्याय (१८ घ.) + वैशेषिक (१८ घ.) + तुलनात्मक (१२ घ.) = ४८ घण्टा",
        "defaultLang": "ne",
        "accentColor": "emerald",
        "badgeGradient": "from-emerald-500 to-teal-600",
        "keyHighlights": [
            "वैशेषिकका ७ पदार्थ (६ भाव + ४ अभाव), ९ द्रव्य र २४ गुण",
            "परमाणुवाद सृष्टि-क्रम र पीलुपाक vs पिण्डपाक विवाद",
            "न्याय १६ पदार्थ, १२ प्रमेय, पञ्चावयव अनुमान र ५ हेत्वाभास",
            "प्राचीन vs नव्य न्याय र समानतन्त्र विश्लेषण (३० प्रश्नोत्तर)"
        ],
    },
    {
        "id": "ep707",
        "code": "EP 707",
        "codeNp": "प्रा. द. ७०७",
        "filename": "MPhil 2nd Sem Purva Mimamsa and Vedanta Internal Evaluation Assignment.docx",
        "titleEn": "Purva Mimamsa and Vedanta",
        "titleNp": "पूर्वमीमांसा र वेदान्त दर्शन",
        "shortName": "मीमांसा-वेदान्त",
        "subtitle": "भाट्ट vs प्राभाकर, स्वतःप्रामाण्य, ५ वेदान्त सम्प्रदाय, त्रिसत्ता, पञ्चीकरण र २०८२ प्रश्नबैंक",
        "professor": "प्रा. डा. केशवशरण अर्याल",
        "credits": "३ क्रेडिट / १०० पूर्णाङ्क (६० अन्तिम + ४० आन्तरिक)",
        "hoursBreakdown": "पूर्वमीमांसा (२० घ.) + वेदान्त (२० घ.) + तुलनात्मक (८ घ.) = ४८ घण्टा",
        "defaultLang": "ne",
        "accentColor": "rose",
        "badgeGradient": "from-rose-500 to-pink-600",
        "keyHighlights": [
            "भाट्ट (५/६ पदार्थ, ११ द्रव्य, ६ प्रमाण) vs प्राभाकर (८ पदार्थ, शक्ति, ५ प्रमाण)",
            "अर्थापत्ति, अनुपलब्धि, अपूर्व (४ तह), वायु र शब्द प्रमाण विवाद",
            "अद्वैत, विशिष्टाद्वैत, द्वैताद्वैत, द्वैत र शुद्धाद्वैत तुलना",
            "त्रिसत्ता, अध्यास-विवर्त, पञ्चीकरण + सम्पूर्ण ३३+१३ प्रश्नोत्तर"
        ],
    },
    {
        "id": "ep708",
        "code": "EP 708",
        "codeNp": "प्रा. द. ७०८",
        "filename": "MPhil 2nd Sem Carvaka Jaina Bauddha Shaiva Shakta and Bon (EP 708) Reading Material and Solved Paper 2082.docx",
        "titleEn": "Carvaka, Jaina, Bauddha, Shaiva, Shakta & Bon",
        "titleNp": "चार्वाक, जैन, बौद्ध, शैव, शाक्त र बोन दर्शन",
        "shortName": "विशिष्ट दर्शन",
        "subtitle": "६ परम्पराको विस्तृत अध्ययन + सत्रान्त परीक्षा २०८२ को पूर्ण हल (४६ शीर्षक)",
        "professor": "प्रा. डा. वेदराज ज्ञवाली",
        "credits": "३ क्रेडिट / १०० पूर्णाङ्क (६० अन्तिम + ४० आन्तरिक)",
        "hoursBreakdown": "चार्वाक (५ घ.) + जैन (८ घ.) + बौद्ध (२५ घ.) + शैव-शाक्त-बोन (१० घ.) = ४८ घण्टा",
        "defaultLang": "ne",
        "accentColor": "violet",
        "badgeGradient": "from-violet-500 to-indigo-600",
        "keyHighlights": [
            "चार्वाक (४ भूत, देहात्मवाद, सुखवाद) र जैन (७ तत्त्व, कर्म-बन्ध, स्याद्वाद)",
            "बौद्ध प्रतीत्यसमुत्पाद (१२ निदान), क्षणिकवाद, अनात्मवाद, ४ सम्प्रदाय र ३ यान",
            "शैव ३६ तत्त्व (प्रत्यभिज्ञा), शाक्त श्रीविद्या-शक्तिपरिणाम र बोन जोङ्चेन",
            "सत्रान्त परीक्षा २०८२ (१२+३२+८+८ = ६० अङ्क) को पूर्ण समाधान"
        ],
    },
    {
        "id": "ep709",
        "code": "EP 709",
        "codeNp": "प्रा. द. ७०९",
        "filename": "MPhil 2nd Sem Seminar Academic Writing and Publication (EP 709) Reading Material and Solved Paper 2082.docx",
        "titleEn": "Seminar, Academic Writing and Publication",
        "titleNp": "गोष्ठी, प्राज्ञिक लेखन र प्रकाशन",
        "shortName": "गोष्ठी र लेखन",
        "subtitle": "Simple Academic English + Side-by-Side नेपाली अनुवाद Toggle (44 Topics & Solved 2082 Paper)",
        "professor": "Central Department of Philosophy, RJU",
        "credits": "3 Credits / 100 Marks (60 Final + 40 Internal)",
        "hoursBreakdown": "Unit 1 Seminar + Unit 2 Academic Writing + Unit 3 Publication + Unit 4 Solved 2082",
        "defaultLang": "en",
        "accentColor": "sky",
        "badgeGradient": "from-sky-500 to-blue-600",
        "keyHighlights": [
            "Seminar Planning (SMART, MECE), Presenter vs Critique, Grant & Brochure",
            "IMRaD Format, Swales CARS Intro, CRAAP Evaluation, Plagiarism & TEEL",
            "APA 7th Style, Peer Review, JIF vs SJR vs AIS vs H-Index & Predatory Flags",
            "Dual-language mode: Original Academic English + Simple नेपाली Toggle"
        ],
    },
]


def detect_topic_kind(course_id: str, sec_title: str) -> str:
    low = sec_title.lower()
    if "प्रश्नबैंक" in sec_title or "solved examination" in low or "समाधान" in sec_title:
        return "question_bank_2082"
    if "तुलनात्मक" in sec_title or "comparative" in low:
        return "comparative"
    if course_id in ("ep705", "ep706", "ep707") and ("प्रश्नोत्तर" in sec_title or "खण्ड १" in sec_title or "खण्ड २" in sec_title):
        return "professor_qa"
    return "unit"


def extract_marks(title: str):
    # Check Nepali and English mark markers inside H2 titles
    m_np = re.search(r"([०-९0-9]+)\s*अङ्क", title)
    if m_np:
        val = int(m_np.group(1).translate(str.maketrans("०१२३४५६७८९", "0123456789")))
        if val in (2, 8, 12):
            return val
    m_en = re.search(r"\[(\d+)\s*Marks?\]", title, re.I)
    if m_en:
        val = int(m_en.group(1))
        if val in (2, 8, 12):
            return val
    # Short heuristics for EP 705/706/708 QB headings
    if "प्रश्नबैंक ४" in title or "प्रश्न नं. ४" in title:
        return 2
    if "प्रश्नबैंक १" in title or "प्रश्न नं. १ (" in title:
        return 12
    if "प्रश्नबैंक २" in title or "प्रश्नबैंक ३" in title or "प्रश्न नं. २ (" in title or "प्रश्न नं. ३ (" in title:
        return 8
    return None


def parse_study_box(raw: str):
    lines = [l.strip() for l in raw.strip().split("\n") if l.strip()]
    box = {
        "rememberingCues": "",
        "thingsToRemember": "",
        "backgroundInfo": "",
    }
    for line in lines:
        if line in ("अध्ययन पेटिका (Study Box)", "Study Box"):
            continue
        if line.startswith("स्मरणीय सङ्केत (Remembering Cues):") or line.startswith("Remembering Cues:"):
            box["rememberingCues"] = line.split(":", 1)[1].strip()
        elif line.startswith("सम्झनैपर्ने मुख्य बुँदा (Things to Remember):") or line.startswith("Things to Remember:"):
            box["thingsToRemember"] = line.split(":", 1)[1].strip()
        elif line.startswith("पृष्ठभूमि तथा थप जानकारी (Background & Additional Info):") or line.startswith("Background & Additional Info:"):
            box["backgroundInfo"] = line.split(":", 1)[1].strip()
        elif line.startswith("English Explanation:"):
            box["englishExplanation"] = line.split(":", 1)[1].strip()
        else:
            # Append continuation line cleanly if any
            if box.get("englishExplanation"):
                box["englishExplanation"] += " " + line
            elif box["backgroundInfo"]:
                box["backgroundInfo"] += " " + line
            elif box["thingsToRemember"]:
                box["thingsToRemember"] += " " + line
            elif box["rememberingCues"]:
                box["rememberingCues"] += " " + line
    return box


def parse_multi_table(tbl: Table):
    rows_raw = [[c.text.strip() for c in row.cells] for row in tbl.rows]
    if not rows_raw:
        return None
    headers = rows_raw[0]
    rows = rows_raw[1:]
    return {"headers": headers, "rows": rows}


def sanitize_personal(text: str) -> str:
    # Strip any personal submission header lines from source documents
    if re.search(r"(Roll\s*12|रोल\s*नं\.|Submitted\s+by\s*:|प्रस्तुतकर्ता\s*:)", text, re.I):
        return ""
    return text


def parse_docx_course(spec: dict):
    path = os.path.join(PR_DIR, spec["filename"])
    doc = docx.Document(path)
    course_id = spec["id"]

    sections = []
    topics = []
    references = []

    cur_sec = None
    cur_topic = None
    in_refs = False
    sec_counter = 0
    topic_counter = 0

    for child in doc.element.body.iterchildren():
        if isinstance(child, CT_P):
            p = Paragraph(child, doc)
            st = p.style.name if p.style else ""
            text = p.text.strip()
            if not text:
                continue

            if st == "Heading 1":
                low = text.lower()
                if "references" in low or "सन्दर्भ ग्रन्थसूची" in text:
                    in_refs = True
                    cur_topic = None
                    continue
                in_refs = False
                sec_counter += 1
                sec_id = f"{course_id}-sec-{sec_counter}"
                # Avoid duplicate TOC placeholder H1 in EP 707 (skip H1 that has zero H2 children later)
                cur_sec = {
                    "id": sec_id,
                    "title": text,
                    "kind": detect_topic_kind(course_id, text),
                    "topicIds": [],
                }
                sections.append(cur_sec)
                cur_topic = None
                continue

            if in_refs:
                clean_ref = sanitize_personal(text)
                if clean_ref:
                    references.append(clean_ref)
                continue

            if st == "Heading 2":
                topic_counter += 1
                if cur_sec is None:
                    sec_counter += 1
                    cur_sec = {
                        "id": f"{course_id}-sec-{sec_counter}",
                        "title": "मुख्य खण्ड",
                        "kind": "unit",
                        "topicIds": [],
                    }
                    sections.append(cur_sec)
                tid = f"{course_id}-t-{topic_counter}"
                marks = extract_marks(text)
                cur_topic = {
                    "id": tid,
                    "courseId": course_id,
                    "order": topic_counter,
                    "sectionId": cur_sec["id"],
                    "sectionTitle": cur_sec["title"],
                    "kind": cur_sec["kind"],
                    "title": text,
                    "paragraphs": [],
                    "tables": [],
                }
                if marks is not None:
                    cur_topic["marks"] = marks
                topics.append(cur_topic)
                cur_sec["topicIds"].append(tid)
                continue

            # Regular paragraph inside active topic
            if cur_topic is not None:
                clean_t = sanitize_personal(text)
                if not clean_t:
                    continue
                bold_segs = [r.text.strip() for r in p.runs if r.bold and len(r.text.strip()) >= 8]
                # Detect if entire paragraph is a Sanskrit shloka / sutra block
                full_bold_ratio = sum(len(r.text.strip()) for r in p.runs if r.bold) / max(1, len(clean_t))
                is_shloka = (
                    full_bold_ratio > 0.75
                    and ("॥" in clean_t or "।" in clean_t or "सूत्र" in clean_t or "कारिका" in clean_t)
                    and len(clean_t) < 420
                )
                cur_topic["paragraphs"].append({
                    "text": clean_t,
                    "boldSegments": bold_segs,
                    **({"isShloka": True} if is_shloka else {}),
                })

        elif isinstance(child, CT_Tbl):
            tbl = Table(child, doc)
            if cur_topic is not None:
                if len(tbl.rows) == 1 and len(tbl.columns) == 1:
                    raw_box = tbl.rows[0].cells[0].text
                    cur_topic["studyBox"] = parse_study_box(raw_box)
                else:
                    parsed_tbl = parse_multi_table(tbl)
                    if parsed_tbl:
                        cur_topic["tables"].append(parsed_tbl)

    # Filter out empty placeholder H1 sections (e.g. EP 707's duplicate initial H1 header pair)
    sections = [s for s in sections if len(s["topicIds"]) > 0]

    # For EP 707: append the complete 13-question 2082 Question Bank & Solved Paper section
    if course_id == "ep707":
        qb_sec_id = "ep707-sec-2082-qb"
        qb_sec = {
            "id": qb_sec_id,
            "title": "खण्ड ३: सत्रान्त परीक्षा २०८२ : प्रश्नबैंक (Question Bank) आधारित पूर्ण समाधान",
            "kind": "question_bank_2082",
            "topicIds": [],
        }
        for idx, qt in enumerate(EP707_2082_QB_TOPICS, start=topic_counter + 1):
            t_item = {
                "id": qt["id"],
                "courseId": "ep707",
                "order": idx,
                "sectionId": qb_sec_id,
                "sectionTitle": qb_sec["title"],
                "kind": "question_bank_2082",
                "marks": qt["marks"],
                "questionRef": qt["questionRef"],
                "title": qt["title"],
                "paragraphs": qt["paragraphs"],
                "tables": [],
                "studyBox": qt["studyBox"],
            }
            topics.append(t_item)
            qb_sec["topicIds"].append(qt["id"])
        sections.append(qb_sec)
        references.extend([
            "Jaimini. (1987). Mimamsasutra with Shabarabhashya (Vols. 1–3; G. Jha, Trans.). Oriental Institute, Baroda.",
            "Kumarila Bhatta. (1978). Shlokavartika with Nyayaratnakara (G. Jha, Trans.). Sri Satguru Publications.",
            "Narayana Bhatta. (1975). Manameyodaya: An Elementary Treatise on Mimamsa (C. Kunhan Raja & S. S. Suryanarayana Sastri, Trans.). Adyar Library.",
            "Laugakshi Bhaskara. (1998). Arthasamgraha (D. V. Shastri, Ed.). Chaukhamba Surabharati Prakashan.",
            "सदानन्द योगेन्द्र. (वि.सं. २०६४). वेदान्तसारः (बद्रीनाथ शुक्ल, व्याख्याकार). वाराणसी: मोतीलाल बनारसीदास.",
            "विद्यारण्य मुनि. (वि.सं. २०६३). पञ्चदशी. गोरखपुर: गीताप्रेस.",
            "धर्मराजाध्वरीन्द्र. वेदान्तपरिभाषा. वाराणसी: चौखम्बा संस्कृत सीरीज.",
            "Hiriyanna, M. (1993). Outlines of Indian Philosophy. Delhi: Motilal Banarsidass.",
            "Dasgupta, S. (1922). A History of Indian Philosophy (Vols. 1–2). Cambridge University Press.",
            "Sharma, B. N. K. (2000). A History of the Dvaita School of Vedanta and Its Literature. Delhi: Motilal Banarsidass.",
        ])

    # For EP 709: merge complete Nepali companion across all 44 topics
    if course_id == "ep709":
        missing = []
        for t in topics:
            ne = EP709_NE_MAP.get(t["title"])
            if not ne:
                missing.append(t["title"])
            else:
                t["neTitle"] = ne["neTitle"]
                t["neParagraphs"] = ne["neParagraphs"]
                t["neStudyBox"] = ne["neStudyBox"]
        assert not missing, f"Missing EP 709 Nepali translations for: {missing}"

    return {
        "id": course_id,
        "code": spec["code"],
        "codeNp": spec["codeNp"],
        "titleEn": spec["titleEn"],
        "titleNp": spec["titleNp"],
        "shortName": spec["shortName"],
        "subtitle": spec["subtitle"],
        "professor": spec["professor"],
        "credits": spec["credits"],
        "hoursBreakdown": spec["hoursBreakdown"],
        "defaultLang": spec["defaultLang"],
        "accentColor": spec["accentColor"],
        "badgeGradient": spec["badgeGradient"],
        "keyHighlights": spec["keyHighlights"],
        "sections": sections,
        "topics": topics,
        "references": references,
    }


def parse_ep705_shlokas():
    path = os.path.join(MPHIL_ROOT, "Sankhya and Yoga Darshan/Master Sanskrit Shlokas Pronunciation and Commentary Guide.md")
    text = open(path, encoding="utf-8").read()
    # Fix known source OCR artifact cleanly
    text = text.replace("चेन्नैकान्तातPropertyतोऽभावात्", "चेन्नैकान्तात्यन्ततोऽभावात्")
    secs = re.split(r"\n## ", text)
    entries = []
    idx = 0
    for sec in secs[2:]:  # skip header + framework overview
        lines = sec.splitlines()
        title = lines[0].strip()
        if "सन्दर्भ" in title or "परिशिष्ट" in title:
            continue
        idx += 1
        meter_m = re.search(r"\*स्रोत / छन्द:\*\s*(.+)", sec)
        meter = meter_m.group(1).strip() if meter_m else ""
        verse_m = re.search(r"```sanskrit\s*(.*?)\s*```", sec, re.S)
        verse = re.sub(r"\n+", "\n", verse_m.group(1).strip()) if verse_m else ""
        if not verse:
            continue

        pad_m = re.search(r"\*\*पदच्छेद:\*\*\s*`?([^`\n]+)`?", sec)
        padachchheda = pad_m.group(1).strip() if pad_m else ""
        phon_m = re.search(r"\*\*ध्वन्यात्मक उच्चारण:\*\*\s*`([^`]+)`", sec, re.S)
        phonetics = phon_m.group(1).strip() if phon_m else ""
        guide_m = re.search(r"\*\*उच्चारण निर्देश:\*\*\s*(.+)", sec)
        pron_notes = guide_m.group(1).strip() if guide_m else ""
        ne_m = re.search(r"\*\*नेपाली भावार्थ:\*\*\s*(.+)", sec)
        nepali_meaning = ne_m.group(1).strip() if ne_m else ""
        imp_m = re.search(r"\*\*दार्शनिक पृष्ठभूमि एवं पाठ्यक्रम सम्बन्ध:\*\*\s*(.+)", sec)
        phil_import = imp_m.group(1).strip() if imp_m else ""
        en_m = re.search(r"\*\*Translation:\*\*\s*(.+)", sec)
        eng_trans = en_m.group(1).strip().strip("*\"") if en_m else ""
        com_m = re.search(r"\*\*Academic Commentary:\*\*\s*(.+)", sec)
        commentary = com_m.group(1).strip() if com_m else ""

        school = "योग दर्शन (Yoga)" if ("योगसूत्र" in title or "योगसूत्र" in verse) else (
            "साङ्ख्य-योग (Gītā)" if "गीता" in title else "साङ्ख्य दर्शन (Sāṅkhya)"
        )
        source = title.split(":", 1)[0].strip() if ":" in title else "साङ्ख्यकारिका / योगसूत्र"

        entries.append({
            "id": f"ep705-{idx:02d}",
            "courseId": "ep705",
            "school": school,
            "title": title,
            "source": source,
            "meter": meter,
            "verse": verse,
            "padachchheda": padachchheda,
            "phonetics": phonetics,
            "pronunciationNotes": pron_notes,
            "nepaliMeaning": nepali_meaning,
            "philosophicalImport": phil_import,
            "englishTranslation": eng_trans,
            "scholarlyCommentary": commentary,
        })
    return entries


def parse_ep707_shlokas():
    path = os.path.join(MPHIL_ROOT, "Mphil 2nd Semester Mimansha darsan /Master_Sanskrit_Shlokas_Pronunciation_and_Meaning_Guide.md")
    text = open(path, encoding="utf-8").read()
    secs = re.split(r"\n## ", text)
    entries = []
    for sec in secs[1:]:
        lines = sec.splitlines()
        title = lines[0].strip()
        if not re.match(r"^(MIM|VED|COM)-\d+", title):
            continue
        verse_m = re.search(r"```sanskrit\s*(.*?)\s*```", sec, re.S)
        verse = verse_m.group(1).strip() if verse_m else ""
        if not verse:
            continue
        src_m = re.search(r"\*\*.*स्रोत ग्रन्थ:\*\*\s*(.+)", sec)
        source = src_m.group(1).strip() if src_m else ""
        pad_m = re.search(r"\*\*पदच्छेद:\*\*\s*(.+)", sec)
        padachchheda = pad_m.group(1).strip() if pad_m else ""
        phon_m = re.search(r"\*\*ध्वन्यात्मक उच्चारण:\*\*\s*`([^`]+)`", sec)
        phonetics = phon_m.group(1).strip() if phon_m else ""
        pron_bullets = re.findall(r"^>\s*•\s*(.+)", sec, re.M)
        pron_notes = " ".join(pron_bullets)
        ne_m = re.search(r"\*\*सरल भावार्थ:\*\*\s*(.+)", sec)
        nepali_meaning = ne_m.group(1).strip() if ne_m else ""
        imp_m = re.search(r"\*\*दार्शनिक विश्लेषण:\*\*\s*(.+)", sec)
        phil_import = imp_m.group(1).strip() if imp_m else ""
        en_m = re.search(r"\*\*Translation:\*\*\s*(.+)", sec)
        eng_trans = en_m.group(1).strip().strip("*\"") if en_m else ""
        com_m = re.search(r"\*\*Philosophical Import:\*\*\s*(.+)", sec)
        commentary = com_m.group(1).strip() if com_m else ""

        school = (
            "पूर्वमीमांसा (Pūrva Mīmāṁsā)"
            if title.startswith("MIM")
            else ("वेदान्त (Vedānta)" if title.startswith("VED") else "मीमांसा-वेदान्त तुलना (Comparative)")
        )
        sid = title.split(":", 1)[0].strip().lower()
        entries.append({
            "id": f"ep707-{sid}",
            "courseId": "ep707",
            "school": school,
            "title": title,
            "source": source,
            "verse": verse,
            "padachchheda": padachchheda,
            "phonetics": phonetics,
            "pronunciationNotes": pron_notes,
            "nepaliMeaning": nepali_meaning,
            "philosophicalImport": phil_import,
            "englishTranslation": eng_trans,
            "scholarlyCommentary": commentary,
        })
    return entries


def parse_ep708_shlokas():
    path = os.path.join(
        MPHIL_ROOT,
        "Special Study of Carvaka, Jaina, Bauddha, Shaiva, Shakta, and Bon Philosophy/Master Sanskrit Shlokas Pronunciation and Bilingual Commentary Guide.typ",
    )
    text = open(path, encoding="utf-8").read()

    entries = []
    pos = 0
    while True:
        idx = text.find("#verse_card(", pos)
        if idx == -1:
            break
        # Parse balanced parentheses skipping inside [...] or "..."
        i = idx + len("#verse_card(")
        args = []
        cur = []
        paren_depth = 1
        bracket_depth = 0
        in_str = False
        while i < len(text) and paren_depth > 0:
            ch = text[i]
            if ch == "\\" and in_str and i + 1 < len(text):
                cur.append(ch)
                cur.append(text[i + 1])
                i += 2
                continue
            if ch == '"' and bracket_depth == 0:
                in_str = not in_str
                cur.append(ch)
                i += 1
                continue
            if not in_str:
                if ch == "[":
                    bracket_depth += 1
                    cur.append(ch)
                elif ch == "]":
                    bracket_depth = max(0, bracket_depth - 1)
                    cur.append(ch)
                elif bracket_depth == 0:
                    if ch == "(":
                        paren_depth += 1
                        cur.append(ch)
                    elif ch == ")":
                        paren_depth -= 1
                        if paren_depth == 0:
                            args.append("".join(cur).strip())
                            break
                        cur.append(ch)
                    elif ch == "," and paren_depth == 1:
                        args.append("".join(cur).strip())
                        cur = []
                    else:
                        cur.append(ch)
                else:
                    cur.append(ch)
            else:
                cur.append(ch)
            i += 1
        pos = i + 1

        def clean_arg(s: str) -> str:
            s = s.strip()
            if (s.startswith('"') and s.endswith('"')) or (s.startswith("[") and s.endswith("]")):
                s = s[1:-1]
            s = s.replace('\\"', '"')
            return s.strip()

        if len(args) >= 12:
            vid = clean_arg(args[0])
            entries.append({
                "id": f"ep708-{int(vid):02d}" if vid.isdigit() else f"ep708-{vid}",
                "courseId": "ep708",
                "school": clean_arg(args[1]),
                "title": clean_arg(args[2]),
                "source": clean_arg(args[3]),
                "meter": clean_arg(args[4]),
                "verse": clean_arg(args[5]),
                "padachchheda": clean_arg(args[6]),
                "phonetics": clean_arg(args[7]),
                "nepaliMeaning": clean_arg(args[8]),
                "philosophicalImport": clean_arg(args[9]),
                "englishTranslation": clean_arg(args[10]),
                "scholarlyCommentary": clean_arg(args[11]),
            })
    return entries


def main():
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "totalTopics": 0,
        "totalShlokas": 0,
        "total2082Questions": 0,
        "courses": {},
    }

    all_shlokas = []
    sh705 = parse_ep705_shlokas()
    sh706 = EP706_CANONICAL_SHLOKAS
    sh707 = parse_ep707_shlokas()
    sh708 = parse_ep708_shlokas()
    all_shlokas.extend(sh705 + sh706 + sh707 + sh708)

    sh_counts = {
        "ep705": len(sh705),
        "ep706": len(sh706),
        "ep707": len(sh707),
        "ep708": len(sh708),
        "ep709": 0,
    }

    qb_total = 0
    for spec in COURSE_SPECS:
        cdata = parse_docx_course(spec)
        out_path = os.path.join(OUT_COURSES, f"{spec['id']}.json")
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(cdata, f, ensure_ascii=False, indent=2)

        qb_cnt = sum(1 for t in cdata["topics"] if t["kind"] == "question_bank_2082")
        qb_total += qb_cnt
        manifest["totalTopics"] += len(cdata["topics"])
        manifest["courses"][spec["id"]] = {
            "topicsCount": len(cdata["topics"]),
            "shlokasCount": sh_counts[spec["id"]],
            "sectionsCount": len(cdata["sections"]),
            "qb2082Count": qb_cnt,
            "tablesCount": sum(len(t["tables"]) for t in cdata["topics"]),
            "boxesCount": sum(1 for t in cdata["topics"] if t.get("studyBox")),
        }
        print(
            f"[{spec['code']}] sections={len(cdata['sections'])}, topics={len(cdata['topics'])}, "
            f"qb2082={qb_cnt}, boxes={manifest['courses'][spec['id']]['boxesCount']}, "
            f"tables={manifest['courses'][spec['id']]['tablesCount']}, refs={len(cdata['references'])}, "
            f"shlokas={sh_counts[spec['id']]}"
        )

    manifest["totalShlokas"] = len(all_shlokas)
    manifest["total2082Questions"] = qb_total

    with open(os.path.join(OUT_DATA, "shlokas.json"), "w", encoding="utf-8") as f:
        json.dump(all_shlokas, f, ensure_ascii=False, indent=2)
    with open(os.path.join(OUT_DATA, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print("TOTAL TOPICS:", manifest["totalTopics"])
    print("TOTAL SHLOKAS:", manifest["totalShlokas"])
    print("TOTAL 2082 QB QUESTIONS:", manifest["total2082Questions"])


if __name__ == "__main__":
    main()
