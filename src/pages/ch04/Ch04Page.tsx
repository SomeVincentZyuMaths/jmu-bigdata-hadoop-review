import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { HbaseLabs } from '../../components/labs/HbaseLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch04PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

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
    exam: '经典三层结构：ZooKeeper → -ROOT- 表 → .META. 表 → 目标 RegionServer',
    industry: 'HBase 0.96 / 2.x 起已移除 -ROOT- 表，简化为两层：ZooKeeper → hbase:meta → RegionServer',
  },
];

export const Ch04Page: React.FC<Ch04PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 4 章"
        title="分布式数据库 HBase"
        subtitle="对应 PPT 第 3 页全部复习要点：与传统数据库 6 维对比、四维数据坐标、概念/物理视图、三层寻址与 RegionServer 读写原理（HLog / MemStore / StoreFile）。"
        analogyTitle="把 HBase 想象成“按姓氏排好序的多版本便利贴墙”"
        analogyBody="传统关系数据库像学校教务处印死的成绩表，每个人每门课都必须占一格（就算没选也留空）。HBase 则是大白板：没数据的格子根本不贴便利贴（稀疏存储），每张贴纸上都写着时间戳（改成绩不是擦掉，而是在旁边多贴一张最新日期的），而且只按名字顺序（RowKey 字典序）整齐排列。"
        onBackHub={onBackHub}
      />

      {/* 01 想应试看这里 */}
      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
          <span className="text-xs text-slate-500">交互探针 + 高频简答</span>
        </div>

        <HbaseLabs />

        {/* 教材经典计算题：三层结构最大 Region 数 */}
        <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4 text-xs leading-relaxed dark:border-sky-900/60 dark:bg-sky-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-sky-900 dark:text-sky-200">
              教材高频计算 · 三层结构最多能索引多少个用户 Region？
            </h4>
            <span className="rounded bg-sky-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-800 dark:bg-sky-900/60 dark:text-sky-300">
              林子雨第 3 版 §4.4.3
            </span>
          </div>
          <p className="mt-1.5 text-slate-700 dark:text-slate-300">
            假设 <code>.META.</code> 表每行（一个映射条目）占 <strong>1 KB</strong> 内存，每个 Region 限制为 <strong>128 MB</strong>：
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
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            小贴士：教材概念/物理视图原例使用的是网页爬虫表 <code>com.cnn.www</code>（列族 <code>contents:html</code> 与 <code>anchor:cnnsi.com</code>），做大题时同理把不同列族拆开写成多个独立子表即可。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="简述 HBase 与传统关系型数据库的 6 点不同"
            shortAnswer={`数据类型（无类型字节数组）、数据操作（简单 CRUD/Scan 无 Join）、存储模式（列族存储）、数据索引（仅 RowKey 字典序）、数据维护（多版本保留不覆盖）、可伸缩性（轻松横向扩展）。`}
            fullAnswer={`1. 数据类型：传统 DB 类型丰富；HBase 只有无类型的字节数组。\n2. 数据操作：传统 DB 支持复杂 SQL 与多表连接；HBase 只支持简单的插入、查询、删除、扫描，不支持复杂连接。\n3. 存储模式：传统 DB 是基于行的存储；HBase 是面向列族的稀疏存储。\n4. 数据索引：传统 DB 支持多种复杂索引；HBase 仅按 RowKey 字典序排序，无二级索引。\n5. 数据维护：传统 DB 更新操作会覆盖原值；HBase 通过时间戳保留多版本历史值，更新即追加新版本。\n6. 可伸缩性：传统 DB 横向扩展困难；HBase 架构在 HDFS 之上，可线性横向扩展到成百上千台节点。`}
          />
          <AnswerCopyCard
            question="简述 RegionServer 的写流程及 HLog、MemStore、StoreFile 作用"
            shortAnswer={`写流程：先顺序写 HLog → 再写内存 MemStore（立即返回成功）→ 满后 Flush 为只读 StoreFile → 过多触发 Compaction 合并。\n读流程：先查 MemStore → 再查 BlockCache → 最后查 StoreFile。`}
            fullAnswer={`• HLog（WAL 预写日志）：保证数据可靠性。写请求先顺序追加到 HLog，防止 RegionServer 宕机导致内存数据丢失。\n• MemStore（内存写缓存）：按 RowKey 有序缓存最新写入数据，加快写入速度。\n• StoreFile（磁盘 HFile）：MemStore 达到阈值后 Flush 刷写到 HDFS 形成的只读有序文件。\n\n合并（Compaction）：当 StoreFile 数量过多时会触发 Minor/Major Compaction，合并小文件并清理过期版本及删除标记，提高读取性能。`}
          />
        </div>
      </section>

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
        <GlossaryCard items={GLOSSARY.ch04} chapterLabel="第 4 章" />
        <NotebookCard
          title="第 4 章 HBase 考前 1 分钟速背清单"
          bullets={[
            '四维数据坐标：(RowKey, ColumnFamily:Qualifier, Timestamp) → Cell 值。',
            '概念视图：稀疏的大宽表（空值不占空间）；物理视图：按列族分开存储。',
            '教材三层寻址口诀：ZK 找 -ROOT-，-ROOT- 找 .META.，.META. 找目标 RegionServer（并缓存）。',
            '写路径顺序：先 HLog（防丢）→ 再 MemStore（快写）→ Flush 变 StoreFile → Compaction 合并。',
            '6 维对比口诀：类型、操作、存储、索引、维护、伸缩。',
          ]}
          nextHint="待你验收前三章风格后，继续补充第 5 章 NoSQL、第 7 章 MapReduce、第 9 章 Spark、第 10 章流计算！"
        />
      </section>
    </div>
  );
};
