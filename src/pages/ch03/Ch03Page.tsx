import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { HdfsLabs } from '../../components/labs/HdfsLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch03PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '块存储（Block）',
    analogy: '把一本厚百科全书拆成几百张活页纸，分柜存放',
    exam: '大文件切分固定大小块（默认 64MB/128MB），支持超大文件、简化存储管理、适合备份容错',
    industry: 'Hadoop 3.x 默认块大小 128MB（部分场景 256MB），小文件过多会撑爆 NN 内存',
  },
  {
    topic: 'NameNode 高可用',
    analogy: '以前只有一个图书管理员，他生病全馆关门',
    exam: '教材基础架构：单 NN + SecondaryNameNode（定期合并 FsImage 与 EditLog，不是热备）',
    industry: 'Hadoop 2.x/3.x HA：Active / Standby 双 NN + JournalNode 共享日志 + ZooKeeper 自动故障转移',
  },
  {
    topic: '冗余存储与副本策略',
    analogy: '重要合同复印 3 份：自己抽屉 1 份 + 另一栋楼 2 份',
    exam: '三大优点：加快传输速度、容易检查数据错误、保证数据可靠性。默认复制因子 3',
    industry: '冷数据常改用纠删码（Erasure Coding, RS-6-3），空间开销从 200% 降到 50%',
  },
  {
    topic: '底层存储演进',
    analogy: '从自建仓库改成按量租用云端仓储',
    exam: '自建集群 HDFS 分布式文件系统（一次写入、多次读取，流式访问）',
    industry: '云上普遍采用存算分离：对象存储（S3 / OSS / COS）替代自建 HDFS 降低运维成本',
  },
];

