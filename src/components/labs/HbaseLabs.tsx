import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Database, HardDrive, Layers, Search } from 'lucide-react';

interface CellEntry {
  rowKey: string;
  cf: string;
  qualifier: string;
  ts: number;
  value: string;
}

const SAMPLE_ENTRIES: CellEntry[] = [
  { rowKey: 'stu_001', cf: 'info', qualifier: 'name', ts: 1700001001, value: '张三' },
  { rowKey: 'stu_001', cf: 'info', qualifier: 'age', ts: 1700001001, value: '20' },
  { rowKey: 'stu_001', cf: 'score', qualifier: 'math', ts: 1700002001, value: '88' },
  { rowKey: 'stu_001', cf: 'score', qualifier: 'math', ts: 1700002055, value: '95' },
  { rowKey: 'stu_002', cf: 'info', qualifier: 'name', ts: 1700001020, value: '李四' },
  { rowKey: 'stu_002', cf: 'score', qualifier: 'english', ts: 1700002080, value: '91' },
];

const LOOKUP_STEPS = [
  {
    node: 'Client 客户端',
    desc: '想查找 RowKey = "stu_002" 的数据，先去问 ZooKeeper：-ROOT- 表在哪里？',
  },
  {
    node: 'ZooKeeper',
    desc: '返回 -ROOT- 表所在的 RegionServer 地址（教材经典三层结构第 1 层）。',
  },
  {
    node: '-ROOT- 表',
    desc: '记录 .META. 表的分区位置，查出目标 RowKey 落在哪一个 .META. Region 上。',
  },
  {
    node: '.META. 表',
    desc: '记录所有用户表 Region 的起止 RowKey 范围与所在 RegionServer 地址，查出目标 Region。',
  },
  {
    node: '目标 RegionServer',
    desc: '客户端直接连上目标 RegionServer 读取 "stu_002"，同时缓存元数据位置以便下次直连！',
  },
];

const WRITE_STEPS = [
  {
    title: '1. 先顺序写 HLog (WAL)',
    detail: '客户端发起 Put 请求，数据先顺序追加到磁盘 HLog（预写日志），防止突然断电丢失。',
  },
  {
    title: '2. 再写入内存 MemStore',
    detail: '日志写完后，数据写入对应列族的 MemStore（内存有序缓存），此时客户端立刻收到写入成功。',
  },
  {
    title: '3. MemStore 满 → Flush 刷新',
    detail: '当 MemStore 达到阈值（默认 128MB），后台线程把内存数据溢写（Flush）到 HDFS 生成只读的 StoreFile (HFile)。',
  },
  {
    title: '4. StoreFile 过多 → Compaction 合并',
    detail: '随着写入增多小 StoreFile 变多，触发 Minor / Major Compaction 合并成大文件，清理过期版本和删除标记。',
  },
];

