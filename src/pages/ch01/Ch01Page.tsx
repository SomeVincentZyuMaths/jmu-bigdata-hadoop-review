import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { BigDataOverviewLab } from '../../components/labs/BigDataOverviewLab';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch01PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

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
    topic: '三大技术支撑',
    analogy: '仓库够大 + 货车够快 + 手机够多',
    exam: '存储成本大幅下降、计算能力大幅提升、网络带宽与终端普及（移动互联网/物联网）',
    industry: '云原生对象存储（S3/OSS）、GPU/TPU 异构算力、5G/光纤高速互联',
  },
  {
    topic: '云计算 vs 物联网',
    analogy: '云计算是超级中央厨房，物联网是遍布全城的食材采集器',
    exam: '云计算为物联网提供海量存储与并行计算能力；物联网是云计算的重要应用需求与数据来源',
    industry: '演进为“端-边-云协同”：边缘计算先过滤实时数据，云端做全局训练与归档',
  },
];

export const Ch01Page: React.FC<Ch01PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 1 章"
        title="大数据概论、云计算与物联网"
        subtitle="对应 PPT 第 1 页全部复习要点：信息爆炸、三大技术支撑、数据产生方式变革、4V 特征、四大层面技术、四大计算模式、云计算与物联网关系。"
        analogyTitle="把大数据想象成“全城奶茶店的超级中央厨房”"
        analogyBody="以前每家小店就一个本子记账（传统数据库）；现在全国几千家店每秒都在下单、传评价、传监控视频（信息爆炸 + 物联网采集）。单个小本子根本装不下，于是需要租用弹性大仓库和大算力（云计算），再用一套流水线从海量数据里算出“明天哪款奶茶最火”（大数据）。"
        onBackHub={onBackHub}
      />

      {/* 01 想应试看这里 */}
      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
          <span className="text-xs text-slate-500">紧扣教材采分点 · 交互拆解</span>
        </div>

        <BigDataOverviewLab />

        {/* 教材原版表 1-1：三次信息化浪潮 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="border-b border-slate-100 px-5 py-3 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              教材表 1-1 · 三次信息化浪潮（常考填空 / 简答）
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              IT 领域约每隔十五年迎来一次重大变革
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
            question="简述大数据产生的三个阶段与三大技术支撑"
            shortAnswer={`三个阶段：运营式系统阶段 → 用户原创内容阶段 → 感知式系统阶段。\n三大技术支撑：存储成本下降、计算能力提升、网络与终端（移动/物联网）普及。`}
            fullAnswer={`1. 数据产生方式的三个变革阶段：\n（1）运营式系统阶段：企业业务系统主动记录数据（如银行交易、ERP）。\n（2）用户原创内容阶段：Web 2.0 兴起，用户通过微博、论坛、博客主动产生内容。\n（3）感知式系统阶段：物联网与传感器普及，设备自动、持续地采集环境与状态数据。\n\n2. 大数据背后的三大技术支撑：\n（1）数据存储技术进步，存储成本大幅降低；\n（2）CPU 与分布式并行计算能力大幅提升；\n（3）网络带宽提高及智能终端、传感器大规模普及。`}
          />
          <AnswerCopyCard
            question="简述云计算与物联网的关系"
            shortAnswer={`物联网负责海量数据的感知与传输，是云计算的数据来源与重要应用场景；云计算提供弹性、低成本的海量存储与并行计算能力，支撑物联网的数据处理。`}
            fullAnswer={`云计算是通过网络按需提供可伸缩、可计量的共享计算与存储资源池（IaaS/PaaS/SaaS）；物联网是通过射频识别、传感器等设备将物品与互联网连接，实现智能化识别与管理。\n\n二者相辅相成：\n（1）云计算为物联网提供“基础设施支撑”：解决物联网海量终端数据的存储、管理与分析瓶颈；\n（2）物联网为云计算提供“数据来源与应用出口”：将云端算力延伸到交通、医疗、工业等真实物理场景。`}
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
        <GlossaryCard items={GLOSSARY.ch01} chapterLabel="第 1 章" />
        <NotebookCard
          title="第 1 章考前 1 分钟速背清单"
          bullets={[
            '4V 口诀：大（Volume）快（Velocity）多（Variety）稀（Value 价值密度低，但总价值高）。',
            '数据产生三阶段：运营式系统 → 用户原创内容（Web 2.0）→ 感知式系统（IoT）。',
            '四大层面技术栈：采集预处理 → 存储管理 → 计算分析 → 应用可视化。',
            '四大计算模式：批处理（离线静态）、流计算（实时低延迟）、图计算（关系遍历）、查询分析（交互 SQL）。',
            '云与物联网：物联网采数据（感官），云计算供算力与存储（骨架），大数据挖价值（大脑）。',
          ]}
          nextHint="第 3 章 · HDFS（块存储、3 副本机架放置、SNN 检查点合并与三种故障恢复）"
        />
      </section>
    </div>
  );
};
