import React, { useEffect, useState } from 'react';
import { ArrowLeft, GitCompareArrows } from 'lucide-react';
import type { AppRoute } from '../data/chapters';

interface ComparePageProps {
  onNavigate: (r: AppRoute) => void;
  recallMode: boolean;
}

interface MatrixSection {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

const MATRICES: MatrixSection[] = [
  {
    id: 'storage',
    title: '01 · 大数据存储体系大横评',
    subtitle: 'HDFS vs HBase vs 传统 RDBMS vs 四大 NoSQL（选型题 / 论述题高频）',
    headers: ['系统 / 类型', '数据模型与存储', '索引与查询', '事务 / 一致性', '典型场景'],
    rows: [
      ['HDFS（第 3 章）', '大文件切块（64/128MB）+ 多副本分布存储', '无记录级索引，只支持流式顺序读取', 'WORM（一次写多次读），不支持随机修改', '海量原始日志、冷数据归档、离线批处理底座'],
      ['HBase（第 4 章）', '稀疏多维有序表，按列族物理存储，多版本时间戳', '仅按 RowKey 字典序索引，支持 CRUD/Scan 无 Join', '单行强一致（CP 倾向），不支持跨行 ACID', 'PB 级海量稀疏数据、时序监控、网页爬虫库'],
      ['传统 RDBMS', '严格二维表（固定 Schema），行式存储', '丰富 B+ 树索引，完整复杂 SQL 与多表 JOIN', '强一致 ACID 事务（单机属 CA）', '银行交易、订单核心账务（OLTP）'],
      ['键值 NoSQL（Redis）', '内存 Key → Value（String/List/Set/ZSet/Hash）', '按 Key O(1) 极速查，不支持按 Value 复杂查', '偏高可用 / 最终一致', '热点缓存、Session、排行榜、分布式锁'],
      ['文档 / 图 NoSQL', 'MongoDB（JSON 文档）/ Neo4j（节点与边）', '文档内字段索引 / 原生多跳邻接遍历', '文档单文档事务 / 图支持关系完整性', 'CMS、用户画像 / 社交好友、反欺诈团伙'],
    ],
  },
  {
    id: 'compute',
    title: '02 · 四大计算引擎全景横评',
    subtitle: 'MapReduce vs Spark vs Storm vs Spark Streaming vs Flink',
    headers: ['计算框架', '数据边界与范式', '核心抽象', '延迟与吞吐', '定位与局限'],
    rows: [
      ['Hadoop MapReduce（第 7 章）', '静态有界 · 离线批处理', '<K, V> 键值对 + Map/Shuffle/Reduce', '分钟~小时级高延迟 · 高吞吐', '每步落盘 HDFS I/O 大，不适合迭代与流计算'],
      ['Apache Spark（第 9 章）', '静态有界为主 · 内存批处理', 'RDD + DAG（窄/宽依赖切 Stage）', '秒~分钟级 · 迭代快 MR 10~100x', '内存开销大，生态最全（SQL/Streaming/MLlib/GraphX）'],
      ['Apache Storm（第 10 章）', '动态无界 · 纯流逐条处理', 'Spout / Bolt / Topology / Tuple', '毫秒级极低延迟 · 吞吐相对低', '原生 At-least-once，新项目多迁移至 Flink'],
      ['Spark Streaming（第 10 章）', '动态无界 · 微批（Micro-batch）', 'DStream（按时间片切出的 RDD 序列）', '百毫秒~秒级 · 吞吐极高', '复用 Spark 全家桶，延迟略高于纯流引擎'],
      ['Apache Flink（工业演进）', '流批一体（批是流的有界特例）', 'DataStream + 状态与检查点（Checkpoint）', '毫秒级低延迟 + 高吞吐', '现代工业主流，支持端到端 Exactly-once'],
    ],
  },
  {
    id: 'fault',
    title: '03 · 分布式容错机制全景对比',
    subtitle: '出大题问“各框架如何保证数据不丢/失败可恢复”直接照这里答！',
    headers: ['系统', '核心容错机制', '恢复代价与特点'],
    rows: [
      ['HDFS（第 3 章）', '默认 3 副本机架感知冗余 + 心跳检测补副本 + 校验和（MD5/SHA-1/CRC32C）+ SNN/HA', '3 副本占 200% 额外空间（Hadoop 3.x 纠删码 RS-6-3 降至 50%）'],
      ['HBase（第 4 章）', '先顺序写 WAL(HLog) 再写 MemStore；多 Region 共享 HLog，宕机由 HMaster 拆日志重放；底层 HFile 靠 HDFS 3 副本', '把随机写变顺序追加，兼顾高写入吞吐与断电不丢数据'],
      ['MapReduce（第 7 章）', 'Map 中间结果落盘，任务失败由调度器重新调度该 Task 重算；支持推测执行防慢节点', '可靠但每步落盘 I/O 开销极大'],
      ['Spark（第 9 章）', '只读 RDD + 粗粒度血缘（Lineage）重算；窄依赖只重算对应父分区，宽依赖配合 Checkpoint 截断血缘', '无需昂贵的内存多副本复制，窄依赖恢复极快'],
      ['Storm / Spark Streaming', 'Storm 用 ACKer 异或树逐条确认 Tuple 重发；Spark Streaming 靠 RDD 血缘 + 可重放源（Kafka Direct）', '端到端 Exactly-once 需数据源可重放 + 输出端幂等/事务'],
    ],
  },
  {
    id: 'traps',
    title: '04 · 期末高频易混概念红黑榜（防丢分必背！）',
    subtitle: '考试选择题与判断题最爱挖坑的 8 对概念',
    headers: ['易混组合', '考场标准辨析（开启背诵遮罩自测！）'],
    rows: [
      ['SNN vs HA Standby NameNode', 'SNN 不是热备！只定期拉取合并 FsImage + EditLog；Hadoop 2/3 的 HA Standby + JournalNode 才是秒级热备。'],
      ['HDFS 块大小 vs 实际磁盘占用', '10MB 文件存入 128MB 块大小的 HDFS，只占 10MB 实际磁盘（不浪费），但会占一条宝贵的 NameNode 内存元数据。'],
      ['HBase 概念视图 vs 物理视图', '概念视图是稀疏大宽表（空值不占空间）；物理视图按列族分开独立存储，空列族整行不出现，且按时间戳降序排列。'],
      ['CAP 中的 P', 'P 是 Partition tolerance（网络分区断联容错），不是性能（Performance）也不是普通数据分片！分布式必有 P，实际在 CP/AP 间选。'],
      ['Combiner vs Reducer', 'Combiner 是 Map 端本地预聚合（源码复用 Reducer 类），只适用于满足结合律/交换律的运算（Sum/Count 可用，直接求 Avg 会算错！）。'],
      ['reduce() vs reduceByKey()', 'reduce() 直接返回标量结果，是 Action（触发执行）；reduceByKey() 返回新 RDD，是 Transformation（惰性 + Map 端预聚合）。'],
      ['Spark join() 是窄还是宽？', '默认情况下 join() 是宽依赖（需 Shuffle）；但当两个父 RDD 已经使用相同 Partitioner 时属于窄依赖！'],
      ['Storm vs Spark Streaming', 'Storm 是逐条纯流（Spout/Bolt，毫秒级低延迟）；Spark Streaming 是微批（DStream 切小 RDD，高吞吐）。'],
    ],
  },
];

export const ComparePage: React.FC<ComparePageProps> = ({ onNavigate, recallMode }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  const shown = activeTab === 'all' ? MATRICES : MATRICES.filter((m) => m.id === activeTab);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="no-print mb-3 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回总览
          </button>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            <GitCompareArrows className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
            跨章节大对比中心
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            汇总全部 7 章最爱考的横向综合对比与易混概念红黑榜，支持右上角一键开启「背诵遮罩」主动回忆！
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-1.5">
          {([
            ['all', '全部 4 张表'],
            ['storage', '存储横评'],
            ['compute', '计算引擎'],
            ['fault', '容错全景'],
            ['traps', '易混红黑榜'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {shown.map((sec) => (
          <section
            key={sec.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{sec.title}</h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sec.subtitle}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/90 text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                    {sec.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sec.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      {row.map((cell, cIdx) => {
                        const cellKey = `${sec.id}-${rIdx}-${cIdx}`;
                        const maskable = recallMode && cIdx > 0;
                        return (
                          <td
                            key={cIdx}
                            onClick={() =>
                              maskable && setRevealed((p) => ({ ...p, [cellKey]: !p[cellKey] }))
                            }
                            className={`px-4 py-3 leading-relaxed ${
                              cIdx === 0
                                ? 'font-bold text-slate-900 dark:text-white'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <span
                              className={maskable ? 'recall-mask inline-block' : ''}
                              data-revealed={revealed[cellKey] ? 'true' : 'false'}
                            >
                              {cell}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
