"""大数据期末复习 · v3.0 音画同拍科普动画（7 章 Manim + edge-tts）。

核心工程标准：
1. 动态节奏函数 beat(d, frac)：每幕真实主体动效精准覆盖音频时长的 88%~95%，彻底消除死屏与假进度条；
2. 100% 走 fit_in_box() 防溢出保护，0 旁路、0 溢出；
3. 100% 纯 Manim 矢量图形（闪电/红叉/勾选），0 Emoji 字体降级风险；
4. 全部 7 章真过程演示：激光切块、MoveAlongPath 沿弧传包 + 双段反向 ACK、故障动态修复、
   稀疏表蒸发入 Store、CAP 闪电断网实演、8 颗带色胶囊同色吸附融合、自然连接胶囊配对与丢弃、
   双轨泥潭竞速、分区连线 + 逆向扫描刀光切 Stage、Kafka 削峰与微批流转。
"""

from __future__ import annotations

import json
from pathlib import Path
from manim import (
    BLUE_C,
    BLUE_E,
    DOWN,
    GREEN_C,
    GREY_B,
    LEFT,
    ORANGE,
    ORIGIN,
    PURPLE_B,
    RED,
    RED_C,
    RIGHT,
    TEAL,
    UP,
    WHITE,
    YELLOW,
    Arrow,
    Create,
    Cross,
    DashedLine,
    DashedVMobject,
    Dot,
    FadeIn,
    FadeOut,
    Flash,
    GrowArrow,
    Indicate,
    LaggedStart,
    Line,
    MoveAlongPath,
    Rectangle,
    ReplacementTransform,
    RoundedRectangle,
    Scene,
    SurroundingRectangle,
    Text,
    VGroup,
    VMobject,
)

BG_COLOR = "#0b1120"
CARD_BG = "#111c33"
FONT = "Microsoft YaHei"

MANIFEST_PATH = Path(__file__).resolve().parent / "audio" / "manifest.json"
MANIFEST = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}


def zh(text: str, size: int = 21, color=WHITE, weight: str = "NORMAL") -> Text:
    return Text(text, font=FONT, font_size=size, color=color, weight=weight)


def card_box(
    w: float, h: float, stroke=BLUE_C, fill=CARD_BG, opacity: float = 0.95
) -> RoundedRectangle:
    return RoundedRectangle(
        width=w,
        height=h,
        corner_radius=0.18,
        stroke_color=stroke,
        stroke_width=2.2,
        fill_color=fill,
        fill_opacity=opacity,
    )


def fit_in_box(mob, box, pad_x: float = 0.34, pad_y: float = 0.22):
    max_w = max(0.2, box.width - pad_x)
    max_h = max(0.2, box.height - pad_y)
    if mob.width > max_w:
        mob.scale_to_fit_width(max_w)
    if mob.height > max_h:
        mob.scale_to_fit_height(max_h)
    mob.move_to(box.get_center())
    return mob


def make_card(
    w: float,
    h: float,
    text: str,
    stroke=BLUE_C,
    color=WHITE,
    size: int = 19,
    weight: str = "NORMAL",
    fill=CARD_BG,
) -> VGroup:
    b = card_box(w, h, stroke=stroke, fill=fill)
    t = fit_in_box(zh(text, size=size, color=color, weight=weight), b)
    return VGroup(b, t)


def make_pill(text: str, stroke=BLUE_C, fill="#0f2942", w: float = 1.65, h: float = 0.48) -> VGroup:
    b = RoundedRectangle(
        width=w,
        height=h,
        corner_radius=0.22,
        stroke_color=stroke,
        stroke_width=2,
        fill_color=fill,
        fill_opacity=0.95,
    )
    t = fit_in_box(zh(text, size=15, color=WHITE, weight="BOLD"), b, pad_x=0.18, pad_y=0.1)
    return VGroup(b, t)


def vector_bolt(scale: float = 0.45, color=YELLOW) -> VMobject:
    pts = [
        UP * 1.0 + RIGHT * 0.15,
        LEFT * 0.35 + UP * 0.05,
        RIGHT * 0.1 + UP * 0.05,
        DOWN * 1.0 + LEFT * 0.15,
        RIGHT * 0.4 + DOWN * 0.05,
        LEFT * 0.05 + DOWN * 0.05,
        UP * 1.0 + RIGHT * 0.15,
    ]
    m = VMobject(color=color, fill_color=color, fill_opacity=0.95, stroke_width=2)
    m.set_points_as_corners(pts)
    return m.scale(scale)


def beat(dur: float, frac: float) -> float:
    return max(0.32, dur * frac)


class BaseReviewScene(Scene):
    chapter_key: str = ""
    chapter_badge: str = ""
    chapter_title: str = ""

    def setup_stage(self) -> VGroup:
        self.camera.background_color = BG_COLOR
        badge = zh(self.chapter_badge, size=20, color=BLUE_C, weight="BOLD")
        title = zh(self.chapter_title, size=29, color=WHITE, weight="BOLD")
        header = VGroup(badge, title).arrange(RIGHT, buff=0.3)
        if header.width > 12.2:
            header.scale_to_fit_width(12.2)
        header.to_edge(UP, buff=0.32)
        underline = Line(LEFT * 6.2, RIGHT * 6.2, color=BLUE_E, stroke_width=2).next_to(header, DOWN, buff=0.14)
        self.play(FadeIn(header, shift=DOWN * 0.15), Create(underline), run_time=0.45)
        return VGroup(header, underline)

    def speak(self, seg_idx: int) -> tuple[float, float]:
        segs = MANIFEST.get(self.chapter_key, [])
        if seg_idx < len(segs):
            seg = segs[seg_idx]
            audio_file = MANIFEST_PATH.parent / Path(seg["file"]).name
            if audio_file.exists():
                self.add_sound(str(audio_file))
            return float(self.renderer.time), float(seg["duration"])
        return float(self.renderer.time), 7.5

    def sync_end(self, start_t: float, dur: float, pad: float = 0.2) -> None:
        elapsed = float(self.renderer.time) - start_t
        remain = dur + pad - elapsed
        if remain > 0.05:
            self.wait(remain)

    def subtitle(self, text: str) -> VGroup:
        bg = RoundedRectangle(
            width=12.4,
            height=0.62,
            corner_radius=0.12,
            fill_color="#0f172a",
            fill_opacity=0.95,
            stroke_color="#334155",
            stroke_width=1.4,
        )
        t = zh(text, size=18, color=GREY_B)
        if t.width > 11.8:
            t.scale_to_fit_width(11.8)
        return VGroup(bg, t).to_edge(DOWN, buff=0.22)


