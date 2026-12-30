import React from 'react';
import { CHAPTERS } from '../../data/chapters';
import { GLOSSARY } from '../../data/glossary';
import type { ChapterPageProps } from '../../types/chapterPageProps';
import { PageHeader } from '../../components/PageHeader';
import { MapReduceLabs } from '../../components/labs/MapReduceLabs';
import { StudyModeCard } from '../../components/StudyModeCard';
import { AnswerCopyCard } from '../../components/AnswerCopyCard';
import { ChapterQuizCard } from '../../components/ChapterQuizCard';
import { CompareTable, type CompareRow } from '../../components/CompareTable';
import { GlossaryCard } from '../../components/GlossaryCard';
import { IndustrialSourceCard } from '../../components/IndustrialSourceCard';
import { NotebookCard } from '../../components/NotebookCard';
import { PptQaSection } from '../../components/PptQaSection';
import {
  MrQ2KvAnimation,
  MrQ3WorkflowAnimation,
  MrQ6JoinAnimation,
} from '../../components/labs/MapReduceQaAnimations';
import { Ch07Q1Diagram, Ch07Q4Diagram, Ch07Q5Diagram } from '../../components/labs/Ch07Ch10QaDiagrams';

const COMPARE_ROWS: CompareRow[] = [
  {
    topic: 'MapReduce 与 Hadoop',
    analogy: 'Hadoop 是整座工厂，HDFS 是仓库，YARN 是总调度，MapReduce 是流水线',
    exam: 'Hadoop 三大核心：HDFS（分布式存储）+ YARN（资源调度）+ MapReduce（并行计算框架）',
    industry: '今天新业务很少直接手写 Java MapReduce，但 Hive/Spark 仍常跑在 HDFS/YARN 上',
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
    exam: 'Map 端的迷你 Reduce，减少 Shuffle 网络传输量；仅适用于满足结合律/交换律的运算（Sum/Count 可，直接求 Avg 错）',
    industry: 'Spark 的 reduceByKey 与 SQL 的 Partial Aggregation 都是同一思想的演进',
  },
];

