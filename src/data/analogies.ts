import type { AppRoute } from './chapters';

export type ChapterId = Exclude<AppRoute, 'hub' | 'compare'>;
export type WorldviewKey = 'library' | 'btube' | 'minecraft';

export interface WorldviewMeta {
  key: WorldviewKey;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const WORLDVIEWS: WorldviewMeta[] = [
  {
    key: 'library',
    label: '超级图书馆联盟',
    shortLabel: '超级图书馆',
    subtitle: '从大一大二 C 语言小阅览室，过渡到几百间平房分馆集群',
  },
  {
    key: 'btube',
    label: 'BTube 超大型视频平台',
    shortLabel: 'BTube 视频平台',
    subtitle: 'YouTube / B站级真实工业界业务链路',
  },
  {
    key: 'minecraft',
    label: '科幻 MC 元宇宙（PlanetCraft）',
    shortLabel: '科幻 MC 元宇宙',
    subtitle: '十亿人同服、1:1 地球尺寸、永不坏档的方块世界',
  },
];

export interface CBridgeItem {
  oldConcept: string;
  newConcept: string;
  diff: string;
}

export interface CodeDemo {
  title: string;
  lang: string;
  code: string;
  explain: string;
}

export interface SceneAnalogy {
  headline: string;
  story: string;
  mappings: { concept: string; role: string }[];
  whyNotOld: string;
  codeDemo?: CodeDemo;
}

export interface ChapterAnalogySet {
  chapterId: ChapterId;
  cBridge: CBridgeItem[];
  scenes: Record<WorldviewKey, SceneAnalogy>;
}

export const CHAPTER_ANALOGIES: Record<ChapterId, ChapterAnalogySet> = {
  ch01: {
    chapterId: 'ch01',
    cBridge: [
      { oldConcept: '单机结构体数组 / 链表', newConcept: '大数据 4V + 分布式集群', diff: '单机装不下算不动，拆到几百台廉价机器协同' },
      { oldConcept: '本地读 txt 写统计循环', newConcept: '四大计算模式', diff: '按静态批、实时流、关系图、交互 SQL 分工处理' },
      { oldConcept: '自己电脑的 CPU + 硬盘', newConcept: '云计算 + 物联网', diff: '物联网在外采集数据，云计算按需弹性提供大仓库与算力' },
    ],
    scenes: {
      library: {
        headline: '一间 C 课设小阅览室，如何被“信息爆炸”逼成超级图书馆联盟？',
        story:
          '大一大二写图书管理系统，只有几千本规整纸质书存在一块硬盘上。现在全城读者天天塞自制书和视频（UGC），摄像头门禁还 24 小时自动吐纸条（感知式），单间阅览室彻底装不下，只能用几百间便宜平房拼成超级图书馆联盟。',
        mappings: [
          { concept: '三大技术支撑', role: '书架越造越大（存储容量增加）、管理员脑子更快（CPU 提升）、分馆间公路更宽（网络带宽增加）。' },
          { concept: '4V 特征', role: 'Volume 书山破 PB、Variety 混进录像纸条、Velocity 1 秒内答复读者、Value 一屋监控里只有 3 秒线索（密度低总值高）。' },
          { concept: '四大层面技术', role: '收书拍灰（采集预处理）→ 分楼上架（存储管理）→ 翻书画图表（分析可视化）→ 门禁与借阅打码（安全与隐私保护）。' },
          { concept: '云计算 & 物联网', role: '物联网是全城自动采书车（数据来源），云计算是按需租用的弹性大仓库和算力池（底层支撑）。' },
        ],
        whyNotOld: '为什么单机 C 语言图书系统彻底失效？因为数据体量、增长速度和杂乱格式同时突破了单台电脑的内存与磁盘上限。',
      },
      btube: {
        headline: '日活几亿人的 YouTube / B站级视频平台，每天都在上演大数据全流程',
        story:
          '早期是站长自己传剧（运营式），后来全球 UP 主狂传 4K 视频发弹幕（UGC），现在每部手机每秒都在自动上报卡顿率、停留时长与划走动作（感知式），撑起整个推荐与营收体系。',
        mappings: [
          { concept: '4V 特征', role: '每天新增几十万小时 4K（Volume）、视频/弹幕 JSON/账单混存（Variety）、划走 1 秒内换推荐（Velocity）、3 小时直播里高能切片仅 20 秒（Value 密度低）。' },
          { concept: '四大计算模式', role: '凌晨批处理算 UP 主分成、流计算秒级抓突发热搜、图计算挖互粉水军团伙、查询分析随时 SQL 查科技区完播率。' },
          { concept: '四大层面含安全', role: 'Flume/Kafka 洗掉刷量爬虫 → 分布式存储原片与弹幕 → 算法挖掘与播放曲线 → 私密草稿隔离与未成年人数据脱敏。' },
        ],
        whyNotOld: '一台豪华数据库服务器光存全站 1 天的 4K 原片就会炸盘，更别提同时撑住数亿观众 1 秒内刷新个性推荐流。',
      },
      minecraft: {
        headline: '十亿人同服、1:1 真实地球尺寸的“PlanetCraft”元宇宙如何运转？',
        story:
          '10 人小服一台电脑随便跑；但十亿人戴着 VR 头显与触觉手套（物联网感知层）同时在线，全星球地表往下 256 格就是几百亿亿个方块，必须靠弹性云计算集群和四大计算模式协同扛住。',
        mappings: [
          { concept: '云计算 + 物联网', role: 'VR 头显/动作捕捉衣每秒 120Hz 传姿态数据（物联网）；今晚主城办 500 万人烟花晚会，云端几秒扩容 2000 台机（云计算）。' },
          { concept: '4V 特征', role: 'EB 级全星球区块（Volume）、方块矩阵/红石/语音/交易表（Variety）、挖钻石 1 秒同步全屏（Velocity）、挖矿日志 99.9% 圆石中藏着 3 条外挂瞬移铁证（Value）。' },
          { concept: '四大计算模式', role: '批处理做每日矿脉通胀普查、流计算毫秒封瞬移外挂、图计算顺交易网端掉黑产工作室、查询分析 SQL 查 TNT 狂魔榜。' },
        ],
        whyNotOld: '传统单机 MC 服务端连 500 人挤在同一主城都会 TPS 掉成 PPT，只有分布式存算与弹性云才能撑起全球无缝元宇宙。',
        codeDemo: {
          title: 'PlanetCraft · 物联网 VR 事件接入与四大计算模式分流（Java 伪代码）',
          lang: 'Java',
          code: `// 1. 物联网感知层：10 亿玩家的 VR 头显/手套 120Hz 上报事件（Variety 多源异构）
public void onPlayerSensorEvent(VrMotionEvent ev) {
    // 采集与预处理：清洗非法坐标，写入统一消息总线
    if (!ev.isValid()) return;

    // 2. 四大计算模式按时效分流（Velocity + Volume）
    streamEngine.checkTeleportCheat(ev);          // 流计算：毫秒级抓瞬移外挂
    hdfsArchive.appendAsync(ev.toLogBytes());     // 批处理源：归档供凌晨矿脉普查
    if (ev.isTradeEvent()) {
        graphEngine.updateTradeEdge(ev.from, ev.to); // 图计算：追踪黑产交易网
    }
    // 查询分析：GM 可随时用 SQL 查实时汇总表（如火山区 TNT 榜单）
}`,
          explain: '同一个玩家动作事件，根据时效与结构特征自动分流到流、批、图、查询四大引擎，这就是“大数据架构分工”。',
        },
      },
    },
  },

  ch03: {
    chapterId: 'ch03',
    cBridge: [
      { oldConcept: '单机文件系统 inode 目录表', newConcept: 'NameNode（FsImage + EditLog）', diff: '总目录放内存求快，块物理位置靠启动时 DN 上报重建' },
      { oldConcept: '硬盘 4KB 扇区 / 页', newConcept: 'HDFS 64MB / 128MB Block', diff: '箱子放大几万倍，专门为了最小化磁盘寻址开销' },
      { oldConcept: '假设单机硬盘永不坏', newConcept: '3 副本跨机架 + 心跳 + 校验和', diff: '把便宜平房随时倒塌当常态，靠冗余自动自愈' },
    ],
    scenes: {
      library: {
        headline: '总馆长（NN）+ 几百间平房仓管（DN）+ 整理便签的秘书（SNN）',
        story:
          '把 1GB 百科全书按 64/128MB 撕开装箱分散塞进几百间便宜平房。总馆长手里只抱总目录不搬书；仓管员每 3 秒打电话报平安（心跳）；秘书定时把厚便签合并进总目录（绝不是副馆长热备！）。',
        mappings: [
          { concept: '块存储 & 冗余 3 副本', role: '大箱子最小化跑腿寻址，最后一箱不浪费空间；每箱复印 3 份跨 2 栋楼（本屋 1 份 + 异楼 2 份）防整楼断电又省跨楼运费。' },
          { concept: 'SNN 意义与 Checkpoint', role: '防 EditLog 便签堆成山拖慢开馆重启：封旧便签开 edits.new → 秘书拉回合并成 FsImage.ckpt → 回传覆盖（仅冷备份非热备）。' },
          { concept: '就近读 & Pipeline 写', role: '读按距离(0/2/4/6)直奔最近平房；写拆 64KB 小包走消防员接力 DN1→DN2→DN3，反向回喊 ACK。' },
          { concept: '三种故障恢复', role: '总馆长倒了靠多目录/SNN/HA；平房塌了心跳超时补印副本；某箱受潮校验出错改读他份并重印。' },
        ],
        whyNotOld: '为什么怕 1 亿张 1KB 小传单？每张在总馆长内存里都要占 150B 目录，平房还空着，馆长脑子先炸了（HDFS 三大局限之一）！',
      },
      btube: {
        headline: '一条 10GB 4K 原片从 UP 主上传、跨机架存 3 份到观众无感播放的全程',
        story:
          'UP 主上传 10GB 4K 视频，HDFS 把它切成约 80 个 128MB 大块，按 Pipeline 接力存到 2 个机架的 3 台廉价服务器上；观众点开播放时直连最近 DataNode 拉流，中途硬盘坏道也丝毫不卡顿。',
        mappings: [
          { concept: '大块 128MB vs 小文件禁忌', role: '存 10GB 大视频如鱼得水；但若把全站 50 亿张 5KB 用户头像零散塞进 HDFS，NameNode 内存瞬间暴涨 750GB 当场 OOM！' },
          { concept: '64KB Pipeline 写入', role: 'UP 主服务端只传 1 份给 DN1，由 DN1→DN2→DN3 内部接力复制并反向回 ACK，无需自己传 3 遍堵死带宽。' },
          { concept: '拓扑就近读 + 校验和自愈', role: '厦门观众被分配离自己拓扑距离最近的健康副本；读到某块位翻转损坏时自动切换他份续播并通知 NN 后台重复制。' },
        ],
        whyNotOld: '如果让所有观众都经过 NameNode 转发视频流，或者把视频只存 1 份不冗余，高峰期总控机秒崩、坏一块盘就全站丢片。',
      },
      minecraft: {
        headline: '全星球“历史世界快照”与“紫禁城永不坏档”的底层冷库',
        story:
          'MC 自己就会把 32×32 个小区块打包成 Region 文件避免碎文件卡死；PlanetCraft 每天产生 500TB 全星球历史快照与回放录像，必须拆成 128MB 大块放进 HDFS 做跨机架 3 副本归档。',
        mappings: [
          { concept: 'WORM 与三大局限', role: '玩家脚下每秒狂拆的方块绝不能直接写 HDFS（不支持低延迟与任意位置随机修改）；只有“写完不再改、反复回放分析”的历史归档才交给 HDFS！' },
          { concept: '3 副本跨机架 = 永不坏档', role: '公会花两年造的 1:1 紫禁城快照按 3 副本跨 2 机架存；就算东区一整排机柜烧了，西区机柜完好无损，心跳超时后自动补齐第 3 份。' },
          { concept: 'SNN 定期整理世界档案目录', role: '每天几百万次区块快照归档全记进 EditLog，SNN 每小时合并生成新 FsImage，保证重启查档不卡死。' },
        ],
        whyNotOld: '把全球玩家正在实时破坏的方块直接放 HDFS 会瞬间卡死——这正好帮你一秒记住 HDFS 的三大局限性！',
        codeDemo: {
          title: 'PlanetCraft · 用 Hadoop HDFS API 归档紫禁城 128MB 区块快照（Java）',
          lang: 'Java',
          code: `Configuration conf = new Configuration();
FileSystem fs = FileSystem.get(conf);

// 1. 打包 32×32 个 Chunk 成大 Region 快照（避免大量小文件撑爆 NameNode 内存！）
Path snapshot = new Path("/planetcraft/snapshots/2099-05-01/asia_forbidden_city.mca");

// 2. 一次写入（WORM）：显式指定 3 副本 + 128MB 块，底层自动按 64KB Packet 走 Pipeline 写入
try (FSDataOutputStream out = fs.create(snapshot, true, 65536, (short) 3, 128 * 1024 * 1024L)) {
    out.write(packedRegionBytes); // DN1 → DN2(跨机架) → DN3(同机架) 接力 + 反向 ACK
}

// 注意：HDFS 不支持像本地文件那样 randomSeek 覆写中间某 4 个方块字节（三大局限之一）！
// 读取回档时，客户端自动按网络拓扑距离就近连 DataNode，并在内部校验 Checksum`,
          explain: '真实 Hadoop Java API：create() 指定副本数与块大小走 Pipeline 写盘，不支持原地随机修改，专存巨型冷归档。',
        },
      },
    },
  },

  ch04: {
    chapterId: 'ch04',
    cBridge: [
      { oldConcept: 'MySQL 固定列二维表 + B+ 树', newConcept: '稀疏多维有序映射 + 仅 RowKey 索引', diff: '空单元格不占空间，砍掉 Join 与二级索引换百亿行横向扩展' },
      { oldConcept: 'UPDATE 直接覆盖旧变量', newConcept: '64 位降序时间戳多版本', diff: '改值不擦旧记录，直接追加更新时间戳的新版本' },
      { oldConcept: '磁盘随机写某一行', newConcept: 'LSM-Tree（HLog + MemStore → StoreFile）', diff: '把极慢的随机写改造成顺序写日志 + 内存写，满后再 Flush' },
    ],
    scenes: {
      library: {
        headline: '按姓氏字典序排好、贴满历史日期的“超大便利贴墙”',
        story:
          '传统库像印死格子的成绩表，没选课也得占空位；HBase 像大白板，建墙时只划好几个大柜子（列族），柜子里随时贴新标签（列限定符），改数据不擦旧字，而是贴一张写着更新日期的便签盖在上面。',
        mappings: [
          { concept: '概念视图 vs 物理视图', role: '脑海里是一张稀疏大宽表（概念视图）；底层按列族拆成独立文件，某行某列族全空时整行不写（物理视图，如 com.cnn.www）。' },
          { concept: '三层寻址（不经 HMaster）', role: '查数据绝不找大老板：问门卫 ZK → 翻总索引 -ROOT-(永不分裂) → 翻分目录 .META. → 直奔目标 RegionServer 并记入本地缓存（最多 2³⁴ 个 Region）。' },
          { concept: 'RegionServer 读写流程', role: '写：先顺序记防丢总流水本(HLog)再贴内存白板(MemStore)→满后 Flush 成只读相册(StoreFile)→合并(Compaction)；读：MemStore→BlockCache→StoreFile。' },
        ],
        whyNotOld: '传统关系库存十亿行稀疏数据时，空字段白白占空间、改表结构锁全表、单机硬盘装不下还极难水平扩展。',
      },
      btube: {
        headline: '扛住春晚级并发发弹幕与千亿条播放历史的稀疏宽表',
        story:
          'BTube 全站有几亿视频、千亿条历史弹幕与用户观看记录，视频属性五花八门且每秒几十万条新弹幕涌入，正是 HBase 列族存储与 LSM-Tree 高速写入的经典战场。',
        mappings: [
          { concept: '四维坐标定位弹幕', role: '[RowKey=视频ID_反转时间戳, 列族=danmaku, 限定符=user_8848, Timestamp] → 唯一精准定位一条弹幕，且按时间倒序天然排好。' },
          { concept: '列式存储省 I/O', role: '把“基础元数据”和“高热弹幕正文”分放不同列族；后台只统计弹幕数时只需扫小列族，不读大字段且压缩比极高。' },
          { concept: 'HLog + MemStore 扛洪峰', role: '跨年晚会瞬间百万条弹幕涌入，先顺序追加 WAL 再入内存 MemStore 立刻返回成功，后台慢慢 Flush 成 HFile 与 Compaction。' },
        ],
        whyNotOld: '用传统 MySQL 单表存千亿条弹幕，随机写入 B+ 树页分裂会瞬间打爆磁盘 IOPS，且横向加机器分库分表痛苦无比。',
      },
      minecraft: {
        headline: '全星球“区块施工历史版本表”——没动过的荒地零存储开销',
        story:
          'PlanetCraft 里 95% 的深海和荒漠没人动过，只有主城和建筑区被亿万玩家反复改建。用 HBase 存方块历史修改记录：没改过的坐标压根不存（稀疏），每次施工自动打上时间戳支持任意回溯！',
        mappings: [
          { concept: '稀疏表 + 动态列限定符', role: 'RowKey 为区块坐标，列族为 blocks 和 sign_text；玩家只在 (12,64,8) 放了个箱子就只存这一格，其余几万个空气格不占 1 字节！' },
          { concept: '64 位降序时间戳回档', role: '熊孩子 t=100 炸了你 t=90 建的房子？改数据不覆写旧值，管理员直接读 t=90 的历史版本单元格就能精准复原你的建筑。' },
          { concept: '三层寻址 + 2³⁴ 海量容量', role: '客户端不经 HMaster 直连对应大洲的 RegionServer 读写区块，三层索引最高可索引 2³⁴ 个 Region，轻松装下整个星球。' },
        ],
        whyNotOld: '传统固定结构关系表必须为全星球每一个坐标预留固定列，且 UPDATE 会原地覆盖旧方块，既撑爆磁盘又丢了历史版本。',
        codeDemo: {
          title: 'PlanetCraft · HBase 四维坐标写入方块历史 & 按时间戳回档（Java）',
          lang: 'Java',
          code: `Table worldTable = connection.getTable(TableName.valueOf("planet_chunks"));

// 1. 稀疏写入：只存被玩家动过的坐标，其余空气格不占 1 字节！
//    四维坐标：[RowKey="asia#12_-4", CF="blocks", Qualifier="12,64,8", Timestamp=t]
Put buildHouse = new Put(Bytes.toBytes("asia#12_-4"));
buildHouse.addColumn(Bytes.toBytes("blocks"), Bytes.toBytes("12,64,8"), 90L, Bytes.toBytes("OAK_PLANK"));
worldTable.put(buildHouse); // 先顺序追加 HLog(WAL)，再写内存 MemStore 立刻返回！

// 2. t=100 时熊孩子炸掉了该格（追加新版本，不覆盖 t=90 旧值）
Put grief = new Put(Bytes.toBytes("asia#12_-4"));
grief.addColumn(Bytes.toBytes("blocks"), Bytes.toBytes("12,64,8"), 100L, Bytes.toBytes("AIR"));
worldTable.put(grief);

// 3. 管理员读出最近 2 个版本（时间戳 64 位降序：t=100 在前，t=90 在后），一键回档！
Get rollback = new Get(Bytes.toBytes("asia#12_-4")).readVersions(2);
Result res = worldTable.get(rollback);`,
          explain: 'HBase 原生 Java 客户端代码：动态列限定符（坐标）+ 显式时间戳多版本，完美演示稀疏存储与不覆写旧值。',
        },
      },
    },
  },

  ch05: {
    chapterId: 'ch05',
    cBridge: [
      { oldConcept: '数据库课学的 ACID 强事务', newConcept: 'BASE（基本可用/软状态/最终一致）', diff: 'Web 2.0 社交/点赞容忍秒级同步，用弱一致换超高并发与可用' },
      { oldConcept: '单机固定表 Schema + JOIN', newConcept: '四大 NoSQL（键值/列族/文档/图）', diff: '按数据结构专业化选型，放弃通吃换极致读写与水平扩展' },
      { oldConcept: '默认所有节点永远连通', newConcept: 'CAP 定理三选二（CP vs AP）', diff: '分布式网络分区 P 必发生，只能在强一致 C 与高可用 A 间二选一' },
    ],
    scenes: {
      library: {
        headline: '一本上锁的铁皮总账（RDBMS） vs 多块自由白板（NoSQL）',
        story:
          '以前全家共用一本铁皮账本，每记一笔都要上锁核对（ACID）；Web 2.0 时代百万人同时涌进馆里写评价，铁皮账本锁死了！只好换成多块白板分头记（NoSQL）。万一两间分馆电话线断了（分区 P）：要么暂停记账保账本一致（CP），要么各自先记晚几秒对齐（AP / BASE）。',
        mappings: [
          { concept: 'RDBMS 4 特性变负担', role: '强事务锁拖垮并发、严格实时性没必要、跨机多表 JOIN 极慢、固定 Schema 改字段锁大表。' },
          { concept: '四大类型 NoSQL', role: '键值=编号存包柜(Redis)、列族=按列大仓库(HBase)、文档=自由 JSON 文件夹(MongoDB)、图=人际蜘蛛网(Neo4j)。' },
          { concept: 'CAP 与 BASE', role: 'CA(2PC 单机 RDBMS)、CP(悲观锁/多数派：HBase/ZK)、AP(乐观锁/冲突解决：Cassandra/Dynamo) → 工程落脚点 BASE（基本可用、软状态、最终一致）。' },
        ],
        whyNotOld: '在分布式跨机房网络里，网线抖动分区（P）客观无法杜绝，所以现实工程中几乎不存在“既分布式又同时满足 C 和 A”的完美银弹。',
      },
      btube: {
        headline: '为什么 BTube 从不只用一种数据库，而是“多模混搭 + BASE 妥协”？',
        story:
          '大促或顶流发新片时，每秒百万次点赞、改简介、查热榜涌向后台。BTube 把最核心的“充值扣款”留在 MySQL（ACID），其余业务按特征拆给四大 NoSQL，在 CAP 间精准取舍。',
        mappings: [
          { concept: '四大 NoSQL 精准分工', role: 'Redis(键值)扛热榜与百万并发播放计数；HBase(列族)存千亿日志弹幕；MongoDB(文档)存结构常变的视频/活动页配置；Neo4j(图)查 3 跳水军关系网。' },
          { concept: 'BASE 原则活生生上演', role: '跨年流量暴涨时先关掉非核心评论配图（基本可用 BA），你点赞后好友 2 秒后才看到 +1（软状态 S → 最终一致 E），换来整站绝不宕机！' },
          { concept: 'CP vs AP 业务分流', role: '大会员扣费与分布式配置选 CP（HBase/ZK，绝不出错）；视频点赞数、浏览量选 AP（Cassandra/Dynamo，永远能点）。' },
        ],
        whyNotOld: '如果给每秒 50 万次的“点个赞”也套上银行级跨机 ACID 强事务和严格实时同步，整个视频网站会在几秒内锁死瘫痪。',
      },
      minecraft: {
        headline: '全服拍卖行（CP 宁可 503） vs 好友在线与点赞（AP / BASE）',
        story:
          '某天跨太平洋海底光缆被鲨鱼咬断（触发网络分区 P），亚服和美服失联！此时 PlanetCraft 的不同子系统必须立刻做出截然相反的 CAP 抉择。',
        mappings: [
          { concept: '拍卖行 & 钻石银行 → 死守 CP', role: '网线一断如果允许两边同时花同一笔钻石，玩家瞬间刷出无限神装！所以拍卖行立刻切 CP 返回 503 维护（弃 A 保 C，用悲观锁/多数派）。' },
          { concept: '好友状态 & 建筑点赞 → 拥抱 AP/BASE', role: '给好友城堡点个赞晚 3 秒同步完全无所谓！节点照常接受点赞（保 A），两服暂时显示不同赞数（软状态），光缆修好后自动合并一致（最终一致）。' },
          { concept: '四大 NoSQL 各司其职', role: 'Redis 存玩家实时坐标缓存、HBase 存区块历史、MongoDB 存千奇百怪的附魔装备 JSON、Neo4j 挖黑产交易图谱。' },
        ],
        whyNotOld: '把拍卖行做成 AP 会导致全服通货膨胀崩溃；把领地点赞做成 CP 则一断网全服卡死——没有放之四海而皆准的唯一选型。',
        codeDemo: {
          title: 'PlanetCraft · 跨洋断网分区（P）时，拍卖行(CP) vs 点赞(AP/BASE) 代码对照（Java）',
          lang: 'Java',
          code: `// 场景 A：全服拍卖行（必须 CP —— 弃 A 保 C，严防断网双花刷钻石！）
public TradeResult buyDiamondSword(String buyer, int price) {
    if (!quorumLock.canReachMajorityNodes()) {
        // 发生网络分区 P 且达不到多数派：宁可返回 503 拒绝交易，也绝不产生脏账！
        throw new ServiceUnavailableException("503 跨服网络分区，拍卖行暂停维护");
    }
    return hbaseLedger.atomicDeduct(buyer, price);
}

// 场景 B：玩家城堡点赞（选择 AP + BASE —— 弃强 C 保 A，永远可点！）
public LikeResult likeCastle(String castleId) {
    // 哪怕跨洋网线断了，本地节点仍立刻接受写入（BA 基本可用）
    localNode.incrementAndTagVersion(castleId, vectorClock.tick());
    // 此时亚服/美服赞数短暂不同（S 软状态），等光缆恢复后后台异步合并（E 最终一致）
    asyncReplicator.enqueueForHeal(castleId);
    return LikeResult.OK;
}`,
          explain: '同一款游戏里不同业务按 CAP 拆解：管钱用 CP（Quorum/悲观锁），管点赞用 AP/BASE（乐观写入 + 异步合并）。',
        },
      },
    },
  },

  ch07: {
    chapterId: 'ch07',
    cBridge: [
      { oldConcept: '单机 for 循环统计词频', newConcept: 'Map + Shuffle + Reduce', diff: '把循环拆成“各机器并行拆解(Map) → 按键汇总(Shuffle) → 分组归约(Reduce)”' },
      { oldConcept: '把数据读进 CPU 算', newConcept: '计算向数据靠拢', diff: '发几 KB 代码去存数据的节点本地跑，绝不跨网搬运 PB 数据' },
      { oldConcept: 'SQL 双表 INNER JOIN', newConcept: 'MapReduce 自然连接', diff: 'Map 以公共列为 Key、Value 打来源表标签，Reduce 做笛卡尔积' },
    ],
    scenes: {
      library: {
        headline: '派厨师去粮仓现场数扑克牌（计算向数据靠拢 + Combiner 预汇总）',
        story:
          '一万副扑克牌散在 10 间平房里，要按花色数总张数。别把一万副牌全扛回总控室（网络堵死），而是派 10 个人带几行计数规则直接去各平房现场数（Map），屋里先汇总成“红桃 120 张”（Combiner），再按花色寄给总计票员（Shuffle + Reduce）。',
        mappings: [
          { concept: '与 Hadoop 的关系', role: 'Hadoop 是整座工厂：HDFS 存牌、YARN 派人分屋、MapReduce 是具体数牌的批处理流水线。' },
          { concept: '两端 Shuffle 详细机制', role: 'Map 端写 100MB 环形缓存，满 80% 溢写并分区/排序/可选 Combine/Merge；Reduce 端 HTTP 拉取对应分区做多路归并后输入 reduce()。' },
          { concept: 'Combiner 边界陷阱', role: 'WordCount 开关结果完全一致但传输量锐减；但求均值不能直接用 Combiner，因为 avg(avg(2,4), avg(6)) = 4.5 ≠ 4.0！' },
        ],
        whyNotOld: '传统“数据向计算靠拢”把 PB 级数据全拉过核心交换机，光传数据就能把集群网线堵死一天，而传几 KB 代码只需几毫秒。',
      },
      btube: {
        headline: '凌晨离线精准结算全站昨日播放量与 UP 主激励分成',
        story:
          '每天凌晨 0 点，BTube 要对昨天全站几百亿条原始播放日志做大盘点：算出每个视频的有效播放量，并与 UP 主资料表做自然连接算出分成账单。',
        mappings: [
          { concept: 'Map / Reduce 输入输出', role: '默认 TextInputFormat 把每行日志变成 <字节偏移量, 行文本>；Map 拆出 <video_id, 1>；Shuffle 汇聚同视频；Reduce 算出 <video_id, 总播放量>。' },
          { concept: '开启 Combiner 省 90% 带宽', role: '爆款视频在某台日志机上出现 10 万次，开 Combiner 先本地合并成 <vid_99, 100000> 再发，跨机架流量骤降且最终分成一分不差！' },
          { concept: '自然连接（视频表 ⋈ UP 主表）', role: 'Map 统一以 uid 为 Key，视频记录打标签 ("V", 播放量)、UP 主表打标签 ("U", 姓名)；Reduce 拆出两组做笛卡尔积输出分成明细，缺一边自动丢弃。' },
        ],
        whyNotOld: '单机脚本跑几百亿条日志可能要算一整个星期，而 MapReduce 把任务就地派到几百台 HDFS 日志节点并行跑，一小时出账单。',
      },
      minecraft: {
        headline: '凌晨“全星球矿脉消耗普查”与“玩家表 ⋈ 公会表”自然连接',
        story:
          '每晚离线巡检全星球 10 亿玩家昨天的挖矿日志：统计每种矿石消耗总量，并把玩家战绩表与公会表做连接评出全服最强公会。',
        mappings: [
          { concept: '计算向数据靠拢', role: '亚服、欧服、美服的 500TB 挖矿归档都在各自本地 HDFS 盘里；调度器把几 KB 的统计 Jar 包直接派到当地节点本地跑，避免跨洋拉数据！' },
          { concept: 'Combiner 均值反例警示', role: '统计“全服挖了多少钻石”可以直接开 Combiner 求和；但想算“全服玩家平均等级”绝不能直接拿各服平均数再平均（需改传 <总等级, 人数>）。' },
          { concept: 'MapReduce 自然连接', role: 'R(玩家ID, 公会ID) ⋈ S(公会ID, 公会名)：Map 全以“公会ID”为 Key、Value 贴 "P"/"G" 标签，Reduce 笛卡尔积拼出完整名单，散人玩家因缺公会边自动过滤。' },
        ],
        whyNotOld: '若把全星球各洲的挖矿日志全部跨洋传到总部单台机器统计，跨国带宽费和耗时都会彻底失控。',
        codeDemo: {
          title: 'PlanetCraft · Hadoop MapReduce 矿脉普查 + 开启 Combiner（Java）',
          lang: 'Java',
          code: `// Map：就近调度到各洲存有挖矿日志的 HDFS 节点本地执行（计算向数据靠拢！）
public static class OreMapper extends Mapper<LongWritable, Text, Text, IntWritable> {
    private static final IntWritable ONE = new IntWritable(1);
    @Override
    protected void map(LongWritable offset, Text line, Context ctx) throws IOException, InterruptedException {
        String oreType = line.toString().split(",")[2]; // 例如 "DIAMOND" / "IRON"
        ctx.write(new Text(oreType), ONE);              // 输出 <"DIAMOND", 1>
    }
}

// Reduce & Combiner：求和满足结合律，可直接复用同一个 Reducer 做本地预合并！
public static class OreSumReducer extends Reducer<Text, IntWritable, Text, IntWritable> {
    @Override
    protected void reduce(Text ore, Iterable<IntWritable> counts, Context ctx)
            throws IOException, InterruptedException {
        int sum = 0;
        for (IntWritable c : counts) sum += c.get();
        ctx.write(ore, new IntWritable(sum));
    }
}

// 作业配置：开启 Combiner 省去 90% 跨洲 Shuffle 流量（注意：若算“平均等级”则不能直接复用！）
job.setMapperClass(OreMapper.class);
job.setCombinerClass(OreSumReducer.class);
job.setReducerClass(OreSumReducer.class);`,
          explain: '标准 Hadoop Java 写法：Mapper/Reducer 签名与 setCombinerClass 复用 Reducer 一目了然。',
        },
      },
    },
  },

  ch09: {
    chapterId: 'ch09',
    cBridge: [
      { oldConcept: '每次运算完把中间数组写进文件再读', newConcept: '内存 RDD + 血缘 Lineage 容错', diff: '中间结果留内存，某块丢了按“变身菜谱”重算而无需 3 副本' },
      { oldConcept: '写一行立刻执行一行（急切求值）', newConcept: 'Transformation 惰性 + Action 触发', diff: '先把整张路线图 DAG 攒齐做全局优化，最后一口气流水线执行' },
      { oldConcept: '多进程 fork 开销大', newConcept: 'Executor 多线程复用 JVM', diff: 'Spark 告别 MR 每 Task 重启一个 JVM 的龟速开销' },
    ],
    scenes: {
      library: {
        headline: '死板落盘的学徒（MapReduce） vs 攒齐菜谱一口气开火的大厨（Spark）',
        story:
          'MapReduce 像老实学徒：切完菜放回冰箱（写 HDFS），炒菜再搬出来，每做一道工序还重租一间厨房（启 JVM）。Spark 像聪明大厨：你报出切菜、放盐、摆盘（Transformation），他先记成路线图（DAG）不开火，等你喊“上菜！”（Action）才在桌面内存一口气流水线干完！',
        mappings: [
          { concept: '五大生态组件', role: '1 个核心底座（Spark Core）+ 4 大插件：查表 Spark SQL、微批流 Spark Streaming、机器学习 MLlib、图计算 GraphX。' },
          { concept: '转换 vs 行动（必考陷阱）', role: 'map/filter/flatMap/reduceByKey 返回新 RDD 且惰性不执行；count/collect/reduce/saveAsTextFile 立即触发执行（注意 reduce 是 Action，reduceByKey 是转换！）。' },
          { concept: '宽窄依赖 & 逆向切 Stage', role: '窄依赖（1 对 1，同分区器 join 也是窄）合进同一 Stage 流水线；宽依赖（全员洗牌 Shuffle）必须切开——口诀：从后往前倒推，遇窄合并、遇宽切开！' },
        ],
        whyNotOld: '机器学习迭代 100 轮时，MapReduce 每轮都把中间权重写回 HDFS 磁盘再读出，90% 时间全浪费在磁盘 I/O 和启停 JVM 上！',
      },
      btube: {
        headline: '百轮迭代训练“猜你喜欢”视频推荐模型，提速 10~100 倍的秘密',
        story:
          '推荐算法需要把全站 50 亿条“用户-视频点击矩阵”反复迭代算 50 轮梯度下降。用 MapReduce 跑一晚都算不完，换成 Spark MLlib 把 RDD 常驻内存，十几分钟就训完上线！',
        mappings: [
          { concept: 'RDD 内存复用 + 血缘容错', role: '点击矩阵 RDD 缓存在集群内存里反复迭代；中途某台机器宕机丢了 1 个分区，靠血缘 Lineage 只重算这一小块，不用花 3 倍内存存副本。' },
          { concept: '窄依赖流水线融合', role: '先读取日志 → filter 过滤机器人 → map 提取特征，全是窄依赖，Spark 合并在同一 Stage 里单次内存遍历一口气跑完不落盘！' },
          { concept: '宽依赖 Shuffle 优化', role: '最后 reduceByKey 统计兴趣权重才遇到宽依赖切出 Stage 2；工程里尽量用 reduceByKey 替代 groupByKey 减少跨网流量。' },
        ],
        whyNotOld: '如果推荐模型每轮迭代都走 MapReduce 落盘 HDFS，热榜风向早就变了，昨晚的热点模型明天早上才训出来毫无价值。',
      },
      minecraft: {
        headline: '全服智能 AI NPC 行为模型训练与大地图流水线分析',
        story:
          'PlanetCraft 里有 1000 万个会自主经商、修城墙的 AI NPC，需要每天用玩家交互数据反复迭代训练；同时还要对全星球地形做多步滤镜分析，Spark 正是核心大脑。',
        mappings: [
          { concept: '惰性求值与 DAG 规划', role: '设计师连写 6 步“读地形 → 筛火山区 → 算岩浆密度 → 滤高危点”，Spark 全部记在 DAG 里先不动；直到调用 take(10) 或 saveAsTextFile 才挑最少数据高效算完！' },
          { concept: '窄依赖 vs 宽依赖切 Stage', role: '每个大洲自己算本洲区块滤镜是窄依赖（同一 Stage 并行流水线）；一旦要按全服玩家汇总排行榜（groupByKey / reduceByKey）就是宽依赖，必须跨洲 Shuffle 切新 Stage。' },
          { concept: '同分区器 join 的窄依赖彩蛋', role: '如果“玩家位置 RDD”和“领地权限 RDD”早就按同一套大洲 HashPartitioner 分好区，两者 join 时同区直接配对不跨洲——此时 join 竟是窄依赖！' },
        ],
        whyNotOld: '用 MapReduce 跑多轮 AI NPC 训练和交互式地形探索，每一步强制落盘和重启进程会让算力成本暴涨十倍以上。',
        codeDemo: {
          title: 'PlanetCraft · Spark RDD 惰性构建 DAG + 遇宽依赖切 Stage（Java）',
          lang: 'Java',
          code: `JavaRDD<Chunk> rawChunks = sc.textFile("hdfs:///planetcraft/chunks").map(Chunk::parse);

// === Stage 1（全部为窄依赖：内存流水线一口气跑完，绝不落盘，且此时“惰性”尚未执行！） ===
JavaPairRDD<String, Integer> lavaAlerts = rawChunks
    .filter(c -> c.biome.equals("VOLCANO"))          // Transformation（窄）
    .mapToPair(c -> new Tuple2<>(c.continent, c.lavaCount)); // Transformation（窄）

// === 遇到宽依赖 ShuffleDependency！DAGScheduler 从后往前倒推，在此切出 Stage 2 ===
JavaPairRDD<String, Integer> continentTotals = lavaAlerts
    .reduceByKey(Integer::sum)                       // Transformation（宽：先本地合并再 Shuffle）
    .cache();                                        // 常驻内存，供后续多轮 AI NPC 训练复用！

// === 直到遇到 Action，才真正触发整张 DAG 提交集群执行！ ===
List<Tuple2<String, Integer>> top3 = continentTotals.take(3); // Action（触发 Job）`,
          explain: '清晰标出 Transformation(窄/宽)、cache() 内存复用与 Action 触发边界，对照 DAG 切分口诀瞬间记住。',
        },
      },
    },
  },

  ch10: {
    chapterId: 'ch10',
    cBridge: [
      { oldConcept: '读完整个静态文件再输出（EOF）', newConcept: '无界持续流 + 常驻内存拓扑', diff: '数据像江水永不结束，程序 7×24 常驻内存“边来边算”' },
      { oldConcept: '全量精确保存每条输入', newConcept: '轻存储、重整体趋势与时效', diff: '流数据价值随时间迅速衰减，内存流过即处理完丢弃或仅存汇总' },
      { oldConcept: '逐条回调 vs 定时批量回调', newConcept: 'Storm（纯流） vs Spark Streaming（微批）', diff: '逐条低延迟（ms） vs 按时间片切微批高吞吐（百 ms~s）' },
    ],
    scenes: {
      library: {
        headline: '月底闭馆算总账（批处理） vs 门口安检机边进边查（流计算）',
        story:
          '批处理像月底关门把一屋子旧单据算总账；流计算像在图书馆大门装 24 小时安检机，每秒涌进的纸条边进门边扫描预警——数据像江水一样无界奔腾、错过了时间价值就瞬间贬值！',
        mappings: [
          { concept: '流数据 5 大特点', role: '持续无界、来源多且可能乱序、价值随时间速衰、重整体轻个别、不十分关注全量存储。' },
          { concept: '为何不能用 MapReduce？', role: 'MR 先存 HDFS 再算延迟太高、面向静态有界数据算完即退出无法常驻、且调度与磁盘 Shuffle 开销极大。' },
          { concept: 'Storm vs Spark Streaming', role: 'Storm 像手工匠人来一件立刻加工一件（纯流 Tuple、Spout/Bolt、Nimbus/Supervisor/ZK、毫秒级）；Spark Streaming 像每秒凑一小箱加工（微批 DStream + 滑动窗口、超高吞吐）。' },
        ],
        whyNotOld: '信用卡被盗刷时，如果等明天凌晨批处理跑完昨天的流水才发短信预警，卡里的钱早就被转空了！',
      },
      btube: {
        headline: '毫秒掐断违规直播、秒级抓突发热搜与实时在线人数大屏',
        story:
          'BTube 上十万个直播间同时开播，每秒百万条弹幕与点赞涌入。流计算遵循“实时采集 →（Kafka 削峰）→ 实时计算 → 实时查询服务”链路，守住平台实时底线。',
        mappings: [
          { concept: '一般处理 3 阶段（+Kafka 缓冲）', role: 'Flume 采集直播日志 → Kafka 消息队列削峰填谷 → Storm / Spark Streaming 实时算指标 → 写入 Redis 供实时大屏与风控秒查。' },
          { concept: 'Storm 适合极限低延迟风控', role: 'Spout 源源不断接入直播帧特征，Bolt 逐条毫秒级判定违规并立刻断流，绝不能等几秒凑批次！' },
          { concept: 'Spark Streaming 适合高吞吐窗口大屏', role: '用 DStream 每 1 秒切一个微批 RDD，开一个“窗口 5 分钟、每 10 秒滑动一次”的滑动窗口，平滑画出全站实时在线人数曲线。' },
        ],
        whyNotOld: '批处理面向静态历史数据，根本无法对正在发生的直播违规或突发爆款热搜做出秒级响应。',
      },
      minecraft: {
        headline: '毫秒级抓瞬移外挂（Storm） vs 全服 TNT 爆炸热力窗口（Spark Streaming）',
        story:
          '十亿人同服里每秒有几亿条玩家坐标与方块操作流涌入。熊孩子开了穿墙瞬移挂正冲向紫禁城——这时候批处理彻底没用，全靠流计算当场拦截！',
        mappings: [
          { concept: '为何 MapReduce 抓不了外挂？', role: '等 MapReduce 先把坐标日志存进 HDFS、再排半小时批处理算完封号，熊孩子早就把整个主城炸成大坑下线跑路了！' },
          { concept: 'Storm 逐条拦截外挂', role: 'Spout 实时吃进玩家坐标 Tuple，Bolt 逐条计算位移速度，发现 0.1 秒飞了 500 格，50 毫秒内当场踢下线冻结账号（纯流极低延迟）。' },
          { concept: 'Spark Streaming 滑动窗口防灾', role: '把全服 TNT 点燃事件按 1 秒切微批成 DStream，开“过去 60 秒、每 5 秒滑动”的窗口统计高危坐标，一旦某主城密度爆表立刻自动开启保护罩！' },
        ],
        whyNotOld: '流数据的价值以毫秒计速衰——外挂刚开时抓到价值连城，半小时后全服被炸平了再分析日志毫无意义。',
        codeDemo: {
          title: 'PlanetCraft · Storm 毫秒逐条抓瞬移外挂 vs Spark Streaming 滑动窗口防 TNT（Java）',
          lang: 'Java',
          code: `// 方式 1：Apache Storm Bolt —— 逐条纯流（Tuple），毫秒级当场封瞬移挂！
public class AntiCheatBolt extends BaseBasicBolt {
    @Override
    public void execute(Tuple tuple, BasicOutputCollector collector) {
        String playerId = tuple.getStringByField("playerId");
        double speed = tuple.getDoubleByField("blocksPerSec");
        if (speed > 100.0) { // 0.1 秒穿墙飞 500 格，立刻拦截！
            kickAndFreeze(playerId);
        }
    }
}

// 方式 2：Spark Streaming —— 微批 DStream + 滑动窗口（统计最近 60 秒、每 5 秒滑一次）
JavaDStream<TntEvent> tntStream = KafkaUtils.createDirectStream(jssc, ...);
JavaPairDStream<String, Integer> cityHeatmap = tntStream
    .mapToPair(e -> new Tuple2<>(e.cityId, 1))
    .reduceByKeyAndWindow(Integer::sum, Durations.seconds(60), Durations.seconds(5));
cityHeatmap.foreachRDD(rdd -> triggerShieldIfOverThreshold(rdd));`,
          explain: '上下两段代码把 Storm（逐条纯流 Bolt）与 Spark Streaming（微批 DStream + 滑动窗口）的编程差异一次看透！',
        },
      },
    },
  },
};

export interface GlobalPuzzleRow {
  chapterId: ChapterId;
  code: string;
  tech: string;
  library: string;
  btube: string;
  minecraft: string;
}

export const GLOBAL_PUZZLE_ROWS: GlobalPuzzleRow[] = [
  {
    chapterId: 'ch01',
    code: '第 1 章',
    tech: '大数据概论',
    library: '小阅览室 → 几百间平房分馆联盟（4V / 4 层面 / 4 模式 / 云+物）',
    btube: 'UP 主传片 + 观众埋点撑起 4V、四大层面与四大计算模式',
    minecraft: '10 亿人 VR 传感（物联网）+ 晚会弹性云（云计算）+ 4V 全局观',
  },
  {
    chapterId: 'ch03',
    code: '第 3 章',
    tech: 'HDFS',
    library: '总馆长(NN) + 平房仓管(DN) + 秘书(SNN) + 128MB 箱 + 跨 2 楼 3 份',
    btube: '存 10GB 4K 原片大块与历史日志，就近拉流 + 坏块无感自愈',
    minecraft: '存全星球历史归档快照，3 副本跨机架保证紫禁城永不坏档',
  },
  {
    chapterId: 'ch04',
    code: '第 4 章',
    tech: 'HBase',
    library: '按姓氏排好序的稀疏多版本便利贴墙 + 三级黄页 + 流水本/白板',
    btube: '存千亿条历史弹幕与观看记录（稀疏列族 + LSM 扛洪峰写）',
    minecraft: '存全服区块历史施工版本表（荒地零开销 + 时间戳任意回档）',
  },
  {
    chapterId: 'ch05',
    code: '第 5 章',
    tech: 'NoSQL / CAP',
    library: '上锁铁皮账本(ACID) vs 自由白板(BASE)；断线时二选一 CP / AP',
    btube: 'Redis 扛热榜播放量、MongoDB 存百变配置、点赞容忍 2 秒同步(BASE)',
    minecraft: '拍卖行死守 CP 宁可 503 防刷钱 vs 好友点赞走 AP 最终一致',
  },
  {
    chapterId: 'ch07',
    code: '第 7 章',
    tech: 'MapReduce',
    library: '派人去平房现场数扑克牌（计算向数据靠拢 + Combiner 预汇总）',
    btube: '凌晨离线算昨日全站播放量与 UP 主分成（Combiner + 自然连接）',
    minecraft: '凌晨全星球矿脉消耗普查 + 玩家⋈公会自然连接（防均值陷阱）',
  },
  {
    chapterId: 'ch09',
    code: '第 9 章',
    tech: 'Spark',
    library: '攒齐菜谱路线图(DAG)再在桌面内存一口气开火（RDD + 切 Stage）',
    btube: '内存多轮迭代训练“猜你喜欢”视频推荐算法，比 MR 快几十倍',
    minecraft: '全服 AI NPC 行为模型迭代训练 + 大地图流水线算子分析',
  },
  {
    chapterId: 'ch10',
    code: '第 10 章',
    tech: '流计算',
    library: '门口安检机边进边查；逐件查(Storm) vs 每秒凑小箱(Spark Streaming)',
    btube: '毫秒掐断违规直播、秒级抓突发热搜、滑动窗口算实时在线曲线',
    minecraft: 'Storm 毫秒封瞬移外挂 + Spark Streaming 窗口预警主城 TNT 爆炸',
  },
];

export const APP_ROUTE_MAP: Record<ChapterId, AppRoute> = {
  ch01: 'ch01',
  ch03: 'ch03',
  ch04: 'ch04',
  ch05: 'ch05',
  ch07: 'ch07',
  ch09: 'ch09',
  ch10: 'ch10',
};
