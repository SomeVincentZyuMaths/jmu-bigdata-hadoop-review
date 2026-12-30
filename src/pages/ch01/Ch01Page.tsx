import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { BigDataOverviewLab } from '../../components/labs/BigDataOverviewLab';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import {
  Ch01Q1Diagram,
  Ch01Q2Diagram,
  Ch01Q3Diagram,
  Ch01Q4Diagram,
  Ch01Q5Diagram,
} from '../../components/labs/Ch01Ch03QaDiagrams';

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '大数据 4V 中的 Value',
    analogy: '从一吨金矿石里炼出几克黄金',
    exam: '价值密度低，但总体价值巨大',
    industry: '依赖特征工程、数据湖分层（ODS→DWD→DWS→ADS）不断提纯数据',
  },
  {
    topic: '数据产生方式变革',
    analogy: '从手写账本变成全自动监控摄像机',
    exam: '依次经历：运营式系统阶段 → 用户原创内容（Web 2.0）阶段 → 感知式系统阶段',
    industry: '今天大量数据来自 IoT 传感器、APP 埋点日志与 AI 生成内容（AIGC）',
  },
  {
    topic: '三大技术支撑（教材原话）',
    analogy: '仓库够大 + 芯片够快 + 网线够粗',
    exam: '存储设备容量不断增加、CPU 处理能力大幅提升、网络带宽不断增加',
    industry: '云原生对象存储（S3/OSS）、GPU/TPU 异构算力、5G/光纤高速互联',
  },
  {
    topic: '云计算 vs 物联网',
    analogy: '云计算是超级中央厨房，物联网是遍布全城的食材采集器',
    exam: '云计算为物联网提供海量存储与并行计算能力；物联网是云计算的重要应用需求与数据来源',
    industry: '演进为“端-边-云协同”：边缘计算先过滤实时数据，云端做全局训练与归档',
  },
];

