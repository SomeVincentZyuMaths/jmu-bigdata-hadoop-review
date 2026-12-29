import React, { useState } from 'react';
import { Cloud, Cpu, Database, Gauge, Layers, Radio, ShieldCheck, Shuffle, Sparkles, TrendingDown } from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

const FOUR_V = [
  {
    key: 'volume',
    en: 'Volume',
    zh: '数据量大',
    icon: Database,
    metric: 'PB → ZB → YB',
    desc: '单台服务器存不下，必须依靠分布式文件系统（如 HDFS）横跨成百上千台机器存储。',
    example: '存储单位阶梯（每级 ×1024）：B → KB → MB → GB → TB → PB → EB → ZB → YB。',
  },
  {
    key: 'velocity',
    en: 'Velocity',
    zh: '处理速度快',
    icon: Gauge,
    metric: '1 秒定律',
    desc: '数据的商业价值随时间迅速衰减，要求实时采集与快速响应（批处理 + 流计算协同）。',
    example: '信用卡盗刷毫秒级拦截、双十一实时成交大屏。',
  },
  {
    key: 'variety',
    en: 'Variety',
    zh: '数据类型多',
    icon: Layers,
    metric: '结构 / 半结构 / 非结构',
    desc: '约 80% 以上是非结构化数据：除关系表外，还涵盖 JSON/XML、视频、音频、图像、日志文本。',
    example: '医院病历文本 + CT 医学影像 + 心电波形传感器混合数据。',
  },
  {
    key: 'value',
    en: 'Value',
    zh: '价值密度低',
    icon: TrendingDown,
    metric: '低密度 · 高总价',
    desc: '易考避坑：绝不是“没有价值”！而是海量噪声中有效信息占比极小，提纯后总价值巨大。',
    example: '连续 1 小时的道路监控视频中，真正记录违法瞬间的可能只有 1 秒。',
  },
] as const;

const TECH_LAYERS = [
  {
    layer: '层面 1 · 数据采集与预处理',
    items: 'Flume（日志采集）、Sqoop（库表导入）、Kafka（缓冲）、数据清洗/脱敏/去重',
    note: '解决“采得全、洗得净”',
  },
  {
    layer: '层面 2 · 数据存储与管理',
    items: 'HDFS（分布式文件）、HBase / NoSQL（非关系型库）、Hive 数据仓库',
    note: '解决“存得下、不丢失”',
  },
  {
    layer: '层面 3 · 数据分析、挖掘与可视化',
    items: 'MapReduce / Spark / Storm / Flink 计算、机器学习挖掘、BI 可视化展现',
    note: '解决“算得快、看得懂”',
  },
  {
    layer: '层面 4 · 数据安全和隐私保护（教材必考！）',
    items: '访问控制、脱敏加密、隐私保护算法（如差分隐私）、合规审计',
    note: '林子雨 §1.4.2 独立核心层面',
  },
];

const COMPUTE_MODES = [
  {
    name: '批处理计算',
    dataFeature: '大规模静态历史数据',
    latency: '分钟 ~ 小时级',
    tech: 'MapReduce、Spark Core',
    scene: '先存后算：离线报表、年度账单、全量数仓统计',
  },
  {
    name: '流计算',
    dataFeature: '实时持续到达的无界流',
    latency: '毫秒 ~ 秒级',
    tech: 'Storm、Spark Streaming、Flink',
    scene: '边来边算：金融风控、实时监控告警、交通路况',
  },
  {
    name: '图计算',
    dataFeature: '大规模节点与边关联图',
    latency: '多轮迭代遍历',
    tech: 'Pregel、GraphX、Giraph',
    scene: '社交好友推荐、PageRank、反欺诈团伙发现',
  },
  {
    name: '查询分析计算',
    dataFeature: '海量结构/半结构化数据',
    latency: '秒级交互响应',
    tech: 'Dremel、Hive、Impala、Cassandra',
    scene: '交互式即席 SQL 查询与多维联机分析（OLAP）',
  },
];

