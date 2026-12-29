import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Flame,
  Plus,
  Server,
  ServerCrash,
  Sparkles,
  Trash2,
} from 'lucide-react';

export const NosqlCloudGuide: React.FC = () => {
  const [peak, setPeak] = useState(false);
  const [deadIdx, setDeadIdx] = useState<number | null>(null);

  const nodeCount = peak ? 5 : 3;
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    id: i + 1,
    name: `超开云机 #0${i + 1}`,
    host: `物理母机 ${(i % 3) + 1}`,
    spec: '2C2G · ¥25/月',
    dead: deadIdx === i,
  }));

  const handleTogglePeak = () => {
    setPeak((v) => !v);
    setDeadIdx(null);
  };

  const handleToggleCrash = () => {
    setDeadIdx((curr) => (curr === null ? 1 : null));
  };

  return (
    <div className="no-print space-y-3 rounded-2xl border border-sky-200/90 bg-sky-50/45 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Cloud className="h-3 w-3" />
            超开云机直觉
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            拿你常买的「B 端按月超开云服务器」，秒懂 NoSQL 与云计算融合
          </span>
        </div>
      </div>

      {/* 三大特征一一对应 */}
      <div className="grid gap-2 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-sky-200/80 bg-white/90 p-2.5 dark:border-sky-900/50 dark:bg-slate-950/60">
          <div className="font-bold text-sky-800 dark:text-sky-300">① 多租户</div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            一台物理大母机切成几十台小 VPS“合租”，彼此隔离。<strong>“超开”就是把多租户共享压榨到极致</strong>。
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200/80 bg-white/90 p-2.5 dark:border-indigo-900/50 dark:bg-slate-950/60">
          <div className="font-bold text-indigo-800 dark:text-indigo-300">② 廉价集群</div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            单台几十块很便宜，但可能受邻居抢 CPU 抖动重启；胜在便宜到能<strong>一口气开好几台凑集群</strong>。
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200/80 bg-white/90 p-2.5 dark:border-emerald-900/50 dark:bg-slate-950/60">
          <div className="font-bold text-emerald-800 dark:text-emerald-300">③ 弹性伸缩</div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            按月/按需租用：活动月多开几台顶住，淡季直接退掉不续费，<strong>不用买真机吃灰</strong>。
          </p>
        </div>
      </div>

      {/* 交互模拟器：弹性扩缩容 + 超开机抽风容错 */}
      <div className="rounded-xl border border-white bg-white/90 p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            动手试一试：NoSQL 集群 vs 传统单机 MySQL（当前月租：
            <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
              ¥{nodeCount * 25}/月 · {nodeCount} 台
            </span>
            ）
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePeak}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                peak
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200'
              }`}
            >
              {peak ? <Trash2 className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              {peak ? '淡季缩容：退租 2 台' : '活动高峰：再开 2 台'}
            </button>
            <button
              type="button"
              onClick={handleToggleCrash}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                deadIdx !== null
                  ? 'bg-slate-700 text-white hover:bg-slate-800'
                  : 'border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
              }`}
            >
              <Flame className="h-3 w-3" />
              {deadIdx !== null ? '恢复 #02 云机' : '模拟 #02 被邻居卡爆重启'}
            </button>
          </div>
        </div>

        {/* 节点网格 */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {nodes.map((n) => (
            <div
              key={n.id}
              className={`rounded-xl border p-2.5 text-center transition-all duration-300 ${
                n.dead
                  ? 'border-rose-400 bg-rose-50/90 dark:border-rose-700 dark:bg-rose-950/45'
                  : 'border-emerald-200 bg-emerald-50/55 dark:border-emerald-900/60 dark:bg-emerald-950/25'
              }`}
            >
              <div className="flex justify-center">
                {n.dead ? (
                  <ServerCrash className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                ) : (
                  <Server className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                )}
              </div>
              <div className="mt-1 text-[11px] font-bold text-slate-900 dark:text-white">
                {n.name}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{n.host}</div>
              <div
                className={`mt-1 text-[10px] font-semibold ${
                  n.dead
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {n.dead ? '重启离线中…' : n.spec}
              </div>
            </div>
          ))}
        </div>

        {/* 实时对比结果 */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2 text-[11px]">
          <div className="flex items-start gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/60 px-3 py-2 text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <div>
              <strong>NoSQL 集群（多副本 + 水平分片）：</strong>
              {deadIdx !== null
                ? '#02 挂了，但其他母机上的副本立刻顶上，业务完全不掉线！'
                : peak
                  ? '新加的 2 台 ¥25 小机直接摊开分片扛流量，淡季随时退租省钱。'
                  : '分散在多台便宜超开机上稳定服务，高容错且按需扩缩。'}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-rose-200/80 bg-rose-50/60 px-3 py-2 text-rose-950 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
            <div>
              <strong>传统单机 MySQL（纵向扩展）：</strong>
              {deadIdx !== null
                ? '单机一重启，整个网站/Bot 直接报错 502 罢工！'
                : peak
                  ? '多买 2 台 ¥25 小机根本拼不进单机表里，只能花大钱升配顶配独享机。'
                  : '平时够用，但遇高峰难横扩、遇单机重启就停服。'}
            </div>
          </div>
        </div>
      </div>

      {/* 工程避坑 + 卷面一句话 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-amber-50/60 px-3 py-2 text-[11px] leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
        <span>
          <strong className="inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-600" />
            真实避坑：
          </strong>
          在超开云机上搭多副本时，记得<strong>分散买在不同物理母机/可用区</strong>，不然母机一断电 3 台“合租”小机一起全灭！
        </span>
      </div>
    </div>
  );
};

export const PallasBotRealCaseCard: React.FC = () => (
  <div className="no-print rounded-2xl border border-indigo-200/90 bg-indigo-50/45 p-4 text-xs dark:border-indigo-900/60 dark:bg-indigo-950/20">
    <div className="flex flex-wrap items-center gap-2">
      <span className="rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
        真实案例
      </span>
      <span className="font-bold text-slate-900 dark:text-white">
        开源 QQ 机器人 PallasBot 怎么混搭文档库、键值库和关系库？
      </span>
    </div>
    <div className="mt-2.5 grid gap-2 sm:grid-cols-3 text-[11px] leading-relaxed">
      <div className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="font-bold text-emerald-700 dark:text-emerald-300">MongoDB（文档库 · 旧版主库）</div>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          群聊消息/AI 记忆/插件配置字段千变万化，JSON/BSON 直接整包存，<strong>Schema-free 早期迭代飞快</strong>（4.0 源码仍留兼容开关）。
        </p>
      </div>
      <div className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="font-bold text-rose-700 dark:text-rose-300">Redis（键值库 · 至今在用）</div>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          纯内存 <code>O(1)</code>，作为 Bot 与 AI 媒体服务（翻唱/语音）的<strong>超快缓存与任务传菜窗口</strong>。
        </p>
      </div>
      <div className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="font-bold text-sky-700 dark:text-sky-300">PostgreSQL（关系库 · 4.0 默认）</div>
        <p className="mt-1 text-slate-600 dark:text-slate-300">
          项目长大后迁回 PG，借力严谨的 <strong>ACID 事务、复杂 SQL 关联和 JSONB</strong>（恰好印证“多模互补”）。
        </p>
      </div>
    </div>
  </div>
);
