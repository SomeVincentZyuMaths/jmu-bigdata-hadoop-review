import React, { useState } from 'react';
import { Columns, FileJson, KeyRound, Network, Scissors, ShieldAlert, Wifi } from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

const CAP_CHOICES = [
  {
    key: 'CA',
    title: 'CA · 一致性 + 可用性',
    tradeoff: '放弃分区容错性（P）',
    impl: '教材表 5-3：两阶段提交（2PC）、缓存复制、事务机制（通常只在单机或不分区局域网成立）。',
    products: '传统关系型数据库（MySQL 单机、Oracle、PostgreSQL）',
    note: '考场避坑：在真正的分布式网络环境下，网络分区（P）无法完全避免，因此工程上基本不存在纯分布式 CA 系统。',
  },
  {
    key: 'CP',
    title: 'CP · 一致性 + 分区容错性',
    tradeoff: '网络分区时放弃部分可用性（A）',
    impl: '教材表 5-3：悲观锁、少数服从多数（Quorum / Paxos / Raft），宁可拒绝部分请求也绝不返回脏旧数据。',
    products: 'HBase、MongoDB（主写）、ZooKeeper、etcd、Bigtable',
    note: '适合银行账务、配置中心、分布式锁等“宁可暂停也不能出错”的场景。',
  },
  {
    key: 'AP',
    title: 'AP · 可用性 + 分区容错性',
    tradeoff: '网络分区时放弃强一致性（C）→ BASE 最终一致',
    impl: '教材表 5-3：乐观锁、冲突解决（向量时钟）、异步复制与读修复（Read Repair）。',
    products: 'Cassandra、DynamoDB、Riak、CouchDB、SimpleDB',
    note: '适合电商购物车、社交点赞、日志收集等“必须随时能用，晚几秒同步没关系”的场景。',
  },
] as const;

const NOSQL_TYPES = [
  {
    key: 'kv',
    name: '键值数据库 (Key-Value)',
    icon: KeyRound,
    model: '哈希表模型：唯一 Key → Value（String/List/Set/Hash）',
    pros: '查找极快 O(1)、扩展性极强、简单高效',
    cons: '不支持按 Value 复杂条件查询、不支持关系 Join',
    scene: '热点缓存、会话（Session）、购物车、排行榜',
    notFor: '需要按多个字段做复杂关联查询的业务',
    products: 'Redis、Memcached、DynamoDB',
  },
  {
    key: 'column',
    name: '列族数据库 (Column-Family)',
    icon: Columns,
    model: '按列族稀疏存储，同一列族连续存放，支持海量行与动态列',
    pros: '压缩比高、适合批量聚合读、天然横向扩展',
    cons: '不支持复杂多表连接与跨行强事务',
    scene: '海量日志、时序监控、网页爬虫库',
    notFor: '强 ACID 交易与复杂多表联查',
    products: 'HBase、Cassandra、Bigtable',
  },
  {
    key: 'doc',
    name: '文档数据库 (Document)',
    icon: FileJson,
    model: '以 JSON / BSON 文档存储，每条文档结构可自由演进',
    pros: '贴合面向对象编程、灵活无模式、支持文档内索引',
    cons: '跨文档强事务弱、存储冗余略大',
    scene: '内容管理（CMS）、用户画像、商品目录、游戏存档',
    notFor: '高度规范化多表强事务金融核心',
    products: 'MongoDB、CouchDB',
  },
  {
    key: 'graph',
    name: '图数据库 (Graph)',
    icon: Network,
    model: '节点（Vertex）+ 边（Edge）原生存储邻接关系',
    pros: '多跳关系遍历极快，免去多层 SQL JOIN 爆炸',
    cons: '分布式水平切分难度大，不适合大宽表聚合',
    scene: '社交好友推荐、反欺诈团伙、知识图谱、路线规划',
    notFor: '全表海量数据离线聚合统计',
    products: 'Neo4j、JanusGraph、NebulaGraph',
  },
] as const;

