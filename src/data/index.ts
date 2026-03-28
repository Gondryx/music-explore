
// 音乐类型 (核心对象)
export interface Genre {
  id: string;          // slug (如 'shoegaze')
  name: string;        // 名称
  description: string; // 简要定义
  
  // 视角 A: 音乐视角
  musicView: {
    subjective: {
      feeling: string[];    // 听感/情绪关键词
      atmosphere: string[]; // 氛围描述
    };
    objective: {
      acoustic: string[];   // 声学特征
      theory: string[];     // 乐理结构
      production: string[]; // 制作手法
    };
  };

  // 视角 B: 历史视角
  historyView: {
    origins: string[];      // 起源
    development: string[];  // 发展阶段
    culturalContext: string[]; // 文化背景
  };

  // 关联
  relatedGenres: {
    upstream: string[];   // 上游
    downstream: string[]; // 下游
    similar: string[];    // 相似
  };
  
  timelineId: string;     // 所属时间段 ID
}

// 情绪/氛围 (入口)
export interface Feeling {
  id: string;          // slug (如 'dreamy')
  label: string;       // 展示名称
  color: string;       // 视觉色
  associatedGenreIds: string[]; // 关联的音乐类型 ID 列表
}

// 时间线 (入口)
export interface TimelineNode {
  id: string;          // slug (如 '90s')
  label: string;       // 展示名称 (如 '1990s')
  description: string; // 概述
  representativeGenreIds: string[]; // 该时期的代表音乐类型 ID 列表
}

// Data Population

export const feelings: Feeling[] = [
  { id: 'psychedelic', label: '迷幻 (Psychedelic)', color: 'bg-purple-500', associatedGenreIds: ['psychedelic-rock', 'dream-pop', 'shoegaze'] },
  { id: 'rebellious', label: '叛逆 (Rebellious)', color: 'bg-red-600', associatedGenreIds: ['punk-rock', 'grunge', 'post-punk', 'rage'] },
  { id: 'danceable', label: '律动 (Danceable)', color: 'bg-yellow-500', associatedGenreIds: ['disco', 'synth-pop', 'house'] },
  { id: 'melancholic', label: '忧郁 (Melancholic)', color: 'bg-blue-600', associatedGenreIds: ['post-punk', 'dream-pop', 'trip-hop'] },
  { id: 'synthetic', label: '合成 (Synthetic)', color: 'bg-pink-500', associatedGenreIds: ['synth-pop', 'techno', 'house', 'rage'] },
  { id: 'dreamy', label: '梦幻 (Dreamy)', color: 'bg-indigo-400', associatedGenreIds: ['dream-pop', 'shoegaze', 'ambient'] },
  { id: 'raw', label: '原始 (Raw)', color: 'bg-stone-600', associatedGenreIds: ['grunge', 'punk-rock'] },
  { id: 'chill', label: '松弛 (Chill)', color: 'bg-teal-500', associatedGenreIds: ['trip-hop', 'ambient'] },
];

export const timelineNodes: TimelineNode[] = [
  {
    id: '70s',
    label: '1970s',
    description: '摇滚的分化与电子乐的萌芽，从迷幻到朋克，从迪斯科到早期的实验电子。',
    representativeGenreIds: ['psychedelic-rock', 'punk-rock', 'disco'],
  },
  {
    id: '80s',
    label: '1980s',
    description: '合成器的黄金时代，新浪潮席卷全球，音乐变得更加视觉化和商业化。',
    representativeGenreIds: ['synth-pop', 'post-punk', 'dream-pop'],
  },
  {
    id: '90s',
    label: '1990s',
    description: '另类摇滚的爆发与电子舞曲的多元化，地下音乐冲破束缚进入主流视野。',
    representativeGenreIds: ['grunge', 'shoegaze', 'trip-hop'],
  },
  {
    id: '20s',
    label: '2020s',
    description: '数字原住民的音乐表达，流派界限模糊，短视频平台主导了音乐的传播与演变。',
    representativeGenreIds: ['rage'],
  },
];

