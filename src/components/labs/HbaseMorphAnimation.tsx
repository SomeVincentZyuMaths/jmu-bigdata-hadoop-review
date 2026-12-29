import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  HardDrive,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react';

interface StudentRow {
  id: string;
  name: string;
  age: string;
  math: string | null;
  bigdata: string | null;
  python?: string | null;
}

const RAW_ROWS: StudentRow[] = [
  { id: '1', name: 'Alice', age: '20', math: '88', bigdata: '92', python: null },
  { id: '2', name: 'Bob', age: '21', math: '76', bigdata: null, python: null },
  { id: '10', name: 'Carol', age: '19', math: null, bigdata: '95', python: '98' },
];

// 字典序重排顺序："1" < "10" < "2"（最容易踩坑的知识点！）
const LEX_ORDER_IDS = ['1', '10', '2'];

const STEPS = [
  {
    idx: 0,
    short: '传统二维表',
    title: '① 你最熟的起点：传统 MySQL 学生二维表',
    desc: '主键 id 是自增整数（1 → 2 → 10）；每列固定死，没选课的格子填 NULL 也得占位置。',
    analogy: '就像学校教务处印死的纸质成绩表：格子提前画好，空着也得留地方。',
  },
  {
    idx: 1,
    short: '主键→行键',
    title: '② 主键变「行键（RowKey）」：按字符串字典序自动重排！',
    desc: '看动画：id="10" 自动滑到了 id="2" 的前面！因为 HBase 把 RowKey 当字节串按字典序排（"1" < "10" < "2"），且它是 HBase 唯一的索引。',
    analogy: '相当于字典目录：先看第一个字符，"10" 开头是 1，所以排在 "2" 前面！',
  },
  {
    idx: 2,
    short: '列打包列族',
    title: '③ 相关列打包进「列族（Column Family）」，原列名变「列限定符」',
    desc: '总是一起查的 name、age 套进大抽屉 info；成绩 math、bigdata 套进大抽屉 score。建表时只定抽屉（列族），以后不能随便改；抽屉里的标签（列限定符）写作 info:name、score:math。',
    analogy: '列族 = 焊死的铁皮大抽屉（建表定死，不宜多）；列限定符 = 抽屉里贴的便签纸（随便加）。',
  },
  {
    idx: 3,
    short: '稀疏&动态列',
    title: '④ 扔掉 NULL 空值 + 随时动态加新列（无需 ALTER TABLE）',
    desc: 'Carol 临时选了 Python，直接往 score 抽屉里塞一张 score:python = 98 的便利贴；同时所有 NULL 空格直接蒸发——在 HBase 里空值不占 1 字节！',
    analogy: '大白板上只贴有值的便利贴；没选课就压根不贴，也不用停服改整张表。',
  },
  {
    idx: 4,
    short: '物理劈开存',
    title: '⑤ 底层物理真相：按「列族」劈成两个独立文件存盘！',
    desc: '硬盘里根本没有横着的大宽表，而是左文件 Store: info、右文件 Store: score。想算“全班平均分”时，左边 info 文件直接跳过不读——这就是省 I/O 的秘密！',
    analogy: '档案柜和成绩柜分放两间屋；算平均分只进成绩屋，根本不用翻姓名和年龄。',
  },
] as const;

