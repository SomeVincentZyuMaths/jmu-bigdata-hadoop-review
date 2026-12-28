"""大数据期末复习 · 7 章 Manim 动画 + edge-tts 音画同步场景。

渲染命令示例:
  uv run --with manim manim -qm scenes.py Ch01OverviewScene
"""

from __future__ import annotations

import json
from pathlib import Path
from manim import (
    BLUE,
    BLUE_C,
    BLUE_E,
    DOWN,
    GREEN,
    GREEN_C,
    GREY_B,
    LEFT,
    ORANGE,
    PURPLE_B,
    RED,
    RED_C,
    RIGHT,
    TEAL,
    UP,
    WHITE,
    YELLOW,
    Arrow,
    Circle,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowArrow,
    Indicate,
    LaggedStart,
    Line,
    Polygon,
    ReplacementTransform,
    RoundedRectangle,
    Scene,
    SurroundingRectangle,
    Text,
    VGroup,
    Write,
    config,
)

BG_COLOR = "#0b1120"
CARD_BG = "#111c33"
FONT = "Microsoft YaHei"

MANIFEST_PATH = Path(__file__).resolve().parent / "audio" / "manifest.json"
MANIFEST = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}


def zh(text: str, size: int = 24, color=WHITE, weight: str = "NORMAL") -> Text:
    return Text(text, font=FONT, font_size=size, color=color, weight=weight)


def card_box(w: float, h: float, stroke=BLUE_C, fill=CARD_BG, opacity: float = 0.95) -> RoundedRectangle:
    return RoundedRectangle(
        width=w,
        height=h,
        corner_radius=0.18,
        stroke_color=stroke,
        stroke_width=2.2,
        fill_color=fill,
        fill_opacity=opacity,
    )


class BaseReviewScene(Scene):
    chapter_key: str = ""
    chapter_badge: str = ""
    chapter_title: str = ""

    def setup_stage(self) -> VGroup:
        self.camera.background_color = BG_COLOR
        badge = zh(self.chapter_badge, size=20, color=BLUE_C, weight="BOLD")
        title = zh(self.chapter_title, size=34, color=WHITE, weight="BOLD")
        header = VGroup(badge, title).arrange(RIGHT, buff=0.35).to_edge(UP, buff=0.4)
        underline = Line(LEFT * 6.2, RIGHT * 6.2, color=BLUE_E, stroke_width=2).next_to(header, DOWN, buff=0.18)
        self.play(FadeIn(header, shift=DOWN * 0.2), Create(underline), run_time=0.6)
        return VGroup(header, underline)

    def speak(self, seg_idx: int) -> tuple[float, float]:
        """播放指定片段音频并返回 (start_time, duration)。"""
        segs = MANIFEST.get(self.chapter_key, [])
        if seg_idx < len(segs):
            seg = segs[seg_idx]
            self.add_sound(seg["file"])
            return float(self.renderer.time), float(seg["duration"])
        return float(self.renderer.time), 5.0

    def finish_segment(self, start_t: float, dur: float, pad: float = 0.35) -> None:
        elapsed = float(self.renderer.time) - start_t
        remain = dur + pad - elapsed
        if remain > 0.05:
            self.wait(remain)

    def subtitle(self, text: str) -> VGroup:
        bg = RoundedRectangle(
            width=12.4,
            height=0.68,
            corner_radius=0.12,
            fill_color="#0f172a",
            fill_opacity=0.92,
            stroke_color="#334155",
            stroke_width=1.4,
        )
        t = zh(text, size=20, color=GREY_B)
        if t.width > 11.8:
            t.scale_to_fit_width(11.8)
        g = VGroup(bg, t).to_edge(DOWN, buff=0.28)
        return g


