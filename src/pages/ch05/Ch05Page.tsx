import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { NosqlLabs } from '../../components/labs/NosqlLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch05PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '数据模型 & 模式',
    analogy: '固定格子的账本 vs 自由贴纸的白板',
    exam: '关系型：二维表 + 严格固定 Schema；NoSQL：无固定模式（Schema-free），灵活存储半/非结构化数据',
    industry: '现代文档库（MongoDB）支持可选 JSON Schema 校验，兼顾灵活与数据质量',
  },
  {
    topic: '事务与一致性',
    analogy: '银行柜台当场两清（ACID）vs 快递先寄出慢慢更新物流（BASE）',
    exam: '关系型：强一致 ACID；NoSQL：通常遵循最终一致性 BASE（基本可用、软状态、最终一致）',
    industry: 'NewSQL（TiDB / CockroachDB / Spanner）试图同时提供分布式横向扩展与 ACID 事务',
  },
  {
    topic: 'NoSQL 优缺点',
    analogy: '轻便越野车（跑得快、能走烂路）vs 精密轿车（稳、舒适）',
    exam: '优势：易扩展、大数据量高性能、灵活模型、高可用；劣势：无统一 SQL 标准、复杂查询弱、事务弱',
    industry: '工程界普遍“多模混合存储”：核心交易放 MySQL，热点缓存放 Redis，日志/检索放 ES/HBase',
  },
];