export const Ch07Page: React.FC<ChapterPageProps> = ({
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
  const chapter = CHAPTERS.find((c) => c.id === 'ch07')!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        chapter={chapter}
        subtitle="完整覆盖 PPT 第 5 页全部 6 条考点：与 Hadoop 关系、Map/Reduce 具体输入输出实例、Map+Reduce 两端 Shuffle 详细机制、计算向数据靠拢、Combiner（含均值陷阱反例）与自然连接。"
        analogyTitle="把 MapReduce 想象成“全班同学一起数一屋子扑克牌”"
        analogyBody="把一万副扑克牌分给 10 个人（Split），每人把自己手里的牌按花色分类报数（Map）。如果先在自己桌上把红桃合并成“红桃 12 张”（Combiner），喊话就少很多。然后把所有红桃交给 A、黑桃交给 B（Shuffle），最后每人把收到的数加起来就是总结果（Reduce）。"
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

        <StudyModeCard
          title="MapReduce 与 Hadoop 的关系 & Map/Reduce 具体输入输出实例"
          source="PPT S5 · 教材 Ch7 P4-P8"
          studyMode={studyMode}
          novice={
            <p>
              Hadoop 是整个生态大管家，其中 <strong>HDFS 负责存数据</strong>、<strong>YARN 负责分机器资源</strong>、<strong>MapReduce 负责干活算数据</strong>。读文本时默认每行交给 Map 一次：Key 是这行在文件里的字节位置，Value 是整行文字。
            </p>
          }
          exam={
            <div className="space-y-1.5">
              <p><strong>与 Hadoop 关系：</strong>MapReduce 是 Hadoop 的分布式并行计算核心框架，紧密配合 HDFS（输入来自 HDFS 块、输出写回 HDFS）并由 YARN 统一调度容器资源。</p>
              <p><strong>TextInputFormat 实例：</strong>若文件第 1 行是 <code>"cat dog"</code>（偏移量 0），则 Map 收到 <code>&lt;0, "cat dog"&gt;</code> → 输出 <code>&lt;"cat", 1&gt;, &lt;"dog", 1&gt;</code>；经 Shuffle 分组后 Reduce 收到 <code>&lt;"cat", [1, 1, ...]&gt;</code> → 输出 <code>&lt;"cat", 4&gt;</code>。</p>
            </div>
          }
          oneliner="Hadoop = HDFS(存) + YARN(调) + MapReduce(算)；默认 Map 输入是 <字节偏移量, 整行文本>。"
        />

        <MapReduceLabs />

        <div className="grid gap-4 md:grid-cols-2">
          <AnswerCopyCard
            question="什么是“计算向数据靠拢”？为什么采用这一思想？"
            source="PPT S5 · 教材 Ch7 P7"
            keywords={['本地执行', '移动代码远小于移动数据', '本地磁盘带宽大于网络带宽', '避免网络拥塞']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`把计算程序发送到存放目标数据块的节点本地去执行，而不是把海量数据拉到计算节点。因为网络带宽远低于本地磁盘带宽，传几 KB 代码比传 PB 数据快得多、省得多。`}
            fullAnswer={`1. 含义：在分布式集群中，调度器尽量将 Map 任务分配到存储对应 HDFS 数据块的同一台物理机（或同机架）上运行。\n2. 原因：\n（1）大数据时代数据量极其庞大（TB/PB 级），移动数据的网络开销远远高于移动几 KB/MB 计算代码的开销；\n（2）本地读取磁盘的速度远大于跨机架/跨节点网络传输；\n（3）有效避免集群网络拥塞，显著提高整体吞吐量。`}
          />
          <AnswerCopyCard
            question="简述 MapReduce 基本工作流程（Map、两端 Shuffle、Reduce）"
            source="PPT S5 · 教材 Ch7 P12-P18"
            keywords={['Split 分片', 'Map 端 100MB/80% 溢写', 'Partition/Sort/Combine/Merge', 'Reduce 端 HTTP Copy', '多路归并']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`Split 切分 → Map(<K1,V1>→<K2,V2>) → Map 端 Shuffle(100MB 缓冲区 80% 溢写/分区/排序/Combine/Merge) → Reduce 端 Shuffle(HTTP 拉取/归并排序) → Reduce(<K2,list(V2)>→<K3,V3>) 写回 HDFS。`}
            fullAnswer={`1. 输入分片（InputSplit）：按块切分输入，每个 Split 对应 1 个 Map 任务；\n2. Map 阶段：调用 map() 解析 <K1, V1> 输出中间键值对 <K2, V2>；\n3. Map 端 Shuffle：写入 100MB 环形内存缓冲区，达 80% 阈值触发溢写，溢写前分区（Partition）、按键排序（Sort）、可选 Combiner 局部合并，最后 Merge 成单一分区排序大文件；\n4. Reduce 端 Shuffle：通过 HTTP 从各 Map 节点拉取（Copy）对应分区片段，做多路归并排序（Merge）后按相同 Key 分组；\n5. Reduce 阶段：调用 reduce() 处理 <K2, list(V2)> 并将最终结果写入 HDFS。`}
          />
          <AnswerCopyCard
            question="Combiner 的作用是什么？WordCount 中使用与不使用的区别？"
            source="PPT S5 · 教材 Ch7 P25-P26"
            keywords={['Map 端局部 Reduce', '减少网络传输', '结果一致', '结合律交换律', '不能直接求均值']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`作用：在 Map 端先做一次局部聚合，大幅压缩 Shuffle 跨网络传输量。\n区别：WordCount 中开与不开最终统计结果完全一致，但开启后网络传输条目大幅减少、作业更快；注意不可直接用于求平均值等不满足结合律的运算。`}
            fullAnswer={`1. 作用：Combiner 是运行在 Map 节点本地的“迷你 Reducer”，在数据跨网络发往 Reduce 之前先合并本机相同的 Key，显著降低网络带宽占用和 Reduce 压力。\n2. WordCount 开 vs 不开的区别：\n• 不使用 Combiner：Map 输出的所有 <word, 1> 全部原样跨网络发送；\n• 使用 Combiner：每个 Map 先把本地相同的单词累加（如 <cat, 1><cat, 1><cat, 1> → <cat, 3>）再发送，最终结果不变但传输量锐减。\n3. 适用边界：仅适用于满足结合律和交换律的运算（如求和、计数、最大/最小值），不可直接用于求平均值。`}
          />
          <AnswerCopyCard
            question="简述 MapReduce 实现关系自然连接 R(A, B) ⋈ S(B, C) 的思路"
            source="PPT S5 · 教材 Ch7 P28-P29"
            keywords={['公共属性 B 为 Key', 'Value 打表来源标签', 'Shuffle 聚合相同 B', 'Reduce 笛卡尔积', '单边键丢弃']}
            recallMode={recallMode}
            studyMode={studyMode}
            shortAnswer={`Map：以公共连接属性 B 为 Key，以 <表名标签, 其余属性> 为 Value；\nShuffle：相同 B 的记录汇集到同一个 Reduce；\nReduce：拆出 R 集合与 S 集合做笛卡尔积输出 (a, b, c)，仅含单表记录的键自动丢弃。`}
            fullAnswer={`设关系 R(A, B) 与 S(B, C) 按公共属性 B 做自然连接：\n1. Map 阶段：\n• 对 R 中每条元组 (a, b)，输出 <b, ("R", a)>；\n• 对 S 中每条元组 (b, c)，输出 <b, ("S", c)>。\n2. Shuffle 阶段：框架自动将具有相同连接键 b 的所有带标签记录汇聚到同一个 Reduce 任务。\n3. Reduce 阶段：\n• 遍历该 Key=b 对应的 Value 列表，按标签分别装入 listR 和 listS；\n• 对 listR 与 listS 做两层循环笛卡尔积，输出每条匹配元组 (a, b, c)；若任一列表为空则不输出（自动丢弃无匹配键）。`}
          />
        </div>
      </section>

      <ChapterQuizCard
        chapterId="ch07"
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
        <GlossaryCard items={GLOSSARY.ch07} chapterLabel="第 7 章" recallMode={recallMode} />
        <NotebookCard
          title="第 7 章 MapReduce 考前 1 分钟速背清单"
          recallMode={recallMode}
          bullets={[
            'Hadoop 三核心：HDFS(存) + YARN(调) + MapReduce(算)；默认输入 <字节偏移量, 行文本>。',
            'Map 端 Shuffle：100MB 环形缓冲区 → 80% 溢写 → 分区/排序/可选 Combine → Merge 合并。',
            'Reduce 端 Shuffle：HTTP Copy 拉取各 Map 分区 → 多路归并排序 → 按 Key 分组输入 reduce()。',
            '计算向数据靠拢：发几 KB 代码到本地节点比搬运 PB 数据便宜得多。',
            'Combiner 减少网络传输，但不能直接用于求平均值（反例：avg(avg(2,4), avg(6))=4.5 ≠ 4.0）。',
            '自然连接 R(A,B)⋈S(B,C)：Map 以 B 为 Key、Value 打表标签，Reduce 做笛卡尔积并丢弃单边键。',
          ]}
          prevChapter={{ route: 'ch05', label: '第 5 章 · NoSQL 数据库' }}
          nextChapter={{ route: 'ch09', label: '第 9 章 · Spark' }}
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
        prevChapter={{ route: 'ch05', label: '第 5 章 · NoSQL 数据库' }}
        nextChapter={{ route: 'ch09', label: '第 9 章 · Spark' }}
        onNavigate={onNavigate}
        itemWidgets={{
          'c7-1': <Ch07Q1Diagram />,
          'c7-2': <MrQ2KvAnimation />,
          'c7-3': <MrQ3WorkflowAnimation />,
          'c7-4': <Ch07Q4Diagram />,
          'c7-5': <Ch07Q5Diagram />,
          'c7-6': <MrQ6JoinAnimation />,
        }}
      />
    </div>
  );
};