# ==============================================================================
# 第 1 章 · 大数据概论
# ==============================================================================
class Ch01OverviewScene(BaseReviewScene):
    chapter_key = "ch01"
    chapter_badge = "第 1 章"
    chapter_title = "大数据概论 · 4V / 四层技术 / 云与物联网"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：4V 特征
        t0, d0 = self.speak(0)
        sub = self.subtitle("必考 4V：Volume(大) · Velocity(快) · Variety(多) · Value(价值密度低)")
        self.play(FadeIn(sub), run_time=0.3)

        items = [
            ("Volume", "数据量大", "PB → ZB 级", BLUE_C),
            ("Velocity", "处理速度快", "1 秒定律", ORANGE),
            ("Variety", "类型繁多", "结构/半/非结构", PURPLE_B),
            ("Value", "价值密度低", "总价值极高!", GREEN_C),
        ]
        cards = VGroup()
        for en, cn, note, col in items:
            box = card_box(2.75, 2.8, stroke=col)
            t1 = zh(en, size=24, color=col, weight="BOLD")
            t2 = zh(cn, size=22, color=WHITE, weight="BOLD")
            t3 = zh(note, size=17, color=GREY_B)
            content = VGroup(t1, t2, t3).arrange(DOWN, buff=0.22).move_to(box)
            cards.add(VGroup(box, content))
        cards.arrange(RIGHT, buff=0.3).move_to(UP * 0.1)

        self.play(LaggedStart(*[FadeIn(c, shift=UP * 0.35) for c in cards], lag_ratio=0.35), run_time=3.2)
        self.play(Indicate(cards[3], color=YELLOW, scale_factor=1.08), run_time=1.0)
        self.finish_segment(t0, d0)
        self.play(FadeOut(cards), FadeOut(sub), run_time=0.5)

        # 段 2：四大层面技术栈
        t1, d1 = self.speak(1)
        sub = self.subtitle("大数据应用四大层面：自底向上（采集 → 存储 → 计算 → 应用）")
        self.play(FadeIn(sub), run_time=0.3)

        layers_spec = [
            ("第 1 层 · 数据采集与预处理", "Flume / Sqoop / Kafka", TEAL),
            ("第 2 层 · 数据存储与管理", "HDFS / HBase / NoSQL / Hive", BLUE_C),
            ("第 3 层 · 数据分析与计算", "MapReduce / Spark / Storm / Flink", PURPLE_B),
            ("第 4 层 · 数据应用与可视化", "推荐系统 / BI 看板 / 智慧城市", ORANGE),
        ]
        stack = VGroup()
        for idx, (name, tech, col) in enumerate(layers_spec):
            box = card_box(9.6, 0.92, stroke=col)
            left_t = zh(name, size=21, color=col, weight="BOLD")
            right_t = zh(tech, size=18, color=WHITE)
            row = VGroup(left_t, right_t).arrange(RIGHT, buff=0.8).move_to(box)
            g = VGroup(box, row)
            g.move_to(DOWN * 1.55 + UP * (idx * 1.12))
            stack.add(g)

        for layer in stack:
            self.play(FadeIn(layer, shift=UP * 0.25), run_time=0.85)
        self.finish_segment(t1, d1)
        self.play(FadeOut(stack), FadeOut(sub), run_time=0.5)

        # 段 3：物联网 + 云计算 + 大数据 关系流
        t2, d2 = self.speak(2)
        sub = self.subtitle("物联网（感官采集） → 云计算（弹性骨架） → 大数据（大脑决策）")
        self.play(FadeIn(sub), run_time=0.3)

        nodes_spec = [
            ("物联网 IoT", "感官：感知采集数据", GREEN_C, LEFT * 4.2),
            ("云计算 Cloud", "骨架：弹性算力与存储", BLUE_C, UP * 0.0),
            ("大数据 BigData", "大脑：挖掘决策价值", ORANGE, RIGHT * 4.2),
        ]
        node_groups = VGroup()
        for label, desc, col, pos in nodes_spec:
            box = card_box(3.2, 2.0, stroke=col)
            t_a = zh(label, size=24, color=col, weight="BOLD")
            t_b = zh(desc, size=17, color=WHITE)
            g = VGroup(box, VGroup(t_a, t_b).arrange(DOWN, buff=0.25).move_to(box)).move_to(pos)
            node_groups.add(g)

        arr1 = Arrow(node_groups[0].get_right(), node_groups[1].get_left(), buff=0.15, color=GREEN_C, stroke_width=4)
        arr2 = Arrow(node_groups[1].get_right(), node_groups[2].get_left(), buff=0.15, color=BLUE_C, stroke_width=4)

        self.play(FadeIn(node_groups[0], shift=RIGHT * 0.2), run_time=0.7)
        self.play(GrowArrow(arr1), FadeIn(node_groups[1], shift=UP * 0.2), run_time=0.9)
        self.play(GrowArrow(arr2), FadeIn(node_groups[2], shift=LEFT * 0.2), run_time=0.9)

        pulse = Dot(color=YELLOW, radius=0.11).move_to(arr1.get_start())
        self.play(pulse.animate.move_to(arr1.get_end()), run_time=0.7)
        pulse.move_to(arr2.get_start())
        self.play(pulse.animate.move_to(arr2.get_end()), run_time=0.7)
        self.play(FadeOut(pulse), run_time=0.2)
        self.finish_segment(t2, d2)


