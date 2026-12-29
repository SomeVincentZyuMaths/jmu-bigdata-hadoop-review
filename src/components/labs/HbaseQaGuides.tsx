import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';

/* =========================================================================
 * Q5 专属易懂图解：三层结构客户端寻址 + 6 大新名词词典 + 2^34 大白话拆解
 * ========================================================================= */

const Q5_TERMS = [
  {
    name: 'Region（数据分片）',
    nick: '一栋楼里的“某一层货架”',
    desc: '一张 HBase 表可能几亿行，装不下就按 RowKey 切段（如 "2026001"~"2026999"），每一小段叫一个 Region。',
    color: 'border-sky-200 bg-sky-50/70 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-sky-200',
  },
  {
    name: 'RegionServer（干活工人）',
    nick: '真正管货架的“分店仓管”',
    desc: '跑在普通服务器上的工作进程。每台 RegionServer 负责管好几个 Region，直接接待客户端读写。',
    color: 'border-indigo-200 bg-indigo-50/70 text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200',
  },
  {
    name: 'HMaster（总管家）',
    nick: '只管人事调度的“区域经理”',
    desc: '负责建删表、给分店分配货架、故障搬家。平时你查数据绝不找它！避免大老板门口排长队挤爆。',
    color: 'border-slate-200 bg-slate-100/80 text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200',
  },
  {
    name: 'ZooKeeper（ZK 门卫）',
    nick: '门口贴着纸条的“靠谱保安”',
    desc: '分布式协调小管家。它手里只记一条最关键的地址：“-ROOT- 总目录今天住在哪台分店？”',
    color: 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200',
  },
  {
    name: '-ROOT- 表（总目录）',
    nick: '全国唯一一张“总地图”',
    desc: '永不分裂、永远只有 1 个 Region（上限 128MB）。里面不存学生成绩，只记“各省分目录 .META. 在哪”。',
    color: 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200',
  },
  {
    name: '.META. 表（分目录）',
    nick: '常驻内存的“各校花名册”',
    desc: '记录用户表每一段 RowKey 归哪台 RegionServer 管。例：["2026001"~"2026999"] → 分店 RS_07。',
    color: 'border-purple-200 bg-purple-50/70 text-purple-900 dark:border-purple-900/60 dark:bg-purple-950/35 dark:text-purple-200',
  },
];

const Q5_TRACE = [
  {
    stage: '第 0 站 · Client 客户端',
    target: '先翻自己小本本（本地缓存）',
    action: '我想查学号 RowKey="2026005" 的数学成绩。先看本地缓存里记没记过它在哪台分店？→ 第一次查，没记过！',
    note: '绝不去找大老板 HMaster，否则全校十万人查成绩，大老板立刻宕机。',
  },
  {
    stage: '第 1 层 · 问门卫 ZooKeeper',
    target: '查 -ROOT- 在哪台机器',
    action: 'Client 问 ZK：“总地图 -ROOT- 在哪？” → ZK 立刻指路：“在 RS_01 这台机器上！”',
    note: 'ZK 只存极少量关键位置，非常轻巧稳定。',
  },
  {
    stage: '第 2 层 · 查 -ROOT- 表',
    target: '查负责 "2026005" 的 .META. 分目录在哪',
    action: 'Client 去 RS_01 翻总地图 -ROOT-：“学号 2026005 这段的 .META. 目录归谁管？” → 得到：“在 RS_03！”',
    note: '-ROOT- 永不分裂，永远只有 1 份（所以 ZK 只要记 1 个地址就够）。',
  },
  {
    stage: '第 3 层 · 查 .META. 表',
    target: '查学生表真正数据所在的 RegionServer',
    action: 'Client 去 RS_03 翻 .META.：“student 表里包含 2026005 的那段货架归哪台分店？” → 得到：“归 RS_07！”',
    note: '.META. 常驻内存，查起来飞快。',
  },
  {
    stage: '直达读写 · 目标 RS_07 + 记小本本',
    target: '直接拿数据，并缓存地址！',
    action: 'Client 直奔 RS_07 拿到 2026005 的成绩，同时在小本本记下：["2026001"~"2026999" → RS_07]。下次再查直接跳过前面 3 层一步直达！',
    note: '只有等以后 RS_07 搬家/挂掉，缓存失效才重新走一遍三层。',
  },
];

