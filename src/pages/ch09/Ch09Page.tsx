import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { SparkLabs } from '../../components/labs/SparkLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch09PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '中间结果存放',
    analogy: 'MapReduce 每做完一步就把半成品搬回仓库；Spark 直接放工作台桌面',
    exam: 'Hadoop MR：每阶段落盘 HDFS，I/O 开销极大；Spark：基于内存 RDD + DAG 流水线，迭代计算快 10~100 倍',
    industry: 'Spark SQL / Catalyst 优化器 + Tungsten 堆外内存二进制格式进一步压榨 CPU 与内存性能',
  },
  {
    topic: '窄依赖 vs 宽依赖',
    analogy: '一人负责一条流水线（窄）vs 所有人把牌打乱重新发（宽）',
    exam: '窄依赖无 Shuffle，合并在同一 Stage 流水线执行；宽依赖触发 Shuffle，是划分 Stage 的边界',
    industry: '优化 Spark 作业的核心就是减少宽依赖 Shuffle（例如用广播 Broadcast Join 替代大表 Shuffle Join）',
  },
  {
    topic: 'Spark 生态系统',
    analogy: '一套底座配上 SQL、流处理、机器学习、图计算四大插件',
    exam: 'Spark Core + Spark SQL + Spark Streaming + MLlib + GraphX',
    industry: '现代常搭配 Structured Streaming 与 Iceberg / Delta Lake 构建批流/湖仓分析栈',
  },
];

export const Ch09Page: React.FC<Ch09PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 9 章"
        title="内存计算框架 Spark"
        subtitle="对应 PPT 第 6 页全部复习要点：Hadoop 缺陷与 Spark 优点及实现方式、Spark 生态组件、RDD 与 DAG、转换/行动操作、惰性求值与宽窄依赖 Stage 划分。"
        analogyTitle="把 Spark 想象成“把所有菜谱写完再一次性开火的聪明大厨”"
        analogyBody="MapReduce 像老实巴交的学徒，切完菜放回冰箱（写 HDFS），炒菜再从冰箱拿出来，来回跑累死了。Spark 则是聪明大厨：你告诉他切菜、放盐、装盘（Transformation 转换），他先在脑子里记下菜谱路线图（DAG），等你真喊“上菜！”（Action 行动）时，他才一次性在台面上（内存 RDD）把连贯动作一口气做完。"
        onBackHub={onBackHub}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        <SparkLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述 Hadoop MapReduce 的缺陷及 Spark 的优点与实现方式"
            shortAnswer={`Hadoop 缺陷：表达能力局限（只有 Map/Reduce）、磁盘 I/O 开销大、迭代与交互式计算延迟高。\nSpark 优点：高效、易用、通用、兼容。\n实现方式：基于内存的 RDD 抽象 + DAG 执行引擎 + 流水线优化。`}
            fullAnswer={`一、Hadoop MapReduce 的缺陷：\n1. 表达能力有限，复杂多步计算需强行拆成多个 Map/Reduce 作业串联；\n2. 中间结果必须写入 HDFS 磁盘，产生巨大磁盘 I/O 与序列化开销；\n3. 不适合机器学习等需要多轮迭代的计算以及交互式查询。\n\n二、Spark 的优点及实现方式：\n• 高效：将中间结果保存在内存中，并用 DAGScheduler 优化执行流水线，避免反复读写 HDFS；\n• 易用：提供 Scala/Python/Java/R 丰富的算子（远超 Map/Reduce）；\n• 通用：同一套 Core 底座支撑 SQL、Streaming、MLlib、GraphX；\n• 兼容：可运行在 YARN/K8s 上并直接读写 HDFS、HBase、Hive。`}
          />
          <AnswerCopyCard
            question="什么是 RDD 惰性调用？如何根据宽窄依赖划分 DAG Stage？"
            shortAnswer={`惰性调用：调用 Transformation 只记录 RDD 间的转换血缘不立即执行，直到遇到 Action 才真正触发 DAG 构建与提交。\nStage 划分：DAGScheduler 从最后一个 RDD 反向回溯，遇到窄依赖并入当前 Stage，遇到宽依赖（Shuffle）就断开新建 Stage。`}
            fullAnswer={`1. 惰性调用（Lazy Evaluation）：\nRDD 的转换操作（map、filter、flatMap、reduceByKey 等）仅记录操作元数据与依赖关系，不分配计算资源；只有遇到行动操作（count、collect、saveAsTextFile 等）时，Spark 才真正触发 Job 提交。\n\n2. 宽依赖 vs 窄依赖 与 Stage 划分：\n• 窄依赖：每个父 RDD 分区最多被一个子 RDD 分区使用（如 map、filter）；\n• 宽依赖：一个父 RDD 分区的数据被多个子 RDD 分区共同使用（如 groupByKey、reduceByKey、join）。\n• 划分算法：DAGScheduler 从后向前倒推，将连续的窄依赖算子合并到同一个 Stage 内流水线执行；每遇到一个宽依赖（Shuffle 边界），就切分出新的 Stage。`}
          />
        </div>
      </section>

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
        <GlossaryCard items={GLOSSARY.ch09} chapterLabel="第 9 章" />
        <NotebookCard
          title="第 9 章 Spark 考前 1 分钟速背清单"
          bullets={[
            'Spark 四大优点：高效（内存 + DAG）、易用、通用、兼容。',
            '五大生态组件：Spark Core、Spark SQL、Spark Streaming、MLlib、GraphX。',
            '转换（map/filter/flatMap/groupByKey/reduceByKey）惰性不执行；行动（count/collect/take/saveAsTextFile）才触发执行。',
            '宽依赖 = Shuffle（如 groupByKey / reduceByKey / join）；窄依赖无 Shuffle（如 map / filter）。',
            'Stage 划分口诀：从后往前倒推 DAG，遇窄合并，遇宽切开。',
          ]}
          nextHint="第 10 章 · 流计算（流数据特点、批处理 vs 流计算、Storm 与 Spark Streaming）"
        />
      </section>
    </div>
  );
};