# ==============================================================================
# 第 3 章 · HDFS
# ==============================================================================
class Ch03HdfsScene(BaseReviewScene):
    chapter_key = "ch03"
    chapter_badge = "第 3 章"
    chapter_title = "分布式文件系统 HDFS · 切块 / 3 副本 / SNN"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：320MB 文件切块
        t0, d0 = self.speak(0)
        sub = self.subtitle("320 MB 文件按 128 MB 切块：B0(128MB) + B1(128MB) + B2(64MB，不浪费空间)")
        self.play(FadeIn(sub), run_time=0.3)

        big_box = card_box(8.4, 1.3, stroke=BLUE_C)
        big_txt = zh("原始大文件  dataset.log（320 MB）", size=24, color=WHITE, weight="BOLD").move_to(big_box)
        big_file = VGroup(big_box, big_txt).move_to(UP * 1.1)
        self.play(FadeIn(big_file), run_time=0.8)

        b0 = VGroup(card_box(3.0, 1.25, stroke=BLUE_C), zh("Block B0\n128 MB", size=20, color=BLUE_C, weight="BOLD"))
        b1 = VGroup(card_box(3.0, 1.25, stroke=TEAL), zh("Block B1\n128 MB", size=20, color=TEAL, weight="BOLD"))
        b2 = VGroup(card_box(1.9, 1.25, stroke=ORANGE), zh("B2\n64 MB", size=20, color=ORANGE, weight="BOLD"))
        blocks = VGroup(b0, b1, b2).arrange(RIGHT, buff=0.45).move_to(DOWN * 0.9)

        arrows = VGroup(*[Arrow(big_file.get_bottom(), b.get_top(), buff=0.15, color=GREY_B) for b in blocks])
        self.play(LaggedStart(*[GrowArrow(a) for a in arrows], lag_ratio=0.2), FadeIn(blocks, shift=DOWN * 0.3), run_time=1.8)
        self.play(Indicate(b2, color=YELLOW), run_time=0.9)
        self.finish_segment(t0, d0)
        self.play(FadeOut(big_file), FadeOut(arrows), FadeOut(blocks), FadeOut(sub), run_time=0.5)

        # 段 2：3 副本机架感知存放
        t1, d1 = self.speak(1)
        sub = self.subtitle("复制因子 = 3：本地节点 1 份 → 异机架 1 份 → 与第 2 份同机架另一节点 1 份")
        self.play(FadeIn(sub), run_time=0.3)

        r1_frame = card_box(5.2, 3.6, stroke=BLUE_C)
        r1_lbl = zh("机架 Rack 1（写入客户端所在）", size=19, color=BLUE_C, weight="BOLD").next_to(r1_frame.get_top(), DOWN, buff=0.22)
        n_a_box = card_box(2.15, 1.75, stroke=GREEN_C)
        n_a = VGroup(n_a_box, zh("节点 A (本地)", size=16, color=GREEN_C).next_to(n_a_box.get_top(), DOWN, buff=0.22)).move_to(r1_frame.get_center() + LEFT * 1.2 + DOWN * 0.35)
        n_b_box = card_box(2.15, 1.75, stroke=GREY_B)
        n_b = VGroup(n_b_box, zh("节点 B (备用)", size=16, color=GREY_B).next_to(n_b_box.get_top(), DOWN, buff=0.22)).move_to(r1_frame.get_center() + RIGHT * 1.2 + DOWN * 0.35)
        rack1 = VGroup(r1_frame, r1_lbl, n_a, n_b).move_to(LEFT * 3.1)

        r2_frame = card_box(5.2, 3.6, stroke=PURPLE_B)
        r2_lbl = zh("机架 Rack 2（跨机架容灾）", size=19, color=PURPLE_B, weight="BOLD").next_to(r2_frame.get_top(), DOWN, buff=0.22)
        n_c_box = card_box(2.15, 1.75, stroke=PURPLE_B)
        n_c = VGroup(n_c_box, zh("节点 C (异机架)", size=16, color=PURPLE_B).next_to(n_c_box.get_top(), DOWN, buff=0.22)).move_to(r2_frame.get_center() + LEFT * 1.2 + DOWN * 0.35)
        n_d_box = card_box(2.15, 1.75, stroke=ORANGE)
        n_d = VGroup(n_d_box, zh("节点 D (同 C 架)", size=16, color=ORANGE).next_to(n_d_box.get_top(), DOWN, buff=0.22)).move_to(r2_frame.get_center() + RIGHT * 1.2 + DOWN * 0.35)
        rack2 = VGroup(r2_frame, r2_lbl, n_c, n_d).move_to(RIGHT * 3.1)

        self.play(FadeIn(rack1), FadeIn(rack2), run_time=0.8)

        rep1 = VGroup(card_box(1.5, 0.52, stroke=GREEN_C, fill="#064e3b"), zh("副本 1", size=16, color=WHITE)).move_to(n_a.get_bottom() + UP * 0.38)
        rep2 = VGroup(card_box(1.5, 0.52, stroke=PURPLE_B, fill="#3b0764"), zh("副本 2", size=16, color=WHITE)).move_to(n_c.get_bottom() + UP * 0.38)
        rep3 = VGroup(card_box(1.5, 0.52, stroke=ORANGE, fill="#7c2d12"), zh("副本 3", size=16, color=WHITE)).move_to(n_d.get_bottom() + UP * 0.38)

        self.play(FadeIn(rep1, shift=DOWN * 0.3), run_time=0.8)
        p12 = Arrow(n_a.get_top(), n_c.get_top(), path_arc=-0.4, color=PURPLE_B)
        self.play(GrowArrow(p12), FadeIn(rep2, shift=DOWN * 0.3), run_time=1.0)
        p23 = Arrow(n_c.get_right(), n_d.get_left(), buff=0.05, color=ORANGE)
        self.play(GrowArrow(p23), FadeIn(rep3, shift=DOWN * 0.3), run_time=0.9)
        self.finish_segment(t1, d1)
        self.play(FadeOut(rack1), FadeOut(rack2), FadeOut(rep1), FadeOut(rep2), FadeOut(rep3), FadeOut(p12), FadeOut(p23), FadeOut(sub), run_time=0.5)

        # 段 3：SNN 检查点合并
        t2, d2 = self.speak(2)
        sub = self.subtitle("SNN 不是热备！定期拉取 FsImage + EditLog → 内存合并 → 回传新 FsImage")
        self.play(FadeIn(sub), run_time=0.3)

        nn = VGroup(card_box(3.8, 2.5, stroke=BLUE_C), zh("NameNode\n(目录树 + 块映射)", size=21, color=BLUE_C, weight="BOLD")).move_to(LEFT * 3.7)
        snn = VGroup(card_box(3.8, 2.5, stroke=ORANGE), zh("SecondaryNameNode\n(检查点合并助手)", size=21, color=ORANGE, weight="BOLD")).move_to(RIGHT * 3.7)
        self.play(FadeIn(nn), FadeIn(snn), run_time=0.7)

        files_out = VGroup(card_box(2.7, 0.65, stroke=YELLOW, fill="#422006"), zh("FsImage + EditLog", size=16, color=YELLOW)).move_to(nn.get_right() + LEFT * 0.3 + UP * 0.6)
        self.play(FadeIn(files_out), run_time=0.4)
        self.play(files_out.animate.move_to(snn.get_left() + RIGHT * 0.4 + UP * 0.6), run_time=1.3)
        self.play(Indicate(snn, color=YELLOW), run_time=0.8)

        new_img = VGroup(card_box(2.7, 0.65, stroke=GREEN_C, fill="#064e3b"), zh("新 FsImage.ckpt", size=16, color=GREEN_C)).move_to(snn.get_left() + RIGHT * 0.4 + DOWN * 0.6)
        self.play(ReplacementTransform(files_out, new_img), run_time=0.6)
        self.play(new_img.animate.move_to(nn.get_right() + LEFT * 0.3 + DOWN * 0.6), run_time=1.3)
        self.finish_segment(t2, d2)


