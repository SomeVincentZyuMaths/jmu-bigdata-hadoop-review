import React, { useState } from 'react';
import {
  ArrowRight,
  Columns,
  HardDrive,
  MapPin,
  Rows3,
  Scale,
  Sparkles,
} from 'lucide-react';

const Box: React.FC<{
  badge: string;
  title: string;
  tone?: 'sky' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'purple';
  children: React.ReactNode;
}> = ({ badge, title, tone = 'sky', children }) => {
  const styles = {
    sky: 'border-sky-200/90 bg-sky-50/45 dark:border-sky-900/60 dark:bg-sky-950/20',
    indigo: 'border-indigo-200/90 bg-indigo-50/45 dark:border-indigo-900/60 dark:bg-indigo-950/20',
    emerald: 'border-emerald-200/90 bg-emerald-50/45 dark:border-emerald-900/60 dark:bg-emerald-950/20',
    amber: 'border-amber-200/90 bg-amber-50/45 dark:border-amber-900/60 dark:bg-amber-950/20',
    rose: 'border-rose-200/90 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20',
    purple: 'border-purple-200/90 bg-purple-50/45 dark:border-purple-900/60 dark:bg-purple-950/20',
  }[tone];
  const pill = {
    sky: 'bg-sky-600',
    indigo: 'bg-indigo-600',
    emerald: 'bg-emerald-600',
    amber: 'bg-amber-600',
    rose: 'bg-rose-600',
    purple: 'bg-purple-600',
  }[tone];
  return (
    <div className={`no-print space-y-2.5 rounded-2xl border p-4 ${styles}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold text-white ${pill}`}>
          <Sparkles className="h-3 w-3" />
          {badge}
        </span>
        <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">{title}</span>
      </div>
      {children}
    </div>
  );
};

/* =========================== 第 4 章补齐（Q2, Q3, Q4） =========================== */

