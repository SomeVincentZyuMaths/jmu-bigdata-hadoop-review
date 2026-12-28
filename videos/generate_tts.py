#!/usr/bin/env python3
"""使用 edge-tts 批量生成 7 章大数据期末复习讲解音频，并用 ffprobe 记录精确时长。"""

from __future__ import annotations

import asyncio
import json
import subprocess
from pathlib import Path
import edge_tts

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+8%"

SCRIPTS: dict[str, list[tuple[str, str]]] = {
    "ch01": [
        ("s1", "欢迎来到大数据期末速通第一章：大数据概论。首先记住必考的4V特征：数据量大、处理速度快、数据类型多，还有最容易写错的价值密度低，但总价值很高。"),
        ("s2", "大数据应用分为四个层面，从下往上依次是：数据采集与预处理、存储与管理、计算与分析，最后是应用与可视化。"),
        ("s3", "最后记住物联网、云计算和大数据的关系：物联网像感官负责采集数据，云计算像骨架提供弹性算力与存储，大数据像大脑挖掘最终价值。"),
    ],
    "ch03": [
        ("s1", "第三章，分布式文件系统HDFS。它会把超大文件切成固定大小的数据块，比如三百二十兆文件按一百二十八兆切，分成B0、B1和六十四兆的B2，而且最后一块不浪费空间。"),
        ("s2", "为了容错，HDFS默认保存三份副本。机架感知策略是：第一份放本地节点，第二份放不同机架，第三份放与第二份同机架的另一节点，既防整架断电又省带宽。"),
        ("s3", "高频易错点：第二名称节点SNN不是热备！它定期把名称节点的镜像FsImage和编辑日志EditLog拉走，在内存合并成新快照后发回，防止日志无限膨胀。"),
    ],
    "ch04": [
        ("s1", "第四章，分布式数据库HBase。在概念视图里它像一张稀疏大宽表，空单元格完全不占空间；而底层物理视图是按列族分开存储的。"),
        ("s2", "定位任意一个单元格需要四维坐标：行键RowKey、列族、列限定符和时间戳。记住，所有行按行键字典序排列。"),
        ("s3", "教材经典三层寻址路径是：客户端先问ZooKeeper找到ROOT表，再查META表，最后直连目标RegionServer。每层能存二的十七次方项，总共能索引二的三十四次方个Region。"),
        ("s4", "写入路径记住四步：先顺序写预写日志HLog防丢失，再写内存MemStore立刻返回；内存满后刷新成只读StoreFile，文件多了再合并清理。"),
    ],
    "ch05": [
        ("s1", "第五章，NoSQL数据库。面对Web2.0的高并发和海量数据，传统关系库力不从心。记住CAP定理：一致性C、可用性A、分区容错性P，分布式系统最多三选二。"),
        ("s2", "因为网络分区P客观存在，工程上主要在CP和AP之间权衡：比如HBase和ZooKeeper选CP保强一致，而Cassandra和Dynamo选AP保高可用并追求BASE最终一致性。"),
        ("s3", "四大NoSQL类型必背：键值型Redis、列族型HBase、文档型MongoDB，以及擅长社交关系遍历的图数据库Neo4j。"),
    ],
    "ch07": [
        ("s1", "第七章，分布式计算框架MapReduce。核心口诀叫计算向数据靠拢：把几KB代码发到数据所在节点运行，比跨网络搬运海量数据快得多。"),
        ("s2", "来看词频统计WordCount流程：Map把文本拆成键值对，如果开启Combiner本地归并，就能在Map端先把相同单词合并，跨网络传输量瞬间从八条压到五条！"),
        ("s3", "接着经过Shuffle分区排序汇总，交给Reduce算出最终总数。记住：Combiner不改变WordCount最终结果，但不能直接拿来求平均值。"),
    ],
    "ch09": [
        ("s1", "第九章，内存计算框架Spark。传统MapReduce每步都要把中间结果写回硬盘，慢如蜗牛；Spark用内存RDD和有向无环图DAG，让迭代计算快十到一百倍。"),
        ("s2", "重点考点：RDD转换操作如map、filter、reduceByKey都是惰性的，只画DAG血缘不干活；直到遇到collect或count等行动操作，才真正触发执行。"),
        ("s3", "DAG怎么划分阶段Stage？从后往前倒推，窄依赖合并在同一Stage流水线执行，每遇到一个触发Shuffle的宽依赖，就一刀切开划分出新的Stage。"),
    ],
    "ch10": [
        ("s1", "第十章，实时流计算。流数据持续快速到达、长度无界且价值随时间迅速衰减。MapReduce先存后算延迟太高，完全不适合风控告警等实时场景。"),
        ("s2", "流计算一般流程分四步：实时数据采集、消息队列Kafka削峰缓冲、流计算引擎实时处理，最后写入存储或大屏告警。"),
        ("s3", "两大经典框架对比：Storm是纯流逐条处理，Spout喷数据、Bolt做计算，延迟毫秒级；Spark Streaming则把流切成极小时间片的微批DStream，吞吐更高。"),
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
                "file": str(p),
                "duration": round(dur, 3),
                "text": text,
            }
        )

    manifest_path = audio_dir / "manifest.json"
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    for ch, segs in manifest.items():
        total = sum(float(s["duration"]) for s in segs)
        print(f"{ch}: {len(segs)} segments, total {total:.1f}s")


if __name__ == "__main__":
    asyncio.run(main())