# ==============================================================================
# 第 4 章 · HBase
# ==============================================================================
class Ch04HbaseScene(BaseReviewScene):
    chapter_key = "ch04"
    chapter_badge = "第 4 章"
    chapter_title = "分布式数据库 HBase · 视图 / 寻址 / 写路径"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：概念视图 → 物理视图
        t0, d0 = self.speak(0)
        sub = self.subtitle("概念视图：稀疏大宽表（空值不占空间）  ↔  物理视图：按列族分开存放")
        self.play(FadeIn(sub), run_time=0.3)

        c_box = card_box(5.0, 2.8, stroke=BLUE_C)
        c_txt = zh("概念视图（稀疏宽表）\nstu_001 | 张三 | 数学 95 | (空)\nstu_002 | 李四 | (空)    | 英语 91", size=17, color=WHITE)
        concept = VGroup(c_box, c_txt).move_to(LEFT * 3.3)

        p1 = VGroup(card_box(4.6, 1.25, stroke=TEAL), zh("列族 Store: info\n(stu_001, 张三)  (stu_002, 李四)", size=16, color=TEAL))
        p2 = VGroup(card_box(4.6, 1.25, stroke=PURPLE_B), zh("列族 Store: score\n(stu_001, 数学 95) (stu_002, 英语 91)", size=16, color=PURPLE_B))
        phys = VGroup(p1, p2).arrange(DOWN, buff=0.3).move_to(RIGHT * 3.3)
        arr = Arrow(concept.get_right(), phys.get_left(), buff=0.2, color=YELLOW)

        self.play(FadeIn(concept), run_time=0.9)
        self.play(GrowArrow(arr), FadeIn(phys, shift=RIGHT * 0.3), run_time=1.2)
        self.finish_segment(t0, d0)
        self.play(FadeOut(concept), FadeOut(arr), FadeOut(phys), FadeOut(sub), run_time=0.5)

        # 段 2：四维坐标
        t1, d1 = self.speak(1)
        sub = self.subtitle("四维坐标：[RowKey, ColumnFamily, Qualifier, Timestamp] → 唯一单元格")
        self.play(FadeIn(sub), run_time=0.3)

        dims = [
            ("RowKey", "stu_001\n字典序排序", BLUE_C),
            ("ColumnFamily", "score\n建表时定义", PURPLE_B),
            ("Qualifier", "math\n动态新增", TEAL),
            ("Timestamp", "t = 1700002055\n多版本保留", ORANGE),
        ]
        row = VGroup()
        for k, v, col in dims:
            box = card_box(2.75, 1.9, stroke=col)
            g = VGroup(box, VGroup(zh(k, size=19, color=col, weight="BOLD"), zh(v, size=16, color=WHITE)).arrange(DOWN, buff=0.2).move_to(box))
            row.add(g)
        row.arrange(RIGHT, buff=0.25).move_to(UP * 0.5)
        cell = VGroup(card_box(4.2, 0.9, stroke=GREEN_C, fill="#064e3b"), zh('Cell 单元格值 = "95"', size=22, color=GREEN_C, weight="BOLD")).move_to(DOWN * 1.4)

        self.play(LaggedStart(*[FadeIn(d, shift=UP * 0.25) for d in row], lag_ratio=0.25), run_time=1.8)
        self.play(FadeIn(cell, scale=0.85), run_time=0.7)
        self.finish_segment(t1, d1)
        self.play(FadeOut(row), FadeOut(cell), FadeOut(sub), run_time=0.5)

        # 段 3：三层寻址 + 2^34 计算
        t2, d2 = self.speak(2)
        sub = self.subtitle("三层寻址：Client → ZooKeeper → -ROOT- → .META. → RegionServer")
        self.play(FadeIn(sub), run_time=0.3)

        hops = ["Client", "ZooKeeper", "-ROOT-", ".META.", "RegionServer"]
        colors = [GREY_B, TEAL, ORANGE, PURPLE_B, GREEN_C]
        chain = VGroup()
        for h, c in zip(hops, colors):
            chain.add(VGroup(card_box(2.05, 1.05, stroke=c), zh(h, size=18, color=c, weight="BOLD")))
        chain.arrange(RIGHT, buff=0.45).move_to(UP * 0.7)
        c_arrows = VGroup(*[Arrow(chain[i].get_right(), chain[i + 1].get_left(), buff=0.06, color=YELLOW) for i in range(4)])

        self.play(FadeIn(chain), run_time=0.7)
        for a in c_arrows:
            self.play(GrowArrow(a), run_time=0.45)

        formula = VGroup(
            card_box(9.2, 1.0, stroke=BLUE_C),
            zh("最大 Region 数 = (128MB / 1KB) × (128MB / 1KB) = 2¹⁷ × 2¹⁷ = 2³⁴", size=20, color=YELLOW, weight="BOLD"),
        ).move_to(DOWN * 1.15)
        self.play(FadeIn(formula, shift=UP * 0.2), run_time=0.9)
        self.finish_segment(t2, d2)
        self.play(FadeOut(chain), FadeOut(c_arrows), FadeOut(formula), FadeOut(sub), run_time=0.5)

        # 段 4：写路径
        t3, d3 = self.speak(3)
        sub = self.subtitle("写路径四步：先 HLog(防丢) → 再 MemStore(快写) → Flush 成 StoreFile → Compaction 合并")
        self.play(FadeIn(sub), run_time=0.3)

        wsteps = [
            ("1. HLog (WAL)", "顺序追加防断电", ORANGE),
            ("2. MemStore", "内存有序缓存", BLUE_C),
            ("3. Flush 刷新", "落盘只读 StoreFile", TEAL),
            ("4. Compaction", "合并小文件清理", GREEN_C),
        ]
        wg = VGroup()
        for t, d, col in wsteps:
            b = card_box(2.7, 1.85, stroke=col)
            wg.add(VGroup(b, VGroup(zh(t, size=19, color=col, weight="BOLD"), zh(d, size=16, color=WHITE)).arrange(DOWN, buff=0.22).move_to(b)))
        wg.arrange(RIGHT, buff=0.35).move_to(UP * 0.1)
        warrows = VGroup(*[Arrow(wg[i].get_right(), wg[i + 1].get_left(), buff=0.06, color=GREY_B) for i in range(3)])

        self.play(FadeIn(wg[0]), run_time=0.6)
        for i in range(3):
            self.play(GrowArrow(warrows[i]), FadeIn(wg[i + 1]), run_time=0.8)
        self.finish_segment(t3, d3)