export const HbaseMorphAnimation: React.FC = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [queryScoreOnly, setQueryScoreOnly] = useState(false);
  const [showVersionDemo, setShowVersionDemo] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (step !== 4) setQueryScoreOnly(false);
  }, [step]);

  const current = STEPS[step];
  const isLexSorted = step >= 1;
  const showFamilies = step >= 2;
  const isSparse = step >= 3;
  const isSplit = step === 4;

  const displayedRows = isLexSorted
    ? LEX_ORDER_IDS.map((id) => RAW_ROWS.find((r) => r.id === id)!)
    : RAW_ROWS;

  const jumpTo = (target: number) => {
    setPlaying(false);
    setStep((target + STEPS.length) % STEPS.length);
  };

  return (
    <div className="no-print overflow-hidden rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/60 shadow-xs dark:border-indigo-900/70 dark:from-indigo-950/35 dark:via-slate-900/85 dark:to-sky-950/25">
      {/* 顶栏与播放控制 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 px-4 py-3 dark:border-indigo-900/50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Sparkles className="h-3 w-3" />
            动画速懂
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            从熟悉的 MySQL 二维表，一步步“变形”成 HBase 行键 & 列族
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => jumpTo(step - 1)}
            title="上一步"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => jumpTo(step + 1)}
            title="下一步"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            title="重播"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 步骤时间轴 */}
      <div className="flex flex-wrap gap-1.5 border-b border-indigo-100/80 bg-white/70 px-4 py-2 dark:border-indigo-900/40 dark:bg-slate-950/40">
        {STEPS.map((s) => {
          const active = step === s.idx;
          return (
            <button
              key={s.idx}
              type="button"
              onClick={() => jumpTo(s.idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                active
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-indigo-100 hover:text-indigo-800 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-indigo-950 dark:hover:text-indigo-200'
              }`}
            >
              {s.idx + 1}. {s.short}
            </button>
          );
        })}
      </div>

      {/* 主演示舞台 */}
      <div className="space-y-3 p-4">
        {/* 当前步骤解说 */}
        <div className="rounded-xl border border-indigo-200/70 bg-white/90 px-3.5 py-2.5 dark:border-indigo-900/50 dark:bg-slate-950/60">
          <div className="text-xs font-bold text-indigo-800 sm:text-sm dark:text-indigo-300">
            {current.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {current.desc}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            大白话：{current.analogy}
          </p>
        </div>

        {/* 动画可视化区：阶段 0~3 变形表；阶段 4 物理劈开成两个 Store 文件 */}
        {!isSplit ? (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="min-w-[540px] space-y-1.5">
              {/* 顶部列族大抽屉分组条（阶段 2+ 动画显现） */}
              <div
                className={`grid transition-all duration-500 ${
                  isSparse ? 'grid-cols-[120px_1fr_1.5fr]' : 'grid-cols-[120px_1fr_1fr]'
                } gap-1.5 ${
                  showFamilies ? 'max-h-12 opacity-100' : 'max-h-0 overflow-hidden opacity-0'
                }`}
              >
                <div className="flex items-center justify-center rounded-lg bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
                  唯一索引 · 字典序
                </div>
                <div className="flex items-center justify-center rounded-lg border-2 border-sky-400/80 bg-sky-100/80 px-2 py-1 text-[11px] font-bold text-sky-900 dark:border-sky-600 dark:bg-sky-950/70 dark:text-sky-200">
                  列族 1：info（焊死大抽屉）
                </div>
                <div className="flex items-center justify-center rounded-lg border-2 border-purple-400/80 bg-purple-100/80 px-2 py-1 text-[11px] font-bold text-purple-900 dark:border-purple-600 dark:bg-purple-950/70 dark:text-purple-200">
                  列族 2：score（焊死大抽屉）
                </div>
              </div>

              {/* 表头 */}
              <div
                className={`grid gap-1.5 transition-all duration-500 ${
                  isSparse
                    ? 'grid-cols-[120px_1fr_1fr_1fr_1fr_1fr]'
                    : 'grid-cols-[120px_1fr_1fr_1fr_1fr]'
                }`}
              >
                <div
                  className={`rounded-lg px-2.5 py-1.5 text-center font-mono text-[11px] font-bold transition-all duration-500 ${
                    step >= 1
                      ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300/80'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {step >= 1 ? 'RowKey (行键)' : 'id (主键 PK)'}
                </div>
                <div
                  className={`rounded-lg px-2 py-1.5 text-center font-mono text-[11px] font-semibold transition-all duration-500 ${
                    showFamilies
                      ? 'bg-sky-50 text-sky-800 ring-1 ring-sky-300 dark:bg-sky-950/50 dark:text-sky-200 dark:ring-sky-800'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {showFamilies ? 'info:name' : 'name'}
                </div>
                <div
                  className={`rounded-lg px-2 py-1.5 text-center font-mono text-[11px] font-semibold transition-all duration-500 ${
                    showFamilies
                      ? 'bg-sky-50 text-sky-800 ring-1 ring-sky-300 dark:bg-sky-950/50 dark:text-sky-200 dark:ring-sky-800'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {showFamilies ? 'info:age' : 'age'}
                </div>
                <div
                  className={`rounded-lg px-2 py-1.5 text-center font-mono text-[11px] font-semibold transition-all duration-500 ${
                    showFamilies
                      ? 'bg-purple-50 text-purple-800 ring-1 ring-purple-300 dark:bg-purple-950/50 dark:text-purple-200 dark:ring-purple-800'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {showFamilies ? 'score:math' : 'math'}
                </div>
                <div
                  className={`rounded-lg px-2 py-1.5 text-center font-mono text-[11px] font-semibold transition-all duration-500 ${
                    showFamilies
                      ? 'bg-purple-50 text-purple-800 ring-1 ring-purple-300 dark:bg-purple-950/50 dark:text-purple-200 dark:ring-purple-800'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {showFamilies ? 'score:bigdata' : 'bigdata'}
                </div>
                {isSparse && (
                  <div className="animate-pulse rounded-lg bg-emerald-100 px-2 py-1.5 text-center font-mono text-[11px] font-bold text-emerald-800 ring-2 ring-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200">
                    +score:python
                  </div>
                )}
              </div>

              {/* 数据行（用 key + transition 呈现 10 跳到 2 前面的视觉对比） */}
              <div className="space-y-1.5">
                {displayedRows.map((row) => {
                  const highlightMoved = step === 1 && row.id === '10';
                  return (
                    <div
                      key={row.id}
                      className={`grid gap-1.5 rounded-xl transition-all duration-700 ${
                        isSparse
                          ? 'grid-cols-[120px_1fr_1fr_1fr_1fr_1fr]'
                          : 'grid-cols-[120px_1fr_1fr_1fr_1fr]'
                      } ${
                        highlightMoved
                          ? 'rounded-xl bg-amber-50/90 ring-2 ring-amber-400 dark:bg-amber-950/35'
                          : ''
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center gap-1 rounded-lg px-2.5 py-2 font-mono text-xs font-bold transition-all duration-500 ${
                          step >= 1
                            ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                            : 'bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {step >= 1 ? `"${row.id}"` : row.id}
                        {highlightMoved && (
                          <span className="rounded bg-amber-500 px-1 py-0.5 text-[9px] text-white">
                            ↑提前
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-center rounded-lg bg-sky-50/50 px-2 py-2 text-xs text-slate-800 dark:bg-sky-950/20 dark:text-slate-200">
                        {row.name}
                      </div>

                      <div className="flex items-center justify-center rounded-lg bg-sky-50/50 px-2 py-2 font-mono text-xs text-slate-800 dark:bg-sky-950/20 dark:text-slate-200">
                        {row.age}
                      </div>

                      {/* math 单元格：Carol 为 null，在 step >= 3 时蒸发 */}
                      <div className="flex flex-col items-center justify-center rounded-lg bg-purple-50/40 px-2 py-1.5 font-mono text-xs dark:bg-purple-950/20">
                        {row.math ? (
                          showVersionDemo && row.id === '1' ? (
                            <div className="space-y-0.5 text-center leading-tight">
                              <div className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                95 (t2 最新)
                              </div>
                              <div className="text-[9px] text-slate-400">88 (t1 保留)</div>
                            </div>
                          ) : (
                            <span className="text-slate-800 dark:text-slate-200">{row.math}</span>
                          )
                        ) : isSparse ? (
                          <span className="text-[10px] italic text-slate-300 dark:text-slate-700">
                            （不占空间）
                          </span>
                        ) : (
                          <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                            NULL 占格
                          </span>
                        )}
                      </div>

                      {/* bigdata 单元格：Bob 为 null */}
                      <div className="flex items-center justify-center rounded-lg bg-purple-50/40 px-2 py-2 font-mono text-xs dark:bg-purple-950/20">
                        {row.bigdata ? (
                          <span className="text-slate-800 dark:text-slate-200">{row.bigdata}</span>
                        ) : isSparse ? (
                          <span className="text-[10px] italic text-slate-300 dark:text-slate-700">
                            （不占空间）
                          </span>
                        ) : (
                          <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                            NULL 占格
                          </span>
                        )}
                      </div>

                      {/* python 动态列 */}
                      {isSparse && (
                        <div className="flex items-center justify-center rounded-lg bg-emerald-50/50 px-2 py-2 font-mono text-xs dark:bg-emerald-950/20">
                          {row.python ? (
                            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold text-white shadow-xs">
                              {row.python} 新!
                            </span>
                          ) : (
                            <span className="text-[10px] italic text-slate-300 dark:text-slate-700">
                              （不存）
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* 阶段 4：物理劈开成两个独立的硬盘 Store / HFile 文件 */
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                物理磁盘视图：整张表被按「列族」彻底劈成两个独立文件！
              </div>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setQueryScoreOnly((v) => !v);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  queryScoreOnly
                    ? 'bg-purple-600 text-white'
                    : 'border border-purple-300 bg-purple-50 text-purple-800 hover:bg-purple-100 dark:border-purple-800 dark:bg-purple-950/60 dark:text-purple-200'
                }`}
              >
                {queryScoreOnly ? '恢复全部文件' : '模拟查询：只算全班成绩平均分'}
              </button>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {/* StoreFile: info */}
              <div
                className={`rounded-xl border-2 p-3 transition-all duration-500 ${
                  queryScoreOnly
                    ? 'scale-[0.98] border-slate-200 bg-slate-50/50 opacity-35 dark:border-slate-800 dark:bg-slate-900/40'
                    : 'border-sky-300 bg-sky-50/50 dark:border-sky-800 dark:bg-sky-950/25'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-sky-900 dark:text-sky-200">
                    <HardDrive className="h-3.5 w-3.5" />
                    硬盘文件 1 · Store: info
                  </span>
                  {queryScoreOnly && (
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      跳过不读！
                    </span>
                  )}
                </div>
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"1"</span>
                    <span>name:Alice | age:20</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"10"</span>
                    <span>name:Carol | age:19</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"2"</span>
                    <span>name:Bob | age:21</span>
                  </div>
                </div>
              </div>

              {/* StoreFile: score */}
              <div
                className={`rounded-xl border-2 p-3 transition-all duration-500 ${
                  queryScoreOnly
                    ? 'border-purple-500 bg-purple-50/90 shadow-md ring-2 ring-purple-300/60 dark:bg-purple-950/45'
                    : 'border-purple-300 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-950/25'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-purple-900 dark:text-purple-200">
                    <HardDrive className="h-3.5 w-3.5" />
                    硬盘文件 2 · Store: score
                  </span>
                  {queryScoreOnly && (
                    <span className="rounded bg-purple-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      只读这个文件，省 50% I/O
                    </span>
                  )}
                </div>
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"1"</span>
                    <span>math:88 | bigdata:92</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"10"</span>
                    <span>bigdata:95 | python:98</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/90 px-2.5 py-1 dark:bg-slate-900/80">
                    <span className="text-amber-700 dark:text-amber-300">"2"</span>
                    <span>math:76</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 底部速记对照条 + 多版本时间戳彩蛋 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2 py-1 font-medium text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              主键 PK <ArrowRight className="h-3 w-3" /> <strong>RowKey 行键</strong>
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2 py-1 font-medium text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-200">
              一组常一起查的列 <ArrowRight className="h-3 w-3" /> <strong>列族</strong>
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-purple-50 px-2 py-1 font-medium text-purple-900 dark:border-purple-900/60 dark:bg-purple-950/40 dark:text-purple-200">
              具体列名 <ArrowRight className="h-3 w-3" /> <strong>列限定符</strong>
            </span>
          </div>

          {!isSplit && (
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setShowVersionDemo((v) => !v);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
            >
              <Clock className="h-3 w-3" />
              {showVersionDemo ? '还原 Alice 数学成绩' : '试试：改 Alice 成绩（时间戳多版本）'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
