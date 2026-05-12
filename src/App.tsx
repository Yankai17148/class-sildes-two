/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, CornerDownRight } from 'lucide-react';

interface Slide {
  id: number;
  type: 'title' | 'content' | 'big-number' | 'discussion' | 'rest';
  label?: string;
  title: string;
  subtitle?: string;
  content?: string[];
  footer?: string;
  accentColor?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    type: 'title',
    label: '第二节课 · 45 分钟',
    title: '商业思维三次实战拆解',
    subtitle: '真实案例激活框架',
    footer: '20'
  },
  {
    id: 2,
    type: 'content',
    label: '案例一 · 行为病灶：锚定 + 羊群',
    title: '2021—2022',
    subtitle: '中概股价腰斩，系统性崩塌信号',
    content: [
      '羊群效应下，大量投资者出逃',
      '宏观情绪收紧 · 监管压力骤增 · 外资持续流出',
      '但 CEO 视角只问两个问题……'
    ],
    footer: '21',
    accentColor: '#ef4444'
  },
  {
    id: 3,
    type: 'content',
    label: 'CEO 问题一',
    title: '腾讯的社交基本盘\n被颠覆了吗？',
    subtitle: '微信月活 · 支付渗透率',
    content: ['答案：否'],
    footer: '22',
    accentColor: '#10b981'
  },
  {
    id: 4,
    type: 'content',
    label: 'CEO 问题二',
    title: '腾讯的自由现金流\n产生能力受损了吗？',
    subtitle: '核心业务印钞能力 · 护城河深度',
    content: ['答案：否'],
    footer: '23',
    accentColor: '#10b981'
  },
  {
    id: 5,
    type: 'content',
    label: '最硬核的商业信号',
    title: '腾讯在此期间进行了\n历史最大规模股票回购',
    content: [
      '管理层在用行动告诉市场：当前价格低于内在价值',
      '这比任何 K 线分析都可靠——这是最硬核的商业信号'
    ],
    footer: '24',
    accentColor: '#10b981'
  },
  {
    id: 6,
    type: 'content',
    label: '案例一 · 结论',
    title: '价格波动是现象，商业价值是本质',
    subtitle: '评估资产：这条产品线的印钞能力是否受损？护城河是否被颠覆？',
    content: [
      '持仓的日常问题',
      '以今天的价格，我还会买吗？'
    ],
    footer: '25',
    accentColor: '#10b981'
  },
  {
    id: 7,
    type: 'content',
    label: '钩子 · 第三节课展示',
    title: '当价格与基本面严重背离时，\n理性管理层应该做什么？',
    subtitle: 'Baker, Ruback & Wurgler (2004)',
    content: [
      '腾讯的回购行为——正是论文中理性管理层利用市场错误定价的真实案例',
      '第三节课，由同学展示完整的分析框架'
    ],
    footer: '26'
  },
  {
    id: 8,
    type: 'content',
    label: '案例二 · 行为病灶：心理账户',
    title: '散户把高股息资产视为\n保守的收息工具',
    subtitle: 'Thaler 的心理账户理论：',
    content: [
      '散户将股息收入与资本利得放进不同的心理账户，因而低估了高股息资产的资本配置价值',
      '这不是保守，这是认知框架的失效'
    ],
    footer: '27',
    accentColor: '#b45309'
  },
  {
    id: 9,
    type: 'content',
    label: 'CEO 视角重构',
    title: '高股息不是收租\n是 CEO 在做资本配置',
    content: [
      '成熟期企业找不到 ROIC 超资本成本的新机会时，返还现金给股东是最理性的配置——这不是保守，这是纪律',
      '市场在奖励有资本配置纪律的企业，惩罚为讲故事而盲目扩张的企业'
    ],
    footer: '28',
    accentColor: '#10b981'
  },
  {
    id: 10,
    type: 'content',
    label: '案例二 · 结论',
    title: '不要问\n这只股票的股息率是多少',
    content: [
      '要问',
      '这家公司的管理层，是在为我\n创造价值，还是在摧毁价值？'
    ],
    footer: '29',
    accentColor: '#10b981'
  },
  {
    id: 11,
    type: 'big-number',
    label: '案例三 · 行为病灶：FOMO + 反身性',
    title: '10 万亿',
    subtitle: '合计市值的四家科技巨头，同时疯狂囤积 GPU',
    content: [
      '微软 · 谷歌 · Meta · 亚马逊',
      '这究竟是理性的战略投资，还是企业层面的 FOMO？'
    ],
    footer: '30',
    accentColor: '#8b5cf6'
  },
  {
    id: 12,
    type: 'content',
    label: '路径一',
    title: '理性管理层\n利用投资者非理性',
    content: [
      '在 AI 叙事最强时，利用市场给予的高估值，通过低成本融资手段获取资本',
      '用廉价资本囤积算力资产——以理性行为驾驭市场的非理性'
    ],
    footer: '31',
    accentColor: '#10b981'
  },
  {
    id: 13,
    type: 'content',
    label: '路径二',
    title: '非理性管理层\n自身陷入 FOMO',
    content: [
      '不投就会被落下，投了至少不会被问责',
      '管理层自身的过度自信与从众——CEO 自己也是人，也会 FOMO'
    ],
    footer: '32',
    accentColor: '#ef4444'
  },
  {
    id: 14,
    type: 'content',
    label: '思考',
    title: 'H100 / B200 折旧周期仅 1—2 年',
    content: [
      '如果应用端的商业闭环跑不通',
      '维持在历史高位的 CapEx 对应的硬件残值快速归零',
      '对这些公司的 ROE 会产生多大冲击？',
      '这正是第三节课，作业方向一的核心问题'
    ],
    footer: '33',
    accentColor: '#8b5cf6'
  },
  {
    id: 15,
    type: 'big-number',
    label: '深度思考',
    subtitle: '事实 A',
    title: '2 万亿',
    content: [
      '2026 年 SpaceX 准备 IPO，估值从 8000 亿直接飙升至约 2 万亿美元',
      '一家烧钱造运载工具的重资产硬件公司，凭什么撑起 2 万亿的估值？'
    ],
    footer: '34',
    accentColor: '#3b82f6'
  },
  {
    id: 16,
    type: 'big-number',
    label: '深度思考',
    subtitle: '事实 B',
    title: '2300 亿',
    content: [
      '同年，SpaceX 以 2300 亿美元收购马斯克的 AI 公司 xAI',
      '关联交易与自我输送？还是一盘极具商业逻辑的大棋？'
    ],
    footer: '35',
    accentColor: '#8b5cf6'
  },
  {
    id: 17,
    type: 'content',
    label: '物理边界条件一',
    title: '地面 AI 算力中心\n面临两大物理瓶颈',
    content: [
      '散热：冷却成本极高，受物理定律制约',
      '电力：受电网容量硬性制约，扩容慢、成本高',
      '这是两个无法用软件解决的硬件约束'
    ],
    footer: '36',
    accentColor: '#ef4444'
  },
  {
    id: 18,
    type: 'content',
    label: '物理边界条件二',
    title: '太空的天然物理优势',
    content: [
      '零散热成本：天然超低温，无需冷却系统',
      '无限太阳能：不受大气层削弱，持续且可靠',
      '地面的两个致命成本约束，在太空完全消失'
    ],
    footer: '37',
    accentColor: '#10b981'
  },
  {
    id: 19,
    type: 'discussion',
    label: '分组讨论任务',
    title: '你们是参与这次 IPO 路演的顶级\n机构投资者',
    subtitle: '你的定价模型是什么？',
    content: [
      'PM 视角: 找痛点与 PMF',
      '投资者视角: 定价模型',
      'CFO 视角: 看成本结构与 ROIC'
    ],
    footer: '38',
    accentColor: '#3b82f6'
  },
  {
    id: 20,
    type: 'rest',
    title: '休息 10 分钟',
    subtitle: '各组准备汇报',
    footer: '39'
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };

  const current = slides[currentSlide];

  return (
    <div className="relative h-screen w-screen presentation-bg text-slate-100 select-none overflow-hidden font-sans">
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-20" />
      
      {/* Light Leak Accents */}
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -top-48 -left-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Navigation Bar */}
      <nav className="absolute top-0 left-0 h-20 w-full flex items-center justify-between px-12 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg shadow-lg shadow-blue-500/20"></div>
        </div>
      </nav>

      {/* Main Slide Area */}
      <div className="h-full w-full flex items-center justify-center pt-20 pb-28 px-12 md:px-24 overflow-hidden" onClick={nextSlide}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full max-w-5xl flex flex-col items-start relative z-10"
          >
            {/* Slide ID Label */}
            {current.label && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <div 
                  className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-xs font-bold uppercase tracking-widest"
                  style={{ color: current.accentColor || '#3b82f6', borderColor: current.accentColor ? `${current.accentColor}33` : undefined }}
                >
                  {current.label}
                </div>
              </motion.div>
            )}

            {/* Slide Title */}
            <motion.h1
              className={`font-bold tracking-tighter leading-[1.05] whitespace-pre-line mb-10 ${
                current.type === 'big-number' ? 'text-[120px] md:text-[180px]' : 'text-6xl md:text-[84px]'
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {current.type === 'big-number' ? (
                <span className="text-gradient" style={{ backgroundImage: `linear-gradient(to right, #fff 0%, ${current.accentColor || '#3b82f6'} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {current.title}
                </span>
              ) : (
                <span className="text-gradient">{current.title}</span>
              )}
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
              <div className="space-y-8">
                {/* Slide Subtitle */}
                {current.subtitle && (
                  <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light"
                  >
                    {current.subtitle}
                  </motion.h2>
                )}

                {/* Slide Content List */}
                {current.content && current.type !== 'discussion' && (
                  <div className="space-y-6">
                    {current.content.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        className="flex items-start gap-4 text-lg md:text-xl text-slate-300 font-light leading-relaxed"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Decorative Spacer */}
              <div className="flex flex-col justify-end space-y-6 opacity-0">
                <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent w-full" />
              </div>
            </div>

            {/* Discussion Features - Full Width Override */}
            {current.type === 'discussion' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
                {current.content?.map((item, idx) => {
                  const [label, text] = item.split(': ');
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + idx * 0.1 }}
                      className="card-blur p-8 rounded-2xl border-l-4 border-l-blue-500/50"
                    >
                      <div className="text-xs uppercase tracking-widest text-blue-400 mb-2 font-bold">{label}</div>
                      <div className="text-xl font-medium text-slate-100">{text}</div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls & Progress */}
      <footer className="absolute bottom-0 left-0 h-28 w-full flex items-center justify-between px-12 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              disabled={currentSlide === 0}
              className="p-3 hover:bg-white/5 rounded-full border border-white/5 transition-colors cursor-pointer disabled:opacity-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              disabled={currentSlide === slides.length - 1}
              className="p-3 hover:bg-white/5 rounded-full border border-white/5 transition-colors cursor-pointer disabled:opacity-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <div className="text-sm font-medium tabular-nums">
            <span className="text-white">{(currentSlide + 1).toString().padStart(2, '0')}</span>
            <span className="text-slate-600 mx-1">/</span>
            <span className="text-slate-500">{slides.length}</span>
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div className="flex-1 max-w-sm mx-12 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>

        <div className="flex-1 lg:flex hidden"></div>
      </footer>
    </div>
  );
}