export const BigDataOverviewLab: React.FC = () => {
  const [activeV, setActiveV] = useState<string>('volume');
  const selectedV = FOUR_V.find((v) => v.key === activeV) ?? FOUR_V[0];

  return (
    <div className="space-y-6">
      {/* 4V 特征交互卡 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            考点拆解 1 · 大数据 4V 特征与存储单位阶梯
          </h4>
          <SourceBadge source="PPT S1 · 教材 Ch1 P41" />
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
            <strong>记忆实例：</strong>
            {selectedV.example}
          </p>
        </div>
      </div>

      {/* 四大层面（含数据安全隐私） + 云计算/物联网分层 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              大数据应用四大层面关键技术
            </h4>
            <SourceBadge source="PPT S1 · 教材 §1.4.2" />
          </div>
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
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              云计算、物联网分层架构与三者关系
            </h4>
            <SourceBadge source="PPT S1 · 教材 Ch1 P27-P38" />
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/60 dark:bg-sky-950/30">
              <div className="font-bold text-sky-800 dark:text-sky-300">云计算（Cloud Computing）</div>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                <strong>三大服务模式：</strong>IaaS（基础设施）、PaaS（平台）、SaaS（软件）。
                <br />
                <strong>三大部署模式：</strong>公有云、私有云、混合云（核心支撑：虚拟化、分布式存储与计算）。
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="font-bold text-emerald-800 dark:text-emerald-300">物联网（IoT）四层架构</div>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                <strong>感知层</strong>（RFID、传感器、二维码）→ <strong>网络层</strong>（互联网/5G）→{' '}
                <strong>处理层</strong>（云计算/大数据）→ <strong>应用层</strong>（智能交通/智慧医疗）。
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 p-3 text-center text-xs dark:border-slate-700">
            <div className="flex-1">
              <Radio className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">物联网 IoT</div>
              <div className="text-[10px] text-slate-500">感官：采集传输</div>
            </div>
            <Shuffle className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="flex-1">
              <Sparkles className="mx-auto h-4 w-4 text-amber-500" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">大数据</div>
              <div className="text-[10px] text-slate-500">大脑：挖掘价值</div>
            </div>
            <Shuffle className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="flex-1">
              <Cloud className="mx-auto h-4 w-4 text-sky-600 dark:text-sky-400" />
              <div className="mt-1 font-semibold text-slate-800 dark:text-slate-200">云计算</div>
              <div className="text-[10px] text-slate-500">骨架：弹性算力</div>
            </div>
          </div>
          <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <Cpu className="h-3 w-3 shrink-0" />
            关系总结：云计算为物联网提供底层海量存储与算力，物联网是云计算最重要的数据来源与应用出口。
          </p>
        </div>
      </div>

      {/* 四大计算模式横向对比总表 */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            四大计算模式横向对比总表（一眼分清选择/简答题）
          </h4>
          <SourceBadge source="PPT S1 · 教材 Ch1 P25 表 1-2" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-semibold">计算模式</th>
                <th className="px-4 py-2.5 font-semibold">处理对象</th>
                <th className="px-4 py-2.5 font-semibold">响应时效</th>
                <th className="px-4 py-2.5 font-semibold">代表产品/框架</th>
                <th className="px-4 py-2.5 font-semibold">典型场景</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPUTE_MODES.map((m) => (
                <tr key={m.name}>
                  <td className="px-4 py-2.5 font-bold text-sky-700 dark:text-sky-300">{m.name}</td>
                  <td className="px-4 py-2.5">{m.dataFeature}</td>
                  <td className="px-4 py-2.5 font-mono">{m.latency}</td>
                  <td className="px-4 py-2.5 font-mono text-indigo-700 dark:text-indigo-300">{m.tech}</td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{m.scene}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
