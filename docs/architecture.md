# 技术架构文档 (Technical Architecture)

本文档旨在明确 "Music Explore" MVP v0.1 项目的技术实现细节、目录结构及数据设计规范。

## 1. 技术栈 (Tech Stack)

项目采用现代前端技术栈，专注于静态展示与高性能交互。

- **Core Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **UI / Styling**: [React 19](https://react.dev/) + [Tailwind CSS 3.4](https://tailwindcss.com/)
- **Data Source**: Static JSON / TypeScript Constants
  - **MVP 策略**: 无传统后端数据库。采用 **Git-based CMS** 模式。
- **Deployment**: Vercel

## 2. 项目目录结构 (Project Structure)

```bash
music-explore/
├── docs/                   # 项目文档
├── public/                 # 静态资源
├── src/
│   ├── app/                # Next.js App Router 路由
│   │   ├── genre/          # 音乐类型详情页 (核心承载页)
│   │   │   └── [slug]/     # 动态路由: /genre/shoegaze
│   │   ├── feeling/        # 氛围/情绪列表页
│   │   │   └── [slug]/     # 动态路由: /feeling/melancholy
│   │   ├── timeline/       # 时间线列表页
│   │   │   └── [slug]/     # 动态路由: /timeline/90s
│   │   ├── layout.tsx      # 全局布局
│   │   └── page.tsx        # 首页 (三大入口聚合)
│   ├── components/         # UI 组件库
│   │   ├── ui/             # 基础组件
│   │   └── layout/         # 布局组件
│   ├── data/               # 静态数据中心
│   │   ├── index.ts        # 数据导出入口
│   │   └── types.ts        # TypeScript 类型定义
│   └── lib/                # 工具函数
├── tailwind.config.js      # Tailwind 配置
└── next.config.js          # Next.js 配置
```

## 3. 数据层设计 (Data Layer)

### 3.1 核心实体类型 (TypeScript Interfaces)

```typescript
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
```

## 4. 路由与导航策略 (Routing Strategy)

| 页面名称 | 路由路径 | 数据获取方式 | 备注 |
| :--- | :--- | :--- | :--- |
| **首页** | `/` | Static | 展示三大并列入口 (Genre/Feeling/Timeline) |
| **Genre 详情页** | `/genre/[slug]` | Static (SSG) | 核心页面，包含双视角 Tab |
| **Feeling 列表页** | `/feeling/[slug]` | Static (SSG) | 展示该情绪/氛围下的 Genre 列表 |
| **Timeline 列表页** | `/timeline/[slug]` | Static (SSG) | 展示该时间段的 Genre 列表 |

### 4.1 导航逻辑
- **首页**: 提供 Genre 索引、Feeling 选词、Timeline 节点选择。
- **列表页**: 作为中间页，引导用户进入 Genre 详情页。
- **详情页**: 提供“音乐视角”与“历史视角”切换，并可跳转回三大入口。

## 5. 功能限制 (Constraints)
- **AI 功能**: 仅保留 UI 占位 (Tab 或 Section)，标记为 "Coming Soon"。
- **面包屑**: 仅体现 `Home > Genre > [Current Genre]` 层级，不体现入口路径。
