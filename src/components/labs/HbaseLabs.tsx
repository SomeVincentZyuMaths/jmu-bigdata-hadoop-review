import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns,
  Database,
  HardDrive,
  Layers,
  PlusCircle,
  RefreshCw,
  Search,
} from 'lucide-react';
import { SourceBadge } from '../SourceBadge';

interface CellEntry {
  rowKey: string;
  cf: string;
  qualifier: string;
  ts: number;
  value: string;
}

const CNN_ENTRIES: CellEntry[] = [
  { rowKey: 'com.cnn.www', cf: 'anchor', qualifier: 'cnnsi.com', ts: 9, value: 'CNN' },
  { rowKey: 'com.cnn.www', cf: 'anchor', qualifier: 'my.look.ca', ts: 8, value: 'CNN.com' },
  { rowKey: 'com.cnn.www', cf: 'contents', qualifier: 'html', ts: 6, value: '<html>v3</html>' },
  { rowKey: 'com.cnn.www', cf: 'contents', qualifier: 'html', ts: 5, value: '<html>v2</html>' },
  { rowKey: 'com.cnn.www', cf: 'contents', qualifier: 'html', ts: 3, value: '<html>v1</html>' },
  { rowKey: 'com.xmu.edu', cf: 'contents', qualifier: 'html', ts: 7, value: '<html>XMU</html>' },
];

const LOOKUP_STEPS = [
  {
    node: '1. Client 客户端（不经 HMaster！）',
    desc: '想查找目标 RowKey，先检查本地元数据缓存；未命中则去问 ZooKeeper：-ROOT- 表在哪里？',
  },
  {
    node: '2. ZooKeeper 文件（第 1 层）',
    desc: '记录 -ROOT- 表所在的 RegionServer 地址并返回给 Client。',
  },
  {
    node: '3. -ROOT- 表（第 2 层 · 永不分裂）',
    desc: '-ROOT- 永远只有 1 个 Region（最大 128MB），记录所有 .META. 表 Region 的位置。',
  },
  {
    node: '4. .META. 表（第 3 层 · 常驻内存）',
    desc: '记录所有用户表 Region 的起止 RowKey 范围与所在 RegionServer 地址。',
  },
  {
    node: '5. 直连目标 RegionServer + 缓存',
    desc: 'Client 直接连上目标 RegionServer 读写数据，并把元数据缓存在本地，下次查询直接一步直达！',
  },
];

