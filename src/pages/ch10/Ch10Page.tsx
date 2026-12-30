import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { StreamingLabs } from '../../components/labs/StreamingLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import {
  Ch10Q1Diagram,
  Ch10Q2Diagram,
  Ch10Q3Diagram,
  Ch10Q4Diagram,
  Ch10Q5Diagram,
} from '../../components/labs/Ch07Ch10QaDiagrams';
import { SourceBadge } from '../../components/SourceBadge';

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
    exam: 'Storm（纯流、Spout/Bolt、Nimbus/Supervisor）；Spark Streaming（微批、DStream、滑动窗口）',
    industry: '新项目基本不再选 Storm，主流实时计算引擎已收敛到 Apache Flink',
  },
];

const BATCH_VS_STREAM = [
  ['数据特征', '静态的、有界的历史数据集', '动态的、持续到达的无界数据流'],
  ['处理方式', '先存储（落盘 HDFS）后计算', '数据边到达边在内存中实时计算'],
  ['响应时效', '高延迟（分钟 ~ 小时级）、高吞吐', '极低延迟（毫秒 ~ 秒级）'],
  ['存储关注', '全量持久化保存、重视单条精确完整性', '不十分关注全量存、重整体趋势与实时价值'],
  ['典型场景', '年度账单、离线数据仓库、月度报表', '信用卡防盗刷、双十一大屏、实时交通路况'],
];

