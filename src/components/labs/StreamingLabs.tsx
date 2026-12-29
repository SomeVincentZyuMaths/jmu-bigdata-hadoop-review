import React, { useState } from 'react';
import { ArrowRight, Clock, Layers, Radio, Send, Zap } from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

export const StreamingLabs: React.FC = () => {
  const [framework, setFramework] = useState<'storm' | 'spark'>('storm');
  const [batchSize, setBatchSize] = useState<number>(3);
  const [eventsSent, setEventsSent] = useState<number>(5);

  const stormProcessed = eventsSent;
  const sparkBatches = Math.floor(eventsSent / batchSize);
  const sparkPending = eventsSent % batchSize;

  const PIPELINE = [
    { step: '1. 数据实时采集', stage: '教材阶段 1', desc: '日志、传感器、交易点击事件实时产生（Flume / 埋点 SDK）' },
    { step: '2. 消息队列缓冲', stage: '工程削峰', desc: 'Kafka / Pulsar 削峰填谷，防止流量突增压垮后端引擎' },
    { step: '3. 数据实时计算', stage: '教材阶段 2', desc: 'Storm / Spark Streaming / Flink 内存窗口统计、过滤、告警' },
    { step: '4. 实时查询服务', stage: '教材阶段 3', desc: '写入 Redis/HBase/ES 供实时大屏展示与毫秒级风控拦截' },
  ];

  return (
    <div className="space-y-6">
      {/* 流计算一般流程（兼顾教材 3 阶段与工程 4 步） */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-emerald-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              流计算一般处理流程（教材 3 阶段口径 + 工程 Kafka 缓冲）
            </h4>
          </div>
          <SourceBadge source="PPT S7 · 教材 Ch11 P12-P14" />
        </div>

        <div className="grid gap-2 sm:grid-cols-4">
          {PIPELINE.map((p, i) => (
            <div
              key={p.step}
              className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-300">
                <span>{p.step}</span>
                {i < 3 && <ArrowRight className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />}
              </div>
              <span className="mt-1 inline-block rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {p.stage}
              </span>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 真·交互实验：Storm 纯流 vs Spark Streaming 微批实时事件模拟器 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 · 纯流（Storm）vs 微批（Spark Streaming）事件流双轨模拟
            </h4>
            <SourceBadge source="PPT S7 · 教材 Ch11 P24-P44" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEventsSent((n) => n + 1)}
              className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700"
            >
              <Send className="h-3.5 w-3.5" />
              发射 1 条事件 (总计 {eventsSent})
            </button>
            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-slate-900">
              <span>时间窗 Δt（约收事件）：</span>
              {([
                [2, '1s (~2条)'],
                [3, '2s (~3条)'],
                [4, '3s (~4条)'],
              ] as const).map(([sz, lbl]) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setBatchSize(sz)}
                  className={`rounded px-1.5 py-0.5 font-mono font-bold ${
                    batchSize === sz
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setEventsSent(0)}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              清零
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
            <div className="flex items-center justify-between font-bold text-amber-800 dark:text-amber-300">
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4" />
                Apache Storm（逐条纯流）
              </span>
              <span className="font-mono text-[11px]">已立即处理 {stormProcessed} 条 · 积压 0</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {Array.from({ length: Math.min(stormProcessed, 16) }, (_, i) => (
                <span
                  key={i}
                  className="rounded-full bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                >
                  T{i + 1}
                </span>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] text-slate-600 dark:text-slate-300">
              每到达 1 条 Tuple 立刻穿过 <strong>Spout → Bolt</strong>，延迟 <strong>ms 级</strong>，零攒批等待！
            </p>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
            <div className="flex items-center justify-between font-bold text-sky-800 dark:text-sky-300">
              <span className="flex items-center gap-1.5">
                <Layers className="h-4 w-4" />
                Spark Streaming（微批 DStream）
              </span>
              <span className="font-mono text-[11px]">
                已发 {sparkBatches} 批 RDD · 窗内等待 {sparkPending}/{batchSize}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {Array.from({ length: Math.min(sparkBatches, 6) }, (_, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-sky-400 bg-sky-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                >
                  RDD#{i + 1} ({batchSize}条)
                </span>
              ))}
              {sparkPending > 0 && (
                <span className="rounded-lg border border-dashed border-sky-400 bg-white px-2 py-0.5 font-mono text-[10px] text-sky-700 dark:bg-slate-900 dark:text-sky-300">
                  攒批中 {sparkPending}/{batchSize}...
                </span>
              )}
            </div>
            <p className="mt-2.5 text-[11px] text-slate-600 dark:text-slate-300">
              按固定时间片攒满一小批再整批交 Spark Core 处理：延迟略高（百 ms~秒级），但<strong>吞吐量极高</strong>！
            </p>
          </div>
        </div>

        {/* Storm 架构 & Spark Streaming 窗口机制详情切换 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            深度考点切换（体系架构 & 窗口机制）：
          </span>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setFramework('storm')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                framework === 'storm'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Storm 体系架构
            </button>
            <button
              type="button"
              onClick={() => setFramework('spark')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                framework === 'spark'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Spark Streaming 窗口与容错
            </button>
          </div>
        </div>

        {framework === 'storm' ? (
          <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
            <strong>Storm 主从集群架构（必考角色对应）：</strong>
            <br />• <strong>Nimbus（主节点）：</strong>类似 Hadoop JobTracker，负责分发代码、分配任务与监控故障；
            <br />• <strong>Supervisor（从节点）：</strong>监听分配给本机的任务，负责启停 <strong>Worker（JVM 进程）</strong> → 内部运行 <strong>Executor（线程）</strong> → 实例化 <strong>Task（Spout/Bolt）</strong>；
            <br />• <strong>ZooKeeper：</strong>协调 Nimbus 与 Supervisor 间的全部状态（所以 Nimbus 自身无状态、挂了重启不丢集群）；
            <br />• <strong>容错：</strong>通过 ACKer 异或树机制原生保障 At-least-once（结合 Trident 可实现 Exactly-once）。
          </div>
        ) : (
          <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
            <strong>Spark Streaming 滑动窗口机制（Window Operations）：</strong>
            <br />• <strong>窗口长度（Window Duration）：</strong>每次计算覆盖多长时间的历史微批（如过去 30 秒）；
            <br />• <strong>滑动间隔（Slide Duration）：</strong>每隔多久触发一次窗口计算（如每 10 秒滑一次；两者必须都是 Batch Interval 的整数倍）；
            <br />• <strong>严谨容错口径：</strong>RDD 血缘提供计算层容错，但要实现<strong>端到端（End-to-End）Exactly-once</strong>，必须同时满足：可重放数据源（如 Kafka Direct）+ Checkpoint + 幂等/事务型外部输出！
          </div>
        )}

        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>
            一句话记忆：<strong>Storm 像一条条过安检（毫秒纯流）</strong>；<strong>Spark Streaming 像凑满一小筐一起过（高吞吐微批）</strong>。
          </span>
        </div>
      </div>
    </div>
  );
};
