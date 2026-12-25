# -*- coding: utf-8 -*-
"""
Lossless Syllabus-Aligned Main Study Notes Extractor for EP 705 - EP 709.
Copies structured textbook chapters, sutras, callouts, and comparison tables from
official course guides (.md / .typ / bilingual EP 709 modules) into
src/data/syllabus/{ep705..ep709}.json — zero raw PDF/DOCX attachments, zero personal PII.
"""
import json
import os
import re

WEB_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MPHIL_ROOT = os.environ.get("MPHIL_SOURCE_DIR", os.path.join(WEB_ROOT, "source_docs"))
OUT_SYLLABUS = os.path.join(WEB_ROOT, "src", "data", "syllabus")
os.makedirs(OUT_SYLLABUS, exist_ok=True)

PERSONAL_RE = re.compile(
    r"(Roll\s*No\.?\s*:?\s*\d+|रोल\s*नं\.?\s*:?\s*[०-९0-9]+|Submitted\s+by\s*:|प्रस्तुतकर्ता\s*:)",
    re.I,
)


def clean_text(s: str) -> str:
    if not s:
        return ""
    s = s.replace("\r\n", "\n").replace("\r", "\n")
    s = s.replace("मानविकी तथा सामाजिक शास्त्र सङ्काय", "मानविकी तथा न्याय सङ्काय")
    # Strip any accidental personal metadata lines
    lines = []
    for line in s.split("\n"):
        if PERSONAL_RE.search(line):
            continue
        lines.append(line)
    s = "\n".join(lines)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def normalize_inline_typst(s: str) -> str:
    """Convert Typst inline styling into clean Markdown-bold / clean Unicode text."""
    if not s:
        return ""
    s = s.replace("\\#", "#").replace("\\*", "*").replace("\\_", "_")
    # Unwrap color/box wrappers iteratively from innermost outward (allowing 1-level nested parens like rgb(...))
    paren_inner = r"(?:[^()]|\([^()]*\))*"
    for _ in range(8):
        prev = s
        s = re.sub(r"#(?:hl|hlb|hlg|strong)\[([^\[\]]*)\]", r"**\1**", s)
        s = re.sub(r"#(?:emph|italic)\[([^\[\]]*)\]", r"\1", s)
        s = re.sub(rf"#text\({paren_inner}\)\[([^\[\]]*)\]", r"\1", s)
        s = re.sub(rf"#highlight\({paren_inner}\)\[([^\[\]]*)\]", r"**\1**", s)
        s = re.sub(rf"#align\({paren_inner}\)\[([^\[\]]*)\]", r"\1", s)
        s = re.sub(rf"#block\({paren_inner}\)\[([^\[\]]*)\]", r"\1", s)
        s = re.sub(rf"#rect\({paren_inner}\)\[([^\[\]]*)\]", r"\1", s)
        if s == prev:
            break
    # Convert Typst *bold* and _italic_
    s = re.sub(r"(?<!\*)\*([^\*\n]{1,160}?)\*(?!\*)", r"**\1**", s)
    s = re.sub(r"(?<!_)_([^_\n]{1,120}?)_(?!_)", r"\1", s)
    # Collapse redundant multiple stars like ****text**** -> **text**
    s = re.sub(r"\*{3,}", "**", s)
    # Strip trailing backslash hard breaks in Typst paragraphs
    s = re.sub(r"\s*\\\s*$", "", s, flags=re.M)
    s = re.sub(r"\s+\\\s+", " ", s)
    return clean_text(s)


def strip_md_bold(s: str) -> str:
    return re.sub(r"\*\*([^*]+)\*\*", r"\1", clean_text(s))


def parse_md_table(block_lines: list[str]) -> dict | None:
    rows = []
    for ln in block_lines:
        stripped = ln.strip()
        if not stripped.startswith("|"):
            continue
        cells = [clean_text(c) for c in stripped.strip("|").split("|")]
        if all(re.fullmatch(r"[:\-\s—]+", c or "-") for c in cells):
            continue
        rows.append(cells)
    if len(rows) < 2:
        return None
    width = len(rows[0])
    norm_rows = []
    for r in rows[1:]:
        if len(r) < width:
            r = r + [""] * (width - len(r))
        elif len(r) > width:
            r = r[:width]
        norm_rows.append(r)
    return {"headers": [strip_md_bold(h) for h in rows[0]], "rows": norm_rows}


def make_topic(order: int, prefix: str, title: str) -> dict:
    return {
        "id": f"{prefix}-t{order}",
        "order": order,
        "title": strip_md_bold(title),
        "paragraphs": [],
        "bullets": [],
        "sutras": [],
        "callouts": [],
        "tables": [],
    }