export const Ch10Page: React.FC<ChapterPageProps> = ({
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
  const chapter = CHAPTERS.find((c) => c.id === 'ch10')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 7 页全部 5 条考点：流数据 5 大完整特点、传统批处理与流计算 5 维不同、MapReduce 为何不适用流计算、一般处理流程（教材 3 阶段 + 工程 4 步）、Storm 架构与 Spark Streaming 微批/窗口。"
        analogyTitle="为什么“刷信用卡防盗刷”不能用昨晚跑完的批处理报表？"
        analogyBody="批处理就像银行每天凌晨统计昨天的流水：等早上发现你的卡在国外被盗刷，钱早就被转走了！流计算则是“来一笔查一笔”的实时哨兵，在 100 毫秒内发现异地异常交易并当场拦截。"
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

        {/* 流数据 5 大完整特点（三态切换） */}
        <StudyModeCard
          title="流数据的 5 大完整特点（林子雨教材 §11.1.2 必背！）"
          source="PPT S7 · 教材 Ch11 P4-P9"
          studyMode={studyMode}
          novice={
            <p>
              把流数据想象成<strong>奔腾不息的江水</strong>：源源不断流过来（持续到达）、装不进一个小水桶（巨大无界）、顺手舀一瓢测水质就行不用把整条江装瓶带回家（不十分关注全量存储）、只看整体浑不浑不死盯某一滴水（重整体价值）、且时间一过就流走了（价值迅速衰减）！
            </p>
          }
          exam={
            <ol className="list-decimal space-y-1 pl-4">
              <li><strong>数据快速持续到达，潜在规模巨大且无界；</strong></li>
              <li><strong>数据来源众多、格式复杂，且顺序可能颠倒或不完整；</strong></li>
              <li><strong>数据价值随时间推移迅速衰减（强调实时性）；</strong></li>
              <li><strong>注重数据的整体价值，不过分关注个别数据；</strong></li>
              <li><strong>不十分关注数据的存储，通常在内存中流过即处理、处理完丢弃或仅归档汇总结果。</strong></li>
            </ol>
          }
          oneliner="持续无界、乱序多源、价值速衰、重整体轻个别、轻存储重实时。"
        />

        {/* 补齐考点 10.2：批处理 vs 流计算 5 维完整对比表 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              传统批处理 vs 实时流计算 · 5 维完整对比表
            </h4>
            <SourceBadge source="PPT S7 · 教材 Ch11 P10" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">对比维度</th>
                  <th className="px-4 py-2.5 font-semibold">传统批处理（如 MapReduce）</th>
                  <th className="px-4 py-2.5 font-semibold">实时流计算（如 Storm / Spark Streaming）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {BATCH_VS_STREAM.map(([dim, b, s]) => (
                  <tr key={dim}>
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">{dim}</td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{b}</td>
                    <td className="px-4 py-2.5 font-medium text-emerald-700 dark:text-emerald-300">{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <StreamingLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述流数据的 5 大特点 & MapReduce 为何不适用于流计算？"
            source="PPT S7 · 教材 Ch11 P4-P10 / P25"
            keywords={['持续无界', '乱序多源', '价值速衰', '重整体轻个别', '不关注全量存', '先存 HDFS 延迟高', '静态有界非常驻']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`流数据 5 特点：①快速持续无界 ②多源复杂可能乱序 ③价值随时间速衰 ④重整体轻个别 ⑤不十分关注全量存储。\nMR 不适用原因：①先存 HDFS 再算延迟太高 ②面向静态有界数据，算完退出不常驻 ③调度与磁盘 Shuffle 开销大。`}
            fullAnswer={`一、流数据的 5 大特点：\n1. 数据快速持续到达，规模巨大且长度无界；\n2. 来源众多、格式复杂，数据顺序可能颠倒或不完整；\n3. 价值随时间迅速衰减，高度强调实时性；\n4. 注重整体价值，不过分关注个别数据；\n5. 不十分关注全量存储，处理完即丢弃或仅归档聚合结果。\n\n二、MapReduce 不适用于流计算的原因：\n1. 遵循“先存储后计算”，数据必须先落盘 HDFS 才能启动任务，延迟高达分钟~小时级；\n2. 面向静态有限的批量数据集，作业算完即退出销毁，无法常驻内存响应无界流；\n3. 作业启动调度慢、中间结果反复读写磁盘，无法满足毫秒~秒级实时要求。`}
          />
          <AnswerCopyCard
            question="对比 Storm 与 Spark Streaming，并写出流计算一般处理流程"
            source="PPT S7 · 教材 Ch11 P12-P44"
            keywords={['数据实时采集', '数据实时计算', '实时查询服务', 'Spout/Bolt/Topology', 'Nimbus/Supervisor', 'DStream 微批', '滑动窗口']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`一般流程（教材 3 阶段）：数据实时采集 → 数据实时计算 → 实时查询服务（工程常在采集与计算间加 Kafka 缓冲）。\nStorm：逐条纯流（Spout/Bolt、Nimbus/Supervisor），延迟毫秒级；\nSpark Streaming：微批（DStream + 滑动窗口），延迟百 ms~秒级但吞吐更高、生态统一。`}
            fullAnswer={`一、流计算一般处理流程：\n• 教材 §11.2.1 三阶段：数据实时采集 → 数据实时计算 → 实时查询服务（工程落地常在采集与计算间加入 Kafka 消息队列削峰缓冲）。\n\n二、Storm vs Spark Streaming 对比：\n1. 处理模型：Storm 是真正逐条处理（Tuple）；Spark Streaming 是微批（Micro-batch），通过 DStream 按时间片切成微批 RDD。\n2. 核心组件：Storm 含 Spout/Bolt/Topology 及 Nimbus/Supervisor/ZK；Spark Streaming 核心为 DStream 与滑动窗口（窗口长度 + 滑动间隔）。\n3. 延迟与吞吐：Storm 毫秒级极低延迟、吞吐相对较低；Spark Streaming 百毫秒~秒级延迟、吞吐量极高且无缝融合 Spark SQL/MLlib/GraphX。`}
          />
        </div>
      </section>

      <ChapterQuizCard
        chapterId="ch10"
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
        <GlossaryCard items={GLOSSARY.ch10} chapterLabel="第 10 章" recallMode={recallMode} />
        <NotebookCard
          title="第 10 章 流计算考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            '流数据 5 特点：持续无界、多源乱序、价值速衰、重整体轻个别、轻全量存储。',
            '批处理（静态有界、先存后算、高延迟） vs 流计算（动态无界、边来边算、低延迟）。',
            'MapReduce 不适用原因：先落盘 HDFS 延迟高、静态有界算完退出、调度与磁盘 Shuffle 慢。',
            '一般流程：教材 3 阶段（实时采集 → 实时计算 → 实时查询服务），工程常在中间加 Kafka 削峰缓冲。',
            'Storm（纯流逐条、Spout/Bolt、Nimbus/Supervisor/ZK、毫秒级） vs Spark Streaming（微批 DStream、滑动窗口、高吞吐）。',
          ]}
          prevChapter={{ route: 'ch09', label: '第 9 章 · Spark' }}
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
        prevChapter={{ route: 'ch09', label: '第 9 章 · Spark' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c10-1': <Ch10Q1Diagram />,
          'c10-2': <Ch10Q2Diagram />,
          'c10-3': <Ch10Q3Diagram />,
          'c10-4': <Ch10Q4Diagram />,
          'c10-5': <Ch10Q5Diagram />,
        }}
      />
    </div>
  );
};