export const genres: Genre[] = [
  {
    id: 'psychedelic-rock',
    name: 'Psychedelic Rock',
    description: '一种受迷幻体验启发的摇滚乐，特征是长时间的器乐独奏、特殊的录音效果和非传统的歌曲结构。',
    musicView: {
        subjective: {
            feeling: ['迷幻', '意识扩张', '漂浮感'],
            atmosphere: ['色彩斑斓', '超现实', '流动'],
        },
        objective: {
            acoustic: ['失真吉他', '长段Solo'],
            theory: ['调式音阶', '复杂拍号'],
            production: ['延时', '混响', '声像移动'],
        }
    },
    historyView: {
        origins: ['1960年代中期', '旧金山', '伦敦'],
        development: ['从民谣摇滚演变', '影响了前卫摇滚和重金属'],
        culturalContext: ['嬉皮士运动', '反主流文化', '迷幻艺术'],
    },
    relatedGenres: {
      upstream: ['folk-rock', 'blues-rock'],
      downstream: ['prog-rock', 'heavy-metal'],
      similar: ['acid-rock'],
    },
    timelineId: '70s',
  },
  {
    id: 'punk-rock',
    name: 'Punk Rock',
    description: '反对主流摇滚的过度制作，强调简单、快速、激进的节奏和反体制的态度。',
    musicView: {
        subjective: {
            feeling: ['愤怒', '冲动', '直接'],
            atmosphere: ['混乱', '粗糙', '充满能量'],
        },
        objective: {
            acoustic: ['过载吉他', '快速鼓点'],
            theory: ['大调三和弦', '4/4拍'],
            production: ['低保真', '现场录音感'],
        }
    },
    historyView: {
        origins: ['1970年代中期', '纽约', '伦敦'],
        development: ['车库摇滚复兴', '分化出新浪潮和后朋克'],
        culturalContext: ['DIY精神', '无政府主义', '工人阶级'],
    },
    relatedGenres: {
      upstream: ['garage-rock'],
      downstream: ['post-punk', 'grunge'],
      similar: ['new-wave'],
    },
    timelineId: '70s',
  },
   {
    id: 'disco',
    name: 'Disco',
    description: '一种以舞蹈为导向的流行音乐，特征是强劲的贝斯线、四四拍节奏和管弦乐编排。',
    musicView: {
        subjective: {
            feeling: ['快乐', '性感', '律动'],
            atmosphere: ['奢华', '派对', '都市夜生活'],
        },
        objective: {
            acoustic: ['切分贝斯', '弦乐组', '合成器'],
            theory: ['4/4拍', '120BPM'],
            production: ['多轨录音', '精细制作'],
        }
    },
    historyView: {
        origins: ['1970年代初', '美国', '地下夜店'],
        development: ['从灵魂乐和放克演变', '影响了浩室音乐和电子舞曲'],
        culturalContext: ['LGBTQ+文化', '夜店文化', '少数族裔赋权'],
    },
    relatedGenres: {
      upstream: ['funk', 'soul'],
      downstream: ['house', 'synth-pop'],
      similar: ['funk'],
    },
    timelineId: '70s',
  },
  {
    id: 'post-punk',
    name: 'Post-Punk',
    description: '保留了朋克的反叛精神，但引入了更多实验性元素，如电子乐、杜布雷鬼和极简主义。',
    musicView: {
        subjective: {
            feeling: ['焦虑', '冷峻', '疏离'],
            atmosphere: ['工业感', '阴暗', '机械'],
        },
        objective: {
            acoustic: ['主要贝斯线', '尖锐吉他'],
            theory: ['重复段落', '极简主义'],
            production: ['空间感', '数字延迟'],
        }
    },
    historyView: {
        origins: ['1970年代末', '英国'],
        development: ['朋克之后的艺术化尝试', '分化出哥特摇滚和另类摇滚'],
        culturalContext: ['冷战焦虑', '后工业社会', '艺术院校学生'],
    },
    relatedGenres: {
      upstream: ['punk-rock'],
      downstream: ['goth-rock', 'dream-pop'],
      similar: ['new-wave'],
    },
    timelineId: '80s',
  },
  {
    id: 'synth-pop',
    name: 'Synth-Pop',
    description: '以合成器为主要乐器的流行音乐，强调旋律性和科技感。',
    musicView: {
        subjective: {
            feeling: ['未来感', '乐观', '人工美'],
            atmosphere: ['霓虹灯', '科幻', '塑料感'],
        },
        objective: {
            acoustic: ['合成器Lead', '鼓机'],
            theory: ['流行歌曲结构', '抓耳旋律'],
            production: ['MIDI音序', '量化节奏'],
        }
    },
    historyView: {
        origins: ['1970年代末', '德国', '英国'],
        development: ['电子乐器普及', '成为80年代主流'],
        culturalContext: ['技术乐观主义', '消费主义', 'MTV时代'],
    },
    relatedGenres: {
      upstream: ['disco', 'krautrock'],
      downstream: ['techno', 'house'],
      similar: ['new-wave'],
    },
    timelineId: '80s',
  },
  {
    id: 'dream-pop',
    name: 'Dream Pop',
    description: '注重营造氛围和质感，通常使用大量的吉他效果器和空灵的人声。',
    musicView: {
        subjective: {
            feeling: ['梦幻', '朦胧', '内省'],
            atmosphere: ['云端', '水下', '记忆'],
        },
        objective: {
            acoustic: ['混响吉他', '低语人声'],
            theory: ['和声堆叠', '模糊调性'],
            production: ['音墙', '大量效果器'],
        }
    },
    historyView: {
        origins: ['1980年代末', '英国'],
        development: ['从后朋克和新迷幻演变', '衍生出Shoegaze'],
        culturalContext: ['独立音乐', '卧室制作人', '避世主义'],
    },
    relatedGenres: {
      upstream: ['post-punk'],
      downstream: ['shoegaze'],
      similar: ['shoegaze'],
    },
    timelineId: '80s',
  },
  {
    id: 'grunge',
    name: 'Grunge',
    description: '融合了朋克的愤怒和重金属的沉重，特征是失真的吉他声音和对社会异化的表达。',
    musicView: {
        subjective: {
            feeling: ['痛苦', '消极', '宣泄'],
            atmosphere: ['肮脏', '沉重', '阴雨'],
        },
        objective: {
            acoustic: ['失真Fuzz', '动态对比'],
            theory: ['慢速重型Riff'],
            production: ['未经修饰', '自然声场'],
        }
    },
    historyView: {
        origins: ['1980年代末', '西雅图'],
        development: ['地下乐队进入主流', '终结了发胶金属时代'],
        culturalContext: ['X世代', '反商业', '疏离感'],
    },
    relatedGenres: {
      upstream: ['punk-rock', 'heavy-metal'],
      downstream: ['post-grunge'],
      similar: ['alternative-rock'],
    },
    timelineId: '90s',
  },
  {
    id: 'shoegaze',
    name: 'Shoegaze',
    description: '以巨大的吉他音墙和模糊的人声为特征，乐手演出时常盯着效果器踏板。',
    musicView: {
        subjective: {
            feeling: ['沉溺', '压倒性', '极乐'],
            atmosphere: ['噪音海洋', '模糊', '包裹感'],
        },
        objective: {
            acoustic: ['吉他回授', '大量失真'],
            theory: ['音量作为乐器', '人声作为乐器'],
            production: ['反向混响', '音墙技术'],
        }
    },
    historyView: {
        origins: ['1980年代末', '英国'],
        development: ['Dream Pop的更噪版本', '短暂繁荣后复兴'],
        culturalContext: ['自赏', '反摇滚明星', '纯粹主义'],
    },
    relatedGenres: {
        upstream: ['dream-pop', 'psychedelic-rock'],
        downstream: ['nu-gaze'],
        similar: ['dream-pop', 'noise-pop'],
    },
    timelineId: '90s',
  },
   {
    id: 'trip-hop',
    name: 'Trip-Hop',
    description: '融合了嘻哈的节奏、爵士的采样和电子乐的氛围，通常具有缓慢、低沉和迷幻的特征。',
    musicView: {
        subjective: {
            feeling: ['致幻', '慵懒', '神秘'],
            atmosphere: ['烟雾缭绕', '城市', '深夜'],
        },
        objective: {
            acoustic: ['慢速碎拍', '深沉贝斯'],
            theory: ['小调', '采样拼贴'],
            production: ['黑胶底噪', '低保真'],
        }
    },
    historyView: {
        origins: ['1990年代初', '布里斯托'],
        development: ['Post-Acid House时代', '影响了现代流行乐'],
        culturalContext: ['大麻文化', '多元文化融合', '涂鸦艺术'],
    },
    relatedGenres: {
      upstream: ['hip-hop', 'acid-jazz'],
      downstream: ['downtempo'],
      similar: ['ambient'],
    },
    timelineId: '90s',
  },
  {
    id: 'rage',
    name: 'Rage',
    description: '一种充满能量的Trap分支，特征是重复的合成器旋律和失真的808鼓点，旨在引发人群的狂躁反应。',
    musicView: {
        subjective: {
            feeling: ['狂躁', '高能', '未来感'],
            atmosphere: ['电子游戏', '赛博朋克', '混乱'],
        },
        objective: {
            acoustic: ['锯齿波合成器', '过载808'],
            theory: ['简单重复旋律', '高频Hi-hats'],
            production: ['侧链压缩', '数字失真'],
        }
    },
    historyView: {
        origins: ['2020年代初', '美国', 'SoundCloud'],
        development: ['Playboi Carti的影响', '与Hyperpop的融合'],
        culturalContext: ['TikTok传播', '现场Mosh Pit文化', 'Z世代虚无主义'],
    },
    relatedGenres: {
      upstream: ['trap', 'cloud-rap'],
      downstream: [],
      similar: ['hyperpop', 'trap-metal'],
    },
    timelineId: '20s',
  },
];

// Helper functions
export function getFeeling(id: string) {
  return feelings.find((f) => f.id === id);
}

export function getGenre(id: string) {
  return genres.find((g) => g.id === id);
}

export function getTimelineNode(id: string) {
  return timelineNodes.find((t) => t.id === id);
}

export function getGenresByTimeline(timelineId: string) {
  return genres.filter((g) => g.timelineId === timelineId);
}

export function getGenresByIds(ids: string[]) {
    return genres.filter(g => ids.includes(g.id));
}
