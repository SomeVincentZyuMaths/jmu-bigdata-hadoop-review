import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { MapReduceLabs } from '../../components/labs/MapReduceLabs';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { GLOSSARY } from '../../data/glossary';

interface Ch07PageProps {
  onBackHub: () => void;
  recallMode: boolean;
}

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: 'MapReduce 与 Hadoop',
    analogy: 'Hadoop 是整座工厂，HDFS 是仓库，MapReduce 是流水线',
    exam: 'Hadoop 三大核心：HDFS（存储）+ YARN（资源调度）+ MapReduce（并行计算框架）',
    industry: '今天新业务很少直接手写 Java MapReduce，但 Hive/Spark 仍经常跑在 HDFS/YARN 上',
  },
  {
    topic: '计算向数据靠拢',
    analogy: '派几个厨师去粮仓现场做饭，而不是把整座粮仓搬回厨房',
    exam: '将计算任务调度到存有目标数据块的节点本地执行，避免海量数据跨网络搬运',
    industry: '云原生“存算分离”后改为靠本地 SSD 缓存 + 列存剪枝（Parquet/Iceberg）减少远程 I/O',
  },
  {
    topic: 'Combiner 归并',
    analogy: '每个小组先数好各自票数，再交给总计票员相加',
    exam: 'Map 端的迷你 Reduce，减少 Shuffle 网络传输量；仅适用于满足结合律/交换律的运算（如 Sum/Count）',
    industry: 'Spark 的 reduceByKey 与 SQL 的 Partial Aggregation 都是同一思想的演进',
  },
];