export const Ch01Page: React.FC<ChapterPageProps> = ({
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
  const chapter = CHAPTERS.find((c) => c.id === 'ch01')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 1 页 5 大考点：大数据定义与来源（三次信息化浪潮、三大技术支撑、三阶段产生变革）、4V 特征、四大层面技术（含安全与隐私）、四大计算模式、云计算与物联网。"
        analogyTitle="把大数据想象成“全城奶茶店的超级中央厨房”"
        analogyBody="以前每家小店就一个本子记账（传统数据库）；现在全国几千家店每秒都在下单、传评价、传监控视频（信息爆炸 + 物联网采集）。单个小本子根本装不下，于是需要租用弹性大仓库和大算力（云计算），再用一套流水线从海量数据里算出“明天哪款奶茶最火”（大数据）。"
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
          <span className="text-xs text-slate-500">支持顶部「小白讲 / 教材口径 / 一句话」三态切换</span>
        </div>

        {/* 核心定义三态切换卡 */}
        <StudyModeCard
          title="什么是“大数据”？（权威定义与概念边界）"
          source="PPT S1 · 教材 Ch1 P14/P41"
          studyMode={studyMode}
          novice={
            <p>
              当数据大到<strong>单台电脑硬盘装不下、单颗 CPU 一天算不完、而且照片/视频/文字混在一起</strong>时，就必须换用一群普通电脑组成集群来协同存和算，这就是大数据要解决的问题。
            </p>
          }
          exam={
            <p>
              <strong>权威定义（麦肯锡 / Gartner 教材口径）：</strong>指无法在一定时间范围内用常规软件工具进行捕捉、管理和处理的数据集合，是需要新处理模式才能具有更强的决策力、洞察发现力和流程优化能力的海量、高增长率和多样化的信息资产（对应 4V 特征）。
            </p>
          }
          oneliner="常规单机工具在可接受时间内搞不定的海量、高速、多样、价值密度低的数据集合。"
        />

        <BigDataOverviewLab />

        {/* 教材原版表 1-1：三次信息化浪潮 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="border-b border-slate-100 px-5 py-3 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              教材表 1-1 · 三次信息化浪潮（常考填空 / 选择）
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              IT 领域约每隔十五年迎来一次重大变革（林子雨第 3 版 P5）
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">信息化浪潮</th>
                  <th className="px-4 py-2.5 font-semibold">发生时间</th>
                  <th className="px-4 py-2.5 font-semibold">标志</th>
                  <th className="px-4 py-2.5 font-semibold">解决问题</th>
                  <th className="px-4 py-2.5 font-semibold">代表企业</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">第一次浪潮</td>
                  <td className="px-4 py-2.5 font-mono">1980 年前后</td>
                  <td className="px-4 py-2.5">个人计算机</td>
                  <td className="px-4 py-2.5 text-sky-700 dark:text-sky-300">信息处理</td>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">Intel、AMD、IBM、苹果、微软、联想</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">第二次浪潮</td>
                  <td className="px-4 py-2.5 font-mono">1995 年前后</td>
                  <td className="px-4 py-2.5">互联网</td>
                  <td className="px-4 py-2.5 text-sky-700 dark:text-sky-300">信息传输</td>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">雅虎、谷歌、阿里巴巴、百度、腾讯</td>
                </tr>
                <tr className="bg-sky-50/40 dark:bg-sky-950/20">
                  <td className="px-4 py-2.5 font-semibold text-sky-900 dark:text-sky-200">第三次浪潮</td>
                  <td className="px-4 py-2.5 font-mono">2010 年前后</td>
                  <td className="px-4 py-2.5 font-medium">物联网、云计算和大数据</td>
                  <td className="px-4 py-2.5 font-semibold text-sky-700 dark:text-sky-300">信息爆炸</td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">Facebook、亚马逊、美团、今日头条、滴滴</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述大数据产生的三个阶段与三大技术支撑（教材原口径）"
            source="PPT S1 · 教材 Ch1 P6-P10"
            keywords={['运营式系统', '用户原创内容', '感知式系统', '存储容量增加', 'CPU 能力提升', '网络带宽增加']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`三个阶段：运营式系统阶段 → 用户原创内容（Web 2.0）阶段 → 感知式系统（IoT）阶段。\n三大技术支撑：①存储设备容量不断增加；②CPU 处理能力大幅提升；③网络带宽不断增加。`}
            fullAnswer={`1. 数据产生方式的三个变革阶段：\n（1）运营式系统阶段：企业业务系统主动记录数据（如银行交易、ERP、超市收银）。\n（2）用户原创内容阶段（UGC）：Web 2.0 兴起，网民通过微博、论坛、博客主动产生海量内容。\n（3）感知式系统阶段：物联网与各类传感器普及，设备自动、持续地采集环境与运行数据。\n\n2. 大数据背后的三大技术支撑（林子雨第 3 版原话）：\n（1）存储设备容量不断增加（且单位存储成本大幅下降）；\n（2）CPU 处理能力大幅提升；\n（3）网络带宽不断增加。`}
          />
          <AnswerCopyCard
            question="简述大数据 4V 特征与应用四大层面关键技术"
            source="PPT S1 · 教材 Ch1 P41 / §1.4.2"
            keywords={['Volume 大', 'Velocity 快', 'Variety 多', 'Value 密度低', '采集预处理', '存储管理', '分析挖掘可视化', '安全与隐私保护']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`4V：Volume(数据量大)、Velocity(处理速度快)、Variety(数据类型多)、Value(价值密度低但总价值高)。\n四大层面：①数据采集与预处理 ②数据存储与管理 ③数据分析、挖掘与可视化 ④数据安全和隐私保护。`}
            fullAnswer={`一、大数据 4V 特征：\n1. 数据量大（Volume）：规模跃升至 PB/EB/ZB 级；\n2. 处理速度快（Velocity）：“1 秒定律”，需快速响应；\n3. 数据类型多（Variety）：涵盖结构化、半结构化与大量非结构化数据；\n4. 价值密度低（Value）：海量噪声中有效信息稀少，但提纯后总价值巨大。\n\n二、大数据应用四大层面关键技术（教材 §1.4.2）：\n1. 数据采集与预处理（Flume、Sqoop、清洗去重）；\n2. 数据存储与管理（HDFS、HBase、NoSQL、Hive）；\n3. 数据分析、挖掘与可视化（MapReduce、Spark、Storm、机器学习、BI）；\n4. 数据安全和隐私保护（访问控制、加密脱敏、隐私保护算法）。`}
          />
          <AnswerCopyCard
            question="简述大数据四大计算模式及其适用场景"
            source="PPT S1 · 教材 Ch1 P25"
            keywords={['批处理', '流计算', '图计算', '查询分析']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`①批处理计算（静态大规模历史数据，MapReduce/Spark）；②流计算（实时无界流，Storm/Spark Streaming/Flink）；③图计算（节点边关联遍历，Pregel/GraphX）；④查询分析计算（海量交互 SQL，Dremel/Hive/Impala）。`}
            fullAnswer={`1. 批处理计算：面向大规模静态历史数据，采用“先存储后计算”，代表框架 MapReduce、Spark。\n2. 流计算：面向实时持续到达的数据流，采用“边来边算”实现毫秒~秒级低延迟，代表框架 Storm、Spark Streaming、Flink。\n3. 图计算：面向社交网络、网页链接等大规模图结构数据做多轮迭代遍历，代表框架 Pregel、GraphX。\n4. 查询分析计算：面向海量数据集提供秒级交互式即席查询与 OLAP 分析，代表系统 Dremel、Hive、Impala。`}
          />
          <AnswerCopyCard
            question="简述云计算与物联网的概念及二者之间的关系"
            source="PPT S1 · 教材 Ch1 P27-P38"
            keywords={['IaaS/PaaS/SaaS', '公有/私有/混合云', '感知/网络/处理/应用层', '数据来源', '算力存储支撑']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`云计算按需提供共享算力与存储资源（IaaS/PaaS/SaaS）；物联网通过传感器把万物连入互联网（感知/网络/处理/应用四层）。\n关系：物联网是云计算的重要数据来源与应用出口；云计算为物联网提供弹性海量存储与并行计算支撑。`}
            fullAnswer={`1. 云计算：通过网络按需提供可伸缩、可计量的共享计算与存储资源池，含三种服务模式（IaaS/PaaS/SaaS）和三种部署模式（公有云/私有云/混合云）。\n2. 物联网：通过 RFID、传感器等信息传感设备按约定协议将物品与互联网连接，实现智能化识别与管理，自底向上分为感知层、网络层、处理层、应用层。\n3. 二者关系：\n（1）云计算为物联网提供底层海量存储与并行计算支撑；\n（2）物联网为云计算提供源源不断的海量数据与落地应用场景。`}
          />
        </div>
      </section>

      {/* 随堂刷题闭环 */}
      <ChapterQuizCard
        chapterId="ch01"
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
            title="从 4V 到“湖仓一体（Lakehouse）”"
            body={
              <>
                教材里把 HDFS、Hive、HBase 分开讲；现代工业界为了减少数据来回拷贝，普遍采用{' '}
                <strong>对象存储（S3/OSS）+ 开放表格式（Iceberg / Delta Lake / Hudi）</strong>{' '}
                构建湖仓一体，兼顾数据湖的低成本与数据仓库的事务/SQL 能力。
              </>
            }
            designPrinciple="把“元数据版本”抽象成不可变的 Snapshot（快照）指针树：每次写入只追加新文件和新 Manifest 清单，再原子切换快照指针，从而在廉价对象存储上零拷贝实现 ACID、时间旅行和并发读隔离。"
            source={{
              repo: 'apache/iceberg',
              commit: '06b44ea4e290e3a109ebafeee6c2daa5b6c6d8d9',
              path: 'api/src/main/java/org/apache/iceberg/Snapshot.java',
              lines: 'L170-L181',
              snippet: `   * @return the location of the manifest list for this Snapshot
   */
  String manifestListLocation();

  /**
   * Return the location of this snapshot's root manifest, or null if it has no root manifest.
   *
   * @return the location of the root manifest for this snapshot
   */
  default String rootManifestLocation() {
    return null;
  }`,
              note: 'Snapshot 通过 manifestListLocation() 定位该版本的全部数据文件清单。',
            }}
          />

          <IndustrialSourceCard
            title="从“批流割裂”到“流批一体（Flink）”"
            body={
              <>
                四大计算模式在考试中要分清，但在实际工程里团队讨厌维护两套代码（一套 Spark 跑批、一套 Storm 跑流）。
                因此现代框架如 <strong>Apache Flink</strong> 主打“批是流的特例”，用同一套引擎和 SQL 处理实时与离线数据。
              </>
            }
            designPrinciple="统一执行抽象：批处理只是“输入有界（Bounded）”的流。引擎通过同一个 RuntimeExecutionMode 开关按数据源是否有界自动切换调度与容错策略，业务代码无需重写。"
            source={{
              repo: 'apache/flink',
              commit: '73016c44d024cff4bed0016aa67827cbf1df8da9',
              path: 'flink-core-api/src/main/java/org/apache/flink/api/common/RuntimeExecutionMode.java',
              lines: 'L32-L55',
              snippet: `public enum RuntimeExecutionMode {
    STREAMING,
    BATCH,
    /**
     * Flink will set the execution mode to BATCH if all sources are
     * bounded, or STREAMING if there is at least one source which is
     * unbounded.
     */
    AUTOMATIC
}`,
              note: '摘录核心枚举项：注释原意即“全有界走批，含无界走流”。',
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
        <GlossaryCard items={GLOSSARY.ch01} chapterLabel="第 1 章" recallMode={recallMode} />
        <NotebookCard
          title="第 1 章考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            '4V 口诀：大（Volume）快（Velocity，1秒定律）多（Variety）稀（Value 价值密度低，但总价值高）。',
            '三次浪潮：1980 PC（信息处理）→ 1995 互联网（信息传输）→ 2010 物联网/云/大数据（信息爆炸）。',
            '三大技术支撑（教材原话）：存储设备容量增加、CPU 处理能力提升、网络带宽增加。',
            '数据产生三阶段：运营式系统 → 用户原创内容（Web 2.0）→ 感知式系统（IoT）。',
            '四大层面技术：采集预处理、存储管理、分析挖掘可视化、数据安全和隐私保护（别漏安全！）。',
            '四大计算模式：批处理、流计算、图计算、查询分析；云（骨架）+ 物联网（感官）+ 大数据（大脑）。',
          ]}
          nextChapter={{ route: 'ch03', label: '第 3 章 · HDFS' }}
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
        nextChapter={{ route: 'ch03', label: '第 3 章 · HDFS' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c1-1': <Ch01Q1Diagram />,
          'c1-2': <Ch01Q2Diagram />,
          'c1-3': <Ch01Q3Diagram />,
          'c1-4': <Ch01Q4Diagram />,
          'c1-5': <Ch01Q5Diagram />,
        }}
      />
    </div>
  );
};
