import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { SparkLabs } from '../../components/labs/SparkLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import {
  SparkQ1CompareDiagram,
  SparkQ2EcosystemDiagram,
  SparkQ3RddDagDiagram,
  SparkQ4TransActionDiagram,
  SparkQ5ApiMapDiagram,
  SparkQ6LazyDagDiagram,
  SparkQ7StageSplitDiagram,
} from '../../components/labs/SparkQaDiagrams';
import { SourceBadge } from '../../components/SourceBadge';

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '中间结果与并发模型',
    analogy: 'MapReduce 每做完一步就把半成品搬回仓库且每人新开一间房；Spark 直接放桌面多线程干',
    exam: 'Hadoop MR：落盘 HDFS、每 Task 独立 JVM 进程；Spark：内存 RDD + DAG 流水线 + Executor 多线程复用 JVM',
    industry: 'Spark SQL / Catalyst 优化器 + Tungsten 堆外内存二进制格式进一步压榨 CPU 与内存性能',
  },
  {
    topic: '窄依赖 vs 宽依赖',
    analogy: '一人负责一条流水线（窄）vs 所有人把牌打乱重新发（宽）',
    exam: '窄依赖无 Shuffle 合并在同一 Stage；宽依赖触发 Shuffle 是 Stage 切分边界（注：同分区器 join 为窄）',
    industry: '优化 Spark 作业的核心就是减少宽依赖 Shuffle（例如用广播 Broadcast Join 替代大表 Shuffle Join）',
  },
  {
    topic: 'Spark 生态系统',
    analogy: '一套底座配上 SQL、流处理、机器学习、图计算四大插件',
    exam: 'Spark Core + Spark SQL + Spark Streaming + MLlib + GraphX（兼容 Standalone/YARN/Mesos）',
    industry: '现代常搭配 Structured Streaming 与 Iceberg / Delta Lake 构建批流/湖仓分析栈',
  },
];

const ECOSYSTEM = [
  { name: 'Spark SQL', role: '结构化数据查询分析', desc: '提供 DataFrame/Dataset 与标准 SQL，兼容 Hive Metastore。' },
  { name: 'Spark Streaming', role: '实时微批流计算', desc: '通过 DStream 按时间片切分微批 RDD，实现高吞吐流处理。' },
  { name: 'MLlib', role: '分布式机器学习库', desc: '内置分类、回归、聚类、协同过滤推荐及特征提取算法。' },
  { name: 'GraphX', role: '分布式图并行计算', desc: '提供 Pregel API、PageRank、连通分量等图算法。' },
];