export const HbaseLabs: React.FC = () => {
  const [viewMode, setViewMode] = useState<'concept' | 'physical'>('concept');
  const [entries, setEntries] = useState<CellEntry[]>(CNN_ENTRIES);
  const [htmlVer, setHtmlVer] = useState<number>(3);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [lookupIdx, setLookupIdx] = useState<number>(0);

  // 真·RegionServer 写入状态机
  const [hlogCount, setHlogCount] = useState(2);
  const [memUsage, setMemUsage] = useState(60); // 0~100%
  const [fileSeq, setFileSeq] = useState(1);
  const [storeFiles, setStoreFiles] = useState<string[]>(['HFile_01 (128MB)']);
  const [lastAction, setLastAction] = useState('准备就绪：点击下方按钮体验 Put 写入 → Flush 刷新 → Compaction 合并');

  const selected = entries[selectedIdx] ?? entries[0];

  const handlePutNewVersion = () => {
    const nextTs = Math.max(...entries.map((e) => e.ts)) + 1;
    const nextVer = htmlVer + 1;
    setHtmlVer(nextVer);
    const newEntry: CellEntry = {
      rowKey: 'com.cnn.www',
      cf: 'contents',
      qualifier: 'html',
      ts: nextTs,
      value: `<html>v${nextVer}</html>`,
    };
    setEntries((prev) => [newEntry, ...prev]);
    setSelectedIdx(0);
  };

  const handleSimulatePut = () => {
    const nextHlog = hlogCount + 1;
    const nextMem = memUsage + 40;
    setHlogCount(nextHlog);
    if (nextMem >= 100) {
      const nextSeq = fileSeq + 1;
      setFileSeq(nextSeq);
      const nextFile = `HFile_${String(nextSeq).padStart(2, '0')} (128MB)`;
      setStoreFiles((prev) => [...prev, nextFile]);
      setMemUsage(nextMem - 100);
      setLastAction(
        `①先顺序追加 HLog(#${nextHlog}) → ②写 MemStore 达到 100% 阈值！→ ③自动触发 Flush 生成只读 ${nextFile}，旧 MemStore 清空（当前剩余 ${nextMem - 100}%）。`
      );
    } else {
      setMemUsage(nextMem);
      setLastAction(
        `①先顺序追加 HLog(#${nextHlog}) 防断电丢失 → ②写入内存 MemStore（当前 ${nextMem}%）→ ③立刻向客户端返回写入成功！`
      );
    }
  };

  const handleCompaction = () => {
    if (storeFiles.length < 2) return;
    setStoreFiles([`HFile_MajorMerged (${storeFiles.length * 120}MB)`]);
    setLastAction(
      '执行 Major Compaction：将所有小 StoreFile 合并为 1 个大只读 HFile，并彻底清理过期时间戳版本与删除标记（Tombstone）！'
    );
  };

  const rowKeys = Array.from(new Set(entries.map((e) => e.rowKey))).sort();

  return (
    <div className="space-y-6">
      {/* 实验 1：还原林子雨教材 com.cnn.www 原例 + 动态 Put 写新版本 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              真·交互实验 1 · 教材 com.cnn.www 原例：概念视图 ↔ 物理视图 & 动态 Put
            </h4>
            <SourceBadge source="PPT S3 · 教材 Ch4 P16-P18" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePutNewVersion}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Put 写入新版本
            </button>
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
                概念视图（稀疏宽表）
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
                物理视图（分列族存）
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'concept' ? (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950/70">
                <tr>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">RowKey (字典序)</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">contents:html</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">anchor:cnnsi.com</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-mono dark:border-slate-800">anchor:my.look.ca</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rowKeys.map((rk) => (
                  <tr key={rk} className="align-top">
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 dark:text-white">{rk}</td>
                    {[
                      ['contents', 'html'],
                      ['anchor', 'cnnsi.com'],
                      ['anchor', 'my.look.ca'],
                    ].map(([cf, q]) => {
                      const matches = entries
                        .map((e, i) => ({ e, i }))
                        .filter(({ e }) => e.rowKey === rk && e.cf === cf && e.qualifier === q)
                        .sort((a, b) => b.e.ts - a.e.ts); // 时间戳降序！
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
                                  <span className="font-semibold">{e.value}</span>{' '}
                                  <span className="text-[10px] opacity-65">t={e.ts}</span>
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
            {['contents', 'anchor'].map((cf) => {
              const cfItems = entries
                .map((e, i) => ({ e, i }))
                .filter(({ e }) => e.cf === cf)
                .sort((a, b) => a.e.rowKey.localeCompare(b.e.rowKey) || b.e.ts - a.e.ts);
              return (
                <div
                  key={cf}
                  className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
                >
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    <HardDrive className="h-3.5 w-3.5" />
                    独立物理表 · 列族 {cf}（时间戳降序）
                  </div>
                  <div className="space-y-1.5">
                    {cfItems.map(({ e, i }) => (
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
                          ({e.rowKey}, {e.cf}:{e.qualifier}, t={e.ts})
                        </span>
                        <span className="font-bold">→ {e.value}</span>
                      </button>
                    ))}
                  </div>
                  {cf === 'anchor' && (
                    <p className="mt-2 text-[10px] text-amber-700 dark:text-amber-300">
                      注意观察：<code>com.xmu.edu</code> 在 anchor 列族全为空，因此在物理视图的 anchor 表里<strong>整行完全不出现</strong>！
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-3 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/70">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            四维数据坐标（时间戳为 64 位整数，默认按降序排列，最新版本号排最前）：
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
              TS: t{selected.ts}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="rounded bg-emerald-100 px-2 py-1 font-bold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
              Cell: "{selected.value}"
            </span>
          </div>
        </div>
      </div>

      {/* 补齐缺失考点：行式存储 vs 列式存储磁盘实例 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
            <Columns className="h-4 w-4 text-sky-600" />
            核心实例 · 行式存储 vs 列式存储磁盘布局对比
          </h4>
          <SourceBadge source="PPT S3 · 教材 Ch4 P19-P22" />
        </div>
        <div className="grid gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="font-bold text-slate-900 dark:text-white">传统行式存储（按行连续落盘）</div>
            <div className="mt-2 rounded bg-white p-2.5 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              [001, 张三, 20, 计算机] | [002, 李四, 21, 计算机] | [003, 王五, 20, 数学]
            </div>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              <strong>痛点：</strong>若只想统计“全校平均年龄”，必须把整行包括姓名、专业全部从磁盘读出，浪费大量 I/O！
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">面向列存储（同列连续落盘）</div>
            <div className="mt-2 space-y-1 rounded bg-white p-2.5 font-mono text-[11px] text-emerald-800 dark:bg-slate-900 dark:text-emerald-300">
              <div>列 Age：[20, 21, 20]  ← 查平均年龄只需读这一小段！</div>
              <div>列 Major：[计算机, 计算机, 数学]  ← 同值相邻极易压缩！</div>
            </div>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
              <strong>三大优势：</strong>①只读目标列大幅降低磁盘 I/O；②同列数据类型一致、压缩比极高；③天然适合 OLAP 聚合统计。
            </p>
          </div>
        </div>
      </div>

      {/* 实验 2：三层寻址 + 真·RegionServer 写入/Flush/Compaction 状态机 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Search className="h-4 w-4 text-sky-600" />
              经典三层寻址（客户端直连不经 HMaster）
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

        {/* 真·RegionServer 写入状态机 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-indigo-600" />
              真·交互实验 2 · RegionServer 写/Flush/合并状态机
            </h4>
            <Database className="h-4 w-4 text-slate-400" />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSimulatePut}
              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              发起一次 Put 写入 (+40% MemStore)
            </button>
            <button
              type="button"
              onClick={handleCompaction}
              disabled={storeFiles.length < 2}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:opacity-40 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              触发 Compaction 合并 ({storeFiles.length} 文件)
            </button>
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/20">
              <div className="flex justify-between font-semibold text-amber-800 dark:text-amber-300">
                <span>1. 共享 HLog (WAL 预写日志)</span>
                <span className="font-mono">已顺序追加 {hlogCount} 条</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                同台 RegionServer 的多个 Region 共享一个 HLog；宕机时由 HMaster 按 Region 拆分日志重放恢复。
              </p>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-2.5 dark:border-sky-900/60 dark:bg-sky-950/20">
              <div className="flex justify-between font-semibold text-sky-800 dark:text-sky-300">
                <span>2. MemStore 内存有序缓存（128MB 满触发 Flush）</span>
                <span className="font-mono">{memUsage}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${memUsage}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
              <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                3. 磁盘只读 StoreFile (HFile on HDFS)
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                {storeFiles.map((sf) => (
                  <span
                    key={sf}
                    className="rounded bg-white px-2 py-0.5 text-emerald-800 shadow-xs dark:bg-slate-900 dark:text-emerald-300"
                  >
                    {sf}
                  </span>
                ))}
              </div>
            </div>

            <p className="rounded-lg bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              {lastAction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
