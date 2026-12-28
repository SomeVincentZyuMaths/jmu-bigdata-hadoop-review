import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { StreamingLabs } from '../../components/labs/StreamingLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch10PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '处理方式',
    analogy: '月底集中算总账（批处理）vs 收银机每刷一单立刻更新营收（流计算）',
    exam: '批处理：先存储后计算（静态有界数据集）；流计算：边到达边计算（持续无界数据流）',
    industry: '现代工业界普遍用 Flink / Structured Streaming 做流批一体',
  },
  {
    topic: '延迟与吞吐',
    analogy: '大货车一次拉很多但发车慢 vs 外卖小哥随叫随走',
    exam: '批处理高吞吐、高延迟（分钟~小时）；流计算低延迟（毫秒~秒）',
    industry: '实时数仓（Doris / StarRocks + Flink）已能实现秒级可见 + 高并发 OLAP',
  },
  {
    topic: '代表框架',
    analogy: '流水线工人逐件加工（Storm）vs 每秒凑一小箱（Spark Streaming）',
    exam: 'Storm（纯流、Spout/Bolt、毫秒级）；Spark Streaming（微批、DStream、高吞吐）',
    industry: '新项目基本不再选 Storm，主流实时计算引擎已收敛到 Apache Flink',
  },
];