export const Ch09Page: React.FC<ChapterPageProps> = ({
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
  const chapter = CHAPTERS.find((c) => c.id === 'ch09')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 6 页全部 7 条考点：Hadoop 缺陷与 Spark 优点及实现方式、五大生态系统组件功能、RDD 与 DAG 概念及血缘容错、完整转换/行动 API 表、惰性求值、宽窄依赖与 Stage 划分。"
        analogyTitle="把 Spark 想象成“把所有菜谱写完再一次性开火的聪明大厨”"
        analogyBody="MapReduce 像老实巴交的学徒，切完菜放回冰箱（写 HDFS），炒菜再从冰箱拿出来，来回跑累死了。Spark 则是聪明大厨：你告诉他切菜、放盐、装盘（Transformation 转换），他先在脑子里记下菜谱路线图（DAG），等你真喊“上菜！”（Action 行动）时，他才一次性在台面上（内存 RDD）把连贯动作一口气做完。"
        studyMode={studyMode}
        onStudyModeChange={onStudyModeChange}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        onBackHub={() => onNavigate('hub')}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        {/* 补齐缺失考点 9.2：Spark 生态系统架构与五大组件功能 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              必考架构 · Spark 生态系统五大组件与其功能
            </h4>
            <SourceBadge source="PPT S6 · 教材 Ch10 P12-P15" />
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM.map((e) => (
              <div
                key={e.name}
                className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/20"
              >
                <div className="font-mono text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  {e.name}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  {e.role}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-2.5 rounded-xl border border-sky-300 bg-sky-50/70 p-3 text-center text-xs dark:border-sky-800 dark:bg-sky-950/40">
            <strong className="font-mono text-sky-800 dark:text-sky-200">Spark Core（核心底座）</strong>
            <span className="ml-2 text-slate-700 dark:text-slate-300">
              提供 RDD 内存抽象、DAG 任务调度、内存管理与故障恢复；底层可运行在 Standalone / YARN / Mesos / K8s 上。
            </span>
          </div>
        </div>

        {/* 考点 9.3：RDD 与 DAG 正式概念 + Lineage 血缘容错 */}
        <StudyModeCard
          title="RDD 与 DAG 的基本概念（含血缘 Lineage 容错机制）"
          source="PPT S6 · 教材 Ch10 P17-P22"
          studyMode={studyMode}
          novice={
            <p>
              <strong>RDD</strong> 就像“只读、切分成好几份、放内存里的分布式大数组”，它从不原地改数据，而是记下“我是怎么从上一张表变出来的”（<strong>血缘 Lineage</strong>）——某块内存丢了，照着菜谱重做这一小块就行，不用花 3 倍内存做备份！<strong>DAG</strong> 就是把所有变身步骤串成的有向无环路线图。
            </p>
          }
          exam={
            <div className="space-y-1.5">
              <p><strong>RDD（弹性分布式数据集）：</strong>只读的、分区记录的分布式内存抽象集合，只能通过在稳定存储或其他 RDD 上执行粗粒度确定性转换（Transformation）创建；靠<strong>血缘关系（Lineage）</strong>实现高效容错而无需昂贵的内存多副本。</p>
              <p><strong>DAG（有向无环图）：</strong>反映 RDD 之间转换依赖关系的拓扑图，Spark 借助 DAGScheduler 合并窄依赖流水线、减少无谓的磁盘落盘。</p>
            </div>
          }
          oneliner="RDD = 只读分区内存数据集 + 血缘 Lineage 重算容错；DAG = 算子依赖有向无环图。"
        />

        <SparkLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述 Hadoop MapReduce 的缺陷及 Spark 的优点与实现方式"
            source="PPT S6 · 教材 Ch10 P8-P11"
            keywords={['表达能力有限', '磁盘 I/O 开销大', '延迟高不适迭代', '高效/易用/通用/兼容', '内存 RDD + DAG', 'Executor 多线程复用 JVM']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`Hadoop 缺陷：①表达能力有限 ②中间结果频繁落盘 I/O 极大 ③每 Task 独立 JVM 启动慢，不适合迭代与交互计算。\nSpark 优点：高效、易用、通用、兼容。\n实现方式：内存 RDD + DAG 流水线优化 + Executor 多线程复用 JVM。`}
            fullAnswer={`一、Hadoop MapReduce 的缺陷：\n1. 表达能力有限，复杂多步计算需强行拆成多个 Map/Reduce 作业串联；\n2. 中间结果必须写入 HDFS 磁盘，产生巨大磁盘 I/O 与序列化开销；\n3. 每个 Task 启动独立 JVM 进程开销大，不适合机器学习多轮迭代与交互式查询。\n\n二、Spark 的优点及实现方式：\n• 高效：基于内存的 RDD 抽象、DAG 执行引擎流水线优化，且 Executor 内采用多线程复用 JVM 减少启动开销；\n• 易用：支持 Scala/Python/Java/R 丰富算子；\n• 通用：同一套 Core 底座支撑 SQL、Streaming、MLlib、GraphX；\n• 兼容：无缝运行在 YARN/Standalone 上并读写 HDFS、HBase、Hive。`}
          />
          <AnswerCopyCard
            question="什么是 RDD 惰性调用？如何根据宽窄依赖划分 DAG Stage？"
            source="PPT S6 · 教材 Ch10 P26-P35"
            keywords={['Transformation 惰性', 'Action 触发', '窄依赖 1:1', '宽依赖 Shuffle', '反向倒推', '遇宽切 Stage', 'join 边界']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`惰性调用：Transformation 只记录 RDD 血缘构建 DAG 不立即计算，遇到 Action 才真正触发 Job 执行。\nStage 划分：DAGScheduler 从最后一个 RDD 反向倒推，窄依赖并入同一 Stage 流水线执行，每遇到宽依赖（Shuffle）就切开新建 Stage。`}
            fullAnswer={`1. 惰性调用（Lazy Evaluation）：\nRDD 的转换操作（map、filter、flatMap、reduceByKey 等）仅记录操作元数据与依赖关系，不分配计算资源；只有遇到行动操作（count、collect、reduce、saveAsTextFile 等）时，Spark 才真正触发 DAG 提交执行。\n\n2. 宽依赖 vs 窄依赖 与 Stage 划分：\n• 窄依赖：每个父 RDD 分区最多被一个子 RDD 分区使用（如 map、filter、union；同分区器的 join 亦属窄依赖）；\n• 宽依赖：一个父 RDD 分区的数据被多个子 RDD 分区共同使用（如 groupByKey、reduceByKey、不同分区器 join），必须触发 Shuffle；\n• 划分算法：DAGScheduler 从后向前倒推，将连续窄依赖合并到同一 Stage 流水线执行；每遇宽依赖（Shuffle 边界）即断开划出新 Stage。`}
          />
        </div>
      </section>

      <ChapterQuizCard
        chapterId="ch09"
        records={quizRecords}
        onSubmitObjective={onSubmitObjective}
        onSubmitShortSelf={onSubmitShortSelf}
        onToggleFlag={onToggleFlag}
        onResetChapter={onResetChapterQuiz}
        onMarkExamPoint={setStatus}
      />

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
            title="窄依赖源码：NarrowDependency.getParents()"
            body={
              <>
                在 Spark Core 源码中，窄依赖只需要回答一个简单问题：<strong>“子分区 <code>partitionId</code> 由哪几个父分区算出来？”</strong>
                因此无需跨节点 Shuffle，失败时也能只重算丢失的那一个分区。
              </>
            }
            designPrinciple="把“血缘（Lineage）”编码为轻量级依赖对象而非复制整份数据：窄依赖天然具备局域性，支持把多个转换函数融合成单次内存遍历（Pipeline）。"
            source={{
              repo: 'apache/spark',
              commit: '957429001bb47df5b160c3791abd44db3d840f07',
              path: 'core/src/main/scala/org/apache/spark/Dependency.scala',
              lines: 'L52-L61',
              snippet: `abstract class NarrowDependency[T](_rdd: RDD[T]) extends Dependency[T] {
  def getParents(partitionId: Int): Seq[Int]

  override def rdd: RDD[T] = _rdd
}`,
              note: 'Apache Spark 窄依赖核心抽象类定义。',
            }}
          />

          <IndustrialSourceCard
            title="宽依赖源码：ShuffleDependency 触发 Stage 边界"
            body={
              <>
                Spark 里所谓的“宽依赖”在源码里就叫 <strong><code>ShuffleDependency</code></strong>——它持有 <code>partitioner</code>、<code>aggregator</code>、<code>mapSideCombine</code> 等全部跨网络重分区与预聚合配置。
              </>
            }
            designPrinciple="显式暴露昂贵边界：只要类型是 ShuffleDependency，DAGScheduler 就知道这里必须落盘写 Shuffle 文件并切分新 Stage，同时提供 mapSideCombine（相当于 Combiner）来削减网络流量。"
            source={{
              repo: 'apache/spark',
              commit: '957429001bb47df5b160c3791abd44db3d840f07',
              path: 'core/src/main/scala/org/apache/spark/Dependency.scala',
              lines: 'L84-L91',
              snippet: `class ShuffleDependency[K: ClassTag, V: ClassTag, C: ClassTag](
    @transient private val _rdd: RDD[_ <: Product2[K, V]],
    val partitioner: Partitioner,
    val serializer: Serializer = SparkEnv.get.serializer,
    val keyOrdering: Option[Ordering[K]] = None,
    val aggregator: Option[Aggregator[K, V, C]] = None,
    val mapSideCombine: Boolean = false,`,
              note: 'mapSideCombine 参数正是 MapReduce Combiner 思想的延续。',
            }}
          />
        </div>
      </section>

      <section id="sec-summary" className="mt-12 scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-amber-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            03
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">总结与手写笔记</h2>
        </div>

        <CompareTable rows={COMPARE_ROWS} recallMode={recallMode} />
        <GlossaryCard items={GLOSSARY.ch09} chapterLabel="第 9 章" recallMode={recallMode} />
        <NotebookCard
          title="第 9 章 Spark 考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            'Spark 四大优点：高效（内存 RDD + DAG + Executor 多线程复用 JVM）、易用、通用、兼容。',
            '五大生态组件：Spark Core、Spark SQL、Spark Streaming、MLlib、GraphX。',
            'RDD 是只读分区内存抽象，靠血缘（Lineage）重算容错；窄依赖只重算对应父分区，宽依赖需重算全量父分区。',
            '转换（map/filter/flatMap/union/groupByKey/reduceByKey）惰性不执行；行动（count/collect/reduce/first/saveAsTextFile）才触发执行。',
            '必考陷阱：reduce() 是 Action，reduceByKey() 是 Transformation；同 Partitioner 的 join() 属于窄依赖！',
            'Stage 划分口诀：从后往前倒推 DAG，遇窄合并，遇宽切开。',
          ]}
          prevChapter={{ route: 'ch07', label: '第 7 章 · MapReduce' }}
          nextChapter={{ route: 'ch10', label: '第 10 章 · 流计算' }}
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
        prevChapter={{ route: 'ch07', label: '第 7 章 · MapReduce' }}
        nextChapter={{ route: 'ch10', label: '第 10 章 · 流计算' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c9-1': <SparkQ1CompareDiagram />,
          'c9-2': <SparkQ2EcosystemDiagram />,
          'c9-3': <SparkQ3RddDagDiagram />,
          'c9-4': <SparkQ4TransActionDiagram />,
          'c9-5': <SparkQ5ApiMapDiagram />,
          'c9-6': <SparkQ6LazyDagDiagram />,
          'c9-7': <SparkQ7StageSplitDiagram />,
        }}
      />
    </div>
  );
};
