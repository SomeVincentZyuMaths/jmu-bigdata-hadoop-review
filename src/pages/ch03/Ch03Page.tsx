import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { HdfsLabs } from '../../components/labs/HdfsLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import {
  Ch03Q1Diagram,
  Ch03Q2Diagram,
  Ch03Q3Diagram,
  Ch03Q4Diagram,
  Ch03Q5Diagram,
  Ch03Q6Diagram,
  Ch03Q7Diagram,
  Ch03Q8Diagram,
} from '../../components/labs/Ch01Ch03QaDiagrams';

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '块存储（Block）',
    analogy: '把一本厚百科全书拆成几百张活页纸，分柜存放',
    exam: '大文件切分固定大小块（教材第 3 版默认 64MB，Hadoop 2/3 默认 128MB），最小化寻址开销',
    industry: '超大集群常设为 256MB；小文件过多会撑爆 NameNode 内存，需用 HAR/Parquet 合并',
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

export const Ch03Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  recallMode,
  studyMode,
  onStudyModeChange,
  getStatus,
  cycleStatus,
  setStatus,
  quizRecords,
  onSubmitObjective,
  onSubmitShortSelf,
  onToggleFlag,
  onResetChapterQuiz,
}) => {
  const chapter = CHAPTERS.find((c) => c.id === 'ch03')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 2 页全部 8 条考点：HDFS 本质与三大局限、块存储概念与好处、NN/DN 功能、SNN 意义与原理、冗余存储优点、3 副本策略、6 步读写与 Pipeline 复制、三种故障恢复。"
        analogyTitle="把 HDFS 想象成一个“超大活页档案馆”"
        analogyBody="NameNode 是总台目录管理员，手里只有一本目录（不亲自搬书）；DataNode 是遍布各个机架的书架，真正放着一页页切好的书（数据块 Block）；每个重要文件都会复印 3 份分散放到不同机架，坏了一架还能从别的机架读到。SecondaryNameNode 不是替补管理员，而是每隔一小时帮管理员把零散便签（EditLog）抄回总目录（FsImage）的文秘。"
        studyMode={studyMode}
        onStudyModeChange={onStudyModeChange}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        onBackHub={() => onNavigate('hub')}
      />

      {/* 01 想应试看这里 */}
      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        {/* 核心概念三态切换：三大局限 + NN/DN 核心考点 */}
        <div className="grid gap-4 md:grid-cols-2">
          <StudyModeCard
            title="HDFS 的本质、四大特性与三大局限性"
            source="PPT S2 · 教材 §3.1"
            studyMode={studyMode}
            novice={
              <p>
                HDFS 就像<strong>“大货车物流仓库”</strong>：极擅长一次拉整集装箱大货（TB/GB 大文件顺序读写），但你如果让它每秒送一万颗零散螺丝钉（海量小文件随机改），它会被目录管理累死。
              </p>
            }
            exam={
              <div className="space-y-1.5">
                <p><strong>本质：</strong>Google GFS 的开源实现，面向廉价商用硬件集群、一次写入多次读取（WORM）的分布式文件系统。</p>
                <p><strong>三大局限性（必考）：</strong>①不适合低延迟数据访问；②无法高效存储大量小文件（撑爆 NN 内存）；③不支持多用户并发写入及对文件任意位置修改（仅支持追加）。</p>
              </div>
            }
            oneliner="适合廉价集群大文件顺序读写；不适合低延迟、大量小文件和任意随机修改。"
          />
          <StudyModeCard
            title="NameNode、DataNode 功能与 SNN 意义"
            source="PPT S2 · 教材 Ch3 P9-P13"
            studyMode={studyMode}
            novice={
              <p>
                <strong>NameNode</strong> 只管账本（目录树 + 文件对应哪些块）不搬砖；<strong>DataNode</strong> 存真实砖块并定时报平安（心跳）；<strong>SNN</strong> 是定时整理账本防止账本太厚启动太慢的助手，<strong>绝不是热备！</strong>
              </p>
            }
            exam={
              <div className="space-y-1.5">
                <p><strong>NameNode：</strong>维护命名空间目录树与 FsImage/EditLog；<strong>高频考点：块到 DataNode 的具体位置映射不持久化在 FsImage，由启动时各 DN 发送块报告（Block Report）动态重建</strong>。</p>
                <p><strong>DataNode：</strong>负责底层数据块读写存储、定期发心跳（Heartbeat）和块报告。</p>
                <p><strong>SNN 两大意义：</strong>①分担 NN 内存压力，定期合并 FsImage 与 EditLog 缩短 NN 重启恢复时间；②作为元数据的冷备份辅助恢复（但非实时热备）。</p>
              </div>
            }
            oneliner="NN 管元数据（块位置启动由 DN 上报），DN 存块发心跳，SNN 定时合并日志缩短重启（非热备）。"
          />
        </div>

        <HdfsLabs />

        {/* 课堂直觉 + 教材口径 */}
        <div className="grid gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 text-xs leading-relaxed sm:grid-cols-2 dark:border-amber-900/50 dark:bg-amber-950/20">
          <div>
            <div className="font-bold text-amber-800 dark:text-amber-300">
              课堂直觉 · 为什么“打包拷大文件”比“拷散文件”快？
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              拷几万个零散小文件时，磁盘磁头不停寻址、操作系统不停建元数据，速度极慢；打包成大压缩包顺序写就飞快。
              这就是 HDFS <strong>块远大于普通文件系统（教材第 3 版默认 64MB，Hadoop 2/3 默认 128MB）</strong> 的核心原因——<strong>最小化寻址开销</strong>。
            </p>
          </div>
          <div>
            <div className="font-bold text-amber-800 dark:text-amber-300">
              工程哲学 · 在硬件受限下“带着镣铐跳舞”
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              HDFS 不是靠天价超级计算机，而是在<strong>廉价商用硬件</strong>上用多副本、顺序流式读写和校验和容错（教材表述读取时用 <code>MD5 / SHA-1</code> 校验，现代实现默认 <code>CRC32C</code>）换取高可靠。
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="HDFS 块存储的好处 & 冗余存储三大优点"
            source="PPT S2 · 教材 Ch3 P8 / P23"
            keywords={['支持大规模文件', '简化系统设计', '适合数据备份', '加快传输速度', '容易检查错误', '保证数据可靠性']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`块存储好处：①支持大规模文件 ②简化系统设计 ③适合数据备份与容错（最后一块不浪费空间）。\n冗余存储三大优点：①加快数据传输速度 ②容易检查数据错误 ③保证数据可靠性。`}
            fullAnswer={`一、块存储的好处：\n1. 支持大规模文件存储：单个文件可超过单机磁盘容量；\n2. 简化系统设计：以固定块为单位管理，元数据记录简单；\n3. 适合数据备份：块级复制实现容错和高可用，最后一块不浪费实际磁盘空间。\n\n二、冗余存储的三大优点：\n1. 加快数据传输速度：客户端可并行从多个节点读取不同数据块；\n2. 容易检查数据错误：通过多个副本与校验和比对发现并修复损坏块；\n3. 保证数据可靠性：个别节点宕机或损坏不会导致数据丢失。`}
          />
          <AnswerCopyCard
            question="简述复制因子为 3 时的存放策略、就近读取与写入 Pipeline 策略"
            source="PPT S2 · 教材 Ch3 P24-P33"
            keywords={['本地节点', '不同机架', '同机架另一节点', '网络拓扑距离', '64KB Packet', 'Pipeline 流水线', '反向 ACK']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`3 副本存放：第 1 份放本地节点 → 第 2 份放不同机架 → 第 3 份放与第 2 份同机架另一节点。\n读取策略：按拓扑距离（0/2/4/6）就近读取。\n写入复制：按 64KB Packet 建 Pipeline（DN1→DN2→DN3）边收边传，ACK 反向回传。`}
            fullAnswer={`一、复制因子为 3 的存放策略（机架感知）：\n1. 若写入请求来自集群内，第 1 个副本放在本地节点（集群外则随机选）；\n2. 第 2 个副本放在与第 1 份不同机架的随机节点（防整机架断电）；\n3. 第 3 个副本放在与第 2 份同机架的另一节点（减少跨机架写带宽；部分教材印刷版写与第 1 份同机架）。\n\n二、读取策略：\nNameNode 按网络拓扑距离排序（同节点=0、同机架=2、异机架=4、跨数据中心=6），客户端就近读取健康副本。\n\n三、写入复制（Pipeline）：\n客户端将块拆为 64KB Packet，建立 DN1→DN2→DN3 流水线逐级转发，下游落盘后沿管道反向回传 ACK 确认。`}
          />
          <AnswerCopyCard
            question="简述 SecondaryNameNode 的意义与 Checkpoint 工作原理"
            source="PPT S2 · 教材 Ch3 P13"
            keywords={['不是热备', '缩短重启时间', '冷备份', 'edits.new 滚动', '拉取合并', '回传 FsImage.ckpt']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`意义：①定期合并 FsImage 与 EditLog，防止日志膨胀拖慢 NN 重启；②元数据冷备份（绝不是热备！）。\n原理：触发检查点 → NN 滚动新建 edits.new → SNN 拉取旧 FsImage + EditLog → 内存合并成新 FsImage.ckpt → 回传覆盖。`}
            fullAnswer={`一、意义：\n1. 定期协助 NameNode 合并 FsImage 与 EditLog，避免 EditLog 无限增大导致 NameNode 重启恢复耗时过长；\n2. 保存最近一次检查点快照作为冷备份（高能提醒：它不是实时热备，NN 宕机仍会丢失检查点之后的新日志）。\n\n二、Checkpoint 工作步骤：\n（1）到达周期或日志大小阈值，SNN 通知 NN；\n（2）NN 冻结旧 EditLog 并新建 edits.new 接收新操作；\n（3）SNN 通过 HTTP 拉取 FsImage 和旧 EditLog；\n（4）SNN 在内存加载合并生成新 FsImage.ckpt；\n（5）SNN 将新镜像回传 NN 替换旧 FsImage，edits.new 改名为新 EditLog。`}
          />
          <AnswerCopyCard
            question="简述 HDFS 中三种常见错误及对应恢复方法"
            source="PPT S2 · 教材 Ch3 P26-P28"
            keywords={['NameNode 故障', 'DataNode 心跳超时', '自动补副本', '数据块校验和', '改读健康副本']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`①NN 故障：靠多目录备份与 SNN 快照冷恢复（现代用 HA 秒切）；②DN 故障：心跳超时判宕机，NN 指令其他节点补齐副本数；③数据块损坏：读时校验和（MD5/SHA-1）报错，改读他份并上报 NN 重复制替换。`}
            fullAnswer={`1. 名称节点（NameNode）出错：元数据同步写入多目录/NFS，宕机后从备份或 SNN 恢复（Hadoop 2/3 用 Active/Standby HA 热备切换）。\n2. 数据节点（DataNode）出错：DN 定时发心跳（Heartbeat），超时未收到心跳时 NN 判定宕机，立即调度其他健康 DN 复制缺失的数据块，恢复设定的复制因子。\n3. 数据块损坏：客户端读取时计算校验和（教材口径 MD5/SHA-1），若不匹配则向 NN 报告损坏块并改从其他健康副本读取；NN 标记损坏副本无效并触发重新复制。`}
          />
        </div>
      </section>

      {/* 随堂刷题闭环 */}
      <ChapterQuizCard
        chapterId="ch03"
        records={quizRecords}
        onSubmitObjective={onSubmitObjective}
        onSubmitShortSelf={onSubmitShortSelf}
        onToggleFlag={onToggleFlag}
        onResetChapter={onResetChapterQuiz}
        onMarkExamPoint={setStatus}
      />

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
        <GlossaryCard items={GLOSSARY.ch03} chapterLabel="第 3 章" recallMode={recallMode} />
        <NotebookCard
          title="第 3 章 HDFS 考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            '三大局限：不适合低延迟、无法高效存海量小文件、不支持多用户并发写与随机修改。',
            'NameNode 管元数据（块位置启动由 DN 块报告动态重建），DataNode 存真实块并定时发心跳。',
            'SNN 不是热备！定期拉取 FsImage + EditLog 合并回传，缩短 NN 重启时间并作冷备份。',
            '块存储好处：支持大文件、简化设计、适合备份容错（最后一块不浪费磁盘空间）。',
            '冗余三优点：加快传输、易检错、保可靠；3 副本跨 2 机架兼顾容灾与带宽。',
            '读取按拓扑距离（0/2/4/6）就近读；写入用 64KB Packet 建 Pipeline 逐级传并反向回 ACK。',
            '三种故障：NN（冷恢复/HA）、DN（心跳超时补副本）、块损坏（校验和报错改读他份重复制）。',
          ]}
          prevChapter={{ route: 'ch01', label: '第 1 章 · 大数据概论' }}
          nextChapter={{ route: 'ch04', label: '第 4 章 · HBase' }}
          onNavigate={onNavigate}
        />
      </section>

      {/* 04 逐一回答 PPT 复习要点 */}
      <PptQaSection
        chapter={chapter}
        recallMode={recallMode}
        studyMode={studyMode}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        prevChapter={{ route: 'ch01', label: '第 1 章 · 大数据概论' }}
        nextChapter={{ route: 'ch04', label: '第 4 章 · HBase' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c3-1': <Ch03Q1Diagram />,
          'c3-2': <Ch03Q2Diagram />,
          'c3-3': <Ch03Q3Diagram />,
          'c3-4': <Ch03Q4Diagram />,
          'c3-5': <Ch03Q5Diagram />,
          'c3-6': <Ch03Q6Diagram />,
          'c3-7': <Ch03Q7Diagram />,
          'c3-8': <Ch03Q8Diagram />,
        }}
      />
    </div>
  );
};
