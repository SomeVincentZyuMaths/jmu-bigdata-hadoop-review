export type AppRoute = 'hub' | 'compare' | 'ch01' | 'ch03' | 'ch04' | 'ch05' | 'ch07' | 'ch09' | 'ch10';

export interface ExamPoint {
  id: string;
  label: string;
  source: string;
}

export interface ChapterMeta {
  id: Exclude<AppRoute, 'hub' | 'compare'>;
  chapterNum: number;
  code: string;
  shortTitle: string;
  title: string;
  summary: string;
  ready: boolean;
  hash: string;
  pptSource: string;
  textbookSource: string;
  videoUrl: string;
  highlights: string[];
  examPoints: ExamPoint[];
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch01',
    chapterNum: 1,
    code: '第 1 章',
    shortTitle: '大数据概论',
    title: '大数据概论、云计算与物联网',
    summary:
      '大数据权威定义、三次信息化浪潮与三大技术支撑、4V 特征、应用四大层面（含安全与隐私保护）、四大计算模式总表、云计算与物联网概念及关系。',
    ready: true,
    hash: '#/ch01',
    pptSource: '大数据复习PPT(1).pptx · Slide 1',
    textbookSource: '林子雨第 3 版 · 第 1 章 (P5-P41)',
    videoUrl: './videos/01_ch01.mp4',
    highlights: ['4V 与存储阶梯', '四大层面(含安全)', '四大计算模式总表', '云/物联网分层'],
    examPoints: [
      { id: 'c1-1', label: '大数据问题的定义和来源（信息爆炸、三大技术支撑、数据产生方式变革）', source: 'PPT S1 · 教材 Ch1 P5-P10' },
      { id: 'c1-2', label: '大数据问题的特点（大数据的概念、4V 特征）', source: 'PPT S1 · 教材 Ch1 P41' },
      { id: 'c1-3', label: '大数据应用四大层面的关键技术（含数据安全和隐私保护）', source: 'PPT S1 · 教材 §1.4.2' },
      { id: 'c1-4', label: '大数据四大计算模式（批处理、流计算、图计算、查询分析）', source: 'PPT S1 · 教材 Ch1 P25' },
      { id: 'c1-5', label: '云计算与物联网的概念及二者之间的关系', source: 'PPT S1 · 教材 Ch1 P27-P38' },
    ],
  },
  {
    id: 'ch03',
    chapterNum: 3,
    code: '第 3 章',
    shortTitle: 'HDFS',
    title: '分布式文件系统 HDFS',
    summary:
      'HDFS 本质与三大局限、块存储概念与好处、NN/DN 职责与 SNN 检查点合并、冗余存储优点与 3 副本双口径策略、6 步读写与 Pipeline 复制、三种故障恢复。',
    ready: true,
    hash: '#/ch03',
    pptSource: '大数据复习PPT(1).pptx · Slide 2',
    textbookSource: '林子雨第 3 版 · 第 3 章 (P8-P33)',
    videoUrl: './videos/02_ch03.mp4',
    highlights: ['3 副本机架模拟', '读写 6 步 Pipeline', 'SNN 检查点动画', '三种故障恢复'],
    examPoints: [
      { id: 'c3-1', label: 'HDFS 的本质：分布式文件系统及三大局限性', source: 'PPT S2 · 教材 §3.1' },
      { id: 'c3-2', label: 'HDFS 块存储的概念和好处（64MB/128MB、最小化寻址开销）', source: 'PPT S2 · 教材 Ch3 P8' },
      { id: 'c3-3', label: '名称节点（NameNode）和数据节点（DataNode）的功能', source: 'PPT S2 · 教材 Ch3 P9-P12' },
      { id: 'c3-4', label: '第二名称节点（SNN）的意义和 Checkpoint 工作原理', source: 'PPT S2 · 教材 Ch3 P13' },
      { id: 'c3-5', label: '冗余存储的三大优点', source: 'PPT S2 · 教材 Ch3 P23' },
      { id: 'c3-6', label: '冗余复制因子为 3 时的数据存放策略（含双口径对比）', source: 'PPT S2 · 教材 Ch3 P24' },
      { id: 'c3-7', label: '数据的读取（6 步+拓扑距离）与写入复制（Pipeline）策略', source: 'PPT S2 · 教材 Ch3 P25-P33' },
      { id: 'c3-8', label: 'HDFS 中三种可能的错误（NN/DN/数据块）和恢复方法', source: 'PPT S2 · 教材 Ch3 P26-P28' },
    ],
  },
  {
    id: 'ch04',
    chapterNum: 4,
    code: '第 4 章',
    shortTitle: 'HBase',
    title: '分布式数据库 HBase',
    summary:
      '与传统数据库 6 维对比表、6 概念定义与四维坐标（支持 Put 动态写入与 com.cnn.www 原例）、行存 vs 列存磁盘实例、三层寻址与 2^34 计算、RegionServer 读写/刷新/合并状态机。',
    ready: true,
    hash: '#/ch04',
    pptSource: '大数据复习PPT(1).pptx · Slide 3',
    textbookSource: '林子雨第 3 版 · 第 4 章 (P9-P41)',
    videoUrl: './videos/03_ch04.mp4',
    highlights: ['com.cnn.www 原例', '行存 vs 列存实例', '三层寻址 2^34', 'MemStore 状态机'],
    examPoints: [
      { id: 'c4-1', label: 'HBase 与传统数据库的 6 方面不同', source: 'PPT S3 · 教材 Ch4 P9-P11' },
      { id: 'c4-2', label: 'HBase 数据模型 6 概念与四维数据坐标（含时间戳 64 位降序）', source: 'PPT S3 · 教材 Ch4 P13-P16' },
      { id: 'c4-3', label: 'HBase 概念视图与物理视图的不同（com.cnn.www 原例）', source: 'PPT S3 · 教材 Ch4 P17-P18' },
      { id: 'c4-4', label: 'HBase 列式存储的磁盘布局实例与三大优势', source: 'PPT S3 · 教材 Ch4 P19-P22' },
      { id: 'c4-5', label: 'HBase 三层结构下客户端访问过程与 2^34 最大 Region 计算', source: 'PPT S3 · 教材 Ch4 P27-P29' },
      { id: 'c4-6', label: 'RegionServer 工作原理（读写、MemStore/HLog/StoreFile、刷新与合并）', source: 'PPT S3 · 教材 Ch4 P31-P41' },
    ],
  },
  {
    id: 'ch05',
    chapterNum: 5,
    code: '第 5 章',
    shortTitle: 'NoSQL 数据库',
    title: 'NoSQL 数据库、CAP 与 BASE',
    summary:
      '三大特点、Web 2.0 三大痛点与 RDBMS 四特性不适用详解、RDBMS vs NoSQL 双向优劣对比、四大类型 NoSQL 全表、真·CAP 剪网线断网模拟与 BASE 原则。',
    ready: true,
    hash: '#/ch05',
    pptSource: '大数据复习PPT(1).pptx · Slide 4',
    textbookSource: '林子雨第 3 版 · 第 5 章 (P4-P34)',
    videoUrl: './videos/04_ch05.mp4',
    highlights: ['真·CAP 剪网线模拟', 'RDBMS 不适用 4 特性', '四大 NoSQL 全表', 'ACID vs BASE'],
    examPoints: [
      { id: 'c5-1', label: 'NoSQL 数据库三大特点', source: 'PPT S4 · 教材 §5.1' },
      { id: 'c5-2', label: '关系型数据库不满足 Web 2.0 应用的三大原因', source: 'PPT S4 · 教材 Ch5 P6' },
      { id: 'c5-3', label: '关系型数据库四大特性（事务/实时性/SQL/模式）为何不适用于 Web 2.0', source: 'PPT S4 · 教材 Ch5 P9' },
      { id: 'c5-4', label: 'NoSQL 数据库与关系型数据库双向优劣势比较', source: 'PPT S4 · 教材 Ch5 P13-P14' },
      { id: 'c5-5', label: '四大类型 NoSQL 名称、数据模型特点、适用场合与优缺点', source: 'PPT S4 · 教材 Ch5 P15-P18' },
      { id: 'c5-6', label: 'CAP 的定义（一致性、可用性、分区容错性）', source: 'PPT S4 · 教材 Ch5 P27-P28' },
      { id: 'c5-7', label: 'CAP 三选二的实现方法与代表性产品', source: 'PPT S4 · 教材 Ch5 P29-P32' },
      { id: 'c5-8', label: 'BASE 的具体含义（基本可用、软状态、最终一致性）', source: 'PPT S4 · 教材 Ch5 P34' },
    ],
  },
  {
    id: 'ch07',
    chapterNum: 7,
    code: '第 7 章',
    shortTitle: 'MapReduce',
    title: '分布式计算框架 MapReduce',
    summary:
      '与 Hadoop/HDFS/YARN 关系、Map/Reduce 具体输入输出与处理过程、Map+Reduce 两端 Shuffle 详细机制、计算向数据靠拢、Combiner（含均值陷阱反例）与自然连接。',
    ready: true,
    hash: '#/ch07',
    pptSource: '大数据复习PPT(1).pptx · Slide 5',
    textbookSource: '林子雨第 3 版 · 第 7 章 (P4-P29)',
    videoUrl: './videos/05_ch07.mp4',
    highlights: ['两端 Shuffle 详解', 'Combiner 均值反例', '计算向数据靠拢', '一对多自然连接'],
    examPoints: [
      { id: 'c7-1', label: 'MapReduce 与 Hadoop（HDFS / YARN）的关系', source: 'PPT S5 · 教材 Ch7 P4' },
      { id: 'c7-2', label: 'Map 与 Reduce 函数的输入、输出与处理过程（含字节偏移实例）', source: 'PPT S5 · 教材 Ch7 P7-P8' },
      { id: 'c7-3', label: 'MapReduce 基本工作流程（Map、两端 Shuffle 详细阶段、Reduce）', source: 'PPT S5 · 教材 Ch7 P12-P18' },
      { id: 'c7-4', label: '什么是“计算向数据靠拢”及采用原因', source: 'PPT S5 · 教材 Ch7 P7' },
      { id: 'c7-5', label: 'Combiner 作用、WordCount 开/关区别及求均值陷阱反例', source: 'PPT S5 · 教材 Ch7 P25-P26' },
      { id: 'c7-6', label: 'MapReduce 的关系自然连接运算（含一对多与无匹配丢弃）', source: 'PPT S5 · 教材 Ch7 P28-P29' },
    ],
  },
  {
    id: 'ch09',
    chapterNum: 9,
    code: '第 9 章',
    shortTitle: 'Spark',
    title: '内存计算框架 Spark',
    summary:
      'Hadoop 缺陷与 Spark 优点及实现方式（含多线程复用 JVM）、五大生态组件架构、RDD/DAG 与血缘容错、完整转换/行动 API 对照表、真·宽窄依赖 SVG 分区连线与逆向切 Stage。',
    ready: true,
    hash: '#/ch09',
    pptSource: '大数据复习PPT(1).pptx · Slide 6',
    textbookSource: '林子雨第 3 版 · 第 10 章 (P8-P35)',
    videoUrl: './videos/06_ch09.mp4',
    highlights: ['五大生态架构', '完整 API 分类表', '宽窄依赖 SVG 分区', '逆向切 Stage 模拟'],
    examPoints: [
      { id: 'c9-1', label: 'Hadoop 的缺陷与 Spark 的优点及其实现方式（内存/DAG/多线程）', source: 'PPT S6 · 教材 Ch10 P8-P11' },
      { id: 'c9-2', label: 'Spark 生态系统的五大组件与其功能', source: 'PPT S6 · 教材 Ch10 P12-P15' },
      { id: 'c9-3', label: 'RDD 与 DAG 的基本概念（含血缘 Lineage 容错机制）', source: 'PPT S6 · 教材 Ch10 P17-P22' },
      { id: 'c9-4', label: 'RDD 转换操作与行动操作的区别', source: 'PPT S6 · 教材 Ch10 P23-P25' },
      { id: 'c9-5', label: 'RDD 常用转换与行动 API 完整分类表（含 reduce vs reduceByKey）', source: 'PPT S6 · 教材 Ch10 P24-P25' },
      { id: 'c9-6', label: 'RDD 惰性调用与 DAG 的构建过程', source: 'PPT S6 · 教材 Ch10 P26' },
      { id: 'c9-7', label: '宽依赖与窄依赖定义、join 边界条件与 DAG Stage 划分', source: 'PPT S6 · 教材 Ch10 P28-P35' },
    ],
  },
  {
    id: 'ch10',
    chapterNum: 10,
    code: '第 10 章',
    shortTitle: '流计算',
    title: '实时流计算框架',
    summary:
      '流数据 5 大完整特点、批处理 vs 流计算 5 维完整表、MapReduce 不适用原因、教材 3 阶段与工程 4 步流程、Storm 架构与 Spark Streaming 微批/窗口时间轴模拟。',
    ready: true,
    hash: '#/ch10',
    pptSource: '大数据复习PPT(1).pptx · Slide 7',
    textbookSource: '林子雨第 3 版 · 第 11 章 (P4-P46)',
    videoUrl: './videos/07_ch10.mp4',
    highlights: ['流数据 5 大特点', '批 vs 流 5 维表', '纯流 vs 微批模拟器', 'Storm 架构与窗口'],
    examPoints: [
      { id: 'c10-1', label: '流数据的 5 大完整特点', source: 'PPT S7 · 教材 Ch11 P4-P9' },
      { id: 'c10-2', label: '传统批处理与流计算的 5 维核心不同', source: 'PPT S7 · 教材 Ch11 P10' },
      { id: 'c10-3', label: 'MapReduce 为什么不适用于流计算', source: 'PPT S7 · 教材 Ch11 P10/P25' },
      { id: 'c10-4', label: '流计算一般处理流程（教材 3 阶段 + 工程 4 步）', source: 'PPT S7 · 教材 Ch11 P12-P14' },
      { id: 'c10-5', label: '两大流计算框架：Storm（含体系架构）与 Spark Streaming（含窗口）', source: 'PPT S7 · 教材 Ch11 P24-P44' },
    ],
  },
];

export const ALL_EXAM_POINTS = CHAPTERS.flatMap((ch) =>
  ch.examPoints.map((pt) => ({ ...pt, chapter: ch }))
);
