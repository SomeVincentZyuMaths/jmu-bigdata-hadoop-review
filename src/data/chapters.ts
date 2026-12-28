export type AppRoute = 'hub' | 'ch01' | 'ch03' | 'ch04' | 'ch05' | 'ch07' | 'ch09' | 'ch10';

export interface ExamPoint {
  id: string;
  label: string;
}

export interface ChapterMeta {
  id: AppRoute;
  chapterNum: number;
  code: string;
  shortTitle: string;
  title: string;
  summary: string;
  ready: boolean;
  hash: string;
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
      '信息爆炸与三大技术支撑、4V 特征交互卡、应用四大层面技术栈、四大计算模式，以及云计算与物联网关系图。',
    ready: true,
    hash: '#/ch01',
    highlights: ['4V 特征交互', '四大层面技术栈', '四大计算模式', '云 vs 物联网'],
    examPoints: [
      { id: 'c1-1', label: '大数据的定义、来源（信息爆炸、三大技术支撑、数据产生方式变革）' },
      { id: 'c1-2', label: '大数据 4V 特征（Volume / Velocity / Variety / Value）' },
      { id: 'c1-3', label: '大数据应用四大层面的关键技术' },
      { id: 'c1-4', label: '大数据四大计算模式' },
      { id: 'c1-5', label: '云计算与物联网的概念及二者关系' },
    ],
  },
  {
    id: 'ch03',
    chapterNum: 3,
    code: '第 3 章',
    shortTitle: 'HDFS',
    title: '分布式文件系统 HDFS',
    summary:
      '块切分与 3 副本机架放置模拟器、NameNode/DataNode/SecondaryNameNode 检查点合并播放器、读取与故障恢复流程。',
    ready: true,
    hash: '#/ch03',
    highlights: ['3 副本机架放置模拟', 'SNN 检查点动画', '读/写复制策略', '三种故障恢复'],
    examPoints: [
      { id: 'c3-1', label: 'HDFS 本质与块存储的概念、好处' },
      { id: 'c3-2', label: 'NameNode、DataNode 功能与 SNN 检查点工作原理' },
      { id: 'c3-3', label: '冗余存储三大优点与复制因子为 3 的存放策略' },
      { id: 'c3-4', label: '数据读取、复制策略与三种故障恢复方法' },
    ],
  },
  {
    id: 'ch04',
    chapterNum: 4,
    code: '第 4 章',
    shortTitle: 'HBase',
    title: '分布式数据库 HBase',
    summary:
      'HBase 与传统关系数据库 6 维对比、四维数据坐标探针、概念视图 ↔ 物理视图切换器、三层寻址与 RegionServer 写路径演示。',
    ready: true,
    hash: '#/ch04',
    highlights: ['四维数据坐标探针', '概念/物理视图切换', '三层寻址动画', 'MemStore/HLog/StoreFile'],
    examPoints: [
      { id: 'c4-1', label: 'HBase 与传统数据库 6 方面对比' },
      { id: 'c4-2', label: '数据模型与四维坐标（表/行/列族/列限定符/单元格/时间戳）' },
      { id: 'c4-3', label: '概念视图 vs 物理视图与列式存储实例' },
      { id: 'c4-4', label: '三层结构下客户端寻址访问过程' },
      { id: 'c4-5', label: 'RegionServer 读写原理（MemStore / HLog / StoreFile 刷新合并）' },
    ],
  },
  {
    id: 'ch05',
    chapterNum: 5,
    code: '第 5 章',
    shortTitle: 'NoSQL 数据库',
    title: 'NoSQL 数据库、CAP 与 BASE',
    summary: '三大特点、Web 2.0 痛点、四大类型 NoSQL 对比、CAP 三选二交互与 BASE 含义。',
    ready: true,
    hash: '#/ch05',
    highlights: ['CAP 三角形', '四大 NoSQL 类型', 'ACID vs BASE'],
    examPoints: [
      { id: 'c5-1', label: 'NoSQL 三大特点与关系型数据库不适用 Web 2.0 的原因' },
      { id: 'c5-2', label: '四大类型 NoSQL 对比与适用场合' },
      { id: 'c5-3', label: 'CAP 三选二与 BASE 含义' },
    ],
  },
  {
    id: 'ch07',
    chapterNum: 7,
    code: '第 7 章',
    shortTitle: 'MapReduce',
    title: '分布式计算框架 MapReduce',
    summary: 'WordCount 全流程动画（带 Combiner 开关）、计算向数据靠拢、关系自然连接运算。',
    ready: true,
    hash: '#/ch07',
    highlights: ['Map/Shuffle/Reduce', 'Combiner 开关对比', '自然连接'],
    examPoints: [
      { id: 'c7-1', label: 'Map/Reduce 函数输入输出与基本工作流程' },
      { id: 'c7-2', label: '计算向数据靠拢思想与 Combiner 作用' },
      { id: 'c7-3', label: 'MapReduce 实现关系自然连接' },
    ],
  },
  {
    id: 'ch09',
    chapterNum: 9,
    code: '第 9 章',
    shortTitle: 'Spark',
    title: '内存计算框架 Spark',
    summary: 'Hadoop 缺陷与 Spark 优点、生态组件、RDD 转换/行动分类、惰性求值与宽窄依赖 DAG 阶段划分。',
    ready: true,
    hash: '#/ch09',
    highlights: ['转换 vs 行动', '惰性求值 DAG', '宽窄依赖切 Stage'],
    examPoints: [
      { id: 'c9-1', label: 'Hadoop 缺陷、Spark 优点及实现方式' },
      { id: 'c9-2', label: 'RDD 转换与行动操作区别及常用 API' },
      { id: 'c9-3', label: '宽依赖 vs 窄依赖与 DAG 阶段划分' },
    ],
  },
  {
    id: 'ch10',
    chapterNum: 10,
    code: '第 10 章',
    shortTitle: '流计算',
    title: '实时流计算框架',
    summary: '流数据特点、批处理 vs 流计算、MapReduce 为何不适用、Storm 与 Spark Streaming。',
    ready: true,
    hash: '#/ch10',
    highlights: ['批处理 vs 流计算', '一般处理流程', 'Storm / Spark Streaming'],
    examPoints: [
      { id: 'c10-1', label: '流数据特点与批处理/流计算对比' },
      { id: 'c10-2', label: 'MapReduce 不适用流计算原因与两大框架' },
    ],
  },
];

export const READY_CHAPTERS = CHAPTERS.filter((c) => c.ready);
