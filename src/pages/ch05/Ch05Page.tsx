import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { NosqlLabs } from '../../components/labs/NosqlLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import { CapExamplesGuide, NosqlCloudGuide, PallasBotRealCaseCard } from '../../components/labs/NosqlCloudGuide';
import {
  Ch05Q2Diagram,
  Ch05Q3Diagram,
  Ch05Q4Diagram,
  Ch05Q7Diagram,
  Ch05Q8Diagram,
} from '../../components/labs/Ch04Ch05QaDiagrams';
import { SourceBadge } from '../../components/SourceBadge';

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
    topic: '数学理论与生态',
    analogy: '百年成熟会计体系 vs 灵活敏捷创业记账法',
    exam: '关系型：关系代数理论完善、SQL 统一、工具成熟；NoSQL：缺乏统一标准与数学理论、维护生态较弱',
    industry: '工程界普遍“多模混合存储”：核心交易放 MySQL，热点缓存放 Redis，日志/检索放 ES/HBase',
  },
];

export const Ch05Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  recallMode,
  studyMode,
  onStudyModeChange,
  getStatus,
  cycleStatus,
  setStatus,
  quizRecords,
  onSubmitObjective,
  onSubmitShortSelf,
  onToggleFlag,
  onResetChapterQuiz,
}) => {
  const chapter = CHAPTERS.find((c) => c.id === 'ch05')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 4 页全部 8 条考点：NoSQL 三大特点、Web 2.0 三大痛点、关系型数据库 4 大特性为何不适用 Web 2.0、双向优劣对比、四大类型 NoSQL、CAP 定义与三选二、BASE 含义。"
        analogyTitle="为什么“全家只有一本账本”撑不住双十一？"
        analogyBody="传统关系型数据库就像全家共用一本严格排好格子的铁皮账本，每记一笔都要上锁检查不出错（ACID）。到了 Web 2.0 时代，几百万用户同时刷微博、传图片、改个性签名，铁皮账本根本扛不住（高并发 + 海量数据 + 频繁改字段）。NoSQL 干脆换成好多块轻便白板，先让大家都能快速记下来（可用性），过一两秒再慢慢对齐（最终一致 BASE）。"
        studyMode={studyMode}
        onStudyModeChange={onStudyModeChange}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        onBackHub={() => onNavigate('hub')}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        {/* 补齐缺失考点 5.3：关系型数据库 4 大特性为何不适用 Web 2.0 */}
        <StudyModeCard
          title="必考专题 · 关系型数据库的 4 大“优点”为何在 Web 2.0 变成负担？"
          source="PPT S4 · 教材 Ch5 P9 (§5.1.2)"
          studyMode={studyMode}
          novice={
            <p>
              就像把银行金库的厚重防盗门装在奶茶店门口：<strong>强事务锁</strong>让几万人点赞排队卡死；<strong>严格读写实时性</strong>其实发条微博晚 1 秒看见完全无所谓；<strong>多表 JOIN</strong>在跨机器分片后慢如蜗牛；<strong>固定表结构</strong>让产品经理每次加个字段都要停服改大表！
            </p>
          }
          exam={
            <ol className="list-decimal space-y-1 pl-4">
              <li><strong>事务一致性（ACID）：</strong>Web 2.0 的社交/评论/浏览场景并不需要银行级强事务，跨节点分布式锁反而拖垮并发。</li>
              <li><strong>读写实时性：</strong>很多 Web 2.0 业务容忍秒级延迟（最终一致），强求全局实时读写同步代价过高。</li>
              <li><strong>复杂 SQL 查询与多表 JOIN：</strong>互联网场景以海量简单键值读写为主，多表连接在分布式大表上性能极差。</li>
              <li><strong>严格固定表结构（Schema）：</strong>互联网产品需求变化快，频繁 <code>ALTER TABLE</code> 锁表成本极高，且难以存非结构化数据。</li>
            </ol>
          }
          oneliner="四大不适用特性：强事务一致性、严格读写实时性、复杂 SQL/JOIN、固定 Schema 表结构。"
        />

        {/* 补齐考点 5.4：RDBMS vs NoSQL 双向优劣对比 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              关系型数据库 vs NoSQL 双向优势与劣势对比
            </h4>
            <SourceBadge source="PPT S4 · 教材 Ch5 P13-P14" />
          </div>
          <div className="grid divide-y divide-slate-100 text-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-slate-800">
            <div className="p-4 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white">关系型数据库（RDBMS）</div>
              <p className="text-emerald-700 dark:text-emerald-400">
                <strong>优势：</strong>以完善的关系代数理论为基础；严格保证数据完整性与 ACID 事务；支持统一强大的 SQL 与复杂查询；工具生态与运维成熟。
              </p>
              <p className="text-rose-700 dark:text-rose-400">
                <strong>劣势：</strong>横向扩展极难、高并发写入瓶颈、海量数据表结构变更代价大、不适合存储非结构化数据。
              </p>
            </div>
            <div className="p-4 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white">NoSQL 数据库</div>
              <p className="text-emerald-700 dark:text-emerald-400">
                <strong>优势：</strong>轻松水平扩展至廉价集群；高并发与大数据量下读写性能优异；无固定模式灵活存多样数据；高可用。
              </p>
              <p className="text-rose-700 dark:text-rose-400">
                <strong>劣势：</strong>缺乏统一的 SQL 行业标准与数学理论基础；难以提供强一致事务与数据完整性保证；复杂关联查询弱、运维支持相对不成熟。
              </p>
            </div>
          </div>
        </div>

        <NosqlLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="NoSQL 三大特点 & 关系型数据库不满足 Web 2.0 的三大原因"
            source="PPT S4 · 教材 Ch5 P6"
            keywords={['灵活可扩展', '灵活数据模型', '与云计算融合', '海量数据', '高并发读写', '高可扩展高可用']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`NoSQL 三大特点：①灵活的可扩展性 ②灵活的数据模型 ③与云计算紧密融合。\nRDBMS 不满足 Web 2.0 三大原因：①高并发读写需求 ②海量数据的高效率存储和访问 ③高可扩展性与高可用性。`}
            fullAnswer={`一、NoSQL 数据库的三大特点：\n1. 灵活的可扩展性：支持廉价节点水平扩展；\n2. 灵活的数据模型：无需预先定义严格表结构（Schema-free）；\n3. 与云计算紧密融合：便于在云上按需弹性伸缩部署。\n\n二、关系型数据库不满足 Web 2.0 应用的三大原因：\n1. 无法满足海量数据的管理与高效访问需求；\n2. 无法满足数据高并发的读写需求；\n3. 无法满足高可扩展性和高可用性的需求。`}
          />
          <AnswerCopyCard
            question="解释 CAP 定理、三选二实现方法与 BASE 的具体含义"
            source="PPT S4 · 教材 Ch5 P27-P34"
            keywords={['Consistency 一致性', 'Availability 可用性', 'Partition tolerance 分区容错', 'CP(HBase/ZK)', 'AP(Cassandra/Dynamo)', '基本可用', '软状态', '最终一致性']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`CAP：一致性 C、可用性 A、分区容错性 P，分布式最多三选二（CA 单机 2PC；CP 悲观锁/多数派如 HBase/ZK；AP 乐观锁/冲突解决如 Cassandra/Dynamo）。\nBASE：基本可用（BA）、软状态（S）、最终一致性（E）。`}
            fullAnswer={`一、CAP 定理：分布式系统最多同时满足 C（一致性）、A（可用性）、P（分区容错性）中的两项：\n• CA（弃 P）：两阶段提交 2PC、事务机制，代表传统单机 RDBMS；\n• CP（弃 A）：悲观锁、少数服从多数，代表 HBase、ZooKeeper、MongoDB；\n• AP（弃 C）：乐观锁、冲突解决与异步复制，代表 Cassandra、DynamoDB、Riak。\n\n二、BASE 原则（AP 系统的工程化妥协）：\n• BA（基本可用）：故障时允许损失部分可用性（如响应变慢或非核心功能降级）；\n• S（软状态）：允许系统存在中间状态，副本间短暂不同步不影响整体运行；\n• E（最终一致性）：经过一段同步时间后，所有副本数据最终达到一致。`}
          />
        </div>
      </section>

      <ChapterQuizCard
        chapterId="ch05"
        records={quizRecords}
        onSubmitObjective={onSubmitObjective}
        onSubmitShortSelf={onSubmitShortSelf}
        onToggleFlag={onToggleFlag}
        onResetChapter={onResetChapterQuiz}
        onMarkExamPoint={setStatus}
      />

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
        <GlossaryCard items={GLOSSARY.ch05} chapterLabel="第 5 章" recallMode={recallMode} />
        <NotebookCard
          title="第 5 章 NoSQL 考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            'NoSQL 三大特点：灵活可扩展、灵活数据模型、与云计算紧密融合。',
            'Web 2.0 三大痛点：海量数据、高并发读写、高可扩展高可用。',
            'RDBMS 四大不适用特性：强事务一致性、严格读写实时性、复杂 SQL/JOIN、固定 Schema。',
            '四大类型：键值（Redis）、列族（HBase/Cassandra）、文档（MongoDB）、图（Neo4j）。',
            'CAP 三选二：分布式必有 P（网络分区容错），在 CP（HBase/ZK）与 AP（Cassandra/Dynamo）间权衡。',
            'BASE：基本可用（Basically Available）、软状态（Soft state）、最终一致性（Eventual consistency）。',
          ]}
          prevChapter={{ route: 'ch04', label: '第 4 章 · HBase' }}
          nextChapter={{ route: 'ch07', label: '第 7 章 · MapReduce' }}
          onNavigate={onNavigate}
        />
      </section>

      {/* 04 逐一回答 PPT 复习要点 */}
      <PptQaSection
        chapter={chapter}
        recallMode={recallMode}
        studyMode={studyMode}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        prevChapter={{ route: 'ch04', label: '第 4 章 · HBase' }}
        nextChapter={{ route: 'ch07', label: '第 7 章 · MapReduce' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c5-1': <NosqlCloudGuide />,
          'c5-2': <Ch05Q2Diagram />,
          'c5-3': <Ch05Q3Diagram />,
          'c5-4': <Ch05Q4Diagram />,
          'c5-5': <PallasBotRealCaseCard />,
          'c5-6': <CapExamplesGuide />,
          'c5-7': <Ch05Q7Diagram />,
          'c5-8': <Ch05Q8Diagram />,
        }}
      />
    </div>
  );
};