def parse_markdown_chapters(
    md_text: str,
    prefix: str,
    skip_chapter_patterns: list[str] | None = None,
    chapter_level: int = 2,
) -> list[dict]:
    """
    Parses a comprehensive course Markdown file into Chapters -> Topics.
    In EP 705 guides, `## ` is Chapter and `### ` / `#### ` are Topics.
    In EP 707 guides, `# खण्ड ...` is Chapter and `## ` / `### ` are Topics.
    """
    skip_pats = [re.compile(p, re.I) for p in (skip_chapter_patterns or [])]
    lines = md_text.replace("\r\n", "\n").splitlines()

    chapters = []
    cur_chap = None
    cur_topic = None
    topic_counter = 0
    chap_counter = 0
    skip_cur_chap = False

    i = 0
    n = len(lines)

    def ensure_topic(default_title: str = "मूल विवरण") -> dict | None:
        nonlocal topic_counter, cur_topic
        if skip_cur_chap or cur_chap is None:
            return None
        if cur_topic is None:
            topic_counter += 1
            cur_topic = make_topic(topic_counter, prefix, default_title)
            cur_chap["topics"].append(cur_topic)
        return cur_topic

    while i < n:
        ln = lines[i]
        s = ln.strip()

        # Heading detection
        hm = re.match(r"^(#{1,4})\s+(.+)$", s)
        if hm:
            lvl = len(hm.group(1))
            htitle = strip_md_bold(hm.group(2))

            # Skip cover/TOC headings
            if any(
                k in htitle
                for k in (
                    "विस्तृत विषय-सूची",
                    "Table of Contents",
                    "M.Phil. in Philosophy",
                    "ग्रन्थ परिचय तथा अध्ययन मार्गदर्शिका",
                )
            ):
                i += 1
                continue

            if lvl <= chapter_level:
                # In EP 705, '#' is doc title while '##' are numbered chapters
                if chapter_level == 2 and lvl == 1:
                    i += 1
                    continue
                if any(p.search(htitle) for p in skip_pats):
                    skip_cur_chap = True
                    cur_topic = None
                    i += 1
                    continue
                skip_cur_chap = False
                chap_counter += 1
                cur_chap = {
                    "id": f"{prefix}-ch{chap_counter}",
                    "title": htitle,
                    "topics": [],
                }
                chapters.append(cur_chap)
                cur_topic = None
                i += 1
                continue
            else:
                if skip_cur_chap or cur_chap is None:
                    i += 1
                    continue
                if lvl == chapter_level + 1:
                    topic_counter += 1
                    cur_topic = make_topic(topic_counter, prefix, htitle)
                    cur_chap["topics"].append(cur_topic)
                else:
                    # lvl == 4 subheading inside an existing topic
                    t = ensure_topic(cur_chap["title"])
                    if t is not None:
                        t["paragraphs"].append(f"**{htitle}**")
                i += 1
                continue

        if skip_cur_chap or cur_chap is None:
            i += 1
            continue

        if not s or s == "---":
            i += 1
            continue

        # Markdown Table
        if s.startswith("|"):
            tbl_lines = []
            while i < n and lines[i].strip().startswith("|"):
                tbl_lines.append(lines[i])
                i += 1
            tbl = parse_md_table(tbl_lines)
            if tbl:
                t = ensure_topic(cur_chap["title"])
                if t is not None:
                    t["tables"].append(tbl)
            continue

        # Blockquote (shloka / mnemonic / citation)
        if s.startswith(">"):
            quote_lines = []
            while i < n and (
                lines[i].strip().startswith(">")
                or (
                    lines[i].strip() != ""
                    and not lines[i].strip().startswith(("#", "|", "-", "*", "---"))
                    and not re.match(r"^\*\*\[", lines[i].strip())
                )
            ):
                qline = re.sub(r"^>\s?", "", lines[i].strip())
                if qline:
                    quote_lines.append(qline)
                i += 1
            full_q = clean_text("\n".join(quote_lines))
            if full_q:
                t = ensure_topic(cur_chap["title"])
                if t is not None:
                    if "स्मरण" in full_q or "Mnemonic" in full_q or "💡" in full_q:
                        first, *rest = full_q.split("\n", 1)
                        t["callouts"].append(
                            {
                                "kind": "mnemonic",
                                "title": strip_md_bold(first),
                                "body": clean_text(rest[0]) if rest else full_q,
                            }
                        )
                    elif (
                        "श्लोक" in full_q
                        or "प्रमाण" in full_q
                        or "॥" in full_q
                        or "।।" in full_q
                        or "“" in full_q
                    ):
                        t["sutras"].append(
                            {
                                "verse": strip_md_bold(full_q),
                                "ref": "",
                                "meaning": "",
                            }
                        )
                    else:
                        t["callouts"].append(
                            {
                                "kind": "citation",
                                "title": "शास्त्रीय सन्दर्भ",
                                "body": clean_text(full_q),
                            }
                        )
            continue

        # Explicit **[स्मृति-सहायक सूत्र ...]** box in EP 707
        if re.match(r"^\*\*\[(स्मृति|सङ्क्षिप्त|तुलना|दार्शनिक|मुख्य|परीक्षा)", s):
            box_lines = [s]
            i += 1
            while i < n and lines[i].strip() != "" and not lines[i].strip().startswith(("#", "|", "---", ">")):
                box_lines.append(lines[i].strip())
                i += 1
            t = ensure_topic(cur_chap["title"])
            if t is not None:
                t["callouts"].append(
                    {
                        "kind": "mnemonic" if "स्मृति" in s else "concept",
                        "title": strip_md_bold(box_lines[0]).strip("[]"),
                        "body": clean_text("\n".join(box_lines[1:])),
                    }
                )
            continue

        # Bullet item
        if re.match(r"^[-*•]\s+", s):
            btxt = clean_text(re.sub(r"^[-*•]\s+", "", s))
            if btxt and not PERSONAL_RE.search(btxt):
                t = ensure_topic(cur_chap["title"])
                if t is not None:
                    t["bullets"].append(btxt)
            i += 1
            continue

        # Skip boilerplate preamble before first '##' chapter in EP 707 if needed
        para_lines = [s]
        i += 1
        while (
            i < n
            and lines[i].strip() != ""
            and not lines[i].strip().startswith(("#", "|", ">", "-", "*", "---"))
            and not re.match(r"^\*\*\[", lines[i].strip())
        ):
            para_lines.append(lines[i].strip())
            i += 1
        ptxt = clean_text(" ".join(para_lines))
        if ptxt and not PERSONAL_RE.search(ptxt):
            t = ensure_topic(cur_chap["title"])
            if t is not None:
                t["paragraphs"].append(ptxt)

    # Prune empty chapters/topics
    cleaned_chaps = []
    for ch in chapters:
        ch["topics"] = [
            tp
            for tp in ch["topics"]
            if tp["paragraphs"] or tp["bullets"] or tp["sutras"] or tp["callouts"] or tp["tables"]
        ]
        if ch["topics"]:
            cleaned_chaps.append(ch)
    return cleaned_chaps


# ==============================================================================
# BALANCED TYPST MACRO PARSER (EP 706 & EP 708)
# ==============================================================================
def extract_balanced(text: str, start_idx: int, open_ch: str, close_ch: str) -> tuple[str, int]:
    depth = 0
    in_str = False
    i = start_idx
    n = len(text)
    buf = []
    while i < n:
        ch = text[i]
        if ch == '"' and (i == 0 or text[i - 1] != "\\"):
            in_str = not in_str
            buf.append(ch)
            i += 1
            continue
        if not in_str:
            if ch == open_ch:
                depth += 1
                if depth > 1:
                    buf.append(ch)
            elif ch == close_ch:
                depth -= 1
                if depth == 0:
                    return "".join(buf), i + 1
                buf.append(ch)
            else:
                buf.append(ch)
        else:
            buf.append(ch)
        i += 1
    return "".join(buf), n


def split_top_level_args(arg_str: str) -> list[str]:
    args = []
    buf = []
    paren_d = 0
    brack_d = 0
    brace_d = 0
    in_str = False
    i = 0
    while i < len(arg_str):
        c = arg_str[i]
        if c == '"' and (i == 0 or arg_str[i - 1] != "\\"):
            in_str = not in_str
            buf.append(c)
        elif not in_str:
            if c == "(":
                paren_d += 1
                buf.append(c)
            elif c == ")":
                paren_d -= 1
                buf.append(c)
            elif c == "[":
                brack_d += 1
                buf.append(c)
            elif c == "]":
                brack_d -= 1
                buf.append(c)
            elif c == "{":
                brace_d += 1
                buf.append(c)
            elif c == "}":
                brace_d -= 1
                buf.append(c)
            elif c == "," and paren_d == 0 and brack_d == 0 and brace_d == 0:
                item = "".join(buf).strip()
                if item:
                    args.append(item)
                buf = []
            else:
                buf.append(c)
        else:
            buf.append(c)
        i += 1
    tail = "".join(buf).strip()
    if tail:
        args.append(tail)
    return args


def unquote_typst_val(v: str) -> str:
    v = v.strip()
    if v.startswith('"') and v.endswith('"') and len(v) >= 2:
        v = v[1:-1]
    elif v.startswith("[") and v.endswith("]") and len(v) >= 2:
        v = v[1:-1]
    return normalize_inline_typst(v.replace('\\"', '"'))