export const Ch10Page: React.FC<Ch10PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 10 章"
        title="实时流计算框架"
        subtitle="对应 PPT 第 7 页全部复习要点：流数据特点、传统批处理与流计算的区别、MapReduce 为何不适用流计算、一般处理流程、Storm 与 Spark Streaming。"
        analogyTitle="为什么“刷信用卡防盗刷”不能用昨晚跑完的批处理报表？"
        analogyBody="批处理就像银行每天凌晨统计昨天的流水：等早上发现你的卡在国外被盗刷，钱早就被转走了！流计算则是“来一笔查一笔”的实时哨兵，在 100 毫秒内发现异地异常交易并当场拦截。"
        onBackHub={onBackHub}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        <StreamingLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述流数据的特点 & 为什么 MapReduce 不适用于流计算？"
            shortAnswer={`流数据特点：数据快速持续到达、数据来源众多且格式复杂、数据量巨大且不可预知、价值随时间迅速衰减（强调实时性）。\nMR 不适用原因：①先存 HDFS 再算，延迟太高；②面向静态有界批数据，作业算完即退出；③每阶段落盘开销大。`}
            fullAnswer={`一、流数据的主要特点：\n1. 数据快速持续到达，顺序无法完全保证；\n2. 数据来源众多、格式复杂多变；\n3. 数据规模巨大且总体长度无界（一般不全部持久保存）；\n4. 注重实时价值，随着时间推移数据价值迅速衰减。\n\n二、MapReduce 不适用于流计算的原因：\n1. MapReduce 遵循“先存储后计算”范式，数据必须先落盘 HDFS 才能启动任务，导致分钟甚至小时级高延迟；\n2. MapReduce 面向静态、有限的批量数据集，作业执行完就销毁退出，无法像 Topology 一样常驻内存持续响应无界数据流；\n3. Shuffle 和中间结果反复读写磁盘，无法满足流计算毫秒~秒级的实时性要求。`}
          />
          <AnswerCopyCard
            question="对比 Storm 与 Spark Streaming 的异同"
            shortAnswer={`Storm：真正逐条处理（Tuple），Spout/Bolt 组成 Topology，延迟极低（毫秒级），吞吐相对低。\nSpark Streaming：微批处理（DStream），把流切小批 RDD 交给 Spark Core，延迟较低（秒级），吞吐量高且与批处理生态无缝统一。`}
            fullAnswer={`共同点：均面向分布式实时流数据处理，具备可扩展性与容错能力。\n\n不同点：\n1. 处理模型：Storm 是纯流式逐条处理；Spark Streaming 是微批（Micro-batch）处理，将连续流切分成极小时间片的 RDD。\n2. 核心概念：Storm 为 Spout / Bolt / Topology；Spark Streaming 为 DStream。\n3. 延迟与吞吐：Storm 延迟可达毫秒级但单条开销大；Spark Streaming 延迟在百毫秒至秒级但吞吐量更高。\n4. 生态融合：Spark Streaming 可直接复用 Spark SQL、MLlib 和 GraphX。`}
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
            title="Storm 经典抽象：Spout 与 Bolt 接口"
            body={
              <>
                Storm 用两个极其干净的 Java 接口定义了实时计算拓扑：<code>IRichSpout</code> 负责源源不断产生 Tuple，
                <code>IRichBolt</code> 负责消费、变换和再发射。
              </>
            }
            designPrinciple="把实时计算抽象为常驻内存的有向数据流图（Topology），通过 Spout/Bolt 角色解耦“数据接入”与“流式算子”，配合消息确认（ACK）树保证逐条处理不丢数据。"
            source={{
              repo: 'apache/storm',
              commit: '1f19f08d381f163f1d43280ae2798f7545dbd83e',
              path: 'storm-client/src/jvm/org/apache/storm/topology/IRichSpout.java',
              lines: 'L22-L24',
              snippet: `public interface IRichSpout extends ISpout, IComponent {

}`,
              note: 'Storm 数据源接口，算子端对称地定义为 IRichBolt。',
            }}
            extraLink={{
              label: 'IRichBolt.java #L22',
              url: 'https://github.com/apache/storm/blob/1f19f08d381f163f1d43280ae2798f7545dbd83e/storm-client/src/jvm/org/apache/storm/topology/IRichBolt.java#L22',
            }}
          />

          <IndustrialSourceCard
            title="Spark Streaming 核心：DStream 离散流抽象"
            body={
              <>
                Spark Streaming 并没有重写一套新引擎，而是把实时流切成一个个按时间生成的 <strong>RDD</strong>，
                用 <code>DStream</code> 封装这一串 RDD，从而天然继承了 Spark 的内存计算与容错能力。
              </>
            }
            designPrinciple="“用批处理引擎模拟流处理”：通过牺牲几十到几百毫秒的切批延迟，换取极高的吞吐量、统一的编程 API 与更简单的容错（重算失败的小 RDD）。"
            source={{
              repo: 'apache/spark',
              commit: '957429001bb47df5b160c3791abd44db3d840f07',
              path: 'streaming/src/main/scala/org/apache/spark/streaming/dstream/DStream.scala',
              lines: 'L64-L68',
              snippet: `abstract class DStream[T: ClassTag] (
    @transient private[streaming] var ssc: StreamingContext
  ) extends Serializable with Logging {

  validateAtInit()`,
              note: 'Spark Streaming 微批抽象基类 DStream。',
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
        <GlossaryCard items={GLOSSARY.ch10} chapterLabel="第 10 章" />
        <NotebookCard
          title="第 10 章 流计算考前 1 分钟速背清单"
          bullets={[
            '流数据特点：快速持续到达、无界巨大、来源复杂、价值随时间迅速衰减。',
            '批处理（先存后算、高吞吐高延迟） vs 流计算（边来边算、低延迟）。',
            'MapReduce 不适用原因：必须先落盘 HDFS、面向静态有界数据、算完退出不常驻、Shuffle 落盘慢。',
            '流计算一般流程：数据采集 → 消息队列缓冲 → 实时计算引擎 → 结果存储/展示。',
            'Storm（纯流逐条、Spout/Bolt、毫秒级低延迟） vs Spark Streaming（微批 DStream、高吞吐）。',
          ]}
          nextHint="🎉 全部 7 章 PPT 考点已完结！回首页「考点通关打卡」筛选所有“模糊”项再来一遍吧～"
        />
      </section>
    </div>
  );
};
