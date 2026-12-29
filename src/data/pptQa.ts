import type { AppRoute } from './chapters';

export type ChapterId = Exclude<AppRoute, 'hub' | 'compare'>;

export interface PptQaItem {
  /** 与 CHAPTERS.examPoints 的 id 一一对应，便于实时同步掌握打卡 */
  id: string;
  /** 对应 PPT 该页的序号（1-based） */
  index: number;
  /** 严格保留老师复习 PPT 原文表述 */
  pptQuestion: string;
  /** 课件与教材溯源 */
  source: string;
  /** 高频阅卷采分关键词 */
  keywords: string[];
  /** 小白直觉提示（三态模式切换为“小白讲”时高亮） */
  noviceHint: string;
  /** 考前一句话速记（三态模式切换为“一句话”时高亮） */
  oneLiner: string;
  /** 可直接写上期末试卷的分点标准答案 */
  answer: string;
  /** 考场高频避坑提示（可选） */
  pitfall?: string;
}

export const PPT_QA_BY_CHAPTER: Record<ChapterId, PptQaItem[]> = {
  ch01: [
    {
      id: 'c1-1',
      index: 1,
      pptQuestion: '大数据问题的定义和来源（信息爆炸，三大技术支撑，数据产生方式变革）',
      source: 'PPT Slide 1 · 第 1 条 · 教材 Ch1 P5-P10',
      keywords: ['第三次信息化浪潮', '信息爆炸', '存储容量增加', 'CPU 能力提升', '网络带宽增加', '运营式/UGC/感知式'],
      noviceHint:
        '为什么突然冒出“大数据”？因为手机、网购和监控摄像头每天产生的数据量像洪水决堤（信息爆炸），同时硬盘越来越大、CPU 越来越快、网速越来越宽，人类终于有能力把这些数据存下来并分析。',
      oneLiner:
        '大数据源于第三次信息化浪潮（信息爆炸），背后有存储/CPU/带宽三大技术支撑，数据产生历经“运营式 → UGC → 感知式”三阶段。',
      answer: `1. 大数据问题的定义：
指随着数据规模爆发式增长，单机或常规软件工具已无法在可接受的时间范围内完成捕捉、管理和处理，必须借助分布式存储与并行计算等新模式来挖掘数据价值的问题。

2. 时代背景（三次信息化浪潮与信息爆炸）：
• 第一次浪潮（1980 年前后，个人计算机）解决“信息处理”；
• 第二次浪潮（1995 年前后，互联网）解决“信息传输”；
• 第三次浪潮（2010 年前后，物联网、云计算、大数据）直面“信息爆炸”问题，数据量迈入 PB / EB / ZB 时代。

3. 大数据背后的三大技术支撑（教材原话）：
（1）存储设备容量不断增加（且单位存储成本大幅下降）；
（2）CPU 处理能力大幅提升；
（3）网络带宽不断增加。

4. 数据产生方式的三个变革阶段：
（1）运营式系统阶段：由企业业务系统主动记录产生（如超市收银、银行交易、ERP）；
（2）用户原创内容阶段（UGC / Web 2.0）：网民通过微博、论坛、博客、短视频主动生产海量内容；
（3）感知式系统阶段：物联网与各类传感器普及，设备全天候自动采集环境与运行数据，引发数据量指数级跃升。`,
      pitfall: '三大技术支撑请按教材原话写“存储设备容量不断增加、CPU 处理能力大幅提升、网络带宽不断增加”，不要漏掉任何一项。',
    },
    {
      id: 'c1-2',
      index: 2,
      pptQuestion: '大数据问题的特点（大数据的概念，4V）',
      source: 'PPT Slide 1 · 第 2 条 · 教材 Ch1 P14 / P41',
      keywords: ['常规软件工具无法处理', 'Volume 数据量大', 'Velocity 处理速度快', 'Variety 数据类型多', 'Value 价值密度低'],
      noviceHint:
        '把 4V 记成“大、快、杂、稀”：体量大得装不下、来得快得要求 1 秒内出结果、视频文字日志啥格式都有、像一吨金矿石里只有几克真金。',
      oneLiner: '大数据 = 常规工具在限定时间内搞不定的信息资产；4V = Volume 大、Velocity 快、Variety 多、Value 价值密度低但总价值高。',
      answer: `1. 大数据的权威概念（麦肯锡 / Gartner 教材口径）：
指无法在一定时间范围内用常规软件工具进行捕捉、管理和处理的数据集合，是需要新处理模式才能具有更强的决策力、洞察发现力和流程优化能力的海量、高增长率和多样化的信息资产。

2. 大数据的 4V 特征：
（1）数据量大（Volume）：数据体量巨大，从 TB 级别跃升到 PB、EB 甚至 ZB 级别；
（2）数据类型繁多（Variety）：不仅包含传统数据库里的结构化数据，还包含大量半结构化（XML/JSON/日志）和非结构化数据（图片、音频、视频、网页文本）；
（3）处理速度快（Velocity）：遵循“1 秒定律”，要求从海量数据中快速获取高价值信息，实时性要求高；
（4）价值密度低（Value）：在海量连续数据（如数小时监控视频）中真正有价值的信息占比很低，但经过提纯挖掘后总体商业价值巨大。`,
      pitfall: 'Value 切忌只写“价值高”！核心得分点是“价值密度低，但总体价值巨大”。',
    },
    {
      id: 'c1-3',
      index: 3,
      pptQuestion: '大数据应用四大层面的关键技术',
      source: 'PPT Slide 1 · 第 3 条 · 教材 Ch1 §1.4.2',
      keywords: ['数据采集与预处理', '数据存储与管理', '数据分析/挖掘与可视化', '数据安全和隐私保护'],
      noviceHint:
        '像开一家大餐馆：先进货洗菜（采集预处理）→ 放进冷库分类（存储管理）→ 炒菜摆盘（分析挖掘可视化）→ 全程做好食品卫生与防盗（安全与隐私保护）。',
      oneLiner: '四大层面：①数据采集与预处理 ②数据存储与管理 ③数据分析、挖掘与可视化 ④数据安全和隐私保护。',
      answer: `按照教材 §1.4.2，大数据应用四大层面及其核心关键技术如下：

1. 数据采集与预处理：
• 负责从多源异构数据源（日志、数据库、传感器、网页）实时或批量采集数据，并完成清洗、去重、格式转换与集成；
• 代表工具：Flume、Sqoop、Kafka、Kettle。

2. 数据存储与管理：
• 利用分布式文件系统、分布式数据库与 NoSQL 系统解决海量、多类型数据的可靠存储与高效访问；
• 代表技术：HDFS、HBase、MongoDB、Redis、Hive。

3. 数据分析、挖掘与可视化：
• 运用分布式计算框架、统计分析、机器学习与数据挖掘算法提炼规律，并通过图表/大屏直观呈现决策结果；
• 代表技术：MapReduce、Spark、Storm、Flink、MLlib、ECharts / Tableau。

4. 数据安全和隐私保护：
• 保障大数据全生命周期的机密性、完整性、可用性与个人隐私合规，防止数据泄露与滥用；
• 代表技术：访问控制、数据加密、数据脱敏、差分隐私、安全审计。`,
      pitfall: '学生最容易背完前 3 层就停笔，千万别漏掉第 4 层“数据安全和隐私保护”！',
    },
    {
      id: 'c1-4',
      index: 4,
      pptQuestion: '大数据四大计算模式',
      source: 'PPT Slide 1 · 第 4 条 · 教材 Ch1 P25',
      keywords: ['批处理计算', '流计算', '图计算', '查询分析计算', 'MapReduce/Spark/Storm/Pregel/Dremel'],
      noviceHint:
        '四种算数据的方式：攒一大堆晚上统一算（批处理）、来一条立刻算一条（流计算）、顺着人际关系网一层层找（图计算）、随时敲 SQL 秒查报表（查询分析）。',
      oneLiner: '四大计算模式：批处理（静态海量）、流计算（实时无界）、图计算（节点边关联）、查询分析（交互 OLAP）。',
      answer: `大数据领域针对不同数据特征与时效需求，归纳为四大计算模式：

1. 批处理计算（Batch Processing）：
• 解决问题：针对大规模静态历史数据的批量离线处理，采用“先存储后计算”；
• 代表框架：Hadoop MapReduce、Apache Spark。

2. 流计算（Stream Processing）：
• 解决问题：针对实时持续到达的无界数据流，采用“边到达边计算”，提供毫秒~秒级低延迟响应；
• 代表框架：Apache Storm、Spark Streaming、Apache Flink。

3. 图计算（Graph Processing）：
• 解决问题：针对社交网络、网页链接、知识图谱等大规模图结构数据（顶点与边）进行多轮迭代遍历与关联分析；
• 代表框架：Google Pregel、Spark GraphX、Giraph。

4. 查询分析计算（Query & OLAP Analysis）：
• 解决问题：针对海量数据集提供秒级交互式即席 SQL 查询与多维汇总分析；
• 代表系统：Google Dremel、Apache Hive、Impala、Cassandra / Presto。`,
    },
    {
      id: 'c1-5',
      index: 5,
      pptQuestion: '云计算的概念，物联网的概念，云计算与物联网之间的关系',
      source: 'PPT Slide 1 · 第 5 条 · 教材 Ch1 P27-P38',
      keywords: ['按需服务资源池', 'IaaS/PaaS/SaaS', '公有/私有/混合云', '感知/网络/处理/应用层', '数据来源', '存储与计算支撑'],
      noviceHint:
        '把整个智能世界看成一个人：物联网是眼睛耳朵皮肤（到处采集数据），云计算是强壮的骨架肌肉（提供算力和大仓库），大数据则是大脑（负责思考分析）。',
      oneLiner: '云计算按需提供共享算力与存储（IaaS/PaaS/SaaS）；物联网经四层架构连接万物；云给物提供算力存储，物给云提供海量数据与场景。',
      answer: `1. 云计算的概念：
• 定义：通过网络以按需、易扩展、可计量的服务方式，向用户提供共享的虚拟化计算、存储、网络与软件资源池；
• 三种服务模式：IaaS（基础设施即服务）、PaaS（平台即服务）、SaaS（软件即服务）；
• 三种部署模式：公有云、私有云、混合云。

2. 物联网（IoT）的概念：
• 定义：通过 RFID、红外感应器、GPS、激光扫描器等信息传感设备，按约定协议将任何物品与互联网相连接，进行信息交换和通信，以实现智能化识别、定位、跟踪、监控和管理的网络；
• 四层体系架构（自底向上）：感知层（采集数据）→ 网络层（传输数据）→ 处理层（分析处理）→ 应用层（行业应用）。

3. 云计算与物联网之间的关系（相辅相成）：
（1）云计算是物联网的后台支撑：物联网接入海量终端设备产生庞大数据，需要云计算提供弹性、低成本的海量存储与大规模并行计算能力；
（2）物联网是云计算的重要数据来源与落地出口：物联网源源不断采集真实世界数据，为云计算和大数据分析提供持续的业务需求与丰富应用场景；
（3）结合大数据三者关系：物联网采集数据（感官），云计算提供底层设施（骨架），大数据挖掘价值（大脑）。`,
    },
  ],

  ch03: [
    {
      id: 'c3-1',
      index: 1,
      pptQuestion: 'HDFS的本质：分布式文件系统',
      source: 'PPT Slide 2 · 第 1 条 · 教材 Ch3 §3.1',
      keywords: ['GFS 开源实现', '廉价商用硬件', '流式大文件', '一次写入多次读取', '三大局限性'],
      noviceHint:
        'HDFS 就是把几百台普通电脑的硬盘拼成一块“逻辑上的超大硬盘”，专攻大文件顺序读写，但不擅长伺候低延迟和海量碎小文件。',
      oneLiner: 'HDFS 是面向廉价集群、WORM 大文件流式读写的分布式文件系统；三大局限：不适低延迟、不适海量小文件、不支持多用户并发写与随机修改。',
      answer: `1. HDFS 的本质：
HDFS（Hadoop Distributed File System）是 Apache Hadoop 的核心底层组件，是 Google GFS（Google File System）的开源实现。它是一种运行在廉价商用硬件集群上的、高度容错的分布式文件系统，对外屏蔽多台机器的物理分布，提供统一的文件目录命名空间。

2. 核心设计目标与特性：
（1）兼容廉价商用硬件，将硬件故障视为常态并通过多副本自动容错；
（2）支持流式数据访问与高吞吐量，专为 TB/PB 级大文件优化；
（3）采用“一次写入、多次读取（WORM）”的简单一致性模型。

3. HDFS 的三大局限性（高频必考）：
（1）不适合低延迟的数据访问（如毫秒级在线交易响应）；
（2）无法高效存储大量小文件（每个文件/块都会在 NameNode 内存中占用约 150 字节元数据，海量小文件会迅速撑爆 NameNode 内存）；
（3）不支持多用户并发写入，也不支持对文件任意位置的随机修改（仅支持文件末尾追加 Append）。`,
    },
    {
      id: 'c3-2',
      index: 2,
      pptQuestion: 'HDFS块存储的概念和好处',
      source: 'PPT Slide 2 · 第 2 条 · 教材 Ch3 P8',
      keywords: ['固定大小块', '64MB / 128MB', '最小化寻址开销', '支持大规模文件', '简化系统设计', '适合数据备份'],
      noviceHint:
        '就像搬家时把一整套厚重百科全书按固定页数装箱：单箱够大（64MB/128MB）减少来回跑趟数，且一个大文件可以分散装进多辆货车。',
      oneLiner: '将大文件切为 64MB/128MB 固定块以最小化寻址开销；三大好处：支持大规模文件、简化系统设计、适合数据备份（最后一块不浪费空间）。',
      answer: `1. HDFS 块存储的概念：
HDFS 默认将存入的大文件切分为若干个固定大小的数据块（Block）进行分布式存储，每个块作为独立的存储与容错单元（林子雨教材第 3 版默认 64MB，Hadoop 2.x/3.x 默认 128MB）。之所以远大于普通磁盘的 4KB 块，核心目的是“最小化磁盘寻址开销”，让磁盘传输时间远大于寻道时间。

2. HDFS 采用块存储的三大好处：
（1）支持大规模文件存储：单个文件的大小不再受限于集群中任意单台机器的磁盘容量，一个超大文件可以拆分成多个块分散存储在整个集群的不同节点上；
（2）简化系统设计：以固定大小的“块”而非可变大小的“文件”作为存储、调度和元数据管理的统一基本单位，大幅降低了存储空间分配与元数据管理的复杂度；
（3）适合数据备份与容错：以块为单位在多个节点间复制冗余副本非常方便，容易实现高容错与高可用；并且如果文件大小不足一个完整块（或最后一个块不满），仅占用其实际大小的磁盘空间，不会浪费存储。`,
    },
    {
      id: 'c3-3',
      index: 3,
      pptQuestion: '名称节点和数据节点的功能',
      source: 'PPT Slide 2 · 第 3 条 · 教材 Ch3 P9-P12',
      keywords: ['主从架构', '命名空间目录树', 'FsImage / EditLog', '块位置动态重建', '实际数据块存储', 'Heartbeat 心跳', 'Block Report'],
      noviceHint:
        'NameNode 是只管总账本的“图书馆馆长”，不亲自搬书；DataNode 是各个书架旁的“图书管理员”，存着真书并定时向馆长报平安。',
      oneLiner: 'NN 管命名空间与 FsImage/EditLog（块位置由启动时 DN 上报重建）；DN 存实际块、响应读写、定期发心跳与块报告。',
      answer: `HDFS 采用主从（Master/Slave）架构，由名称节点（NameNode）和数据节点（DataNode）协同工作：

1. 名称节点（NameNode，Master）的核心功能：
（1）管理整个文件系统的命名空间（目录树结构）以及文件与数据块的映射关系；
（2）维护两大核心元数据文件：FsImage（文件系统元数据镜像快照）与 EditLog（记录增删改操作的编辑日志）；
（3）负责客户端读写请求的元数据调度、副本数量监控、块复制与故障恢复指令下发；
（4）高频细节：数据块到具体 DataNode 的物理位置映射“不持久化”在 FsImage 中，而是在集群启动时由各 DataNode 主动上报块报告（Block Report）在 NameNode 内存中动态重建。

2. 数据节点（DataNode，Slave）的核心功能：
（1）是真正存储底层数据块（Block）的工作节点，在本地 Linux 文件系统中保存块文件及其校验和；
（2）直接响应客户端的数据块读取与写入请求，并根据 NameNode 指令执行块的创建、删除和复制；
（3）定期向 NameNode 发送心跳信息（Heartbeat，默认每 3 秒一次）表明自身存活，并定期上报本地所存全部数据块的列表（Block Report）。`,
    },
    {
      id: 'c3-4',
      index: 4,
      pptQuestion: '第二名称节点的意义和工作原理',
      source: 'PPT Slide 2 · 第 4 条 · 教材 Ch3 P13',
      keywords: ['不是热备', '合并 FsImage 与 EditLog', '缩短 NN 重启时间', '冷备份', 'edits.new 滚动', 'FsImage.ckpt 回传'],
      noviceHint:
        'SNN 不是替补馆长，而是每隔一小时把馆长桌上堆成山的零散便签（EditLog）重新誊抄进总目录（FsImage）的秘书，防止明天开馆翻便签翻到天黑。',
      oneLiner: '意义：定期合并日志缩短 NN 重启时间 + 冷备份（非热备！）；原理：滚动 edits.new → SNN 拉取旧镜像与日志合并 → 回传覆盖。',
      answer: `1. 第二名称节点（SecondaryNameNode，SNN）的两大意义：
（1）分担 NameNode 压力，防止 EditLog 无限膨胀：若长期不合并，EditLog 会变得极其庞大，导致 NameNode 下次重启回放日志耗时极长；SNN 定期协助执行 Checkpoint 合并，大幅缩短 NN 重启恢复时间；
（2）作为元数据的“冷备份”辅助恢复：SNN 本地保存了最近一次合并生成的 FsImage 快照，当 NameNode 硬盘彻底损毁时可辅助恢复大部分元数据。
（注意：SNN 绝不是 NameNode 的实时热备节点，无法在 NN 宕机时自动秒切接管，且可能丢失上次 Checkpoint 之后的最新日志。）

2. Checkpoint（检查点）工作原理 5 步流程：
（1）触发条件：当达到预定时间间隔或 EditLog 大小阈值时，SNN 向 NameNode 发出检查点请求；
（2）日志滚动：NameNode 停止向旧 EditLog 写入，立即新建一个空的 edits.new 承接后续所有新写操作；
（3）拉取文件：SNN 通过 HTTP GET 从 NameNode 拉取当前的 FsImage 和已冻结的旧 EditLog；
（4）内存合并：SNN 将 FsImage 加载到自身内存，逐条回放旧 EditLog 中的修改记录，生成一份全新的镜像文件 FsImage.ckpt；
（5）回传替换：SNN 通过 HTTP POST 将 FsImage.ckpt 回传给 NameNode，NameNode 用它原子替换旧 FsImage，同时把 edits.new 重命名为新的 EditLog。`,
      pitfall: '选择题/判断题极爱挖坑“SNN 是 NameNode 的热备份”——错！它是辅助合并节点 + 冷备份；真正的双 NN 热备是 Hadoop 2.x/3.x HA。',
    },
    {
      id: 'c3-5',
      index: 5,
      pptQuestion: '冗余存储的三大优点',
      source: 'PPT Slide 2 · 第 5 条 · 教材 Ch3 P23',
      keywords: ['加快数据传输速度', '容易检查数据错误', '保证数据可靠性'],
      noviceHint:
        '重要笔记复印 3 份分给 3 个室友：大家一起查资料更快、互相对照能立刻发现哪份印糊了、丢了一份还有两份兜底。',
      oneLiner: '冗余存储三大优点：①加快数据传输速度 ②容易检查数据错误 ③保证数据可靠性。',
      answer: `HDFS 默认将每个数据块保存多个冗余副本（默认复制因子为 3），其三大优点（教材原口径）为：

1. 加快数据传输速度：
当多个客户端并发读取同一文件或访问不同数据块时，可以从分布在不同节点上的多个副本并行读取，有效分摊单节点 I/O 与网络瓶颈，提高整体读取吞吐量。

2. 容易检查数据错误：
廉价商用磁盘容易出现静默位翻转或扇区损坏；系统通过校验和及多副本之间的数据比对，能够快速发现损坏的数据块并用健康副本替换修复。

3. 保证数据可靠性：
分布式集群中节点宕机、硬盘报废或机架断电属于常态；通过多副本跨节点、跨机架冗余存放，即使个别节点或整座机架故障，数据依然完整可用、不会丢失。`,
    },
    {
      id: 'c3-6',
      index: 6,
      pptQuestion: '冗余复制因子为3时的数据存放策略',
      source: 'PPT Slide 2 · 第 6 条 · 教材 Ch3 P24',
      keywords: ['机架感知', '本地节点', '不同机架', '同机架另一节点', '双口径说明'],
      noviceHint:
        '既不能全放同一个柜子（整柜着火全灭），也不能全放三个不同楼（传数据跑断腿），所以折中为“跨 2 个机架放 3 份”。',
      oneLiner: 'Hadoop 机架感知：第 1 份放本地节点 → 第 2 份放不同机架 → 第 3 份放与第 2 份同机架的另一节点（跨 2 机架兼顾容灾与写带宽）。',
      answer: `HDFS 通过“机架感知（Rack Awareness）”机制在可靠性与跨机架写带宽之间取得平衡。当冗余复制因子为 3 时，存放策略如下：

1. 第 1 个副本：
• 若客户端位于集群内部某 DataNode 上，则直接存放在该本地节点（就近写入，零网络开销）；
• 若客户端位于集群外部，则由 NameNode 随机选择一个不太忙、磁盘不太满的节点存放。

2. 第 2 个副本：
存放在与第 1 个副本“不同机架”上的某个随机节点（防止整座机架断电或交换机故障导致数据全丢）。

3. 第 3 个副本：
存放在与第 2 个副本“相同机架”的另一个不同节点上（这样整个写入过程只需跨机架传输一次，兼顾了跨机架容灾与降低核心交换机带宽消耗）。

4. 其余副本（若复制因子 > 3）：
随机分布在集群其他节点上，但避免在同一机架内过度集中。`,
      pitfall: '双口径提醒：上述为 Apache Hadoop 官方与新版标准（第 2、3 份同机架）；林子雨教材部分旧印刷版曾写作“第 2 份与第 1 份同机架、第 3 份放不同机架”，无论哪种本质都是“3 个副本分散在 2 个不同机架上”，答题按官方口径写并点出“跨 2 机架”最稳妥。',
    },
    {
      id: 'c3-7',
      index: 7,
      pptQuestion: '数据的读取与复制策略',
      source: 'PPT Slide 2 · 第 7 条 · 教材 Ch3 P25-P33',
      keywords: ['网络拓扑距离', '就近读取', '6 步读文件', '64KB Packet', 'Pipeline 流水线', '反向 ACK'],
      noviceHint:
        '读数据像点外卖，优先选离你最近的那家店（拓扑距离最短）；写数据像消防员接力传水桶（Pipeline），一人刚接到一桶就往后传，传到底后再一级级回喊“收到”（ACK）。',
      oneLiner: '读：查 NN 拿按拓扑距离（0/2/4/6）排序的块列表，直连最近 DN 读；写：拆 64KB Packet 建 DN1→DN2→DN3 Pipeline 边收边传，ACK 反向回传。',
      answer: `一、数据的读取策略（6 步流程 + 就近读取）：
1. 客户端调用 FileSystem.open() 向 NameNode 请求打开文件；
2. NameNode 校验权限并返回文件前若干数据块的元数据及副本位置列表；
3. 就近读取核心策略：NameNode 按“网络拓扑距离”对副本从近到远排序（同一节点=0、同机架不同节点=2、同数据中心不同机架=4、跨数据中心=6）；
4. 客户端创建 FSDataInputStream，直接连接距离最近的 DataNode 并行/顺序读取数据块（不经 NameNode 转发数据）；
5. 若当前副本读取失败或校验和出错，客户端自动切换至列表中下一个健康副本并上报 NameNode；
6. 所有块读取完毕后关闭输入流。

二、数据的写入与流水线复制策略（Pipeline）：
1. 客户端调用 create() 请求 NameNode 在命名空间创建文件记录并检验合法性；
2. 客户端将文件按块（64MB/128MB）切分，每个块再拆分为默认 64KB 的数据包（Packet）进入队列；
3. NameNode 按 3 副本策略返回目标 DataNode 列表（如 DN1、DN2、DN3）；
4. 建立 Pipeline 流水线：客户端仅将数据包发给第 1 个节点 DN1，DN1 边写本地磁盘边把 Packet 转发给 DN2，DN2 再转发给 DN3（大幅节省客户端出口带宽）；
5. 反向 ACK 确认：DN3 落盘后向 DN2 发 ACK，DN2 向 DN1 发 ACK，最终回传给客户端确认该 Packet 写入成功；
6. 所有块写完后关闭输出流，通知 NameNode 完成文件提交。`,
    },
    {
      id: 'c3-8',
      index: 8,
      pptQuestion: 'HDFS中三种可能的错误和恢复方法',
      source: 'PPT Slide 2 · 第 8 条 · 教材 Ch3 P26-P28',
      keywords: ['名称节点出错', '数据节点出错', '数据块损坏', '多目录/SNN/HA', '心跳超时补副本', '校验和重复制'],
      noviceHint:
        '三种坏法各有用药：馆长生病→翻备份账本或换热备馆长；书架塌了→点名超时后赶紧把书重新复印补到别的架子；某页书印坏了→核对校验码发现不对，换另一份读并重印。',
      oneLiner: '①NN 故障：多目录/NFS 备份 + SNN 恢复（现代用 HA）；②DN 故障：心跳超时判宕机，自动补齐副本；③块损坏：校验和报错，改读他份并重复制。',
      answer: `HDFS 将硬件故障视为常态，针对三种典型错误的检测与恢复机制如下：

1. 名称节点（NameNode）出错：
• 风险：NameNode 保存全集群元数据，是早期单点故障核心。
• 恢复方法：
  （1）同步持久化备份：将 FsImage 和 EditLog 同时写入本地多块磁盘及远程 NFS 共享目录；
  （2）借助 SecondaryNameNode 保存的最近检查点快照进行冷恢复；
  （3）在 Hadoop 2.x/3.x 生产架构中，采用 HA（Active/Standby 双 NameNode + JournalNode + ZooKeeper）实现秒级自动热备切换。

2. 数据节点（DataNode）出错：
• 检测机制：每个 DataNode 定期向 NameNode 发送心跳（Heartbeat）。若超过超时阈值未收到某节点心跳，NameNode 将其标记为宕机（Dead），不再向其分配新读写任务。
• 恢复方法：NameNode 检查该节点原存数据块导致哪些块的当前副本数低于设定复制因子（如从 3 降为 2），自动调度其他健康 DataNode 复制补齐缺失副本。

3. 数据块损坏（磁盘静默损坏/传输错误）：
• 检测机制：写入时为数据块生成校验和（教材表述 MD5/SHA-1，现代实现默认 CRC32C）并保存；客户端读取时重新计算校验和并比对。
• 恢复方法：一旦发现校验和不匹配，客户端向 NameNode 报告损坏的数据块副本，并立刻转向其他健康 DataNode 读取正常副本；NameNode 将损坏副本标记为无效并触发重新复制，恢复后删除损坏块。`,
    },
  ],

  ch04: [
    {
      id: 'c4-1',
      index: 1,
      pptQuestion: 'HBASE与传统数据库的不同（数据类型，数据操作，存储模式，数据索引，数据维护，可伸缩性）',
      source: 'PPT Slide 3 · 第 1 条 · 教材 Ch4 P9-P11',
      keywords: ['无类型字节数组', '无多表 Join', '列族存储', '仅 RowKey 索引', '时间戳多版本', '线性横向扩展'],
      noviceHint:
        '传统数据库像精致的 Excel 账本，功能全但装不了海量数据；HBase 像极简大仓库，砍掉了复杂类型、Join 和二级索引，换来了百亿行数据轻松加机器扩容。',
      oneLiner: '6 维不同：数据类型（字节数组）、数据操作（CRUD/Scan 无 Join）、存储（列族）、索引（仅 RowKey）、维护（时间戳多版本）、伸缩（轻松横向扩展）。',
      answer: `HBase 与传统关系型数据库（RDBMS）在以下 6 个方面存在本质区别：

1. 数据类型：
• 传统数据库：采用关系模型，拥有丰富的强数据类型（INT、VARCHAR、DATE 等）；
• HBase：采用更简单的无类型数据模型，所有数据统一以未解释的字节数组（byte[]）形式存储，具体类型由应用程序自行解析。

2. 数据操作：
• 传统数据库：支持复杂的 SQL 查询、多表连接（JOIN）、子查询及跨表 ACID 事务；
• HBase：只支持很简单的插入（Put）、查询（Get）、删除（Delete）、扫描（Scan）等操作，表与表之间分离，不支持复杂的多表连接。

3. 存储模式：
• 传统数据库：基于“行”的存储模式（同一行所有列连续存放）；
• HBase：基于“列族”的面向列稀疏存储模式，同一列族的数据物理上连续存放，空值不占用磁盘空间。

4. 数据索引：
• 传统数据库：可以为任意多个列构建复杂的 B+ 树等辅助索引（二级索引）；
• HBase：只有一个索引——行键（RowKey），全表数据严格按 RowKey 字典序排列，默认不支持二级索引。

5. 数据维护：
• 传统数据库：执行 UPDATE 更新操作时直接覆盖替换原有旧值；
• HBase：执行更新操作时并不覆盖旧版本，而是通过时间戳（Timestamp）追加生成新版本，保留多个历史版本数据。

6. 可伸缩性：
• 传统数据库：通常依赖更昂贵单机的纵向扩展，水平横向扩展非常困难；
• HBase：构建在 HDFS 之上，为海量分布式场景而生，只需增加廉价普通服务器即可实现近乎线性的横向扩展（Horizontal Scaling）。`,
    },
    {
      id: 'c4-2',
      index: 2,
      pptQuestion: 'HBASE的数据模型概念、数据坐标（理解表、行、列族、列限定符、单元格与时间戳的作用，能够举例说明）',
      source: 'PPT Slide 3 · 第 2 条 · 教材 Ch4 P13-P16',
      keywords: ['表/行键字典序', '列族建表定', '列限定符动态加', '单元格 Cell', '64位整数降序时间戳', '四维坐标'],
      noviceHint:
        '找一个数据就像寄快递填四级地址：[行键=哪栋楼, 列族=几单元, 列限定符=几室, 时间戳=哪一天寄的] → 唯一精准定位到一个单元格！',
      oneLiner: '四维坐标 [RowKey, ColumnFamily, Qualifier, Timestamp] → Cell；RowKey 字典序、列族建表固定、列限定符动态加、时间戳 64 位整数降序。',
      answer: `1. HBase 数据模型的 6 大核心概念：
（1）表（Table）：采用表组织稀疏、多维、有序映射的数据集合，由行和列构成；
（2）行（Row）与行键（RowKey）：每行由唯一的行键标识，所有行严格按 RowKey 的“字典序”排序存储；
（3）列族（Column Family）：基本的访问控制与底层物理存储单元，建表时必须预先定义且数量不宜过多；
（4）列限定符（Column Qualifier）：隶属于某个列族的具体列，格式为“列族:列限定符”，无需建表预定义，可随写入动态增删；
（5）单元格（Cell）：由行键、列族、列限定符和时间戳唯一确定的数据单元，值为无类型字节数组；
（6）时间戳（Timestamp）：64 位整数，标识同一单元格的不同数据版本，默认按“降序”排列（最新版本排在最前面）。

2. 四维数据坐标：
[RowKey, Column Family, Column Qualifier, Timestamp] → 唯一确定一个 Cell 的值。

3. 举例说明（学生成绩表 / 教材网页表）：
• 学生表例子：向 student 表写入坐标 ["2026001", "score", "bigdata", t=1700000002] → "95"，之前写入的 ["2026001", "score", "bigdata", t=1700000001] → "88" 仍保留为旧版本；同一行还可随时动态增加 "score:math" 列，无需改表结构。
• 教材原例（Webtable）：坐标 ["com.cnn.www", "contents", "html", t6] → "<html>..."，["com.cnn.www", "anchor", "cnnsi.com", t9] → "CNN"。`,
    },
    {
      id: 'c4-3',
      index: 3,
      pptQuestion: 'HBASE概念视图与物理视图的不同，能够举例说明',
      source: 'PPT Slide 3 · 第 3 条 · 教材 Ch4 P17-P18',
      keywords: ['概念视图稀疏大宽表', '物理视图按列族拆分', '空单元格不占空间', '空列族整行不存', 'com.cnn.www'],
      noviceHint:
        '概念视图是你脑海里画出来的“一张完整大表格”；物理视图是硬盘里真实存法——把每个列族拆成独立小表，而且哪一行在这个列族没填数据，干脆整行都不写！',
      oneLiner: '概念视图是稀疏多维大宽表；物理视图按列族拆分为多个独立物理表，某行某列族全空时整行不存储（教材 com.cnn.www 原例）。',
      answer: `1. 核心区别：
• 概念视图（Conceptual View）：面向用户和开发者的逻辑视角，表现为一张由行键、时间戳、列族和列限定符构成的稀疏、多维有序大宽表；未赋值的空单元格仅在逻辑上留空，不占用实际存储空间。
• 物理视图（Physical View）：面向 HBase 底层存储的真实布局，严格按“列族”将整张表拆分为多个独立的物理存储文件（每个列族对应一个 Store）；如果某一行（或某个时间戳）在某个列族中没有任何数据，则该行在该列族的物理表中完全不出现。

2. 教材经典举例说明（Webtable，RowKey = "com.cnn.www"）：
假设表有两个列族：contents（网页正文）和 anchor（锚文本链接），有 5 个时间戳 t3、t5、t6、t8、t9：
• 在概念视图中：表现为一张包含 contents 和 anchor 两列族的大表，在 t9/t8 时 contents 为空，在 t6/t5/t3 时 anchor 为空，形成大量空白格；
• 在物理视图中：被拆成两张完全独立的物理存储表：
  - contents 列族物理表：仅存储 (com.cnn.www, t6)、(t5)、(t3) 这 3 条记录，根本没有 t9 和 t8；
  - anchor 列族物理表：仅存储 (com.cnn.www, t9, cnnsi.com)、(t8, my.look.ca) 这 2 条记录，根本没有 t6、t5、t3。`,
    },
    {
      id: 'c4-4',
      index: 4,
      pptQuestion: 'HBASE列式存储的实例',
      source: 'PPT Slide 3 · 第 4 条 · 教材 Ch4 P19-P22',
      keywords: ['行式存储磁盘布局', '列式存储磁盘布局', '减少磁盘 I/O', '高压缩比', '适合 OLAP 聚合'],
      noviceHint:
        '假设要算全班 100 万人的“平均分”：行存得把每个人姓名、地址、家庭简介全读出来再挑分数；列存直接把“分数”这一整列连续读完，省时省硬盘！',
      oneLiner: '行存把整行拼在一起写盘；列存按列（列族）连续存盘——只查部分列省 I/O、同列同类型压缩比高、极利于 OLAP 聚合。',
      answer: `1. 行式存储 vs 列式存储磁盘实例对比：
假设有员工表（ID, Name, Dept, Salary），含 3 条记录：
(101, Alice, Tech, 15000)、(102, Bob, Sales, 12000)、(103, Carol, Tech, 18000)。

• 传统行式存储（磁盘连续字节顺序）：
  [101, Alice, Tech, 15000] | [102, Bob, Sales, 12000] | [103, Carol, Tech, 18000]
  → 当执行“求平均工资 SELECT AVG(Salary)”时，磁盘必须把整张表每一行的所有字段全部读入内存，造成大量无关字段的 I/O 浪费。

• HBase 面向列（列族）存储（磁盘按列/列族连续存放）：
  - ID 列：[101, 102, 103]
  - Name 列：[Alice, Bob, Carol]
  - Dept 列：[Tech, Sales, Tech]
  - Salary 列：[15000, 12000, 18000]
  → 执行求平均工资时，只需顺序读取 Salary 这一小块连续文件即可，无需触碰 Name/Dept 等无关列。

2. 列式存储的三大优势：
（1）大幅降低 I/O 开销：分析查询只涉及少数列时，仅读取目标列数据；
（2）极高的数据压缩比：同一列数据类型和特征高度一致（如大量重复的 Dept="Tech"），非常适合 RLE / Snappy / Gzip 压缩；
（3）极利于海量数据的统计聚合（OLAP）分析，且在 HBase 中空值完全不占存储。`,
    },
    {
      id: 'c4-5',
      index: 5,
      pptQuestion: 'HBASE的三层结构下客户端如何访问到数据。',
      source: 'PPT Slide 3 · 第 5 条 · 教材 Ch4 P27-P29',
      keywords: ['不经过 HMaster', 'ZooKeeper', '-ROOT- 表(不分裂)', '.META. 表', '目标 RegionServer', '本地缓存', '2^34 计算'],
      noviceHint:
        '客户端查数据绝不找大老板（HMaster），而是按“门卫(ZK) → 总索引(-ROOT-) → 分目录(.META.) → 目标房间(RegionServer)”三级查表，查完记在小本本（缓存）里下次直奔房间！',
      oneLiner: '不经 HMaster：本地缓存未命中 → 问 ZK 找 -ROOT- → 查 -ROOT- 找 .META. → 查 .META. 找用户 Region → 直连目标 RegionServer 并缓存（最多索引 2^34 个 Region）。',
      answer: `HBase 客户端读写数据完全“不经过 HMaster”（避免 HMaster 成为性能单点瓶颈），通过三层元数据索引结构完成定位：

1. 客户端访问数据的完整 5 步流程：
（1）查询本地缓存：客户端先查自身本地元数据缓存，若命中则直接访问目标 RegionServer；
（2）访问 ZooKeeper（第 1 层）：缓存未命中时，客户端连接 ZooKeeper，读取 -ROOT- 表所在 RegionServer 的地址；
（3）访问 -ROOT- 表（第 2 层）：向该 RegionServer 查询 -ROOT- 表（-ROOT- 表永不分裂，永远只有 1 个 Region），获取目标 RowKey 对应的 .META. 表 Region 位置；
（4）访问 .META. 表（第 3 层）：查询对应 .META. 表（常驻内存，记录所有用户表 Region 的起止 RowKey 与位置），获取目标用户 Region 所在的 RegionServer 地址；
（5）直连读写并缓存：客户端直接向目标 RegionServer 发起 Get / Put / Scan 请求，同时将寻址结果缓存到本地供后续复用。

2. 延伸必考计算（三层结构最大支持多少用户 Region）：
若每个 Region 上限 128MB、.META. 每条映射占 1KB，则 1 个 -ROOT- Region 最多索引 128MB/1KB = 2¹⁷ 个 .META. Region，每个 .META. Region 最多索引 2¹⁷ 个用户 Region，总共可管理 2¹⁷ × 2¹⁷ = 2³⁴ 个用户 Region。`,
      pitfall: '考试按教材口径写三层（ZK → -ROOT- → .META. → RS）；同时知道 HBase 0.96/2.x 工业版已移除 -ROOT- 简化为两层（ZK → hbase:meta）。',
    },
    {
      id: 'c4-6',
      index: 6,
      pptQuestion: 'Region服务器工作原理（读写数据，MemStore、HLOG和StoreFile的定义，缓存刷新，StoreFile合并）',
      source: 'PPT Slide 3 · 第 6 条 · 教材 Ch4 P31-P41',
      keywords: ['先写 HLog 再 MemStore', '共享 HLog', 'BlockCache 读缓存', 'Flush 刷新', 'Minor/Major Compaction', 'Region Split'],
      noviceHint:
        '写数据像餐厅点单：先按顺序记在防丢总流水本（HLog），再贴进内存白板（MemStore）立刻回复“好嘞”；白板写满就拍张照归档进 HDFS（StoreFile），照片太多就合并整理成大相册（Compaction）。',
      oneLiner: '写：共享 HLog(WAL) → MemStore → 满后 Flush 成 StoreFile → Minor/Major 合并；读：MemStore → BlockCache → StoreFile 合并多版本返回。',
      answer: `1. 三大核心组件定义：
• HLog（WAL 预写日志）：保障写入持久性的顺序追加日志文件。同一台 RegionServer 上的多个 Region 共享同一个 HLog；宕机时由 HMaster 按 Region 拆分日志并重放恢复未落盘数据。
• MemStore（写缓存）：位于内存中的有序键值缓冲区（按 RowKey 排序），每个列族对应一个 Store，每个 Store 拥有一个 MemStore。
• StoreFile（底层为 HFile）：MemStore 刷新落盘到 HDFS 后生成的只读、有序物理存储文件。

2. 写数据流程：
（1）客户端定位到目标 RegionServer 后，写请求先顺序追加写入 HLog（防断电丢数据）；
（2）随后写入对应 Store 的内存 MemStore，写入成功即立刻返回客户端（随机写变顺序写+内存写，极快）。

3. 读数据流程：
按优先级依次检索：先查 MemStore（最新写入）→ 再查 BlockCache（读缓存）→ 仍未命中则读取磁盘上的多个 StoreFile，将多处版本数据合并排序后返回客户端，并把热数据块回填至 BlockCache。

4. 缓存刷新（Flush）：
当某个 MemStore 达到大小阈值（默认 128MB）或触发定期刷写时，后台线程将 MemStore 中的有序数据一次性顺序写入 HDFS，生成一个新的只读 StoreFile，并清空原 MemStore 释放内存。

5. StoreFile 合并（Compaction）与分裂（Split）：
随着 Flush 不断执行，StoreFile 数量增多会拖慢读性能，触发合并：
• Minor Compaction（小合并）：选取相邻的若干较小 StoreFile 合并为一个较大 StoreFile（不清理已删除标记）；
• Major Compaction（大合并）：将该 Store 下所有 StoreFile 合并为一个大文件，并物理清除过期版本和被标记删除（Tombstone）的数据；
• 当单个 StoreFile/Region 超过最大阈值时，触发 Region Split 一分为二交由 HMaster 重新负载均衡。`,
    },
  ],

  ch05: [
    {
      id: 'c5-1',
      index: 1,
      pptQuestion: 'NoSQL数据库三大特点',
      source: 'PPT Slide 4 · 第 1 条 · 教材 Ch5 §5.1',
      keywords: ['灵活的可扩展性', '灵活的数据模型', '与云计算紧密融合'],
      noviceHint:
        '记成“两灵活一融合”：机器随时横向加（灵活扩展）、字段随时随便改（灵活模型）、天生住云上（与云计算紧密融合）。',
      oneLiner: 'NoSQL 三大特点：①灵活的可扩展性 ②灵活的数据模型 ③与云计算紧密融合。',
      answer: `NoSQL（Not Only SQL，泛指非关系型数据库）的三大核心特点（林子雨教材原口径）为：

1. 灵活的可扩展性：
抛弃了传统关系型数据库复杂的表连接和严格跨节点事务锁，天然支持水平分片（Sharding），可通过增加廉价普通服务器实现轻松的横向扩展。

2. 灵活的数据模型：
无固定模式（Schema-free），无需像 RDBMS 那样预先严格定义二维表结构和字段类型，允许不同记录拥有不同字段，极适合存储半结构化与非结构化数据。

3. 与云计算紧密融合：
云计算具有弹性伸缩、多租户、廉价集群等特征，NoSQL 的高扩展与高容错架构能够无缝运行在云基础设施上，按业务流量弹性扩缩容。`,
    },
    {
      id: 'c5-2',
      index: 2,
      pptQuestion: '关系型数据库不满足Web2.0应用的三大原因',
      source: 'PPT Slide 4 · 第 2 条 · 教材 Ch5 P6',
      keywords: ['高并发读写需求', '海量数据高效存储与访问', '高可扩展性与高可用性'],
      noviceHint:
        'Web 2.0（微博、淘宝、短视频）带来“三高”压力：访问人数极高（高并发）、数据体积极大（海量）、7×24 不能停且要随时加机器（高扩展高可用），传统单机数据库扛不住。',
      oneLiner: '无法满足 Web 2.0 的三大需求：①高并发读写 ②海量数据高效存储与访问 ③高可扩展性与高可用性。',
      answer: `随着 Web 2.0 社交网络、电商、UGC 网站兴起，传统关系型数据库（RDBMS）无法满足以下三大需求：

1. 无法满足海量数据的管理与高效存储/访问需求：
Web 2.0 应用每天产生数以亿计的用户动态、日志、图片与交易记录，单表突破千万~亿级后，传统关系型数据库的 B+ 树索引与磁盘 I/O 性能急剧下降。

2. 无法满足数据高并发的读写需求：
传统数据库面对每秒数万~数十万次的同时读写（尤其高频随机写入与行/表锁竞争），磁盘 I/O 与事务锁成为严重瓶颈。

3. 无法满足高可扩展性和高可用性的需求：
互联网业务流量波动剧烈且要求 7×24 小时不间断服务；传统关系型数据库升级硬件（纵向扩展）成本极高且有天花板，跨机分库分表复杂、维护停机代价大。`,
    },
    {
      id: 'c5-3',
      index: 3,
      pptQuestion: '关系型数据库的特性为何不适用于Web 2.0',
      source: 'PPT Slide 4 · 第 3 条 · 教材 Ch5 P9 (§5.1.2)',
      keywords: ['事务一致性 ACID', '读写实时性', '复杂 SQL 与多表 JOIN', '严格固定模式 Schema'],
      noviceHint:
        '注意区分本题与第 2 题！第 2 题问“Web 2.0 有啥需求它满足不了”，本题问“RDBMS 引以为傲的 4 个老特性，在 Web 2.0 反而成了包袱”。',
      oneLiner: '4 大特性变包袱：①强事务一致性（没必要且拖垮并发）②严格读写实时性（容忍秒级延迟）③复杂 SQL/JOIN（分布式极慢）④固定 Schema（频繁改字段锁表）。',
      answer: `传统关系型数据库赖以成名的 4 大“关键特性”，在 Web 2.0 互联网场景下反而变成了多余的性能负担：

1. 事务一致性（强 ACID 事务）：
Web 2.0 中大量场景（如发微博、点赞、发评论、记录浏览数）并不需要银行转账级别的严格 ACID 事务；强行维持分布式事务锁会严重拖垮并发吞吐量。

2. 读写实时性：
RDBMS 追求写入后毫秒级全局强实时可读；而 Web 2.0 中用户发一条动态，好友晚 1~2 秒看到完全可以接受（最终一致性即可），强求全局实时同步代价过高。

3. 复杂 SQL 查询与多表连接（JOIN）：
Web 2.0 绝大多数请求是基于主键的简单读写，极少执行涉及七八张表的大规模多表关联；在分布式分片大表上执行 JOIN 性能极差。

4. 严格的固定表结构（Schema）：
互联网产品迭代极快，经常需要增删字段或存储结构各异的半结构化内容；在海量数据的 RDBMS 上执行 ALTER TABLE 修改表结构会导致长时间锁表甚至停服。`,
      pitfall: '高能避坑：第 2 条（三大需求痛点）与第 3 条（RDBMS 四大特性不适用）在 PPT 上紧挨着，考试常分别出简答题，千万别答混！',
    },
    {
      id: 'c5-4',
      index: 4,
      pptQuestion: 'NoSQL数据库与关系型数据库比较（优势与劣势）',
      source: 'PPT Slide 4 · 第 4 条 · 教材 Ch5 P13-P14',
      keywords: ['关系代数理论', '强一致 ACID', 'SQL 统一标准', '水平扩展', '无固定模式', '缺乏行业标准'],
      noviceHint:
        '两者不是谁淘汰谁，而是“互补搭档”：关系库严谨规范适合管钱，NoSQL 灵活能扛高并发适合管海量日志与缓存。',
      oneLiner: 'RDBMS 胜在理论完善、ACID 强一致、SQL 成熟，弱在扩展难与高并发；NoSQL 胜在水平扩展、高并发、灵活模式，弱在无统一标准、强事务与复杂联查弱。',
      answer: `一、关系型数据库（RDBMS）的优势与劣势：
• 优势：
  （1）拥有完善的关系代数数学理论基础；
  （2）严格支持 ACID 事务，数据一致性与完整性极高；
  （3）提供统一、强大的标准 SQL 语言，支持复杂多表连接与分析查询；
  （4）发展历史悠久，运维监控工具、社区生态与技术支持非常成熟。
• 劣势：
  （1）海量数据下难以水平横向扩展，高并发写入性能差；
  （2）固定表结构僵化，不适合频繁变更字段或存储非结构化数据；
  （3）数据量大时表结构变更与维护成本极高。

二、NoSQL 数据库的优势与劣势：
• 优势：
  （1）轻松实现基于廉价集群的水平横向扩展，高可用性好；
  （2）海量数据和高并发读写场景下性能优异；
  （3）数据模型灵活（Schema-free），天然适配半结构化/非结构化数据。
• 劣势：
  （1）缺乏统一的行业查询标准（没有像 SQL 那样通用的语言）和严谨数学理论基础；
  （2）通常难以提供跨行/跨表强一致 ACID 事务与严格数据完整性；
  （3）复杂多表关联查询能力弱，部分产品运维生态相对不如传统 RDBMS 成熟。

三、选型结论（互补共存）：
核心交易账务等强一致场景用关系型数据库，海量高并发/缓存/日志/图关系场景用 NoSQL，工程中常混合搭配使用。`,
    },
    {
      id: 'c5-5',
      index: 5,
      pptQuestion: '四大类型NOSQL数据库名称，数据模型特点，适用场合，优缺点。',
      source: 'PPT Slide 4 · 第 5 条 · 教材 Ch5 P15-P18',
      keywords: ['键值数据库', '列族数据库', '文档数据库', '图数据库', 'Redis/HBase/MongoDB/Neo4j'],
      noviceHint:
        '按“键、列、文、图”四个字记：键值=存包柜（Redis）、列族=按列大仓库（HBase）、文档=JSON 文件夹（MongoDB）、图=关系蜘蛛网（Neo4j）。',
      oneLiner: '四大类型：键值（Redis，O(1) 缓存）、列族（HBase，海量日志聚合）、文档（MongoDB，JSON 灵活业务）、图（Neo4j，多跳社交反欺诈）。',
      answer: `NoSQL 数据库按数据模型分为四大经典类型：

1. 键值数据库（Key-Value，代表：Redis、Memcached、DynamoDB）
• 模型特点：类似哈希表，通过唯一主键 Key 映射 Value（值可为字符串、列表、哈希等）；
• 适用场合：热点数据缓存、用户会话（Session）、购物车、实时排行榜；
• 优点：查找极快（O(1)）、结构简单、扩展性极强；
• 缺点：不支持按 Value 内容做复杂条件查询，不支持表连接。

2. 列族数据库（Column-Family，代表：HBase、Cassandra、Bigtable）
• 模型特点：以行键组织，数据按“列族”面向列稀疏存储，同一列族连续存放、支持动态列；
• 适用场合：海量日志存储、网页爬虫库、时序监控、大数据离线/近实时分析；
• 优点：写入吞吐高、压缩比高、适合批量聚合统计、易于横向扩展；
• 缺点：功能局限，不支持复杂多表连接和强跨行事务。

3. 文档数据库（Document，代表：MongoDB、CouchDB）
• 模型特点：以半结构化文档（JSON / BSON / XML）为单位存储，每条文档字段可自由嵌套演进；
• 适用场合：内容管理系统（CMS）、商品目录、用户画像、游戏存档、快速迭代 Web 应用；
• 优点：数据结构贴合面向对象编程、灵活无模式、支持对文档内部字段建立索引查询；
• 缺点：缺乏统一查询标准，跨文档强事务支持相对较弱、存储冗余略高。

4. 图数据库（Graph，代表：Neo4j、JanusGraph、NebulaGraph）
• 模型特点：用“节点（Vertex）+ 边（Edge）+ 属性”原生存储实体及其复杂关联关系；
• 适用场合：社交网络好友推荐、金融反欺诈团伙挖掘、知识图谱、路径规划；
• 优点：多跳深度关联遍历性能极高，避免关系库多层 JOIN 带来的性能爆炸；
• 缺点：图结构难以在多台机器间水平切分，不适合全表大规模离线聚合统计。`,
    },
    {
      id: 'c5-6',
      index: 6,
      pptQuestion: 'CAP的定义',
      source: 'PPT Slide 4 · 第 6 条 · 教材 Ch5 P27-P28',
      keywords: ['Consistency 一致性', 'Availability 可用性', 'Partition tolerance 分区容错性', '最多同时满足两项'],
      noviceHint:
        '两个异地仓库之间的电话线断了（分区 P）：要么暂停接客保账本一致（CP），要么各自继续卖货保开门营业但账本暂时不一致（AP），鱼与熊掌不可兼得。',
      oneLiner: 'CAP 定理：分布式系统最多同时满足 C（一致性）、A（可用性）、P（分区容错性）三者中的两项。',
      answer: `CAP 定理（Brewer 定理）指出：任何一个分布式数据存储系统，最多只能同时满足以下三项特性中的两项，无法三者兼得：

1. 一致性（Consistency，C）：
指任何一个读操作总是能够读到之前完成的最新写操作的结果；也就是说，在分布式环境中，所有数据副本在同一时刻对外呈现完全相同的数据值（强一致性）。

2. 可用性（Availability，A）：
指每次对非故障节点发出的读写请求，都必须在有限时间内返回合理的非错误响应（不要求保证返回的是全局最新数据，但绝不能无限等待或直接报错拒绝服务）。

3. 分区容错性（Partition Tolerance，P）：
指当分布式系统中不同节点之间的网络出现通信故障、丢包或断开形成“网络分区”时，整个系统依然能够继续对外运作而不至于整体崩溃。

核心推论：
在真实分布式网络环境中，网络抖动和分区（P）是客观不可避免的，因此分布式系统通常必须在 P 成立的前提下，在 CP（牺牲部分可用性保强一致）和 AP（牺牲强一致保高可用）之间做出权衡。`,
    },
    {
      id: 'c5-7',
      index: 7,
      pptQuestion: 'CAP三种选择两种时的实现方法，不同选择的代表性产品',
      source: 'PPT Slide 4 · 第 7 条 · 教材 Ch5 P29-P32 (表 5-3)',
      keywords: ['CA 两阶段提交 2PC', 'CP 悲观锁/多数派', 'AP 乐观锁/冲突解决', 'RDBMS / HBase / Cassandra'],
      noviceHint:
        'CA 靠 2PC 事务锁住单机；CP 靠悲观锁宁可报 503 也不给错数；AP 靠乐观锁先让你写，事后用向量时钟解决冲突！',
      oneLiner: 'CA（2PC/事务：单机 RDBMS）；CP（悲观锁/少数服从多数：HBase/ZooKeeper/MongoDB）；AP（乐观锁/冲突解决：Cassandra/DynamoDB/Riak）。',
      answer: `根据林子雨教材表 5-3，CAP 三选二对应的实现方法与代表性产品如下：

1. 选择 CA（一致性 + 可用性，放弃分区容错性 P）：
• 策略特点：默认网络绝对可靠不发生分区，将所有数据放在一起或用同步强事务管理；
• 实现方法：两阶段提交（2PC）、缓存复制、传统事务机制；
• 代表产品：传统单机关系型数据库（MySQL 单机、Oracle、PostgreSQL、SQL Server）。
（注：纯分布式环境下网络分区难以避免，工程中极少存在真正的分布式 CA 系统。）

2. 选择 CP（一致性 + 分区容错性，放弃部分可用性 A）：
• 策略特点：一旦发生网络分区，为防止出现数据分歧（脏读/脑裂），宁可拒绝部分节点的读写请求也不返回不一致的数据；
• 实现方法：悲观锁、少数服从多数（Quorum / Paxos / Raft 协议）；
• 代表产品：HBase、ZooKeeper、MongoDB（主节点写）、Bigtable、etcd、Redis（部分主从强一致配置）。

3. 选择 AP（可用性 + 分区容错性，放弃强一致性 C）：
• 策略特点：网络分区时依然允许各个节点接受读写请求保持高可用，允许短暂数据不一致，网络恢复后再异步同步达到最终一致（遵循 BASE）；
• 实现方法：乐观锁、冲突解决（如向量时钟 Vector Clock）、异步复制与读修复；
• 代表产品：Cassandra、Amazon DynamoDB、Riak、CouchDB、SimpleDB。`,
    },
    {
      id: 'c5-8',
      index: 8,
      pptQuestion: 'BASE的具体含义',
      source: 'PPT Slide 4 · 第 8 条 · 教材 Ch5 P34',
      keywords: ['Basically Available 基本可用', 'Soft state 软状态', 'Eventually consistent 最终一致性', 'ACID 的反面妥协'],
      noviceHint:
        'ACID 是“酸”（严格刚性），BASE 是“碱”（柔和弹性）：高峰期稍微慢一点或关掉次要功能（基本可用）、允许两份账本暂时差几秒（软状态）、几秒后总会对齐（最终一致）。',
      oneLiner: 'BASE = BA（基本可用：允许响应变慢/功能降级）+ S（软状态：允许短暂中间不一致）+ E（最终一致性：同步后终将一致）。',
      answer: `BASE 是对 CAP 中 AP 方案的工程化延伸，核心思想是“即使无法做到强一致性（Strong Consistency），也可以根据业务特点采用适当方式使系统达到最终一致性”。其三个字母的具体含义如下：

1. 基本可用（Basically Available，BA）：
指分布式系统在出现不可预知的故障或超大流量冲击时，允许损失部分可用性（不等于系统完全瘫痪），常见表现有：
• 响应时间上的损失（例如正常 0.5 秒返回，高峰降级为 1~2 秒返回）；
• 功能上的损失（例如双十一大促期间暂时关闭商品评价、推荐等非核心功能，保住核心下单支付链路）。

2. 软状态（Soft State，S）：
指允许系统中的数据存在中间状态，并认为这种短暂的中间状态不会影响系统的整体可用性——即允许不同节点的数据副本之间存在同步延迟（区别于 ACID 要求数据任何时刻都必须处于非黑即白的“硬状态”）。

3. 最终一致性（Eventually Consistent，E）：
指系统中所有数据副本在经过一段时间的异步同步后，最终能够达到一致的状态。不需要时刻强一致，只要保证在没有新的更新操作后，经过有限时间窗口最终一致即可。`,
    },
  ],

  ch07: [
    {
      id: 'c7-1',
      index: 1,
      pptQuestion: 'MapReduce与Hadoop的关系',
      source: 'PPT Slide 5 · 第 1 条 · 教材 Ch7 P4',
      keywords: ['Hadoop 核心组件', 'HDFS 存储', 'YARN 资源调度', 'MapReduce 并行计算', '互相依存'],
      noviceHint:
        'Hadoop 是整座大数据工厂：HDFS 是大仓库，YARN 是总调度室，MapReduce 则是工厂里负责把原材料加工成成品的批处理流水线。',
      oneLiner: 'MapReduce 是 Hadoop 生态的核心分布式并行计算框架，依赖 HDFS 存取数据并由 YARN 统一调度集群资源。',
      answer: `MapReduce 与 Hadoop 之间是“核心计算组件与整体生态平台”的紧密协同关系：

1. 定位与隶属关系：
Apache Hadoop 是一个开源的分布式大数据基础平台，主要由三大核心组件构成：
• HDFS：分布式文件系统，负责海量数据的可靠存储；
• YARN：集群资源管理器，负责 CPU/内存资源分配与作业调度；
• MapReduce：分布式并行计算框架，是 Google 同名论文的开源实现，负责对海量数据进行“分而治之”的离线批处理计算。

2. 运行时的紧密协同：
• 与 HDFS 配合：MapReduce 作业通常直接以 HDFS 中的文件块作为输入，将计算任务就近调度到存储数据块的节点执行（计算向数据靠拢），并将最终 Reduce 结果写回 HDFS；
• 与 YARN 配合：在 Hadoop 2.x/3.x 中，MapReduce 作为运行在 YARN 之上的一个计算应用框架，由 YARN 负责申请容器（Container）、启动 MapTask/ReduceTask 与监控容错。`,
    },
    {
      id: 'c7-2',
      index: 2,
      pptQuestion: 'Map与Reduce函数的输入、输出与处理过程',
      source: 'PPT Slide 5 · 第 2 条 · 教材 Ch7 P7-P8',
      keywords: ['<k1, v1> → list<k2, v2>', '<k2, list(v2)> → list<k3, v3>', '字节偏移量', '按 Key 聚合'],
      noviceHint:
        'Map 负责“拆解并贴标签”（把一行句子拆成一个个 <单词, 1>）；Reduce 负责“把相同标签的堆在一起算总账”（把 <cat, [1,1,1]> 算成 <cat, 3>）。',
      oneLiner: 'Map：<k1, v1> → list(<k2, v2>)（拆解映射）；Reduce：<k2, list(v2)> → list(<k3, v3>)（按同 Key 归约汇总）。',
      answer: `MapReduce 将所有复杂的分布式并行计算高度抽象为 Map（映射）和 Reduce（归约）两个核心函数，数据全程以键值对 <Key, Value> 形式流转：

1. Map 函数：
• 输入：<k1, v1>（在默认文本读取 TextInputFormat 下，k1 是当前行在文件中的字节偏移量，v1 是该行文本内容）；
• 处理过程：对输入的单条记录执行用户自定义的解析、过滤、拆分或格式转换逻辑，各个 Map 任务彼此独立并行运行；
• 输出：零个、一个或多个中间键值对 list(<k2, v2>)。
• 实例（WordCount）：输入 <0, "cat dog cat"> → 输出 <"cat", 1>、<"dog", 1>、<"cat", 1>。

2. Shuffle（连接桥梁）：
框架自动将所有 Map 输出的 <k2, v2> 按相同键 k2 进行分区、排序和分组，把同一个 k2 对应的所有值合并为列表 list(v2)。

3. Reduce 函数：
• 输入：<k2, list(v2)>（一个唯一键及其对应的全部中间值集合）；
• 处理过程：遍历 list(v2) 执行用户自定义的聚合、求和、统计或连接逻辑；
• 输出：最终结果键值对 list(<k3, v3>) 并写入 HDFS。
• 实例（WordCount）：输入 <"cat", [1, 1, 1, 1]> → 累加求和输出 <"cat", 4>。`,
    },
    {
      id: 'c7-3',
      index: 3,
      pptQuestion: 'MapReduce基本工作流程（各个执行阶段：Map，Shuffle，Reduce）',
      source: 'PPT Slide 5 · 第 3 条 · 教材 Ch7 P12-P18',
      keywords: ['InputSplit 分片', 'Map 阶段', '100MB 环形缓冲区 80% 溢写', 'Partition/Sort/Combine/Merge', 'Reduce 端 HTTP Copy', '多路归并', '写入 HDFS'],
      noviceHint:
        '完整链路记住 5 站：切分输入(Split) → 各自拆词(Map) → 本机攒满 80% 整理写盘(Map端Shuffle) → 按区拉走合并排序(Reduce端Shuffle) → 汇总交卷(Reduce)。',
      oneLiner: 'Split 分片 → Map 映射 → Map 端 Shuffle（100MB/80% 溢写/分区/排序/Combine/Merge）→ Reduce 端 Shuffle（HTTP Copy/多路归并分组）→ Reduce 写回 HDFS。',
      answer: `MapReduce 作业从输入到输出经历以下完整阶段（重点在于 Map 端与 Reduce 端双端 Shuffle）：

1. 输入分片（InputSplit）：
作业提交前，框架根据 HDFS 块大小将输入大文件逻辑切分为若干个 Split，每个 Split 分配 1 个独立的 Map 任务并行处理。

2. Map 执行阶段：
RecordReader 将 Split 解析为 <k1, v1> 喂给用户重写的 map() 函数，生成中间结果 <k2, v2>。

3. Map 端 Shuffle（核心）：
（1）写入缓存：Map 输出不直接写盘，而是先写入默认 100MB 的环形内存缓冲区；
（2）溢写（Spill）：当缓冲区占用达到 80% 阈值时，后台线程启动溢写到本机磁盘；
（3）分区与排序：溢写前先按 Partitioner（默认 Hash(key) % R）确定每个键去哪个 Reduce，再在各分区内按 Key 快速排序（Sort）；
（4）可选 Combine：若配置了 Combiner，则对排序后同 Key 数据做一次本地预合并；
（5）归并（Merge）：一个 Map 可能产生多个溢写小文件，任务结束前将它们归并成一个按分区有序的大文件。

4. Reduce 端 Shuffle（核心）：
（1）拉取（Copy）：各 Reduce 任务启动复制线程，通过 HTTP 从各个已完成的 Map 节点拉取属于自己分区编号的数据片段；
（2）归并排序（Merge & Sort）：将拉取到内存/磁盘的多个有序片段进行多路归并排序，将相同 Key 的所有 Value 聚合成 <k2, list(v2)>。

5. Reduce 执行与输出阶段：
依次调用用户重写的 reduce() 函数处理每组 <k2, list(v2)>，生成最终结果 <k3, v3> 并通过 OutputFormat 持久化写回 HDFS。`,
    },
    {
      id: 'c7-4',
      index: 4,
      pptQuestion: '什么是“计算向数据靠拢”？为什么采用这一思想？',
      source: 'PPT Slide 5 · 第 4 条 · 教材 Ch7 P7',
      keywords: ['移动计算而非移动数据', '本地执行', '磁盘带宽大于网络带宽', '减少网络拥塞', '提高集群吞吐'],
      noviceHint:
        '与其把整座十万吨粮仓搬到厨师家里做饭（数据向计算靠拢），不如派几个背着锅的厨师坐公交去粮仓现场做饭（计算向数据靠拢）！',
      oneLiner: '把计算代码调度到存有目标 HDFS 数据块的物理节点本地执行；因为移动几 KB 代码比跨网络搬运 TB/PB 数据快得多、省得多。',
      answer: `1. 什么是“计算向数据靠拢”？
传统高性能计算（HPC）通常采用“数据向计算靠拢”（先通过网络把远端存储的数据拉到计算节点再运算）；
而 MapReduce 采用相反策略：调度器尽量将 Map 计算任务直接发送到存储对应 HDFS 数据块的同一台物理节点（或同一机架节点）上就地执行，实现“移动计算程序，而不是移动海量数据”。

2. 为什么采用这一思想？
（1）开销悬殊：大数据时代待处理的数据规模高达 TB/PB 级，而 MapReduce 计算程序代码通常只有几 KB 到几 MB，在网络中传输代码的代价远远小于传输海量数据；
（2）带宽瓶颈：单机本地磁盘的顺序读取带宽通常远高于跨节点、跨机架的网络带宽，本地读写速度更快；
（3）避免网络拥塞：成百上千个节点同时跨网络搬运海量数据会瞬间打满核心交换机带宽；就地计算大幅削减了集群网络流量，显著提升了整体吞吐量与扩展性。`,
    },
    {
      id: 'c7-5',
      index: 5,
      pptQuestion: 'Combiner的作用（定义归并数据的合并）？使用combiner与不使用combiner时的MapReduce执行Wordcount的区别。',
      source: 'PPT Slide 5 · 第 5 条 · 教材 Ch7 P25-P26',
      keywords: ['Map 端迷你 Reduce', '减少 Shuffle 网络传输量', '最终结果一致', '传输条目锐减', '结合律与交换律', '不能直接求均值'],
      noviceHint:
        '全校统计选票：不开 Combiner 是每个班把 50 张选票一张张快递给校长；开 Combiner 是班长先在本班数好“张三 30 票、李四 20 票”只寄一张汇总条，结果完全一样但快递费省 90%！',
      oneLiner: 'Combiner 是 Map 端本地预聚合，用来压缩 Shuffle 网络传输量；WordCount 开启后最终结果完全相同但跨网传输量大减（注意不能直接用于求平均值）。',
      answer: `1. Combiner 的定义与作用：
Combiner 本质上是运行在每个 Map 节点本地的“迷你 Reducer”（在 Map 端 Shuffle 溢写/合并阶段执行）。它的核心作用是：在中间结果跨网络发送给 Reduce 之前，先对本机 Map 输出的相同 Key 做一次局部归并合并，从而大幅减少 Shuffle 阶段的磁盘写入量、网络传输带宽占用以及 Reduce 端的处理压力。

2. WordCount 中使用与不使用 Combiner 的区别：
假设某 Map 节点处理完分片后产生 4 条中间结果：<cat, 1>, <cat, 1>, <cat, 1>, <dog, 1>：
• 不使用 Combiner：
  - 该 Map 会把全部 4 条 <word, 1> 原封不动跨网络发送给 Reduce；
  - Reduce 端收到长列表 <cat, [1, 1, 1, ...]> 后再做最终累加，网络 I/O 与 Shuffle 开销极大。
• 使用 Combiner：
  - Map 端本地先将相同的键归并压缩为 2 条：<cat, 3>, <dog, 1>，再跨网络发送给 Reduce；
  - Reduce 端收到的是已经局部汇总后的短列表（如 <cat, [3, 2]>），累加得到 <cat, 5>；
• 结论对比：两者得到的 WordCount 最终结果完全一致，但使用 Combiner 后跨网络传输的数据量大幅降低、作业执行明显更快。

3. 适用边界（高能必考反例）：
Combiner 仅适用于满足“结合律与交换律”的运算（如求和 Sum、计数 Count、求 Max/Min）；不能直接用于求平均值 Avg！
反例：数据 [2, 4] 和 [6]，真实均值 = (2+4+6)/3 = 4.0；若直接用 Avg 做 Combiner，局部得 3 和 6，再求平均得 (3+6)/2 = 4.5（错误！需改为传 <sum, count> 二元组）。`,
      pitfall: '大题问 Combiner 限制时，顺手写出“求平均值反例 avg(avg(2,4), avg(6))=4.5 ≠ 4.0”能直接拿满印象分！',
    },
    {
      id: 'c7-6',
      index: 6,
      pptQuestion: 'MapReduce的关系自然连接运算',
      source: 'PPT Slide 5 · 第 6 条 · 教材 Ch7 P28-P29',
      keywords: ['公共属性 B 为 Key', 'Value 打表来源标签', 'Shuffle 汇聚同键', 'Reduce 拆表做笛卡尔积', '无匹配单边键丢弃'],
      noviceHint:
        '两张表要按公共列 B 拼在一起：Map 阶段给每条数据贴上“我来自 R 表”或“我来自 S 表”的贴纸，统一按 B 分组送给同一个 Reduce，Reduce 把两边贴纸配对组合即可！',
      oneLiner: 'R(A,B) ⋈ S(B,C)：Map 输出 <b, ("R", a)> 与 <b, ("S", c)>；Shuffle 聚同键 b；Reduce 拆出 listR 与 listS 做笛卡尔积输出 (a,b,c)，缺一边则丢弃。',
      answer: `设关系 R(A, B) 与关系 S(B, C) 需要基于公共属性 B 执行自然连接 R ⋈ S（输出三元组 (a, b, c)），其 MapReduce 算法设计如下：

1. Map 阶段（以公共属性为 Key，Value 打来源表标签）：
• 读取 R 表中的每条元组 (a, b)，输出中间键值对：<b, ("R", a)>；
• 读取 S 表中的每条元组 (b, c)，输出中间键值对：<b, ("S", c)>。
（关键点：必须打上表名标签 "R" / "S"，否则 Reduce 阶段无法区分数据来自哪张表！）

2. Shuffle 阶段（按公共属性 B 自动汇聚）：
框架自动将两张表中具有相同属性值 b 的所有带标签记录汇聚到同一个 Reduce 任务中，形成 <b, [("R", a1), ("R", a2), ("S", c1), ...]>。

3. Reduce 阶段（拆集合 + 笛卡尔积 + 丢弃无匹配键）：
• 遍历键 b 对应的 Value 列表，根据标签分别存入两个临时集合 listR 和 listS；
• 若 listR 或 listS 任意一个为空（说明该键值只出现在单张表中，无连接匹配），则直接忽略丢弃、不输出；
• 若两者均非空，则对 listR 和 listS 做两层嵌套循环（笛卡尔积），对每一对 a ∈ listR、c ∈ listS 输出自然连接结果元组 (a, b, c)。

4. 示例验证：
若 R = {(a1, 1), (a2, 1), (a3, 2)}，S = {(1, c1), (1, c2), (3, c3)}：
• Key=1 时 listR=[a1, a2], listS=[c1, c2] → 输出 2×2=4 条：(a1,1,c1), (a1,1,c2), (a2,1,c1), (a2,1,c2)；
• Key=2（缺 S）与 Key=3（缺 R）均自动丢弃。`,
    },
  ],

  ch09: [
    {
      id: 'c9-1',
      index: 1,
      pptQuestion: 'Hadoop的缺陷与SPARK的优点。Spark优点的实现方式。',
      source: 'PPT Slide 6 · 第 1 条 · 教材 Ch10 P8-P11',
      keywords: ['表达能力有限', '磁盘 I/O 开销大', '延迟高不适迭代', '高效/易用/通用/兼容', '内存 RDD', 'DAG 流水线', '多线程复用 JVM'],
      noviceHint:
        'MapReduce 像死板学徒：切完菜放回冰箱（写 HDFS）、每次干活重新租厨房（启 JVM 进程）；Spark 直接在台面内存里用 DAG 一口气流水线做完，同一厨房多线程复用，快 10~100 倍！',
      oneLiner: 'Hadoop 缺陷：表达受限、中间结果频落盘 I/O 大、每 Task 启 JVM 慢不适迭代；Spark 优点（高效/易用/通用/兼容）靠内存 RDD + DAG 流水线 + Executor 多线程复用 JVM 实现。',
      answer: `一、Hadoop MapReduce 的主要缺陷：
1. 表达能力有限：只提供 Map 和 Reduce 两种抽象，复杂多步计算必须强行拆分成多个串行作业，代码冗长；
2. 磁盘 I/O 开销极大：每次 Map 和 Reduce 作业的中间结果都必须落地写入 HDFS 磁盘，造成巨大的磁盘读写与序列化开销；
3. 延迟高、不适合迭代与交互式计算：每个 Task 都需要独立启动和销毁一个 JVM 进程，启动开销大，难以胜任机器学习多轮迭代与秒级交互查询。

二、Spark 的四大优点：
1. 高效（运行速度快：内存中可比 Hadoop MR 快 100 倍，磁盘上快 10 倍）；
2. 易用（提供 Scala / Python / Java / R 80+ 高级算子，支持交互式 Shell）；
3. 通用（构建统一栈，一套引擎覆盖批处理、SQL、流计算、机器学习与图计算）；
4. 兼容（可无缝运行在 Standalone / YARN / Mesos / K8s 上，直接读写 HDFS、HBase、Hive、Kafka）。

三、Spark“高效”等优点的核心实现方式：
（1）基于内存的 RDD 计算模型：将中间计算结果缓存在内存中复用，大幅减少磁盘读写；
（2）先进的 DAG（有向无环图）执行引擎：将连续的窄依赖算子合并在同一 Stage 内做内存流水线执行，消除无谓的落盘；
（3）线程级并发复用 JVM：Worker 节点的 Executor 进程常驻，通过多线程并发执行 Task，避免了 MapReduce 为每个任务反复启动 JVM 进程的巨大开销。`,
    },
    {
      id: 'c9-2',
      index: 2,
      pptQuestion: 'Spark生态系统的组件与其功能。',
      source: 'PPT Slide 6 · 第 2 条 · 教材 Ch10 P12-P15',
      keywords: ['Spark Core', 'Spark SQL', 'Spark Streaming', 'MLlib', 'GraphX', 'BDAS'],
      noviceHint:
        '记成“1 个通用底座 + 4 个专业插件”：底座 Spark Core 管内存调度，上面插着查表的 SQL、算实时流的 Streaming、做 AI 的 MLlib、算社交图的 GraphX。',
      oneLiner: '五大组件：Spark Core（RDD/DAG 底座）、Spark SQL（结构化查询）、Spark Streaming（微批流计算）、MLlib（机器学习）、GraphX（图计算）。',
      answer: `Spark 生态系统（源自 UC Berkeley 的 BDAS 伯克利数据分析栈）采用“统一核心底座 + 四大上层组件”架构：

1. Spark Core（核心底座）：
• 功能：整个生态系统的基石，提供核心数据结构 RDD（弹性分布式数据集）、DAG 任务调度、内存管理、故障恢复以及与存储系统交互的底层基础 API；
• 底层可运行在 Standalone、Hadoop YARN、Apache Mesos 等多种集群管理器上。

2. Spark SQL（结构化数据处理）：
• 功能：用于处理结构化与半结构化数据，提供 DataFrame / Dataset 抽象与标准 SQL 查询接口，兼容 Apache Hive Metastore 与 HiveQL，并内置 Catalyst 查询优化器。

3. Spark Streaming（实时流计算）：
• 功能：支持高吞吐、可容错的实时数据流处理，通过 DStream（离散流）按固定时间片将持续流切分为微批 RDD 交给 Spark Core 引擎处理。

4. MLlib（分布式机器学习库）：
• 功能：内置大量分布式机器学习常用算法与工具，涵盖分类、回归、聚类、协同过滤推荐、降维以及特征提取与模型评估流水线。

5. GraphX（分布式图计算框架）：
• 功能：面向大规模图结构数据的并行计算组件，提供图构建、图转换以及 Pregel API、PageRank、连通分量、三角形计数等经典图算法。`,
    },
    {
      id: 'c9-3',
      index: 3,
      pptQuestion: 'RDD与DAG的基本概念',
      source: 'PPT Slide 6 · 第 3 条 · 教材 Ch10 P17-P22',
      keywords: ['弹性分布式数据集', '只读/不可变', '分区记录集合', '血缘 Lineage 容错', '有向无环图 DAG'],
      noviceHint:
        'RDD 是“只读、切分在多台机子内存里的分布式数组”，而且记住自己是怎么算出来的（血缘），坏了一块照菜谱重算就行不用 3 副本；DAG 则是把所有算子步骤串起来的有向路线图。',
      oneLiner: 'RDD = 只读分区分布式内存数据集，靠血缘（Lineage）重算容错；DAG = 刻画 RDD 转换依赖的有向无环执行图。',
      answer: `1. RDD（Resilient Distributed Dataset，弹性分布式数据集）的基本概念：
• 定义：RDD 是 Spark 最核心的分布式内存数据抽象，表示一个“只读的（不可变）、可分区的”分布式记录集合，其数据可以分散存储在集群各节点的内存中并行计算。
• 核心创建方式：只能通过在稳定存储（如 HDFS）上的数据集，或通过对其他已有 RDD 执行确定性的粗粒度转换操作（Transformation）生成新 RDD。
• 弹性与容错机制（血缘 Lineage）：RDD 不通过昂贵的内存多副本容错，而是记录自身从父 RDD 衍生而来的依赖历史（血缘关系 Lineage）。一旦某个分区因节点故障丢失，Spark 只需沿着血缘对该分区重新计算即可快速恢复；同时内存不足时可自动溢写磁盘，体现“弹性”。

2. DAG（Directed Acyclic Graph，有向无环图）的基本概念：
• 定义：DAG 是一种由顶点和有向边构成、且不存在任何闭合回路的拓扑图。
• 在 Spark 中的含义：每个顶点代表一个 RDD，每条有向边代表 RDD 之间的转换操作与依赖关系。Spark 借助 DAGScheduler 对整张 DAG 进行全局优化，把连续的窄依赖合并在同一 Stage 中流水线执行，避免像 MapReduce 那样每步强制落盘。`,
    },
    {
      id: 'c9-4',
      index: 4,
      pptQuestion: 'RDD转换操作与行动操作的区别。',
      source: 'PPT Slide 6 · 第 4 条 · 教材 Ch10 P23-P25',
      keywords: ['Transformation 返回新 RDD', '惰性求值不执行', 'Action 返回非 RDD/写外存', '触发 Job 执行'],
      noviceHint:
        'Transformation 像在纸上写菜谱（写多少步都不开火，输出还是新菜谱 RDD）；Action 才是喊一声“上菜！”（立刻点火做饭，端出真正的结果或写进磁盘）。',
      oneLiner: '转换（Transformation）惰性求值、仅记录血缘并返回新 RDD；行动（Action）立即触发 DAG 提交执行，返回结果值给 Driver 或写出到外部存储。',
      answer: `RDD 支持两类操作：转换操作（Transformation）与行动操作（Action），二者的核心区别如下：

1. 返回值类型不同：
• 转换操作（Transformation）：从一个已有的 RDD 创建并返回一个“新的 RDD”（如 map、filter、reduceByKey）；
• 行动操作（Action）：不再返回 RDD，而是向驱动程序（Driver）返回一个非 RDD 的具体计算结果（标量、数组等），或者将数据持久化写出到外部存储系统（如 count、collect、saveAsTextFile）。

2. 执行时机不同（是否触发计算）：
• 转换操作采用“惰性求值（Lazy Evaluation）”：调用时并不会立刻分配资源执行计算，而只是在内存中记录 RDD 之间的转换依赖（血缘 Lineage）与构建 DAG；
• 行动操作是真正的“执行开关”：一旦遇到 Action，Spark 立刻触发一个 Job，将前面累积的整张 DAG 提交给调度器划分 Stage 并下发到集群真正执行计算。

3. 角色定位不同：
• 转换操作用于定义数据加工的逻辑流水线（构造 DAG）；
• 行动操作用于触发计算并获取最终输出。`,
    },
    {
      id: 'c9-5',
      index: 5,
      pptQuestion: 'RDD哪些操作属于转换操作，哪些操作属于行动操作（常用API表）？',
      source: 'PPT Slide 6 · 第 5 条 · 教材 Ch10 P24-P25',
      keywords: ['map/filter/flatMap/union', 'groupByKey/reduceByKey/join/distinct', 'count/collect/first/take/reduce/foreach/saveAsTextFile'],
      noviceHint:
        '最容易考挂的一对双胞胎：带 ByKey 的 reduceByKey() 返回新 RDD 是转换操作；不带 ByKey 的 reduce() 直接算出一个总和值，是行动操作！',
      oneLiner: '常用转换：map/flatMap/filter/union/distinct/groupByKey/reduceByKey/sortByKey/join；常用行动：count/collect/first/take/reduce/foreach/saveAsTextFile。',
      answer: `一、常用转换操作（Transformation，返回新 RDD，惰性不执行）：
• filter(func)：筛选出满足条件的元素，返回新 RDD（窄依赖）
• map(func)：将每个元素经函数 1:1 映射为新元素（窄依赖）
• flatMap(func)：将每个元素映射为 0~多个元素后拍平展开，常用于拆词（窄依赖）
• mapPartitions / mapValues：按分区批量变换 / 仅对键值对的 Value 变换（窄依赖）
• union(other) / sample() / coalesce()：合并两 RDD / 抽样 / 减少分区（窄依赖）
• groupByKey()：按相同 Key 分组，返回 (K, Iterable<V>)（宽依赖，全量 Shuffle）
• reduceByKey(func)：先在 Map 端本地预聚合，再按 Key Shuffle 归约（宽依赖，比 groupByKey 高效）
• sortByKey() / distinct() / repartition() / intersection()：排序 / 去重 / 重分区 / 交集（宽依赖）
• join(other) / cogroup(other)：按键连接 / 协同分组（不同分区器为宽依赖，同分区器为窄依赖）

二、常用行动操作（Action，触发真正计算，返回结果或写外存）：
• count()：返回 RDD 中元素的总个数（标量）
• collect()：以数组形式将 RDD 中所有元素拉回 Driver 端
• first() / take(n)：返回 RDD 中的第 1 个 / 前 n 个元素
• takeOrdered(n)：按自然序或指定顺序返回前 n 个元素
• reduce(func)：通过函数 func 全局两两聚合 RDD 所有元素，返回一个标量结果
• countByKey()：统计键值对 RDD 中每个 Key 出现的次数，返回 Map
• foreach(func)：在各分区遍历每个元素执行指定副作用（如写入数据库）
• saveAsTextFile(path)：将 RDD 元素以文本文件写出到 HDFS 或本地文件系统`,
      pitfall: '期末高频陷阱题：reduce(func) 是 Action（返回单值），reduceByKey(func) 是 Transformation（返回新 RDD），考前务必一眼认准！',
    },
    {
      id: 'c9-6',
      index: 6,
      pptQuestion: 'RDD惰性调用与DAG的构建。',
      source: 'PPT Slide 6 · 第 6 条 · 教材 Ch10 P26',
      keywords: ['惰性调用 Lazy Evaluation', '记录血缘关系', '遇到 Action 才提交', 'DAGScheduler', '流水线优化'],
      noviceHint:
        '为什么要“犯懒”？因为只有等你把所有步骤全说完，Spark 才能从上帝视角看到全盘路线图（DAG），把能合并的步骤一口气做完，甚至省掉不需要读的数据！',
      oneLiner: '惰性调用指 Transformation 只记录血缘链构建 DAG 而不立即计算，直到 Action 出现才触发 DAGScheduler 整体优化并提交执行。',
      answer: `1. 什么是 RDD 的惰性调用（Lazy Evaluation）？
在 Spark 程序中，每次对 RDD 调用转换操作（如 textFile → flatMap → map → filter → reduceByKey），Spark 并不会立即读取数据或启动集群计算，而仅仅是在 Driver 内存中记录“新 RDD 依赖哪个父 RDD、执行什么变换函数”，直到程序遇到第一个行动操作（Action，如 collect、count、saveAsTextFile）时，才真正启动分布式计算。

2. DAG 的构建与执行过程：
（1）构建阶段：随着一连串 Transformation 不断调用，父子 RDD 通过依赖对象（NarrowDependency / ShuffleDependency）串接成一张有向无环图（DAG）；
（2）触发阶段：调用 Action 操作后，SparkContext 将末端 RDD 及其完整血缘 DAG 提交给 DAGScheduler；
（3）优化与切分阶段：DAGScheduler 从后向前遍历整张 DAG，根据宽窄依赖将其划分为多个有序执行的 Stage，每个 Stage 内部的所有窄依赖算子会被融合成一条内存流水线（Pipeline），交由 TaskScheduler 分发给集群 Executor 并行执行。

3. 采用惰性调用的好处：
• 支持全局流水线优化，避免每步产生多余中间结果与磁盘 I/O；
• 减少无用计算（例如后面紧跟 take(1) 时无需全量处理整个数据集）。`,
    },
    {
      id: 'c9-7',
      index: 7,
      pptQuestion: 'Spark宽依赖与窄依赖的定义，DAG阶段的划分',
      source: 'PPT Slide 6 · 第 7 条 · 教材 Ch10 P28-P35',
      keywords: ['窄依赖最多被一个子分区用', '宽依赖被多个子分区用', 'Shuffle 边界', '从后向前倒推', '遇宽切 Stage', '同分区器 join 为窄'],
      noviceHint:
        '窄依赖是“一对一专人对接”（不需要打乱重发，直接流水线连着算）；宽依赖是“全员把牌打乱重洗”（必须 Shuffle 落盘），所以从终点往回走，每撞到一次宽依赖就切一刀分 Stage！',
      oneLiner: '窄依赖（父分区最多供 1 子分区，无 Shuffle）；宽依赖（父分区供多个子分区，触发 Shuffle）；Stage 划分：从末端 RDD 反向倒推，遇窄合并、遇宽切开。',
      answer: `1. 窄依赖与宽依赖的严格定义：
• 窄依赖（Narrow Dependency）：父 RDD 的每一个分区“最多只被”子 RDD 的“一个”分区所使用（1 对 1 或多对 1 对应关系），不涉及跨节点数据混洗（无 Shuffle）。
  - 常见算子：map、filter、flatMap、union、sample；以及两个父 RDD 已使用相同 Partitioner 时的 join / cogroup。
• 宽依赖（Wide Dependency / ShuffleDependency）：父 RDD 的同一个分区的数据被子 RDD 的“多个”分区共同使用（1 对多交叉关系），必然触发跨节点网络 Shuffle。
  - 常见算子：groupByKey、reduceByKey、distinct、sortByKey、repartition、intersection，以及未对齐分区器的 join。

2. 容错代价差异：
• 窄依赖某子分区丢失，只需重算对应的那一个父分区，恢复极快；
• 宽依赖某子分区丢失，可能需要重算所有上游父分区，开销大（因此通常在宽依赖处做 Shuffle 持久化或 Checkpoint）。

3. DAG 阶段（Stage）划分算法（必背口诀：从后往前倒推，遇窄合并，遇宽切开）：
（1）当 Action 触发 Job 后，DAGScheduler 从最后一个 RDD 出发，沿着依赖关系“从后向前”递归回溯；
（2）如果遇到窄依赖，就将其纳入当前 Stage 中，合并为同一条内存流水线（Pipeline）连续执行；
（3）每当遇到宽依赖（ShuffleDependency），说明必须等上游所有分区 Shuffle 落盘完成后下游才能开始，于是就在此处“断开”，划出一个新的前置 Stage；
（4）如此回溯直至起点 RDD，最终得到按拓扑顺序依次执行的若干 Stage（其中总 Stage 数 = 宽依赖次数 + 1）。`,
      pitfall: '经典边界考点：join() 并非永远是宽依赖——若两个父 RDD 已按相同 Partitioner（如相同 HashPartitioner）分区，则同键已在同分区，无需 Shuffle，属于窄依赖！',
    },
  ],

  ch10: [
    {
      id: 'c10-1',
      index: 1,
      pptQuestion: '流数据的特点',
      source: 'PPT Slide 7 · 第 1 条 · 教材 Ch11 P4-P9 (§11.1.2)',
      keywords: ['快速持续到达无界', '来源众多乱序复杂', '价值随时间速衰', '重整体轻个别', '不十分关注全量存储'],
      noviceHint:
        '把流数据想成奔腾不息的江水：源源不断装不进一个桶（持续无界）、支流多泥沙混（多源乱序）、流过去就抓不住（价值速衰）、测水质看整条江不死盯一滴水（重整体）、舀一瓢测完就倒掉（不关注全量存）。',
      oneLiner: '流数据 5 大特点：①快速持续到达且规模无界 ②多源复杂可能乱序 ③价值随时间迅速衰减 ④重整体价值轻个别数据 ⑤不十分关注全量存储。',
      answer: `按照林子雨教材 §11.1.2，流数据（Streaming Data）具有以下 5 大核心特点：

1. 数据快速持续到达，潜在规模巨大且无界：
数据像水流一样 7×24 小时源源不断涌入系统，没有固定的结束边界，总体体量潜在无限大。

2. 数据来源众多、格式复杂，且顺序可能颠倒或不完整：
流数据往往来自成千上万个分布在全球的传感器、客户端或日志采集端，受网络延迟影响，到达顺序可能乱序甚至存在丢包缺失。

3. 数据价值随时间推移迅速衰减：
实时风控、交通调度、广告竞价等场景对时效极其敏感——数据刚产生时价值最高，几秒或几分钟后就会迅速贬值甚至失效。

4. 注重数据的整体价值，不过分关注个别数据：
流计算通常更关心某段时间窗口内的宏观趋势、聚合指标或异常模式，容忍个别孤立噪声或单条微小误差。

5. 不十分关注数据的存储：
与传统数据库强调全量持久化不同，流数据通常在内存中流过即实时处理，处理完毕后原始明细可直接丢弃，仅保存聚合结果或按需异步归档。`,
    },
    {
      id: 'c10-2',
      index: 2,
      pptQuestion: '传统数据处理与流数据处理的不同（批处理与流计算）',
      source: 'PPT Slide 7 · 第 2 条 · 教材 Ch11 P10',
      keywords: ['静态有界 vs 动态无界', '先存后算 vs 边来边算', '高延迟 vs 低延迟', '全量持久化 vs 轻存储', '离线报表 vs 实时风控'],
      noviceHint:
        '批处理是“月底对总账”，稳重但慢；流计算是“刷卡瞬间查防盗刷”，追求毫秒~秒级当场反应！',
      oneLiner: '批处理面向静态有界数据、先存后算、高吞吐高延迟；流计算面向动态无界流、边来边算、毫秒~秒级低延迟、轻存储重实时。',
      answer: `传统批处理（如 Hadoop MapReduce）与实时流计算（如 Storm / Spark Streaming）在以下 5 个维度存在显著不同：

1. 数据特征：
• 传统批处理：面向静态的、有限的、有界的历史数据集；
• 实时流计算：面向动态的、持续不断到达的无界数据流。

2. 处理方式：
• 传统批处理：采用“先存储后计算”模式，数据必须全部落盘（如存入 HDFS）后再启动作业处理；
• 实时流计算：采用“边到达边计算”模式，数据流经内存算子时直接实时加工，不等待全部数据到齐。

3. 响应时效与吞吐：
• 传统批处理：高吞吐量，但延迟极高（通常为分钟级至小时级）；
• 实时流计算：极低延迟（毫秒级至秒级响应），强调实时性。

4. 存储关注度：
• 传统批处理：重视数据的全量持久化存储以及单条数据的精确完整性；
• 实时流计算：不十分关注全量原始存储，更关注滑动时间窗口内的整体趋势与实时指标。

5. 典型应用场景：
• 传统批处理：离线数据仓库、月度/年度财务报表、全量用户画像训练；
• 实时流计算：信用卡防盗刷风控、双十一实时成交大屏、实时交通路况预警、物联网设备异常报警。`,
    },
    {
      id: 'c10-3',
      index: 3,
      pptQuestion: 'MapReduce为什么不适用于流计算',
      source: 'PPT Slide 7 · 第 3 条 · 教材 Ch11 P10 / P25',
      keywords: ['先存储后计算', 'HDFS 落盘延迟高', '面向静态有界数据', '作业算完退出非常驻', '调度与磁盘 Shuffle 慢'],
      noviceHint:
        '信用卡被盗刷时，如果用 MapReduce 先攒一天流水存进 HDFS、再开机调度跑半小时报表，坏人早把钱转空了！',
      oneLiner: 'MapReduce 不适用流计算的三大原因：①先存 HDFS 再算延迟太高 ②面向静态有界数据、算完即退出无法常驻 ③任务调度与磁盘 Shuffle 开销过大。',
      answer: `Hadoop MapReduce 是为大规模离线批处理设计的，以下核心架构特性决定了它无法胜任实时流计算：

1. “先存储后计算”机制导致极高延迟：
MapReduce 要求输入数据必须先完整写入分布式文件系统 HDFS 才能开始处理，且整个作业必须等所有 Map 全部结束后 Reduce 才能得出最终结果，延迟高达分钟甚至小时级，无法满足流计算毫秒~秒级的实时响应需求。

2. 面向静态有界数据集，任务非常驻运行：
MapReduce 作业启动后处理完有限规模的静态文件就会结束退出并释放进程；而流计算面对的是永不终止的无界数据流，需要计算拓扑（如 Storm Topology）7×24 小时常驻内存、数据一到立即触发处理。

3. 调度与磁盘 I/O 开销过大：
MapReduce 每个 Task 需要启动独立 JVM，且 Shuffle 阶段强制将大量中间数据反复读写本地磁盘和 HDFS，难以承受高频、连续到达的实时事件流。`,
    },
    {
      id: 'c10-4',
      index: 4,
      pptQuestion: '流计算一般处理流程',
      source: 'PPT Slide 7 · 第 4 条 · 教材 Ch11 P12-P14 (§11.2.1)',
      keywords: ['数据实时采集', '数据实时计算', '实时查询服务', '消息队列 Kafka 缓冲削峰'],
      noviceHint:
        '记教材标准的“三步走”（采集 → 计算 → 查询服务），再顺手补一句工程实践常在采集和计算之间插个 Kafka 水库蓄洪削峰，既忠于教材又有工程深度！',
      oneLiner: '教材 3 阶段：数据实时采集 → 数据实时计算 → 实时查询服务（工程常在采集与计算间加 Kafka 消息队列削峰缓冲）。',
      answer: `按照林子雨教材 §11.2.1，流计算的一般处理流程分为三大核心阶段（在工程落地中常配合消息队列形成四步链路）：

1. 第一阶段：数据实时采集
• 功能：从分布在各处的数据源（Web 日志、APP 埋点、IoT 传感器、交易流水等）以低延迟、高吞吐的方式持续抓取实时数据流；
• 代表工具：Flume、Logstash、Fluentd。
• 工程缓冲环节（重要补充）：在采集与计算之间通常部署高吞吐分布式消息队列（如 Apache Kafka），起到解耦上下游、异步削峰填谷和防数据丢失的作用。

2. 第二阶段：数据实时计算
• 功能：实时流计算引擎常驻内存，持续消费流入的数据流，执行过滤、清洗、关联、滑动窗口聚合统计、规则预警或在线机器学习推理；
• 代表框架：Apache Storm、Spark Streaming、Apache Flink。

3. 第三阶段：实时查询服务（展示与落地）
• 功能：将实时计算产出的聚合指标或预警结果即时写入高速存储/缓存（如 Redis、HBase、Elasticsearch），对外提供毫秒~秒级实时监控大屏展示、实时推荐或风控拦截决策服务。`,
    },
    {
      id: 'c10-5',
      index: 5,
      pptQuestion: '流计算的两大框架：Storm和Spark streaming',
      source: 'PPT Slide 7 · 第 5 条 · 教材 Ch11 P24-P44',
      keywords: ['Storm 纯流逐条', 'Spout / Bolt / Topology', 'Nimbus / Supervisor / ZooKeeper', 'Spark Streaming 微批', 'DStream', '滑动窗口'],
      noviceHint:
        'Storm 像手工匠人来一件立刻加工一件（纯流、极低延迟）；Spark Streaming 像打包流水线每隔 1 秒凑一小箱统一加工（微批、超高吞吐且复用 Spark 生态）。',
      oneLiner: 'Storm：纯流逐条（Spout/Bolt/Topology，Nimbus/Supervisor/ZK），毫秒级延迟；Spark Streaming：微批（DStream + 滑动窗口），百 ms~秒级延迟但吞吐更高、生态统一。',
      answer: `一、Apache Storm（真正意义上的“纯流”实时计算框架）：
1. 处理模型：真正逐条处理每条事件消息（Tuple），响应延迟极低（毫秒级），但单核吞吐量相对较低。
2. 核心编程抽象：
• Topology（拓扑）：常驻内存的有向计算任务图，一旦提交永不自动停止；
• Spout（喷口）：拓扑的数据源头，负责从 Kafka/外部源源不断读取并发送 Tuple；
• Bolt（转接头）：拓扑中的计算算子，负责接收 Tuple 执行过滤、聚合、写库或再转发。
3. 体系架构（主从 + 协调）：
• Nimbus（主节点）：负责资源分配、任务调度与故障监控；
• Supervisor（工作节点）：监听分配的任务并启停 Worker 进程；
• ZooKeeper：保存集群状态与心跳，保证主从无状态高可用。

二、Spark Streaming（“微批处理 Micro-batch”流计算框架）：
1. 处理模型：将持续输入的数据流按极小时间片（如 0.5 秒 / 1 秒）切分成一个个微小的批量数据集（RDD），交由 Spark Core 内存引擎高速批量处理。
2. 核心编程抽象：
• DStream（Discretized Stream，离散流）：代表连续数据流的高级抽象，底层本质是一系列按时间顺序连续生成的 RDD；
• 滑动窗口（Window Operations）：通过“窗口长度（统计多长时间数据）”与“滑动间隔（隔多久触发一次计算）”实现最近 N 秒热点统计。
3. 优缺点对比：
• 延迟在百毫秒~秒级（略高于 Storm），但吞吐量显著更高，且天然复用了 Spark Core 的血缘容错能力，可与 Spark SQL、MLlib、GraphX 无缝融合。`,
    },
  ],
};