def parse_typst_body_segments(body: str) -> list[str]:
    """Extract clean paragraphs / bullets from inside a Typst [block]."""
    out = []
    for raw in body.splitlines():
        s = raw.strip()
        if not s:
            continue
        if s.startswith(("#v(", "#line(", "#pagebreak")):
            continue
        s = normalize_inline_typst(s)
        if s:
            out.append(s)
    return out


def parse_typst_table(arg_str: str) -> dict | None:
    items = split_top_level_args(arg_str)
    cols_count = 0
    cells = []
    for it in items:
        m = re.match(r"^\s*columns\s*:\s*\(([^)]+)\)", it)
        if m:
            cols_count = len([x for x in m.group(1).split(",") if x.strip()])
            continue
        if re.match(r"^\s*columns\s*:\s*(\d+)", it):
            cols_count = int(re.match(r"^\s*columns\s*:\s*(\d+)", it).group(1))
            continue
        if re.match(r"^\s*(stroke|fill|inset|align|gutter)\s*:", it):
            continue
        if it.startswith("[") and it.endswith("]"):
            inner = it[1:-1]
            # Handle table.header(...) if present
            cells.append(strip_md_bold(normalize_inline_typst(inner)))
        elif it.startswith("table.header("):
            hdr_inner = it[len("table.header(") : -1]
            for hc in split_top_level_args(hdr_inner):
                if hc.startswith("[") and hc.endswith("]"):
                    cells.append(strip_md_bold(normalize_inline_typst(hc[1:-1])))
    if cols_count <= 0 or len(cells) < cols_count * 2:
        return None
    headers = cells[:cols_count]
    rows = []
    for idx in range(cols_count, len(cells), cols_count):
        chunk = cells[idx : idx + cols_count]
        if len(chunk) < cols_count:
            chunk = chunk + [""] * (cols_count - len(chunk))
        rows.append(chunk)
    return {"headers": headers, "rows": rows}


