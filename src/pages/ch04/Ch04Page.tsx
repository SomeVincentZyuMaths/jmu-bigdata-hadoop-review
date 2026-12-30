import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { HbaseLabs } from '../../components/labs/HbaseLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import { HbaseMorphAnimation } from '../../components/labs/HbaseMorphAnimation';
import { HbaseQ5Guide, HbaseQ6Guide } from '../../components/labs/HbaseQaGuides';
import { Ch04Q2Diagram, Ch04Q3Diagram, Ch04Q4Diagram } from '../../components/labs/Ch04Ch05QaDiagrams';

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: '数据类型 & 操作',
    analogy: '传统库像规整的 Excel 表格，HBase 像贴标签的大仓库',
    exam: '传统库：类型丰富、支持多表连接与复杂 SQL；HBase：无类型（字节数组）、只有增删改查/扫描，不支持 Join',
    industry: '常配合 Phoenix（SQL 层）或 Spark/Flink 补齐复杂查询与聚合分析能力',
  },
  {
    topic: '存储模式 & 索引',
    analogy: '按行打包 vs 按列族分柜放',
    exam: '传统库：行式存储、支持多种辅助索引；HBase：列族式存储、仅按 RowKey 字典序建索引',
    industry: 'RowKey 设计是核心工程技巧（防热点：加盐 Salting / 哈希前缀 / 反转时间戳）',
  },
  {
    topic: '数据维护 & 伸缩性',
    analogy: '加更贵的服务器（纵向）vs 加更多普通机器（横向）',
    exam: '传统库：原地更新旧值、纵向扩展难；HBase：时间戳保留多版本、基于 HDFS 天然横向扩展',
    industry: '现代云上广泛使用 ClickHouse、Doris/StarRocks 或 DynamoDB/Bigtable 替代部分场景',
  },
  {
    topic: '客户端寻址结构',
    analogy: '查三级电话黄页找到具体房间',
    exam: '经典三层结构：ZooKeeper → -ROOT- 表 → .META. 表 → 目标 RegionServer（不经 HMaster）',
    industry: 'HBase 0.96 / 2.x 起已移除 -ROOT- 表，简化为两层：ZooKeeper → hbase:meta → RegionServer',
  },
];

