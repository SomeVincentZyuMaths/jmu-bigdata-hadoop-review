#!/usr/bin/env python3
"""v3.0 紧凑短分镜全覆盖版：每段 6~9.5s 精准对拍，消除死屏，补全所有 PPT 细项考点。"""

from __future__ import annotations

import asyncio
import json
import subprocess
from pathlib import Path
import edge_tts

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+12%"

SCRIPTS: dict[str, list[tuple[str, str]]] = {
    "ch01": [
        ("s1", "第一章大数据概论。三次浪潮记年份：一九八零PC解决信息处理，一九九五互联网解决信息传输，二零一零大数据应对信息爆炸。"),
        ("s2", "背后是三大技术支撑：存储容量增加、CPU能力提升、网络带宽增加；数据产生历经运营式、用户原创和感知式三阶段。"),
        ("s3", "必考4V看动画：Volume冲向PB与ZB，Velocity遵循一秒定律，Variety混杂三类数据，Value价值密度低但总价极高！"),
        ("s4", "大数据应用四大层面自底向上：采集预处理、存储管理、分析挖掘可视化，还有教材强调的数据安全与隐私保护！"),
        ("s5", "四大计算模式同屏看：批处理整吞离线，流计算毫秒响应，图计算遍历社交关系，查询分析提供秒级交互SQL。"),
        ("s6", "最后记三者关系：物联网是感官采数据，云计算提供IaaS、PaaS、SaaS弹性骨架，大数据是大脑挖掘决策价值。"),
    ],
    "ch03": [
        ("s1", "第三章HDFS。激光刀把三百二十兆文件按一百二十八兆切出B0、B1和六十四兆的B2，最后一块不浪费空间，最小化寻址开销。"),
        ("s2", "冗余存储三大优点：加快传输、易检错、保可靠。写入按六十四KB切包沿顶部弧线走Pipeline，下游落盘反向回传ACK确认。"),
        ("s3", "读取遵循就近原则：NameNode按网络拓扑距离零、二、四、六排序，优先从同节点或同机架的健康副本读取。"),
        ("s4", "高频陷阱：SNN绝不是热备！它定期把旧镜像FsImage和膨胀的EditLog拉到内存合并，再传回新快照缩短重启时间。"),
        ("s5", "三种故障演练：数据节点断心跳，立即克隆补齐三副本；坏块校验和报错，改读健康副本；名称节点故障靠冷备或HA秒切！"),
    ],
    "ch04": [
        ("s1", "第四章HBase。与传统库六维不同：无类型字节数组、简单操作无Join、列族存储、RowKey字典序、多版本保留和横向扩展。"),
        ("s2", "概念视图空单元格直接蒸发，非空值按列族飞入info和score两个独立物理表，面向列存储省IO且压缩比极高！"),
        ("s3", "精确定位靠四维坐标：行键RowKey、列族、列限定符和六十四位降序时间戳，四箭交汇锁定唯一值九十五。"),
        ("s4", "三层寻址不经HMaster！客户端问ZK找ROOT表，再查META表并缓存，直连RegionServer，最大索引二的三十四次方个Region！"),
        ("s5", "写入采用LSM-Tree：前台先顺序追加共享HLog，再写MemStore立刻返回；内存满后后台Flush成StoreFile再Compaction合并。"),
    ],
    "ch05": [
        ("s1", "第五章NoSQL。传统库的强事务锁、严格实时性、多表Join和固定模式拖垮Web2.0，NoSQL靠水平扩展、灵活模型和云融合破局。"),
        ("s2", "CAP定理最多三选二：单机关系库属CA；分布式必有网络分区P！看闪电断开网线，CP阵营如HBase宁可报五零三拒绝服务也保一致。"),
        ("s3", "AP阵营如Cassandra先返旧值x等于一进入软状态，网线恢复绿色脉冲同步为二，这就是BASE：基本可用、软状态、最终一致。"),
        ("s4", "四大NoSQL速记：键值Redis极速缓存，列族HBase存稀疏日志，文档MongoDB存灵活JSON，图库Neo4j专攻社交多跳遍历。"),
    ],
    "ch07": [
        ("s1", "第七章MapReduce。核心思想计算向数据靠拢：上轨搬PB数据跨网堵死，下轨传几KB代码到数据节点本地运行又快又省！"),
        ("s2", "函数签名全程键值对：Map把行文本拆出八颗彩色词频胶囊，开启Combiner本地同色吸附融合，跨网瞬间从八条压到五条！"),
        ("s3", "Map端百兆缓冲八十溢写、分区排序合并，Reduce端拉取归并算出总词频；注意陷阱：求均值开Combiner会把四点零错算成四点五！"),
        ("s4", "必考关系自然连接：Map以公共属性B为Key打上R和S标签，Shuffle聚合同键，Reduce两两配对，单边键Key等于三打叉丢弃！"),
    ],
    "ch09": [
        ("s1", "第九章Spark。看竞速：上轨MapReduce反复掉进HDFS磁盘泥潭，下轨Spark靠内存RDD、DAG和多线程复用JVM快十到一百倍！"),
        ("s2", "生态五件套记牢：底层Spark Core提供RDD血缘容错，上方托起Spark SQL、Streaming、MLlib机器学习和GraphX图计算。"),
        ("s3", "算子必考区别：左侧map、filter、reduceByKey都是惰性虚线不干活，右侧点到行动操作如collect和易混的reduce瞬间触发执行！"),
        ("s4", "看分区连线切Stage：窄依赖一对一平行绿线，宽依赖交叉Shuffle红网。Action后金色框从右向左倒推，遇宽依赖一刀切开两个Stage！"),
    ],
    "ch10": [
        ("s1", "第十章流计算。流数据持续无界、乱序且价值速衰。看盗刷双轨：批处理先存后算太慢钱早转走，常驻流计算百毫秒拦截！"),
        ("s2", "对比批流五维记住：静态有界对动态无界，先存后算对边来边算。流程三阶段加Kafka缓冲，突发波峰立刻被削平为匀速流！"),
        ("s3", "最后同屏看两大框架：上轨Storm由Nimbus调度、Spout喷单条Tuple毫秒穿Bolt；下轨Spark Streaming微批切RDD成DStream吞吐更高！"),
    ],
}


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


async def synth_one(text: str, out_path: Path) -> None:
    comm = edge_tts.Communicate(text, VOICE, rate=RATE)
    await comm.save(str(out_path))


async def main() -> None:
    base = Path(__file__).resolve().parent
    audio_dir = base / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    for old in audio_dir.glob("*.mp3"):
        old.unlink()

    tasks = []
    items = []
    for ch, segs in SCRIPTS.items():
        for seg_id, text in segs:
            p = audio_dir / f"{ch}_{seg_id}.mp3"
            items.append((ch, seg_id, text, p))
            tasks.append(synth_one(text, p))

    await asyncio.gather(*tasks)

    manifest: dict[str, list[dict[str, object]]] = {}
    for ch, seg_id, text, p in items:
        dur = probe_duration(p)
        manifest.setdefault(ch, []).append(
            {
                "id": seg_id,
                "file": p.name,
                "duration": round(dur, 3),
                "text": text,
            }
        )

    manifest_path = audio_dir / "manifest.json"
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    for ch, segs in manifest.items():
        durs = [float(s["duration"]) for s in segs]
        print(f"{ch}: {len(segs)} segs, max={max(durs):.1f}s, total={sum(durs):.1f}s")


if __name__ == "__main__":
    asyncio.run(main())