export const HbaseQ5Guide: React.FC = () => {
  const [traceIdx, setTraceIdx] = useState(0);
  const [showCalc, setShowCalc] = useState(false);

  const cur = Q5_TRACE[traceIdx];

  return (
    <div className="no-print space-y-3 rounded-2xl border border-sky-200/90 bg-sky-50/45 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <BookOpen className="h-3 w-3" />
            Q5 大白话讲解
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            先把 6 个新名词翻译成人话，再拿「查学号 2026005」走一遍！
          </span>
        </div>
      </div>

      {/* 6 个新名词词典 */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {Q5_TERMS.map((t) => (
          <div key={t.name} className={`rounded-xl border p-2.5 text-xs ${t.color}`}>
            <div className="font-bold">{t.name}</div>
            <div className="mt-0.5 text-[11px] font-semibold opacity-85">比喻：{t.nick}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
              {t.desc}
            </p>
          </div>
        ))}
      </div>

      {/* 实战追踪例子：查学号 2026005 */}
      <div className="rounded-xl border border-white bg-white/90 p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
            <MapPin className="h-3.5 w-3.5 text-sky-600" />
            举个例子：客户端第一次查 <code>student["2026005"]</code> 的成绩
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
              disabled={traceIdx === 0}
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-1 font-mono text-[11px] text-slate-500">
              {traceIdx + 1}/{Q5_TRACE.length}
            </span>
            <button
              type="button"
              onClick={() => setTraceIdx((i) => Math.min(Q5_TRACE.length - 1, i + 1))}
              disabled={traceIdx === Q5_TRACE.length - 1}
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 路径节点条 */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px]">
          {['Client', 'ZooKeeper', '-ROOT-', '.META.', 'RS_07(目标)'].map((label, idx) => {
            const active = idx === traceIdx;
            const passed = idx < traceIdx;
            return (
              <React.Fragment key={label}>
                <button
                  type="button"
                  onClick={() => setTraceIdx(idx)}
                  className={`rounded-lg px-2.5 py-1 font-mono font-semibold transition ${
                    active
                      ? 'bg-sky-600 text-white shadow-xs ring-2 ring-sky-300/70'
                      : passed
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-sky-100 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {label}
                </button>
                {idx < 4 && <ArrowRight className="h-3 w-3 text-slate-400" />}
              </React.Fragment>
            );
          })}
          <span className="ml-auto rounded bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
            全程不经 HMaster！
          </span>
        </div>

        {/* 当前步骤详情 */}
        <div className="rounded-lg border border-sky-100 bg-sky-50/70 p-3 text-xs dark:border-sky-900/50 dark:bg-sky-950/30">
          <div className="font-bold text-sky-900 dark:text-sky-200">
            {cur.stage} — {cur.target}
          </div>
          <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{cur.action}</p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">小贴士：{cur.note}</p>
        </div>
      </div>

      {/* 2^34 计算题大白话折叠 */}
      <div className="rounded-xl border border-indigo-200/80 bg-white/85 dark:border-indigo-900/50 dark:bg-slate-950/60">
        <button
          type="button"
          onClick={() => setShowCalc((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-xs font-semibold text-indigo-800 dark:text-indigo-300"
        >
          <span className="inline-flex items-center gap-1.5">
            <Calculator className="h-3.5 w-3.5" />
            顺手听懂：为什么考试老算 “最多管理 2³⁴ 个 Region”？
          </span>
          <span className="text-[11px] font-normal text-slate-500">
            {showCalc ? '点击收起' : '点击展开'}
          </span>
        </button>
        {showCalc && (
          <div className="space-y-1.5 border-t border-indigo-100 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-indigo-900/40 dark:text-slate-300">
            <p>把每个 Region 想成一本 <strong>128MB 的大电话本</strong>，每行地址占 <strong>1KB</strong>：</p>
            <p>
              ① 一本电话本能写几行地址？<code>128MB ÷ 1KB = 131,072 = 2¹⁷</code> 行。
            </p>
            <p>
              ② <strong>-ROOT-</strong>（只有 1 本）每行指向 1 本 <strong>.META.</strong> 电话本 → 最多能指 <strong>2¹⁷ 本 .META.</strong>。
            </p>
            <p>
              ③ 每本 <strong>.META.</strong> 又能写 <strong>2¹⁷ 行</strong>真正用户 Region 的地址 → 总数 ={' '}
              <strong className="text-indigo-700 dark:text-indigo-300">2¹⁷ × 2¹⁷ = 2³⁴ ≈ 171 亿个 Region！</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
 * Q6 专属易懂图解：RegionServer 读写流程 + 6 大新名词词典（餐厅记账比喻）
 * ========================================================================= */

const Q6_TERMS = [
  {
    name: 'HLog（预写日志 WAL）',
    nick: '柜台旁“只往后写”的防丢总流水本',
    desc: '断电也不丢！一台 RegionServer 上所有 Region 共用同一个 HLog，宕机时靠它按 Region 拆开重放恢复。',
    color: 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200',
  },
  {
    name: 'MemStore（写缓存）',
    nick: '内存中排好序的“临时小黑板”',
    desc: '每个列族一个 Store，配一块 MemStore。写入内存飞快，默认攒满 128MB 才会统一拍下来存硬盘。',
    color: 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200',
  },
  {
    name: 'StoreFile（底层 HFile）',
    nick: '存进 HDFS 硬盘的“只读归档册”',
    desc: 'MemStore 刷到磁盘后就变成只读、不可修改的 StoreFile。以后新数据只会生成新册子，绝不原地涂改旧册子。',
    color: 'border-purple-200 bg-purple-50/70 text-purple-900 dark:border-purple-900/60 dark:bg-purple-950/35 dark:text-purple-200',
  },
  {
    name: 'BlockCache（读缓存）',
    nick: '店长手边常翻的“热销菜单夹”',
    desc: '把经常被查询的磁盘热点块缓存在内存里，下次读不用再跑去翻慢吞吞的硬盘。',
    color: 'border-sky-200 bg-sky-50/70 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/35 dark:text-sky-200',
  },
  {
    name: 'Flush（缓存刷新）',
    nick: '黑板写满 → 誊抄进硬盘成新册子',
    desc: '当 MemStore 满 128MB 时，后台一次性顺序写入 HDFS 生成一个新的只读 StoreFile，然后擦干净黑板释放内存。',
    color: 'border-indigo-200 bg-indigo-50/70 text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200',
  },
  {
    name: 'Compaction（合并）& Tombstone',
    nick: '把薄小册子合并成大厚书 + 清理作废页',
    desc: 'Minor 合并相邻小文件（不删作废标记）；Major 合并全部文件，顺便把过期版本和“删除墓碑 Tombstone”彻底清掉！',
    color: 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200',
  },
];

const Q6_WRITE_STEPS = [
  {
    label: '1. 先记 HLog',
    title: '① 先顺序追加 HLog（WAL 预写日志）',
    desc: '例：Put("2026001", "score:math", 95)。先按顺序追加进磁盘里的共享 HLog——哪怕下一秒突然停电，重启后照着本子也能找回这条成绩！',
  },
  {
    label: '2. 再写 MemStore',
    title: '② 再写入内存 MemStore → 立刻回复“成功！”',
    desc: '写内存只需要微秒级，客户端马上就能拿到 OK 返回，根本不用等慢吞吞的磁盘排序写入。',
  },
  {
    label: '3. 满后 Flush',
    title: '③ MemStore 攒满 128MB → 后台 Flush 成 StoreFile',
    desc: '后台线程把有序的黑板内容一次性顺序倒进 HDFS，变成新的只读 StoreFile（HFile_02），然后清空 MemStore 继续接新单。',
  },
  {
    label: '4. 太多则合并',
    title: '④ StoreFile 太多了 → Minor / Major Compaction 合并',
    desc: '不然查一条成绩要翻 50 本小册子太慢了！Minor 先把相邻几本合一本；Major 把全店册子合成 1 本，顺手物理删掉过期旧成绩和 Tombstone 删除标记。',
  },
];

const Q6_READ_STEPS = [
  {
    label: '1. 先查 MemStore',
    title: '① 先翻内存 MemStore（找最新刚写进去的）',
    desc: '例：Get("2026001", "score:math")。刚改完的 95 分可能还没刷盘，还热乎乎躺在 MemStore 黑板上！',
  },
  {
    label: '2. 再查 BlockCache',
    title: '② 没找到？翻内存 BlockCache（读缓存）',
    desc: '看看是不是热点数据，平时已经被顺手放在店长手边缓存里了，命中就直接返回。',
  },
  {
    label: '3. 最后翻 StoreFile',
    title: '③ 还没有？去翻磁盘上的多个 StoreFile（HFile）',
    desc: '把各本只读册子里找到的版本（比如 95 分 t2、88 分 t1）汇总排序，挑最新版本返回给客户端。',
  },
  {
    label: '4. 回填缓存',
    title: '④ 顺手塞进 BlockCache，下次查飞快',
    desc: '刚刚辛苦从磁盘捞出来的数据块，顺便放一份进 BlockCache，下一个同学查同一条数据就不用再读硬盘啦！',
  },
];

export const HbaseQ6Guide: React.FC = () => {
  const [mode, setMode] = useState<'write' | 'read'>('write');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = mode === 'write' ? Q6_WRITE_STEPS : Q6_READ_STEPS;
  const cur = steps[stepIdx] ?? steps[0];

  const switchMode = (next: 'write' | 'read') => {
    setMode(next);
    setStepIdx(0);
  };

  return (
    <div className="no-print space-y-3 rounded-2xl border border-emerald-200/90 bg-emerald-50/45 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
            <Layers className="h-3 w-3" />
            Q6 大白话讲解
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
            把 RegionServer 当成一家“奶茶店记账台”，6 个新名词一次懂！
          </span>
        </div>
      </div>

      {/* 6 个新名词词典 */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {Q6_TERMS.map((t) => (
          <div key={t.name} className={`rounded-xl border p-2.5 text-xs ${t.color}`}>
            <div className="font-bold">{t.name}</div>
            <div className="mt-0.5 text-[11px] font-semibold opacity-85">比喻：{t.nick}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
              {t.desc}
            </p>
          </div>
        ))}
      </div>

      {/* 写 / 读流程切换走一遍 */}
      <div className="rounded-xl border border-white bg-white/90 p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-slate-800">
            <button
              type="button"
              onClick={() => switchMode('write')}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1 font-semibold transition ${
                mode === 'write'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              写一条成绩 Put 怎么走？
            </button>
            <button
              type="button"
              onClick={() => switchMode('read')}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1 font-semibold transition ${
                mode === 'read'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              读一条成绩 Get 怎么走？
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-1 font-mono text-[11px] text-slate-500">
              {stepIdx + 1}/{steps.length}
            </span>
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
              disabled={stepIdx === steps.length - 1}
              className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 步进按钮条 */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px]">
          {steps.map((st, idx) => (
            <React.Fragment key={st.label}>
              <button
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  idx === stepIdx
                    ? mode === 'write'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-sky-600 text-white shadow-xs'
                    : idx < stepIdx
                      ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {st.label}
              </button>
              {idx < steps.length - 1 && <ArrowRight className="h-3 w-3 text-slate-400" />}
            </React.Fragment>
          ))}
        </div>

        <div
          className={`rounded-lg border p-3 text-xs ${
            mode === 'write'
              ? 'border-emerald-100 bg-emerald-50/70 dark:border-emerald-900/50 dark:bg-emerald-950/30'
              : 'border-sky-100 bg-sky-50/70 dark:border-sky-900/50 dark:bg-sky-950/30'
          }`}
        >
          <div className="font-bold text-slate-900 dark:text-white">{cur.title}</div>
          <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{cur.desc}</p>
        </div>

        {/* 高频小疑问：为什么“删除”不是立刻删掉磁盘？ */}
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-200/70 bg-amber-50/60 px-3 py-2 text-[11px] leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
          <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <strong>顺手记住一个反直觉细节：</strong>因为硬盘里的 StoreFile 是<strong>只读</strong>的，你在 HBase 里点“删除”，它其实是新写一条{' '}
            <strong>墓碑标记（Tombstone）</strong>说“这条作废啦”，等以后做 <strong>Major Compaction 大合并</strong> 时才真正从硬盘里擦干净！
          </div>
        </div>
      </div>
    </div>
  );
};
