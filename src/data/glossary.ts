export interface GlossaryItem {
  term: string;
  fullEn: string;
  zhMeaning: string;
  tip?: string;
}

export const GLOSSARY: Record<'ch01' | 'ch03' | 'ch04' | 'ch05' | 'ch07' | 'ch09' | 'ch10', GlossaryItem[]> = {
  ch01: [
    {
      term: '4V',
      fullEn: 'Volume · Velocity · Variety · Value',
      zhMeaning: '数据量大、处理速度快、数据类型多、价值密度低',
      tip: '注意 Value 是“价值密度低但总价值高”，不要写成“价值低”',
    },
    {
      term: 'IaaS / PaaS / SaaS',
      fullEn: 'Infrastructure / Platform / Software as a Service',
      zhMeaning: '基础设施 / 平台 / 软件即服务',
      tip: '云计算的三大服务模式，从下到上抽象程度越来越高',
    },
    {
      term: 'IoT',
      fullEn: 'Internet of Things',
      zhMeaning: '物联网',
      tip: '物联网负责“采集传输”海量感知数据，云计算负责“存储计算”',
    },
    {
      term: 'OLAP / OLTP',
      fullEn: 'Online Analytical / Transactional Processing',
      zhMeaning: '联机分析处理 / 联机事务处理',
      tip: '大数据仓库偏 OLAP（海量聚合查询），传统数据库偏 OLTP（高并发读写）',
    },
  ],
  ch03: [
    {
      term: 'HDFS',
      fullEn: 'Hadoop Distributed File System',
      zhMeaning: 'Hadoop 分布式文件系统',
      tip: '面向大文件、一次写入多次读取（WORM）的流式访问场景',
    },
    {
      term: 'NameNode (NN)',
      fullEn: 'NameNode',
      zhMeaning: '名称节点（管理元数据）',
      tip: '不存真实数据块，只在内存里维护目录树和“文件 → 块 → DataNode”映射',
    },
    {
      term: 'DataNode (DN)',
      fullEn: 'DataNode',
      zhMeaning: '数据节点（实际存储数据块）',
      tip: '定期向 NameNode 发送心跳（Heartbeat）和块报告（Block Report）',
    },
    {
      term: 'SNN',
      fullEn: 'SecondaryNameNode',
      zhMeaning: '第二名称节点（冷备份/检查点合并助手）',
      tip: '高能避坑：它不是 NameNode 的热备！它只负责定期合并 FsImage 与 EditLog',
    },
    {
      term: 'FsImage / EditLog',
      fullEn: 'File System Image / Edit Log',
      zhMeaning: '文件系统镜像 / 操作编辑日志',
      tip: 'FsImage 是某一时刻快照，EditLog 是增量操作日志，两者相加才是最新状态',
    },
    {
      term: 'Replication Factor',
      fullEn: 'Replication Factor (default = 3)',
      zhMeaning: '冗余复制因子（默认 3 副本）',
      tip: 'Hadoop 官方：第1份本地节点 → 第2份不同机架 → 第3份与第2份同机架另一节点（部分教材印刷版写第3份与第1份同机架，答题按课堂课件口径说明）',
    },
  ],
  ch04: [
    {
      term: 'HBase',
      fullEn: 'Hadoop Database',
      zhMeaning: '基于 HDFS 的分布式列族数据库',
      tip: '本质上是稀疏的、分布式的、持久化的多维有序映射表（Sorted Map）',
    },
    {
      term: 'RowKey',
      fullEn: 'Row Key',
      zhMeaning: '行键（类似主键）',
      tip: '所有行按 RowKey 字典序（Lexicographical Order）排序存储，是 HBase 唯一索引依据',
    },
    {
      term: 'Column Family',
      fullEn: 'Column Family (CF)',
      zhMeaning: '列族',
      tip: '建表时必须定义列族，列限定符（Qualifier）可以随时动态增加',
    },
    {
      term: 'Region / RegionServer',
      fullEn: 'Region & RegionServer',
      zhMeaning: '表按行切分的分片 / 管理分片的服务器',
      tip: '一张大表会横向切分成多个 Region，每个 Region 对应一个或一组 Store',
    },
    {
      term: 'HLog (WAL)',
      fullEn: 'HBase Log / Write-Ahead Log',
      zhMeaning: '预写日志',
      tip: '写数据先顺序追加 HLog 再写 MemStore，断电崩溃时靠 HLog 重放恢复未落盘数据',
    },
    {
      term: 'MemStore / StoreFile',
      fullEn: 'Memory Store / Store File (HFile)',
      zhMeaning: '内存写入缓存 / 磁盘只读文件',
      tip: 'MemStore 满后 Flush（刷新）成 StoreFile；StoreFile 太多会触发 Compaction（合并）',
    },
  ],
  ch05: [
    {
      term: 'NoSQL',
      fullEn: 'Not Only SQL',
      zhMeaning: '不仅仅是 SQL（非关系型数据库）',
      tip: '不是“完全反对 SQL”，而是强调打破固定模式（Schema-free），按需配合使用',
    },
    {
      term: 'CAP',
      fullEn: 'Consistency · Availability · Partition tolerance',
      zhMeaning: '一致性、可用性、分区容错性',
      tip: '分布式网络分区（P）客观存在，工程上实际是在 CP 与 AP 之间权衡',
    },
    {
      term: 'BASE',
      fullEn: 'Basically Available · Soft state · Eventual consistency',
      zhMeaning: '基本可用、软状态、最终一致性',
      tip: '与关系型数据库的强一致 ACID 相对，是 AP 系统妥协后的实用原则',
    },
    {
      term: 'ACID',
      fullEn: 'Atomicity · Consistency · Isolation · Durability',
      zhMeaning: '原子性、一致性、隔离性、持久性',
      tip: '传统关系型数据库事务的四大特性，分布式下代价高昂',
    },
  ],
  ch07: [
    {
      term: 'Map / Reduce',
      fullEn: 'Map & Reduce',
      zhMeaning: '映射（分而治之）/ 归约（合并汇总）',
      tip: '输入输出全部是键值对 <K, V>，课堂编程重点就是继承 Mapper 与 Reducer 类',
    },
    {
      term: 'Shuffle',
      fullEn: 'Shuffle (Partition · Sort · Merge)',
      zhMeaning: '混洗（分区、排序、合并）',
      tip: '连接 Map 与 Reduce 的核心桥梁，最耗磁盘 I/O 和网络带宽',
    },
    {
      term: 'Combiner',
      fullEn: 'Combiner (Mini-Reducer)',
      zhMeaning: '本地归并器（局部 Reduce）',
      tip: '在 Map 端先做一次局部聚合，减少网络传输；但并非所有运算（如直接求均值）都能用',
    },
    {
      term: 'Data Locality',
      fullEn: 'Compute moves to Data',
      zhMeaning: '计算向数据靠拢（数据本地性）',
      tip: '因为网络带宽远低于本地磁盘带宽，发代码过去比搬运 PB 数据便宜得多',
    },
  ],
  ch09: [
    {
      term: 'RDD',
      fullEn: 'Resilient Distributed Dataset',
      zhMeaning: '弹性分布式数据集',
      tip: '只读、分区、可容错的内存抽象集合，靠血缘（Lineage）重算恢复而不是复制全量数据',
    },
    {
      term: 'DAG',
      fullEn: 'Directed Acyclic Graph',
      zhMeaning: '有向无环图',
      tip: 'Spark 会把所有惰性转换连成 DAG，遇到 Action 才真正触发划分 Stage 并执行',
    },
    {
      term: 'Transformation / Action',
      fullEn: 'Lazy Transformation vs Eager Action',
      zhMeaning: '转换操作（惰性）/ 行动操作（触发）',
      tip: 'map/filter/groupByKey 只记录步骤不干活；count/collect/saveAsTextFile 才真启动计算',
    },
    {
      term: 'Narrow / Wide Dependency',
      fullEn: 'Narrow vs Shuffle (Wide) Dependency',
      zhMeaning: '窄依赖（1:1）/ 宽依赖（Shuffle）',
      tip: 'Stage 划分铁律：从后往前倒推 DAG，每遇到一个宽依赖（Shuffle）就切开一个新 Stage',
    },
  ],
  ch10: [
    {
      term: 'Spout / Bolt',
      fullEn: 'Storm Topology: Spout & Bolt',
      zhMeaning: '数据喷口（源）/ 处理螺栓（算子）',
      tip: 'Storm 是“纯流”低延迟框架，数据一条条（Tuple）实时流动处理',
    },
    {
      term: 'DStream',
      fullEn: 'Discretized Stream',
      zhMeaning: '离散化数据流（微批）',
      tip: 'Spark Streaming 的核心抽象：把连续流按时间片切成一个个极小的 RDD 批次处理',
    },
    {
      term: 'Batch vs Streaming',
      fullEn: 'Batch Processing vs Stream Processing',
      zhMeaning: '批处理（先存后算）/ 流计算（边来边算）',
      tip: '批处理吞吐高、延迟高（分/小时）；流计算低延迟（毫秒/秒）、数据持续无界',
    },
    {
      term: 'Topology',
      fullEn: 'Streaming Topology / Job Graph',
      zhMeaning: '流计算拓扑（有向流图）',
      tip: '提交后常驻集群一直运行处理源源不断的数据，不像 MapReduce 算完就退出',
    },
  ],
};