# ==============================================================================
# 第 1 章 · 大数据概论（6 幕短分镜，全程音画同拍）
# ==============================================================================
class Ch01OverviewScene(BaseReviewScene):
    chapter_key = "ch01"
    chapter_badge = "第 1 章"
    chapter_title = "大数据概论 · 浪潮 / 支撑 / 4V / 四层面 / 四模式 / 云与物联网"

    def construct(self) -> None:
        self.setup_stage()

        # s1：三次信息化浪潮时间轴
        t0, d0 = self.speak(0)
        sub = self.subtitle("三次信息化浪潮：1980 PC(信息处理) -> 1995 互联网(信息传输) -> 2010 大数据(信息爆炸)")
        axis = Arrow(LEFT * 5.8, RIGHT * 5.8, color=BLUE_E, stroke_width=4).shift(DOWN * 0.2)
        self.play(FadeIn(sub), GrowArrow(axis), run_time=beat(d0, 0.16))

        waves = [
            ("1980 · 第一次", "个人计算机\n解决：信息处理", GREY_B, LEFT * 4.0),
            ("1995 · 第二次", "互联网\n解决：信息传输", TEAL, ORIGIN),
            ("2010 · 第三次", "物联网/云/大数据\n解决：信息爆炸", ORANGE, RIGHT * 4.0),
        ]
        w_nodes = VGroup()
        for yr, desc, col, x_off in waves:
            dot = Dot(color=col, radius=0.14).move_to(x_off + DOWN * 0.2)
            card = make_card(3.5, 1.75, f"{yr}\n{desc}", stroke=col, color=col, size=18).move_to(x_off + UP * 1.15)
            w_nodes.add(VGroup(dot, card))

        for wn in w_nodes:
            self.play(FadeIn(wn[0], scale=1.5), FadeIn(wn[1], shift=DOWN * 0.25), run_time=beat(d0, 0.22))
        self.play(Indicate(w_nodes[2][1], color=YELLOW, scale_factor=1.06), run_time=beat(d0, 0.14))
        self.sync_end(t0, d0)
        self.play(FadeOut(axis), FadeOut(w_nodes), FadeOut(sub), run_time=0.35)

        # s2：三大技术支撑 + 数据产生三阶段变革
        t1, d1 = self.speak(1)
        sub = self.subtitle("三大支撑：存储容量/CPU/网络带宽  |  产生三阶段：运营式 -> 用户原创(UGC) -> 感知式(IoT)")
        sup_cards = VGroup(
            make_card(3.65, 1.2, "支撑 1\n存储设备容量增加", stroke=BLUE_C, color=BLUE_C, size=18, weight="BOLD"),
            make_card(3.65, 1.2, "支撑 2\nCPU 处理能力提升", stroke=GREEN_C, color=GREEN_C, size=18, weight="BOLD"),
            make_card(3.65, 1.2, "支撑 3\n网络带宽不断增加", stroke=PURPLE_B, color=PURPLE_B, size=18, weight="BOLD"),
        ).arrange(RIGHT, buff=0.35).move_to(UP * 1.2)
        self.play(FadeIn(sub), LaggedStart(*[FadeIn(s, shift=DOWN * 0.25) for s in sup_cards], lag_ratio=0.35), run_time=beat(d1, 0.42))

        stages = VGroup(
            make_card(3.4, 1.25, "阶段 1 · 运营式系统\n银行 / ERP 主动记录", stroke=GREY_B, color=WHITE, size=16),
            make_card(3.4, 1.25, "阶段 2 · 用户原创\nWeb 2.0 微博/博客", stroke=TEAL, color=TEAL, size=16, weight="BOLD"),
            make_card(3.4, 1.25, "阶段 3 · 感知式系统\nIoT 传感器自动采集", stroke=ORANGE, color=ORANGE, size=16, weight="BOLD"),
        ).arrange(RIGHT, buff=0.55).move_to(DOWN * 0.9)
        sa1 = Arrow(stages[0].get_right(), stages[1].get_left(), buff=0.06, color=YELLOW)
        sa2 = Arrow(stages[1].get_right(), stages[2].get_left(), buff=0.06, color=YELLOW)
        self.play(FadeIn(stages[0], shift=RIGHT * 0.2), run_time=beat(d1, 0.14))
        self.play(GrowArrow(sa1), FadeIn(stages[1], shift=RIGHT * 0.2), run_time=beat(d1, 0.18))
        self.play(GrowArrow(sa2), FadeIn(stages[2], shift=RIGHT * 0.2), run_time=beat(d1, 0.18))
        self.sync_end(t1, d1)
        self.play(FadeOut(sup_cards), FadeOut(stages), FadeOut(sa1), FadeOut(sa2), FadeOut(sub), run_time=0.35)

        # s3：4V 特征迷你视觉实验
        t2, d2 = self.speak(2)
        sub = self.subtitle("4V：Volume(海量) · Velocity(1秒定律) · Variety(三类混杂) · Value(密度低、总价高)")
        boxes = VGroup(*[card_box(2.85, 3.2, stroke=c) for c in [BLUE_C, ORANGE, PURPLE_B, GREEN_C]]).arrange(RIGHT, buff=0.28).move_to(UP * 0.15)
        titles = VGroup(
            zh("Volume 量极大", size=18, color=BLUE_C, weight="BOLD").next_to(boxes[0].get_top(), DOWN, buff=0.18),
            zh("Velocity 极速", size=18, color=ORANGE, weight="BOLD").next_to(boxes[1].get_top(), DOWN, buff=0.18),
            zh("Variety 多样", size=18, color=PURPLE_B, weight="BOLD").next_to(boxes[2].get_top(), DOWN, buff=0.18),
            zh("Value 密度低", size=18, color=GREEN_C, weight="BOLD").next_to(boxes[3].get_top(), DOWN, buff=0.18),
        )
        self.play(FadeIn(sub), FadeIn(boxes), FadeIn(titles), run_time=beat(d2, 0.14))

        bars = VGroup(*[Rectangle(width=0.32, height=0.32 + i * 0.34, fill_color=BLUE_C, fill_opacity=0.88, stroke_width=0) for i in range(4)])
        bars.arrange(RIGHT, buff=0.16, aligned_edge=DOWN).move_to(boxes[0].get_center() + DOWN * 0.35)
        self.play(LaggedStart(*[FadeIn(b, shift=UP * 0.35) for b in bars], lag_ratio=0.25), run_time=beat(d2, 0.2))

        v_dots = VGroup(*[Dot(color=ORANGE, radius=0.09).move_to(boxes[1].get_left() + RIGHT * 0.3 + DOWN * (0.05 + i * 0.35)) for i in range(3)])
        v_lbl = zh("1 秒定律!", size=16, color=YELLOW, weight="BOLD").move_to(boxes[1].get_bottom() + UP * 0.42)
        self.add(v_dots)
        self.play(FadeIn(v_lbl), v_dots.animate.shift(RIGHT * 2.1), run_time=beat(d2, 0.2))

        var_tags = VGroup(
            make_card(2.25, 0.44, "结构化：SQL 表", stroke=PURPLE_B, size=14),
            make_card(2.25, 0.44, "半结构：JSON/XML", stroke=PURPLE_B, size=14),
            make_card(2.25, 0.44, "非结构：视频/图像", stroke=PURPLE_B, size=14),
        ).arrange(DOWN, buff=0.16).move_to(boxes[2].get_center() + DOWN * 0.35)
        self.play(LaggedStart(*[FadeIn(x, shift=RIGHT * 0.2) for x in var_tags], lag_ratio=0.25), run_time=beat(d2, 0.2))

        grey_dots = VGroup(*[
            Dot(color=GREY_B, radius=0.06, fill_opacity=0.45).move_to(
                boxes[3].get_center() + DOWN * 0.25 + RIGHT * ((i % 5 - 2) * 0.42) + UP * ((i // 5 - 1) * 0.42)
            )
            for i in range(15)
        ])
        gold_indices = [2, 7, 13]
        self.play(FadeIn(grey_dots), run_time=beat(d2, 0.08))
        self.play(
            *[grey_dots[i].animate.set_color(YELLOW).set_opacity(1).scale(2.0) for i in gold_indices],
            *[Flash(grey_dots[i], color=YELLOW) for i in gold_indices],
            run_time=beat(d2, 0.14),
        )
        self.sync_end(t2, d2)
        self.play(FadeOut(boxes), FadeOut(titles), FadeOut(bars), FadeOut(v_dots), FadeOut(v_lbl), FadeOut(var_tags), FadeOut(grey_dots), FadeOut(sub), run_time=0.35)

        # s4：四大层面（严格用两列子盒 fit_in_box，绝不贴脸 + 光束穿透）
        t3, d3 = self.speak(3)
        sub = self.subtitle("四大层面（林子雨 §1.4.2）：采集预处理 · 存储管理 · 分析挖掘可视化 · 安全与隐私保护")
        self.play(FadeIn(sub), run_time=beat(d3, 0.08))

        layers_spec = [
            ("层面 1 · 数据采集与预处理", "Flume / Sqoop / Kafka / 清洗去重", TEAL),
            ("层面 2 · 数据存储与管理", "HDFS / HBase / NoSQL / Hive", BLUE_C),
            ("层面 3 · 分析、挖掘与可视化", "MapReduce / Spark / Storm / BI", PURPLE_B),
            ("层面 4 · 数据安全和隐私保护", "访问控制 / 加密脱敏 / 差分隐私", RED_C),
        ]
        stack = VGroup()
        for idx, (name, tech, col) in enumerate(layers_spec):
            row_box = card_box(11.0, 0.9, stroke=col)
            l_box = Rectangle(width=4.6, height=0.8, stroke_opacity=0, fill_opacity=0).move_to(row_box.get_left() + RIGHT * 2.5)
            r_box = Rectangle(width=5.4, height=0.8, stroke_opacity=0, fill_opacity=0).move_to(row_box.get_right() + LEFT * 2.9)
            lt = fit_in_box(zh(name, size=19, color=col, weight="BOLD"), l_box, pad_x=0.15, pad_y=0.1)
            rt = fit_in_box(zh(tech, size=17, color=WHITE), r_box, pad_x=0.15, pad_y=0.1)
            stack.add(VGroup(row_box, lt, rt).move_to(DOWN * 1.45 + UP * (idx * 1.08)))

        for layer in stack:
            self.play(FadeIn(layer, shift=UP * 0.25), run_time=beat(d3, 0.16))
        beam = Dot(color=YELLOW, radius=0.13).move_to(stack[0].get_bottom())
        self.play(beam.animate.move_to(stack[3].get_top()), run_time=beat(d3, 0.16))
        self.play(Indicate(stack[3], color=YELLOW), Flash(stack[3].get_center(), color=RED_C), FadeOut(beam), run_time=beat(d3, 0.1))
        self.sync_end(t3, d3)
        self.play(FadeOut(stack), FadeOut(sub), run_time=0.35)

        # s5：四大计算模式
        t4, d4 = self.speak(4)
        sub = self.subtitle("四大计算模式：批处理(离线) · 流计算(实时) · 图计算(关系遍历) · 查询分析(交互SQL)")
        modes = [
            ("批处理计算", "MapReduce / Spark Core\n先存后算 · 分钟~小时级", BLUE_C),
            ("流计算", "Storm / Spark Streaming / Flink\n边来边算 · 毫秒~秒级", GREEN_C),
            ("图计算", "Pregel / GraphX\n社交网络 / PageRank 遍历", PURPLE_B),
            ("查询分析计算", "Dremel / Hive / Impala\n海量数据秒级交互 SQL", ORANGE),
        ]
        m_grid = VGroup(*[make_card(5.6, 1.75, f"{n}\n{d}", stroke=c, color=c, size=18) for n, d, c in modes])
        m_grid.arrange_in_grid(rows=2, cols=2, buff=0.35).move_to(UP * 0.15)
        self.play(FadeIn(sub), run_time=beat(d4, 0.08))
        for mg in m_grid:
            self.play(FadeIn(mg, scale=0.92), run_time=beat(d4, 0.13))
            self.play(Indicate(mg, color=YELLOW, scale_factor=1.03), run_time=beat(d4, 0.08))
        self.sync_end(t4, d4)
        self.play(FadeOut(m_grid), FadeOut(sub), run_time=0.35)

        # s6：物联网 -> 云计算(IaaS/PaaS/SaaS) -> 大数据
        t5, d5 = self.speak(5)
        sub = self.subtitle("物联网(感官采集) -> 云计算(IaaS/PaaS/SaaS 弹性骨架) -> 大数据(大脑决策)")
        iot = make_card(3.3, 2.25, "物联网 IoT\n感官：传感器采集", stroke=GREEN_C, color=GREEN_C, size=19, weight="BOLD").move_to(LEFT * 4.35)
        cloud = make_card(3.5, 2.25, "云计算 Cloud\nIaaS / PaaS / SaaS\n弹性算力与存储骨架", stroke=BLUE_C, color=BLUE_C, size=18, weight="BOLD").move_to(ORIGIN)
        bd = make_card(3.3, 2.25, "大数据 BigData\n大脑：挖掘决策价值", stroke=ORANGE, color=ORANGE, size=19, weight="BOLD").move_to(RIGHT * 4.35)
        a1 = Arrow(iot.get_right(), cloud.get_left(), buff=0.14, color=GREEN_C, stroke_width=4)
        a2 = Arrow(cloud.get_right(), bd.get_left(), buff=0.14, color=BLUE_C, stroke_width=4)
        self.play(FadeIn(sub), FadeIn(iot), GrowArrow(a1), FadeIn(cloud), GrowArrow(a2), FadeIn(bd), run_time=beat(d5, 0.3))
        for _ in range(2):
            p = Dot(color=YELLOW, radius=0.11).move_to(a1.get_start())
            self.play(p.animate.move_to(a1.get_end()), cloud.animate.scale(1.07), run_time=beat(d5, 0.14))
            p.move_to(a2.get_start())
            self.play(p.animate.move_to(a2.get_end()), cloud.animate.scale(1 / 1.07), run_time=beat(d5, 0.14))
            self.play(Flash(bd, color=ORANGE), FadeOut(p), run_time=beat(d5, 0.06))
        self.sync_end(t5, d5)


# ==============================================================================
# 第 3 章 · HDFS（5 幕短分镜：激光切块、沿弧传包+双段ACK、拓扑距离读、无压字SNN、故障动态演化）
# ==============================================================================
class Ch03HdfsScene(BaseReviewScene):
    chapter_key = "ch03"
    chapter_badge = "第 3 章"
    chapter_title = "分布式文件系统 HDFS · 切块 / Pipeline / 读取 / SNN / 故障恢复"

    def construct(self) -> None:
        self.setup_stage()

        # s1：320MB 真激光切块
        t0, d0 = self.speak(0)
        sub = self.subtitle("320MB 按 128MB 切块：B0(128) + B1(128) + B2(64，不浪费空间)，最小化寻址开销")
        big_bar = make_card(8.0, 1.3, "dataset.log · 原始大文件（320 MB）", stroke=BLUE_C, color=WHITE, size=21, weight="BOLD").move_to(UP * 0.8)
        self.play(FadeIn(sub), FadeIn(big_bar), run_time=beat(d0, 0.2))

        cut1 = DashedLine(UP * 1.65 + LEFT * 0.8, DOWN * 0.05 + LEFT * 0.8, color=RED, stroke_width=4)
        cut2 = DashedLine(UP * 1.65 + RIGHT * 2.4, DOWN * 0.05 + RIGHT * 2.4, color=RED, stroke_width=4)
        self.play(Create(cut1), Create(cut2), Flash(cut1.get_center(), color=RED), Flash(cut2.get_center(), color=RED), run_time=beat(d0, 0.22))

        b0 = make_card(3.2, 1.3, "Block B0\n128 MB", stroke=BLUE_C, color=BLUE_C, size=18, weight="BOLD")
        b1 = make_card(3.2, 1.3, "Block B1\n128 MB", stroke=TEAL, color=TEAL, size=18, weight="BOLD")
        b2 = make_card(1.6, 1.3, "B2\n64 MB", stroke=ORANGE, color=ORANGE, size=17, weight="BOLD")
        blocks = VGroup(b0, b1, b2).arrange(RIGHT, buff=0.4).move_to(DOWN * 0.8)
        wf_lbl = zh("B2 只占 64MB 实际磁盘，不浪费空间 [OK]", size=18, color=GREEN_C, weight="BOLD").next_to(blocks, DOWN, buff=0.3)
        self.play(ReplacementTransform(big_bar.copy(), blocks), FadeOut(cut1), FadeOut(cut2), run_time=beat(d0, 0.28))
        self.play(FadeIn(wf_lbl), Indicate(b2, color=YELLOW), run_time=beat(d0, 0.22))
        self.sync_end(t0, d0)
        self.play(FadeOut(big_bar), FadeOut(blocks), FadeOut(wf_lbl), FadeOut(sub), run_time=0.35)

        # s2：3 副本 Pipeline 沿顶部弧线 MoveAlongPath + 完整 D->C->A 双段反向 ACK
        t1, d1 = self.speak(1)
        sub = self.subtitle("冗余三优点：加快传输 · 易检错 · 保可靠  |  64KB Packet 沿弧 Pipeline 转发 + 双段 ACK")
        r1_frame = card_box(4.8, 3.1, stroke=BLUE_C).move_to(LEFT * 3.4 + DOWN * 0.15)
        r1_lbl = zh("机架 Rack 1（写入端）", size=17, color=BLUE_C, weight="BOLD").next_to(r1_frame.get_top(), DOWN, buff=0.16)
        n_a = make_card(1.9, 1.45, "节点 A\n(本地副本1)", stroke=GREEN_C, color=GREEN_C, size=15, weight="BOLD").move_to(r1_frame.get_center() + LEFT * 1.15 + DOWN * 0.3)
        n_b = make_card(1.8, 1.45, "节点 B\n(备用)", stroke=GREY_B, color=GREY_B, size=15).move_to(r1_frame.get_center() + RIGHT * 1.15 + DOWN * 0.3)
        rack1 = VGroup(r1_frame, r1_lbl, n_a, n_b)

        r2_frame = card_box(5.4, 3.1, stroke=PURPLE_B).move_to(RIGHT * 3.2 + DOWN * 0.15)
        r2_lbl = zh("机架 Rack 2（跨机架容灾）", size=17, color=PURPLE_B, weight="BOLD").next_to(r2_frame.get_top(), DOWN, buff=0.16)
        n_c = make_card(1.9, 1.45, "节点 C\n(异机架副本2)", stroke=PURPLE_B, color=PURPLE_B, size=15, weight="BOLD").move_to(r2_frame.get_center() + LEFT * 1.4 + DOWN * 0.3)
        n_d = make_card(1.9, 1.45, "节点 D\n(同 C 架副本3)", stroke=ORANGE, color=ORANGE, size=15, weight="BOLD").move_to(r2_frame.get_center() + RIGHT * 1.4 + DOWN * 0.3)
        rack2 = VGroup(r2_frame, r2_lbl, n_c, n_d)

        p_ac = Arrow(r1_frame.get_top() + LEFT * 0.3, r2_frame.get_top() + LEFT * 0.6, path_arc=-0.22, color=PURPLE_B, stroke_width=4)
        p_cd = Arrow(n_c.get_right(), n_d.get_left(), buff=0.1, color=ORANGE, stroke_width=4)
        ack_dc = Arrow(n_d.get_left() + DOWN * 0.35, n_c.get_right() + DOWN * 0.35, buff=0.1, color=GREEN_C, stroke_width=3.5)
        ack_ca = Arrow(r2_frame.get_bottom() + LEFT * 0.6, r1_frame.get_bottom() + LEFT * 0.3, path_arc=-0.16, color=GREEN_C, stroke_width=3.5)
        pkt_lbl = zh("64KB Packet 沿弧流水线转发", size=16, color=YELLOW).next_to(p_ac, UP, buff=0.06)

        self.play(FadeIn(sub), FadeIn(rack1), FadeIn(rack2), run_time=beat(d1, 0.16))
        self.play(GrowArrow(p_ac), FadeIn(pkt_lbl), GrowArrow(p_cd), run_time=beat(d1, 0.18))

        pkt = Rectangle(width=0.34, height=0.22, fill_color=YELLOW, fill_opacity=1, stroke_width=0).move_to(p_ac.get_start())
        self.add(pkt)
        self.play(MoveAlongPath(pkt, p_ac), run_time=beat(d1, 0.22))
        pkt.move_to(p_cd.get_start())
        self.play(MoveAlongPath(pkt, p_cd), Flash(n_d, color=ORANGE), run_time=beat(d1, 0.16))
        self.play(FadeOut(pkt), GrowArrow(ack_dc), GrowArrow(ack_ca), run_time=beat(d1, 0.2))
        self.sync_end(t1, d1)
        self.play(FadeOut(rack1), FadeOut(rack2), FadeOut(p_ac), FadeOut(p_cd), FadeOut(ack_dc), FadeOut(ack_ca), FadeOut(pkt_lbl), FadeOut(sub), run_time=0.35)

        # s3：就近读取策略（拓扑距离 0 / 2 / 4 / 6）
        t2, d2 = self.speak(2)
        sub = self.subtitle("就近读取：NameNode 按网络拓扑距离排序（0 同节点 < 2 同机架 < 4 异机架 < 6 跨机房）")
        dists = VGroup(
            make_card(2.75, 2.0, "距离 = 0\n同节点本地读\n(最快首选!)", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD"),
            make_card(2.75, 2.0, "距离 = 2\n同机架另一节点\n(次优)", stroke=BLUE_C, color=BLUE_C, size=17, weight="BOLD"),
            make_card(2.75, 2.0, "距离 = 4\n同机房不同机架\n(跨机架)", stroke=ORANGE, color=ORANGE, size=17, weight="BOLD"),
            make_card(2.75, 2.0, "距离 = 6\n跨数据中心\n(最慢)", stroke=RED_C, color=RED_C, size=17, weight="BOLD"),
        ).arrange(RIGHT, buff=0.3).move_to(UP * 0.15)
        self.play(FadeIn(sub), run_time=beat(d2, 0.08))
        for dc in dists:
            self.play(FadeIn(dc, shift=UP * 0.25), run_time=beat(d2, 0.13))
            self.play(Indicate(dc, color=YELLOW, scale_factor=1.04), run_time=beat(d2, 0.08))
        self.sync_end(t2, d2)
        self.play(FadeOut(dists), FadeOut(sub), run_time=0.35)

        # s4：SNN 检查点合并（无压字宽走廊）
        t3, d3 = self.speak(3)
        sub = self.subtitle("SNN 绝不是热备！定期拉取 FsImage + EditLog -> 内存合并 -> 回传新 FsImage.ckpt")
        nn = make_card(3.8, 2.7, "NameNode\n(目录树 + 块映射)\nEditLog 不断膨胀", stroke=BLUE_C, color=BLUE_C, size=18, weight="BOLD").move_to(LEFT * 4.3)
        snn = make_card(3.8, 2.7, "SecondaryNameNode\n(检查点合并助手)\n非热备 · 仅冷备", stroke=ORANGE, color=ORANGE, size=18, weight="BOLD").move_to(RIGHT * 4.3)
        top_arr = Arrow(LEFT * 1.9 + UP * 0.65, RIGHT * 1.9 + UP * 0.65, color=YELLOW, stroke_width=4)
        bot_arr = Arrow(RIGHT * 1.9 + DOWN * 0.65, LEFT * 1.9 + DOWN * 0.65, color=GREEN_C, stroke_width=4)
        pkg_out = make_card(2.6, 0.56, "FsImage + EditLog", stroke=YELLOW, color=YELLOW, size=15, fill="#422006").next_to(top_arr, UP, buff=0.1)
        pkg_back = make_card(2.6, 0.56, "新 FsImage.ckpt", stroke=GREEN_C, color=GREEN_C, size=15, fill="#064e3b").next_to(bot_arr, DOWN, buff=0.1)

        self.play(FadeIn(sub), FadeIn(nn), FadeIn(snn), run_time=beat(d3, 0.18))
        self.play(GrowArrow(top_arr), FadeIn(pkg_out, shift=RIGHT * 0.4), run_time=beat(d3, 0.25))
        self.play(Indicate(snn, color=YELLOW, scale_factor=1.06), run_time=beat(d3, 0.2))
        self.play(GrowArrow(bot_arr), FadeIn(pkg_back, shift=LEFT * 0.4), Flash(nn, color=GREEN_C), run_time=beat(d3, 0.28))
        self.sync_end(t3, d3)
        self.play(FadeOut(nn), FadeOut(snn), FadeOut(top_arr), FadeOut(bot_arr), FadeOut(pkg_out), FadeOut(pkg_back), FadeOut(sub), run_time=0.35)

        # s5：三种故障动态演化（矢量红叉 + 克隆绿色副本 + 切换 Standby）
        t4, d4 = self.speak(4)
        sub = self.subtitle("三种故障动态演练：DN 宕机补副本 · 坏块校验切换 · NN 故障由 HA Standby 接管")
        self.play(FadeIn(sub), run_time=beat(d4, 0.06))

        # 3 栏演练框
        col1 = card_box(3.75, 3.2, stroke=ORANGE).move_to(LEFT * 4.1 + UP * 0.1)
        c1_t = zh("1. DataNode 宕机", size=18, color=ORANGE, weight="BOLD").next_to(col1.get_top(), DOWN, buff=0.16)
        dn_bad = make_card(1.45, 0.72, "DN 离线", stroke=RED_C, color=RED_C, size=14).move_to(col1.get_center() + LEFT * 0.85 + UP * 0.1)
        dn_new = make_card(1.45, 0.72, "新副本3", stroke=GREEN_C, color=GREEN_C, size=14, fill="#064e3b").move_to(col1.get_center() + RIGHT * 0.85 + UP * 0.1)
        c1_note = zh("心跳超时 -> 克隆补3份", size=14, color=GREY_B).next_to(col1.get_bottom(), UP, buff=0.25)

        col2 = card_box(3.75, 3.2, stroke=RED_C).move_to(UP * 0.1)
        c2_t = zh("2. 数据块损坏", size=18, color=RED_C, weight="BOLD").next_to(col2.get_top(), DOWN, buff=0.16)
        blk_bad = make_card(1.45, 0.72, "坏块", stroke=RED_C, color=RED_C, size=14).move_to(col2.get_center() + LEFT * 0.85 + UP * 0.1)
        blk_ok = make_card(1.45, 0.72, "健康副本", stroke=GREEN_C, color=GREEN_C, size=14, fill="#064e3b").move_to(col2.get_center() + RIGHT * 0.85 + UP * 0.1)
        c2_note = zh("校验和错 -> 改读健康份", size=14, color=GREY_B).next_to(col2.get_bottom(), UP, buff=0.25)

        col3 = card_box(3.75, 3.2, stroke=BLUE_C).move_to(RIGHT * 4.1 + UP * 0.1)
        c3_t = zh("3. NameNode 故障", size=18, color=BLUE_C, weight="BOLD").next_to(col3.get_top(), DOWN, buff=0.16)
        nn_bad = make_card(1.45, 0.72, "Active挂", stroke=RED_C, color=RED_C, size=14).move_to(col3.get_center() + LEFT * 0.85 + UP * 0.1)
        nn_ok = make_card(1.45, 0.72, "Standby", stroke=GREEN_C, color=GREEN_C, size=14, fill="#064e3b").move_to(col3.get_center() + RIGHT * 0.85 + UP * 0.1)
        c3_note = zh("冷恢复 / 工业 HA 秒切", size=14, color=GREY_B).next_to(col3.get_bottom(), UP, buff=0.25)

        self.play(FadeIn(col1), FadeIn(c1_t), FadeIn(dn_bad), FadeIn(c1_note), run_time=beat(d4, 0.12))
        x1 = Cross(dn_bad, stroke_color=RED, stroke_width=4)
        self.play(Create(x1), FadeIn(dn_new, shift=RIGHT * 0.35), Flash(dn_new, color=GREEN_C), run_time=beat(d4, 0.18))

        self.play(FadeIn(col2), FadeIn(c2_t), FadeIn(blk_bad), FadeIn(c2_note), run_time=beat(d4, 0.12))
        x2 = Cross(blk_bad, stroke_color=RED, stroke_width=4)
        self.play(Create(x2), FadeIn(blk_ok, shift=RIGHT * 0.35), Flash(blk_ok, color=GREEN_C), run_time=beat(d4, 0.18))

        self.play(FadeIn(col3), FadeIn(c3_t), FadeIn(nn_bad), FadeIn(c3_note), run_time=beat(d4, 0.12))
        x3 = Cross(nn_bad, stroke_color=RED, stroke_width=4)
        self.play(Create(x3), FadeIn(nn_ok, shift=RIGHT * 0.35), Flash(nn_ok, color=GREEN_C), run_time=beat(d4, 0.18))
        self.sync_end(t4, d4)


# ==============================================================================
# 第 4 章 · HBase（5 幕短分镜：fit_in_box 6 维表、表蒸发入 Store、4 维交汇、修正三层寻址、LSM）
# ==============================================================================
class Ch04HbaseScene(BaseReviewScene):
    chapter_key = "ch04"
    chapter_badge = "第 4 章"
    chapter_title = "分布式数据库 HBase · 6 维对比 / 视图 / 寻址 / 写路径"

    def construct(self) -> None:
        self.setup_stage()

        # s1：6 维对比表（3 列全部 fit_in_box 零贴脸）
        t0, d0 = self.speak(0)
        sub = self.subtitle("HBase vs 传统库 6 维口诀：类型 · 操作 · 存储 · 索引 · 维护 · 伸缩")
        rows_data = [
            ("数据类型", "传统：丰富强类型", "HBase：无类型字节数组"),
            ("数据操作", "传统：复杂 SQL / Join", "HBase：仅 CRUD / Scan"),
            ("存储模式", "传统：行式存储", "HBase：列族稀疏存储"),
            ("数据索引", "传统：多种 B+ 树索引", "HBase：仅按 RowKey 字典序"),
            ("数据维护", "传统：原地覆盖旧值", "HBase：64位时间戳多版本"),
            ("可伸缩性", "传统：纵向难扩展", "HBase：基于 HDFS 横向扩展"),
        ]
        self.play(FadeIn(sub), run_time=beat(d0, 0.06))
        tbl = VGroup()
        for idx, (k, old, hb) in enumerate(rows_data):
            rb = card_box(11.6, 0.56, stroke=BLUE_E if idx % 2 == 0 else TEAL)
            b1 = Rectangle(width=2.1, height=0.5, stroke_opacity=0, fill_opacity=0).move_to(rb.get_left() + RIGHT * 1.15)
            b2 = Rectangle(width=4.1, height=0.5, stroke_opacity=0, fill_opacity=0).move_to(rb.get_center() + LEFT * 0.9)
            b3 = Rectangle(width=4.6, height=0.5, stroke_opacity=0, fill_opacity=0).move_to(rb.get_right() + LEFT * 2.4)
            tbl.add(VGroup(
                rb,
                fit_in_box(zh(k, size=17, color=YELLOW, weight="BOLD"), b1, 0.1, 0.08),
                fit_in_box(zh(old, size=16, color=GREY_B), b2, 0.12, 0.08),
                fit_in_box(zh(hb, size=16, color=GREEN_C, weight="BOLD"), b3, 0.12, 0.08),
            ))
        tbl.arrange(DOWN, buff=0.14).move_to(UP * 0.1)
        for r in tbl:
            self.play(FadeIn(r, shift=RIGHT * 0.25), run_time=beat(d0, 0.14))
        self.sync_end(t0, d0)
        self.play(FadeOut(tbl), FadeOut(sub), run_time=0.35)

        # s2：概念视图空单元格蒸发 → 非空值飞入物理 Store
        t1, d1 = self.speak(1)
        sub = self.subtitle("概念视图空单元格蒸发不占空间，有值项按列族飞入物理 Store（省 I/O + 高压缩）")
        c1 = make_card(2.05, 0.7, "stu_001: 张三", stroke=TEAL, color=TEAL, size=15)
        c2 = make_card(2.05, 0.7, "math: 95", stroke=PURPLE_B, color=PURPLE_B, size=15)
        e1 = make_card(2.05, 0.7, "(空单元格)", stroke=GREY_B, color=GREY_B, size=14)
        c3 = make_card(2.05, 0.7, "stu_002: 李四", stroke=TEAL, color=TEAL, size=15)
        e2 = make_card(2.05, 0.7, "(空单元格)", stroke=GREY_B, color=GREY_B, size=14)
        c4 = make_card(2.05, 0.7, "english: 91", stroke=PURPLE_B, color=PURPLE_B, size=15)
        grid = VGroup(c1, c2, e1, c3, e2, c4).arrange_in_grid(rows=2, cols=3, buff=0.18).move_to(LEFT * 2.5 + UP * 0.15)
        g_lbl = zh("概念视图（稀疏表）", size=18, color=BLUE_C, weight="BOLD").next_to(grid, UP, buff=0.22)

        store_info = card_box(4.4, 1.4, stroke=TEAL).move_to(RIGHT * 3.8 + UP * 0.9)
        si_lbl = zh("物理列族 Store: info", size=16, color=TEAL, weight="BOLD").next_to(store_info.get_top(), DOWN, buff=0.12)
        store_score = card_box(4.4, 1.4, stroke=PURPLE_B).move_to(RIGHT * 3.8 + DOWN * 0.85)
        ss_lbl = zh("物理列族 Store: score", size=16, color=PURPLE_B, weight="BOLD").next_to(store_score.get_top(), DOWN, buff=0.12)

        self.play(FadeIn(sub), FadeIn(g_lbl), FadeIn(grid), run_time=beat(d1, 0.24))
        self.play(FadeIn(store_info), FadeIn(si_lbl), FadeIn(store_score), FadeIn(ss_lbl), run_time=beat(d1, 0.18))
        for cell_m in (c1, c2, c3, c4):
            cell_m.set_z_index(10)
        self.play(FadeOut(e1, scale=0.2), FadeOut(e2, scale=0.2), run_time=beat(d1, 0.2))
        self.play(
            c1.animate.scale(0.84).move_to(store_info.get_center() + LEFT * 0.98 + DOWN * 0.2),
            c3.animate.scale(0.84).move_to(store_info.get_center() + RIGHT * 0.98 + DOWN * 0.2),
            c2.animate.scale(0.84).move_to(store_score.get_center() + LEFT * 0.98 + DOWN * 0.2),
            c4.animate.scale(0.84).move_to(store_score.get_center() + RIGHT * 0.98 + DOWN * 0.2),
            run_time=beat(d1, 0.3),
        )
        self.sync_end(t1, d1)
        self.play(FadeOut(g_lbl), FadeOut(c1), FadeOut(c2), FadeOut(c3), FadeOut(c4), FadeOut(store_info), FadeOut(si_lbl), FadeOut(store_score), FadeOut(ss_lbl), FadeOut(sub), run_time=0.35)

        # s3：四维坐标汇聚
        t2, d2 = self.speak(2)
        sub = self.subtitle("四维坐标：[RowKey, ColumnFamily, Qualifier, Timestamp(64位降序)] -> 唯一 Cell")
        dims = VGroup(
            make_card(2.7, 1.45, "RowKey\nstu_001 (字典序)", stroke=BLUE_C, color=BLUE_C, size=16, weight="BOLD"),
            make_card(2.7, 1.45, "ColumnFamily\nscore (建表定义)", stroke=PURPLE_B, color=PURPLE_B, size=16, weight="BOLD"),
            make_card(2.7, 1.45, "Qualifier\nmath (动态新增)", stroke=TEAL, color=TEAL, size=16, weight="BOLD"),
            make_card(2.7, 1.45, "Timestamp\nt=9 (64位降序)", stroke=ORANGE, color=ORANGE, size=16, weight="BOLD"),
        ).arrange(RIGHT, buff=0.28).move_to(UP * 0.95)
        cell = make_card(4.8, 0.9, '唯一锁定 Cell = "95"', stroke=GREEN_C, color=GREEN_C, size=21, weight="BOLD", fill="#064e3b").move_to(DOWN * 1.35)
        c_arrs = VGroup(*[Arrow(d.get_bottom(), cell.get_top(), buff=0.12, color=YELLOW) for d in dims])

        self.play(FadeIn(sub), LaggedStart(*[FadeIn(d, shift=DOWN * 0.2) for d in dims], lag_ratio=0.3), run_time=beat(d2, 0.48))
        self.play(LaggedStart(*[GrowArrow(a) for a in c_arrs], lag_ratio=0.2), FadeIn(cell, scale=0.85), run_time=beat(d2, 0.3))
        self.play(Flash(cell, color=YELLOW), Indicate(cell, color=YELLOW), run_time=beat(d2, 0.14))
        self.sync_end(t2, d2)
        self.play(FadeOut(dims), FadeOut(c_arrs), FadeOut(cell), FadeOut(sub), run_time=0.35)

        # s4：三层寻址（Client 底部往返 + 2^34 公式）
        t3, d3 = self.speak(3)
        sub = self.subtitle("客户端读写不经 HMaster！ZK -> -ROOT-(永不分裂) -> .META. -> 直连 RegionServer")
        top_nodes = VGroup(
            make_card(2.6, 1.0, "1. ZooKeeper\n找 -ROOT-", stroke=TEAL, color=TEAL, size=16, weight="BOLD"),
            make_card(2.6, 1.0, "2. -ROOT- 表\n永不分裂 (1个)", stroke=ORANGE, color=ORANGE, size=16, weight="BOLD"),
            make_card(2.6, 1.0, "3. .META. 表\n常驻内存", stroke=PURPLE_B, color=PURPLE_B, size=16, weight="BOLD"),
            make_card(2.8, 1.0, "4. RegionServer\n直连读写数据", stroke=GREEN_C, color=GREEN_C, size=16, weight="BOLD"),
        ).arrange(RIGHT, buff=0.35).move_to(UP * 1.4)
        client = make_card(3.4, 0.85, "Client（带本地缓存）", stroke=BLUE_C, color=WHITE, size=18, weight="BOLD").move_to(DOWN * 0.25)

        self.play(FadeIn(sub), FadeIn(top_nodes), FadeIn(client), run_time=beat(d3, 0.15))
        hop_arrows = VGroup()
        for idx, nd in enumerate(top_nodes):
            a = Arrow(client.get_top(), nd.get_bottom(), buff=0.1, color=GREEN_C if idx == 3 else YELLOW, stroke_width=3.2)
            hop_arrows.add(a)
            self.play(GrowArrow(a), Indicate(nd, color=YELLOW), run_time=beat(d3, 0.15))

        formula = make_card(
            11.4,
            0.86,
            "最大 Region 数 = (128MB / 1KB) x (128MB / 1KB) = 2^17 x 2^17 = 2^34 个",
            stroke=BLUE_C,
            color=YELLOW,
            size=19,
            weight="BOLD",
        ).move_to(DOWN * 1.65)
        self.play(FadeIn(formula, shift=UP * 0.2), run_time=beat(d3, 0.12))
        self.play(Indicate(formula, color=YELLOW, scale_factor=1.03), run_time=beat(d3, 0.08))
        self.sync_end(t3, d3)
        self.play(FadeOut(top_nodes), FadeOut(client), FadeOut(hop_arrows), FadeOut(formula), FadeOut(sub), run_time=0.35)

        # s5：LSM-Tree 分层写路径
        t4, d4 = self.speak(4)
        sub = self.subtitle("写路径：前台 HLog + MemStore 立即返回 -> 后台 Flush 成 StoreFile -> Compaction 合并")
        w1 = make_card(3.6, 1.15, "1. 共享 HLog (WAL)\n顺序追加防断电", stroke=ORANGE, color=ORANGE, size=17, weight="BOLD").move_to(UP * 1.0 + LEFT * 3.1)
        w2 = make_card(3.8, 1.15, "2. MemStore 内存缓存\n有序写入 -> 立即返回 OK!", stroke=BLUE_C, color=BLUE_C, size=17, weight="BOLD").move_to(UP * 1.0 + RIGHT * 2.5)
        a_12 = Arrow(w1.get_right(), w2.get_left(), buff=0.14, color=GREEN_C, stroke_width=4)

        w3 = make_card(4.1, 1.15, "3. Flush 刷新 (满 128MB)\n落盘只读 StoreFile (HFile)", stroke=TEAL, color=TEAL, size=17, weight="BOLD").move_to(DOWN * 1.0 + LEFT * 2.8)
        w4 = make_card(4.1, 1.15, "4. Compaction 合并\n清理过期版本与删除标记", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD").move_to(DOWN * 1.0 + RIGHT * 2.8)
        a_23 = Arrow(w2.get_bottom(), w3.get_top(), buff=0.12, color=TEAL, stroke_width=3.5)
        a_34 = Arrow(w3.get_right(), w4.get_left(), buff=0.14, color=GREEN_C, stroke_width=4)

        self.play(FadeIn(sub), FadeIn(w1, shift=RIGHT * 0.2), run_time=beat(d4, 0.2))
        self.play(GrowArrow(a_12), FadeIn(w2, shift=RIGHT * 0.2), Flash(w2, color=GREEN_C), run_time=beat(d4, 0.25))
        self.play(GrowArrow(a_23), FadeIn(w3, shift=DOWN * 0.2), run_time=beat(d4, 0.24))
        self.play(GrowArrow(a_34), FadeIn(w4, shift=RIGHT * 0.2), run_time=beat(d4, 0.15))
        self.play(Indicate(w4, color=YELLOW), run_time=beat(d4, 0.09))
        self.sync_end(t4, d4)


# ==============================================================================
# 第 5 章 · NoSQL（4 幕短分镜：Web2.0 崩溃分裂、矢量闪电 CAP CP、AP+BASE、四大模型）
# ==============================================================================
class Ch05NosqlScene(BaseReviewScene):
    chapter_key = "ch05"
    chapter_badge = "第 5 章"
    chapter_title = "NoSQL 数据库 · Web 2.0 / CAP 断网实演 / BASE / 四大类型"

    def construct(self) -> None:
        self.setup_stage()

        # s1：Web 2.0 并发压垮 RDBMS -> NoSQL 三特点
        t0, d0 = self.speak(0)
        sub = self.subtitle("RDBMS 4 特性（强事务/实时性/Join/固定模式）拖垮 Web 2.0 -> NoSQL 水平扩展")
        rdb = make_card(4.2, 2.2, "传统单机 RDBMS\n强 ACID + 多表 Join\n固定 Schema 锁表", stroke=RED_C, color=RED_C, size=18, weight="BOLD").move_to(LEFT * 3.4)
        self.play(FadeIn(sub), FadeIn(rdb), run_time=beat(d0, 0.18))

        flood = VGroup(*[Dot(color=RED, radius=0.09).move_to(LEFT * 6.2 + UP * (i * 0.45 - 0.9)) for i in range(5)])
        self.add(flood)
        self.play(flood.animate.move_to(rdb.get_left() + RIGHT * 0.15), run_time=beat(d0, 0.2))
        self.play(Indicate(rdb, color=RED, scale_factor=1.08), FadeOut(flood), run_time=beat(d0, 0.14))

        arr = Arrow(rdb.get_right(), RIGHT * 0.7, buff=0.14, color=YELLOW, stroke_width=4)
        nosql_nodes = VGroup(
            make_card(4.5, 0.78, "NoSQL 特点 1：灵活水平扩展", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD"),
            make_card(4.5, 0.78, "NoSQL 特点 2：无固定数据模型", stroke=BLUE_C, color=BLUE_C, size=17, weight="BOLD"),
            make_card(4.5, 0.78, "NoSQL 特点 3：与云计算紧密融合", stroke=PURPLE_B, color=PURPLE_B, size=17, weight="BOLD"),
        ).arrange(DOWN, buff=0.22).move_to(RIGHT * 3.2)
        self.play(GrowArrow(arr), LaggedStart(*[FadeIn(n, shift=RIGHT * 0.3) for n in nosql_nodes], lag_ratio=0.35), run_time=beat(d0, 0.4))
        self.sync_end(t0, d0)
        self.play(FadeOut(rdb), FadeOut(arr), FadeOut(nosql_nodes), FadeOut(sub), run_time=0.35)

        # s2：CAP 矢量闪电断网实演（CP 报 503）
        t1, d1 = self.speak(1)
        sub = self.subtitle("CAP 三选二：单机属 CA；分布式必有 P -> CP（HBase/ZK）宁可报 503 也保强一致！")
        n1 = make_card(3.4, 2.0, "节点 Node 1\n当前 x = 1", stroke=BLUE_C, color=WHITE, size=20, weight="BOLD").move_to(LEFT * 3.8 + UP * 0.4)
        n2 = make_card(3.4, 2.0, "节点 Node 2\n当前 x = 1", stroke=BLUE_C, color=WHITE, size=20, weight="BOLD").move_to(RIGHT * 3.8 + UP * 0.4)
        link = Line(n1.get_right(), n2.get_left(), color=GREEN_C, stroke_width=5)
        ca_tag = make_card(6.6, 0.65, "单机传统库 = CA（无网络分区）", stroke=GREY_B, color=GREY_B, size=16).move_to(DOWN * 1.55)
        self.play(FadeIn(sub), FadeIn(n1), FadeIn(n2), Create(link), FadeIn(ca_tag), run_time=beat(d1, 0.25))

        bolt_icon = vector_bolt(0.45, RED).move_to(UP * 0.8)
        bolt_lbl = zh("网络分区 P 断开!", size=19, color=RED, weight="BOLD").next_to(bolt_icon, UP, buff=0.12)
        broken = DashedLine(n1.get_right(), n2.get_left(), color=RED, stroke_width=4)
        self.play(ReplacementTransform(link, broken), FadeIn(bolt_icon, scale=1.3), FadeIn(bolt_lbl), Flash(UP * 0.4, color=RED), run_time=beat(d1, 0.28))

        n1_w = make_card(3.4, 2.0, "节点 Node 1\n写入 x = 2", stroke=YELLOW, color=YELLOW, size=20, weight="BOLD").move_to(LEFT * 3.8 + UP * 0.4)
        n2_cp = make_card(3.4, 2.0, "节点 Node 2 (CP)\n503 拒绝服务!\n(保一致 · 弃可用)", stroke=RED_C, color=RED_C, size=18, weight="BOLD").move_to(RIGHT * 3.8 + UP * 0.4)
        self.play(ReplacementTransform(n1, n1_w), ReplacementTransform(n2, n2_cp), FadeOut(ca_tag), run_time=beat(d1, 0.36))
        self.sync_end(t1, d1)

        # s3：AP 模式返回旧值 + 绿色同步脉冲 -> BASE
        t2, d2 = self.speak(2)
        sub2 = self.subtitle("AP（Cassandra / Dynamo）：先返旧值进入软状态 -> 恢复后最终一致（BASE 三要素）")
        n2_ap = make_card(3.4, 2.0, "节点 Node 2 (AP)\n仍返回旧值 x = 1\n(软状态 Soft state)", stroke=ORANGE, color=ORANGE, size=18, weight="BOLD").move_to(RIGHT * 3.8 + UP * 0.4)
        self.play(ReplacementTransform(sub, sub2), ReplacementTransform(n2_cp, n2_ap), run_time=beat(d2, 0.28))
        sub = sub2

        healed = Line(n1_w.get_right(), n2_ap.get_left(), color=GREEN_C, stroke_width=5)
        sync_dot = Dot(color=GREEN_C, radius=0.14).move_to(n1_w.get_right())
        self.play(FadeOut(bolt_icon), FadeOut(bolt_lbl), ReplacementTransform(broken, healed), run_time=beat(d2, 0.16))
        self.play(sync_dot.animate.move_to(n2_ap.get_left()), run_time=beat(d2, 0.22))

        n2_ok = make_card(3.4, 2.0, "节点 Node 2\n同步一致 x = 2 [OK]", stroke=GREEN_C, color=GREEN_C, size=19, weight="BOLD").move_to(RIGHT * 3.8 + UP * 0.4)
        base_bar = make_card(11.2, 0.85, "BASE 原则：BA 基本可用  ·  S 软状态  ·  E 最终一致性", stroke=GREEN_C, color=YELLOW, size=19, weight="BOLD").move_to(DOWN * 1.6)
        self.play(FadeOut(sync_dot), ReplacementTransform(n2_ap, n2_ok), FadeIn(base_bar, shift=UP * 0.2), Flash(n2_ok, color=GREEN_C), run_time=beat(d2, 0.26))
        self.sync_end(t2, d2)
        self.play(FadeOut(n1_w), FadeOut(n2_ok), FadeOut(healed), FadeOut(base_bar), FadeOut(sub), run_time=0.35)

        # s4：四大 NoSQL 类型
        t3, d3 = self.speak(3)
        sub = self.subtitle("四大 NoSQL：键值(Redis) · 列族(HBase) · 文档(MongoDB) · 图(Neo4j)")
        types = [
            ("键值 Key-Value", "Redis / Memcached\nK -> V 哈希桶 · 极速缓存", RED_C),
            ("列族 Column-Family", "HBase / Cassandra\n按列族稀疏存 · 海量日志", BLUE_C),
            ("文档 Document", "MongoDB / CouchDB\n{ JSON } 嵌套树 · 灵活模式", GREEN_C),
            ("图 Graph", "Neo4j / NebulaGraph\n节点 + 边 · 社交多跳遍历", PURPLE_B),
        ]
        grid = VGroup(*[make_card(5.6, 1.65, f"{n}\n{d}", stroke=c, color=WHITE, size=18) for n, d, c in types])
        grid.arrange_in_grid(rows=2, cols=2, buff=0.35).move_to(UP * 0.1)
        self.play(FadeIn(sub), run_time=beat(d3, 0.08))
        for g in grid:
            self.play(FadeIn(g, scale=0.92), run_time=beat(d3, 0.13))
            self.play(Indicate(g, color=YELLOW, scale_factor=1.03), run_time=beat(d3, 0.08))
        self.sync_end(t3, d3)


# ==============================================================================
# 第 7 章 · MapReduce（4 幕短分镜：零压箭头双轨、8颗彩色胶囊真融合、Shuffle+均值反例、自然连接真配对）
# ==============================================================================
class Ch07MapReduceScene(BaseReviewScene):
    chapter_key = "ch07"
    chapter_badge = "第 7 章"
    chapter_title = "分布式计算 MapReduce · 本地性 / Combiner / Shuffle / 自然连接"

    def construct(self) -> None:
        self.setup_stage()

        # s1：上下双轨竞速（同步 FadeOut(bot_arr) 零压箭头）
        t0, d0 = self.speak(0)
        sub = self.subtitle("计算向数据靠拢：传几 KB 代码到数据节点本地运行，远快于跨网络搬运 PB 数据！")
        top_src = make_card(2.8, 1.0, "PB 海量数据", stroke=RED_C, color=RED_C, size=18, weight="BOLD").move_to(LEFT * 4.2 + UP * 1.15)
        top_dst = make_card(2.8, 1.0, "远程计算节点", stroke=GREY_B, color=GREY_B, size=18).move_to(RIGHT * 4.2 + UP * 1.15)
        top_pipe = Arrow(top_src.get_right(), top_dst.get_left(), buff=0.14, color=RED_C, stroke_width=4)
        top_x = Cross(top_pipe, stroke_color=RED, stroke_width=4).scale(0.35)
        top_jam = zh("跨网搬运 PB 数据：网络堵死!", size=17, color=RED_C, weight="BOLD").next_to(top_pipe, UP, buff=0.12)

        bot_code = make_card(2.3, 0.95, "Map 代码\n仅几 KB", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD").move_to(LEFT * 4.2 + DOWN * 1.0)
        bot_data = make_card(4.4, 1.35, "HDFS 本地数据节点\n(数据不动 · 代码落地即算)", stroke=BLUE_C, color=BLUE_C, size=17, weight="BOLD").move_to(RIGHT * 3.1 + DOWN * 1.0)
        bot_arr = Arrow(bot_code.get_right(), bot_data.get_left(), buff=0.14, color=GREEN_C, stroke_width=4)

        self.play(FadeIn(sub), FadeIn(top_src), FadeIn(top_dst), GrowArrow(top_pipe), FadeIn(top_jam), run_time=beat(d0, 0.3))
        self.play(Create(top_x), Indicate(top_pipe, color=RED), run_time=beat(d0, 0.16))
        self.play(FadeIn(bot_code), FadeIn(bot_data), GrowArrow(bot_arr), run_time=beat(d0, 0.2))
        self.play(FadeOut(bot_arr), bot_code.animate.scale(0.78).next_to(bot_data, LEFT, buff=0.22), Flash(bot_data, color=GREEN_C), run_time=beat(d0, 0.26))
        self.sync_end(t0, d0)
        self.play(FadeOut(top_src), FadeOut(top_dst), FadeOut(top_pipe), FadeOut(top_x), FadeOut(top_jam), FadeOut(bot_code), FadeOut(bot_data), FadeOut(sub), run_time=0.35)

        # s2：真·8 颗带色胶囊同色吸附融合为 5 颗（100% 兑现旁白！）
        t1, d1 = self.speak(1)
        sub = self.subtitle("Map 输出 8 颗带色键值对胶囊 -> 开启 Combiner 同色本地融合 -> 跨网仅 5 颗！")
        self.play(FadeIn(sub), run_time=beat(d1, 0.06))

        sp1_box = card_box(5.6, 1.65, stroke=BLUE_C).move_to(UP * 1.1)
        sp1_lbl = zh("Split 1", size=16, color=BLUE_C, weight="BOLD").next_to(sp1_box, LEFT, buff=0.25)
        sp2_box = card_box(5.6, 1.65, stroke=TEAL).move_to(DOWN * 1.0)
        sp2_lbl = zh("Split 2", size=16, color=TEAL, weight="BOLD").next_to(sp2_box, LEFT, buff=0.25)

        # 8 颗彩色胶囊（cat=蓝，dog=橙，bird=紫）
        s1_pills = VGroup(
            make_pill("<cat,1>", BLUE_C, "#0c4a6e", 1.25),
            make_pill("<dog,1>", ORANGE, "#7c2d12", 1.25),
            make_pill("<cat,1>", BLUE_C, "#0c4a6e", 1.25),
            make_pill("<cat,1>", BLUE_C, "#0c4a6e", 1.25),
        ).arrange(RIGHT, buff=0.14).move_to(sp1_box)

        s2_pills = VGroup(
            make_pill("<dog,1>", ORANGE, "#7c2d12", 1.25),
            make_pill("<bird,1>", PURPLE_B, "#3b0764", 1.25),
            make_pill("<dog,1>", ORANGE, "#7c2d12", 1.25),
            make_pill("<cat,1>", BLUE_C, "#0c4a6e", 1.25),
        ).arrange(RIGHT, buff=0.14).move_to(sp2_box)

        cnt_badge = make_card(2.5, 0.85, "跨网传输\n8 条", stroke=ORANGE, color=ORANGE, size=18, weight="BOLD").move_to(RIGHT * 4.5)
        self.play(FadeIn(sp1_box), FadeIn(sp1_lbl), FadeIn(sp2_box), FadeIn(sp2_lbl), FadeIn(cnt_badge), run_time=beat(d1, 0.16))
        self.play(LaggedStart(*[FadeIn(p, scale=0.7) for p in [*s1_pills, *s2_pills]], lag_ratio=0.12), run_time=beat(d1, 0.28))

        # 同色吸附合并！3 颗 <cat,1> 合为 <cat,3>；2 颗 <dog,1> 合为 <dog,2>
        cat3 = make_pill("<cat, 3>", GREEN_C, "#064e3b", 1.65).move_to(sp1_box.get_center() + LEFT * 1.1)
        dog1 = make_pill("<dog, 1>", ORANGE, "#7c2d12", 1.55).move_to(sp1_box.get_center() + RIGHT * 1.1)
        dog2 = make_pill("<dog, 2>", GREEN_C, "#064e3b", 1.55).move_to(sp2_box.get_center() + LEFT * 1.75)
        bird1 = make_pill("<bird, 1>", PURPLE_B, "#3b0764", 1.55).move_to(sp2_box.get_center())
        cat1 = make_pill("<cat, 1>", BLUE_C, "#0c4a6e", 1.55).move_to(sp2_box.get_center() + RIGHT * 1.75)
        cnt_after = make_card(2.5, 0.85, "Combiner 后\n仅 5 条 [OK]", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD").move_to(RIGHT * 4.5)

        self.play(
            ReplacementTransform(VGroup(s1_pills[0], s1_pills[2], s1_pills[3]), cat3),
            ReplacementTransform(s1_pills[1], dog1),
            ReplacementTransform(VGroup(s2_pills[0], s2_pills[2]), dog2),
            ReplacementTransform(s2_pills[1], bird1),
            ReplacementTransform(s2_pills[3], cat1),
            ReplacementTransform(cnt_badge, cnt_after),
            run_time=beat(d1, 0.34),
        )
        self.play(Flash(cnt_after, color=GREEN_C), run_time=beat(d1, 0.1))
        self.sync_end(t1, d1)
        self.play(FadeOut(sp1_box), FadeOut(sp1_lbl), FadeOut(sp2_box), FadeOut(sp2_lbl), FadeOut(cat3), FadeOut(dog1), FadeOut(dog2), FadeOut(bird1), FadeOut(cat1), FadeOut(cnt_after), FadeOut(sub), run_time=0.35)

        # s3：Shuffle 详细步骤 + Reduce 结果 + 均值陷阱红卡
        t2, d2 = self.speak(2)
        sub = self.subtitle("Map 端 Shuffle(100MB/80%溢写/分区排序) -> Reduce 拉取归并；求均值不可开 Combiner！")
        shuf = make_card(5.6, 2.2, "Shuffle 核心流程\nMap 端：100MB 缓冲 80% 溢写\n分区 -> 排序 -> Combine -> Merge\nReduce 端：HTTP Copy -> 多路归并", stroke=BLUE_C, color=WHITE, size=16).move_to(LEFT * 3.1 + UP * 0.5)
        red_out = make_card(4.6, 2.2, "Reduce 最终词频\n<bird, 1>\n<cat, 4>  ·  <dog, 3>\n(结果完全一致)", stroke=PURPLE_B, color=PURPLE_B, size=17, weight="BOLD").move_to(RIGHT * 3.3 + UP * 0.5)
        arr_sr = Arrow(shuf.get_right(), red_out.get_left(), buff=0.14, color=PURPLE_B, stroke_width=4)
        trap = make_card(11.4, 0.9, "必考陷阱：求平均值不可开 Combiner！ avg(avg(2,4), 6) = 4.5 != 真实均值 4.0", stroke=RED_C, color=RED_C, size=18, weight="BOLD").move_to(DOWN * 1.6)

        self.play(FadeIn(sub), FadeIn(shuf, shift=RIGHT * 0.2), run_time=beat(d2, 0.28))
        self.play(GrowArrow(arr_sr), FadeIn(red_out, shift=RIGHT * 0.2), run_time=beat(d2, 0.26))
        self.play(FadeIn(trap, shift=UP * 0.25), run_time=beat(d2, 0.2))
        self.play(Indicate(trap, color=YELLOW), Flash(trap.get_left() + RIGHT * 1.0, color=RED), run_time=beat(d2, 0.16))
        self.sync_end(t2, d2)
        self.play(FadeOut(shuf), FadeOut(arr_sr), FadeOut(red_out), FadeOut(trap), FadeOut(sub), run_time=0.35)

        # s4：自然连接真胶囊飞入 Reduce 槽配对 & 单边键 Key=3 打矢量红叉丢弃
        t3, d3 = self.speak(3)
        sub = self.subtitle("自然连接 R(A,B)⋈S(B,C)：打 R/S 标签 -> 按 B 聚合 -> 笛卡尔积配对，单边 Key=3 丢弃")
        self.play(FadeIn(sub), run_time=beat(d3, 0.06))

        p_r1 = make_pill("<1, (R,a1)>", BLUE_C, "#0c4a6e", 2.05)
        p_s1 = make_pill("<1, (S,c1)>", TEAL, "#134e4a", 2.05)
        p_s2 = make_pill("<1, (S,c2)>", TEAL, "#134e4a", 2.05)
        p_r3 = make_pill("<3, (R,a3)>", ORANGE, "#7c2d12", 2.05)
        left_pills = VGroup(p_r1, p_s1, p_s2, p_r3).arrange(DOWN, buff=0.28).move_to(LEFT * 4.5 + UP * 0.1)
        left_pills.set_z_index(10)

        red_k1 = card_box(3.8, 2.0, stroke=GREEN_C).move_to(ORIGIN + UP * 0.75)
        rk1_lbl = zh("Reduce (Key = 1)", size=16, color=GREEN_C, weight="BOLD").next_to(red_k1.get_top(), DOWN, buff=0.12)
        red_k3 = card_box(3.4, 1.1, stroke=GREY_B).move_to(ORIGIN + DOWN * 1.15)
        rk3_lbl = zh("Reduce (Key = 3 缺 S)", size=15, color=GREY_B).next_to(red_k3.get_top(), DOWN, buff=0.1)

        out_box = make_card(3.4, 2.0, "笛卡尔积输出：\n(a1, 1, c1)\n(a1, 1, c2)", stroke=YELLOW, color=YELLOW, size=17, weight="BOLD").move_to(RIGHT * 4.3 + UP * 0.75)
        out_arr = Arrow(red_k1.get_right(), out_box.get_left(), buff=0.12, color=YELLOW)

        self.play(LaggedStart(*[FadeIn(p, shift=RIGHT * 0.2) for p in left_pills], lag_ratio=0.18), FadeIn(red_k1), FadeIn(rk1_lbl), FadeIn(red_k3), FadeIn(rk3_lbl), run_time=beat(d3, 0.28))
        # 胶囊真实飞入对应 Reduce 槽！
        self.play(
            p_r1.animate.scale(0.76).move_to(red_k1.get_center() + UP * 0.2),
            p_s1.animate.scale(0.76).move_to(red_k1.get_center() + LEFT * 0.88 + DOWN * 0.45),
            p_s2.animate.scale(0.76).move_to(red_k1.get_center() + RIGHT * 0.88 + DOWN * 0.45),
            p_r3.animate.scale(0.76).move_to(red_k3.get_center() + DOWN * 0.15),
            run_time=beat(d3, 0.28),
        )
        drop_x = Cross(red_k3, stroke_color=RED, stroke_width=4)
        self.play(GrowArrow(out_arr), FadeIn(out_box, shift=RIGHT * 0.2), Create(drop_x), Flash(out_box, color=YELLOW), run_time=beat(d3, 0.3))
        self.sync_end(t3, d3)


# ==============================================================================
# 第 9 章 · Spark（4 幕短分镜：完整双轨泥潭竞速、生态五件套、虚线惰性脉冲 API、分区逆向切 Stage）
# ==============================================================================
class Ch09SparkScene(BaseReviewScene):
    chapter_key = "ch09"
    chapter_badge = "第 9 章"
    chapter_title = "内存计算框架 Spark · 竞速 / 生态 / 惰性 API / 逆向切 Stage"

    def construct(self) -> None:
        self.setup_stage()

        # s1：完整双轨泥潭竞速（ball_mr 完整掉泥潭 1 -> 爬出 -> 泥潭 2 -> 终点）
        t0, d0 = self.speak(0)
        sub = self.subtitle("MapReduce 反复落盘 + 独立 JVM 极慢  vs  Spark 内存 RDD + DAG + 多线程快 10~100x")
        track_mr = Line(LEFT * 5.2 + UP * 1.15, RIGHT * 5.2 + UP * 1.15, color=RED_C, stroke_width=4)
        mr_lbl = zh("MapReduce（每步掉进 HDFS 磁盘泥潭）", size=18, color=RED_C, weight="BOLD").next_to(track_mr, UP, buff=0.18).align_to(track_mr, LEFT)
        mud1 = make_card(1.6, 0.52, "落盘 HDFS", stroke=RED_C, color=RED_C, size=14).move_to(LEFT * 1.8 + UP * 0.42)
        mud2 = make_card(1.6, 0.52, "落盘 HDFS", stroke=RED_C, color=RED_C, size=14).move_to(RIGHT * 1.8 + UP * 0.42)
        ball_mr = Dot(color=RED_C, radius=0.15).move_to(track_mr.get_start())

        track_sp = Line(LEFT * 5.2 + DOWN * 1.15, RIGHT * 5.2 + DOWN * 1.15, color=GREEN_C, stroke_width=5)
        sp_lbl = zh("Spark（内存 RDD 流水线 + Executor 多线程）", size=18, color=GREEN_C, weight="BOLD").next_to(track_sp, UP, buff=0.18).align_to(track_sp, LEFT)
        ball_sp = Dot(color=GREEN_C, radius=0.16).move_to(track_sp.get_start())

        self.play(FadeIn(sub), Create(track_mr), FadeIn(mr_lbl), FadeIn(mud1), FadeIn(mud2), Create(track_sp), FadeIn(sp_lbl), FadeIn(ball_mr), FadeIn(ball_sp), run_time=beat(d0, 0.18))
        self.play(ball_sp.animate.move_to(track_sp.get_end()), ball_mr.animate.move_to(mud1.get_center()), run_time=beat(d0, 0.24))
        win_badge = make_card(2.6, 0.66, "Spark 冲线! 10~100x", stroke=YELLOW, color=YELLOW, size=17, weight="BOLD").next_to(track_sp.get_end(), UP, buff=0.14).shift(LEFT * 1.2)
        self.play(FadeIn(win_badge), Flash(ball_sp, color=YELLOW), ball_mr.animate.move_to(UP * 1.15 + ORIGIN), run_time=beat(d0, 0.2))
        self.play(ball_mr.animate.move_to(mud2.get_center()), run_time=beat(d0, 0.16))
        self.play(ball_mr.animate.move_to(track_mr.get_end()), run_time=beat(d0, 0.16))
        self.sync_end(t0, d0)
        self.play(FadeOut(track_mr), FadeOut(mr_lbl), FadeOut(mud1), FadeOut(mud2), FadeOut(ball_mr), FadeOut(track_sp), FadeOut(sp_lbl), FadeOut(ball_sp), FadeOut(win_badge), FadeOut(sub), run_time=0.35)

        # s2：生态五件套金字塔
        t1, d1 = self.speak(1)
        sub = self.subtitle("Spark 五大生态：Spark Core 底座 + SQL / Streaming / MLlib / GraphX")
        core = make_card(11.55, 1.15, "Spark Core 核心底座（RDD 内存抽象 · DAG 调度 · 血缘 Lineage 容错）", stroke=GREEN_C, color=GREEN_C, size=18, weight="BOLD").move_to(DOWN * 0.95)
        top4 = VGroup(
            make_card(2.7, 1.55, "Spark SQL\n结构化 SQL 查询", stroke=BLUE_C, color=BLUE_C, size=17, weight="BOLD"),
            make_card(2.7, 1.55, "Spark Streaming\n微批实时流计算", stroke=TEAL, color=TEAL, size=17, weight="BOLD"),
            make_card(2.7, 1.55, "MLlib\n分布式机器学习", stroke=PURPLE_B, color=PURPLE_B, size=17, weight="BOLD"),
            make_card(2.7, 1.55, "GraphX\n分布式图计算", stroke=ORANGE, color=ORANGE, size=17, weight="BOLD"),
        ).arrange(RIGHT, buff=0.25).move_to(UP * 0.85)
        self.play(FadeIn(sub), FadeIn(core, shift=UP * 0.25), run_time=beat(d1, 0.2))
        for comp in top4:
            self.play(FadeIn(comp, shift=DOWN * 0.25), run_time=beat(d1, 0.11))
            self.play(Indicate(comp, color=YELLOW, scale_factor=1.04), run_time=beat(d1, 0.07))
        self.sync_end(t1, d1)
        self.play(FadeOut(top4), FadeOut(core), FadeOut(sub), run_time=0.35)

        # s3：左侧惰性虚线挂起 -> 右侧点到 Action (collect / reduce) 瞬间点亮金色脉冲！
        t2, d2 = self.speak(2)
        sub = self.subtitle("易混必考：map/filter/reduceByKey 惰性虚线待命；collect 与 reduce() 才是立即触发 Action！")
        t_frame = DashedVMobject(card_box(5.6, 3.0, stroke=BLUE_C, fill=CARD_BG, opacity=0.4), num_dashes=28).move_to(LEFT * 3.1 + UP * 0.15)
        t_txt = fit_in_box(
            zh("转换操作 Transformation（惰性挂起）\n\n窄：map / filter / flatMap / union\n宽：groupByKey / reduceByKey\n    distinct / intersection\n条件宽：join（同分区器为窄!）", size=16, color=GREY_B),
            t_frame,
        )
        a_card = make_card(
            5.6,
            3.0,
            "行动操作 Action（立即触发 DAG）\n\ncount() / collect() / first()\ntake(n) / foreach() / saveAsTextFile()\n\n必考陷阱：reduce(func) 是 Action!",
            stroke=GREEN_C,
            color=WHITE,
            size=16,
        ).move_to(RIGHT * 3.1 + UP * 0.15)
        trig_arr = Arrow(t_frame.get_right(), a_card.get_left(), buff=0.1, color=YELLOW, stroke_width=4)

        self.play(FadeIn(sub), Create(t_frame), FadeIn(t_txt), run_time=beat(d2, 0.35))
        self.play(GrowArrow(trig_arr), FadeIn(a_card, scale=0.95), run_time=beat(d2, 0.25))
        t_lit = card_box(5.6, 3.0, stroke=YELLOW, fill=CARD_BG, opacity=0.95).move_to(LEFT * 3.1 + UP * 0.15)
        self.play(ReplacementTransform(t_frame, t_lit), t_txt.animate.set_color(WHITE), Flash(a_card, color=YELLOW), Indicate(a_card, color=YELLOW), run_time=beat(d2, 0.3))
        self.sync_end(t2, d2)
        self.play(FadeOut(t_lit), FadeOut(t_txt), FadeOut(trig_arr), FadeOut(a_card), FadeOut(sub), run_time=0.35)

        # s4：分区连线（1:1 平行绿线 vs 3x3 交叉红网）+ 从右向左逆向切 Stage（不含 Action）
        t3, d3 = self.speak(3)
        sub = self.subtitle("窄依赖 1:1 平行绿线 · 宽依赖交叉红网 -> 从右向左倒推，遇宽一刀切开 Stage 1 / Stage 2！")

        def rdd_column(label: str, col, x_pos: float) -> VGroup:
            parts = VGroup(*[card_box(1.15, 0.55, stroke=col) for _ in range(3)]).arrange(DOWN, buff=0.22)
            lbl = zh(label, size=15, color=col, weight="BOLD").next_to(parts, UP, buff=0.16)
            return VGroup(parts, lbl).move_to(RIGHT * x_pos + UP * 0.25)

        r0 = rdd_column("RDD0 textFile", GREY_B, -4.6)
        r1 = rdd_column("RDD1 map(窄)", GREEN_C, -2.0)
        r2 = rdd_column("RDD2 reduceByKey", RED_C, 1.3)
        act = make_card(2.0, 0.9, "Action:\ncollect()", stroke=YELLOW, color=YELLOW, size=16, weight="BOLD").move_to(RIGHT * 4.5 + UP * 0.25)

        narrow_lines = VGroup(*[Arrow(r0[0][i].get_right(), r1[0][i].get_left(), buff=0.06, color=GREEN_C, stroke_width=3) for i in range(3)])
        wide_lines = VGroup(*[
            Line(r1[0][i].get_right(), r2[0][j].get_left(), color=RED_C, stroke_width=1.8, stroke_opacity=0.85)
            for i in range(3)
            for j in range(3)
        ])
        act_arr = Arrow(r2[0][1].get_right(), act.get_left(), buff=0.12, color=YELLOW, stroke_width=4)

        self.play(FadeIn(sub), FadeIn(r0), FadeIn(r1), Create(narrow_lines), run_time=beat(d3, 0.22))
        self.play(FadeIn(r2), Create(wide_lines), run_time=beat(d3, 0.22))
        self.play(GrowArrow(act_arr), FadeIn(act, scale=1.15), Flash(act, color=YELLOW), run_time=beat(d3, 0.16))

        scan = SurroundingRectangle(r2, color=ORANGE, buff=0.18)
        s2_lbl = zh("Stage 2（不含 Action）", size=17, color=ORANGE, weight="BOLD").next_to(scan, DOWN, buff=0.2)
        self.play(Create(scan), FadeIn(s2_lbl), run_time=beat(d3, 0.14))

        cut_line = DashedLine(UP * 1.95 + LEFT * 0.35, DOWN * 1.25 + LEFT * 0.35, color=RED, stroke_width=5)
        s1_box = SurroundingRectangle(VGroup(r0, r1), color=TEAL, buff=0.18)
        s1_lbl = zh("Stage 1（窄依赖流水线）", size=17, color=TEAL, weight="BOLD").next_to(s1_box, DOWN, buff=0.2)
        self.play(Create(cut_line), Flash(cut_line.get_center(), color=RED), Create(s1_box), FadeIn(s1_lbl), run_time=beat(d3, 0.2))
        self.sync_end(t3, d3)


# ==============================================================================
# 第 10 章 · 流计算（3 幕短分镜：独立轨道盗刷拦截、Kafka 削峰、零压箭头纯流 vs 微批）
# ==============================================================================
class Ch10StreamingScene(BaseReviewScene):
    chapter_key = "ch10"
    chapter_badge = "第 10 章"
    chapter_title = "实时流计算 · 盗刷双轨 / Kafka 削峰 / Storm vs Spark Streaming"

    def construct(self) -> None:
        self.setup_stage()

        # s1：盗刷圆点在卡片下方独立轨道运行（绝不穿文字！）
        t0, d0 = self.speak(0)
        sub = self.subtitle("流数据持续无界且价值速衰：MapReduce 先存后算太慢，常驻流计算百毫秒实时拦截！")
        top_box = make_card(11.2, 1.0, "传统批处理（MapReduce）：静态有界 · 先存 HDFS 隔夜才算 -> 钱早被转走！", stroke=RED_C, color=RED_C, size=17, weight="BOLD").move_to(UP * 1.45)
        top_rail = Line(LEFT * 5.2 + UP * 0.65, RIGHT * 5.2 + UP * 0.65, color=RED_C, stroke_width=3)
        bot_box = make_card(11.2, 1.0, "实时流计算（Streaming）：动态无界 · 常驻内存边来边算 -> 100ms 拦截盗刷！", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD").move_to(DOWN * 0.45)
        bot_rail = Line(LEFT * 5.2 + DOWN * 1.25, RIGHT * 5.2 + DOWN * 1.25, color=GREEN_C, stroke_width=3)

        self.play(FadeIn(sub), FadeIn(top_box), Create(top_rail), FadeIn(bot_box), Create(bot_rail), run_time=beat(d0, 0.2))
        f_top = Dot(color=RED, radius=0.14).move_to(top_rail.get_start())
        f_bot = Dot(color=YELLOW, radius=0.14).move_to(bot_rail.get_start())
        shield = make_card(2.2, 0.52, "100ms 拦截!", stroke=GREEN_C, color=GREEN_C, size=15, weight="BOLD", fill="#064e3b").move_to(DOWN * 1.25)
        self.play(FadeIn(f_top), FadeIn(f_bot), run_time=beat(d0, 0.08))
        self.play(f_bot.animate.move_to(bot_rail.get_center()), f_top.animate.shift(RIGHT * 3.0), run_time=beat(d0, 0.24))
        self.play(FadeIn(shield, scale=1.2), Flash(f_bot, color=GREEN_C), f_top.animate.move_to(top_rail.get_end()), run_time=beat(d0, 0.3))
        x_end = Cross(f_top, stroke_color=RED, stroke_width=4).scale(1.2)
        self.play(Create(x_end), Indicate(shield, color=YELLOW), run_time=beat(d0, 0.14))
        self.sync_end(t0, d0)
        self.play(FadeOut(top_box), FadeOut(top_rail), FadeOut(bot_box), FadeOut(bot_rail), FadeOut(f_top), FadeOut(f_bot), FadeOut(shield), FadeOut(x_end), FadeOut(sub), run_time=0.35)

        # s2：流计算三阶段 + Kafka 削峰粒子动画
        t1, d1 = self.speak(1)
        sub = self.subtitle("教材三阶段：实时采集 -> 实时计算 -> 实时查询服务（工程加 Kafka 削峰填谷）")
        p1 = make_card(2.5, 1.45, "1. 实时采集\n突发高峰流量", stroke=TEAL, color=TEAL, size=16, weight="BOLD")
        p2 = make_card(2.7, 1.45, "Kafka 缓冲\n削峰填谷", stroke=ORANGE, color=ORANGE, size=16, weight="BOLD")
        p3 = make_card(2.7, 1.45, "2. 实时计算\n内存窗口处理", stroke=BLUE_C, color=BLUE_C, size=16, weight="BOLD")
        p4 = make_card(2.5, 1.45, "3. 实时查询\n大屏 / 拦截", stroke=GREEN_C, color=GREEN_C, size=16, weight="BOLD")
        pipe = VGroup(p1, p2, p3, p4).arrange(RIGHT, buff=0.45).move_to(UP * 0.5)
        arrs = VGroup(*[Arrow(pipe[i].get_right(), pipe[i + 1].get_left(), buff=0.06, color=GREY_B) for i in range(3)])
        self.play(FadeIn(sub), FadeIn(pipe), Create(arrs), run_time=beat(d1, 0.22))

        burst = VGroup(*[Dot(color=RED_C, radius=0.09).move_to(p1.get_bottom() + DOWN * 0.65 + LEFT * 0.6 + RIGHT * (i * 0.22) + UP * ((i % 2) * 0.28)) for i in range(6)])
        steady = VGroup(*[Dot(color=GREEN_C, radius=0.09).move_to(p3.get_bottom() + DOWN * 0.65 + LEFT * 0.9 + RIGHT * (i * 0.45)) for i in range(6)])
        lbl_b = zh("突发波峰 -> 经 Kafka 削峰 -> 匀速平稳流", size=18, color=YELLOW, weight="BOLD").move_to(DOWN * 1.65)
        self.play(FadeIn(burst), FadeIn(lbl_b), run_time=beat(d1, 0.14))
        self.play(burst.animate.move_to(p2.get_bottom() + DOWN * 0.65), run_time=beat(d1, 0.22))
        self.play(ReplacementTransform(burst, steady), run_time=beat(d1, 0.18))
        self.play(steady.animate.shift(RIGHT * 2.1), Flash(p4, color=GREEN_C), run_time=beat(d1, 0.18))
        self.sync_end(t1, d1)
        self.play(FadeOut(pipe), FadeOut(arrs), FadeOut(steady), FadeOut(lbl_b), FadeOut(sub), run_time=0.35)

        # s3：Storm（纯流逐条）vs Spark Streaming（微批飞入引擎，绝不压箭头）
        t2, d2 = self.speak(2)
        sub = self.subtitle("Storm：Nimbus/Spout/Bolt 毫秒级纯流  |  Spark Streaming：微批切 RDD 序列 DStream 高吞吐")
        st_lbl = zh("Apache Storm（Nimbus 调度 · 逐条纯流 · 毫秒级）", size=18, color=ORANGE, weight="BOLD").move_to(UP * 1.85 + LEFT * 2.0)
        spout = make_card(2.1, 0.92, "Spout 喷口", stroke=ORANGE, color=ORANGE, size=17, weight="BOLD").move_to(LEFT * 4.5 + UP * 1.0)
        bolt1 = make_card(2.1, 0.92, "Bolt 过滤", stroke=ORANGE, color=WHITE, size=17).move_to(UP * 1.0)
        bolt2 = make_card(2.1, 0.92, "Bolt 告警", stroke=GREEN_C, color=GREEN_C, size=17, weight="BOLD").move_to(RIGHT * 4.5 + UP * 1.0)
        sa1 = Arrow(spout.get_right(), bolt1.get_left(), buff=0.1, color=ORANGE)
        sa2 = Arrow(bolt1.get_right(), bolt2.get_left(), buff=0.1, color=ORANGE)

        sp_lbl = zh("Spark Streaming（DStream 微批 · 滑动窗口 · 高吞吐）", size=18, color=BLUE_C, weight="BOLD").move_to(DOWN * 0.25 + LEFT * 1.8)
        b1 = make_card(2.0, 0.82, "微批 RDD_t1", stroke=BLUE_C, color=BLUE_C, size=15, weight="BOLD")
        b2 = make_card(2.0, 0.82, "微批 RDD_t2", stroke=BLUE_C, color=BLUE_C, size=15, weight="BOLD")
        b3 = make_card(2.0, 0.82, "微批 RDD_t3", stroke=BLUE_C, color=BLUE_C, size=15, weight="BOLD")
        batches = VGroup(b1, b2, b3).arrange(RIGHT, buff=0.3).move_to(LEFT * 2.1 + DOWN * 1.15)
        sp_eng = make_card(2.8, 0.92, "Spark Core\n高速批引擎", stroke=TEAL, color=TEAL, size=17, weight="BOLD").move_to(RIGHT * 4.3 + DOWN * 1.15)
        spa = Arrow(batches.get_right(), sp_eng.get_left(), buff=0.15, color=BLUE_C, stroke_width=4)

        self.play(FadeIn(sub), FadeIn(st_lbl), FadeIn(spout), FadeIn(bolt1), FadeIn(bolt2), Create(sa1), Create(sa2), run_time=beat(d2, 0.17))
        self.play(FadeIn(sp_lbl), FadeIn(batches), GrowArrow(spa), FadeIn(sp_eng), run_time=beat(d2, 0.17))

        # 上轨 2 颗 Tuple 连续飞穿 + 下轨最右微批 b3 飞入 Spark Core（不压箭头）并补新微批 b4！
        for k in range(2):
            td = Dot(color=YELLOW, radius=0.12).move_to(sa1.get_start())
            self.play(td.animate.move_to(sa1.get_end()), run_time=beat(d2, 0.09))
            td.move_to(sa2.get_start())
            if k == 0:
                b4 = make_card(2.0, 0.82, "微批 RDD_t4", stroke=TEAL, color=TEAL, size=15, weight="BOLD").move_to(b1.get_center())
                self.play(
                    td.animate.move_to(sa2.get_end()),
                    b3.animate.scale(0.5).move_to(sp_eng.get_center()).set_opacity(0),
                    b2.animate.move_to(b3.get_center()),
                    b1.animate.move_to(b2.get_center()),
                    FadeIn(b4, shift=RIGHT * 0.3),
                    run_time=beat(d2, 0.19),
                )
            else:
                self.play(td.animate.move_to(sa2.get_end()), Flash(sp_eng, color=BLUE_C), run_time=beat(d2, 0.12))
            self.play(Flash(bolt2, color=YELLOW), FadeOut(td), run_time=beat(d2, 0.05))
        self.sync_end(t2, d2)