export const Ch04Page: React.FC<ChapterPageProps> = ({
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
  const chapter = CHAPTERS.find((c) => c.id === 'ch04')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 3 页全部 6 条考点：与传统数据库 6 维对比、6 概念定义与四维坐标、com.cnn.www 概念/物理视图原例、列式存储磁盘实例、三层寻址与 2^34 计算、RegionServer 读写/Flush/合并机制。"
        analogyTitle="把 HBase 想象成“按姓氏排好序的多版本便利贴墙”"
        analogyBody="传统关系数据库像学校教务处印死的成绩表，每个人每门课都必须占一格（就算没选也留空）。HBase 则是大白板：没数据的格子根本不贴便利贴（稀疏存储），每张贴纸上都写着时间戳（改成绩不是擦掉，而是在旁边多贴一张最新日期的），而且只按名字顺序（RowKey 字典序）整齐排列。"
        studyMode={studyMode}
        onStudyModeChange={onStudyModeChange}
        getStatus={getStatus}
        cycleStatus={cycleStatus}
        onBackHub={() => onNavigate('hub')}
      />

      {/* 01 想应试看这里 */}
      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        {/* 6 大数据模型概念标准定义（三态切换） */}
        <StudyModeCard
          title="HBase 数据模型 6 大核心概念（表 / 行 / 列族 / 列限定符 / 单元格 / 时间戳）"
          source="PPT S3 · 教材 Ch4 P13-P16"
          studyMode={studyMode}
          novice={
            <p>
              <strong>表</strong>是整面大墙；<strong>行键</strong>是按字母排好序的姓名标签；<strong>列族</strong>是建墙时固定划好的几个大柜子（不能太多）；<strong>列限定符</strong>是柜子里随时能贴的新便签名；<strong>单元格</strong>是具体写的值；<strong>时间戳</strong>让同一格可以叠放多张历史记录，最新的盖在最上面！
            </p>
          }
          exam={
            <ul className="list-disc space-y-1 pl-4">
              <li><strong>表（Table）：</strong>采用表组织稀疏、多维、有序映射数据，由行和列构成。</li>
              <li><strong>行（Row）与行键（RowKey）：</strong>每行由唯一 RowKey 标识，所有行按 RowKey <strong>字典序</strong>排序存储。</li>
              <li><strong>列族（Column Family）：</strong>基本访问控制与物理存储单元，<strong>建表时必须定义且数量不宜过多</strong>。</li>
              <li><strong>列限定符（Qualifier）：</strong>隶属于某列族，可随时动态增删，格式为 <code>列族:列限定符</code>。</li>
              <li><strong>单元格（Cell）：</strong>由 <code>[RowKey, CF, Qualifier, Timestamp]</code> 唯一确定，内容为无类型字节数组。</li>
              <li><strong>时间戳（Timestamp）：</strong><strong>64 位整数</strong>，用于标识不同版本数据，默认按<strong>降序排列</strong>（最新版本在前）。</li>
            </ul>
          }
          oneliner="建表定列族、列限定符动态加、RowKey 字典序、时间戳 64 位降序保留多版本。"
        />

        <HbaseLabs />

        {/* 教材经典计算题：三层结构最大 Region 数 */}
        <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4 text-xs leading-relaxed dark:border-sky-900/60 dark:bg-sky-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-sky-900 dark:text-sky-200">
              教材高频计算 · 三层结构最多能索引多少个用户 Region？
            </h4>
            <span className="rounded bg-sky-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-800 dark:bg-sky-900/60 dark:text-sky-300">
              林子雨第 3 版 §4.4.3 (P29)
            </span>
          </div>
          <p className="mt-1.5 text-slate-700 dark:text-slate-300">
            假设 <code>.META.</code> 表每行（一个映射条目）占 <strong>1 KB</strong> 内存，每个 Region 限制为 <strong>128 MB</strong>（且 <code>-ROOT-</code> 永不分裂、只有 1 个 Region）：
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-200">
              1 个 -ROOT- Region 最多存：128MB / 1KB = 2<sup>17</sup> 个 .META. Region
            </span>
            <span>×</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-200">
              每个 .META. Region 最多存：2<sup>17</sup> 个用户 Region
            </span>
            <span>=</span>
            <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-bold text-white">
              2<sup>34</sup> 个用户 Region
            </span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述 HBase 与传统关系型数据库的 6 点不同"
            source="PPT S3 · 教材 Ch4 P9-P11"
            keywords={['数据类型', '数据操作', '存储模式', '数据索引', '数据维护', '可伸缩性']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`数据类型（无类型字节数组）、数据操作（简单 CRUD/Scan 无 Join）、存储模式（列族存储）、数据索引（仅 RowKey 字典序）、数据维护（时间戳多版本保留）、可伸缩性（轻松横向扩展）。`}
            fullAnswer={`1. 数据类型：传统 DB 类型丰富；HBase 只有无类型的字节数组。\n2. 数据操作：传统 DB 支持复杂 SQL 与多表连接；HBase 只支持简单的插入、查询、删除、扫描，不支持复杂连接。\n3. 存储模式：传统 DB 是基于行的存储；HBase 是面向列族的稀疏存储。\n4. 数据索引：传统 DB 支持多种复杂索引；HBase 仅按 RowKey 字典序排序，无二级索引。\n5. 数据维护：传统 DB 更新操作会覆盖原值；HBase 通过时间戳保留多版本历史值，更新即追加新版本。\n6. 可伸缩性：传统 DB 横向扩展困难；HBase 架构在 HDFS 之上，可线性横向扩展到成百上千台节点。`}
          />
          <AnswerCopyCard
            question="简述 RegionServer 读写原理（HLog、MemStore、BlockCache、StoreFile、刷新与合并）"
            source="PPT S3 · 教材 Ch4 P31-P41"
            keywords={['先 HLog 再 MemStore', '共享 HLog 拆日志', 'Flush 刷新', 'Minor/Major Compaction', '先 MemStore 再 BlockCache 再 StoreFile']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`写：先顺序写共享 HLog(WAL) → 再写内存 MemStore（立即返回）→ 满后 Flush 成只读 StoreFile → 过多触发 Minor/Major Compaction。\n读：先查 MemStore → 再查读缓存 BlockCache → 最后查磁盘 StoreFile 合并多版本返回并回填 BlockCache。`}
            fullAnswer={`一、写数据流程：\n1. 客户端写请求先顺序追加到 HLog（WAL 预写日志，同台 RegionServer 的多个 Region 共享一个 HLog，宕机时由 HMaster 拆日志重放）；\n2. 再写入对应 Store 的内存有序缓存 MemStore，立即返回客户端成功；\n3. MemStore 满（默认 128MB）后后台 Flush 刷新到 HDFS 生成只读的 StoreFile（HFile）；\n4. StoreFile 过多触发合并：Minor Compaction 合并相邻小文件；Major Compaction 合并全部文件并物理清除过期版本和删除标记（过大时触发 Region Split 分裂）。\n\n二、读数据流程：\n先查 MemStore（最新写入）→ 未命中查 BlockCache（读缓存）→ 仍未命中则读磁盘 StoreFile，合并所有版本结果返回给客户端并回填 BlockCache。`}
          />
          <AnswerCopyCard
            question="简述 HBase 三层结构下客户端如何访问到目标数据"
            source="PPT S3 · 教材 Ch4 P27-P28"
            keywords={['不经 HMaster', 'ZooKeeper', '-ROOT- 不可分割', '.META. 表', '目标 RegionServer', '本地缓存']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`Client 不经过 HMaster：①问 ZooKeeper 找 -ROOT- 表位置 → ②查 -ROOT- 表找 .META. 表位置 → ③查 .META. 表找用户表目标 Region 所在 RegionServer → ④直连目标 RegionServer 读写并缓存在本地。`}
            fullAnswer={`HBase 客户端读写数据完全不经过 HMaster（避免单点瓶颈）：\n1. 先查客户端本地元数据缓存，若未命中则访问 ZooKeeper（第 1 层），获取 -ROOT- 表所在的 RegionServer 地址；\n2. 访问 -ROOT- 表（第 2 层，永不分裂、最多 1 个 Region），查询目标 RowKey 所属的 .META. 表 Region 位置；\n3. 访问 .META. 表（第 3 层，常驻内存），找到包含该 RowKey 的用户表 Region 及其所在 RegionServer；\n4. 客户端直接向目标 RegionServer 发起读写，并将位置信息缓存在本地供后续直连。`}
          />
          <AnswerCopyCard
            question="概念视图与物理视图的区别，以及列式存储的三大优势"
            source="PPT S3 · 教材 Ch4 P17-P22"
            keywords={['稀疏大宽表', '空值不占空间', '按列族分开存储', '空列族整行不存', '省 I/O', '高压缩比', 'OLAP 聚合']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`区别：概念视图是稀疏多维大宽表（空单元格不占空间）；物理视图按列族分开独立存储，某行在某列族全空时整行不出现。\n列存优势：①只读目标列省 I/O；②同列数据类型一致压缩比极高；③极利于 OLAP 聚合统计。`}
            fullAnswer={`1. 概念视图 vs 物理视图（以教材 com.cnn.www 网页表为例）：\n• 概念视图面向用户，是一张按 RowKey 排序的稀疏大宽表，空单元格不占用物理存储；\n• 物理视图面向底层存储，按列族（如 contents 与 anchor）拆分为多个独立物理表存放，某行若在某列族中无任何数据，则该行在该列族的物理表中完全不出现。\n\n2. 列式存储的三大优势：\n（1）查询仅涉及部分列时无需扫描整行，大幅降低磁盘 I/O；\n（2）同一列的数据类型和特征高度一致，能够获得极高的数据压缩比；\n（3）非常适合海量数据的聚合统计（OLAP）分析。`}
          />
        </div>
      </section>

      {/* 随堂刷题闭环 */}
      <ChapterQuizCard
        chapterId="ch04"
        records={quizRecords}
        onSubmitObjective={onSubmitObjective}
        onSubmitShortSelf={onSubmitShortSelf}
        onToggleFlag={onToggleFlag}
        onResetChapter={onResetChapterQuiz}
        onMarkExamPoint={setStatus}
      />

      {/* 02 想学真实工业看这里 */}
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
            title="高能避坑：真实 HBase 2.x 已经没有 `-ROOT-` 表了！"
            body={
              <>
                期末考题按教材口径请务必写<strong>三层结构（ZooKeeper → -ROOT- → .META. → RegionServer）</strong>。
                但如果你去面试大厂，记得补充：从 HBase 0.96 / 2.x 开始，官方已删除 <code>-ROOT-</code>，
                直接由 <strong>ZooKeeper 存 <code>hbase:meta</code> 位置（两层寻址）</strong>。
              </>
            }
            designPrinciple="减少一次无谓的网络跳转：随着单 Region 容量增大，仅一张 hbase:meta 系统表就足以索引 PB 级数据，去掉 -ROOT- 既降低冷启动寻址延迟，也大幅简化主从故障恢复逻辑。"
            source={{
              repo: 'apache/hbase',
              commit: '92b89a6cdd2cc0743011e03d1c2be7b40883b58d',
              path: 'hbase-common/src/main/java/org/apache/hadoop/hbase/TableName.java',
              lines: 'L79-L91',
              snippet: `  public static final TableName META_TABLE_NAME;
  static {
    Configuration conf = HBaseConfiguration.create();
    META_TABLE_NAME = initializeHbaseMetaTableName(conf);
    LOG.info("Meta table name: {}", META_TABLE_NAME);
  }
  ...
  public static TableName getDefaultNameOfMetaForReplica() {
    return valueOf(NamespaceDescriptor.SYSTEM_NAMESPACE_NAME_STR, "meta");
  }`,
              note: '源码中仅保留系统元数据表 hbase:meta，已无早期 -ROOT- 表。',
            }}
          />

          <IndustrialSourceCard
            title="RowKey 热点问题与 LSM-Tree 写路径"
            body={
              <>
                HBase 写入快是因为底层用了 <strong>LSM-Tree（把随机写转成顺序写 HLog + 内存排序）</strong>；
                但如果直接用递增时间戳或自增 ID 做 RowKey，所有新数据会涌向同一个 Region 造成热点写爆，
                工程中常用 <strong>加盐（Salting）、哈希前缀或反转时间戳</strong> 打散流量。
              </>
            }
            designPrinciple="把磁盘最慢的“随机覆写”改造成最快的“顺序追加 + 内存有序缓冲”：WAL（HLog）只追加保持久性，MemStore 满后再一次性顺序 Flush 成不可变的 HFile，后台异步 Compaction 归并。"
            source={{
              repo: 'apache/hbase',
              commit: '92b89a6cdd2cc0743011e03d1c2be7b40883b58d',
              path: 'hbase-server/src/main/java/org/apache/hadoop/hbase/regionserver/HRegion.java',
              lines: 'L8393',
              snippet: `long txid = this.wal.appendData(this.getRegionInfo(), walKey, walEdit);`,
              note: '写入路径中向 WAL(HLog) 顺序追加数据并获取事务 ID。',
            }}
            extraLink={{
              label: 'Flush 入口 #L2837',
              url: 'https://github.com/apache/hbase/blob/92b89a6cdd2cc0743011e03d1c2be7b40883b58d/hbase-server/src/main/java/org/apache/hadoop/hbase/regionserver/HRegion.java#L2837',
            }}
          />
        </div>
      </section>

      {/* 03 总结与笔记 */}
      <section id="sec-summary" className="mt-12 scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-amber-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            03
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">总结与手写笔记</h2>
        </div>

        <CompareTable rows={COMPARE_ROWS} recallMode={recallMode} />
        <GlossaryCard items={GLOSSARY.ch04} chapterLabel="第 4 章" recallMode={recallMode} />
        <NotebookCard
          title="第 4 章 HBase 考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            '四维数据坐标：[RowKey, ColumnFamily, Qualifier, Timestamp] → Cell（时间戳 64 位整数、降序排列）。',
            '概念视图：稀疏大宽表（空值不占空间）；物理视图：按列族分开存储，空列族整行不出现（教材 com.cnn.www）。',
            '列存三大优势：只读目标列省 I/O、同列同类型压缩比高、利于 OLAP 聚合统计。',
            '三层寻址（不经 HMaster）：ZK → -ROOT-(永不分裂) → .META. → RegionServer；最大 2¹⁷ × 2¹⁷ = 2³⁴ 个 Region。',
            '写路径：共享 HLog(WAL) → MemStore → Flush 成 StoreFile → Minor/Major Compaction（读：MemStore → BlockCache → StoreFile）。',
            '与传统库 6 维不同：类型、操作、存储、索引、维护、伸缩。',
          ]}
          prevChapter={{ route: 'ch03', label: '第 3 章 · HDFS' }}
          nextChapter={{ route: 'ch05', label: '第 5 章 · NoSQL 数据库' }}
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
        prevChapter={{ route: 'ch03', label: '第 3 章 · HDFS' }}
        nextChapter={{ route: 'ch05', label: '第 5 章 · NoSQL 数据库' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c4-1': <HbaseMorphAnimation />,
          'c4-2': <Ch04Q2Diagram />,
          'c4-3': <Ch04Q3Diagram />,
          'c4-4': <Ch04Q4Diagram />,
          'c4-5': <HbaseQ5Guide />,
          'c4-6': <HbaseQ6Guide />,
        }}
      />
    </div>
  );
};
