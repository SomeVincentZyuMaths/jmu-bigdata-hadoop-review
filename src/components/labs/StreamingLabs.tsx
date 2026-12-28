import React, { useState } from 'react';
import { ArrowRight, Clock, Layers, Radio, Zap } from 'lucide-react';

export const StreamingLabs: React.FC = () => {
  const [framework, setFramework] = useState<'storm' | 'spark'>('storm');

  const PIPELINE = [
    { step: '1. 数据采集', desc: '日志、传感器、交易点击事件实时产生（Flume / 埋点 SDK）' },
    { step: '2. 消息队列缓冲', desc: '削峰填谷，防止流量暴涨冲垮计算引擎（Kafka / Pulsar）' },
    { step: '3. 实时流计算', desc: '内存窗口统计、过滤、告警（Storm / Spark Streaming / Flink）' },
    { step: '4. 结果输出/展示', desc: '写入 Redis/HBase/ES 或实时大屏与风控拦截系统' },
  ];

  return (
    <div className="space-y-6">
      {/* 实验 1：流计算一般处理流程 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex items-center gap-2">
          <Radio className="h-4 w-4 text-emerald-600" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            流计算一般处理流程（考试必画/必写 4 步）
          </h4>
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
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 实验 2：Storm（纯流）vs Spark Streaming（微批）切换对比 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互对比 · 两大经典流计算框架（Storm vs Spark Streaming）
          </h4>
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
              Storm（逐条纯流）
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
              Spark Streaming（微批）
            </button>
          </div>
        </div>

        {framework === 'storm' ? (
          <div className="grid gap-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4 text-xs sm:grid-cols-2 dark:border-amber-900/60 dark:bg-amber-950/20">
            <div>
              <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                <Zap className="h-4 w-4" />
                处理模型：真正的一条条实时处理（Tuple）
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                数据像水流一样每到达一条 Tuple 就立刻经过 <strong>Spout（喷口/源）→ Bolt（螺栓/算子）</strong> 处理。
                作业称为 <strong>Topology（拓扑）</strong>，提交后常驻集群持续运行。
              </p>
            </div>
            <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
              <div><strong>延迟：</strong>极低（毫秒级）</div>
              <div><strong>吞吐量：</strong>相对较低（逐条处理调度开销大）</div>
              <div><strong>容错语义：</strong>原生 At-least-once（ACKer 机制）</div>
              <div><strong>适用：</strong>实时风控拦截、点击告警、极端低延迟</div>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 rounded-xl border border-sky-200 bg-sky-50/40 p-4 text-xs sm:grid-cols-2 dark:border-sky-900/60 dark:bg-sky-950/20">
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sky-800 dark:text-sky-300">
                <Layers className="h-4 w-4" />
                处理模型：微批处理（Mini-batch / DStream）
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                把连续不断的数据流按固定小时间片（如 1 秒）切成一小批一小批的 <strong>RDD</strong>，
                再交给 Spark Core 引擎高速批处理，核心抽象叫 <strong>DStream（离散流）</strong>。
              </p>
            </div>
            <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
              <div><strong>延迟：</strong>较低（百毫秒 ~ 秒级）</div>
              <div><strong>吞吐量：</strong>极高（复用 Spark 批处理内存优势）</div>
              <div><strong>容错语义：</strong>天然支持 Exactly-once 思路（RDD 血缘）</div>
              <div><strong>适用：</strong>实时报表大屏、统一批流技术栈</div>
            </div>
          </div>
        )}

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>
            一句话记忆：<strong>Storm 像一条一条过安检（毫秒级纯流）</strong>；<strong>Spark Streaming 像凑满 1 秒一筐一起过（高吞吐微批）</strong>。
          </span>
        </div>
      </div>
    </div>
  );
};