# ==============================================================================
# 第 5 章 · NoSQL
# ==============================================================================
class Ch05NosqlScene(BaseReviewScene):
    chapter_key = "ch05"
    chapter_badge = "第 5 章"
    chapter_title = "NoSQL 数据库 · CAP 三选二 / BASE / 四大类型"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1 & 2：CAP 三角形
        t0, d0 = self.speak(0)
        sub = self.subtitle("CAP 定理：Consistency(一致) · Availability(可用) · Partition tolerance(分区容错)")
        self.play(FadeIn(sub), run_time=0.3)

        p_c = UP * 1.65 + LEFT * 2.2
        p_a = DOWN * 1.15 + LEFT * 4.3
        p_p = DOWN * 1.15 + LEFT * 0.1
        tri = Polygon(p_c, p_a, p_p, color=BLUE_C, stroke_width=3)
        lbl_c = zh("C 一致性", size=22, color=BLUE_C, weight="BOLD").next_to(p_c, UP, buff=0.18)
        lbl_a = zh("A 可用性", size=22, color=GREEN_C, weight="BOLD").next_to(p_a, DOWN, buff=0.18)
        lbl_p = zh("P 分区容错", size=22, color=ORANGE, weight="BOLD").next_to(p_p, DOWN, buff=0.18)
        tri_g = VGroup(tri, lbl_c, lbl_a, lbl_p)
        self.play(Create(tri), FadeIn(lbl_c), FadeIn(lbl_a), FadeIn(lbl_p), run_time=1.3)

        info_box = card_box(5.4, 3.0, stroke=YELLOW).move_to(RIGHT * 3.2 + UP * 0.2)
        info_txt = zh("分布式系统\n最多同时满足 CAP 中两项\n\n单机传统库 ≈ CA\n分布式必有 P → 在 CP / AP 间选", size=19, color=WHITE).move_to(info_box)
        self.play(FadeIn(info_box), FadeIn(info_txt), run_time=0.9)
        self.finish_segment(t0, d0)

        t1, d1 = self.speak(1)
        sub2 = self.subtitle("CP：HBase / ZooKeeper（强一致）   |   AP：Cassandra / Dynamo（BASE 最终一致）")
        self.play(ReplacementTransform(sub, sub2), run_time=0.3)
        sub = sub2

        edge_cp = Line(p_c, p_p, color=YELLOW, stroke_width=7)
        cp_txt = zh("CP 阵营（保一致）\n代表：HBase / ZooKeeper\n\nAP 阵营（保可用 → BASE）\n基本可用 · 软状态 · 最终一致\n代表：Cassandra / DynamoDB", size=18, color=YELLOW).move_to(info_box)
        self.play(Create(edge_cp), ReplacementTransform(info_txt, cp_txt), run_time=1.1)
        edge_ap = Line(p_a, p_p, color=GREEN_C, stroke_width=7)
        self.play(Create(edge_ap), run_time=0.9)
        self.finish_segment(t1, d1)
        self.play(FadeOut(tri_g), FadeOut(edge_cp), FadeOut(edge_ap), FadeOut(info_box), FadeOut(cp_txt), FadeOut(sub), run_time=0.5)

        # 段 3：四大类型 NoSQL
        t2, d2 = self.speak(2)
        sub = self.subtitle("四大类型 NoSQL：键值(Redis) · 列族(HBase) · 文档(MongoDB) · 图(Neo4j)")
        self.play(FadeIn(sub), run_time=0.3)

        types = [
            ("键值 Key-Value", "Redis / Memcached", "极速缓存、会话、排行榜", RED_C),
            ("列族 Column-Family", "HBase / Cassandra", "海量稀疏日志、时序数据", BLUE_C),
            ("文档 Document", "MongoDB / CouchDB", "灵活 JSON、内容管理", GREEN_C),
            ("图 Graph", "Neo4j / NebulaGraph", "社交推荐、反欺诈团伙", PURPLE_B),
        ]
        grid = VGroup()
        for name, prod, scene, col in types:
            b = card_box(5.5, 1.55, stroke=col)
            content = VGroup(
                zh(name, size=22, color=col, weight="BOLD"),
                zh(f"代表：{prod}   |   {scene}", size=16, color=WHITE),
            ).arrange(DOWN, buff=0.18).move_to(b)
            grid.add(VGroup(b, content))
        grid.arrange_in_grid(rows=2, cols=2, buff=0.35).move_to(UP * 0.1)

        self.play(LaggedStart(*[FadeIn(g, scale=0.9) for g in grid], lag_ratio=0.3), run_time=2.2)
        self.finish_segment(t2, d2)