export const NosqlLabs: React.FC = () => {
  const [capKey, setCapKey] = useState<'CA' | 'CP' | 'AP'>('CP');
  const [partitioned, setPartitioned] = useState(false);
  const [simMode, setSimMode] = useState<'CP' | 'AP'>('CP');
  const [node1Val, setNode1Val] = useState(1);
  const [node2Val, setNode2Val] = useState(1);
  const [simLog, setSimLog] = useState('当前网线连通：Node 1 与 Node 2 同步保存 x = 1。先点击「剪断网线」再尝试写入吧！');

  const activeCap = CAP_CHOICES.find((c) => c.key === capKey) ?? CAP_CHOICES[1];

  const handleTogglePartition = () => {
    if (!partitioned) {
      setPartitioned(true);
      setSimLog('⚡ 网线已断开（触发网络分区 P）！现在向 Node 1 写入 x = 2，观察 CP 与 AP 截然不同的处理策略。');
    } else {
      setPartitioned(false);
      setNode2Val(node1Val);
      setSimLog(`✅ 网线恢复！后台异步同步完成：Node 1 与 Node 2 最终一致达到 x = ${node1Val}（BASE 最终一致性）。`);
    }
  };

  const handleWriteX2 = () => {
    const nextVal = node1Val + 1;
    if (!partitioned) {
      setNode1Val(nextVal);
      setNode2Val(nextVal);
      setSimLog(`网线正常：Node 1 与 Node 2 同步更新为 x = ${nextVal}（C 与 A 同时满足）。`);
      return;
    }
    if (simMode === 'CP') {
      setSimLog(
        `🛡️ CP 模式触发：网线已断，无法同步给 Node 2！为保证强一致（C），系统直接拒绝写入（返回 503 不可用），宁可牺牲可用性（A）也不产生分歧！`
      );
    } else {
      setNode1Val(nextVal);
      setSimLog(
        `🚀 AP 模式触发：Node 1 立刻接受写入变为 x = ${nextVal}（保可用 A），此时 Node 2 仍返回旧值 x = ${node2Val}（进入 BASE 软状态 Soft state），等网线恢复后自动同步一致！`
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* 真·CAP 剪网线断网演练模拟器 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 1 · CAP 剪网线断网演练（10 秒秒懂 P / CP / AP / BASE）
            </h4>
            <SourceBadge source="PPT S4 · 教材 Ch5 P27-P34" />
          </div>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            {(['CP', 'AP'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSimMode(m)}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  simMode === m
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-600 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {m === 'CP' ? 'CP 模式（保一致）' : 'AP 模式（保可用）'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3 dark:bg-slate-950/70">
          <div className="rounded-xl border border-sky-300 bg-white p-3 text-center dark:border-sky-800 dark:bg-slate-900">
            <div className="text-xs font-bold text-sky-700 dark:text-sky-300">节点 Node 1（北京）</div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              x = {node1Val}
            </div>
            <button
              type="button"
              onClick={handleWriteX2}
              className="mt-2 rounded-lg bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-sky-700"
            >
              向 Node 1 写入 x = {node1Val + 1}
            </button>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <div
              className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                partitioned
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }`}
            >
              {partitioned ? '⚡ 网络分区 P（断联）' : '─── 网线连通 ───'}
            </div>
            <button
              type="button"
              onClick={handleTogglePartition}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                partitioned
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
              }`}
            >
              {partitioned ? <Wifi className="h-3.5 w-3.5" /> : <Scissors className="h-3.5 w-3.5" />}
              {partitioned ? '恢复网线（触发同步）' : '剪断网线（触发 P）'}
            </button>
          </div>

          <div className="rounded-xl border border-indigo-300 bg-white p-3 text-center dark:border-indigo-800 dark:bg-slate-900">
            <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">节点 Node 2（上海）</div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              {partitioned && simMode === 'CP' ? '503 拒服务' : `x = ${node2Val}`}
            </div>
            <div className="mt-2 text-[11px] text-slate-500">
              {partitioned && simMode === 'CP'
                ? '🛡️ CP 保护：拒绝服务，绝不返旧值'
                : node1Val !== node2Val
                  ? '⚠️ 处于 BASE 软状态（短暂旧值）'
                  : '副本数据一致 ✓'}
            </div>
          </div>
        </div>

        <p className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-200">
          {simLog}
        </p>

        {/* CAP 三选二速查 */}
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {CAP_CHOICES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCapKey(c.key)}
              className={`rounded-xl border p-3 text-left transition ${
                capKey === c.key
                  ? 'border-sky-400 bg-sky-50 ring-1 ring-sky-300 dark:border-sky-600 dark:bg-sky-950/60 dark:ring-sky-700'
                  : 'border-slate-200 bg-slate-50/70 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60'
              }`}
            >
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">{c.key}</div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{c.tradeoff}</div>
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/70">
          <div className="font-bold text-sky-700 dark:text-sky-300">{activeCap.title}</div>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            <strong>实现机制：</strong>
            {activeCap.impl}
          </p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">
            <strong>代表产品：</strong>
            <span className="font-mono text-indigo-700 dark:text-indigo-300">{activeCap.products}</span>
          </p>
          <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50 p-2 text-[11px] text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/70 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{activeCap.note}</span>
          </p>
        </div>
      </div>

      {/* 四大类型 NoSQL 完整对比总表（并排直出，含不适用场合） */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            四大类型 NoSQL 数据库完整对比表（含适用与不适用场合）
          </h4>
          <SourceBadge source="PPT S4 · 教材 Ch5 P15-P18 表 5-2" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">类型与代表产品</th>
                <th className="px-3.5 py-2.5 font-semibold">数据模型特点</th>
                <th className="px-3.5 py-2.5 font-semibold">优点 / 缺点</th>
                <th className="px-3.5 py-2.5 font-semibold">适用 / 不适用场合</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {NOSQL_TYPES.map((t) => (
                <tr key={t.key} className="align-top">
                  <td className="px-3.5 py-3">
                    <div className="font-bold text-slate-900 dark:text-white">{t.name}</div>
                    <div className="mt-1 font-mono text-[11px] text-sky-700 dark:text-sky-300">{t.products}</div>
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 dark:text-slate-300">{t.model}</td>
                  <td className="px-3.5 py-3 space-y-1">
                    <div className="text-emerald-700 dark:text-emerald-400">优：{t.pros}</div>
                    <div className="text-rose-700 dark:text-rose-400">缺：{t.cons}</div>
                  </td>
                  <td className="px-3.5 py-3 space-y-1">
                    <div className="text-slate-700 dark:text-slate-200">适：{t.scene}</div>
                    <div className="text-slate-500 dark:text-slate-400">不适：{t.notFor}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
