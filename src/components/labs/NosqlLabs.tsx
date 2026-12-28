import React, { useState } from 'react';
import { Columns, FileJson, KeyRound, Network, ShieldAlert } from 'lucide-react';

const CAP_CHOICES = [
  {
    key: 'CA',
    title: 'CA · 一致性 + 可用性',
    tradeoff: '放弃分区容错性（P）',
    impl: '把所有数据放在同一台机器或强耦合单集群中（不发生网络分区时成立）。',
    products: '传统关系型数据库（MySQL 单机、Oracle、PostgreSQL）',
    note: '考场避坑：在真正的分布式网络环境下，网络分区（P）无法完全避免，因此工程上基本不存在纯分布式 CA 系统。',
  },
  {
    key: 'CP',
    title: 'CP · 一致性 + 分区容错性',
    tradeoff: '网络分区时放弃部分可用性（A）',
    impl: '当主从节点断网时，为了防止脏写或读到旧数据，宁可拒绝写请求或阻塞等待恢复（两阶段提交 / Paxos / Raft / Quorum）。',
    products: 'HBase、MongoDB（默认主写）、ZooKeeper、etcd、Redis Cluster（偏 CP 配置）',
    note: '适合银行账务、配置中心、分布式锁等“宁可暂停也不能出错”的场景。',
  },
  {
    key: 'AP',
    title: 'AP · 可用性 + 分区容错性',
    tradeoff: '网络分区时放弃强一致性（C）→ 最终一致性',
    impl: '断网期间各节点依然允许读写（保障高可用），网络恢复后通过异步复制、向量时钟、读修复（Read Repair）慢慢同步一致。',
    products: 'Cassandra、DynamoDB、Riak、CouchDB、DNS',
    note: '适合电商购物车、社交点赞、日志收集等“必须随时能用，晚几秒同步没关系”的场景。',
  },
] as const;

const NOSQL_TYPES = [
  {
    key: 'kv',
    name: '键值数据库 (Key-Value)',
    icon: KeyRound,
    model: '类似哈希表：通过唯一 Key 直接存取 Value（Value 可为字符串、列表、集合等）',
    pros: '查找速度极快（O(1)）、扩展性极强',
    cons: '无法按 Value 做复杂条件查询、不支持关系 Join',
    scene: '缓存、会话（Session）存储、购物车、排行榜',
    products: 'Redis、Memcached、DynamoDB',
  },
  {
    key: 'column',
    name: '列族数据库 (Column-Family)',
    icon: Columns,
    model: '按列族存储稀疏数据，同一列族连续存放，支持海量行与动态列',
    pros: '高压缩比、适合批量聚合读、天然横向扩展',
    cons: '不适合复杂多表连接与频繁小事务更新',
    scene: '分布式文件系统上的海量日志、时序监控、网页爬虫库',
    products: 'HBase、Cassandra、Bigtable',
  },
  {
    key: 'doc',
    name: '文档数据库 (Document)',
    icon: FileJson,
    model: '以 JSON / BSON 文档为单位存储，每条记录结构可以不同（Schema-free）',
    pros: '贴合面向对象编程、灵活演进字段、支持文档内索引',
    cons: '跨文档强事务支持较弱、占用存储空间略大',
    scene: '内容管理（CMS）、用户画像、商品目录、游戏存档',
    products: 'MongoDB、CouchDB',
  },
  {
    key: 'graph',
    name: '图数据库 (Graph)',
    icon: Network,
    model: '用节点（Vertex）和边（Edge）表示实体及其关系，原生存储邻接指针',
    pros: '多跳关系遍历极快，免去多层 SQL JOIN 爆炸',
    cons: '分布式水平切分难度大，不适合单纯大宽表聚合',
    scene: '社交网络好友推荐、反欺诈团伙发现、知识图谱',
    products: 'Neo4j、JanusGraph、NebulaGraph',
  },
] as const;

export const NosqlLabs: React.FC = () => {
  const [capKey, setCapKey] = useState<'CA' | 'CP' | 'AP'>('CP');
  const [typeKey, setTypeKey] = useState<string>('kv');

  const activeCap = CAP_CHOICES.find((c) => c.key === capKey) ?? CAP_CHOICES[1];
  const activeType = NOSQL_TYPES.find((t) => t.key === typeKey) ?? NOSQL_TYPES[0];

  return (
    <div className="space-y-6">
      {/* 实验 1：CAP 三选二交互器 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 1 · CAP 定理「三选二」权衡模拟器
          </h4>
          <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
            期末高频简答 / 选择
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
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

        <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/70">
          <div className="text-sm font-bold text-sky-700 dark:text-sky-300">{activeCap.title}</div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>实现机制：</strong>
            {activeCap.impl}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>代表产品：</strong>
            <span className="font-mono text-indigo-700 dark:text-indigo-300">{activeCap.products}</span>
          </p>
          <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50 p-2 text-[11px] text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/70 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{activeCap.note}</span>
          </p>
        </div>
      </div>

      {/* 实验 2：四大类型 NoSQL 卡片 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <h4 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          交互实验 2 · 四大类型 NoSQL 模型对比与选型
        </h4>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {NOSQL_TYPES.map((t) => {
            const Icon = t.icon;
            const active = t.key === typeKey;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTypeKey(t.key)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-200'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <div className="mt-2 text-xs font-bold">{t.name.split(' ')[0]}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid gap-2 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-2 dark:bg-slate-950/70">
          <div className="sm:col-span-2">
            <span className="font-bold text-indigo-700 dark:text-indigo-300">{activeType.name}</span>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              <strong>数据模型：</strong>
              {activeType.model}
            </p>
          </div>
          <div>
            <strong className="text-emerald-700 dark:text-emerald-400">优点：</strong>
            {activeType.pros}
          </div>
          <div>
            <strong className="text-rose-700 dark:text-rose-400">缺点：</strong>
            {activeType.cons}
          </div>
          <div>
            <strong>适用场景：</strong>
            {activeType.scene}
          </div>
          <div>
            <strong>代表产品：</strong>
            <span className="font-mono text-sky-700 dark:text-sky-300">{activeType.products}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
