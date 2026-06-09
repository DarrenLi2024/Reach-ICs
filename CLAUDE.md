# CLAUDE.md — Reach IC Website

## 项目概述
Reach IC Limited（芯创智联）企业官网重构项目。
全球独立电子元器件分销商，外贸导向型B2B网站。

## 技术栈
- Next.js 14 App Router (SSG)
- Tailwind CSS v4 + 自定义 Design Tokens
- Framer Motion (动画)
- next-intl (EN主/中辅)
- MDX (内容)

## 设计系统
基于LOGO精确取色：青(#48BFE4) → 绿(#71B941) → 黄(#D6DB30) 三色渐变

## 开发命令
```bash
npm run dev      # 开发服务器
npm run build    # 生产构建
npm run lint     # 代码检查
```

## 目录结构
```
src/
  app/           # App Router 页面
  components/    # 可复用组件
  lib/           # 工具函数、数据
  styles/        # 全局样式
public/          # 静态资源
content/         # MDX 内容
```

## Karpathy 编码哲学
- 用最少代码证明最深理解
- Don't be a hero — 用最简单的方法
- 组件小、职责单一
- 先用硬编码数据，确认设计后再抽象