export const Ch04Q2Diagram: React.FC = () => (
  <Box badge="Q2 坐标图" title="像寄快递填 4 级地址一样理解 HBase 四维数据坐标" tone="indigo">
    <div className="grid items-center gap-1.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] text-center font-mono text-[10px]">
      {[
        { k: 'RowKey', ex: '"2026001"', sub: '哪栋楼(字典序)' },
        { k: 'Column Family', ex: '"score"', sub: '几单元(建表定)' },
        { k: 'Qualifier', ex: '"bigdata"', sub: '几室(随时加)' },
        { k: 'Timestamp', ex: 't = 170002', sub: '哪天(64位降序)' },
        { k: 'Cell 值', ex: '"95" (byte[])', sub: '包裹内容' },
      ].map((c, i) => (
        <React.Fragment key={c.k}>
          <div className={`rounded-xl border p-2 ${i === 4 ? 'border-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40' : 'border-white bg-white/90 dark:border-slate-800 dark:bg-slate-950/60'}`}>
            <div className="text-[9px] font-bold text-indigo-600 dark:text-indigo-300">{c.k}</div>
            <div className="mt-0.5 font-bold text-slate-900 dark:text-white">{c.ex}</div>
            <div className="mt-0.5 font-sans text-[9px] text-slate-500">{c.sub}</div>
          </div>
          {i < 4 && (
            <span className="mx-auto text-indigo-400">
              {i === 3 ? <ArrowRight className="h-3.5 w-3.5" /> : <MapPin className="h-3 w-3 opacity-60" />}
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  </Box>
);

export const Ch04Q3Diagram: React.FC = () => (
  <Box badge="Q3 视图对比" title="教材 com.cnn.www 原例：概念大宽表 vs 物理按列族拆成 2 张表" tone="purple">
    <div className="grid gap-3 md:grid-cols-2 text-[10px] font-mono">
      <div className="rounded-xl border border-slate-300 bg-white/90 p-3 dark:border-slate-700 dark:bg-slate-950/60">
        <div className="mb-1.5 font-sans text-[11px] font-bold text-slate-900 dark:text-white">
          概念视图（逻辑上 1 张稀疏大宽表）
        </div>
        <div className="space-y-1">
          <div className="grid grid-cols-3 rounded bg-slate-100 px-2 py-1 font-bold dark:bg-slate-800">
            <span>ts</span><span>contents</span><span>anchor</span>
          </div>
          <div className="grid grid-cols-3 px-2 py-0.5"><span>t9</span><span className="text-slate-400">(空)</span><span>CNN</span></div>
          <div className="grid grid-cols-3 px-2 py-0.5"><span>t8</span><span className="text-slate-400">(空)</span><span>CNN.com</span></div>
          <div className="grid grid-cols-3 px-2 py-0.5"><span>t6</span><span>&lt;html&gt;v3</span><span className="text-slate-400">(空)</span></div>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-sky-300 bg-sky-50/60 p-2.5 dark:border-sky-800 dark:bg-sky-950/30">
          <div className="mb-1 font-sans text-[10px] font-bold text-sky-900 dark:text-sky-200">物理表：contents</div>
          <div>t6 → &lt;html&gt;v3</div>
          <div className="mt-1 font-sans text-[9px] text-sky-700 dark:text-sky-400">根本没有 t9 / t8！</div>
        </div>
        <div className="rounded-xl border-2 border-purple-300 bg-purple-50/60 p-2.5 dark:border-purple-800 dark:bg-purple-950/30">
          <div className="mb-1 font-sans text-[10px] font-bold text-purple-900 dark:text-purple-200">物理表：anchor</div>
          <div>t9 → CNN</div>
          <div>t8 → CNN.com</div>
          <div className="mt-1 font-sans text-[9px] text-purple-700 dark:text-purple-400">根本没有 t6！</div>
        </div>
      </div>
    </div>
  </Box>
);

export const Ch04Q4Diagram: React.FC = () => {
  const [queryAvg, setQueryAvg] = useState(false);
  return (
    <Box badge="Q4 交互图" title="硬盘里的真实摆法：行式存储 vs 列式存储（算平均工资）" tone="emerald">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-slate-600 dark:text-slate-400">
          表数据：(101, Alice, Tech, 15k)、(102, Bob, Sales, 12k)、(103, Carol, Tech, 18k)
        </span>
        <button
          type="button"
          onClick={() => setQueryAvg((v) => !v)}
          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${queryAvg ? 'bg-emerald-600 text-white' : 'border border-emerald-300 bg-white text-emerald-800 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200'}`}
        >
          {queryAvg ? '恢复显示全部' : '模拟 SELECT AVG(Salary)'}
        </button>
      </div>
      <div className="grid gap-2 md:grid-cols-2 font-mono text-[10px]">
        <div className="rounded-xl border border-slate-300 bg-white/90 p-2.5 dark:border-slate-700 dark:bg-slate-950/60">
          <div className="mb-1.5 flex items-center gap-1 font-sans text-[11px] font-bold text-slate-800 dark:text-slate-200">
            <Rows3 className="h-3.5 w-3.5" /> 行式磁盘排列（全得读！）
          </div>
          <div className="space-y-1">
            <div className={`rounded px-2 py-1 ${queryAvg ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200' : 'bg-slate-100 dark:bg-slate-900'}`}>[101, Alice, Tech, <strong>15k</strong>]</div>
            <div className={`rounded px-2 py-1 ${queryAvg ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200' : 'bg-slate-100 dark:bg-slate-900'}`}>[102, Bob, Sales, <strong>12k</strong>]</div>
            <div className={`rounded px-2 py-1 ${queryAvg ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200' : 'bg-slate-100 dark:bg-slate-900'}`}>[103, Carol, Tech, <strong>18k</strong>]</div>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-white/90 p-2.5 dark:border-emerald-800 dark:bg-slate-950/60">
          <div className="mb-1.5 flex items-center gap-1 font-sans text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
            <Columns className="h-3.5 w-3.5" /> 列式磁盘排列（只读目标列！）
          </div>
          <div className="space-y-1">
            <div className={`rounded px-2 py-1 transition ${queryAvg ? 'opacity-30' : 'bg-slate-100 dark:bg-slate-900'}`}>Name: [Alice, Bob, Carol]</div>
            <div className={`rounded px-2 py-1 transition ${queryAvg ? 'opacity-30' : 'bg-slate-100 dark:bg-slate-900'}`}>Dept: [Tech, Sales, Tech]</div>
            <div className={`rounded px-2 py-1 font-bold transition ${queryAvg ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'}`}>
              Salary: [15k, 12k, 18k] {queryAvg ? '← 只读这一行!' : ''}
            </div>
          </div>
        </div>
      </div>
    </Box>
  );
};

/* =========================== 第 5 章补齐（Q2, Q3, Q4, Q7, Q8） =========================== */

export const Ch05Q2Diagram: React.FC = () => (
  <Box badge="Q2 图解" title="Web 2.0 时代的「三高」压力把传统单机库逼到墙角" tone="rose">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { t: '① 海量数据', d: '微博/淘宝每天亿级动态，单表破亿后 B+ 树索引与磁盘 I/O 骤降。' },
        { t: '② 高并发读写', d: '秒杀/热点事件每秒十万请求，行锁表锁排队堵死。' },
        { t: '③ 高扩展高可用', d: '流量波峰波谷剧烈、要求 7×24 在线，单机升级有天花板。' },
      ].map((x) => (
        <div key={x.t} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-bold text-rose-700 dark:text-rose-300">{x.t}</div>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">{x.d}</p>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch05Q3Diagram: React.FC = () => (
  <Box badge="Q3 避坑图" title="RDBMS 引以为傲的 4 大特性，为何在 Web 2.0 变成包袱？" tone="amber">
    <div className="grid gap-2 sm:grid-cols-2 text-[11px]">
      {[
        { old: '强事务一致性 (ACID)', why: '点赞/发评论根本不需要银行级跨机强锁，反而拖垮并发。' },
        { old: '严格读写实时性', why: '发条动态好友晚 1～2 秒看到完全没事，强求实时同步太贵。' },
        { old: '复杂 SQL / 多表 JOIN', why: '分布式大表跨机器做 JOIN 慢到怀疑人生，且业务多为简单 KV。' },
        { old: '固定表结构 (Schema)', why: '产品一周改三版字段，大表 ALTER TABLE 锁表直接停服。' },
      ].map((x) => (
        <div key={x.old} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-bold text-amber-800 dark:text-amber-300">{x.old}</div>
          <p className="mt-0.5 text-[10px] text-slate-600 dark:text-slate-300">{x.why}</p>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch05Q4Diagram: React.FC = () => (
  <Box badge="Q4 天平图" title="RDBMS vs NoSQL：不是谁淘汰谁，而是互补搭档" tone="indigo">
    <div className="grid gap-2 md:grid-cols-2 text-[11px]">
      <div className="rounded-xl border border-sky-300 bg-white/90 p-3 dark:border-sky-800 dark:bg-slate-950/60">
        <div className="flex items-center gap-1.5 font-bold text-sky-800 dark:text-sky-300">
          <Scale className="h-3.5 w-3.5" /> RDBMS（MySQL / Oracle / PG）
        </div>
        <div className="mt-1 text-[10px] text-emerald-700 dark:text-emerald-400">胜：关系代数理论、ACID 强一致、统一 SQL、生态成熟</div>
        <div className="mt-0.5 text-[10px] text-rose-700 dark:text-rose-400">弱：难横向扩展、高并发写瓶颈、改大表结构贵</div>
      </div>
      <div className="rounded-xl border border-emerald-300 bg-white/90 p-3 dark:border-emerald-800 dark:bg-slate-950/60">
        <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
          <HardDrive className="h-3.5 w-3.5" /> NoSQL（Redis / Mongo / HBase / Neo4j）
        </div>
        <div className="mt-1 text-[10px] text-emerald-700 dark:text-emerald-400">胜：轻松水平扩展、高并发读写飞快、无固定模式灵活</div>
        <div className="mt-0.5 text-[10px] text-rose-700 dark:text-rose-400">弱：无统一标准语言、强事务与复杂多表联查较弱</div>
      </div>
    </div>
  </Box>
);

export const Ch05Q7Diagram: React.FC = () => (
  <Box badge="Q7 速查表" title="CAP 三选二实现方法与代表产品（教材表 5-3 一眼背！）" tone="sky">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { k: 'CA（弃 P）', impl: '2PC 两阶段提交、缓存复制、事务', prod: '单机 MySQL / Oracle / PG', cls: 'border-slate-300' },
        { k: 'CP（弃 A）', impl: '悲观锁、Quorum 多数派（Paxos/Raft）', prod: 'HBase / ZooKeeper / MongoDB', cls: 'border-sky-400' },
        { k: 'AP（弃 C）', impl: '乐观锁、冲突解决（向量时钟）、异步复制', prod: 'Cassandra / DynamoDB / Riak', cls: 'border-emerald-400' },
      ].map((c) => (
        <div key={c.k} className={`rounded-xl border-2 bg-white/90 p-2.5 dark:bg-slate-950/60 ${c.cls}`}>
          <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">{c.k}</div>
          <div className="mt-1 text-[10px] text-slate-600 dark:text-slate-300"><strong>实现：</strong>{c.impl}</div>
          <div className="mt-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">代表：{c.prod}</div>
        </div>
      ))}
    </div>
  </Box>
);

export const Ch05Q8Diagram: React.FC = () => (
  <Box badge="Q8 实例图" title="拿「双十一抢购 / 发微博」3 秒看懂 BASE 三个词" tone="emerald">
    <div className="grid gap-2 sm:grid-cols-3 text-[11px]">
      {[
        { t: 'BA · 基本可用', d: '允许变慢或功能降级', ex: '例：双十一暂时关掉评论配图，保住核心下单支付不瘫痪！' },
        { t: 'S · 软状态', d: '允许副本短暂不一致', ex: '例：你刚点完赞，北京机房 101 赞、上海机房还是 100 赞。' },
        { t: 'E · 最终一致性', d: '同步后终会达成一致', ex: '例：过 2 秒异步同步完，全国看到的都是 101 赞！' },
      ].map((x) => (
        <div key={x.t} className="rounded-xl border border-white bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">{x.t}</div>
          <div className="text-[10px] font-semibold text-slate-700 dark:text-slate-200">{x.d}</div>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{x.ex}</p>
        </div>
      ))}
    </div>
  </Box>
);