def parse_typst_chapters(
    typ_text: str,
    prefix: str,
    start_marker: str = "= ",
    stop_markers: list[str] | None = None,
    chapter_level: int = 1,
    skip_section_patterns: list[str] | None = None,
) -> list[dict]:
    """
    Converts a Devanagari Typst textbook into Chapters -> Topics -> Paragraphs/Bullets/Sutras/Callouts/Tables.
    For EP 706, chapter_level=2 (`== ` = Chapters inside a Unit), `=== ` = Topics (or fallback if no `===`).
    For EP 708, chapter_level=1 (`= ` = Chapters inside a Unit), `== ` = Topics (or skipping Khands like `= खण्ड क`).
    """
    idx_start = typ_text.find(start_marker)
    if idx_start == -1:
        idx_start = 0
    txt = typ_text[idx_start:]

    if stop_markers:
        earliest = len(txt)
        for sm in stop_markers:
            pos = txt.find(sm)
            if pos != -1 and pos < earliest:
                earliest = pos
        txt = txt[:earliest]

    skip_pats = [re.compile(p, re.I) for p in (skip_section_patterns or [])]

    chapters = []
    cur_chap = None
    cur_topic = None
    chap_counter = 0
    topic_counter = 0
    skip_cur = False

    def ensure_topic(default_title: str = "मूल विवेचना") -> dict | None:
        nonlocal cur_topic, topic_counter
        if skip_cur or cur_chap is None:
            return None
        if cur_topic is None:
            topic_counter += 1
            cur_topic = make_topic(topic_counter, prefix, default_title)
            cur_chap["topics"].append(cur_topic)
        return cur_topic

    i = 0
    n = len(txt)
    para_buf = []

    def flush_para():
        nonlocal para_buf
        if not para_buf:
            return
        raw = " ".join(para_buf)
        para_buf = []
        txt_clean = normalize_inline_typst(raw)
        if not txt_clean or PERSONAL_RE.search(txt_clean):
            return
        t = ensure_topic(cur_chap["title"] if cur_chap else "विवरण")
        if t is not None:
            t["paragraphs"].append(txt_clean)

    while i < n:
        # Check line start
        line_start = (i == 0 or txt[i - 1] == "\n")

        if line_start:
            # Skip comments
            if txt.startswith("//", i):
                nl = txt.find("\n", i)
                i = n if nl == -1 else nl + 1
                continue

            # Headings: `= `, `== `, `=== `
            hm = re.match(r"^(={1,4})\s+([^\n]+)", txt[i:])
            if hm:
                flush_para()
                lvl = len(hm.group(1))
                htitle = strip_md_bold(normalize_inline_typst(hm.group(2)))
                nl = txt.find("\n", i)
                i = n if nl == -1 else nl + 1

                if any(p.search(htitle) for p in skip_pats):
                    skip_cur = True
                    cur_topic = None
                    continue

                # In EP 708 Unit 4, `= खण्ड क : शैव दर्शन` wraps chapters `== अध्याय १ ...`
                if chapter_level == 1 and re.match(r"^खण्ड\s+[कखगघ]", htitle):
                    # Wait: treat Khand label cleanly as prefix or promote chapters?
                    # If Unit 4 uses `= खण्ड` -> `== अध्याय`, we promote `== अध्याय` as chapters below
                    skip_cur = False
                    continue

                eff_level = lvl
                if chapter_level == 1 and re.match(r"^(अध्याय|१[०१२]\.)", htitle) and lvl == 2:
                    eff_level = 1

                if eff_level <= chapter_level:
                    if chapter_level == 2 and lvl == 1:
                        # Top Khand wrapper in EP 706 (handled by caller per Unit slice)
                        skip_cur = False
                        continue
                    skip_cur = False
                    chap_counter += 1
                    cur_chap = {
                        "id": f"{prefix}-ch{chap_counter}",
                        "title": htitle,
                        "topics": [],
                    }
                    chapters.append(cur_chap)
                    cur_topic = None
                elif eff_level == chapter_level + 1:
                    if skip_cur or cur_chap is None:
                        continue
                    topic_counter += 1
                    cur_topic = make_topic(topic_counter, prefix, htitle)
                    cur_chap["topics"].append(cur_topic)
                else:
                    if skip_cur or cur_chap is None:
                        continue
                    t = ensure_topic(cur_chap["title"])
                    if t is not None:
                        t["paragraphs"].append(f"**{htitle}**")
                continue

            # Typst Bullet lines `- ...` or `+ ...`
            bm = re.match(r"^\s*[-+]\s+([^\n]+)", txt[i:])
            if bm:
                flush_para()
                btxt = normalize_inline_typst(bm.group(1))
                nl = txt.find("\n", i)
                i = n if nl == -1 else nl + 1
                if btxt and not PERSONAL_RE.search(btxt):
                    t = ensure_topic(cur_chap["title"] if cur_chap else "विवरण")
                    if t is not None:
                        t["bullets"].append(btxt)
                continue

            # Ignore standalone Typst visual commands like #v(...), #pagebreak(), #line(...), #align(...)
            if re.match(r"^\s*#(v|pagebreak|line|set|show|let)\b", txt[i:]):
                flush_para()
                nl = txt.find("\n", i)
                i = n if nl == -1 else nl + 1
                continue

            # Block Macros at line start
            mm = re.match(
                r"^\s*#(sutra_para|shloka|insight_para|mnemonic|debate_box|concept|keypoint|table)\s*\(",
                txt[i:],
            )
            if mm:
                flush_para()
                macro = mm.group(1)
                paren_pos = txt.find("(", i)
                arg_str, next_idx = extract_balanced(txt, paren_pos, "(", ")")
                i = next_idx
                # Optional trailing `[...]` body argument on insight_para / etc.
                after_ws = i
                while after_ws < n and txt[after_ws] in " \t\n":
                    after_ws += 1
                trailing_body = ""
                if after_ws < n and txt[after_ws] == "[":
                    trailing_body, i = extract_balanced(txt, after_ws, "[", "]")

                if skip_cur or cur_chap is None:
                    continue
                t = ensure_topic(cur_chap["title"])
                if t is None:
                    continue

                if macro == "table":
                    tbl = parse_typst_table(arg_str)
                    if tbl:
                        t["tables"].append(tbl)
                    continue

                args = split_top_level_args(arg_str)
                named = {}
                pos_args = []
                for a in args:
                    kv = re.match(r"^([a-zA-Z_]+)\s*:\s*(.+)$", a, re.S)
                    if kv:
                        named[kv.group(1)] = unquote_typst_val(kv.group(2))
                    else:
                        pos_args.append(unquote_typst_val(a))

                if macro == "sutra_para":
                    t["sutras"].append(
                        {
                            "verse": pos_args[0] if pos_args else "",
                            "ref": named.get("ref", ""),
                            "meaning": named.get("artha", ""),
                        }
                    )
                elif macro == "shloka":
                    sa = pos_args[0] if len(pos_args) > 0 else named.get("sa", "")
                    ne = pos_args[1] if len(pos_args) > 1 else named.get("ne", "")
                    exp = pos_args[2] if len(pos_args) > 2 else named.get("exp", "")
                    meaning = ne + (f" — {exp}" if exp else "")
                    t["sutras"].append({"verse": sa, "ref": "", "meaning": meaning})
                elif macro == "insight_para":
                    tag = named.get("tag", "स्मरण सूत्र")
                    body_txt = "\n".join(parse_typst_body_segments(trailing_body))
                    t["callouts"].append({"kind": "mnemonic", "title": tag, "body": body_txt})
                elif macro == "mnemonic":
                    code = pos_args[0] if len(pos_args) > 0 else ""
                    title = pos_args[1] if len(pos_args) > 1 else ""
                    raw_items = ""
                    # extract raw `[items]` cleanly for bullets
                    raw_args = split_top_level_args(arg_str)
                    if len(raw_args) >= 3:
                        ri = raw_args[2].strip()
                        if ri.startswith("[") and ri.endswith("]"):
                            raw_items = "\n".join(parse_typst_body_segments(ri[1:-1]))
                    full_title = f"स्मृति सूत्र ({code}): {title}" if code else title
                    t["callouts"].append({"kind": "mnemonic", "title": full_title, "body": raw_items})
                elif macro == "debate_box":
                    opp = pos_args[0] if len(pos_args) > 0 else ""
                    obj = pos_args[1] if len(pos_args) > 1 else ""
                    rep = pos_args[2] if len(pos_args) > 2 else ""
                    t["callouts"].append(
                        {
                            "kind": "debate",
                            "title": f"दार्शनिक विवाद (पूर्वपक्ष बनाम उत्तरपक्ष) — {opp}",
                            "body": f"**पूर्वपक्षको आक्षेप:** {obj}\n**उत्तरपक्ष तथा समाधान:** {rep}",
                        }
                    )
                elif macro in ("concept", "keypoint"):
                    title = pos_args[0] if len(pos_args) > 0 else "मुख्य अवधारणा"
                    raw_args = split_top_level_args(arg_str)
                    body_txt = pos_args[1] if len(pos_args) > 1 else ""
                    if len(raw_args) >= 2 and raw_args[1].strip().startswith("["):
                        body_txt = "\n".join(parse_typst_body_segments(raw_args[1].strip()[1:-1]))
                    t["callouts"].append({"kind": "concept", "title": title, "body": body_txt})
                continue

        # Blank line flushes paragraph
        if txt[i] == "\n":
            # Peek if next line is empty
            if i + 1 < n and txt[i + 1] == "\n":
                flush_para()
                while i < n and txt[i] == "\n":
                    i += 1
            else:
                para_buf.append(" ")
                i += 1
        else:
            nl = txt.find("\n", i)
            end = n if nl == -1 else nl
            chunk = txt[i:end].strip()
            if chunk:
                para_buf.append(chunk)
            i = end

    flush_para()

    cleaned_chaps = []
    for ch in chapters:
        ch["topics"] = [
            tp
            for tp in ch["topics"]
            if tp["paragraphs"] or tp["bullets"] or tp["sutras"] or tp["callouts"] or tp["tables"]
        ]
        if ch["topics"]:
            cleaned_chaps.append(ch)
    return cleaned_chaps


def read_src(rel: str) -> str:
    return open(os.path.join(MPHIL_ROOT, rel), encoding="utf-8").read()


def summarize_unit(chaps: list[dict]) -> tuple[int, int, int]:
    topics = sum(len(c["topics"]) for c in chaps)
    tables = sum(len(t["tables"]) for c in chaps for t in c["topics"])
    return len(chaps), topics, tables