# ==============================================================================
# 第 7 章 · MapReduce
# ==============================================================================
class Ch07MapReduceScene(BaseReviewScene):
    chapter_key = "ch07"
    chapter_badge = "第 7 章"
    chapter_title = "分布式计算 MapReduce · 本地性 / Combiner / Shuffle"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：计算向数据靠拢
        t0, d0 = self.speak(0)
        sub = self.subtitle("核心思想：计算向数据靠拢 —— 传几 KB 代码，远比搬运 PB 数据快得多！")
        self.play(FadeIn(sub), run_time=0.3)

        code_node = VGroup(card_box(2.6, 1.3, stroke=GREEN_C), zh("Map 代码\n仅几 KB", size=20, color=GREEN_C, weight="BOLD")).move_to(LEFT * 4.2)
        data_node = VGroup(card_box(3.8, 2.2, stroke=BLUE_C), zh("HDFS 数据节点\n海量数据块 (TB/PB)", size=20, color=BLUE_C, weight="BOLD")).move_to(RIGHT * 3.2)
        self.play(FadeIn(code_node), FadeIn(data_node), run_time=0.7)

        fly_arr = Arrow(code_node.get_right(), data_node.get_left(), buff=0.2, color=YELLOW, stroke_width=5)
        fly_lbl = zh("代码飞向数据本地执行 ✓", size=19, color=YELLOW, weight="BOLD").next_to(fly_arr, UP, buff=0.15)
        self.play(GrowArrow(fly_arr), FadeIn(fly_lbl), run_time=0.9)
        self.play(code_node.animate.scale(0.65).move_to(data_node.get_top() + DOWN * 0.35), run_time=1.1)
        self.finish_segment(t0, d0)
        self.play(FadeOut(code_node), FadeOut(data_node), FadeOut(fly_arr), FadeOut(fly_lbl), FadeOut(sub), run_time=0.5)

        # 段 2 & 3：WordCount + Combiner 压缩
        t1, d1 = self.speak(1)
        sub = self.subtitle("开启 Combiner 本地归并：跨网络传输从 8 条压到 5 条！")
        self.play(FadeIn(sub), run_time=0.3)

        m_box = VGroup(
            card_box(3.4, 3.0, stroke=BLUE_C),
            zh("Map 输出 (8 条)\n<cat,1> <dog,1>\n<cat,1> <cat,1>\n<dog,1> <bird,1>\n<dog,1> <cat,1>", size=16, color=WHITE),
        ).move_to(LEFT * 4.3)
        c_box = VGroup(
            card_box(3.4, 3.0, stroke=GREEN_C),
            zh("Combiner 后 (5 条)\nSplit1:\n<cat,3> <dog,1>\nSplit2:\n<dog,2> <bird,1> <cat,1>", size=16, color=GREEN_C),
        ).move_to(UP * 0.0)
        r_box = VGroup(
            card_box(3.2, 3.0, stroke=PURPLE_B),
            zh("Reduce 最终结果\n<bird, 1>\n<cat, 4>\n<dog, 3>", size=19, color=PURPLE_B, weight="BOLD"),
        ).move_to(RIGHT * 4.3)

        a1 = Arrow(m_box.get_right(), c_box.get_left(), buff=0.12, color=GREEN_C)
        a2 = Arrow(c_box.get_right(), r_box.get_left(), buff=0.12, color=PURPLE_B)

        self.play(FadeIn(m_box), run_time=0.8)
        self.play(GrowArrow(a1), FadeIn(c_box, shift=RIGHT * 0.2), run_time=1.2)
        self.play(Indicate(c_box, color=YELLOW), run_time=0.9)
        self.finish_segment(t1, d1)

        t2, d2 = self.speak(2)
        sub2 = self.subtitle("Shuffle 分区排序汇入 Reduce：Combiner 不改变 WordCount 结果，但不能直接求均值")
        self.play(ReplacementTransform(sub, sub2), run_time=0.3)
        self.play(GrowArrow(a2), FadeIn(r_box, shift=RIGHT * 0.2), run_time=1.0)
        self.play(Indicate(r_box, color=YELLOW), run_time=0.9)
        self.finish_segment(t2, d2)