export const HbaseLabs: React.FC = () => {
  const [viewMode, setViewMode] = useState<'concept' | 'physical'>('concept');
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const [lookupIdx, setLookupIdx] = useState<number>(0);
  const [writeIdx, setWriteIdx] = useState<number>(0);

  const selected = SAMPLE_ENTRIES[selectedIdx];

  return (
    <div className="space-y-6">
      {/* 实验 1：四维数据坐标探针 + 概念/物理视图切换 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            交互实验 1 · HBase 数据坐标探针 & 概念/物理视图切换
          </h4>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('concept')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === 'concept'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              概念视图（稀疏大宽表）
            </button>
            <button
              type="button"
              onClick={() => setViewMode('physical')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === 'physical'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              物理视图（按列族分 Store 存）
            </button>
          </div>
        </div>

        {viewMode === 'concept' ? (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950/70">
                <tr>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">RowKey</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">info:name</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">info:age</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">score:math</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">score:english</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {['stu_001', 'stu_002'].map((rk) => (
                  <tr key={rk}>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 dark:text-white">{rk}</td>
                    {[
                      ['info', 'name'],
                      ['info', 'age'],
                      ['score', 'math'],
                      ['score', 'english'],
                    ].map(([cf, q]) => {
                      const matches = SAMPLE_ENTRIES.map((e, i) => ({ e, i })).filter(
                        ({ e }) => e.rowKey === rk && e.cf === cf && e.qualifier === q
                      );
                      return (
                        <td key={`${cf}:${q}`} className="px-3 py-2">
                          {matches.length === 0 ? (
                            <span className="text-[11px] text-slate-300 dark:text-slate-600">
                              （空 · 不占空间）
                            </span>
                          ) : (
                            <div className="flex flex-col gap-1">
                              {matches.map(({ e, i }) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => setSelectedIdx(i)}
                                  className={`rounded-md border px-2 py-1 text-left font-mono transition ${
                                    selectedIdx === i
                                      ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-500 dark:bg-sky-950 dark:text-sky-200'
                                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                                  }`}
                                >
                                  {e.value}{' '}
                                  <span className="text-[10px] opacity-60">t={e.ts}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {['info', 'score'].map((cf) => (
              <div
                key={cf}
                className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
              >
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  <HardDrive className="h-3.5 w-3.5" />
                  列族 Store：{cf}（独立文件存储，只存非空值）
                </div>
                <div className="space-y-1.5">
                  {SAMPLE_ENTRIES.map((e, i) => ({ e, i }))
                    .filter(({ e }) => e.cf === cf)
                    .map(({ e, i }) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedIdx(i)}
                        className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                          selectedIdx === i
                            ? 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-500 dark:bg-sky-950 dark:text-sky-200'
                            : 'border-white bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        <span>
                          ({e.rowKey}, {e.cf}:{e.qualifier}, {e.ts})
                        </span>
                        <span className="font-bold">→ {e.value}</span>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 当前选中单元格的四维坐标拆解 */}
        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/70">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            点击上方任意单元格查看四维数据坐标（考试常考“写出某值的坐标”）：
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-xs">
            <span className="rounded bg-sky-100 px-2 py-1 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200">
              RowKey: {selected.rowKey}
            </span>
            <span>+</span>
            <span className="rounded bg-indigo-100 px-2 py-1 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">
              CF: {selected.cf}
            </span>
            <span>:</span>
            <span className="rounded bg-violet-100 px-2 py-1 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200">
              Qualifier: {selected.qualifier}
            </span>
            <span>+</span>
            <span className="rounded bg-amber-100 px-2 py-1 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
              TS: {selected.ts}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="rounded bg-emerald-100 px-2 py-1 font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
              Cell: "{selected.value}"
            </span>
          </div>
        </div>
      </div>

      {/* 实验 2：三层结构寻址 + RegionServer 写路径 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Search className="h-4 w-4 text-sky-600" />
              经典三层结构寻址步骤
            </h4>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLookupIdx((i) => Math.max(0, i - 1))}
                disabled={lookupIdx === 0}
                className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[11px]">{lookupIdx + 1}/5</span>
              <button
                type="button"
                onClick={() => setLookupIdx((i) => Math.min(4, i + 1))}
                disabled={lookupIdx === 4}
                className="rounded border border-slate-200 p-1 disabled:opacity-40 dark:border-slate-700"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            {LOOKUP_STEPS.map((st, i) => (
              <button
                key={st.node}
                type="button"
                onClick={() => setLookupIdx(i)}
                className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs transition ${
                  lookupIdx === i
                    ? 'border-sky-400 bg-sky-50 dark:border-sky-600 dark:bg-sky-950/60'
                    : 'border-slate-100 bg-slate-50/70 opacity-75 hover:opacity-100 dark:border-slate-800 dark:bg-slate-950/50'
                }`}
              >
                <span className="font-mono font-bold text-sky-600 dark:text-sky-400">{i + 1}</span>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{st.node}</div>
                  {lookupIdx === i && (
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {st.desc}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-indigo-600" />
              RegionServer 写路径（LSM-Tree 思想）
            </h4>
            <Database className="h-4 w-4 text-slate-400" />
          </div>

          <div className="space-y-2">
            {WRITE_STEPS.map((st, i) => (
              <button
                key={st.title}
                type="button"
                onClick={() => setWriteIdx(i)}
                className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                  writeIdx === i
                    ? 'border-indigo-400 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-950/50'
                    : 'border-slate-100 bg-slate-50/70 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white">{st.title}</div>
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">{st.detail}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
