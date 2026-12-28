# jmu-bigdata-hadoop-review · 大数据技术原理与应用期末互动复习笔记

依据《大数据复习PPT(1).pptx》与林子雨《大数据技术原理与应用（第 3 版）》整理的交互式期末复习站点，包含全部 7 章复习提纲、交互实验室、真实开源源码引用（带 commit hash 精确行号跳转）、背诵遮罩与可打印手写笔记。

## 已上线章节

- **第 1 章 · 大数据概论、云计算与物联网**：4V 特征交互卡、三次信息化浪潮、四大层面技术栈、四大计算模式、Apache Iceberg & Flink 源码引用
- **第 3 章 · 分布式文件系统 HDFS**：块切分与 3 副本机架放置模拟、SNN 检查点合并演示、三种故障恢复、Hadoop HA & 纠删码（RS-6-3）源码引用
- **第 4 章 · 分布式数据库 HBase**：概念/物理视图切换、四维坐标探针、三层寻址与 `2^34` Region 计算、RegionServer 写路径、HBase `hbase:meta` & WAL 源码引用
- **第 5 章 · NoSQL 数据库、CAP 与 BASE**：CAP 三选二权衡模拟、四大类型 NoSQL 对比、Cassandra `ConsistencyLevel` & Redis 对象类型源码引用
- **第 7 章 · MapReduce**：WordCount 流程（`Combiner` 开关对比）、关系自然连接、Hadoop `Mapper`/`Reducer`/`setCombinerClass` 源码引用
- **第 9 章 · Spark**：RDD 惰性求值模拟器、宽窄依赖与 Stage 划分、Spark `NarrowDependency`/`ShuffleDependency` 源码引用
- **第 10 章 · 流计算**：一般处理流程、Storm vs Spark Streaming 对比、Storm `IRichSpout` & Spark `DStream` 源码引用

## 本地开发与构建

```bash
npm install
npm run dev
npm run lint
npm run build
```

## 说明

- `ppt/` 目录已在 `.gitignore` 中忽略，原始 PPT 备份保存在本仓库的 GitHub Releases 附件中。