# ==============================================================================
# 第 9 章 · Spark
# ==============================================================================
class Ch09SparkScene(BaseReviewScene):
    chapter_key = "ch09"
    chapter_badge = "第 9 章"
    chapter_title = "内存计算框架 Spark · RDD / 惰性求值 / Stage 划分"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：MR 落盘 vs Spark 内存
        t0, d0 = self.speak(0)
        sub = self.subtitle("MapReduce 每步落盘 HDFS 极慢  vs  Spark 基于内存 RDD + DAG 快 10~100 倍")
        self.play(FadeIn(sub), run_time=0.3)

        mr_row = VGroup(
            card_box(10.8, 1.35, stroke=RED_C),
            zh("MapReduce：读磁盘 → Map → 写磁盘 → Shuffle → 读磁盘 → Reduce → 写磁盘（慢！）", size=19, color=RED_C),
        ).move_to(UP * 1.0)
        sp_row = VGroup(
            card_box(10.8, 1.35, stroke=GREEN_C),
            zh("Spark：读数据 → 内存 RDD 流水线 (map → filter → reduce) → 输出（快 10~100x！）", size=19, color=GREEN_C, weight="BOLD"),
        ).move_to(DOWN * 0.9)

        self.play(FadeIn(mr_row, shift=RIGHT * 0.2), run_time=0.9)
        self.play(FadeIn(sp_row, shift=RIGHT * 0.2), run_time=0.9)
        self.play(Indicate(sp_row, color=YELLOW), run_time=0.8)
        self.finish_segment(t0, d0)
        self.play(FadeOut(mr_row), FadeOut(sp_row), FadeOut(sub), run_time=0.5)

        # 段 2 & 3：RDD 惰性求值 + 宽窄依赖切 Stage
        t1, d1 = self.speak(1)
        sub = self.subtitle("转换操作（map/filter/reduceByKey）惰性不干活；遇到 Action（collect）才触发执行！")
        self.play(FadeIn(sub), run_time=0.3)

        rdds = [
            ("textFile()", "源 RDD", GREY_B),
            ("flatMap()", "转换 · 窄", BLUE_C),
            ("map()", "转换 · 窄", BLUE_C),
            ("reduceByKey()", "转换 · 宽!", RED_C),
            ("collect()", "行动 Action!", GREEN_C),
        ]
        chain = VGroup()
        for name, tag, col in rdds:
            b = card_box(2.15, 1.45, stroke=col)
            chain.add(VGroup(b, VGroup(zh(name, size=17, color=col, weight="BOLD"), zh(tag, size=14, color=WHITE)).arrange(DOWN, buff=0.16).move_to(b)))
        chain.arrange(RIGHT, buff=0.32).move_to(UP * 0.25)
        arrows = VGroup(*[Arrow(chain[i].get_right(), chain[i + 1].get_left(), buff=0.05, color=GREY_B) for i in range(4)])

        self.play(LaggedStart(*[FadeIn(c) for c in chain[:4]], lag_ratio=0.25), Create(arrows[:3]), run_time=1.8)
        lazy_note = zh("（目前仅记录 DAG 血缘，尚未真正计算）", size=18, color=ORANGE).next_to(chain, DOWN, buff=0.4)
        self.play(FadeIn(lazy_note), run_time=0.5)
        self.play(GrowArrow(arrows[3]), FadeIn(chain[4], scale=1.15), run_time=0.9)
        self.play(FadeOut(lazy_note), Indicate(chain[4], color=YELLOW), run_time=0.7)
        self.finish_segment(t1, d1)

        # 段 3：宽依赖红虚线一刀切 Stage
        t2, d2 = self.speak(2)
        sub2 = self.subtitle("Stage 划分铁律：从后往前倒推 DAG，遇窄依赖合并，遇宽依赖（Shuffle）一刀切开！")
        self.play(ReplacementTransform(sub, sub2), run_time=0.3)

        cut_x = (chain[2].get_right()[0] + chain[3].get_left()[0]) / 2
        cut_line = DashedLine(UP * 1.9 + RIGHT * cut_x, DOWN * 1.3 + RIGHT * cut_x, color=RED, stroke_width=4)
        st1 = SurroundingRectangle(VGroup(chain[0], chain[1], chain[2]), color=TEAL, buff=0.15)
        st2 = SurroundingRectangle(VGroup(chain[3], chain[4]), color=ORANGE, buff=0.15)
        st1_lbl = zh("Stage 1（窄依赖流水线）", size=18, color=TEAL, weight="BOLD").next_to(st1, DOWN, buff=0.2)
        st2_lbl = zh("Stage 2（Shuffle 后）", size=18, color=ORANGE, weight="BOLD").next_to(st2, DOWN, buff=0.2)

        self.play(Create(cut_line), run_time=0.8)
        self.play(Create(st1), FadeIn(st1_lbl), Create(st2), FadeIn(st2_lbl), run_time=1.1)
        self.finish_segment(t2, d2)