export const Ch05Page: React.FC<Ch05PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 5 章"
        title="NoSQL 数据库、CAP 与 BASE"
        subtitle="对应 PPT 第 4 页全部复习要点：NoSQL 三大特点、关系型数据库不适用 Web 2.0 的三大原因、四大类型 NoSQL、CAP 三选二与 BASE 含义。"
        analogyTitle="为什么“全家只有一本账本”撑不住双十一？"
        analogyBody="传统关系型数据库就像全家共用一本严格排好格子的铁皮账本，每记一笔都要上锁检查不出错（ACID）。到了 Web 2.0 时代，几百万用户同时刷微博、传图片、改个性签名，铁皮账本根本扛不住（高并发 + 海量数据 + 频繁改字段）。NoSQL 干脆换成好多块轻便白板，先让大家都能快速记下来（可用性），过一两秒再慢慢对齐（最终一致 BASE）。"
        onBackHub={onBackHub}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        <NosqlLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="NoSQL 三大特点 & 关系型数据库不满足 Web 2.0 的三大原因"
            shortAnswer={`NoSQL 三大特点：①灵活的可扩展性 ②灵活的数据模型 ③与云计算紧密融合。\nRDBMS 不满足 Web 2.0 三大原因：①高并发读写需求 ②海量数据的高效率存储和访问 ③高可扩展性与高可用性。`}
            fullAnswer={`一、NoSQL 数据库的三大特点：\n1. 灵活的可扩展性：支持廉价节点水平扩展；\n2. 灵活的数据模型：无需预先定义严格表结构（Schema-free）；\n3. 与云计算紧密融合：便于在云上按需弹性伸缩部署。\n\n二、关系型数据库不满足 Web 2.0 应用的三大原因：\n1. 无法满足海量数据的管理需求；\n2. 无法满足数据高并发的读写需求；\n3. 无法满足高可扩展性和高可用性的需求（其强一致事务、严格表结构、多表连接等特性在分布式下成为性能瓶颈）。`}
          />
          <AnswerCopyCard
            question="解释 CAP 定理与 BASE 的具体含义"
            shortAnswer={`CAP：Consistency（一致性）、Availability（可用性）、Partition tolerance（分区容错性），分布式系统最多同时满足其中两项。\nBASE：Basically Available（基本可用）、Soft state（软状态）、Eventual consistency（最终一致性）。`}
            fullAnswer={`一、CAP 定理：\n一个分布式系统不可能同时完全满足以下三点，最多兼顾其二：\n• C（一致性）：所有节点在同一时间看到的数据完全一致；\n• A（可用性）：每个非故障节点在合理时间内都能返回非错误响应；\n• P（分区容错性）：当网络出现消息丢失或分区时，系统仍能继续运行。\n\n二、BASE 原则（对 AP 系统的工程化描述）：\n• BA（基本可用）：出现故障时允许损失部分可用性（如响应变慢或部分功能降级）；\n• S（软状态）：允许系统存在中间状态，节点间短暂数据不同步不影响整体运行；\n• E（最终一致性）：保证经过一段同步时间后，所有副本的数据最终达到一致状态。`}
          />
        </div>
      </section>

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
            title="可调一致性（Tunable Consistency）：不再是非黑即白"
            body={
              <>
                教材常把 Cassandra 简单归为 AP，但真实工程里团队往往需要<strong>按请求粒度灵活调节一致性</strong>：
                查头像用 <code>ONE</code>（超快），改余额用 <code>QUORUM</code>（强一致）。
              </>
            }
            designPrinciple="把 CAP 的 C/A 权衡变成一个可传参的枚举（ConsistencyLevel）：通过控制读写需要成功响应的副本数（R + W > N），同一套集群既能跑 AP 也能跑强一致 CP 读。"
            source={{
              repo: 'apache/cassandra',
              commit: 'afbf83d68d22b5106082adc076b26606aa33b58d',
              path: 'src/java/org/apache/cassandra/db/ConsistencyLevel.java',
              lines: 'L35-L45',
              snippet: `public enum ConsistencyLevel
{
    ANY         (0),
    ONE         (1),
    TWO         (2),
    THREE       (3),
    QUORUM      (4),
    ALL         (5),
    LOCAL_QUORUM(6, true),
    EACH_QUORUM (7),
    SERIAL      (8),`,
              note: 'Cassandra 每次读写请求都可以指定 ConsistencyLevel。',
            }}
          />

          <IndustrialSourceCard
            title="键值数据库代表 Redis：不只是简单的 string→string"
            body={
              <>
                Redis 虽然属于键值（Key-Value）NoSQL，但它的 Value 支持丰富的数据结构（String、List、Set、ZSet、Hash），
                配合纯内存操作成为现代后端最核心的高并发加速层。
              </>
            }
            designPrinciple="用极简的整型对象类型宏 + 多种底层紧凑编码，在内存中同时实现 O(1) 哈希查找、排行榜（ZSet）和队列，用“数据结构专业化”替代笨重的通用 SQL 解析器。"
            source={{
              repo: 'redis/redis',
              commit: 'adc59568d403fb2cfb8b5bb6c80ba7bf979b57e7',
              path: 'src/server.h',
              lines: 'L918-L922',
              snippet: `#define OBJ_STRING 0    /* String object. */
#define OBJ_LIST 1      /* List object. */
#define OBJ_SET 2       /* Set object. */
#define OBJ_ZSET 3      /* Sorted set object. */
#define OBJ_HASH 4      /* Hash object. */`,
              note: 'Redis 核心五大数据对象类型定义。',
            }}
          />
        </div>
      </section>

      <section id="sec-summary" className="mt-12 scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-amber-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            03
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">总结与手写笔记</h2>
        </div>

        <CompareTable rows={COMPARE_ROWS} recallMode={recallMode} />
        <GlossaryCard items={GLOSSARY.ch05} chapterLabel="第 5 章" />
        <NotebookCard
          title="第 5 章 NoSQL 考前 1 分钟速背清单"
          bullets={[
            'NoSQL 三大特点：灵活可扩展、灵活数据模型、与云计算紧密融合。',
            'Web 2.0 三大痛点：海量数据、高并发读写、高可扩展与高可用（RDBMS 强事务/Join 反而拖后腿）。',
            '四大类型：键值（Redis）、列族（HBase/Cassandra）、文档（MongoDB）、图（Neo4j）。',
            'CAP 三选二：分布式必有 P，因此主要在 CP（HBase/ZK）和 AP（Cassandra/Dynamo）之间选。',
            'BASE：基本可用（Basically Available）、软状态（Soft state）、最终一致性（Eventual consistency）。',
          ]}
          nextHint="第 7 章 · MapReduce（WordCount Combiner 开关对比、Shuffle 流程与关系自然连接）"
        />
      </section>
    </div>
  );
};
