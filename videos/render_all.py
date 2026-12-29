#!/usr/bin/env python3
"""并行渲染全部 7 章 Manim 复习视频，并同步输出到 videos/output/ 和 public/videos/。"""

from __future__ import annotations

import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

SCENES = [
    ("Ch01OverviewScene", "01_第1章_大数据概论.mp4", "01_ch01.mp4"),
    ("Ch03HdfsScene", "02_第3章_分布式文件系统HDFS.mp4", "02_ch03.mp4"),
    ("Ch04HbaseScene", "03_第4章_分布式数据库HBase.mp4", "03_ch04.mp4"),
    ("Ch05NosqlScene", "04_第5章_NoSQL与CAP_BASE.mp4", "04_ch05.mp4"),
    ("Ch07MapReduceScene", "05_第7章_分布式计算MapReduce.mp4", "05_ch07.mp4"),
    ("Ch09SparkScene", "06_第9章_内存计算Spark.mp4", "06_ch09.mp4"),
    ("Ch10StreamingScene", "07_第10章_实时流计算.mp4", "07_ch10.mp4"),
]


def render_one(base: Path, scene_name: str, out_name: str, web_name: str) -> tuple[str, bool, str]:
    cmd = [
        "uv",
        "run",
        "--with",
        "manim",
        "manim",
        "-qm",
        "--disable_caching",
        str(base / "scenes.py"),
        scene_name,
    ]
    res = subprocess.run(cmd, cwd=base, capture_output=True, text=True)
    if res.returncode != 0:
        return scene_name, False, (res.stderr or res.stdout)[-900:]

    rendered = base / "media" / "videos" / "scenes" / "720p30" / f"{scene_name}.mp4"
    if not rendered.exists():
        return scene_name, False, f"Rendered file not found: {rendered}"

    dst = base / "output" / out_name
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(rendered, dst)

    web_dst = base.parent / "public" / "videos" / web_name
    web_dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(rendered, web_dst)

    size_mb = dst.stat().st_size / (1024 * 1024)
    return scene_name, True, f"{dst.name} & public/videos/{web_name} ({size_mb:.2f} MB)"


def main() -> None:
    base = Path(__file__).resolve().parent
    targets = SCENES
    if len(sys.argv) > 1:
        wanted = set(sys.argv[1:])
        targets = [s for s in SCENES if s[0] in wanted]

    ok_all = True
    with ThreadPoolExecutor(max_workers=3) as pool:
        futs = {pool.submit(render_one, base, s, o, w): s for s, o, w in targets}
        for fut in as_completed(futs):
            scene, ok, msg = fut.result()
            status = "OK" if ok else "FAIL"
            print(f"[{status}] {scene}: {msg}", flush=True)
            if not ok:
                ok_all = False

    if not ok_all:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