# ==============================================================================
# 第 10 章 · 流计算
# ==============================================================================
class Ch10StreamingScene(BaseReviewScene):
    chapter_key = "ch10"
    chapter_badge = "第 10 章"
    chapter_title = "实时流计算 · 流程 / Storm vs Spark Streaming"

    def construct(self) -> None:
        self.setup_stage()

        # 段 1：流数据特点 vs MapReduce
        t0, d0 = self.speak(0)
        sub = self.subtitle("流数据：快速持续到达、无界巨大、价值随时间衰减 → MapReduce 先存后算太慢！")
        self.play(FadeIn(sub), run_time=0.3)

        left_card = VGroup(
            card_box(5.4, 2.7, stroke=RED_C),
            zh("传统批处理（MapReduce）\n先存满 HDFS → 再启动计算\n延迟：分钟 ~ 小时级\n盗刷钱早转走了！", size=18, color=RED_C),
        ).move_to(LEFT * 3.1)
        right_card = VGroup(
            card_box(5.4, 2.7, stroke=GREEN_C),
            zh("实时流计算（Streaming）\n边到达边内存计算，常驻运行\n延迟：毫秒 ~ 秒级\n100ms 内实时拦截风控！", size=18, color=GREEN_C),
        ).move_to(RIGHT * 3.1)

        self.play(FadeIn(left_card, shift=RIGHT * 0.2), FadeIn(right_card, shift=LEFT * 0.2), run_time=1.2)
        self.finish_segment(t0, d0)
        self.play(FadeOut(left_card), FadeOut(right_card), FadeOut(sub), run_time=0.5)

        # 段 2：流计算 4 步一般流程
        t1, d1 = self.speak(1)
        sub = self.subtitle("流计算四步流水线：数据采集 → Kafka 削峰缓冲 → 实时计算 → 存储/大屏告警")
        self.play(FadeIn(sub), run_time=0.3)

        steps = [
            ("1. 数据采集", "传感器 / 埋点", TEAL),
            ("2. 消息队列", "Kafka 削峰缓冲", ORANGE),
            ("3. 实时计算", "Storm / Spark / Flink", BLUE_C),
            ("4. 结果输出", "Redis / 大屏 / 告警", GREEN_C),
        ]
        pipe = VGroup()
        for t, d, col in steps:
            b = card_box(2.7, 1.7, stroke=col)
            pipe.add(VGroup(b, VGroup(zh(t, size=19, color=col, weight="BOLD"), zh(d, size=16, color=WHITE)).arrange(DOWN, buff=0.2).move_to(b)))
        pipe.arrange(RIGHT, buff=0.38).move_to(UP * 0.15)
        p_arr = VGroup(*[Arrow(pipe[i].get_right(), pipe[i + 1].get_left(), buff=0.06, color=YELLOW) for i in range(3)])

        self.play(FadeIn(pipe[0]), run_time=0.5)
        for i in range(3):
            self.play(GrowArrow(p_arr[i]), FadeIn(pipe[i + 1]), run_time=0.75)
        self.finish_segment(t1, d1)
        self.play(FadeOut(pipe), FadeOut(p_arr), FadeOut(sub), run_time=0.5)

        # 段 3：Storm vs Spark Streaming
        t2, d2 = self.speak(2)
        sub = self.subtitle("Storm：纯流逐条（Spout→Bolt，毫秒级）  |  Spark Streaming：微批 DStream（高吞吐）")
        self.play(FadeIn(sub), run_time=0.3)

        storm_g = VGroup(
            card_box(5.6, 2.8, stroke=ORANGE),
            zh("Apache Storm（纯流逐条）\n核心：Spout(源) → Bolt(算子)\n模型：单条 Tuple 实时流过\n特点：毫秒级极低延迟", size=19, color=ORANGE),
        ).move_to(LEFT * 3.15)
        spark_g = VGroup(
            card_box(5.6, 2.8, stroke=BLUE_C),
            zh("Spark Streaming（微批）\n核心：DStream（离散流）\n模型：按小时间片切成微批 RDD\n特点：吞吐更高、批流生态统一", size=19, color=BLUE_C),
        ).move_to(RIGHT * 3.15)

        self.play(FadeIn(storm_g, shift=UP * 0.25), FadeIn(spark_g, shift=UP * 0.25), run_time=1.1)
        dot1 = Dot(color=YELLOW, radius=0.1).move_to(storm_g.get_left() + RIGHT * 0.3 + DOWN * 1.1)
        self.play(dot1.animate.move_to(storm_g.get_right() + LEFT * 0.3 + DOWN * 1.1), run_time=0.8)
        self.play(FadeOut(dot1), Indicate(spark_g, color=YELLOW), run_time=0.8)
        self.finish_segment(t2, d2)