export const Ch03Page: React.FC<Ch03PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 3 章"
        title="分布式文件系统 HDFS"
        subtitle="对应 PPT 第 2 页全部复习要点：块存储概念与好处、NameNode/DataNode/SNN、冗余存储三大优点与 3 副本存放策略、读写与三种故障恢复。"
        analogyTitle="把 HDFS 想象成一个“超大活页档案馆”"
        analogyBody="NameNode 是总台目录管理员，手里只有一本目录（不亲自搬书）；DataNode 是遍布各个机架的书架，真正放着一页页切好的书（数据块 Block）；每个重要文件都会复印 3 份分散放到不同机架，坏了一架还能从别的机架读到。SecondaryNameNode 不是替补管理员，而是每隔一小时帮管理员把零散便签（EditLog）抄回总目录（FsImage）的文秘。"
        onBackHub={onBackHub}
      />

      {/* 01 想应试看这里 */}
      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
          <span className="text-xs text-slate-500">交互模拟 + 简答模板</span>
        </div>

        <HdfsLabs />

        {/* 课堂直觉 + 教材口径提示 */}
        <div className="grid gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 text-xs leading-relaxed sm:grid-cols-2 dark:border-amber-900/50 dark:bg-amber-950/20">
          <div>
            <div className="font-bold text-amber-800 dark:text-amber-300">
              课堂直觉 · 为什么“打包拷大文件”比“拷散文件”快？
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              拷几万个零散小文件时，磁盘磁头不停寻址、操作系统不停建元数据，速度非常慢；打包成大压缩包顺序写入就飞快。
              这就是 HDFS <strong>块存储远大于普通文件系统（教材第 3 版默认 64MB，Hadoop 2/3 默认 128MB）</strong> 的核心原因——<strong>最小化寻址开销</strong>。
            </p>
          </div>
          <div>
            <div className="font-bold text-amber-800 dark:text-amber-300">
              工程哲学 · 在硬件受限下“带着镣铐跳舞”
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              HDFS 开源实现了 Google GFS，核心理念不是买天价超级计算机，而是在<strong>廉价商用硬件</strong>组成的集群上用多副本、顺序流式读写和校验和容错（教材表述读取时用 <code>MD5 / SHA-1</code> 校验块，现代实现默认 <code>CRC32C</code>）换取高可靠。
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="HDFS 块存储的好处 & 冗余存储三大优点"
            shortAnswer={`块存储好处：①支持大规模文件 ②简化系统设计 ③适合数据备份与容错。\n冗余存储三大优点：①加快数据传输速度 ②容易检查数据错误 ③保证数据可靠性。`}
            fullAnswer={`一、块存储的好处：\n1. 支持大规模文件存储：单个文件可超过单机磁盘容量。\n2. 简化系统设计：以固定块为单位管理，元数据记录简单。\n3. 适合数据备份：块级复制实现容错和高可用，最后一块不浪费空间。\n\n二、冗余存储的三大优点：\n1. 加快数据传输速度：客户端可并行从多个节点读取不同数据块。\n2. 容易检查数据错误：通过多个副本与校验和比对发现并修复损坏块。\n3. 保证数据可靠性：个别节点宕机或损坏不会导致数据丢失。`}
          />
          <AnswerCopyCard
            question="简述复制因子为 3 时的 HDFS 数据存放策略与读取策略"
            shortAnswer={`存放策略：第 1 份放本地节点；第 2 份放不同机架随机节点；第 3 份放与第 2 份同机架的另一节点。\n读取策略：就近读取（优先同节点，其次同机架，最后跨机架）。`}
            fullAnswer={`一、复制因子为 3 的存放策略（机架感知）：\n1. 若写入请求来自集群内节点，第 1 个副本放在本地节点（若来自集群外，随机选一节点）；\n2. 第 2 个副本放在与第 1 个副本不同机架的随机节点上（防止整个机架断电/交换机故障导致数据丢失）；\n3. 第 3 个副本放在与第 2 个副本相同机架的另一个不同节点上（减少跨机架网络流量，兼顾写入性能）。\n\n二、数据读取策略：\n客户端向 NameNode 获取块的位置列表后，HDFS 会按“网络拓扑距离”排序，优先从距离客户端最近的健康副本读取（同节点 → 同机架 → 跨机架 → 跨数据中心）。`}
          />
        </div>
      </section>

      {/* 02 想学真实工业看这里 */}
      <section id="sec-industry" className="mt-12 scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            02
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想学真实工业看这里</h2>
          <span className="text-xs text-slate-500">真实开源源码 + 设计理念（含 commit hash 跳转）</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <IndustrialSourceCard
            title="工业界为什么淘汰了单 SNN？"
            body={
              <>
                生产环境绝不允许 NameNode 单点故障。Hadoop 2.x/3.x 使用{' '}
                <strong>QJM（Quorum Journal Manager）+ Active/Standby 双 NN + ZKFC</strong>，
                编辑日志实时同步到奇数个 JournalNode，主挂掉时备节点几秒内自动接管。
              </>
            }
            designPrinciple="用明确的状态机协议（HAServiceState）隔离读写职责：同一时刻只有一个 ACTIVE 对外写，STANDBY 实时同步 EditLog 准备接管，OBSERVER 只分担读压力，从根本上消除单点故障与脑裂。"
            source={{
              repo: 'apache/hadoop',
              commit: '1ed237d41c48a815778faa1ab6105ec1ea7b2251',
              path: 'hadoop-common-project/hadoop-common/src/main/java/org/apache/hadoop/ha/HAServiceProtocol.java',
              lines: 'L50-L56',
              snippet: `  public enum HAServiceState {
    INITIALIZING("initializing"),
    ACTIVE("active"),
    STANDBY("standby"),
    OBSERVER("observer"),
    STOPPING("stopping");`,
              note: 'Hadoop HA 服务状态机定义，NameNode 高可用直接实现此协议。',
            }}
          />

          <IndustrialSourceCard
            title="纠删码（EC）与小文件治理"
            body={
              <>
                100PB 数据做 3 副本要占 300PB 硬盘，非常贵！Hadoop 3.x 引入{' '}
                <strong>Erasure Coding（纠删码）</strong>，将冷数据冗余开销从 200% 降至约 50%；
                同时工程里会定期把海量小文件合并成 Parquet / ORC 大文件保护 NN 内存。
              </>
            }
            designPrinciple="用“少量 CPU 编码计算”换取“巨额磁盘空间节省”：RS-6-3 把数据按 1MB 条带单元切成 6 个数据块 + 3 个校验块，任意丢 3 块都能数学反推恢复，容错能力等价于 4 副本但开销仅 1.5 倍。"
            source={{
              repo: 'apache/hadoop',
              commit: '1ed237d41c48a815778faa1ab6105ec1ea7b2251',
              path: 'hadoop-hdfs-project/hadoop-hdfs-client/src/main/java/org/apache/hadoop/hdfs/protocol/SystemErasureCodingPolicies.java',
              lines: 'L43-L54',
              snippet: `  // 1 MB
  private static final int DEFAULT_CELLSIZE = 1024 * 1024;

  public static final byte RS_6_3_POLICY_ID = 1;
  private static final ErasureCodingPolicy SYS_POLICY1 =
      new ErasureCodingPolicy(ErasureCodeConstants.RS_6_3_SCHEMA,
          DEFAULT_CELLSIZE, RS_6_3_POLICY_ID);

  public static final byte RS_3_2_POLICY_ID = 2;`,
              note: 'HDFS 内置的系统纠删码策略定义，默认推荐 RS-6-3-1024k。',
            }}
          />
        </div>
      </section>

      {/* 03 总结与笔记 */}
      <section id="sec-summary" className="mt-12 scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-amber-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            03
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">总结与手写笔记</h2>
        </div>

        <CompareTable rows={COMPARE_ROWS} recallMode={recallMode} />
        <GlossaryCard items={GLOSSARY.ch03} chapterLabel="第 3 章" />
        <NotebookCard
          title="第 3 章 HDFS 考前 1 分钟速背清单"
          bullets={[
            'NameNode 管元数据（目录树 + 块映射），DataNode 存真实数据块，心跳汇报存活。',
            'SNN 不是热备！只负责定期拉取并合并 FsImage + EditLog 生成新快照再回传。',
            '块存储好处：支持大文件、简化设计、适合备份容错（最后一块不浪费空间）。',
            '冗余存储三大优点：加快传输速度、容易检查错误、保证数据可靠性。',
            '3 副本策略：本地节点 1 份 → 异机架 1 份 → 与第 2 份同机架另一节点 1 份。',
            '三种故障：NN 故障（拷贝快照恢复 / HA 切换）、DN 故障（心跳超时补副本）、块损坏（校验和报错改读他份并重复制）。',
          ]}
          nextHint="第 4 章 · HBase（四维坐标、概念 vs 物理视图、三层寻址与 RegionServer 读写路径）"
        />
      </section>
    </div>
  );
};