def write_course_syllabus(course_id: str, data: dict):
    out_path = os.path.join(OUT_SYLLABUS, f"{course_id}.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    chaps = sum(u_count for u_count in [len(u["chapters"]) for u in data["units"]])
    topics = data["totalTopics"]
    tables = data["totalTables"]
    print(f"✓ {course_id}.json -> {len(data['units'])} units | {chaps} chapters | {topics} topics | {tables} tables | {os.path.getsize(out_path)/1024:.1f} KB")


# ==============================================================================
# BUILD ALL 5 COURSES
# ==============================================================================
def build_ep705():
    u1_chaps = parse_markdown_chapters(
        read_src("Sankhya and Yoga Darshan/Chapter 1 Sankhya Darshan/Sankhya Darshan Comprehensive Study Guide.md"),
        prefix="ep705-u1",
        skip_chapter_patterns=[r"परीक्षा प्रश्न-बैङ्क", r"^१[१२]\."],
        chapter_level=2,
    )
    u2_chaps = parse_markdown_chapters(
        read_src("Sankhya and Yoga Darshan/Chapter 2 Yoga Darshan/Yoga Darshan Comprehensive Study Guide.md"),
        prefix="ep705-u2",
        skip_chapter_patterns=[r"सत्रान्त तथा विशिष्ट परीक्षा प्रश्नोत्तर", r"^१[३४]\."],
        chapter_level=2,
    )
    u3_chaps = parse_markdown_chapters(
        read_src("Sankhya and Yoga Darshan/Chapter 3 Comparative Analysis/Comparative Analysis Comprehensive Study Guide.md"),
        prefix="ep705-u3",
        skip_chapter_patterns=[r"सत्रान्त तथा विशिष्ट तुलनात्मक परीक्षा प्रश्नोत्तर", r"^[८९]\."],
        chapter_level=2,
    )
    units = [
        {
            "id": "ep705-unit-1",
            "unitNumber": 1,
            "title": "एकाइ १ : साङ्ख्य दर्शन (Unit 1: Sankhya Philosophy)",
            "hoursLabel": "२० पाठघण्टा (20 Hours)",
            "officialSyllabusBullets": [
                "साङ्ख्य दर्शनका तत्त्व (प्रकृति, पुरुष आदि पदार्थ) मीमांसा",
                "ज्ञानमीमांसा : प्रत्यक्ष, अनुमान र शब्द प्रमाण",
                "आचारमीमांसासँग सम्बन्धित मुख्य सिद्धान्तहरू",
                "सत्कार्यवाद (कार्यकारण सिद्धान्त)",
                "प्रकृति र त्यसका गुणसम्बन्धी सिद्धान्त (सत्त्व, रज, तम)",
                "कैवल्य वा मोक्षसम्बन्धी सिद्धान्तहरू",
            ],
            "chapters": u1_chaps,
        },
        {
            "id": "ep705-unit-2",
            "unitNumber": 2,
            "title": "एकाइ २ : योग दर्शन (Unit 2: Yoga Philosophy)",
            "hoursLabel": "२० पाठघण्टा (20 Hours)",
            "officialSyllabusBullets": [
                "योग दर्शनका तत्त्व (पदार्थ) मीमांसा",
                "ज्ञानमीमांसा र आचारमीमांसासँग सम्बन्धित मुख्य सिद्धान्तहरू",
                "जीव, चित्त र यसका वृत्तिहरू (चित्तभूमि, चित्तवृत्ति निरोध)",
                "पञ्चक्लेश (अविद्या, अस्मिता, राग, द्वेष, अभिनिवेश)",
                "ईश्वरको स्वरूप तथा ईश्वर प्रणिधान",
                "दृश्य (भौतिक जगत्) र योगको प्रयोजन",
                "अष्टाङ्ग योग (यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि) र सामाजिक उपयोग",
                "सिद्धि तथा मोक्ष (कैवल्य) सम्बन्धी विषय",
            ],
            "chapters": u2_chaps,
        },
        {
            "id": "ep705-unit-3",
            "unitNumber": 3,
            "title": "एकाइ ३ : साङ्ख्य र योगको तुलनात्मक विश्लेषण (Unit 3: Comparative Analysis)",
            "hoursLabel": "८ पाठघण्टा (8 Hours)",
            "officialSyllabusBullets": [
                "साङ्ख्य र योग दर्शनका तत्त्वमीमांसाको तुलनात्मक विश्लेषण",
                "साङ्ख्य र योग दर्शनका ज्ञानमीमांसाको तुलनात्मक विश्लेषण",
                "साङ्ख्य र योग दर्शनका आचारमीमांसाको तुलनात्मक विश्लेषण",
                "तात्विक समानता, भेद (सेश्वर vs निरीश्वर, २५ vs २६ तत्त्व) तथा द्वैतवादको समीक्षा",
            ],
            "chapters": u3_chaps,
        },
    ]
    write_course_syllabus(
        "ep705",
        {
            "courseId": "ep705",
            "sourceSummary": "राजर्षि जनक विश्वविद्यालय आधिकारिक पाठ्यक्रम (EP 705) अनुसार एकाइ १, २ र ३ का सम्पूर्ण विस्तृत अध्ययन ग्रन्थहरू",
            "units": units,
            "totalChapters": sum(len(u["chapters"]) for u in units),
            "totalTopics": sum(len(c["topics"]) for u in units for c in u["chapters"]),
            "totalTables": sum(len(t["tables"]) for u in units for c in u["chapters"] for t in c["topics"]),
        },
    )


def build_ep706():
    raw_706 = read_src(
        "Mphil 2nd semester Baiseshik and nyaya Assignment /Exam_Preparation_Master_Guide_EP706/Nyaya_Vaisheshika_Detailed_Paragraphical_Reading_Book_EP706.typ"
    )
    # Slice cleanly into Sections 1..4 (before Section 5 Q&A)
    k1_pos = raw_706.find("= खण्ड १ :")
    k2_pos = raw_706.find("= खण्ड २ : इकाइ १")
    k3_pos = raw_706.find("= खण्ड ३ : इकाइ २")
    k4_pos = raw_706.find("= खण्ड ४ : इकाइ ३")
    k5_pos = raw_706.find("= खण्ड ५ :")

    u1_chaps = parse_typst_chapters(
        raw_706[k1_pos:k3_pos],
        prefix="ep706-u1",
        start_marker="= खण्ड १ :",
        chapter_level=2,
    )
    u2_chaps = parse_typst_chapters(
        raw_706[k3_pos:k4_pos],
        prefix="ep706-u2",
        start_marker="= खण्ड ३ :",
        chapter_level=2,
    )
    u3_chaps = parse_typst_chapters(
        raw_706[k4_pos:k5_pos],
        prefix="ep706-u3",
        start_marker="= खण्ड ४ :",
        chapter_level=2,
    )
    units = [
        {
            "id": "ep706-unit-1",
            "unitNumber": 1,
            "title": "एकाइ १ : न्याय दर्शन र समानतन्त्र पृष्ठभूमि (Unit 1: Nyaya Philosophy)",
            "hoursLabel": "१८ पाठघण्टा (18 Hours)",
            "officialSyllabusBullets": [
                "न्याय दर्शनका षोडश (१६) पदार्थहरू (प्रमाण, प्रमेय, संशय... निग्रहस्थान)",
                "प्रमाण (प्रत्यक्ष, अनुमान, उपमान र शब्द) र सन्निकर्ष",
                "प्रमेय, कारणवाद (असत्कार्यवाद/आरम्भवाद), आत्मा र ईश्वर सिद्धि",
                "सृष्टि र प्रलय प्रक्रिया",
                "शाब्दबोध (आकाङ्क्षा, योग्यता, सन्निधि, तात्पर्य)",
                "मोक्ष (अपवर्ग) तथा पिठरपाकवाद सिद्धान्त",
            ],
            "chapters": u1_chaps,
        },
        {
            "id": "ep706-unit-2",
            "unitNumber": 2,
            "title": "एकाइ २ : वैशेषिक दर्शन (Unit 2: Vaisheshika Philosophy)",
            "hoursLabel": "१८ पाठघण्टा (18 Hours)",
            "officialSyllabusBullets": [
                "पदार्थ प्रतिपादनका तीन प्रवृत्ति (उद्देश, लक्षण, परीक्षा) र लक्षणका ३ दोष",
                "प्रतिपादित ७ पदार्थहरू (द्रव्य, गुण, कर्म, सामान्य, विशेष, समवाय र अभाव)",
                "९ द्रव्य, २४ गुण, ५ कर्म, सामान्य-विशेष-समवाय र ४ अभाव सिद्धान्त",
                "कारणवाद, ज्ञान-प्रमाण (२ प्रमाण), परमाणुवाद, पीलुपाक र पाकज प्रक्रिया",
                "आचार तथा निःश्रेयस-अभ्युदय सम्बन्धी सिद्धान्तहरू",
            ],
            "chapters": u2_chaps,
        },
        {
            "id": "ep706-unit-3",
            "unitNumber": 3,
            "title": "एकाइ ३ : न्याय र वैशेषिकको तुलनात्मक विश्लेषण (Unit 3: Comparative Analysis)",
            "hoursLabel": "१२ पाठघण्टा (12 Hours)",
            "officialSyllabusBullets": [
                "न्याय र वैशेषिक दर्शनका तत्त्वमीमांसा (१६ पदार्थ vs ७ पदार्थ) को तुलना",
                "न्याय र वैशेषिक दर्शनका ज्ञानमीमांसा (४ प्रमाण vs २ प्रमाण) को तुलना",
                "न्याय र वैशेषिक दर्शनका आचारमीमांसा तथा पिठरपाक vs पीलुपाक तुलना",
            ],
            "chapters": u3_chaps,
        },
    ]
    write_course_syllabus(
        "ep706",
        {
            "courseId": "ep706",
            "sourceSummary": "राजर्षि जनक विश्वविद्यालय आधिकारिक पाठ्यक्रम (EP 706) अनुसार न्याय, वैशेषिक र तुलनात्मक विस्तृत अध्ययन ग्रन्थ",
            "units": units,
            "totalChapters": sum(len(u["chapters"]) for u in units),
            "totalTopics": sum(len(c["topics"]) for c in units for c in c["topics"]) if False else sum(len(c["topics"]) for u in units for c in u["chapters"]),
            "totalTables": sum(len(t["tables"]) for u in units for c in u["chapters"] for t in c["topics"]),
        },
    )


def build_ep707():
    u1_chaps = parse_markdown_chapters(
        read_src("Mphil 2nd Semester Mimansha darsan /Unit_1_Purva_Mimamsa/Unit_1_Purva_Mimamsa_Comprehensive_Study_Notes.md"),
        prefix="ep707-u1",
        skip_chapter_patterns=[r"सन्दर्भ सूची"],
        chapter_level=1,
    )
    u2_chaps = parse_markdown_chapters(
        read_src("Mphil 2nd Semester Mimansha darsan /Unit_2_Vedanta/Unit_2_Vedanta_Comprehensive_Study_Notes.md"),
        prefix="ep707-u2",
        skip_chapter_patterns=[r"^१[४५]\."],
        chapter_level=1,
    )
    u3_chaps = parse_markdown_chapters(
        read_src("Mphil 2nd Semester Mimansha darsan /Unit_3_Comparative_Analysis/Unit_3_Comparative_Analysis_Comprehensive_Study_Notes.md"),
        prefix="ep707-u3",
        skip_chapter_patterns=[r"^१[४५]\."],
        chapter_level=1,
    )
    units = [
        {
            "id": "ep707-unit-1",
            "unitNumber": 1,
            "title": "एकाइ १ : पूर्वमीमांसा दर्शन (Unit 1: Purva Mimamsa)",
            "hoursLabel": "२० पाठघण्टा (20 Hours)",
            "officialSyllabusBullets": [
                "तत्त्वमीमांसा अन्तर्गत प्रतिपादित पदार्थहरू (भाट्ट ५ vs प्रभाकर ८ भाव)",
                "ज्ञानमीमांसा : ६ प्रमाण र भेद, वेदको स्वतःप्रामाण्यता",
                "सिद्धार्थ वाक्य र विधिवाक्य, अन्विताभिधानवाद vs अभिहितान्वयवाद",
                "आचारमीमांसा : शक्ति र अपूर्वको सिद्धान्त, कर्म-फल र मोक्ष",
                "पदार्थ, प्रमाण र शाब्दबोधमा प्रभाकर मिश्र र कुमारिल भट्टका मतमतान्तर",
            ],
            "chapters": u1_chaps,
        },
        {
            "id": "ep707-unit-2",
            "unitNumber": 2,
            "title": "एकाइ २ : वेदान्त दर्शन (Unit 2: Vedanta Philosophy)",
            "hoursLabel": "२० पाठघण्टा (20 Hours)",
            "officialSyllabusBullets": [
                "पञ्च वैष्णव/वेदान्त धारा : शङ्करको अद्वैत, रामानुजको विशिष्टाद्वैत, मध्वको द्वैत, निम्बार्कको द्वैताद्वैत, वल्लभको शुद्धाद्वैत",
                "वेदान्तमा प्रतिपादित पदार्थ (चैतन्य-अचेतन / तत्त्वत्रय)",
                "ब्रह्म (निर्गुण vs सगुण), ईश्वर, आत्मा र जीवको स्वरूप",
                "अध्यास, अविद्या/माया र विवर्तवाद; जगत्-सृष्टि र पञ्चीकरण प्रक्रिया",
                "मोक्ष (जीवन्मुक्ति र विदेहमुक्ति) तथा ६ प्रमाण र प्रकारहरू",
            ],
            "chapters": u2_chaps,
        },
        {
            "id": "ep707-unit-3",
            "unitNumber": 3,
            "title": "एकाइ ३ : पूर्वमीमांसा र वेदान्तको तुलनात्मक विश्लेषण (Unit 3: Comparative Analysis)",
            "hoursLabel": "८ पाठघण्टा (8 Hours)",
            "officialSyllabusBullets": [
                "पूर्वमीमांसा र वेदान्तका तत्त्वमीमांसा (यथार्थवाद vs विवर्तवाद) तुलना",
                "ज्ञानमीमांसा (षट्प्रमाण र स्वतःप्रामाण्य) तुलना ('व्यवहारे भाट्टनयः')",
                "आचारमीमांसा (कर्मकाण्ड vs ज्ञानकाण्ड, धर्म र मोक्ष) तुलना",
            ],
            "chapters": u3_chaps,
        },
    ]
    write_course_syllabus(
        "ep707",
        {
            "courseId": "ep707",
            "sourceSummary": "राजर्षि जनक विश्वविद्यालय आधिकारिक पाठ्यक्रम (EP 707) अनुसार एकाइ १, २ र ३ का सम्पूर्ण बृहत् अध्ययन ग्रन्थहरू",
            "units": units,
            "totalChapters": sum(len(u["chapters"]) for u in units),
            "totalTopics": sum(len(c["topics"]) for u in units for c in u["chapters"]),
            "totalTables": sum(len(t["tables"]) for u in units for c in u["chapters"] for t in c["topics"]),
        },
    )


def build_ep708():
    base = "Special Study of Carvaka, Jaina, Bauddha, Shaiva, Shakta, and Bon Philosophy"
    u1_chaps = parse_typst_chapters(
        read_src(f"{base}/Unit_1_Carvaka/Unit_1_Carvaka_Comprehensive_Study_Notes.typ"),
        prefix="ep708-u1",
        start_marker="= अध्याय १:",
        stop_markers=["= अध्याय १०: एम.फिल.", "= अध्याय ११:", "= सन्दर्भ"],
        chapter_level=1,
    )
    u2_chaps = parse_typst_chapters(
        read_src(f"{base}/Unit_2_Jaina/Unit_2_Jaina_Comprehensive_Study_Notes.typ"),
        prefix="ep708-u2",
        start_marker="= अध्याय १ :",
        stop_markers=["= अध्याय १२ : एम.फिल."],
        chapter_level=1,
    )
    u3_chaps = parse_typst_chapters(
        read_src(f"{base}/Unit_3_Bauddha/Unit_3_Bauddha_Comprehensive_Study_Notes.typ"),
        prefix="ep708-u3",
        start_marker="= अध्याय १ :",
        stop_markers=["= अध्याय १२ : एम.फिल."],
        chapter_level=1,
    )
    u4_chaps = parse_typst_chapters(
        read_src(f"{base}/Unit_4_Shaiva_Shakta_Bon/Unit_4_Shaiva_Shakta_Bon_Comprehensive_Study_Notes.typ"),
        prefix="ep708-u4",
        start_marker="= खण्ड क :",
        stop_markers=["== १२.४ एम.फिल."],
        chapter_level=1,
    )
    units = [
        {
            "id": "ep708-unit-1",
            "unitNumber": 1,
            "title": "एकाइ १ : चार्वाक दर्शन (Unit 1: Carvaka Philosophy)",
            "hoursLabel": "५ पाठघण्टा (5 Hours)",
            "officialSyllabusBullets": [
                "चार्वाक दर्शनमा पदार्थ चिन्तन (चतुर्भूतवाद, आकाश अस्वीकार)",
                "सुख र दुःखको स्वरूप, यज्ञ र वेदको निरर्थकता",
                "ईश्वर र मोक्षप्रतिको धारणा (देहोच्छेदो मोक्षः)",
                "ज्ञान वा प्रमाण (प्रत्यक्ष एकमात्र प्रमाण, अनुमान-शब्द खण्डन)",
                "स्वभाववाद, भौतिकवाद (देहात्मवाद), आचार वा नीतिमीमांसा",
            ],
            "chapters": u1_chaps,
        },
        {
            "id": "ep708-unit-2",
            "unitNumber": 2,
            "title": "एकाइ २ : जैन दर्शन (Unit 2: Jaina Philosophy)",
            "hoursLabel": "८ पाठघण्टा (8 Hours)",
            "officialSyllabusBullets": [
                "पदार्थचिन्तन : द्रव्य, जीवतत्त्व र ५ अजीव तत्त्व (पुद्गल, धर्म, अधर्म, आकाश, काल)",
                "कर्मसिद्धान्त, आस्रव, बन्ध, संवर र निर्जरा",
                "मोक्ष तथा आचार (त्रिरत्न, पञ्चमहाव्रत) र ईश्वरप्रतिको धारणा",
                "अनेकान्तवाद, स्याद्वाद र सप्तभङ्गी नय",
            ],
            "chapters": u2_chaps,
        },
        {
            "id": "ep708-unit-3",
            "unitNumber": 3,
            "title": "एकाइ ३ : बौद्ध दर्शन (Unit 3: Bauddha Philosophy)",
            "hoursLabel": "२५ पाठघण्टा (25 Hours)",
            "officialSyllabusBullets": [
                "बुद्धका विचार : चार आर्य सत्य, पञ्च स्कन्ध, आर्य अष्टाङ्गिक मार्ग, दश अकथनीय",
                "बौद्ध दर्शनका ४ शाखा (माध्यमिक-शून्यवाद, योगाचार-विज्ञानवाद, सौत्रान्तिक-बाह्यानुमेयवाद, वैभाषिक-बाह्यप्रत्यक्षवाद)",
                "बौद्ध धर्मका ३ सम्प्रदाय (हीनयान, महायान, वज्रयान)",
                "प्रमुख सिद्धान्त : क्षणिकवाद, प्रतीत्यसमुत्पाद (१२ निदान), अनात्मवाद, अभौतिकवाद, अनीश्वरवाद",
            ],
            "chapters": u3_chaps,
        },
        {
            "id": "ep708-unit-4",
            "unitNumber": 4,
            "title": "एकाइ ४ : शैव, शाक्त र बोन दर्शन (Unit 4: Shaiva, Shakta & Bon)",
            "hoursLabel": "१० पाठघण्टा (10 Hours)",
            "officialSyllabusBullets": [
                "शैव दर्शनको तत्त्वमीमांसा (३६ तत्त्व, पशुपति-पाश-पशु / प्रत्यभिज्ञा), ज्ञानमीमांसा र आचारमीमांसा",
                "शाक्त दर्शनको तत्त्वमीमांसा (शिव-शक्ति सामरस्य, कुण्डलिनी-षट्चक्र), ज्ञानमीमांसा र आचारमीमांसा",
                "बोन दर्शनको तत्त्वमीमांसा (नौ यान), ज्ञानमीमांसा (जोङ्चेन / Dzogchen) र आचारमीमांसा",
            ],
            "chapters": u4_chaps,
        },
    ]
    write_course_syllabus(
        "ep708",
        {
            "courseId": "ep708",
            "sourceSummary": "राजर्षि जनक विश्वविद्यालय आधिकारिक पाठ्यक्रम (EP 708) अनुसार एकाइ १, २, ३ र ४ का सम्पूर्ण Typst अध्ययन ग्रन्थहरू",
            "units": units,
            "totalChapters": sum(len(u["chapters"]) for u in units),
            "totalTopics": sum(len(c["topics"]) for u in units for c in u["chapters"]),
            "totalTables": sum(len(t["tables"]) for u in units for c in u["chapters"] for t in c["topics"]),
        },
    )


def build_ep709():
    # Source bilingual topics 1.1..3.3 directly from generated src/data/courses/ep709.json
    ep709_path = os.path.join(WEB_ROOT, "src", "data", "courses", "ep709.json")
    raw = json.load(open(ep709_path, encoding="utf-8"))

    unit_defs = [
        (
            "ep709-sec-1",
            1,
            "Unit I: Organizing a Seminar (Presentation, Topic/Theme & Discussion)",
            "एकाइ १ : गोष्ठी (Seminar) आयोजना, विषय-वस्तु प्रस्तुति र विमर्श",
            "Module I (~16 Hours)",
            "मोड्युल १ (करिब १६ घण्टा)",
            [
                "Seminar — meaning, concepts and types; Merits & limitations",
                "Difference between seminar, symposium and conference",
                "Purpose of organizing a seminar — recognizing the problem & formulation of objectives",
                "Topic and subtopics / theme and subthemes of seminar",
                "Planning of seminar — requirements, target audience, reader community & physical/online participants",
                "Paper presentation — presenter and critique; Organizing committee, convener & technical committee",
                "Writing a proposal for a grant to organize a seminar & Seminar brochure format",
            ],
            [
                "सेमिनार (गोष्ठी) को अर्थ, अवधारणा, प्रकार, गुण र सीमाहरू",
                "सेमिनार, सिम्पोजियम र सम्मेलन (Conference) बीचको भिन्नता",
                "गोष्ठी आयोजनाको उद्देश्य — समस्या पहिचान र उद्देश्य निर्धारण",
                "शीर्षक, उपशीर्षक, मूल विषय (Theme) र उपविषय चयन",
                "गोष्ठी योजना, आवश्यकता, लक्षित दर्शक/पाठक समुदाय र भौतिक/अनलाइन सहभागिता",
                "कार्यपत्र प्रस्तुति (प्रस्तोता र समालोचक), आयोजक समिति, संयोजक र प्राविधिक समिति",
                "गोष्ठी अनुदान प्रस्ताव लेखन (Grant Proposal) र सेमिनार ब्रोसरको ढाँचा",
            ],
        ),
        (
            "ep709-sec-2",
            2,
            "Unit II: Academic Writing (Practicing Article Writing)",
            "एकाइ २ : प्राज्ञिक लेखन — शोध लेख रचना अभ्यास",
            "Module II (~24 Hours)",
            "मोड्युल २ (करिब २४ घण्टा)",
            [
                "Academic writing — definition, purpose, examples & Features of review article",
                "Difference: research proposal / research report / research paper; review article / research paper / seminar paper",
                "Format of long and short writing tasks; Format of dissertation and journal article (IMRaD)",
                "Assessing internet sources critically (CRAAP) & Critical thinking",
                "Avoiding plagiarism & Outlining ideas",
                "What makes a good summary, stages of summarizing",
                "Organizing paragraphs, linking paragraphs together, introduction and conclusion",
                "Argument, discussion & the language of discussion; Rewriting, proofreading & common student errors",
                "Style guidelines (APA 7th, MLA, Chicago formatting consistency)",
            ],
            [
                "प्राज्ञिक लेखन (परिभाषा, उद्देश्य, उदाहरण) र समीक्षा लेख (Review Article) का विशेषता",
                "अनुसन्धान प्रस्ताव / प्रतिवेदन / शोधपत्र र समीक्षा लेख / शोध लेख / गोष्ठी पत्रबीच भिन्नता",
                "लामो र छोटो लेखन ढाँचा; शोधप्रबन्ध (Dissertation) र जर्नल लेख (IMRaD) को ढाँचा",
                "इन्टरनेट स्रोतहरूको आलोचनात्मक मूल्याङ्कन (CRAAP) र समालोचनात्मक चिन्तन",
                "साहित्यिक चोरी (Plagiarism) बाट जोगिने उपाय र विचारको रूपरेखा (Outlining)",
                "राम्रो सारांश (Summary) का गुण र सारांश लेखनका चरणहरू",
                "अनुच्छेद सङ्गठन, अनुच्छेद-सम्बद्धता (Linking), परिचय र निष्कर्ष लेखन",
                "तर्क-विमर्श र विमर्शको भाषा (Language of Discussion); पुनर्लेखन, प्रुफरिडिङ र सामान्य त्रुटिहरू",
                "शैली निर्देशिका (APA 7th, MLA र Chicago ढाँचागत एकरूपता)",
            ],
        ),
        (
            "ep709-sec-3",
            3,
            "Unit III: Publication (Article Publication & Journal Quality)",
            "एकाइ ३ : प्राज्ञिक प्रकाशन र जर्नलको गुणस्तर मूल्याङ्कन",
            "Module III (~8 Hours)",
            "मोड्युल ३ (करिब ८ घण्टा)",
            [
                "Journal and its quality: Impact Factor (JIF), SCImago Journal Rank (SJR), Article Influence Score, H-index",
                "Journal indexing databases (Web of Science, Scopus, DOAJ, PubMed, NepJOL) & avoiding predatory journals",
            ],
            [
                "जर्नल र यसको गुणस्तर : Impact Factor (JIF), SJR, Article Influence Score र H-index",
                "जर्नल अनुक्रमणिका डाटाबेस (WoS, Scopus, DOAJ, NepJOL) र प्रीडेटरी जर्नलबाट बच्ने उपाय",
            ],
        ),
    ]

    units = []
    for sec_id, num, title, ne_title, hrs, ne_hrs, bullets, ne_bullets in unit_defs:
        sec_topics = [t for t in raw["topics"] if t["sectionId"] == sec_id]
        converted_topics = []
        for t in sec_topics:
            converted_topics.append(
                {
                    "id": f"ep709-syl-{t['order']}",
                    "order": t["order"],
                    "title": t["title"],
                    "neTitle": t.get("neTitle", t["title"]),
                    "paragraphs": [p["text"] for p in t.get("paragraphs", [])],
                    "neParagraphs": t.get("neParagraphs", []),
                    "bullets": [],
                    "neBullets": [],
                    "sutras": [],
                    "callouts": [],
                    "tables": t.get("tables", []),
                }
            )
        units.append(
            {
                "id": f"ep709-unit-{num}",
                "unitNumber": num,
                "title": title,
                "neTitle": ne_title,
                "hoursLabel": hrs,
                "neHoursLabel": ne_hrs,
                "officialSyllabusBullets": bullets,
                "neOfficialSyllabusBullets": ne_bullets,
                "chapters": [
                    {
                        "id": f"ep709-ch-{num}",
                        "title": title,
                        "neTitle": ne_title,
                        "topics": converted_topics,
                    }
                ],
            }
        )

    write_course_syllabus(
        "ep709",
        {
            "courseId": "ep709",
            "sourceSummary": "Aligned verbatim to 'Contents for External Examination' (Modules I–III: Organizing a Seminar, Academic Writing & Publication)",
            "neSourceSummary": "बाह्य परीक्षा पाठ्यक्रम (Contents for External Examination) अनुसार मोड्युल १–३ का सम्पूर्ण प्राज्ञिक पठन एकाइहरू",
            "units": units,
            "totalChapters": len(units),
            "totalTopics": sum(len(c["topics"]) for u in units for c in u["chapters"]),
            "totalTables": sum(len(t["tables"]) for u in units for c in u["chapters"] for t in c["topics"]),
        },
    )


if __name__ == "__main__":
    build_ep705()
    build_ep706()
    build_ep707()
    build_ep708()
    build_ep709()