export const Ch07Page: React.FC<Ch07PageProps> = ({ onBackHub, recallMode }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapterCode="第 7 章"
        title="分布式计算框架 MapReduce"
        subtitle="对应 PPT 第 5 页全部复习要点：与 Hadoop 关系、Map/Reduce 输入输出、基本工作流程（Map/Shuffle/Reduce）、计算向数据靠拢、Combiner 与关系自然连接。"
        analogyTitle="把 MapReduce 想象成“全班同学一起数一屋子扑克牌”"
        analogyBody="把一万副扑克牌分给 10 个人（Split），每人把自己手里的牌按花色分类报数（Map）。如果先在自己桌上把红桃合并成“红桃 12 张”（Combiner），喊话就少很多。然后把所有红桃交给 A、黑桃交给 B（Shuffle），最后每人把收到的数加起来就是总结果（Reduce）。"
        onBackHub={onBackHub}
      />

      <section id="sec-exam" className="scroll-mt-20 space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-sky-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            01
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想应试看这里</h2>
        </div>

        <MapReduceLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="什么是“计算向数据靠拢”？为什么采用这一思想？"
            shortAnswer={`把计算程序发送到存放目标数据块的节点本地去执行，而不是把海量数据拉到计算节点。因为网络带宽远低于本地磁盘带宽，传几 KB 代码比传 PB 数据快得多、省得多。`}
            fullAnswer={`1. 含义：在分布式集群中，调度器尽量将 Map 任务分配到存储对应 HDFS 数据块的同一台物理机（或同机架）上运行。\n2. 原因：\n（1）大数据时代数据量极其庞大（TB/PB 级），移动数据的网络开销远远高于移动几 KB/MB 计算代码的开销；\n（2）本地读取磁盘的速度远大于跨机架/跨节点网络传输；\n（3）有效避免集群网络拥塞，显著提高整体吞吐量。`}
          />
          <AnswerCopyCard
            question="简述 Map 与 Reduce 函数的输入输出及基本工作流程"
            shortAnswer={`Map：<K1, V1> → list(<K2, V2>)\nReduce：<K2, list(V2)> → list(<K3, V3>)\n流程：Input Split → Map → Shuffle（分区/排序/合并）→ Reduce → Output HDFS。`}
            fullAnswer={`1. 函数签名：\n• Map 函数接收原始键值对 <K1, V1>，输出中间键值对列表 list(<K2, V2>)。\n• Reduce 函数接收按 Key 分组后的 <K2, list(V2)>，汇总输出最终键值对 list(<K3, V3>)。\n\n2. 基本工作流程：\n（1）输入分片（InputFormat/Split）：切分 HDFS 文件供多个 Map 并行处理；\n（2）Map 阶段：调用用户重写的 map() 方法；\n（3）Shuffle 阶段：对中间结果执行分区（Partition）、排序（Sort）、可选本地合并（Combine）、拉取归并；\n（4）Reduce 阶段：调用用户重写的 reduce() 方法并写出到 HDFS。`}
          />
        </div>
      </section>

      <section id="sec-industry" className="mt-12 scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
            02
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">想学真实工业看这里</h2>
          <span className="text-xs text-slate-500">对应课堂重点：继承 Mapper / Reducer</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <IndustrialSourceCard
            title="课堂代码对应：继承 Mapper 与 Reducer 模板方法"
            body={
              <>
                写 MapReduce Java 程序核心就是两件事：<strong>继承 <code>Mapper</code> 类</strong>重写 <code>map()</code>、
                <strong>继承 <code>Reducer</code> 类</strong>重写 <code>reduce()</code>，框架自动接管并发调度、容错与 Shuffle。
              </>
            }
            designPrinciple="经典的“好莱坞原则”（别调用我们，我们会调用你）：用户只需关心单条记录的业务逻辑（map/reduce），分布式框架封装所有分片、网络传输、重试与排序。"
            source={{
              repo: 'apache/hadoop',
              commit: '1ed237d41c48a815778faa1ab6105ec1ea7b2251',
              path: 'hadoop-mapreduce-project/hadoop-mapreduce-client/hadoop-mapreduce-client-core/src/main/java/org/apache/hadoop/mapreduce/Mapper.java',
              lines: 'L100-L107',
              snippet: `public class Mapper<KEYIN, VALUEIN, KEYOUT, VALUEOUT> {
  /**
   * The <code>Context</code> passed on to the {@link Mapper} implementations.
   */
  public abstract class Context
    implements MapContext<KEYIN,VALUEIN,KEYOUT,VALUEOUT> {
  }`,
              note: 'Hadoop 官方 Mapper 基类定义。',
            }}
            extraLink={{
              label: 'Reducer.java #L124',
              url: 'https://github.com/apache/hadoop/blob/1ed237d41c48a815778faa1ab6105ec1ea7b2251/hadoop-mapreduce-project/hadoop-mapreduce-client/hadoop-mapreduce-client-core/src/main/java/org/apache/hadoop/mapreduce/Reducer.java#L124',
            }}
          />

          <IndustrialSourceCard
            title="Combiner 源码本质：就是复用 Reducer 接口"
            body={
              <>
                你会发现 Hadoop 源码里甚至没有单独的 <code>Combiner</code> 基类！在 WordCount 里直接把 <code>IntSumReducer</code> 传给 <code>setCombinerClass()</code> 就能开启本地归并。
              </>
            }
            designPrinciple="面向接口复用：Combiner 与 Reducer 共享相同的输入输出签名规约（前提是操作满足结合律与交换律），从而以最小 API 复杂度实现 Map 端预聚合优化。"
            source={{
              repo: 'apache/hadoop',
              commit: '1ed237d41c48a815778faa1ab6105ec1ea7b2251',
              path: 'hadoop-mapreduce-project/hadoop-mapreduce-client/hadoop-mapreduce-client-core/src/main/java/org/apache/hadoop/mapreduce/Job.java',
              lines: 'L935-L939',
              snippet: `  public void setCombinerClass(Class<? extends Reducer> cls
                               ) throws IllegalStateException {
    ensureState(JobState.DEFINE);
    conf.setClass(COMBINE_CLASS_ATTR, cls, Reducer.class);
  }`,
              note: '注意参数泛型正是 Class<? extends Reducer>！',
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
        <GlossaryCard items={GLOSSARY.ch07} chapterLabel="第 7 章" />
        <NotebookCard
          title="第 7 章 MapReduce 考前 1 分钟速背清单"
          bullets={[
            'Map 输入输出：<K1, V1> → list(<K2, V2>)；Reduce：<K2, list(V2)> → list(<K3, V3>)。',
            '工作流程：Split → Map → Shuffle（分区/排序/合并）→ Reduce → Output。',
            '计算向数据靠拢：发代码过去比搬运 PB 数据便宜，利用本地磁盘高带宽。',
            'Combiner 是 Map 端局部 Reduce，减少网络传输；不改变 WordCount 结果（但不能直接用于求平均值）。',
            '自然连接思路：Map 以连接列为 Key 并给 Value 打表标签，Shuffle 聚合同键，Reduce 拼接两端记录。',
          ]}
          nextHint="第 9 章 · Spark（RDD 转换/行动、惰性求值、宽窄依赖与 DAG 阶段划分）"
        />
      </section>
    </div>
  );
};
