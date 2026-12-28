#!/usr/bin/env python3
"""将 ppt/ 目录下的 .pptx 文件转换为结构化 Markdown（仅依赖 Python 标准库）。

用法:
  uv run python scripts/pptx_to_md.py
  uv run python scripts/pptx_to_md.py "ppt/大数据复习PPT(1).pptx"
  uv run python scripts/pptx_to_md.py "ppt/大数据复习PPT(1).pptx" -o "docs/review-outline.md"
"""

from __future__ import annotations

import argparse
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

NS = {
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}


def slide_index(path: str) -> int:
    m = re.search(r"slide(\d+)\.xml$", path)
    return int(m.group(1)) if m else 0


def extract_paragraph_text(p_elem: ET.Element) -> str:
    parts: list[str] = []
    for node in p_elem.iter():
        tag = node.tag.split("}")[-1]
        if tag == "t" and node.text:
            parts.append(node.text)
        elif tag == "br":
            parts.append("\n")
    return "".join(parts).strip()


def extract_table_md(tbl_elem: ET.Element) -> list[str]:
    rows: list[list[str]] = []
    for tr in tbl_elem.findall("a:tr", NS):
        cells: list[str] = []
        for tc in tr.findall("a:tc", NS):
            cell_lines = [
                extract_paragraph_text(p)
                for p in tc.findall(".//a:p", NS)
            ]
            cell_text = " / ".join(line for line in cell_lines if line)
            cells.append(cell_text.replace("|", "\\|"))
        if cells:
            rows.append(cells)

    if not rows:
        return []

    width = max(len(r) for r in rows)
    normalized = [r + [""] * (width - len(r)) for r in rows]
    lines = [
        "| " + " | ".join(normalized[0]) + " |",
        "| " + " | ".join(["---"] * width) + " |",
    ]
    for r in normalized[1:]:
        lines.append("| " + " | ".join(r) + " |")
    return lines


def extract_notes_text(zf: zipfile.ZipFile, slide_num: int) -> str:
    notes_path = f"ppt/notesSlides/notesSlide{slide_num}.xml"
    if notes_path not in zf.namelist():
        return ""
    root = ET.fromstring(zf.read(notes_path))
    lines = [
        extract_paragraph_text(p)
        for p in root.findall(".//a:p", NS)
    ]
    cleaned = [line for line in lines if line and not line.isdigit()]
    return "\n".join(cleaned)


def convert_pptx_to_md(pptx_path: Path) -> str:
    out: list[str] = [f"# {pptx_path.stem}", ""]

    with zipfile.ZipFile(pptx_path, "r") as zf:
        slide_files = sorted(
            (
                n
                for n in zf.namelist()
                if re.match(r"^ppt/slides/slide\d+\.xml$", n)
            ),
            key=slide_index,
        )

        for idx, slide_file in enumerate(slide_files, start=1):
            root = ET.fromstring(zf.read(slide_file))
            sp_tree = root.find(".//p:spTree", NS)
            if sp_tree is None:
                continue

            title = ""
            body_blocks: list[str] = []

            for child in list(sp_tree):
                tag = child.tag.split("}")[-1]

                if tag == "sp":
                    ph = child.find(".//p:ph", NS)
                    ph_type = ph.attrib.get("type", "") if ph is not None else ""
                    is_title = ph_type in ("title", "ctrTitle")

                    paragraphs: list[tuple[int, str]] = []
                    for p_elem in child.findall(".//a:p", NS):
                        text = extract_paragraph_text(p_elem)
                        if not text:
                            continue
                        p_pr = p_elem.find("a:pPr", NS)
                        lvl = int(p_pr.attrib.get("lvl", "0")) if p_pr is not None else 0
                        paragraphs.append((lvl, text))

                    if not paragraphs:
                        continue

                    if is_title and not title:
                        title = " ".join(t for _, t in paragraphs)
                    else:
                        for lvl, text in paragraphs:
                            indent = "  " * lvl
                            body_blocks.append(f"{indent}- {text}")

                elif tag == "graphicFrame":
                    for tbl in child.findall(".//a:tbl", NS):
                        tbl_md = extract_table_md(tbl)
                        if tbl_md:
                            body_blocks.append("")
                            body_blocks.extend(tbl_md)
                            body_blocks.append("")

            heading = f"## Slide {idx}" + (f" · {title}" if title else "")
            out.append(heading)
            out.append("")
            if body_blocks:
                out.extend(body_blocks)
            else:
                out.append("（本页无文本内容）")

            notes = extract_notes_text(zf, idx)
            if notes:
                out.append("")
                out.append("> **备注**")
                for line in notes.splitlines():
                    out.append(f"> {line}")

            out.append("")

    return "\n".join(out).rstrip() + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description="将 .pptx 转换为结构化 Markdown")
    parser.add_argument(
        "input",
        nargs="?",
        help="输入 .pptx 文件路径；省略时自动扫描项目 ppt/ 目录",
    )
    parser.add_argument(
        "-o",
        "--output",
        help="输出 .md 文件路径（仅在指定单个输入文件时生效）",
    )
    args = parser.parse_args()

    project_root = Path(__file__).resolve().parent.parent

    if args.input:
        src = Path(args.input).resolve()
        if not src.exists():
            raise SystemExit(f"找不到输入文件: {src}")
        dst = Path(args.output).resolve() if args.output else src.with_suffix(".md")
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_text(convert_pptx_to_md(src), encoding="utf-8")
        print(f"已转换: {src} -> {dst}")
        return

    ppt_dir = project_root / "ppt"
    files = sorted(ppt_dir.glob("*.pptx")) if ppt_dir.exists() else []
    if not files:
        raise SystemExit(f"在 {ppt_dir} 下未找到任何 .pptx 文件")

    for src in files:
        dst = src.with_suffix(".md")
        dst.write_text(convert_pptx_to_md(src), encoding="utf-8")
        print(f"已转换: {src.name} -> {dst.name}")


if __name__ == "__main__":
    main()
