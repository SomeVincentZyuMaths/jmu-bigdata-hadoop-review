import React, { useState } from 'react';
import { Cloud, Cpu, Database, Gauge, Layers, Radio, Shuffle, Sparkles, TrendingDown } from 'lucide-react';

const FOUR_V = [
  {
    key: 'volume',
    en: 'Volume',
    zh: '数据量大',
    icon: Database,
    color: 'sky',
    metric: 'PB → ZB 级',
    desc: '单台服务器存不下，必须依靠分布式文件系统（如 HDFS）横跨成百上千台机器存储。',
    example: '电商平台每天产生数十亿条点击流与订单日志。',
  },
  {
    key: 'velocity',
    en: 'Velocity',
    zh: '处理速度快',
    icon: Gauge,
    color: 'amber',
    metric: '毫秒 ~ 秒级响应',
    desc: '“1秒定律”：价值随时间迅速衰减，要求实时采集与快速分析（批处理 + 流计算）。',
    example: '信用卡盗刷检测、双十一实时交易大屏。',
  },
  {
    key: 'variety',
    en: 'Variety',
    zh: '数据类型多',
    icon: Layers,
    color: 'indigo',
    metric: '结构 / 半结构 / 非结构',
    desc: '不再只是关系表里的规整数字，还包括 JSON/XML、图片、视频、音频、传感器文本。',
    example: '医院病历文本 + CT 影像 + 心电波形混合数据。',
  },
  {
    key: 'value',
    en: 'Value',
    zh: '价值密度低',
    icon: TrendingDown,
    color: 'emerald',
    metric: '高总价 · 低密度',
    desc: '易考避坑：不是“没有价值”，而是海量噪声中真正有用的信息占比极小（如 1 小时监控只有 1 秒异常）。',
    example: '从海量监控视频中提取关键车牌或异常行为帧。',
  },
] as const;

const TECH_LAYERS = [
  {
    layer: '第 4 层 · 数据应用 / 可视化层',
    items: '推荐系统、精准营销、智慧城市、商业智能（BI）看板',
    note: '把分析结果转化为决策价值',
  },
  {
    layer: '第 3 层 · 数据分析与计算层',
    items: 'MapReduce（批处理）、Spark（内存）、Storm/Flink（流计算）、机器学习',
    note: '解决“算得快、算得准”',
  },
  {
    layer: '第 2 层 · 数据存储与管理层',
    items: 'HDFS（分布式文件）、HBase / NoSQL（非关系型库）、数据仓库 Hive',
    note: '解决“存得下、不丢失”',
  },
  {
    layer: '第 1 层 · 数据采集与预处理层',
    items: 'Flume（日志采集）、Sqoop（库表导入）、Kafka（消息缓冲）、清洗去重',
    note: '解决“采得全、格式齐”',
  },
];

const COMPUTE_MODES = [
  {
    name: '批处理计算',
    latency: '分钟 ~ 小时级',
    tech: 'MapReduce、Spark Core',
    scene: '先存后算：针对大规模静态历史数据做全量离线统计（如月度报表、年度账单）。',
  },
  {
    name: '流计算',
    latency: '毫秒 ~ 秒级',
    tech: 'Storm、Spark Streaming、Flink',
    scene: '边来边算：数据持续不断涌入，要求低延迟实时响应（如风控预警、实时路况）。',
  },
  {
    name: '图计算',
    latency: '迭代式多轮遍历',
    tech: 'Pregel、GraphX',
    scene: '针对节点与边构成的图结构做关联分析（如社交关系发现、PageRank、反欺诈团伙）。',
  },
  {
    name: '查询分析计算',
    latency: '秒级交互式',
    tech: 'Hive、Impala、Presto / Dremel',
    scene: '面向海量数据的交互式 SQL 查询与报表分析，强调高吞吐与低查询等待。',
  },
];

export const BigDataOverviewLab: React.FC = () => {
  const [activeV, setActiveV] = useState<string>('volume');
  const [activeMode, setActiveMode] = useState<number>(0);

  const selectedV = FOUR_V.find((v) => v.key === activeV) ?? FOUR_V[0];

  return (
    <div className="space-y-6">
      {/* 4V 特征交互卡 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 1 · 点击卡片拆解大数据 4V 特征
          </h4>
          <span className="font-mono text-[11px] text-slate-500">必考选择 / 简答</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FOUR_V.map((v) => {
            const Icon = v.icon;
            const active = v.key === activeV;
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => setActiveV(v.key)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-sky-400 bg-sky-50 ring-1 ring-sky-300 dark:border-sky-600 dark:bg-sky-950/60 dark:ring-sky-700'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500'}`} />
                <div className="mt-2 font-mono text-xs font-bold text-slate-900 dark:text-white">
                  {v.en}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{v.zh}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-sky-700 dark:text-sky-300">
              {selectedV.en} · {selectedV.zh}
            </span>
            <span className="rounded-md bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
              {selectedV.metric}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedV.desc}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            <strong>典型例子：</strong>
            {selectedV.example}
          </p>
        </div>
      </div>

      {/* 四大层面技术栈 & 四大计算模式 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            大数据应用四大层面技术栈（自顶向下）
          </h4>
          <div className="space-y-2">
            {TECH_LAYERS.map((l) => (
              <div
                key={l.layer}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{l.layer}</span>
                  <span className="text-[11px] text-sky-600 dark:text-sky-400">{l.note}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{l.items}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            交互实验 2 · 大数据四大计算模式
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {COMPUTE_MODES.map((m, i) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setActiveMode(i)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  activeMode === i
                    ? 'border-indigo-400 bg-indigo-50 text-indigo-800 dark:border-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-indigo-50/60 p-4 dark:bg-indigo-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-indigo-900 dark:text-indigo-200">
                {COMPUTE_MODES[activeMode].name}
              </span>
              <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-indigo-700 dark:bg-slate-900 dark:text-indigo-300">
                延迟：{COMPUTE_MODES[activeMode].latency}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {COMPUTE_MODES[activeMode].scene}
            </p>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              <strong>代表框架：</strong>
              <span className="font-mono">{COMPUTE_MODES[activeMode].tech}</span>
            </p>
          </div>

          {/* 云计算 vs 物联网关系简图 */}
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 p-3 text-center text-xs dark:border-slate-700">
            <div className="flex-1">
              <Radio className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">物联网 IoT</div>
              <div className="text-[10px] text-slate-500">感知采集数据</div>
            </div>
            <Shuffle className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="flex-1">
              <Sparkles className="mx-auto h-4 w-4 text-amber-500" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">大数据</div>
              <div className="text-[10px] text-slate-500">挖掘数据价值</div>
            </div>
            <Shuffle className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="flex-1">
              <Cloud className="mx-auto h-4 w-4 text-sky-600 dark:text-sky-400" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">云计算</div>
              <div className="text-[10px] text-slate-500">提供弹性算力/存储</div>
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <Cpu className="h-3 w-3 shrink-0" />
            一句话关系：物联网是“感官”（来源），云计算是“心脏/骨架”（算力与平台），大数据是“大脑”（决策价值）。
          </p>
        </div>
      </div>
    </div>
  );
};
